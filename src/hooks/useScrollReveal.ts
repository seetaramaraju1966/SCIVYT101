import { useEffect } from 'react';

function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count ?? 0);
  const suf = el.dataset.suffix ?? '';
  const t0 = performance.now();
  const dur = 1600;

  const step = (now: number) => {
    const p = Math.min((now - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e).toLocaleString('en-US') + (p === 1 ? suf : '');
    if (p < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

export function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('in');
          en.target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
          io.unobserve(en.target);
        });
      },
      { threshold: 0.18 }
    );

    const els = document.querySelectorAll('.rv');
    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);
}
