import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Instagram, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileInfo } from '@/data/profile';
import { getFeaturedProjects } from '@/data/projects';
import { ProjectCard } from '@/components/ProjectCard';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SEOHead } from '@/components/SEOHead';
import { ContactForm } from '@/components/ContactForm';
import { Separator } from '@/components/ui/separator';
import { useScrollNarrative } from '@/hooks/useScrollNarrative';

/**
 * Homepage with immersive hero section and featured projects grid
 * Showcases professional's best work with minimal, elegant design
 */
const FILTERS = [
  { key: 'todos', label: 'Todos', categories: null },
  { key: 'gis', label: 'GIS', categories: ['GIS', 'gis-analysis', 'Web Development'] },
  { key: 'urbanismo', label: 'Urbanismo', categories: ['urban-planning'] },
  { key: 'arquitetura', label: 'Arquitetura', categories: ['architecture'] },
  { key: '3d', label: '3D', categories: ['3d'] },
] as const;

const T = {
  pt: {
    tagline: null as string[] | null, resume: 'Currículo', langLink: { to: '/en', label: 'EN' },
    metrics: [
      { value: 'F1 90,3%', label: 'segmentação de edificações (imagem aérea, Cuiabá)' },
      { value: '16.684', label: 'domicílios analisados — ÍndAc, 19 setores censitários' },
      { value: 'desde 2023', label: 'pesquisa GIS no ÉPURA/UFMT' },
    ],
    segTitle: '{t.segTitle}',
    segBody: '{t.segBody}',
    epuraTitle: '{t.epuraTitle}',
    epuraBody: '{t.epuraBody}',
    projectsTitle: '{t.projectsTitle}',
    projectsSub: '{t.projectsSub}',
    filterLabel: 'Filtrar projetos por área', empty: '{t.empty}',
    contactTitle: '{t.contactTitle}',
  },
  en: {
    tagline: ['Architecture + spatial data: I model the city that exists.', 'GIS and geospatial ML at ÉPURA/UFMT · Architecture and Urban Planning (expected graduation: Jun 2027)'],
    resume: 'Resume', langLink: { to: '/', label: 'PT' },
    metrics: [
      { value: 'F1 90.3%', label: 'building segmentation (aerial imagery, Cuiabá)' },
      { value: '16,684', label: 'households analysed — ÍndAc, 19 census tracts' },
      { value: 'since 2023', label: 'GIS research at ÉPURA/UFMT' },
    ],
    segTitle: 'What does the model see?',
    segBody: 'Semantic segmentation of Cuiabá aerial imagery (2024) with an OEM zero-shot model (U-Net + EfficientNet-B4, OpenEarthMap), validated with a 500-point stratified sample and blind labelling.',
    epuraTitle: 'How much of the city is vacant lots?',
    epuraBody: 'At the ÉPURA Observatory Platform, we mapped 252.58 km² of Cuiabá urban area in the Vacant Spaces research — a full geoprocessing workflow in QGIS, PostGIS and Python, published as an interactive map.',
    projectsTitle: 'Spatial Data Science, Computer Vision and Urbanism.',
    projectsSub: 'A selection of work:',
    filterLabel: 'Filter projects by area', empty: 'No published project in this area yet.',
    contactTitle: 'Send a Message',
  },
} as const;

export default function Home({ lang = 'pt' }: { lang?: 'pt' | 'en' }) {
  const t = T[lang];
  useScrollNarrative();
  const featuredProjects = getFeaturedProjects();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('todos');
  const active = FILTERS.find((f) => f.key === filter) ?? FILTERS[0];
  const visibleProjects = active.categories
    ? featuredProjects.filter((p) => (active.categories as readonly string[]).includes(p.category))
    : featuredProjects;
  return <>
      <SEOHead />
      
      <div className="min-h-screen">
        {/* Hero Section - Full viewport with featured image */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} className="w-full h-full object-cover" onError={e => {
            const target = e.currentTarget;
            target.style.opacity = '0';
            console.error('Erro ao carregar o vídeo');
          }}>
            <source src="/intro.mp4" type="video/mp4" />
            Seu navegador não suporta vídeos HTML5.
          </video>
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-6">
          <motion.div className="text-center space-y-6 max-w-4xl" initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 1,
            ease: "easeOut"
          }}>
            <motion.h1 className="text-5xl md:text-7xl font-extralight tracking-widest text-white" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 1,
              delay: 0.2
            }}>
              {profileInfo.name.toUpperCase()}
            </motion.h1>
            
            <motion.div className="text-xl md:text-2xl font-light tracking-wide text-white/90 space-y-4" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 1,
              delay: 0.4
            }}>
              {(t.tagline ?? profileInfo.tagline.split(/\n+/).filter(line => line.trim())).map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div className="flex items-center justify-center gap-6 pt-4" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 1,
              delay: 0.6
            }}>
              {profileInfo.socialLinks.instagram && (
                <a
                  href={profileInfo.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="size-6" />
                </a>
              )}
              {profileInfo.socialLinks.linkedin && (
                <a
                  href={profileInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="size-6" />
                </a>
              )}
              {profileInfo.socialLinks.github && (
                <a
                  href={profileInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="size-6" />
                </a>
              )}
            </motion.div>

            {/* Currículo Button */}
            <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 1,
              delay: 0.8
            }}>
              <Link
                to="/curriculo"
                className="inline-block px-8 py-3 border border-white/40 text-white/90 text-sm font-light tracking-widest uppercase hover:bg-white/10 hover:border-white/60 transition-all duration-300"
              >
                {t.resume}
              </Link>
            </motion.div>

            <div className="pt-2"><Link to={t.langLink.to} className="text-white/70 hover:text-white text-sm font-mono tracking-widest" aria-label="Switch language">{t.langLink.label}</Link></div>
            {/* Métricas de prova */}
            <motion.dl
              className="grid grid-cols-3 gap-6 md:gap-12 pt-8 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
            >
              {t.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="font-mono text-2xl md:text-4xl font-light">{metric.value}</dd>
                  <dd className="text-xs md:text-sm font-light text-white/85 leading-snug">{metric.label}</dd>
                </div>
              ))}
            </motion.dl>

          </motion.div>

          {/* Scroll Indicator */}
          <motion.div className="absolute bottom-12" initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 1.2,
            duration: 0.8
          }}>
            <ScrollIndicator />
          </motion.div>
        </div>
      </section>

        {/* Prova 1: Segmentação */}
        <section data-narrative className="py-24 md:py-32 px-6 lg:px-8 border-t border-border">
          <div className="max-w-6xl mx-auto space-y-10">
            <ScrollReveal>
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-light tracking-wide">{t.segTitle}</h2>
                <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-3xl">
                  {t.segBody}
                </p>
              </div>
            </ScrollReveal>
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: 'F1 90,3%', label: 'edificações' },
                { value: 'P 88,5% · R 92,1%', label: 'edificações — precisão e recall' },
                { value: 'P 98,6% · R 68,6%', label: 'vias — precisão e recall' },
                { value: '500 pontos', label: 'validação estratificada, rotulagem cega' },
              ].map((m) => (
                <div key={m.label} className="space-y-1">
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="font-mono text-xl md:text-2xl font-light">{m.value}</dd>
                  <dd className="text-sm text-muted-foreground font-light">{m.label}</dd>
                </div>
              ))}
            </dl>
            {/* TODO(Arthur): inserir par antes/depois (imagem aérea x máscara) quando exportar as imagens validadas. */}
          </div>
        </section>

        {/* Prova 2: Plataforma ÉPURA */}
        <section data-narrative className="py-24 md:py-32 px-6 lg:px-8 border-t border-border">
          <div className="max-w-6xl mx-auto space-y-10">
            <ScrollReveal>
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-light tracking-wide">{t.epuraTitle}</h2>
                <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-3xl">
                  {t.epuraBody}
                </p>
              </div>
            </ScrollReveal>
            <video autoPlay muted loop playsInline preload="metadata" className="w-full rounded-lg" poster="/plataforma/capasite.png" aria-label="Vídeo da Plataforma ÉPURA Observatório">
              <source src="/plataforma/site.mp4" type="video/mp4" />
            </video>
            <div className="flex flex-wrap gap-6 text-sm font-light">
              <a className="underline underline-offset-4 hover:text-muted-foreground" href="https://github.com/arthurrelke/Plataforma-Digital-EPURA" target="_blank" rel="noopener noreferrer">Repositório da Plataforma</a>
              <Link className="underline underline-offset-4 hover:text-muted-foreground" to="/indac">ÍndAc — artigo (8º CIAP)</Link>
              <a className="underline underline-offset-4 hover:text-muted-foreground" href="https://busca-cv-lattes.cnpq.br/curriculo/1186382481825546" target="_blank" rel="noopener noreferrer">Currículo Lattes</a>
            </div>
            <p className="text-sm text-muted-foreground font-light">
              Também em construção: produto de viabilidade urbana para Cuiabá e Várzea Grande
              (estudo de massa e potencial construtivo a partir de dados do lote).
            </p>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-24 md:py-32 border-t border-border">
          {/* Section Header */}
          <ScrollReveal>
            <div className="text-center mb-16 space-y-4 px-6">
              <h2 className="text-4xl md:text-5xl font-light tracking-wide">
                {t.projectsTitle}
              </h2>
              <p className="text-lg text-muted-foreground font-light tracking-wide">
                {t.projectsSub}
              </p>
            </div>
          </ScrollReveal>

          {/* Índice filtrável de projetos */}
          <div className="flex flex-wrap justify-center gap-2 px-6 mb-10" role="group" aria-label={t.filterLabel}>
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={filter === f.key}
                className={`px-4 py-2 text-sm font-light tracking-wide border transition-colors ${filter === f.key ? 'bg-foreground text-background border-foreground' : 'border-border text-muted-foreground hover:text-foreground'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          {visibleProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
              {visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} aspectRatio="landscape" showCategory={true} index={index} />)}
            </div>
          ) : (
            <p className="text-center text-muted-foreground font-light px-6 pb-8">
              {t.empty}
            </p>
          )}
        </section>

        {/* Contact & About Section */}
        <section className="py-24 md:py-32 px-6 lg:px-8 bg-background border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-stretch">
              {/* Left: Contact Form, Info & About */}
              <ScrollReveal>
                <div className="flex flex-col h-full">
                  {/* Contact Form */}
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-light tracking-wide">
                      {t.contactTitle}
                    </h2>
                    <p className="text-muted-foreground font-light">
                      Preencha o formulário abaixo e entrarei em contato em até 24-48 horas. {profileInfo.availability}
                    </p>
                    <ContactForm />
                  </div>

                  <Separator className="my-8" />

                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-light tracking-wide">
                      Informações de Contato
                    </h3>

                    {/* Contact Details */}
                    <div className="space-y-4 pt-4">
                      {/* Email */}
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-sm bg-accent">
                          <Mail className="size-5 text-muted-foreground" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-light tracking-wide text-muted-foreground">
                            E-mail
                          </p>
                          <a
                            href={`mailto:${profileInfo.email}`}
                            className="text-base font-light hover:text-muted-foreground transition-colors"
                          >
                            {profileInfo.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* About Section - pushed to bottom */}
                  <div className="mt-auto pt-8">
                    <Separator className="mb-8" />
                    <div className="space-y-4">
                      <h3 className="text-2xl font-light tracking-wide">
                        Sobre
                      </h3>
                      <p className="text-lg font-light leading-relaxed text-muted-foreground">
                        {profileInfo.biography}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right: Portrait Image */}
              <ScrollReveal delay={0.2}>
                <div className="h-full min-h-[600px] md:min-h-[800px]">
                  <img 
                    src={profileInfo.portraitImage} 
                    alt={`Retrato de ${profileInfo.fullName}`}
                    loading="lazy" decoding="async"
                    className="w-full h-full rounded-lg object-cover object-center"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </div>
    </>;
}