/* Camila Arruda Nutrição: movimento.
   GSAP 3.12.5 + ScrollTrigger + Lenis 1.1.13, todos por CDN (UMD, sem módulos: abre direto do arquivo).
   Regra da casa: sem GSAP ou com "reduzir movimento", nada fica escondido e a página só não anima. */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var g = window.gsap, ST = window.ScrollTrigger;
  var calmo = raiz.classList.contains('calmo');

  function fimAbertura() {
    raiz.classList.remove('abrindo');
    try { sessionStorage.setItem('abertura', '1'); } catch (e) {}
  }
  if (!g || !ST || calmo) { fimAbertura(); return; }
  window.__aberturaOk = true;
  g.registerPlugin(ST);

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var finoPonteiro = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var abrindo = raiz.classList.contains('abrindo');

  /* ===================== Lenis: rolagem suave ===================== */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on('scroll', ST.update);
    g.ticker.add(function (t) { lenis.raf(t * 1000); });
    g.ticker.lagSmoothing(0);
    // Links internos (#mitos, #prato...) deslizam com o Lenis, descontando o topo fixo.
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || a.classList.contains('pular')) return;
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var alvo = document.querySelector(id);
      if (!alvo) return;
      e.preventDefault();
      lenis.scrollTo(alvo, { offset: -84, duration: 1.3 });
    });
  }

  /* ===================== utilidades ===================== */
  // Quebra o texto em palavras dentro de máscaras, mantendo <em>, <br> e ícones.
  function palavras(el) {
    var saida = [];
    (function anda(no) {
      Array.prototype.slice.call(no.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var m = document.createElement('span'); m.className = 'pm';
            var i = document.createElement('span'); i.textContent = p;
            m.appendChild(i); frag.appendChild(m); saida.push(i);
          });
          no.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName.toLowerCase() !== 'svg') {
          anda(n);
        }
      });
    })(el);
    return saida;
  }
  // Quebra em letras (para nomes curtos).
  function letras(el) {
    var t = el.textContent;
    el.setAttribute('aria-label', t);
    el.innerHTML = t.split('').map(function (c) {
      return c === ' ' ? ' ' : '<span class="l" aria-hidden="true">' + c + '</span>';
    }).join('');
    return $$('.l', el);
  }
  var umaVez = function (el, inicio) { return { trigger: el, start: inicio || 'top 86%', once: true }; };

  /* ===================== Hero (toca depois da abertura) ===================== */
  var hero = g.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  raiz.style.setProperty('--marca', 0);
  hero
    .from('.selo-texto', { y: 20, opacity: 0, duration: .6 })
    .from('.hero__titulo .palavra', { yPercent: 120, rotation: 7, opacity: 0, duration: .9, stagger: .07, ease: 'back.out(1.6)' }, '<.1')
    .to(raiz, { '--marca': 1, duration: .8, ease: 'power2.inOut' }, '-=.35')
    .from('.hero [data-entra]:not(.selo-texto)', { y: 26, opacity: 0, duration: .7, stagger: .1 }, '<.1')
    .from('.hero__nao li', { scale: .6, opacity: 0, rotation: function () { return g.utils.random(-12, 12); }, duration: .6, stagger: .08, ease: 'back.out(2.2)' }, '<.3')
    .fromTo('[data-arco]', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 36px 36px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 36px 36px)', duration: 1.2, ease: 'power4.inOut' }, 0.15)
    .from('[data-arco] img', { scale: 1.35, duration: 1.6, ease: 'power3.out' }, '<')
    .from('.giro', { scale: 0, rotation: -120, duration: 1, ease: 'back.out(1.8)' }, '-=1')
    .from('.adesivo--a', { scale: .3, opacity: 0, rotation: -24, duration: 1, ease: 'elastic.out(1, .5)' }, '-=.7')
    .from('.adesivo--b', { scale: .3, opacity: 0, rotation: 20, duration: 1, ease: 'elastic.out(1, .5)' }, '-=.85');

  /* ===================== Abertura ===================== */
  var ab = $('[data-abertura]');
  if (abrindo && ab) {
    if (lenis) lenis.stop();
    var prato = $('[data-abertura-prato]');
    var nomeL = letras($('[data-abertura-nome]'));
    var logo = $('.marca__selo');
    // Distância do prato da abertura até o logo do topo, medida na hora (o tamanho da tela pode mudar).
    var ate = function (eixo) {
      return function () {
        var a = logo.getBoundingClientRect(), p = prato.getBoundingClientRect();
        return eixo === 'x' ? (a.left + a.width / 2) - (p.left + p.width / 2) : (a.top + a.height / 2) - (p.top + p.height / 2);
      };
    };
    var escala = function () { return logo.getBoundingClientRect().width / prato.getBoundingClientRect().width; };
    g.set(logo, { opacity: 0 });
    var tlA = g.timeline({ defaults: { ease: 'power3.out' }, onComplete: function () { fimAbertura(); if (lenis) lenis.start(); ST.refresh(); } });
    tlA
      .from('.abertura__prato circle', { scale: 0, svgOrigin: '100 100', duration: .6, ease: 'back.out(1.7)' })
      .from('[data-ab-fatia="legumes"]', { x: -150, y: 30, rotation: -70, opacity: 0, svgOrigin: '100 100', duration: .8, ease: 'back.out(1.3)' }, '-=.25')
      .from('[data-ab-fatia="proteina"]', { x: 150, y: -140, rotation: 70, opacity: 0, svgOrigin: '100 100', duration: .8, ease: 'back.out(1.3)' }, '<.12')
      .from('[data-ab-fatia="carbo"]', { x: 150, y: 140, rotation: -50, opacity: 0, svgOrigin: '100 100', duration: .8, ease: 'back.out(1.3)' }, '<.12')
      .from(nomeL, { yPercent: 110, duration: .6, stagger: .025 }, '-=.45')
      .from('[data-abertura-sub]', { y: 10, opacity: 0, duration: .4 }, '-=.3')
      .to(['[data-abertura-nome]', '[data-abertura-sub]'], { y: -14, opacity: 0, duration: .35, ease: 'power2.in' }, '+=.15')
      .to(prato, { x: ate('x'), y: ate('y'), scale: escala, rotation: -220, duration: 1, ease: 'power3.inOut' }, '<')
      .to(ab, { clipPath: 'inset(0% 0% 100% 0% round 0 0 48px 48px)', duration: .95, ease: 'power3.inOut' }, '<.2')
      .set(logo, { opacity: 1 }, '-=.15')
      .to(prato, { opacity: 0, duration: .15 }, '<')
      .fromTo(logo, { rotation: -40, scale: .7 }, { rotation: 0, scale: 1, duration: .7, ease: 'back.out(3)', clearProps: 'transform' }, '<')
      .add(function () { hero.play(); }, '-=1.05');
  } else {
    fimAbertura();
    hero.play(0.05);
  }

  /* ===================== Hero na rolagem ===================== */
  var naHero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  g.to('[data-arco] img', { yPercent: 9, ease: 'none', scrollTrigger: naHero });
  g.to('.hero__texto', { y: -50, ease: 'none', scrollTrigger: naHero });
  g.to('.adesivo--a', { y: -90, ease: 'none', scrollTrigger: naHero });
  g.to('.adesivo--b', { y: -36, ease: 'none', scrollTrigger: naHero });
  g.to('.giro', { rotation: 200, y: -40, ease: 'none', scrollTrigger: naHero });

  /* ===================== Topo some ao descer e volta ao subir ===================== */
  var topo = $('[data-topo]'), menu = $('#menu'), topoEscondido = false;
  ST.create({
    start: 'top -140',
    end: 'max',
    onUpdate: function (self) {
      var esconder = self.direction === 1 && !menu.classList.contains('aberto');
      if (esconder === topoEscondido) return;
      topoEscondido = esconder;
      g.to(topo, { yPercent: esconder ? -110 : 0, duration: .4, ease: 'power2.out', overwrite: true });
    },
    onLeaveBack: function () { topoEscondido = false; g.to(topo, { yPercent: 0, duration: .3, overwrite: true }); }
  });

  /* ===================== Botão flutuante entra depois do hero ===================== */
  var flutua = $('.flutua-wa');
  if (flutua) {
    flutua.classList.add('escondido');
    ST.create({ trigger: '.hero', start: 'bottom 70%', onEnter: function () { flutua.classList.remove('escondido'); }, onLeaveBack: function () { flutua.classList.add('escondido'); } });
  }

  /* ===================== Fita: corre sozinha e acelera/inverte com a rolagem ===================== */
  var trilho = $('[data-fita]');
  if (trilho) {
    trilho.innerHTML += trilho.innerHTML;
    var volta = g.to(trilho, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    volta.totalTime(volta.duration() * 50); // folga para poder andar para trás
    var sentido = 1;
    ST.create({
      trigger: '.fita', start: 'top bottom', end: 'bottom top',
      onUpdate: function (self) {
        sentido = self.direction;
        var forca = 1 + Math.min(4, Math.abs(self.getVelocity()) / 350);
        g.to(volta, { timeScale: sentido * forca, duration: .25, overwrite: true });
        g.to(volta, { timeScale: sentido, duration: 1.2, delay: .25, ease: 'power2.out' });
      }
    });
  }

  /* ===================== Títulos: palavras sobem de dentro da máscara ===================== */
  $$('.titulo').forEach(function (t) {
    t.removeAttribute('data-revela');
    var ps = palavras(t);
    g.from(ps, { yPercent: 115, rotation: 4, duration: 1, stagger: .06, ease: 'power4.out', scrollTrigger: umaVez(t, 'top 88%') });
  });

  /* ===================== Elementos com efeito próprio saem da revelação comum ===================== */
  ['.reconhece__foto', '.sobre__foto'].forEach(function (s) { var el = $(s); if (el) el.removeAttribute('data-revela'); });

  /* ===================== Revelação comum (só o que está abaixo da dobra) ===================== */
  var abaixo = $$('[data-revela]').filter(function (el) { return el.getBoundingClientRect().top > window.innerHeight * .92; });
  g.set(abaixo, { y: 44, opacity: 0 });
  ST.batch(abaixo, {
    start: 'top 90%', once: true,
    onEnter: function (lote) { g.to(lote, { y: 0, opacity: 1, duration: .9, stagger: .1, ease: 'power3.out', overwrite: true }); }
  });

  /* ===================== Você se reconhece? ===================== */
  g.fromTo('.reconhece__foto', { clipPath: 'circle(8% at 50% 55%)' }, { clipPath: 'circle(72% at 50% 50%)', ease: 'power2.out', scrollTrigger: { trigger: '.reconhece', start: 'top 85%', end: 'top 25%', scrub: 1 } });
  g.fromTo('.reconhece__foto img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.reconhece', start: 'top bottom', end: 'bottom top', scrub: true } });
  g.to('.reconhece__foto', { borderRadius: '56% 44% 52% 48% / 45% 55% 45% 55%', duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  g.from('.sinal', {
    y: 34, opacity: 0, rotation: function () { return g.utils.random(-7, 7); }, duration: .75,
    stagger: { each: .05, from: 'random' }, ease: 'back.out(1.8)', clearProps: 'transform',
    scrollTrigger: umaVez('[data-sinais]')
  });

  /* ===================== Quatro combinados: as cartas chegam e se empilham ===================== */
  var mm = g.matchMedia();
  mm.add('(min-width: 901px)', function () {
    g.timeline({ scrollTrigger: { trigger: '.principios', start: 'center center', end: '+=110%', pin: true, scrub: 1 } })
      .from('.carta', { yPercent: 160, opacity: 0, rotation: function (i) { return [-16, 12, -10, 14][i % 4]; }, stagger: .3, ease: 'power2.out' })
      .from('.carta__num', { scale: 0, rotation: -60, stagger: .3, ease: 'back.out(2)' }, '<.2');
  });
  mm.add('(max-width: 900px)', function () {
    g.from('.carta', { y: 60, opacity: 0, rotation: function () { return g.utils.random(-5, 5); }, duration: .8, stagger: .12, ease: 'back.out(1.5)', scrollTrigger: umaVez('.cartas') });
  });

  /* ===================== Mitos: cartões giram para frente ===================== */
  g.from('.grade-mitos li', { y: 50, opacity: 0, rotationX: -55, transformPerspective: 900, transformOrigin: '50% 100%', duration: .9, stagger: .08, ease: 'power3.out', clearProps: 'transform', scrollTrigger: umaVez('.grade-mitos') });
  g.from('.filtro', { y: 16, opacity: 0, duration: .5, stagger: .07, ease: 'back.out(2)', scrollTrigger: umaVez('.filtros') });

  /* ===================== O prato se monta com a rolagem ===================== */
  g.timeline({ scrollTrigger: { trigger: '.prato__visual', start: 'top 88%', end: 'center 55%', scrub: 1 } })
    .from('.prato__svg', { rotation: -100, scale: .7, ease: 'none' }, 0)
    .from('[data-voa="legumes"]', { x: -170, y: 30, rotation: -55, opacity: 0, svgOrigin: '200 200', ease: 'power2.out' }, 0)
    .from('[data-voa="proteina"]', { x: 170, y: -170, rotation: 55, opacity: 0, svgOrigin: '200 200', ease: 'power2.out' }, .12)
    .from('[data-voa="carbo"]', { x: 170, y: 170, rotation: -45, opacity: 0, svgOrigin: '200 200', ease: 'power2.out' }, .24)
    .from('.prato__rotulos text', { opacity: 0, stagger: .08 }, .6)
    .from('.prato__extra', { y: 30, opacity: 0 }, .7);
  g.from('.parte', { x: -24, opacity: 0, duration: .6, stagger: .08, ease: 'power3.out', scrollTrigger: umaVez('[data-partes]') });

  /* ===================== Como funciona ===================== */
  g.fromTo('[data-linha]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.passos', start: 'top 72%', end: 'bottom 62%', scrub: true } });
  $$('.passo').forEach(function (p) {
    var gatilho = { trigger: p, start: 'top 74%', toggleActions: 'play none none reverse' };
    g.from(p.querySelector('.passo__n'), { scale: 0, rotation: -120, duration: .6, ease: 'back.out(2.4)', scrollTrigger: gatilho });
    g.from(p.querySelector('div'), { x: 34, opacity: 0, duration: .7, ease: 'power3.out', scrollTrigger: gatilho });
  });
  g.fromTo('.como__foto img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.como', start: 'top bottom', end: 'center center', scrub: true } });
  g.from('.adesivo--c', { scale: .3, rotation: 18, opacity: 0, duration: 1, ease: 'elastic.out(1, .5)', scrollTrigger: umaVez('.como__foto', 'top 70%') });

  /* ===================== Sobre ===================== */
  g.fromTo('.sobre__foto img', { clipPath: 'inset(100% 0% 0% 0% round 200px 200px 28px 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 200px 200px 28px 28px)', ease: 'power2.out', scrollTrigger: { trigger: '.sobre', start: 'top 82%', end: 'top 30%', scrub: 1 } });
  g.from('.sobre__foto figcaption', { x: 50, opacity: 0, rotation: 6, duration: .8, ease: 'back.out(2)', scrollTrigger: umaVez('.sobre__foto', 'top 55%') });

  /* ===================== Dúvidas: a resposta desliza ao abrir ===================== */
  $$('.pergunta').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      g.from(d.querySelector('p'), { height: 0, opacity: 0, y: -8, duration: .45, ease: 'power2.out', clearProps: 'height,transform' });
    });
  });

  /* ===================== Contato ===================== */
  g.fromTo('.contato__foto', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.contato', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* ===================== Rodapé: o nome monta letra por letra ===================== */
  var nomeRodape = $('.rodape__nome');
  if (nomeRodape) g.from(letras(nomeRodape), { yPercent: 90, opacity: 0, rotation: 10, duration: .7, stagger: .035, ease: 'back.out(2)', scrollTrigger: umaVez('.rodape', 'top 92%') });

  /* ===================== Botões com ímã (só com mouse) ===================== */
  if (finoPonteiro) {
    $$('.btn--grande, .flutua-wa, .topo__cta').forEach(function (b) {
      var xTo = g.quickTo(b, 'x', { duration: .45, ease: 'power3' }), yTo = g.quickTo(b, 'y', { duration: .45, ease: 'power3' });
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * .25);
        yTo((e.clientY - r.top - r.height / 2) * .35);
      });
      b.addEventListener('pointerleave', function () { xTo(0); yTo(0); });
    });
  }

  // Fontes e fotos mudam a altura das seções: recalcula os gatilhos quando chegam.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  window.addEventListener('load', function () { ST.refresh(); });
})();
