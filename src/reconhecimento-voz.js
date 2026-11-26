/**
 * Encapsula a Web Speech API nativa do navegador (`SpeechRecognition` / `webkitSpeechRecognition`)
 * e a leitura em voz alta (`speechSynthesis`), sem dependências e sem backend próprio.
 *
 * Privacidade (LGPD): a aplicação não envia o áudio a servidores próprios, mas o motor de
 * transcrição do navegador (ex.: Google no Chrome, Apple no Safari) pode enviá-lo aos servidores
 * do fabricante. Apenas a leitura em voz alta opera localmente.
 */

export const TEMPO_LIMITE_SILENCIO_MS = 3_000;

export const MENSAGENS_ERRO = {
  'not-allowed':
    'Permissão do microfone negada. Libere o acesso ao microfone nas configurações do navegador para usar o ditado por voz.',
  'service-not-allowed': 'O serviço de reconhecimento de voz não está liberado neste navegador.',
  'audio-capture': 'Nenhum microfone foi encontrado neste dispositivo.',
  'no-speech':
    'Nenhuma fala foi identificada. Toque em "Falar novamente" e fale próximo ao microfone.',
  network: 'Não foi possível transcrever agora por falha de conexão. Tente novamente em instantes.'
};

const MENSAGEM_ERRO_GENERICA = 'Não foi possível concluir a transcrição de voz. Tente novamente.';

/** Retorna o construtor de reconhecimento de voz disponível, ou `null`. */
export function obterConstrutorReconhecimento(janela = globalThis) {
  return janela?.SpeechRecognition ?? janela?.webkitSpeechRecognition ?? null;
}

export class ReconhecimentoVoz {
  #janela;
  #aoMudar;
  #instancia = null;
  #timerSilencio = null;
  #detectouFala = false;

  idioma;
  tempoLimiteSilencioMs;

  ouvindo = false;
  lendoEmVozAlta = false;
  textoFinal = '';
  textoParcial = '';
  erro = null;

  /**
   * @param {{ idioma?: string, tempoLimiteSilencioMs?: number, aoMudar?: () => void, janela?: any }} [opcoes]
   */
  constructor({
    idioma = 'pt-BR',
    tempoLimiteSilencioMs = TEMPO_LIMITE_SILENCIO_MS,
    aoMudar = () => {},
    janela = globalThis
  } = {}) {
    this.idioma = idioma;
    this.tempoLimiteSilencioMs = tempoLimiteSilencioMs;
    this.#aoMudar = aoMudar;
    this.#janela = janela;
  }

  get suportado() {
    return obterConstrutorReconhecimento(this.#janela) !== null;
  }

  get suportaLeituraVoz() {
    return (
      !!this.#janela?.speechSynthesis && typeof this.#janela?.SpeechSynthesisUtterance === 'function'
    );
  }

  get textoTranscrito() {
    return [this.textoFinal.trim(), this.textoParcial.trim()].filter(Boolean).join(' ');
  }

  iniciar() {
    const Construtor = obterConstrutorReconhecimento(this.#janela);
    if (!Construtor) {
      this.erro = 'Seu navegador não oferece suporte a ditado por voz.';
      this.#notificar();
      return false;
    }

    this.pararLeitura();
    this.#encerrarInstanciaAtual();
    this.erro = null;
    this.textoFinal = '';
    this.textoParcial = '';
    this.#detectouFala = false;

    try {
      const instancia = new Construtor();
      instancia.lang = this.idioma;
      instancia.continuous = true;
      instancia.interimResults = true;
      instancia.maxAlternatives = 1;

      instancia.onstart = () => {
        this.ouvindo = true;
        this.erro = null;
        this.#iniciarTimerSilencio();
        this.#notificar();
      };

      instancia.onresult = (evento) => {
        let finais = '';
        let parciais = '';
        for (let i = 0; i < evento.results.length; i++) {
          const resultado = evento.results[i];
          const trecho = resultado?.[0]?.transcript?.trim() ?? '';
          if (!trecho) continue;
          if (resultado.isFinal) {
            finais = finais ? `${finais} ${trecho}` : trecho;
          } else {
            parciais = parciais ? `${parciais} ${trecho}` : trecho;
          }
        }
        if (finais || parciais) {
          this.#detectouFala = true;
          this.#iniciarTimerSilencio();
        }
        this.textoFinal = finais;
        this.textoParcial = parciais;
        this.#notificar();
      };

      instancia.onerror = (evento) => {
        this.#limparTimerSilencio();
        this.ouvindo = false;
        const codigo = evento?.error ?? '';
        if (codigo !== 'aborted') {
          this.erro = MENSAGENS_ERRO[codigo] ?? MENSAGEM_ERRO_GENERICA;
        }
        this.#notificar();
      };

      instancia.onend = () => {
        this.#limparTimerSilencio();
        if (this.textoParcial.trim()) {
          this.textoFinal = this.textoTranscrito;
          this.textoParcial = '';
        }
        this.ouvindo = false;
        this.#notificar();
      };

      this.#instancia = instancia;
      instancia.start();
      return true;
    } catch {
      this.#limparTimerSilencio();
      this.ouvindo = false;
      this.erro = 'Não foi possível iniciar o microfone neste dispositivo.';
      this.#notificar();
      return false;
    }
  }

  parar() {
    this.#limparTimerSilencio();
    if (!this.#instancia) {
      this.ouvindo = false;
      this.#notificar();
      return;
    }
    try {
      this.#instancia.stop();
    } catch {
      this.ouvindo = false;
      this.#notificar();
    }
  }

  limpar() {
    this.pararLeitura();
    this.#encerrarInstanciaAtual();
    this.ouvindo = false;
    this.textoFinal = '';
    this.textoParcial = '';
    this.erro = null;
    this.#notificar();
  }

  lerEmVozAlta(texto) {
    const limpo = texto.trim();
    if (!limpo || !this.suportaLeituraVoz) return;

    this.pararLeitura();
    const fala = new this.#janela.SpeechSynthesisUtterance(limpo);
    fala.lang = this.idioma;
    fala.onstart = () => this.#definirLeitura(true);
    fala.onend = () => this.#definirLeitura(false);
    fala.onerror = () => this.#definirLeitura(false);
    this.#janela.speechSynthesis.speak(fala);
  }

  pararLeitura() {
    try {
      this.#janela?.speechSynthesis?.cancel();
    } catch {
      // A fila de síntese pode já estar vazia.
    }
    if (this.lendoEmVozAlta) this.#definirLeitura(false);
  }

  #definirLeitura(valor) {
    this.lendoEmVozAlta = valor;
    this.#notificar();
  }

  #notificar() {
    this.#aoMudar();
  }

  #iniciarTimerSilencio() {
    this.#limparTimerSilencio();
    const limite = this.tempoLimiteSilencioMs;
    if (!(limite > 0)) return;

    this.#timerSilencio = setTimeout(() => {
      if (!this.ouvindo) return;
      const teveFala = this.#detectouFala;
      this.parar();
      if (!teveFala) {
        const segundos = Math.max(1, Math.round(limite / 1000));
        this.erro = `Nenhuma fala foi identificada em ${segundos} segundos. O microfone foi desativado automaticamente.`;
        this.#notificar();
      }
    }, limite);
  }

  #limparTimerSilencio() {
    if (this.#timerSilencio !== null) {
      clearTimeout(this.#timerSilencio);
      this.#timerSilencio = null;
    }
  }

  #encerrarInstanciaAtual() {
    this.#limparTimerSilencio();
    if (!this.#instancia) return;
    const antiga = this.#instancia;
    this.#instancia = null;
    antiga.onstart = null;
    antiga.onresult = null;
    antiga.onerror = null;
    antiga.onend = null;
    try {
      antiga.abort();
    } catch {
      // O reconhecimento pode já ter sido finalizado.
    }
  }
}
