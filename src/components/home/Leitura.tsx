import { useEffect, useRef, useState } from 'react';

const passos = [
  { titulo: 'Vias', texto: 'Acerta 98,6% do que marca. Encontra 68,6% do que existe.' },
  { titulo: 'Edificações', texto: 'Acerta 88,5% do que marca. Encontra 92,1% do que existe.' },
  { titulo: 'Árvores', texto: 'Dos quintais à mata que acompanha o córrego.' },
  { titulo: 'Cheios e vazios', texto: 'Sem foto e sem cor, sobra o desenho da cidade.' },
];

const trecho = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

/** Abertura: conforme a página rola, a imagem é lida classe por classe até virar mapa de cheios e vazios. */
export function Leitura() {
  const pista = useRef<HTMLElement>(null);
  const [passo, setPasso] = useState(-1);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let p = -1;
    let id = 0;
    const quadro = () => {
      const alvo = parado ? 0 : trecho(-el.getBoundingClientRect().top, 0, el.offsetHeight - window.innerHeight);
      const novo = p < 0 || Math.abs(alvo - p) < 0.0004 ? alvo : p + (alvo - p) * 0.16;
      if (novo !== p) {
        p = novo;
        const v = { vias: trecho(p, 0.03, 0.24), edificacoes: trecho(p, 0.29, 0.47), arvores: trecho(p, 0.52, 0.68) };
        const atual = v.arvores > 0 && v.arvores < 1 ? v.arvores : v.edificacoes > 0 && v.edificacoes < 1 ? v.edificacoes : v.vias;
        const lendo = [v.vias, v.edificacoes, v.arvores].some((x) => x > 0 && x < 1);
        for (const [k, x] of Object.entries(v)) el.style.setProperty(`--${k}`, `${(x * 100).toFixed(2)}%`);
        el.style.setProperty('--linha', `${(atual * 100).toFixed(2)}%`);
        el.style.setProperty('--lendo', lendo ? '1' : '0');
        el.style.setProperty('--folha', trecho(p, 0.73, 0.86).toFixed(3));
        setPasso(p > 0.76 ? 3 : p > 0.52 ? 2 : p > 0.29 ? 1 : p > 0.05 ? 0 : -1);
      }
      if (!parado) id = requestAnimationFrame(quadro);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (e.isIntersecting) id = requestAnimationFrame(quadro);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);

  return (
    <section className="leitura" ref={pista}>
      <div className="leitura-palco">
        <picture>
          <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcSet="/home/recorte-p.avif" />
          <source media="(max-aspect-ratio: 4/5)" srcSet="/home/recorte-p.webp" />
          <source type="image/avif" srcSet="/home/recorte-g.avif" />
          <img src="/home/recorte-g.webp" width={2000} height={1250} alt="Imagem aérea de um bairro com ruas de terra, casas e uma faixa de mata" />
        </picture>
        <div className="folha" aria-hidden="true" />
        <div className="camada vias" aria-hidden="true" />
        <div className="camada arvores" aria-hidden="true" />
        <div className="camada edificacoes" aria-hidden="true" />
        <span className="leitura-linha" aria-hidden="true" />
        <div className="leitura-nome">
          <p>Estudo arquitetura e urbanismo e programo para ler a cidade antes de desenhá-la.</p>
          <h1>
            <span>Arthur</span> <span>Relke</span>
          </h1>
        </div>
        <div className={`leitura-texto ${passo >= 0 ? 'aberto' : ''}`}>
          <ol>
            {passos.map((s, i) => (
              <li key={s.titulo} className={i === passo ? 'atual' : i < passo ? 'feito' : ''}>
                <strong className={`p${i}`}>{s.titulo}</strong>
                <span>{s.texto}</span>
              </li>
            ))}
          </ol>
          <p>
            Segmentação semântica com U-Net e EfficientNet-B4, conferida em 500 pontos sorteados sem ver a resposta do
            modelo.
          </p>
        </div>
      </div>
    </section>
  );
}
