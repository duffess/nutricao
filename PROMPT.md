# Prompt: site de nutricionista de reeducação alimentar

## PROMPT

Crie um site de uma página para uma nutricionista focada em reeducação alimentar e emagrecimento sem dieta restritiva, com consulta online. O tom é acolhedor, de conversa, sem culpa e sem promessa. O visual é de site premiado, mas com cara de cozinha de casa: serifa macia e gorda, cores de feira, formas arredondadas, adesivos levemente inclinados e animações com efeito de mola.

ANTES DE COMEÇAR, TENHA EM MÃOS (o site depende disso):
- 1 foto horizontal ou vertical da nutricionista (ou de alguém) cozinhando, com luz quente, para o hero
- 1 foto da nutricionista sorrindo, para a seção "Prazer"
- 1 foto de alguém leve e feliz (ar livre, flores) para a seção "Você se reconhece?"
- 1 foto de pessoa em videochamada no notebook e 1 foto de feira ou de legumes para o fundo do contato
- Nome, CRN, cidade, WhatsApp, Instagram e horários
- As formas de acompanhamento (consulta única, 3 meses, 6 meses...) e o que cada uma inclui
Se algo faltar, use um espaço reservado bem marcado [FOTO: ...] e me avise no fim, nunca invente.

DADOS (troque antes de rodar):
- Nome: [Nome Sobrenome] · Nutricionista · [CRN-0 00000]
- Cidade: [Cidade - UF] (presencial sob agendamento) · Online para todo o Brasil
- WhatsApp: [55DDDNUMERO] · Instagram: [@perfil]
- Horários: [Seg a sex, 8h às 19h · Sáb, 8h às 12h]
- Acompanhamentos: [Primeira conversa: consulta única], [Leve 3 meses], [Leve 6 meses]

ESTRUTURA:
1. Topo fixo cor de manteiga com desfoque: logo (círculo tomate com folha creme, que gira de leve no hover), nome em serifa e "nutrição leve" pequeno embaixo, 5 links e botão tomate em pílula "Agendar" (WhatsApp). No celular, botão redondo de 3 linhas que abre um cartão creme com os links em serifa grande.
2. Hero (fundo manteiga com cantos de baixo arredondados): selo branco "Consulta online · CRN", título gigante em serifa "Emagrecer sem brigar com a comida." (a palavra "brigar" em tomate, com um marca-texto amarelo atrás que se pinta da esquerda para a direita), parágrafo citando arroz, feijão e pão de queijo, botões "Quero começar leve" (tomate, com sombra sólida embaixo) e "Como é a consulta" (contorno), e 3 pílulas tracejadas riscadas: "sem dieta da sopa", "sem cortar o pão", "sem culpa no fim de semana". À direita, foto em formato de arco (topo totalmente redondo) com sombra sólida amarela deslocada, um selo circular verde-oliva com texto girando em volta ("nutrição sem dieta maluca · comida de verdade"), e 2 adesivos inclinados: "Cardápio com comida de casa" (goiaba) e "50 min de conversa na primeira consulta" (branco).
3. Você se reconhece? (interativo): foto em forma de gota irregular à esquerda; à direita, 8 frases em pílulas com bolinha de marcar ("Começo toda segunda e paro na quarta", "Como escondido e depois me culpo"...). Ao marcar, a bolinha fica tomate com check e a pílula amarelada; um contador diz "Você marcou 3 frases" e o botão verde-oliva "Contar isso pra [Nome]" abre o WhatsApp com as frases marcadas na mensagem.
4. Quatro combinados: título centralizado e 4 cartas coloridas (gema, goiaba, verde-claro, branca) levemente tortas, com número grande em serifa: Nada é proibido, Comida da sua cidade, Fome não é inimiga, Semanas não dias. No hover a carta endireita e sobe.
5. Mito ou verdade: título "O que você ouviu por aí." e filtro em pílula (Todos, Mitos, Verdades). Grade de 6 cartões que viram em 3D ao tocar: frente branca com a frase, verso oliva (mito) ou verde-folha (verdade) com a explicação. Os cartões vêm de um array no JS e o filtro funciona.
6. Monte o prato (bloco manteiga arredondado, destaque): à esquerda, título "Monte o prato sem fazer conta.", 3 botões com bolinha de cor (legumes e verduras, proteína, carboidrato) e um cartão branco com o nome da parte, a explicação e exemplos brasileiros em pílulas (couve, chuchu, feijão, ovo, mandioca, cuscuz...). À direita, um prato em SVG geométrico (metade verde, um quarto tomate, um quarto gema) com sombra; ao escolher uma parte, ela se destaca e se desloca para fora e as outras esmaecem; clicar na fatia também funciona. Abaixo, cartão "De sobremesa?" e aviso "orientação geral e educativa".
7. Como funciona (fundo oliva): foto da videochamada fixa (sticky) à esquerda com adesivo amarelo "Do sofá, da cozinha ou do intervalo do trabalho"; à direita, título creme e 4 passos com número em círculo creme ligados por uma linha vertical que se preenche de amarelo conforme a rolagem.
8. Formas de acompanhar: "Escolha o seu ritmo." e 3 cartões (o do meio goiaba) com duração, nome, frase, itens com check verde e botão que abre o WhatsApp citando o acompanhamento. Sem preço: "valores pelo WhatsApp, recibo para reembolso".
9. Prazer: foto em arco com sombra goiaba e etiqueta oliva "Nome · CRN"; título "Eu já fiz dieta maluca também.", frase em tomate, texto pessoal e 3 linhas tracejadas (Formação, Atende, Gosta).
10. Dúvidas: título fixo à esquerda e acordeão em cartões arredondados (o aberto fica amarelo, o + gira e vira x): cortar pão/arroz/doce, consulta online, em quanto tempo emagrece (resposta honesta, sem prazo), precisa cozinhar, plano de saúde.
11. Contato: foto da feira de fundo em bloco arredondado e um cartão creme no centro com "Vamos começar leve?", campo de nome, escolha de período (Manhã/Tarde/Noite em pílulas) e botão que abre o WhatsApp com nome e período; abaixo, online, presencial, horários e Instagram.
12. Rodapé centralizado: nome grande em serifa, nome + CRN + cidade, aviso "As informações deste site são educativas e não substituem a consulta individual. Não há promessa de resultado" e crédito discreto.
13. Botão flutuante redondo tomate de WhatsApp com sombra sólida.

VISUAL:
- Cores: manteiga #FFF1CF, creme #FFFAF0, casca #F6E7C4, texto cacau #2B2620 (secundário #5A5047), oliva #2F3A22, tomate #E5533C (para texto e botões use #B83A25), gema #F4B942, folha #7FA34A, goiaba #F6B9A8.
- Fontes (Google Fonts): Young Serif para títulos (entrelinha 1-1.05, espaçamento -0.02 a -0.03em) e Onest para textos.
- Tudo arredondado (24-48 px e pílulas), sombras sólidas deslocadas (sem desfoque) nos botões e fotos, rótulos em pílula branca levemente inclinados. Nada de ilustração desenhada à mão: só fotos reais e formas geométricas.

ANIMAÇÕES E INTERAÇÕES:
- Motion (motion.dev) 11.11.13 em UMD pelo jsDelivr (window.Motion), sem GSAP. Hero: palavras do título caem com mola, marca-texto se pinta, foto abre de um recorte em arco, adesivos e selo entram com mola.
- Revelações com inView (só escondem o que estava fora da tela no carregamento), cartas entram em cascata com mola, prato gira de leve ao entrar, linha dos passos e zoom da foto do contato ligados à rolagem com scroll().
- Microinterações: botões sobem e inclinam no hover, logo gira, frases marcadas dão um "pulo", cartões viram em 3D.
- prefers-reduced-motion: sem Motion, selo parado, transições desligadas.

TÉCNICO:
- HTML, CSS e JS puros (index.html, css/estilo.css, js/main.js), sem framework, sem build, sem type="module"; abre direto do arquivo. Conteúdo sempre visível sem a biblioteca.
- Bloco CONFIG no topo do JS com o WhatsApp (comentário TROCAR) e arrays editáveis: sinais, mitos, prato, servicos e horarios. Todos os botões usam data-wa e data-msg.
- Rotação dos cartões com as propriedades CSS rotate/translate para não conflitar com o transform do Motion.
- Responsivo em 390, 768 e 1440 px, sem rolagem horizontal.
- Acessível: skip link, aria-pressed nas frases, filtros, cartões e partes do prato, aria-live no contador e na explicação, menu com aria-expanded e Esc, foco visível, alvos de 44 px, alt descritivo, contraste adequado.
- SEO: lang pt-BR, title e description com "nutricionista online" e "reeducação alimentar", canonical, Open Graph 1200x630, JSON-LD MedicalBusiness e FAQPage igual ao FAQ visível.
- Ética do CFN: sem promessa de quilos ou prazo, sem antes e depois, sem preço como chamariz, sem marca de produto; nome e CRN no rodapé.
- Imagens em WebP até 250 KB, com width/height e lazy fora da primeira dobra.

ENTREGA:
- Pasta pronta com index.html, css/, js/, img/ (com logo.svg), favicon.svg, README.md (como trocar dados e publicar), AGENTS.md (mapa das seções e regras para qualquer IA editar), CLAUDE.md com a linha "Leia o AGENTS.md: ele tem as instruções deste projeto." e CREDITOS.md com a origem de cada foto.
- No fim, me liste os espaços reservados que ficaram e o que preciso trocar antes de publicar.

## COMO USAR

1. Baixe o pacote e abra o `index.html` com dois cliques para ver o modelo funcionando.
2. No `js/main.js`, troque o número na linha TROCAR do bloco CONFIG. No mesmo bloco ficam as frases do "Você se reconhece?", os cartões de mito ou verdade, as partes do prato, as formas de acompanhamento e os horários.
3. No `index.html`, troque nome, CRN, cidade, Instagram, textos pessoais, perguntas e os dois blocos JSON-LD.
4. Substitua as fotos da pasta `img/` mantendo os nomes.
5. Para recriar do zero em outra IA, copie o bloco "PROMPT" acima com os seus dados entre colchetes.
