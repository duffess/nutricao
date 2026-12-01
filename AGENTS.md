# Instruções para agentes de IA

Projeto estático: HTML, CSS e JavaScript puros, sem build e sem `type="module"`. Abre direto do arquivo (file://). Animações com GSAP 3.12.5 + ScrollTrigger (cdnjs, globais `window.gsap` e `window.ScrollTrigger`) e rolagem suave com Lenis 1.1.13 (jsdelivr, global `window.Lenis`), todos UMD com `defer`. Não troque por npm/bundler.

## Onde fica cada coisa
- `index.html`: conteúdo fixo e SEO (title, description, canonical, Open Graph, JSON-LD `MedicalBusiness` e `FAQPage`, que espelha o FAQ visível). Script inline no `<head>` põe `js` e `calmo` (prefers-reduced-motion). Ícones são `<symbol>` SVG no topo do body. O prato é um SVG inline (`[data-prato]`, fatias `[data-fatia]`).
- `css/estilo.css`: tokens no `:root` (`--manteiga #FFF1CF`, `--creme #FFFAF0`, `--casca #F6E7C4`, `--cacau #2B2620`, `--oliva #2F3A22`, `--tomate #E5533C`, `--tomate-esc #B83A25` para texto e botões, `--gema #F4B942`, `--folha #7FA34A`, `--goiaba #F6B9A8`; fontes `--f-titulo` Young Serif e `--f-texto` Onest). Rotação dos cartões usa as propriedades `rotate`/`translate` (não `transform`) para não brigar com o GSAP.
- `js/main.js`: bloco `CONFIG` no topo (WhatsApp, `sinais`, `mitos`, `prato`, `servicos`, `horarios`). O JS monta frases, cartões de mito, botões do prato e serviços a partir desses arrays, liga `[data-wa]` (com `data-msg`), o formulário `[data-form-wa]`, o menu e as micro-interações (com GSAP quando existe).
- `js/animacoes.js`: tudo que é movimento de página. Abertura (prato monta, nome sobe, prato voa até o logo; só na primeira visita da sessão, via `sessionStorage.abertura`, e o `<head>` tira a classe `abrindo` em 4 s se o GSAP não chegar), entrada do hero, Lenis, topo que some ao descer, fita que corre com a velocidade da rolagem, títulos palavra por palavra, cartas empilhadas com pin no desktop, prato que se monta no scroll, linha dos passos, revelações em clip-path das fotos e botões magnéticos (só ponteiro fino). Revelações escondem apenas o que está fora da tela no carregamento: sem GSAP, tudo aparece.

## Mapa das seções
| # | Seção | Seletor |
|---|---|---|
| 1 | Topo + menu | `header.topo`, `#menu` |
| 2 | Hero (título, arco, selo girando, adesivos) | `section.hero#inicio` |
| 3 | Você se reconhece? (frases -> WhatsApp) | `#reconhece` (`[data-sinais]`, `[data-wa-sinais]`) |
| 4 | Quatro combinados | `section.principios` (`.carta`) |
| 5 | Mito ou verdade (filtro + cartões que viram) | `#mitos` (`[data-filtros]`, `[data-mitos]`) |
| 6 | Monte o prato | `#prato` (`[data-partes]`, `.fatia`) |
| 7 | Como funciona (linha que preenche) | `#como` (`[data-linha]`) |
| 8 | Formas de acompanhar | `#acompanhamento` (`[data-servicos]`) |
| 9 | Sobre | `#sobre` |
| 10 | Dúvidas | `#duvidas` |
| 11 | Contato (formulário -> WhatsApp) | `#contato` |
| 12 | Rodapé | `footer.rodape` |

## Regras
1. Responsivo: confira em 390, 768 e 1440 px, sem rolagem horizontal.
2. Acessibilidade: skip link, `aria-pressed` nas frases, nos filtros, nos cartões que viram e nas partes do prato, `aria-live` no contador e na explicação do prato, `aria-expanded` no menu (Esc fecha), foco visível, alvos de 44 px, alt em toda foto com conteúdo, `prefers-reduced-motion` desliga abertura, Lenis, GSAP e o selo girando.
3. Imagens novas: WebP até 250 KB, com `width`/`height` e `loading="lazy"` fora da primeira dobra.
4. Ícones só em SVG; nada de emoji. Nada de ilustração desenhada à mão: fotos reais e formas geométricas.
5. Ética do CFN: sem promessa de quilos ou prazo, sem antes e depois, sem preço como chamariz, sem marca de produto. Nome e CRN no rodapé.
6. WhatsApp só no `CONFIG` do `js/main.js`.
