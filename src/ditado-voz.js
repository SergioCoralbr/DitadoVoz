import { ReconhecimentoVoz, TEMPO_LIMITE_SILENCIO_MS } from './reconhecimento-voz.js';

export { ReconhecimentoVoz, TEMPO_LIMITE_SILENCIO_MS } from './reconhecimento-voz.js';

const ICONE_MIC = `<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
  <path d="M8 1a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 5 0v-4A2.5 2.5 0 0 0 8 1Z"/>
  <path d="M3.5 7.5a.75.75 0 0 0-1.5 0 6 6 0 0 0 5.25 5.95V15H5.5a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5H8.75v-1.55A6 6 0 0 0 14 7.5a.75.75 0 0 0-1.5 0 4.5 4.5 0 0 1-9 0Z"/>
</svg>`;

const ICONE_FECHAR = `<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>`;

const ICONE_PARAR = `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="2"/></svg>`;

const ESTILOS = `
:host {
  --_primaria: var(--ditado-voz-cor-primaria, var(--blue-warm-vivid-70, #1351b4));
  --_primaria-hover: var(--ditado-voz-cor-primaria-hover, #0c326f);
  --_clara: var(--ditado-voz-cor-primaria-clara, var(--blue-warm-vivid-5, #edf5ff));
  --_borda: var(--ditado-voz-cor-borda, var(--blue-warm-vivid-20, #c5d4eb));
  --_forte: var(--ditado-voz-cor-texto-forte, var(--blue-warm-vivid-90, #071d41));
  --_perigo: var(--ditado-voz-cor-perigo, var(--red-vivid-50, #e52207));
  --_aviso-fundo: var(--ditado-voz-cor-aviso-fundo, #fff5c2);
  --_erro-fundo: var(--ditado-voz-cor-erro-fundo, #fde0db);
  --_raio: var(--ditado-voz-raio-modal, 16px);
  display: inline-block;
  font-family: var(--ditado-voz-fonte, inherit);
}
:host([modo='envolver']) { display: block; position: relative; }
:host([hidden]) { display: none; }
[hidden] { display: none !important; }

.gatilho {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  font: inherit; font-weight: 600; cursor: pointer; color: var(--_primaria);
  transition: background-color .15s ease, transform .12s ease, box-shadow .15s ease;
}
.gatilho:focus-visible { outline: 2px solid var(--_primaria); outline-offset: 2px; }
.gatilho:active:not(:disabled) { transform: scale(.95); }
.gatilho:disabled { opacity: .45; cursor: not-allowed; }
.gatilho--icone {
  width: 38px; height: 38px; padding: 0; border: 1px solid var(--_borda); border-radius: 50%;
  background: var(--_clara); box-shadow: 0 2px 6px rgba(7, 29, 65, .1);
}
.gatilho--icone:hover:not(:disabled) { background: #dce9fb; box-shadow: 0 3px 8px rgba(19, 81, 180, .18); }
.gatilho--botao {
  height: 40px; padding: 0 20px; border: 1px solid var(--_primaria); border-radius: 100em;
  background: #fff; font-size: 16px;
}
.gatilho--botao:hover:not(:disabled) { background: var(--_clara); }
:host([modo='envolver']) .gatilho {
  position: absolute; z-index: 1;
  right: var(--ditado-voz-direita, 10px); bottom: var(--ditado-voz-inferior, 10px);
}
:host([modo='envolver'][campo='linha']) .gatilho {
  bottom: auto; top: 50%; transform: translateY(-50%); width: 32px; height: 32px;
}
:host([modo='envolver'][campo='linha']) .gatilho:active:not(:disabled) { transform: translateY(-50%) scale(.95); }
:host([nao-suportado]) .gatilho { display: none; }
@media (min-width: 768px) { :host([somente-mobile]) .gatilho { display: none; } }

.modal {
  margin: auto; padding: 0; border: 0; background: transparent; color: #333;
  width: min(380px, calc(100vw - 32px)); max-width: calc(100vw - 32px);
  max-height: calc(100dvh - 32px); overflow: visible;
}
.modal::backdrop {
  background: rgba(7, 29, 65, .42);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  animation: fade .2s ease-out;
}
.cartao {
  display: flex; flex-direction: column; gap: 16px; min-height: 360px;
  max-height: calc(100dvh - 32px); padding: 20px; box-sizing: border-box; overflow-y: auto;
  border-radius: var(--_raio); border: 1px solid #dbe4f0; background: #fff;
  box-shadow: 0 20px 48px rgba(7, 29, 65, .28); font-family: var(--ditado-voz-fonte, inherit);
  animation: entrada .22s cubic-bezier(.16, 1, .3, 1);
}
.cabecalho {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding-bottom: 12px; border-bottom: 1px solid #e6ecf5;
}
.titulo-bloco { display: flex; align-items: center; gap: 10px; min-width: 0; }
.badge {
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  width: 34px; height: 34px; border-radius: 50%; background: var(--_clara); color: var(--_primaria);
}
.badge--ouvindo { background: #fde8e5; color: var(--_perigo); animation: onda 1.4s infinite ease-out; }
.titulo { margin: 0; font-size: 17px; font-weight: 700; line-height: 1.25; color: var(--_forte); }
.fechar {
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  width: 36px; height: 36px; padding: 0; border: 0; border-radius: 50%;
  background: transparent; color: #555; cursor: pointer;
}
.fechar:hover { background: #f0f4fa; color: var(--_forte); }
.fechar:focus-visible { outline: 2px solid var(--_primaria); outline-offset: 2px; }

.corpo, .campo { display: flex; flex-direction: column; flex: 1 1 auto; }
.corpo { gap: 12px; }
.campo { gap: 6px; }
.status {
  display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 10px;
  background: var(--_clara); border: 1px solid var(--_borda);
}
.pulso {
  width: 10px; height: 10px; border-radius: 50%; background: var(--_perigo); flex-shrink: 0;
  animation: pulso 1.1s infinite ease-in-out;
}
.status-textos { display: flex; flex-direction: column; gap: 2px; }
.status-principal { font-size: 14px; font-weight: 700; color: var(--_forte); }
.status-dica { font-size: 12px; color: #4a5568; }
.instrucao { margin: 0; font-size: 14px; line-height: 1.45; color: #4a5568; }
.rotulo { font-size: 13px; font-weight: 600; color: #333; }
.transcricao {
  width: 100%; min-height: 128px; flex: 1 1 auto; padding: 12px; box-sizing: border-box;
  border: 1px solid #b5c2d6; border-radius: 10px; background: #fff; color: #222;
  font: inherit; font-size: 15px; line-height: 1.5; resize: vertical;
}
.transcricao--ouvindo { background: #f8fbff; border-color: var(--_primaria); }
.transcricao:focus { outline: 2px solid var(--_primaria); outline-offset: 1px; border-color: var(--_primaria); }
.alerta {
  display: flex; gap: 8px; margin: 0; padding: 10px 12px; border-radius: 8px;
  font-size: 14px; line-height: 1.4; color: #333; border-left: 4px solid;
}
.alerta--erro { background: var(--_erro-fundo); border-color: var(--_perigo); }
.alerta--aviso { background: var(--_aviso-fundo); border-color: #ffcd07; }

.rodape {
  display: flex; flex-direction: column; gap: 8px; padding-top: 8px; border-top: 1px solid #e6ecf5;
}
.acoes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%;
  min-height: 40px; padding: 0 16px; border-radius: 100em; border: 1px solid transparent;
  font: inherit; font-size: 16px; font-weight: 600; cursor: pointer;
}
.btn:focus-visible { outline: 2px solid var(--_primaria); outline-offset: 2px; }
.btn:disabled { opacity: .45; cursor: not-allowed; }
.btn--primario { background: var(--_primaria); color: #fff; }
.btn--primario:hover:not(:disabled) { background: var(--_primaria-hover); }
.btn--secundario { background: #fff; color: var(--_primaria); border-color: var(--_primaria); }
.btn--secundario:hover:not(:disabled), .btn--terciario:hover:not(:disabled) { background: var(--_clara); }
.btn--terciario { background: transparent; color: var(--_primaria); }
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}

@keyframes pulso { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .4; transform: scale(.8); } }
@keyframes onda {
  0% { box-shadow: 0 0 0 0 rgba(229, 34, 7, .35); }
  70% { box-shadow: 0 0 0 10px rgba(229, 34, 7, 0); }
  100% { box-shadow: 0 0 0 0 rgba(229, 34, 7, 0); }
}
@keyframes entrada { from { opacity: 0; transform: scale(.95) translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .modal::backdrop, .cartao, .badge--ouvindo, .pulso { animation: none; }
}
@media (max-width: 360px) { .acoes { grid-template-columns: 1fr; } }
`;

const MARCACAO = `
<style>${ESTILOS}</style>
<slot></slot>
<button type="button" class="gatilho" part="gatilho" aria-haspopup="dialog" aria-expanded="false">
  ${ICONE_MIC}<span class="gatilho-texto"></span>
</button>
<dialog class="modal" part="modal" aria-modal="true" aria-labelledby="titulo">
  <div class="cartao" part="cartao">
    <header class="cabecalho">
      <div class="titulo-bloco">
        <span class="badge" aria-hidden="true">${ICONE_MIC}</span>
        <h2 id="titulo" class="titulo"></h2>
      </div>
      <button type="button" class="fechar" aria-label="Fechar ditado por voz">${ICONE_FECHAR}</button>
    </header>
    <div class="corpo">
      <div class="status" aria-hidden="true">
        <span class="pulso"></span>
        <div class="status-textos">
          <span class="status-principal">Ouvindo... fale agora</span>
          <span class="status-dica"></span>
        </div>
      </div>
      <p class="instrucao">Confira ou ajuste o texto abaixo antes de enviar.</p>
      <span class="sr-only anuncio" role="status" aria-live="polite"></span>
      <p class="alerta alerta--erro" role="alert"></p>
      <div class="campo">
        <label class="rotulo" for="transcricao">Texto transcrito</label>
        <textarea id="transcricao" class="transcricao" rows="5"></textarea>
      </div>
      <p class="alerta alerta--aviso" role="status"></p>
    </div>
    <footer class="rodape">
      <button type="button" class="btn btn--primario parar" aria-label="Parar gravação de voz">${ICONE_PARAR}<span>Parar</span></button>
      <div class="acoes">
        <button type="button" class="btn btn--secundario repetir">Falar novamente</button>
        <button type="button" class="btn btn--primario enviar">Enviar</button>
      </div>
      <button type="button" class="btn btn--terciario ouvir"></button>
    </footer>
  </div>
</dialog>
`;

const SELETOR_CAMPO = 'textarea, input, [contenteditable]:not([contenteditable="false"])';
const TIPOS_INPUT_LINHA = new Set(['text', 'search', 'email', 'url', 'tel', '']);
const MODOS_INSERCAO = new Set(['acrescentar', 'cursor', 'substituir']);

const BaseElemento = globalThis.HTMLElement ?? class {};

function ehEditavel(el) {
  if (!el || typeof el.getAttribute !== 'function') return false;
  if (el.isContentEditable === true) return true;
  const valor = el.getAttribute('contenteditable');
  return valor !== null && valor !== 'false';
}

function ehCampoDeValor(el) {
  return (
    !!el &&
    (el.localName === 'textarea' ||
      (el.localName === 'input' && TIPOS_INPUT_LINHA.has((el.getAttribute('type') ?? '').toLowerCase())))
  );
}

/** Define o valor pelo setter nativo para que React e outros frameworks percebam a mudança. */
function definirValorNativo(campo, valor) {
  const proto = Object.getPrototypeOf(campo);
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  if (setter) setter.call(campo, valor);
  else campo.value = valor;
}

function despacharEventosDeEdicao(campo, texto) {
  const InputEvt = globalThis.InputEvent ?? globalThis.Event;
  campo.dispatchEvent(
    new InputEvt('input', { bubbles: true, composed: true, inputType: 'insertText', data: texto })
  );
  campo.dispatchEvent(new Event('change', { bubbles: true }));
}

function lerSelecao(campo) {
  try {
    const inicio = campo.selectionStart;
    const fim = campo.selectionEnd;
    if (typeof inicio === 'number' && typeof fim === 'number') return { inicio, fim };
  } catch {
    // Alguns tipos de input não expõem seleção.
  }
  return null;
}

/**
 * `<ditado-voz>`: botão de microfone que abre um modal para ditar, revisar e inserir texto
 * em qualquer campo (`textarea`, `input` de texto ou `contenteditable`).
 *
 * Uso: envolva o campo (`<ditado-voz><textarea></textarea></ditado-voz>`) ou aponte para ele
 * com `for="id-do-campo"` ou `alvo="seletor CSS"`.
 *
 * Eventos: `ditado-voz-aberto`, `ditado-voz-fechado` e `ditado-voz-confirmado`
 * (cancelável; `detail = { texto, campo }`). Cancelá-lo impede a inserção automática.
 */
export class DitadoVozElement extends BaseElemento {
  static observedAttributes = [
    'for',
    'alvo',
    'variante',
    'rotulo',
    'titulo',
    'limite',
    'idioma',
    'silencio-ms',
    'modo-insercao',
    'desabilitado'
  ];

  #raiz;
  #voz;
  #el = {};
  #montado = false;
  #aberto = false;
  #editado = false;
  #rascunho = '';
  #campoAberto = null;
  #selecaoAberta = null;
  #intervaloAberto = null;

  constructor() {
    super();
    this.#raiz = this.attachShadow({ mode: 'open' });
    this.#voz = new ReconhecimentoVoz({ aoMudar: () => this.#atualizar() });
  }

  connectedCallback() {
    if (!this.#montado) this.#montar();
    this.#atualizar();
  }

  disconnectedCallback() {
    if (this.#aberto) this.fechar();
  }

  attributeChangedCallback() {
    if (this.#montado) this.#atualizar();
  }

  // ---------- API pública ----------

  /** Campo de destino resolvido (`for`, `alvo` ou campo filho), ou `null`. */
  get campo() {
    const id = this.getAttribute('for');
    const raiz = this.getRootNode?.() ?? document;
    if (id) return raiz.getElementById?.(id) ?? document.getElementById(id);
    const seletor = this.getAttribute('alvo');
    if (seletor) return raiz.querySelector?.(seletor) ?? document.querySelector(seletor);
    return this.querySelector(SELETOR_CAMPO);
  }

  get aberto() {
    return this.#aberto;
  }

  /** Texto atual do modal (transcrição ou rascunho editado). */
  get texto() {
    return this.#editado ? this.#rascunho : this.#voz.textoTranscrito;
  }

  /** Espaço disponível no campo de destino, considerando o modo de inserção. */
  get limiteRestante() {
    const explicito = this.getAttribute('limite');
    if (explicito !== null && explicito.trim() !== '' && !Number.isNaN(Number(explicito))) {
      return Math.max(0, Number(explicito));
    }
    const campo = this.#campoAberto ?? this.campo;
    if (!ehCampoDeValor(campo) || !(campo.maxLength >= 0)) return Infinity;

    const maximo = campo.maxLength;
    const atual = campo.value ?? '';
    switch (this.#modoInsercao) {
      case 'substituir':
        return maximo;
      case 'cursor': {
        const sel = this.#selecaoAberta ?? { inicio: atual.length, fim: atual.length };
        const antes = atual.slice(0, sel.inicio);
        const depois = atual.slice(sel.fim);
        const separadores = (antes && !/\s$/.test(antes) ? 1 : 0) + (depois && !/^\s/.test(depois) ? 1 : 0);
        return Math.max(0, maximo - antes.length - depois.length - separadores);
      }
      default: {
        const base = atual.replace(/\s+$/, '');
        return Math.max(0, maximo - base.length - (base ? 1 : 0));
      }
    }
  }

  abrir() {
    if (this.#aberto || this.hasAttribute('desabilitado')) return;
    const campo = this.campo;
    this.#campoAberto = campo;
    this.#selecaoAberta = ehCampoDeValor(campo) ? lerSelecao(campo) : null;
    this.#intervaloAberto = this.#lerIntervaloEditavel(campo);
    this.#editado = false;
    this.#rascunho = '';
    this.#aberto = true;
    this.#voz.idioma = this.getAttribute('idioma') || 'pt-BR';
    this.#voz.tempoLimiteSilencioMs = this.#silencioMs;

    const dialog = this.#el.dialog;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    this.#emitir('ditado-voz-aberto');
    this.#voz.iniciar();
    this.#atualizar();
  }

  fechar() {
    if (!this.#aberto) return;
    const dialog = this.#el.dialog;
    if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    this.#voz.limpar();
    this.#aberto = false;
    this.#editado = false;
    this.#rascunho = '';
    this.#campoAberto = null;
    this.#selecaoAberta = null;
    this.#intervaloAberto = null;
    this.#emitir('ditado-voz-fechado');
    this.#atualizar();
  }

  // ---------- Internos ----------

  get #modoInsercao() {
    const modo = this.getAttribute('modo-insercao') ?? 'acrescentar';
    return MODOS_INSERCAO.has(modo) ? modo : 'acrescentar';
  }

  get #silencioMs() {
    const valor = Number(this.getAttribute('silencio-ms'));
    return this.hasAttribute('silencio-ms') && Number.isFinite(valor) ? valor : TEMPO_LIMITE_SILENCIO_MS;
  }

  get #podeConfirmar() {
    return !this.#voz.ouvindo && this.texto.trim().length > 0 && this.limiteRestante > 0;
  }

  #montar() {
    this.#raiz.innerHTML = MARCACAO;
    const q = (s) => this.#raiz.querySelector(s);
    this.#el = {
      gatilho: q('.gatilho'),
      gatilhoTexto: q('.gatilho-texto'),
      dialog: q('.modal'),
      titulo: q('.titulo'),
      badge: q('.badge'),
      fechar: q('.fechar'),
      status: q('.status'),
      dica: q('.status-dica'),
      instrucao: q('.instrucao'),
      anuncio: q('.anuncio'),
      erro: q('.alerta--erro'),
      transcricao: q('.transcricao'),
      aviso: q('.alerta--aviso'),
      parar: q('.parar'),
      acoes: q('.acoes'),
      repetir: q('.repetir'),
      enviar: q('.enviar'),
      ouvir: q('.ouvir')
    };

    const e = this.#el;
    e.gatilho.addEventListener('click', () => this.abrir());
    e.fechar.addEventListener('click', () => this.fechar());
    // Evita fechar por Esc e perder o texto; o fechamento é sempre explícito.
    e.dialog.addEventListener('cancel', (evento) => evento.preventDefault());
    e.parar.addEventListener('click', () => this.#voz.parar());
    e.repetir.addEventListener('click', () => {
      this.#editado = false;
      this.#rascunho = '';
      this.#voz.iniciar();
    });
    e.transcricao.addEventListener('input', () => {
      this.#editado = true;
      this.#rascunho = e.transcricao.value;
      this.#atualizar();
    });
    e.ouvir.addEventListener('click', () => {
      if (this.#voz.lendoEmVozAlta) this.#voz.pararLeitura();
      else this.#voz.lerEmVozAlta(this.texto);
    });
    e.enviar.addEventListener('click', () => this.#confirmar());
    this.#raiz.querySelector('slot').addEventListener('slotchange', () => this.#atualizar());

    this.#montado = true;
  }

  #confirmar() {
    if (!this.#podeConfirmar) return;
    const limite = this.limiteRestante;
    const texto = this.texto.trim().slice(0, limite).trim();
    if (!texto) return;

    const campo = this.#campoAberto;
    const selecao = this.#selecaoAberta;
    const intervalo = this.#intervaloAberto;
    const prosseguir = this.dispatchEvent(
      new CustomEvent('ditado-voz-confirmado', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: { texto, campo }
      })
    );
    this.fechar();
    if (prosseguir && campo) this.#inserir(campo, texto, selecao, intervalo);
  }

  #inserir(campo, texto, selecao, intervalo) {
    const modo = this.#modoInsercao;

    if (ehEditavel(campo)) {
      this.#inserirEmEditavel(campo, texto, modo, intervalo);
      despacharEventosDeEdicao(campo, texto);
      campo.focus?.();
      return;
    }
    if (!ehCampoDeValor(campo)) return;

    const atual = campo.value ?? '';
    let novo;
    let cursor;
    if (modo === 'substituir') {
      novo = texto;
      cursor = novo.length;
    } else if (modo === 'cursor') {
      const sel = selecao ?? { inicio: atual.length, fim: atual.length };
      const antes = atual.slice(0, sel.inicio);
      const depois = atual.slice(sel.fim);
      const sepAntes = antes && !/\s$/.test(antes) ? ' ' : '';
      const sepDepois = depois && !/^\s/.test(depois) ? ' ' : '';
      novo = antes + sepAntes + texto + sepDepois + depois;
      cursor = (antes + sepAntes + texto).length;
    } else {
      const base = atual.replace(/\s+$/, '');
      novo = base ? `${base} ${texto}` : texto;
      cursor = novo.length;
    }
    if (campo.maxLength >= 0) novo = novo.slice(0, campo.maxLength);

    definirValorNativo(campo, novo);
    despacharEventosDeEdicao(campo, texto);
    campo.focus?.();
    try {
      const pos = Math.min(cursor, novo.length);
      campo.setSelectionRange?.(pos, pos);
    } catch {
      // Tipos sem suporte a seleção.
    }
  }

  #inserirEmEditavel(campo, texto, modo, intervalo) {
    const doc = campo.ownerDocument ?? document;
    if (modo === 'substituir') {
      campo.textContent = texto;
      return;
    }
    if (modo === 'cursor' && intervalo) {
      const antes = intervalo.startContainer.textContent?.slice(0, intervalo.startOffset) ?? '';
      const no = doc.createTextNode((antes && !/\s$/.test(antes) ? ' ' : '') + texto + ' ');
      intervalo.deleteContents();
      intervalo.insertNode(no);
      return;
    }
    const atual = campo.textContent ?? '';
    campo.append(doc.createTextNode((atual.trim() && !/\s$/.test(atual) ? ' ' : '') + texto));
  }

  #lerIntervaloEditavel(campo) {
    if (!ehEditavel(campo)) return null;
    try {
      const selecao = (campo.ownerDocument ?? document).getSelection?.();
      if (!selecao || selecao.rangeCount === 0) return null;
      const intervalo = selecao.getRangeAt(0);
      return campo.contains(intervalo.commonAncestorContainer) ? intervalo.cloneRange() : null;
    } catch {
      return null;
    }
  }

  #emitir(nome) {
    this.dispatchEvent(new CustomEvent(nome, { bubbles: true, composed: true }));
  }

  #atualizarHost(nome, ativo, valor = '') {
    if (ativo) {
      if (this.getAttribute(nome) !== valor) this.setAttribute(nome, valor);
    } else if (this.hasAttribute(nome)) {
      this.removeAttribute(nome);
    }
  }

  #atualizar() {
    if (!this.#montado) return;
    const e = this.#el;
    const voz = this.#voz;
    const ouvindo = voz.ouvindo;
    const texto = this.texto;
    const temTexto = texto.trim().length > 0;
    const rotulo = this.getAttribute('rotulo') || 'Falar por voz';
    const variante = this.getAttribute('variante') === 'botao' ? 'botao' : 'icone';

    // Host: modo de exibição e suporte do navegador.
    const filho = this.querySelector(SELETOR_CAMPO);
    const envolver = !!filho && !this.hasAttribute('for') && !this.hasAttribute('alvo');
    this.#atualizarHost('modo', envolver, 'envolver');
    this.#atualizarHost('campo', envolver, filho?.localName === 'input' ? 'linha' : 'bloco');
    this.#atualizarHost('nao-suportado', !voz.suportado);

    // Gatilho.
    e.gatilho.className = `gatilho gatilho--${variante}`;
    e.gatilhoTexto.textContent = rotulo;
    e.gatilhoTexto.classList.toggle('sr-only', variante === 'icone');
    e.gatilho.title = variante === 'icone' ? rotulo : '';
    e.gatilho.disabled = this.hasAttribute('desabilitado');
    e.gatilho.setAttribute('aria-expanded', String(this.#aberto));

    // Modal.
    e.titulo.textContent = this.getAttribute('titulo') || 'Ditado por voz';
    e.dialog.setAttribute('aria-live', ouvindo ? 'off' : 'polite');
    e.badge.classList.toggle('badge--ouvindo', ouvindo);
    e.status.hidden = !ouvindo;
    e.dica.textContent = this.#silencioMs > 0
      ? `Encerra automaticamente após ${Math.max(1, Math.round(this.#silencioMs / 1000))}s em silêncio`
      : '';
    e.instrucao.hidden = ouvindo;
    e.anuncio.textContent =
      this.#aberto && !ouvindo && temTexto
        ? 'Gravação encerrada. Revise o texto transcrito antes de enviar.'
        : '';

    e.erro.hidden = !voz.erro;
    e.erro.textContent = voz.erro ?? '';

    e.transcricao.readOnly = ouvindo;
    e.transcricao.classList.toggle('transcricao--ouvindo', ouvindo);
    e.transcricao.placeholder = ouvindo ? 'Transcrevendo sua fala...' : 'Nenhum texto transcrito ainda.';
    if (!this.#editado && e.transcricao.value !== texto) e.transcricao.value = texto;

    const limite = this.#aberto ? this.limiteRestante : Infinity;
    const excede = texto.trim().length > limite;
    e.aviso.hidden = !excede;
    e.aviso.textContent = excede
      ? `O texto ultrapassa o espaço restante (${limite} caracteres) e será ajustado ao enviar.`
      : '';

    e.parar.hidden = !ouvindo;
    e.acoes.hidden = ouvindo;
    e.enviar.disabled = !this.#podeConfirmar;
    e.ouvir.hidden = ouvindo || !voz.suportaLeituraVoz || !temTexto;
    e.ouvir.textContent = voz.lendoEmVozAlta ? 'Parar leitura' : 'Ouvir texto';
  }
}

/**
 * Registra o elemento com o nome informado (padrão `ditado-voz`).
 * Seguro para chamar mais de uma vez.
 */
export function definirDitadoVoz(nome = 'ditado-voz') {
  const registro = globalThis.customElements;
  if (!registro || registro.get(nome)) return;
  registro.define(nome, nome === 'ditado-voz' ? DitadoVozElement : class extends DitadoVozElement {});
}

definirDitadoVoz();
