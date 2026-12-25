import { useState } from 'react';
import { casos } from '@/data/casos';
import { CasoLink } from '@/components/CasoLink';

export function Indice() {
  const [ativo, setAtivo] = useState(0);
  return (
    <section className="indice" id="projetos" aria-labelledby="t-indice">
      <h2 id="t-indice">Projetos</h2>
      <ul>
        {casos.map((c, i) => (
          <li key={c.slug} className={i === ativo ? 'ativo' : ''}>
            <CasoLink slug={c.slug} onFocus={() => setAtivo(i)} onPointerEnter={() => setAtivo(i)}>
              <img className="indice-mini" src={c.capa.src} width={c.capa.w} height={c.capa.h} loading="lazy" alt="" />
              <h3>{c.titulo}</h3>
              <p>
                {c.tipo}, {c.ano}
              </p>
            </CasoLink>
          </li>
        ))}
      </ul>
      <div className="indice-previa" aria-hidden="true">
        {casos.map((c, i) => (
          <img
            key={c.slug}
            src={c.capa.src}
            width={c.capa.w}
            height={c.capa.h}
            loading="lazy"
            alt=""
            className={i === ativo ? 'ativa' : ''}
            style={i === ativo ? { viewTransitionName: 'capa' } : undefined}
          />
        ))}
      </div>
    </section>
  );
}
