import { useEffect, useRef, useState } from 'react';
import { mancha } from '@/data/casos';

const inicio = mancha[0].ano;
const duracao = mancha[mancha.length - 1].ano - inicio;

/** Crescimento da mancha urbana de Confresa, em seis datas numa linha do tempo em escala. */
export function Mancha() {
  const raiz = useRef<HTMLDivElement>(null);
  const relogio = useRef(0);
  const [i, setI] = useState(mancha.length - 1);

  useEffect(() => {
    const el = raiz.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let n = 0;
        setI(0);
        relogio.current = window.setInterval(() => {
          n += 1;
          setI(n);
          if (n >= mancha.length - 1) clearInterval(relogio.current);
        }, 850);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(relogio.current);
    };
  }, []);

  const atual = mancha[i];

  return (
    <div className="mancha" ref={raiz}>
      <div className="mancha-mapa">
        {mancha.map((m, n) => (
          <img
            key={m.ano}
            src={`/home/confresa-${m.ano}.webp`}
            width={875}
            height={1030}
            loading="lazy"
            className={n <= i ? 'visivel' : ''}
            alt={n === i ? `Mancha urbana de Confresa em ${m.ano}: ${m.ha.toLocaleString('pt-BR')} hectares` : ''}
          />
        ))}
      </div>
      <p className="mancha-valor">
        <strong>{atual.ha.toLocaleString('pt-BR')}</strong> hectares em {atual.ano}
      </p>
      <div className="mancha-linha" role="group" aria-label="Escolher o ano do mapa">
        {mancha.map((m, n) => (
          <button
            key={m.ano}
            type="button"
            aria-pressed={n === i}
            style={{ left: `${((m.ano - inicio) / duracao) * 100}%` }}
            onClick={() => {
              clearInterval(relogio.current);
              setI(n);
            }}
          >
            {m.ano}
          </button>
        ))}
      </div>
    </div>
  );
}
