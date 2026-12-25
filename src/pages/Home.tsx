import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profileInfo } from '@/data/profile';
import { SEOHead } from '@/components/SEOHead';
import { CasoLink } from '@/components/CasoLink';
import { Leitura } from '@/components/home/Leitura';
import { Indice } from '@/components/home/Indice';
import { Mancha } from '@/components/home/Mancha';
import './home.css';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <div className="home">
      <SEOHead />
      <Leitura />
      <Indice />

      <section className="destaque" aria-labelledby="t-destaque">
        <Mancha />
        <div>
          <h2 id="t-destaque">Uma cidade em seis datas</h2>
          <p>
            No meu trabalho final de graduação, redesenhei Confresa, no nordeste de Mato Grosso, de 1979 a 2024. A cidade
            cresceu mais de trinta vezes. Das ruas de 1979, 90% continuam lá.
          </p>
          <CasoLink slug="confresa" className="link">
            Ver o trabalho de Confresa
          </CasoLink>
        </div>
      </section>

      <section className="sobre" id="sobre" aria-labelledby="t-sobre">
        <img src="/home/arthur.avif" width={585} height={1024} loading="lazy" alt="Retrato de Arthur Relke, de barba ruiva e camiseta preta" />
        <div>
          <h2 id="t-sobre">Entre o CAD e o código</h2>
          <p>
            Estou no último ano de Arquitetura e Urbanismo na UFMT, em Cuiabá. Desenho loteamento, modelo edifício, faço
            mapa e escrevo as rotinas em Python e LISP que tiram o trabalho repetitivo do caminho.
          </p>
          <p>Dediquei meu TFG a quem acredita na construção de uma cidade justa e igualitária.</p>
          <dl>
            <div>
              <dt>Desde fev. 2023</dt>
              <dd>Bolsista em análise e desenvolvimento GIS no ÉPURA, grupo de pesquisa da UFMT</dd>
            </div>
            <div>
              <dt>Mai. a set. 2026</dt>
              <dd>Anotação e controle de qualidade de imagens na MA.IA Solutions</dd>
            </div>
            <div>
              <dt>Jun. 2027</dt>
              <dd>Conclusão prevista da graduação</dd>
            </div>
          </dl>
          <Link to="/curriculo" className="link">
            Ver currículo completo
          </Link>
        </div>
      </section>

      <section className="contato" id="contato" aria-labelledby="t-contato">
        <h2 id="t-contato">Tem um mapa, um lote ou uma cidade para entender?</h2>
        <a className="contato-email" href={`mailto:${profileInfo.email}`}>
          {profileInfo.email}
        </a>
        <ul>
          <li>
            <a href={profileInfo.socialLinks.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={profileInfo.socialLinks.github}>GitHub</a>
          </li>
          <li>
            <a href={profileInfo.socialLinks.instagram}>Instagram</a>
          </li>
        </ul>
      </section>
    </div>
  );
}
