import { useParams } from 'react-router-dom';
import { casos } from '@/data/casos';
import { SEOHead } from '@/components/SEOHead';
import { CasoLink } from '@/components/CasoLink';
import { Mancha } from '@/components/home/Mancha';
import NotFound from './NotFound';
import './home.css';

export default function Caso() {
  const { slug } = useParams();
  const i = casos.findIndex((c) => c.slug === slug);
  if (i < 0) return <NotFound />;
  const c = casos[i];
  const proximo = casos[(i + 1) % casos.length];

  return (
    <article className="home caso" key={c.slug}>
      <SEOHead title={c.titulo} description={c.resumo} type="article" />
      <header>
        <h1>{c.titulo}</h1>
        <p>{c.resumo}</p>
      </header>
      <img className={c.capa.inteira ? 'caso-capa inteira' : 'caso-capa'} src={c.capa.src} width={c.capa.w} height={c.capa.h} alt={c.capa.alt} style={{ viewTransitionName: 'capa' }} />
      <dl className="caso-ficha">
        {[['Tipo', `${c.tipo}, ${c.ano}`], ...c.ficha].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {c.partes.map((p) => (
        <section key={p.titulo} className="caso-parte">
          <h2>{p.titulo}</h2>
          <div className="caso-texto">
            {p.texto.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          {p.mancha && <Mancha />}
          {p.figuras?.map((f) => (
            <figure key={f.src} className={f.larga ? 'larga' : ''}>
              <a href={f.src} target="_blank" rel="noopener noreferrer" aria-label={`Abrir em tamanho cheio: ${f.alt}`}>
                <img src={f.src} width={f.w} height={f.h} loading="lazy" alt={f.alt} />
              </a>
              {f.legenda && <figcaption>{f.legenda}</figcaption>}
            </figure>
          ))}
        </section>
      ))}
      {c.link && (
        <a className="link caso-link" href={c.link.href}>
          {c.link.label}
        </a>
      )}
      <CasoLink slug={proximo.slug} className="caso-proximo">
        <span>Próximo projeto</span>
        <strong>{proximo.titulo}</strong>
      </CasoLink>
    </article>
  );
}
