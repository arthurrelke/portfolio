import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll narrativo discreto (GSAP ScrollTrigger) nas secoes-pergunta.
 * Respeita prefers-reduced-motion: sem animacao, conteudo visivel direto.
 * Sem scroll-jacking: apenas reveal suave ao entrar na viewport.
 */
export function useScrollNarrative() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-narrative]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 82%', once: true },
          },
        );
      });
    });
    return () => ctx.revert();
  }, []);
}
