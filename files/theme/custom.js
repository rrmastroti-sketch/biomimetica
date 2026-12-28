/* Menu do celular - biomimetica.com.br
   Local no repositório: files/theme/custom.js
   Substitui o script do tema Weebly que não veio na migração. */
(function () {
  function init() {
    var body = document.body;
    var button = document.querySelector('#header-wrap .nav-trigger');
    var panel = document.querySelector('.mobile-wrap');
    var wrapper = document.querySelector('.wrapper');
    if (!button || !panel || !wrapper) return;

    // Mostra os subitens (consultoria, linha do tempo etc.) no menu do celular
    var subs = panel.querySelectorAll('.wsite-menu-wrap');
    for (var i = 0; i < subs.length; i++) {
      subs[i].style.display = 'block';
      subs[i].style.paddingLeft = '1em';
    }

    function setOpen(open) {
      body.classList.toggle('menu-open', open);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      // Fechado, o menu fica fora da navegação por teclado e leitor de tela
      panel.style.visibility = open ? 'visible' : 'hidden';
    }

    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    setOpen(false);

    button.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(!body.classList.contains('menu-open'));
    });
    button.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(!body.classList.contains('menu-open'));
      }
    });

    // Tocar na página, com o menu aberto, fecha o menu
    wrapper.addEventListener('click', function (e) {
      if (body.classList.contains('menu-open')) {
        e.preventDefault();
        setOpen(false);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    // Ao alargar a tela ou voltar pelo navegador, começa fechado
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) setOpen(false);
    });
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) setOpen(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
