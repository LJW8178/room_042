/* jQuery: DOM lifecycle and image events. GSAP: entrance / scroll motion. */
(function ($) {
  'use strict';
  if (!$) return;

  $(function () {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 641px)'
    }, function (context) {
      if (!context.conditions.motion) return;

      // Memo beside the first Figma frame: “(접속)페이드 업”.
      gsap.fromTo('.hero__window', { y: 52, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 1.35, ease: 'power3.out', clearProps: 'all'
      });

      // Memo beside the profile frame: “(스크롤)좌우 슬라이드”.
      // Trigger each block separately so the long mobile layout stays readable.
      $('[data-slide]').each(function () {
        const distance = context.conditions.desktop ? 90 : 32;
        const direction = $(this).data('slide') === 'left' ? -1 : 1;
        gsap.fromTo(this, { x: distance * direction, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 1.05, ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: this, start: 'top 92%', once: true }
        });
      });
    });

    // Recalculate after local fonts and image dimensions have settled.
    if (document.fonts) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    $(window).on('load.portfolio', function () { ScrollTrigger.refresh(); });
    $('img').on('load.portfolio', function () { ScrollTrigger.refresh(); });
  });
})(window.jQuery);

$(document).ready(function() {
  $(".web-btn").click(function() {
    $(".web-btn").addClass("active")
  });
});