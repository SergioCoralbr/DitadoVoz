var f=3e3,_={"not-allowed":"Permiss\xE3o do microfone negada. Libere o acesso ao microfone nas configura\xE7\xF5es do navegador para usar o ditado por voz.","service-not-allowed":"O servi\xE7o de reconhecimento de voz n\xE3o est\xE1 liberado neste navegador.","audio-capture":"Nenhum microfone foi encontrado neste dispositivo.","no-speech":'Nenhuma fala foi identificada. Toque em "Falar novamente" e fale pr\xF3ximo ao microfone.',network:"N\xE3o foi poss\xEDvel transcrever agora por falha de conex\xE3o. Tente novamente em instantes."},z="N\xE3o foi poss\xEDvel concluir a transcri\xE7\xE3o de voz. Tente novamente.";function g(a=globalThis){return a?.SpeechRecognition??a?.webkitSpeechRecognition??null}var u=class{#i;#e;#a=null;#n=null;#o=!1;idioma;tempoLimiteSilencioMs;ouvindo=!1;lendoEmVozAlta=!1;textoFinal="";textoParcial="";erro=null;constructor({idioma:t="pt-BR",tempoLimiteSilencioMs:e=3e3,aoMudar:i=()=>{},janela:o=globalThis}={}){this.idioma=t,this.tempoLimiteSilencioMs=e,this.#e=i,this.#i=o}get suportado(){return g(this.#i)!==null}get suportaLeituraVoz(){return!!this.#i?.speechSynthesis&&typeof this.#i?.SpeechSynthesisUtterance=="function"}get textoTranscrito(){return[this.textoFinal.trim(),this.textoParcial.trim()].filter(Boolean).join(" ")}iniciar(){let t=g(this.#i);if(!t)return this.erro="Seu navegador n\xE3o oferece suporte a ditado por voz.",this.#t(),!1;this.pararLeitura(),this.#d(),this.erro=null,this.textoFinal="",this.textoParcial="",this.#o=!1;try{let e=new t;return e.lang=this.idioma,e.continuous=!0,e.interimResults=!0,e.maxAlternatives=1,e.onstart=()=>{this.ouvindo=!0,this.erro=null,this.#l(),this.#t()},e.onresult=i=>{let o="",r="";for(let n=0;n<i.results.length;n++){let s=i.results[n],l=s?.[0]?.transcript?.trim()??"";l&&(s.isFinal?o=o?`${o} ${l}`:l:r=r?`${r} ${l}`:l)}(o||r)&&(this.#o=!0,this.#l()),this.textoFinal=o,this.textoParcial=r,this.#t()},e.onerror=i=>{this.#s(),this.ouvindo=!1;let o=i?.error??"";o!=="aborted"&&(this.erro=_[o]??z),this.#t()},e.onend=()=>{this.#s(),this.textoParcial.trim()&&(this.textoFinal=this.textoTranscrito,this.textoParcial=""),this.ouvindo=!1,this.#t()},this.#a=e,e.start(),!0}catch{return this.#s(),this.ouvindo=!1,this.erro="N\xE3o foi poss\xEDvel iniciar o microfone neste dispositivo.",this.#t(),!1}}parar(){if(this.#s(),!this.#a){this.ouvindo=!1,this.#t();return}try{this.#a.stop()}catch{this.ouvindo=!1,this.#t()}}limpar(){this.pararLeitura(),this.#d(),this.ouvindo=!1,this.textoFinal="",this.textoParcial="",this.erro=null,this.#t()}lerEmVozAlta(t){let e=t.trim();if(!e||!this.suportaLeituraVoz)return;this.pararLeitura();let i=new this.#i.SpeechSynthesisUtterance(e);i.lang=this.idioma,i.onstart=()=>this.#r(!0),i.onend=()=>this.#r(!1),i.onerror=()=>this.#r(!1),this.#i.speechSynthesis.speak(i)}pararLeitura(){try{this.#i?.speechSynthesis?.cancel()}catch{}this.lendoEmVozAlta&&this.#r(!1)}#r(t){this.lendoEmVozAlta=t,this.#t()}#t(){this.#e()}#l(){this.#s();let t=this.tempoLimiteSilencioMs;t>0&&(this.#n=setTimeout(()=>{if(!this.ouvindo)return;let e=this.#o;if(this.parar(),!e){let i=Math.max(1,Math.round(t/1e3));this.erro=`Nenhuma fala foi identificada em ${i} segundos. O microfone foi desativado automaticamente.`,this.#t()}},t))}#s(){this.#n!==null&&(clearTimeout(this.#n),this.#n=null)}#d(){if(this.#s(),!this.#a)return;let t=this.#a;this.#a=null,t.onstart=null,t.onresult=null,t.onerror=null,t.onend=null;try{t.abort()}catch{}}};var m=`<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
  <path d="M8 1a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 5 0v-4A2.5 2.5 0 0 0 8 1Z"/>
  <path d="M3.5 7.5a.75.75 0 0 0-1.5 0 6 6 0 0 0 5.25 5.95V15H5.5a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5H8.75v-1.55A6 6 0 0 0 14 7.5a.75.75 0 0 0-1.5 0 4.5 4.5 0 0 1-9 0Z"/>
</svg>`,A='<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>',k='<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="2"/></svg>',S=`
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
`,C=`
<style>${S}</style>
<slot></slot>
<button type="button" class="gatilho" part="gatilho" aria-haspopup="dialog" aria-expanded="false">
  ${m}<span class="gatilho-texto"></span>
</button>
<dialog class="modal" part="modal" aria-modal="true" aria-labelledby="titulo">
  <div class="cartao" part="cartao">
    <header class="cabecalho">
      <div class="titulo-bloco">
        <span class="badge" aria-hidden="true">${m}</span>
        <h2 id="titulo" class="titulo"></h2>
      </div>
      <button type="button" class="fechar" aria-label="Fechar ditado por voz">${A}</button>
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
      <button type="button" class="btn btn--primario parar" aria-label="Parar grava\xE7\xE3o de voz">${k}<span>Parar</span></button>
      <div class="acoes">
        <button type="button" class="btn btn--secundario repetir">Falar novamente</button>
        <button type="button" class="btn btn--primario enviar">Enviar</button>
      </div>
      <button type="button" class="btn btn--terciario ouvir"></button>
    </footer>
  </div>
</dialog>
`,x='textarea, input, [contenteditable]:not([contenteditable="false"])',L=new Set(["text","search","email","url","tel",""]),M=new Set(["acrescentar","cursor","substituir"]),T=globalThis.HTMLElement??class{};function y(a){if(!a||typeof a.getAttribute!="function")return!1;if(a.isContentEditable===!0)return!0;let t=a.getAttribute("contenteditable");return t!==null&&t!=="false"}function b(a){return!!a&&(a.localName==="textarea"||a.localName==="input"&&L.has((a.getAttribute("type")??"").toLowerCase()))}function N(a,t){let e=Object.getPrototypeOf(a),i=Object.getOwnPropertyDescriptor(e,"value")?.set;i?i.call(a,t):a.value=t}function w(a,t){let e=globalThis.InputEvent??globalThis.Event;a.dispatchEvent(new e("input",{bubbles:!0,composed:!0,inputType:"insertText",data:t})),a.dispatchEvent(new Event("change",{bubbles:!0}))}function I(a){try{let t=a.selectionStart,e=a.selectionEnd;if(typeof t=="number"&&typeof e=="number")return{inicio:t,fim:e}}catch{}return null}var p=class extends T{static observedAttributes=["for","alvo","variante","rotulo","titulo","limite","idioma","silencio-ms","modo-insercao","desabilitado"];#i;#e;#a={};#n=!1;#o=!1;#r=!1;#t="";#l=null;#s=null;#d=null;constructor(){super(),this.#i=this.attachShadow({mode:"open"}),this.#e=new u({aoMudar:()=>this.#c()})}connectedCallback(){this.#n||this.#v(),this.#c()}disconnectedCallback(){this.#o&&this.fechar()}attributeChangedCallback(){this.#n&&this.#c()}get campo(){let t=this.getAttribute("for"),e=this.getRootNode?.()??document;if(t)return e.getElementById?.(t)??document.getElementById(t);let i=this.getAttribute("alvo");return i?e.querySelector?.(i)??document.querySelector(i):this.querySelector(x)}get aberto(){return this.#o}get texto(){return this.#r?this.#t:this.#e.textoTranscrito}get limiteRestante(){let t=this.getAttribute("limite");if(t!==null&&t.trim()!==""&&!Number.isNaN(Number(t)))return Math.max(0,Number(t));let e=this.#l??this.campo;if(!b(e)||!(e.maxLength>=0))return 1/0;let i=e.maxLength,o=e.value??"";switch(this.#p){case"substituir":return i;case"cursor":{let r=this.#s??{inicio:o.length,fim:o.length},n=o.slice(0,r.inicio),s=o.slice(r.fim),l=(n&&!/\s$/.test(n)?1:0)+(s&&!/^\s/.test(s)?1:0);return Math.max(0,i-n.length-s.length-l)}default:{let r=o.replace(/\s+$/,"");return Math.max(0,i-r.length-(r?1:0))}}}abrir(){if(this.#o||this.hasAttribute("desabilitado"))return;let t=this.campo;this.#l=t,this.#s=b(t)?I(t):null,this.#d=this.#y(t),this.#r=!1,this.#t="",this.#o=!0,this.#e.idioma=this.getAttribute("idioma")||"pt-BR",this.#e.tempoLimiteSilencioMs=this.#h;let e=this.#a.dialog;typeof e.showModal=="function"?e.open||e.showModal():e.setAttribute("open",""),this.#b("ditado-voz-aberto"),this.#e.iniciar(),this.#c()}fechar(){if(!this.#o)return;let t=this.#a.dialog;typeof t.close=="function"?t.open&&t.close():t.removeAttribute("open"),this.#e.limpar(),this.#o=!1,this.#r=!1,this.#t="",this.#l=null,this.#s=null,this.#d=null,this.#b("ditado-voz-fechado"),this.#c()}get#p(){let t=this.getAttribute("modo-insercao")??"acrescentar";return M.has(t)?t:"acrescentar"}get#h(){let t=Number(this.getAttribute("silencio-ms"));return this.hasAttribute("silencio-ms")&&Number.isFinite(t)?t:3e3}get#f(){return!this.#e.ouvindo&&this.texto.trim().length>0&&this.limiteRestante>0}#v(){this.#i.innerHTML=C;let t=i=>this.#i.querySelector(i);this.#a={gatilho:t(".gatilho"),gatilhoTexto:t(".gatilho-texto"),dialog:t(".modal"),titulo:t(".titulo"),badge:t(".badge"),fechar:t(".fechar"),status:t(".status"),dica:t(".status-dica"),instrucao:t(".instrucao"),anuncio:t(".anuncio"),erro:t(".alerta--erro"),transcricao:t(".transcricao"),aviso:t(".alerta--aviso"),parar:t(".parar"),acoes:t(".acoes"),repetir:t(".repetir"),enviar:t(".enviar"),ouvir:t(".ouvir")};let e=this.#a;e.gatilho.addEventListener("click",()=>this.abrir()),e.fechar.addEventListener("click",()=>this.fechar()),e.dialog.addEventListener("cancel",i=>i.preventDefault()),e.parar.addEventListener("click",()=>this.#e.parar()),e.repetir.addEventListener("click",()=>{this.#r=!1,this.#t="",this.#e.iniciar()}),e.transcricao.addEventListener("input",()=>{this.#r=!0,this.#t=e.transcricao.value,this.#c()}),e.ouvir.addEventListener("click",()=>{this.#e.lendoEmVozAlta?this.#e.pararLeitura():this.#e.lerEmVozAlta(this.texto)}),e.enviar.addEventListener("click",()=>this.#g()),this.#i.querySelector("slot").addEventListener("slotchange",()=>this.#c()),this.#n=!0}#g(){if(!this.#f)return;let t=this.limiteRestante,e=this.texto.trim().slice(0,t).trim();if(!e)return;let i=this.#l,o=this.#s,r=this.#d,n=this.dispatchEvent(new CustomEvent("ditado-voz-confirmado",{bubbles:!0,composed:!0,cancelable:!0,detail:{texto:e,campo:i}}));this.fechar(),n&&i&&this.#m(i,e,o,r)}#m(t,e,i,o){let r=this.#p;if(y(t)){this.#x(t,e,r,o),w(t,e),t.focus?.();return}if(!b(t))return;let n=t.value??"",s,l;if(r==="substituir")s=e,l=s.length;else if(r==="cursor"){let c=i??{inicio:n.length,fim:n.length},d=n.slice(0,c.inicio),h=n.slice(c.fim),v=d&&!/\s$/.test(d)?" ":"",E=h&&!/^\s/.test(h)?" ":"";s=d+v+e+E+h,l=(d+v+e).length}else{let c=n.replace(/\s+$/,"");s=c?`${c} ${e}`:e,l=s.length}t.maxLength>=0&&(s=s.slice(0,t.maxLength)),N(t,s),w(t,e),t.focus?.();try{let c=Math.min(l,s.length);t.setSelectionRange?.(c,c)}catch{}}#x(t,e,i,o){let r=t.ownerDocument??document;if(i==="substituir"){t.textContent=e;return}if(i==="cursor"&&o){let s=o.startContainer.textContent?.slice(0,o.startOffset)??"",l=r.createTextNode((s&&!/\s$/.test(s)?" ":"")+e+" ");o.deleteContents(),o.insertNode(l);return}let n=t.textContent??"";t.append(r.createTextNode((n.trim()&&!/\s$/.test(n)?" ":"")+e))}#y(t){if(!y(t))return null;try{let e=(t.ownerDocument??document).getSelection?.();if(!e||e.rangeCount===0)return null;let i=e.getRangeAt(0);return t.contains(i.commonAncestorContainer)?i.cloneRange():null}catch{return null}}#b(t){this.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0}))}#u(t,e,i=""){e?this.getAttribute(t)!==i&&this.setAttribute(t,i):this.hasAttribute(t)&&this.removeAttribute(t)}#c(){if(!this.#n)return;let t=this.#a,e=this.#e,i=e.ouvindo,o=this.texto,r=o.trim().length>0,n=this.getAttribute("rotulo")||"Falar por voz",s=this.getAttribute("variante")==="botao"?"botao":"icone",l=this.querySelector(x),c=!!l&&!this.hasAttribute("for")&&!this.hasAttribute("alvo");this.#u("modo",c,"envolver"),this.#u("campo",c,l?.localName==="input"?"linha":"bloco"),this.#u("nao-suportado",!e.suportado),t.gatilho.className=`gatilho gatilho--${s}`,t.gatilhoTexto.textContent=n,t.gatilhoTexto.classList.toggle("sr-only",s==="icone"),t.gatilho.title=s==="icone"?n:"",t.gatilho.disabled=this.hasAttribute("desabilitado"),t.gatilho.setAttribute("aria-expanded",String(this.#o)),t.titulo.textContent=this.getAttribute("titulo")||"Ditado por voz",t.dialog.setAttribute("aria-live",i?"off":"polite"),t.badge.classList.toggle("badge--ouvindo",i),t.status.hidden=!i,t.dica.textContent=this.#h>0?`Encerra automaticamente ap\xF3s ${Math.max(1,Math.round(this.#h/1e3))}s em sil\xEAncio`:"",t.instrucao.hidden=i,t.anuncio.textContent=this.#o&&!i&&r?"Grava\xE7\xE3o encerrada. Revise o texto transcrito antes de enviar.":"",t.erro.hidden=!e.erro,t.erro.textContent=e.erro??"",t.transcricao.readOnly=i,t.transcricao.classList.toggle("transcricao--ouvindo",i),t.transcricao.placeholder=i?"Transcrevendo sua fala...":"Nenhum texto transcrito ainda.",!this.#r&&t.transcricao.value!==o&&(t.transcricao.value=o);let d=this.#o?this.limiteRestante:1/0,h=o.trim().length>d;t.aviso.hidden=!h,t.aviso.textContent=h?`O texto ultrapassa o espa\xE7o restante (${d} caracteres) e ser\xE1 ajustado ao enviar.`:"",t.parar.hidden=!i,t.acoes.hidden=i,t.enviar.disabled=!this.#f,t.ouvir.hidden=i||!e.suportaLeituraVoz||!r,t.ouvir.textContent=e.lendoEmVozAlta?"Parar leitura":"Ouvir texto"}};function O(a="ditado-voz"){let t=globalThis.customElements;!t||t.get(a)||t.define(a,a==="ditado-voz"?p:class extends p{})}O();export{p as DitadoVozElement,u as ReconhecimentoVoz,f as TEMPO_LIMITE_SILENCIO_MS,O as definirDitadoVoz};
