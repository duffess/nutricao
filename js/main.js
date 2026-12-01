/* Camila Arruda Nutrição: interações. JavaScript puro + GSAP (CDN). Sem módulos: abre direto do arquivo.
   As animações de rolagem, a abertura e o Lenis ficam em js/animacoes.js. */
(function () {
  'use strict';

  /* ===================== CONFIGURAÇÃO: troque aqui ===================== */
  var CONFIG = {
    nome: 'Camila',
    // TROCAR: número do WhatsApp com DDI + DDD, só dígitos (ex.: 5531999998888)
    whatsapp: '5500000000000',
    mensagemPadrao: 'Oi, Camila! Vim pelo site e quero saber como funciona a consulta online.',

    // Frases da seção "Você se reconhece?" (vão na mensagem do WhatsApp)
    sinais: [
      'Já fiz dieta da sopa (e de várias outras)',
      'Começo toda segunda e paro na quarta',
      'Como escondido e depois me culpo',
      'Belisco o dia todo sem perceber',
      'Não tenho tempo de cozinhar',
      'Como bem de dia e exagero à noite',
      'Fim de semana desanda tudo',
      'Quero emagrecer sem passar fome'
    ],

    // Cartões de mito ou verdade. tipo: 'mito' ou 'verdade'
    mitos: [
      { tipo: 'mito', frase: 'Comer depois das 18h engorda.', resposta: 'O horário pesa menos do que o total do dia e a qualidade do que vai no prato. Jantar bem é bem-vindo.' },
      { tipo: 'verdade', frase: 'Dá para emagrecer comendo arroz e feijão.', resposta: 'A dupla é uma ótima base. O que se ajusta é a porção e o que acompanha no prato.' },
      { tipo: 'mito', frase: 'Pão integral pode à vontade.', resposta: 'É uma boa troca pela fibra, mas continua sendo pão. Entra no plano na quantidade que faz sentido para você.' },
      { tipo: 'verdade', frase: 'Dormir mal atrapalha a fome.', resposta: 'Noites ruins costumam bagunçar a fome e a vontade de doce no dia seguinte. Sono também entra na conversa.' },
      { tipo: 'mito', frase: 'Precisa cortar todo doce.', resposta: 'Proibir costuma aumentar a vontade. A gente encontra lugar para o doce sem que ele tome conta da semana.' },
      { tipo: 'verdade', frase: 'Comer devagar ajuda a perceber a saciedade.', resposta: 'O corpo leva alguns minutos para avisar que está satisfeito. Mastigar com calma dá tempo para isso.' }
    ],

    // Partes do prato (seção "O prato do dia a dia")
    prato: [
      { id: 'legumes', nome: 'Metade: legumes e verduras', cor: '#7FA34A', texto: 'Crus, cozidos, refogados, do jeito que você gosta. Quanto mais cores, melhor. É o que dá volume e saciedade ao prato.', exemplos: ['abobrinha', 'couve refogada', 'salada de tomate', 'chuchu', 'quiabo', 'cenoura'] },
      { id: 'proteina', nome: 'Um quarto: proteína', cor: '#E5533C', texto: 'Ajuda a ficar satisfeita por mais tempo. Pode ser animal ou vegetal, e o feijão conta pontos aqui também.', exemplos: ['frango', 'ovo', 'carne moída', 'peixe', 'feijão', 'lentilha'] },
      { id: 'carbo', nome: 'Um quarto: carboidrato', cor: '#F4B942', texto: 'Energia para o seu dia, sem culpa. Arroz, mandioca, batata ou macarrão: escolha um e aproveite.', exemplos: ['arroz', 'mandioca', 'batata-doce', 'macarrão', 'cuscuz', 'inhame'] }
    ],

    // Formas de acompanhamento (sem preço: valores pelo WhatsApp)
    servicos: [
      { nome: 'Primeira conversa', tempo: 'Consulta única online', texto: 'Para quem quer um norte e um plano para começar sozinha.', itens: ['Videochamada de cerca de 50 min', 'Plano flexível com trocas', 'Lista de mercado', '1 retorno em 30 dias'] },
      { nome: 'Leve 3 meses', tempo: 'Acompanhamento trimestral', texto: 'Para mudar hábitos com calma e ter alguém junto no caminho.', destaque: true, itens: ['Consulta inicial + 3 retornos', 'Plano ajustado a cada retorno', 'Dúvidas pelo WhatsApp em horário comercial', 'Guia de restaurante e marmita'] },
      { nome: 'Leve 6 meses', tempo: 'Acompanhamento semestral', texto: 'Para quem quer transformar a relação com a comida de vez.', itens: ['Consulta inicial + 6 retornos', 'Plano ajustado a cada retorno', 'Dúvidas pelo WhatsApp em horário comercial', 'Material de receitas da estação'] }
    ],

    horarios: 'Seg a sex, 8h às 19h · Sáb, 8h às 12h'
  };
  /* ==================================================================== */

  var raiz = document.documentElement;
  var calmo = raiz.classList.contains('calmo');
  var G = (!calmo && window.gsap) ? window.gsap : null;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function linkWa(msg) { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(msg || CONFIG.mensagemPadrao); }
  function ligaWa(escopo) {
    $$('[data-wa]', escopo).forEach(function (a) { a.href = linkWa(a.getAttribute('data-msg')); a.target = '_blank'; a.rel = 'noopener'; });
  }
  var ICON_WA = '<svg aria-hidden="true"><use href="#i-wa"/></svg>';
  var ICON_OK = '<svg aria-hidden="true"><use href="#i-check"/></svg>';

  /* ===== Você se reconhece? ===== */
  var boxSinais = $('[data-sinais]');
  boxSinais.innerHTML = CONFIG.sinais.map(function (s, i) {
    return '<button type="button" class="sinal" aria-pressed="false" data-i="' + i + '"><span class="sinal__caixa">' + ICON_OK + '</span>' + esc(s) + '</button>';
  }).join('');
  var btnSinais = $('[data-wa-sinais]');
  btnSinais.target = '_blank'; btnSinais.rel = 'noopener';
  function atualizaSinais() {
    var marcados = $$('.sinal[aria-pressed="true"]', boxSinais).map(function (b) { return CONFIG.sinais[+b.getAttribute('data-i')]; });
    var n = marcados.length;
    $('[data-contador]').innerHTML = n === 0 ? 'Nenhuma frase marcada ainda.' : 'Você marcou <strong>' + n + '</strong> ' + (n === 1 ? 'frase' : 'frases') + '. A gente conversa sobre ' + (n === 1 ? 'ela' : 'elas') + ' com calma.';
    var msg = 'Oi, ' + CONFIG.nome + '! Vim pelo site e quero agendar uma consulta online.' + (n ? ' Me reconheci nestas frases: ' + marcados.map(function (m) { return '"' + m + '"'; }).join(', ') + '.' : '');
    btnSinais.href = linkWa(msg);
  }
  boxSinais.addEventListener('click', function (e) {
    var b = e.target.closest('.sinal');
    if (!b) return;
    var liga = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(liga));
    if (G && liga) {
      G.fromTo(b, { scale: .92 }, { scale: 1, duration: .6, ease: 'elastic.out(1, .45)' });
      G.fromTo(b.querySelector('.sinal__caixa'), { rotation: -25, scale: .4 }, { rotation: 0, scale: 1, duration: .7, ease: 'elastic.out(1.2, .4)' });
    }
    atualizaSinais();
  });
  atualizaSinais();

  /* ===== Mitos e verdades ===== */
  var gradeMitos = $('[data-mitos]');
  gradeMitos.innerHTML = CONFIG.mitos.map(function (m) {
    var rot = m.tipo === 'mito' ? 'Mito' : 'Verdade';
    return '<li data-tipo="' + m.tipo + '"><button type="button" class="vira vira--' + m.tipo + '" aria-pressed="false" aria-label="' + esc(m.frase) + ' Toque para ver se é mito ou verdade.">' +
      '<span class="vira__in"><span class="vira__face vira__frente"><span class="etiqueta">Mito ou verdade?</span><p>' + esc(m.frase) + '</p><span class="vira__dica"><svg aria-hidden="true"><use href="#i-gira"/></svg>Toque para virar</span></span>' +
      '<span class="vira__face vira__verso" aria-live="polite"><span class="etiqueta">' + rot + '</span><p>' + esc(m.resposta) + '</p><span class="vira__dica" style="color:inherit"><svg aria-hidden="true"><use href="#i-gira"/></svg>Toque para voltar</span></span></span></button></li>';
  }).join('');
  gradeMitos.addEventListener('click', function (e) {
    var b = e.target.closest('.vira');
    if (!b) return;
    b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  });
  var filtros = $('[data-filtros]');
  filtros.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filtro]');
    if (!b) return;
    var f = b.getAttribute('data-filtro');
    $$('.filtro', filtros).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    var vis = [];
    $$('li', gradeMitos).forEach(function (li) {
      var mostra = f === 'todos' || li.getAttribute('data-tipo') === f;
      li.hidden = !mostra;
      if (mostra) vis.push(li);
    });
    $('[data-filtro-status]').textContent = vis.length + ' cartões exibidos';
    if (G) G.fromTo(vis, { opacity: 0, y: 24, rotation: -2 }, { opacity: 1, y: 0, rotation: 0, duration: .5, stagger: .06, ease: 'power3.out', clearProps: 'transform' });
  });

  /* ===== O prato ===== */
  var secPrato = $('#prato');
  var boxPartes = $('[data-partes]');
  boxPartes.innerHTML = CONFIG.prato.map(function (p) {
    return '<button type="button" class="parte" aria-pressed="false" data-parte="' + p.id + '"><i style="background:' + p.cor + '"></i>' + esc(p.nome.split(':')[1].trim()) + '</button>';
  }).join('');
  function escolhePrato(id) {
    var p = CONFIG.prato.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    secPrato.setAttribute('data-ativa', id);
    $$('.parte', boxPartes).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-parte') === id)); });
    $('[data-parte-titulo]').textContent = p.nome;
    $('[data-parte-texto]').textContent = p.texto;
    $('[data-parte-exemplos]').innerHTML = p.exemplos.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    if (G) G.fromTo('[data-parte-exemplos] li', { opacity: 0, y: 10, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .45, stagger: .04, ease: 'back.out(2)' });
  }
  boxPartes.addEventListener('click', function (e) { var b = e.target.closest('[data-parte]'); if (b) escolhePrato(b.getAttribute('data-parte')); });
  $$('.fatia').forEach(function (f) { f.addEventListener('click', function () { escolhePrato(f.getAttribute('data-fatia')); }); });
  escolhePrato('legumes');

  /* ===== Serviços ===== */
  var gradeServ = $('[data-servicos]');
  gradeServ.innerHTML = CONFIG.servicos.map(function (s) {
    var msg = 'Oi, ' + CONFIG.nome + '! Tenho interesse no "' + s.nome + '" (' + s.tempo.toLowerCase() + '). Pode me passar valores e horários?';
    return '<article class="servico' + (s.destaque ? ' servico--destaque' : '') + '" data-revela><p class="servico__tempo">' + esc(s.tempo) + '</p><h3>' + esc(s.nome) + '</h3><p>' + esc(s.texto) + '</p>' +
      '<ul>' + s.itens.map(function (i) { return '<li>' + ICON_OK + '<span>' + esc(i) + '</span></li>'; }).join('') + '</ul>' +
      '<a class="btn ' + (s.destaque ? 'btn--oliva' : 'btn--tomate') + '" href="#" data-wa data-msg="' + esc(msg) + '">' + ICON_WA + '<span>Escolher ' + esc(s.nome) + '</span></a></article>';
  }).join('');

  /* ===== Horários, ano, WhatsApp ===== */
  $('[data-horarios]').textContent = CONFIG.horarios;
  var ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();
  ligaWa(document);

  /* ===== Formulário -> WhatsApp ===== */
  $('[data-form-wa]').addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = this.nome.value.trim();
    var per = (this.querySelector('input[name="periodo"]:checked') || {}).value || 'qualquer horário';
    var msg = 'Oi, ' + CONFIG.nome + '! Meu nome é ' + (nome || '[nome]') + ' e quero agendar uma consulta online. Prefiro no período da ' + per + '.';
    if (per === 'noite') msg = msg.replace('no período da noite', 'à noite');
    window.open(linkWa(msg), '_blank', 'noopener');
  });

  /* ===== Menu do celular ===== */
  var botaoMenu = $('[data-menu]'), menu = $('#menu');
  function fechaMenu() { menu.classList.remove('aberto'); botaoMenu.setAttribute('aria-expanded', 'false'); }
  botaoMenu.addEventListener('click', function () {
    var abre = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abre);
    botaoMenu.setAttribute('aria-expanded', String(abre));
    if (abre) { $('a', menu).focus(); if (G) G.fromTo($$('a', menu), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .35, stagger: .05, ease: 'power3.out' }); }
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', fechaMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('aberto')) { fechaMenu(); botaoMenu.focus(); } });
  var topo = $('[data-topo]');
  window.addEventListener('scroll', function () { topo.classList.toggle('rolou', window.scrollY > 20); }, { passive: true });

})();
