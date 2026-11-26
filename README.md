# `<ditado-voz>`

Web Component em JavaScript puro que adiciona um botão de microfone a qualquer caixa de texto. O botão abre um modal em que a pessoa fala, confere ou corrige a transcrição e envia o texto para o campo.

- Sem dependências: um arquivo de ~21 KB minificado (~7 KB com gzip). Funciona em HTML simples, React, Vue, Angular ou qualquer outro framework.
- Funciona com `textarea`, `input` de texto e elementos `contenteditable`.
- Usa a Web Speech API do navegador e o visual do gov.br DS, que pode ser ajustado por variáveis CSS.
- Modal acessível: `<dialog>` nativo, foco preso no modal, anúncios para leitores de tela e opção de ouvir o texto em voz alta.

## Uso rápido

```html
<script type="module" src="dist/ditado-voz.js"></script>

<!-- 1. Envolvendo o campo: o botão fica dentro dele -->
<ditado-voz>
  <textarea maxlength="500"></textarea>
</ditado-voz>

<!-- 2. Botão separado, apontando para o campo pelo id -->
<input id="assunto" type="text" />
<ditado-voz for="assunto" variante="botao"></ditado-voz>

<!-- 3. Apontando por seletor CSS -->
<ditado-voz alvo="#editor"></ditado-voz>
```

Sem módulos ES, use `dist/ditado-voz.iife.js` com `<script src="...">`.

## Atributos

| Atributo | Valores | Padrão | Descrição |
|---|---|---|---|
| `for` | id | — | Campo de destino pelo id. |
| `alvo` | seletor CSS | — | Campo de destino por seletor. Sem `for` nem `alvo`, usa o campo filho. |
| `modo-insercao` | `acrescentar`, `cursor`, `substituir` | `acrescentar` | Onde o texto entra: no final, na posição do cursor ou no lugar do conteúdo atual. |
| `limite` | número | `maxlength` do campo | Caracteres disponíveis. Acima disso, o modal avisa e corta o texto ao enviar. |
| `variante` | `icone`, `botao` | `icone` | Botão redondo só com ícone, ou botão com texto. |
| `rotulo` | texto | `Falar por voz` | Texto do botão (ou `aria-label` na variante ícone). |
| `titulo` | texto | `Ditado por voz` | Título do modal. |
| `idioma` | código BCP 47 | `pt-BR` | Idioma do reconhecimento e da leitura em voz alta. |
| `silencio-ms` | número | `3000` | Desliga o microfone após esse tempo em silêncio. `0` desativa. |
| `somente-mobile` | booleano | ausente | Esconde o botão em telas a partir de 768 px. |
| `desabilitado` | booleano | ausente | Desabilita o botão. |

Em navegadores sem reconhecimento de voz (ex.: Firefox), o botão não aparece. O campo continua funcionando normalmente.

## Eventos

| Evento | `detail` | Quando |
|---|---|---|
| `ditado-voz-aberto` | — | O modal abriu e o microfone foi ligado. |
| `ditado-voz-fechado` | — | O modal fechou (por envio ou pelo X). |
| `ditado-voz-confirmado` | `{ texto, campo }` | A pessoa clicou em **Enviar**. **Cancelável**: `event.preventDefault()` impede a inserção automática para você tratar o texto. |

Ao inserir, o componente dispara `input` e `change` no campo. Assim `v-model` (Vue), `ngModel`/Reactive Forms (Angular) e campos controlados do React são atualizados.

## Métodos e propriedades

`abrir()`, `fechar()`, `aberto`, `texto`, `campo` e `limiteRestante`.

## Frameworks

**React**

```jsx
import 'ditado-voz-webcomponent';

<ditado-voz>
  <textarea value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={500} />
</ditado-voz>
```

**Vue**: em `vite.config`, marque `ditado-voz` como custom element (`compilerOptions.isCustomElement: (tag) => tag === 'ditado-voz'`).

```vue
<ditado-voz><textarea v-model="texto" /></ditado-voz>
```

**Angular**: importe o pacote em `main.ts` e adicione `CUSTOM_ELEMENTS_SCHEMA` ao componente.

```html
<ditado-voz><textarea [formControl]="comentario"></textarea></ditado-voz>
```

## Aparência

Por padrão, o componente usa as variáveis do gov.br DS quando elas existem na página. Para mudar a aparência:

```css
ditado-voz {
  --ditado-voz-cor-primaria: #1351b4;
  --ditado-voz-cor-primaria-hover: #0c326f;
  --ditado-voz-cor-primaria-clara: #edf5ff;
  --ditado-voz-cor-borda: #c5d4eb;
  --ditado-voz-cor-texto-forte: #071d41;
  --ditado-voz-cor-perigo: #e52207;
  --ditado-voz-fonte: Rawline, Raleway, sans-serif;
  --ditado-voz-raio-modal: 16px;
  --ditado-voz-direita: 10px;   /* posição do botão dentro do campo */
  --ditado-voz-inferior: 10px;
}
ditado-voz::part(gatilho) { /* estilos extras do botão */ }
```

No modo que envolve o campo, deixe um `padding-right` no campo (~56 px no textarea, ~48 px no input) para o texto não passar por baixo do botão.

## Requisitos e privacidade

- **Contexto seguro**: o microfone só funciona em `https://` ou `http://localhost`. Em um endereço `http://192.168...`, o navegador bloqueia o acesso.
- **Navegadores**: Chrome, Edge, Safari (desktop e iOS) e Chrome Android. Firefox não tem reconhecimento de voz.
- **LGPD**: o componente não envia áudio a nenhum servidor próprio. Mas o motor de transcrição do navegador pode enviar o áudio ao fabricante (Google no Chrome, Apple no Safari). Informe isso às pessoas quando houver dados sensíveis.

## Desenvolvimento

```bash
pnpm install
pnpm dev        # demonstração em http://localhost:5180/demo/
pnpm test       # testes (Vitest + happy-dom)
pnpm build      # gera dist/ditado-voz.js (ESM) e dist/ditado-voz.iife.js
```

O componente foi extraído de `mfe-ditado-voz` (Angular) do MFE do cartão de vacinação, com o mesmo comportamento: o microfone liga ao abrir, desliga sozinho após silêncio, o texto pode ser editado antes de enviar, o modal não fecha por Esc nem por clique fora, e há leitura em voz alta.
