import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  // A porta abre, a câmera passa por ela e a captura cresce até ficar inteira.
  gsap.utils.toArray<HTMLElement>('[data-place]').forEach((place) => {
    const $ = (s: string) => place.querySelector<HTMLElement>(s)!;
    const slides = 'slide' in place.dataset;
    const view = $('.view'), shot = $('.shot');
    // Quanto a cena precisa crescer para a captura caber no vão (120 das 170 unidades da porta).
    const zoom = () => shot.offsetWidth / (120 * Math.max(view.clientWidth / 1600, view.clientHeight / 800));
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: place, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } })
      .fromTo($('.doorway .leaf'), slides ? { x: 0, xPercent: -10 } : { rotateY: 18 }, { ...(slides ? { x: 0, xPercent: -100 } : { rotateY: 82 }), duration: 3.5, ease: 'power1.inOut' }, 0.5)
      .to(place.querySelectorAll('.spill'), { opacity: 1, duration: 3 }, 0.5)
      .fromTo(shot, { opacity: 0 }, { opacity: 1, duration: 1.2 }, 3.6)
      .fromTo(shot, { scale: () => 1 / zoom() }, { scale: 1, duration: 4, ease: 'power2.in' }, 3.6)
      .fromTo($('.set'), { scale: 1 }, { scale: zoom, duration: 4, ease: 'power2.in' }, 3.6)
      .to($('.beyond'), { backgroundColor: () => getComputedStyle(document.body).backgroundColor, duration: 2 }, 5.4)
      .to($('.set'), { opacity: 0, duration: 0.8 }, 7)
      .to({}, { duration: 1.6 });
  });
});
