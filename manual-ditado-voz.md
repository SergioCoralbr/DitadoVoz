# Manual do `<ditado-voz>`

26/11/2026

## Visão geral

O `<ditado-voz>` adiciona um botão de microfone a qualquer campo de texto: a pessoa fala, revisa a transcrição num modal e envia o texto para o campo. É um Web Component em JavaScript puro, sem dependências, com cerca de 21 KB minificado (7 KB com gzip).

Fluxo de uso:

1. A pessoa clica no botão de microfone e o modal abre com o microfone já ligado.
2. Ela fala; o texto aparece em tempo real. Após 3 s de silêncio o microfone desliga sozinho.
3. Ela pode corrigir o texto, ouvi-lo em voz alta ou ditar de novo.
4. Em **Enviar**, o texto entra no campo e o componente dispara `input` e `change`.

Funciona com `textarea`, `input` de texto e elementos `contenteditable`, em HTML puro ou em qualquer framework. O visual segue o gov.br DS e pode ser ajustado por variáveis CSS.

## Requisitos

O componente precisa de um navegador com reconhecimento de voz e de uma página em contexto seguro.

| Requisito | Detalhe |
| --- | --- |
| Navegadores | Chrome, Edge, Safari (desktop e iOS) e Chrome Android. No Firefox o botão não aparece e o campo funciona normalmente. |
| Contexto seguro | `https://` ou `http://localhost`. Em `http://192.168...` o navegador bloqueia o microfone. |
| Permissão | A pessoa precisa autorizar o microfone na primeira vez. |
| Rede | O Chrome transcreve nos servidores do Google; sem internet, aparece erro de conexão. |

**Privacidade (LGPD):** o componente não envia áudio a nenhum servidor próprio, mas o motor do navegador pode enviar o áudio ao fabricante (Google no Chrome, Apple no Safari). Avise as pessoas quando o campo puder receber dados sensíveis.

## Instalação

O jeito mais simples é copiar um arquivo da pasta `dist/` para o seu projeto. O pacote é privado e não está no npm, então para instalá-lo como dependência use o caminho local ou o repositório git.

| Opção | Quando usar | Como |
| --- | --- | --- |
| `dist/ditado-voz.js` (ESM) | Páginas com `<script type="module">` ou bundlers | Copie o arquivo e importe-o |
| `dist/ditado-voz.iife.js` | Páginas antigas, sem módulos ES | Copie o arquivo e use `<script src>` |
| Dependência local | Projetos com npm, pnpm ou yarn | `npm install ../ditado-voz-webcomponent` |

**Opção 1: módulo ES**

```html
<script type="module" src="/js/ditado-voz.js"></script>
```

**Opção 2: script clássico**

```html
<script src="/js/ditado-voz.iife.js"></script>
```

**Opção 3: dependência do projeto**

```bash
npm install ../ditado-voz-webcomponent
# ou: pnpm add file:../ditado-voz-webcomponent
```

```js
import 'ditado-voz-webcomponent';
```

O import registra a tag `<ditado-voz>` sozinho; não há nada a inicializar. Para usar outro nome de tag, chame `definirDitadoVoz('meu-ditado')`.

Se alterar o código em `src/`, gere o `dist/` de novo com `pnpm build`. O pacote inclui tipos TypeScript em `src/ditado-voz.d.ts`.

## Uso básico

Há três formas de ligar o botão a um campo; a mais comum é envolver o campo com a tag.

**1. Envolvendo o campo** (o botão fica dentro dele, no canto inferior direito)

```html
<ditado-voz>
  <textarea maxlength="500" style="padding-right: 56px"></textarea>
</ditado-voz>
```

Deixe um `padding-right` no campo (cerca de 56 px no `textarea` e 48 px no `input`) para o texto não passar por baixo do botão.

**2. Botão separado, apontando pelo id**

```html
<input id="assunto" type="text" />
<ditado-voz for="assunto" variante="botao"></ditado-voz>
```

**3. Apontando por seletor CSS**

```html
<div id="editor" contenteditable="true"></div>
<ditado-voz alvo="#editor"></ditado-voz>
```

Exemplo completo, pronto para salvar como `.html` e abrir em `localhost`:

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <script type="module" src="./ditado-voz.js"></script>
</head>
<body>
  <label for="obs">Observações</label>
  <ditado-voz modo-insercao="cursor">
    <textarea id="obs" rows="5" maxlength="500" style="width:100%; padding-right:56px"></textarea>
  </ditado-voz>
</body>
</html>
```

## Referência da API

Tudo se configura por atributos HTML; métodos e eventos servem para controlar o componente por JavaScript.

### Atributos

| Atributo | Valores | Padrão | O que faz |
| --- | --- | --- | --- |
| `for` | id | — | Campo de destino pelo id. |
| `alvo` | seletor CSS | — | Campo de destino por seletor. Sem `for` nem `alvo`, usa o campo filho. |
| `modo-insercao` | `acrescentar`, `cursor`, `substituir` | `acrescentar` | Onde o texto entra: no final, na posição do cursor ou no lugar do conteúdo. |
| `limite` | número | `maxlength` do campo | Caracteres disponíveis. Acima disso o modal avisa e corta o texto ao enviar. |
| `variante` | `icone`, `botao` | `icone` | Botão redondo só com ícone, ou botão com texto. |
| `rotulo` | texto | `Falar por voz` | Texto do botão (ou `aria-label` na variante ícone). |
| `titulo` | texto | `Ditado por voz` | Título do modal. |
| `idioma` | código BCP 47 | `pt-BR` | Idioma do reconhecimento e da leitura em voz alta. |
| `silencio-ms` | número | `3000` | Desliga o microfone após esse tempo em silêncio. `0` desativa. |
| `somente-mobile` | booleano | ausente | Esconde o botão em telas a partir de 768 px. |
| `desabilitado` | booleano | ausente | Desabilita o botão. |

### Métodos e propriedades

| Nome | Tipo | O que faz |
| --- | --- | --- |
| `abrir()` | método | Abre o modal e liga o microfone. |
| `fechar()` | método | Fecha o modal. |
| `aberto` | boolean (leitura) | Se o modal está aberto. |
| `texto` | string (leitura) | Texto transcrito no momento. |
| `campo` | HTMLElement ou null | Campo de destino resolvido. |
| `limiteRestante` | number (leitura) | Caracteres ainda disponíveis no campo. |

### Eventos

| Evento | `detail` | Quando |
| --- | --- | --- |
| `ditado-voz-aberto` | — | O modal abriu e o microfone ligou. |
| `ditado-voz-fechado` | — | O modal fechou (por envio ou pelo X). |
| `ditado-voz-confirmado` | `{ texto, campo }` | A pessoa clicou em **Enviar**. Cancelável. |

Para tratar o texto você mesmo (enviar a uma API, por exemplo), cancele o evento e a inserção automática não acontece:

```js
const ditado = document.querySelector('ditado-voz');
ditado.addEventListener('ditado-voz-confirmado', (e) => {
  e.preventDefault();
  console.log('Texto ditado:', e.detail.texto);
});
```

## Personalização visual

O componente usa as cores do gov.br DS quando elas existem na página; fora disso, ajuste as variáveis CSS abaixo.

| Variável | Padrão | Afeta |
| --- | --- | --- |
| `--ditado-voz-cor-primaria` | `#1351b4` | Botão e destaques |
| `--ditado-voz-cor-primaria-hover` | `#0c326f` | Botão ao passar o mouse |
| `--ditado-voz-cor-primaria-clara` | `#edf5ff` | Fundos claros |
| `--ditado-voz-cor-borda` | `#c5d4eb` | Bordas |
| `--ditado-voz-cor-texto-forte` | `#071d41` | Títulos e texto principal |
| `--ditado-voz-cor-perigo` | `#e52207` | Erros e limite estourado |
| `--ditado-voz-cor-aviso-fundo` | `#fff5c2` | Fundo dos avisos |
| `--ditado-voz-cor-erro-fundo` | `#fde0db` | Fundo das mensagens de erro |
| `--ditado-voz-fonte` | herdada | Fonte do botão e do modal |
| `--ditado-voz-raio-modal` | `16px` | Arredondamento do modal |
| `--ditado-voz-direita` | `10px` | Posição do botão dentro do campo |
| `--ditado-voz-inferior` | `10px` | Posição do botão dentro do campo |

Para estilos que as variáveis não cobrem, use as partes expostas: `gatilho` (o botão), `modal` e `cartao` (o conteúdo do modal).

```css
ditado-voz {
  --ditado-voz-cor-primaria: #0a7d3e;
  --ditado-voz-fonte: Inter, sans-serif;
}
ditado-voz::part(gatilho) {
  box-shadow: 0 2px 6px rgb(0 0 0 / .2);
}
```

## Integração com frameworks

Em qualquer framework, basta importar o pacote uma vez e usar a tag. Ao inserir o texto, o componente dispara `input` e `change` no campo, então `v-model`, `ngModel`, Reactive Forms e campos controlados do React se atualizam sozinhos.

### HTML puro, PHP, JSP, Razor, Django e similares

Inclua o `<script>` no layout base e use a tag nos templates. Não há outro passo.

### React

```jsx
import 'ditado-voz-webcomponent';

export function Comentario() {
  const [texto, setTexto] = useState('');
  return (
    <ditado-voz>
      <textarea value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={500} />
    </ditado-voz>
  );
}
```

No React 18 ou anterior, ouça eventos do componente com `ref` e `addEventListener`; `onDitado-voz-confirmado` não funciona. Em TypeScript, declare a tag em `JSX.IntrinsicElements` se o compilador reclamar.

### Vue 3

Avise o compilador de que a tag é um custom element, em `vite.config`:

```js
vue({
  template: { compilerOptions: { isCustomElement: (tag) => tag === 'ditado-voz' } }
})
```

```vue
<script setup>
import 'ditado-voz-webcomponent';
const texto = ref('');
</script>

<template>
  <ditado-voz><textarea v-model="texto" /></ditado-voz>
</template>
```

### Angular

Importe o pacote em `main.ts` e adicione `CUSTOM_ELEMENTS_SCHEMA` ao componente que usa a tag:

```ts
// main.ts
import 'ditado-voz-webcomponent';

// comentario.component.ts
@Component({
  selector: 'app-comentario',
  standalone: true,
  imports: [ReactiveFormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<ditado-voz><textarea [formControl]="comentario"></textarea></ditado-voz>`
})
export class ComentarioComponent {
  comentario = new FormControl('');
}
```

### Svelte, Solid, Lit e outros

Importe o pacote e use a tag como qualquer elemento HTML. Esses frameworks aceitam custom elements sem configuração.

## Solução de problemas

A maioria dos problemas vem do navegador ou do endereço da página, não do componente.

| Sintoma | Causa provável | Solução |
| --- | --- | --- |
| O botão não aparece | Navegador sem reconhecimento de voz (ex.: Firefox), ou `somente-mobile` em tela grande | Teste no Chrome ou Edge; confira os atributos |
| "Permissão do microfone negada" | A pessoa bloqueou o microfone, ou a página não está em HTTPS | Libere o microfone no cadeado da barra de endereço; sirva por `https://` ou `localhost` |
| "Nenhum microfone foi encontrado" | Sem microfone conectado ou habilitado | Conecte um microfone e confira as configurações do sistema |
| "Falha de conexão" | Sem internet; o Chrome transcreve no servidor do Google | Verifique a rede e tente de novo |
| "Nenhuma fala foi identificada" | Silêncio pelo tempo de `silencio-ms` | Clique em **Falar novamente** e fale perto do microfone |
| O texto entra mas o formulário não atualiza | O framework não escuta `input`/`change` no campo certo | Confira se o `v-model`/`formControl` está no campo de destino, não na tag `<ditado-voz>` |
| Vue ou Angular avisam "unknown element" | Tag não declarada como custom element | Configure `isCustomElement` (Vue) ou `CUSTOM_ELEMENTS_SCHEMA` (Angular) |
| Texto passa por baixo do botão | Falta `padding-right` no campo | Use ~56 px no `textarea` e ~48 px no `input` |
| O texto foi cortado | Passou do `maxlength` ou do `limite` | Aumente o limite ou avise a pessoa; o modal já mostra o aviso |

Para ver o componente funcionando antes de integrar, rode a demonstração do repositório com `pnpm dev` e abra `http://localhost:5180/demo/`.
