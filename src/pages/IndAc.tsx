import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

/**
 * Página do artigo ÍndAc (8º CIAP) — prova acadêmica com número grande.
 * TODO(Arthur): adicionar link do PDF público quando houver URL confirmada.
 */
export default function IndAc() {
  return (
    <main className="min-h-screen py-24 md:py-32 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <ScrollReveal>
          <div className="space-y-4">
            <p className="font-mono text-sm text-muted-foreground tracking-wide uppercase">
              Artigo · 8º CIAP · autor principal
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-wide">
              ÍndAc — quem alcança a cidade?
            </h1>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              Índice de acessibilidade urbana em Cuiabá: análise de redes (Python/NetworkX)
              cruzada com dados censitários para medir, domicílio a domicílio, o acesso da
              população a oportunidades e serviços na cidade.
            </p>
          </div>
        </ScrollReveal>

        <dl className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { value: '16.684', label: 'domicílios analisados' },
            { value: '19', label: 'setores censitários' },
            { value: '8º CIAP', label: 'publicação, autor principal' },
          ].map((m) => (
            <div key={m.label} className="space-y-1">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-3xl md:text-4xl font-light">{m.value}</dd>
              <dd className="text-sm text-muted-foreground font-light">{m.label}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-4 text-lg font-light leading-relaxed text-muted-foreground">
          <p>
            O trabalho combina grafos de rede viária com microdados do censo para construir um
            índice comparável entre setores — ferramenta de leitura territorial para
            planejamento urbano, nascida da pesquisa no ÉPURA/UFMT.
          </p>
          <p>
            Metodologia e código estão no repositório. O PDF do artigo entra aqui assim que
            houver link público confirmado.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm font-light">
          <a className="underline underline-offset-4 hover:text-muted-foreground" href="https://github.com/arthurrelke/IndAc-CIAP-" target="_blank" rel="noopener noreferrer">
            Repositório ÍndAc — metodologia
          </a>
          <a className="underline underline-offset-4 hover:text-muted-foreground" href="https://busca-cv-lattes.cnpq.br/curriculo/1186382481825546" target="_blank" rel="noopener noreferrer">
            Currículo Lattes
          </a>
          <Link className="underline underline-offset-4 hover:text-muted-foreground" to="/">
            Voltar à home
          </Link>
        </div>
      </div>
    </main>
  );
}
