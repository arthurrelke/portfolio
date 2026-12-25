import { Link } from 'react-router-dom';
import { SEOHead } from '@/components/SEOHead';

export default function NotFound() {
  return (
    <section className="fora">
      <SEOHead title="Página não encontrada" description="Este endereço não existe no portfólio de Arthur Relke." />
      <h1>Fora do mapa</h1>
      <p>Este endereço não existe ou mudou de lugar.</p>
      <Link to="/">Voltar para o início</Link>
    </section>
  );
}
