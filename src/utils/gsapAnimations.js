import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Initializes clean GSAP reveal, staggered cards, parallax, and counter animations
 * inside a scoped container, returning a cleanup function for React useEffect.
 */
export function initPageAnimations(rootElement) {
  if (!rootElement || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    // Hero entrance choreography
    const heroTargets = rootElement.querySelectorAll('[data-gsap="hero-stagger"]');
    if (heroTargets.length > 0) {
      gsap.from(heroTargets, {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // Subtle parallax on decorative hero orbs
    const parallaxItems = rootElement.querySelectorAll('[data-gsap="parallax"]');
    parallaxItems.forEach((el) => {
      gsap.to(el, {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') || el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // Section reveal blocks
    const reveals = rootElement.querySelectorAll('[data-gsap="reveal"]');
    reveals.forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // Staggered grids
    const grids = rootElement.querySelectorAll('[data-gsap="stagger-grid"]');
    grids.forEach((grid) => {
      const children = grid.children;
      if (!children || children.length === 0) return;
      gsap.from(children, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          once: true,
        },
      });
    });

    // Animated counters
    const counters = rootElement.querySelectorAll('[data-gsap="counter"]');
    counters.forEach((counterEl) => {
      const target = parseFloat(counterEl.getAttribute('data-target') || '0');
      const decimals = parseInt(counterEl.getAttribute('data-decimals') || '0', 10);
      const prefix = counterEl.getAttribute('data-prefix') || '';
      const suffix = counterEl.getAttribute('data-suffix') || '';

      const proxy = { val: 0 };
      gsap.to(proxy, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counterEl,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          const formatted = decimals > 0 ? proxy.val.toFixed(decimals) : Math.round(proxy.val).toString();
          counterEl.textContent = `${prefix}${formatted}${suffix}`;
        },
      });
    });

    // Animated skill bars (Team Details)
    const skillBars = rootElement.querySelectorAll('[data-gsap="skill-bar"]');
    skillBars.forEach((bar) => {
      const level = bar.getAttribute('data-level') || '0';
      gsap.fromTo(
        bar,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 90%',
            once: true,
          },
        }
      );
      bar.style.width = `${level}%`;
    });
  }, rootElement);

  return () => ctx.revert();
}
