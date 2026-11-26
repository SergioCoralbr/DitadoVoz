import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../src/ditado-voz.js';

/** Reconhecimento de voz falso controlado pelos testes. */
class ReconhecimentoFalso {
  static instancias = [];
  lang = '';
  continuous = false;
  interimResults = false;
  maxAlternatives = 1;
  onstart = null;
  onresult = null;
  onerror = null;
  onend = null;
  start = vi.fn(() => {
    ReconhecimentoFalso.instancias.push(this);
    this.onstart?.();
  });
  stop = vi.fn(() => this.onend?.());
  abort = vi.fn();

  falar(texto, final = true) {
    const resultado = [{ transcript: texto }];
    resultado.isFinal = final;
    this.onresult?.({ resultIndex: 0, results: [resultado] });
  }
}

const ultimo = () => ReconhecimentoFalso.instancias.at(-1);
const sombra = (el) => el.shadowRoot;
const q = (el, seletor) => sombra(el).querySelector(seletor);

function montar(html) {
  document.body.innerHTML = html;
  return document.querySelector('ditado-voz');
}

function ditarEConfirmar(el, texto) {
  q(el, '.gatilho').click();
  ultimo().falar(texto);
  ultimo().stop();
  q(el, '.enviar').click();
}

beforeEach(() => {
  ReconhecimentoFalso.instancias = [];
  window.SpeechRecognition = ReconhecimentoFalso;
});

afterEach(() => {
  document.body.innerHTML = '';
  delete window.SpeechRecognition;
  delete window.webkitSpeechRecognition;
  vi.useRealTimers();
});

describe('<ditado-voz>', () => {
  it('esconde o gatilho quando o navegador não suporta reconhecimento de voz', () => {
    delete window.SpeechRecognition;
    const el = montar('<ditado-voz><textarea></textarea></ditado-voz>');
    expect(el.hasAttribute('nao-suportado')).toBe(true);
  });

  it('usa webkitSpeechRecognition como alternativa', () => {
    delete window.SpeechRecognition;
    window.webkitSpeechRecognition = ReconhecimentoFalso;
    const el = montar('<ditado-voz><textarea></textarea></ditado-voz>');
    expect(el.hasAttribute('nao-suportado')).toBe(false);
  });

  it('envolve o campo filho e posiciona o gatilho sobre ele', () => {
    const el = montar('<ditado-voz><input type="text"></ditado-voz>');
    expect(el.getAttribute('modo')).toBe('envolver');
    expect(el.getAttribute('campo')).toBe('linha');
  });

  it('abre o modal, inicia o reconhecimento em pt-BR e mostra a transcrição', () => {
    const el = montar('<ditado-voz><textarea></textarea></ditado-voz>');
    const aberto = vi.fn();
    el.addEventListener('ditado-voz-aberto', aberto);

    q(el, '.gatilho').click();

    expect(aberto).toHaveBeenCalledOnce();
    expect(ultimo().lang).toBe('pt-BR');
    expect(q(el, '.gatilho').getAttribute('aria-expanded')).toBe('true');
    expect(q(el, '.status').hidden).toBe(false);
    expect(q(el, '.parar').hidden).toBe(false);

    ultimo().falar('olá mundo', false);
    expect(q(el, '.transcricao').value).toBe('olá mundo');
    expect(q(el, '.transcricao').readOnly).toBe(true);
  });

  it('só habilita Enviar depois de parar a gravação', () => {
    const el = montar('<ditado-voz><textarea></textarea></ditado-voz>');
    q(el, '.gatilho').click();
    ultimo().falar('texto');
    expect(q(el, '.acoes').hidden).toBe(true);

    ultimo().stop();
    expect(q(el, '.acoes').hidden).toBe(false);
    expect(q(el, '.enviar').disabled).toBe(false);
  });

  it('acrescenta o texto ao final do campo e dispara input e change', () => {
    const el = montar('<ditado-voz><textarea>Comentário inicial  </textarea></ditado-voz>');
    const campo = el.querySelector('textarea');
    const input = vi.fn();
    const change = vi.fn();
    campo.addEventListener('input', input);
    campo.addEventListener('change', change);

    ditarEConfirmar(el, 'texto ditado');

    expect(campo.value).toBe('Comentário inicial texto ditado');
    expect(input).toHaveBeenCalledOnce();
    expect(change).toHaveBeenCalledOnce();
    expect(el.aberto).toBe(false);
  });

  it('encontra o campo pelo atributo for', () => {
    const el = montar('<input id="nome" type="text"><ditado-voz for="nome"></ditado-voz>');
    expect(el.hasAttribute('modo')).toBe(false);

    ditarEConfirmar(el, 'Maria');

    expect(document.getElementById('nome').value).toBe('Maria');
  });

  it('encontra o campo pelo seletor em alvo', () => {
    const el = montar('<textarea class="obs"></textarea><ditado-voz alvo=".obs"></ditado-voz>');
    ditarEConfirmar(el, 'observação');
    expect(document.querySelector('.obs').value).toBe('observação');
  });

  it('insere na posição do cursor no modo cursor', () => {
    const el = montar(
      '<ditado-voz modo-insercao="cursor"><textarea>início fim</textarea></ditado-voz>'
    );
    const campo = el.querySelector('textarea');
    campo.setSelectionRange(6, 6);

    ditarEConfirmar(el, 'meio');

    expect(campo.value).toBe('início meio fim');
  });

  it('substitui o conteúdo no modo substituir', () => {
    const el = montar(
      '<ditado-voz modo-insercao="substituir"><textarea>antigo</textarea></ditado-voz>'
    );
    ditarEConfirmar(el, 'novo');
    expect(el.querySelector('textarea').value).toBe('novo');
  });

  it('respeita o maxlength do campo, avisa e corta o excesso', () => {
    const el = montar('<ditado-voz><textarea maxlength="10">abc</textarea></ditado-voz>');
    q(el, '.gatilho').click();
    ultimo().falar('um texto bem longo');
    ultimo().stop();

    expect(el.limiteRestante).toBe(6);
    expect(q(el, '.alerta--aviso').hidden).toBe(false);
    expect(q(el, '.alerta--aviso').textContent).toContain('6 caracteres');

    q(el, '.enviar').click();
    expect(el.querySelector('textarea').value).toBe('abc um tex');
  });

  it('desabilita Enviar quando o campo já está cheio', () => {
    const el = montar('<ditado-voz><textarea maxlength="3">abc</textarea></ditado-voz>');
    q(el, '.gatilho').click();
    ultimo().falar('mais');
    ultimo().stop();
    expect(q(el, '.enviar').disabled).toBe(true);
  });

  it('usa o atributo limite quando informado', () => {
    const el = montar('<ditado-voz limite="4"><textarea></textarea></ditado-voz>');
    ditarEConfirmar(el, 'abcdefgh');
    expect(el.querySelector('textarea').value).toBe('abcd');
  });

  it('envia o texto editado manualmente no modal', () => {
    const el = montar('<ditado-voz><textarea></textarea></ditado-voz>');
    q(el, '.gatilho').click();
    ultimo().falar('texto errado');
    ultimo().stop();

    const transcricao = q(el, '.transcricao');
    transcricao.value = 'texto corrigido';
    transcricao.dispatchEvent(new Event('input'));
    q(el, '.enviar').click();

    expect(el.querySelector('textarea').value).toBe('texto corrigido');
  });

  it('emite ditado-voz-confirmado e não insere quando o evento é cancelado', () => {
    const el = montar('<ditado-voz><textarea>original</textarea></ditado-voz>');
    const ouvinte = vi.fn((evento) => evento.preventDefault());
    el.addEventListener('ditado-voz-confirmado', ouvinte);

    ditarEConfirmar(el, 'novo');

    expect(ouvinte.mock.calls[0][0].detail.texto).toBe('novo');
    expect(el.querySelector('textarea').value).toBe('original');
  });

  it('sem campo de destino, apenas emite o evento', () => {
    const el = montar('<ditado-voz></ditado-voz>');
    const ouvinte = vi.fn();
    el.addEventListener('ditado-voz-confirmado', ouvinte);

    ditarEConfirmar(el, 'solto');

    expect(ouvinte.mock.calls[0][0].detail).toEqual({ texto: 'solto', campo: null });
  });

  it('acrescenta texto em elementos contenteditable', () => {
    const el = montar(
      '<div id="editor" contenteditable="true">Olá</div><ditado-voz for="editor"></ditado-voz>'
    );
    ditarEConfirmar(el, 'mundo');
    expect(document.getElementById('editor').textContent).toBe('Olá mundo');
  });

  it('fechar descarta a transcrição sem alterar o campo', () => {
    const el = montar('<ditado-voz><textarea>original</textarea></ditado-voz>');
    const fechado = vi.fn();
    el.addEventListener('ditado-voz-fechado', fechado);
    q(el, '.gatilho').click();
    ultimo().falar('descartado');

    q(el, '.fechar').click();

    expect(fechado).toHaveBeenCalledOnce();
    expect(ultimo().abort).toHaveBeenCalled();
    expect(el.querySelector('textarea').value).toBe('original');
  });

  it('mostra mensagem amigável quando a permissão do microfone é negada', () => {
    const el = montar('<ditado-voz><textarea></textarea></ditado-voz>');
    q(el, '.gatilho').click();
    ultimo().onerror({ error: 'not-allowed' });

    expect(q(el, '.alerta--erro').hidden).toBe(false);
    expect(q(el, '.alerta--erro').textContent).toContain('Permissão do microfone negada');
  });

  it('desliga o microfone após o tempo de silêncio sem fala', () => {
    vi.useFakeTimers();
    const el = montar('<ditado-voz silencio-ms="3000"><textarea></textarea></ditado-voz>');
    q(el, '.gatilho').click();
    expect(q(el, '.status-dica').textContent).toContain('3s');

    vi.advanceTimersByTime(3000);

    expect(ultimo().stop).toHaveBeenCalled();
    expect(q(el, '.alerta--erro').textContent).toContain('Nenhuma fala foi identificada em 3 segundos');
  });

  it('não abre quando desabilitado', () => {
    const el = montar('<ditado-voz desabilitado><textarea></textarea></ditado-voz>');
    expect(q(el, '.gatilho').disabled).toBe(true);
    el.abrir();
    expect(el.aberto).toBe(false);
  });

  it('aplica variante, rótulo e título configurados', () => {
    const el = montar(
      '<ditado-voz variante="botao" rotulo="Ditar" titulo="Fale sua mensagem"><textarea></textarea></ditado-voz>'
    );
    expect(q(el, '.gatilho').classList.contains('gatilho--botao')).toBe(true);
    expect(q(el, '.gatilho-texto').textContent).toBe('Ditar');
    expect(q(el, '.titulo').textContent).toBe('Fale sua mensagem');
  });
});
