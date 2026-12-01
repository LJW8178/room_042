(function ($, gsap, ScrollTrigger) {
  'use strict';

  if (!$ || !gsap || !ScrollTrigger) return;

  $(function () {
    $('.back > button').on('click', function () {
      $(this).addClass('active');
    });

    gsap.registerPlugin(ScrollTrigger);

    const motion = gsap.matchMedia();
    const $projectWindow = $('.projects__window');
    const projectWindow = $projectWindow[0];
    const projectTrack = $('.projects__track')[0];
    const travel = () => Math.max(0, projectTrack.offsetWidth - projectWindow.clientWidth);

    motion.add('(prefers-reduced-motion: no-preference)', function () {
      gsap.from('.hero__window', {
        y: 52, autoAlpha: 0, duration: 1.25, ease: 'power3.out',
        clearProps: 'transform,opacity,visibility'
      });

      $('[data-slide]').each(function () {
        const direction = $(this).data('slide') === 'left' ? -1 : 1;
        gsap.from(this, {
          x: () => Math.min(90, window.innerWidth * 0.08) * direction,
          autoAlpha: 0, duration: 1, ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: this, start: 'top 90%', once: true }
        });
      });
    });

    motion.add('(prefers-reduced-motion: no-preference) and (min-height: 420px)', function () {
      projectWindow.scrollLeft = 0;
      $projectWindow.addClass('is-pinned').removeAttr('tabindex');

      gsap.to(projectTrack, {
        x: () => -travel(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.projects',
          start: 'top top',
          end: () => '+=' + travel(),
          pin: true,
          scrub: true,
          refreshPriority: 1,
          invalidateOnRefresh: true
        }
      });

      return function () {
        $projectWindow.removeClass('is-pinned').attr('tabindex', '0');
      };
    });

    motion.add('(prefers-reduced-motion: no-preference)', function () {
      const footer = $('.closing')[0];
      const layers = $(footer).find('[data-parallax]').get();
      const scale = () => gsap.utils.clamp(0.5, 1, footer.clientWidth / 900);

      gsap.fromTo(layers, {
        y: (_, layer) => Number($(layer).data('parallax')) * scale()
      }, {
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: footer,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.65,
          invalidateOnRefresh: true
        }
      });
    });

    document.fonts.ready.then(() => ScrollTrigger.refresh());
  });
})(window.jQuery, window.gsap, window.ScrollTrigger);

