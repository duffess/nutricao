# Camila Arruda: site para nutricionista de reeducação alimentar

Site de uma página para nutricionista com foco em emagrecimento sem dieta restritiva, em tom acolhedor e visual de cozinha de casa: serifa macia, cores de feira (tomate, gema, folha, oliva), foto em arco, selo girando, adesivos inclinados. Tem três interações de destaque: frases para marcar ("Você se reconhece?") que vão junto na mensagem do WhatsApp, cartões de mito ou verdade que viram com filtro, e um prato clicável que explica cada parte.

## Como abrir
Dê dois cliques no `index.html`. Não precisa instalar nada. Fontes e as bibliotecas de animação (GSAP, ScrollTrigger e Lenis) vêm de CDN; sem internet o site continua completo, só sem movimento. A abertura aparece uma vez por sessão; para rever, abra numa aba anônima ou rode `sessionStorage.clear()` no console.

## O que trocar antes de publicar
1. `js/main.js`, bloco `CONFIG` no topo:
   - `whatsapp` (linha TROCAR) e `mensagemPadrao`;
   - `sinais` (frases para marcar), `mitos` (frase, tipo mito/verdade e resposta), `prato` (as 3 partes com texto e exemplos), `servicos` (formas de acompanhamento) e `horarios`.
2. `index.html`: nome, CRN, cidade, Instagram, textos do hero e do "Prazer, Camila", perguntas, `canonical`, `og:image` com URL absoluta e os dois blocos JSON-LD (o FAQPage precisa repetir as perguntas visíveis).
3. `img/`: troque pelas fotos reais, mantendo os nomes (WebP até 250 KB).
4. Logo: `img/logo.svg`, `favicon.svg` e o SVG inline do topo.

## Ética profissional (CFN)
Sem promessa de quilos ou prazo, sem antes e depois, sem preço como chamariz e sem indicar marca de produto. O aviso "não há promessa de resultado" fica no rodapé. Nome e CRN sempre visíveis. Confira a resolução vigente do CFN sobre publicidade antes de publicar.

## Publicar
Qualquer hospedagem estática serve (Vercel, Netlify, Cloudflare Pages, hospedagem comum): suba a pasta inteira.
