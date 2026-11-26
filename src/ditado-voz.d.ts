export declare const TEMPO_LIMITE_SILENCIO_MS: number;

export interface DitadoVozConfirmadoDetalhe {
  /** Texto revisado e já ajustado ao espaço disponível. */
  texto: string;
  /** Campo de destino resolvido, ou `null` quando o elemento só emite o evento. */
  campo: HTMLElement | null;
}

export declare class ReconhecimentoVoz {
  constructor(opcoes?: {
    idioma?: string;
    tempoLimiteSilencioMs?: number;
    aoMudar?: () => void;
    janela?: unknown;
  });
  idioma: string;
  tempoLimiteSilencioMs: number;
  readonly ouvindo: boolean;
  readonly lendoEmVozAlta: boolean;
  readonly textoFinal: string;
  readonly textoParcial: string;
  readonly erro: string | null;
  readonly suportado: boolean;
  readonly suportaLeituraVoz: boolean;
  readonly textoTranscrito: string;
  iniciar(): boolean;
  parar(): void;
  limpar(): void;
  lerEmVozAlta(texto: string): void;
  pararLeitura(): void;
}

export declare class DitadoVozElement extends HTMLElement {
  /** Campo de destino resolvido por `for`, `alvo` ou campo filho. */
  readonly campo: HTMLElement | null;
  readonly aberto: boolean;
  readonly texto: string;
  readonly limiteRestante: number;
  abrir(): void;
  fechar(): void;
}

export declare function definirDitadoVoz(nome?: string): void;

declare global {
  interface HTMLElementTagNameMap {
    'ditado-voz': DitadoVozElement;
  }
  interface HTMLElementEventMap {
    'ditado-voz-confirmado': CustomEvent<DitadoVozConfirmadoDetalhe>;
    'ditado-voz-aberto': CustomEvent<void>;
    'ditado-voz-fechado': CustomEvent<void>;
  }
}
