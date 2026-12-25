/** Conteúdo dos projetos. Números vêm do TFG, do artigo do CIAP, do currículo e da validação da segmentação. */

export interface Figura {
  src: string;
  w: number;
  h: number;
  alt: string;
  legenda?: string;
  larga?: boolean;
  /** Mostra a capa sem cortar, quando ela tem legenda. */
  inteira?: boolean;
}

export interface Caso {
  slug: string;
  titulo: string;
  tipo: string;
  ano: string;
  resumo: string;
  capa: Figura;
  ficha: [string, string][];
  partes: { titulo: string; texto: string[]; figuras?: Figura[]; mancha?: boolean }[];
  link?: { href: string; label: string };
}

export const casos: Caso[] = [
  {
    slug: 'confresa',
    titulo: 'A paisagem de Confresa',
    tipo: 'Trabalho final de graduação',
    ano: '2026',
    resumo: 'Como uma cidade de 45 hectares chegou a 1.419 em 45 anos, e por onde ela pode crescer agora.',
    capa: {
      src: '/home/confresa-centro.avif', w: 2000, h: 987,
      alt: 'Vista isométrica do centro antigo de Confresa, com os edifícios de comércio em verde-azulado e as árvores',
    },
    ficha: [
      ['Papel', 'Autoria individual'],
      ['Orientação', 'Doriane Azevedo'],
      ['Onde', 'Confresa, Mato Grosso'],
      ['Ferramentas', 'QGIS, Python, Affinity'],
    ],
    partes: [
      {
        titulo: 'A pergunta',
        texto: [
          'Confresa nasceu em 1978, de um loteamento na beira da BR-158, num território ocupado por povos originários e posseiros. A população urbana passou de 6.209 pessoas em 2000 para 27.010 em 2022.',
          'O plano diretor proíbe lotear a planície alagável, mas não mostra em mapa onde ela fica. O trabalho pergunta que diretrizes saem de uma leitura da paisagem, das bacias até a rua.',
        ],
      },
      {
        titulo: 'Seis datas da mesma cidade',
        texto: [
          'Redesenhei a mancha urbana a partir de imagens de satélite. Das ruas registradas em 1979, 90% continuam como vias e orientam quase todas as quadras atuais.',
          'O ritmo foi de 6 hectares por ano no começo para 61 no último intervalo.',
        ],
        mancha: true,
      },
      {
        titulo: 'O plano para 2050',
        texto: [
          'A planície alagável vira parque linear. A cidade cresce primeiro nas glebas vazias e ao lado do que já existe. Com o contorno, 23 km de rodovia passam a ser avenida.',
          'Assim, 40% dos domicílios ficariam a até 500 metros de um espaço livre público. Hoje são 6%.',
        ],
        figuras: [
          {
            src: '/home/confresa-plano.avif', w: 2000, h: 1223, larga: true,
            alt: 'Plano de conjunto para Confresa em 2050, com contorno viário, parque linear e áreas de expansão',
            legenda: 'Vista oblíqua para o norte, com o relevo exagerado.',
          },
        ],
      },
    ],
  },
  {
    slug: 'segmentacao',
    titulo: 'Ler telhado, rua e árvore',
    tipo: 'Visão computacional',
    ano: '2026',
    resumo: 'Segmentação semântica de imagem aérea com um modelo pronto, e a conferência que diz até onde dá para confiar nele.',
    capa: {
      src: '/home/seg-capa.webp', w: 1600, h: 1000,
      alt: 'Resultado da segmentação: edificações em vermelho, vias em branco e árvores em verde',
    },
    ficha: [
      ['Papel', 'Processamento e validação'],
      ['Modelo', 'U-Net com EfficientNet-B4'],
      ['Treino', 'OpenEarthMap, sem ajuste local'],
      ['Ferramentas', 'Python, Rasterio, QGIS'],
    ],
    partes: [
      {
        titulo: 'O método',
        texto: [
          'Na segmentação semântica, cada pixel da imagem recebe uma classe: edificação, via, árvore, solo, água. Usei um modelo treinado com um banco público de imagens de várias partes do mundo, sem nenhum ajuste para a área.',
          'Isso dispensa a anotação manual para treino, mas obriga a medir o erro.',
        ],
      },
      {
        titulo: 'A conferência',
        texto: [
          'Sorteei 500 pontos, distribuídos entre as classes, e classifiquei cada um olhando só a imagem, sem ver a resposta do modelo.',
          'Nas edificações, ele acerta 88,5% do que marca e encontra 92,1% do que existe. Nas vias, acerta 98,6% do que marca, mas encontra só 68,6%: perto de um terço escapa.',
        ],
      },
      {
        titulo: 'Para que serve',
        texto: ['Com as edificações separadas, dá para ver cheios e vazios de um bairro inteiro sem desenhar telhado por telhado.'],
        figuras: [
          {
            src: '/home/seg-cheios.webp', w: 1600, h: 1000, larga: true,
            alt: 'Mapa de cheios e vazios, com as edificações em preto sobre fundo branco',
            legenda: 'Só as edificações, como o modelo as encontrou, sem retoque.',
          },
        ],
      },
    ],
  },
  {
    slug: 'gis-development',
    titulo: 'Quem consegue ir a pé até o BRT?',
    tipo: 'Pesquisa em mobilidade',
    ano: '2025',
    resumo: 'Um índice de acessibilidade para 16.684 domicílios em volta de três estações da Avenida do CPA.',
    capa: {
      src: '/home/indac.avif', w: 1484, h: 1068,
      alt: 'Mapa com cada domicílio colorido pela acessibilidade ao BRT, de verde (excelente) a vermelho (crítica)',
    },
    ficha: [
      ['Papel', 'Método, código e mapas'],
      ['Apresentação', '8º CIAP, artigo em coautoria'],
      ['Onde', 'Cuiabá, Mato Grosso'],
      ['Ferramentas', 'Python, NetworkX, GeoPandas, QGIS'],
    ],
    partes: [
      {
        titulo: 'O raio engana',
        texto: [
          'É comum medir o alcance de uma estação com um círculo no mapa. Só que ninguém anda em linha reta: tem ladeira, quadra comprida e calçada que acaba.',
        ],
        figuras: [
          { src: '/gisdev/dev1.avif', w: 1920, h: 1080, alt: 'Prancha com o diagnóstico da Avenida do CPA e o trajeto do BRT', legenda: 'O eixo do BRT e a área de influência das três estações.' },
          { src: '/gisdev/dev2.avif', w: 1920, h: 1080, alt: 'Prancha com relevo, córregos e nascentes da área', legenda: 'Relevo e água entram na conta do caminho.' },
        ],
      },
      {
        titulo: 'O índice',
        texto: [
          'Transformei as ruas em um grafo e calculei o caminho real de cada domicílio até a estação. O custo do trajeto considera declividade, tipo de via, infraestrutura da quadra e vulnerabilidade social.',
          'No mapa de abertura, cada ponto é um domicílio. Os vermelhos, no canto direito, são os de acesso crítico.',
        ],
      },
    ],
    link: { href: 'https://github.com/arthurrelke/IndAc-CIAP-', label: 'Ver o código e a metodologia no GitHub' },
  },
  {
    slug: 'masterplan',
    titulo: 'Um bairro aberto em 60 hectares',
    tipo: 'Desenho urbano',
    ano: '2024',
    resumo: 'Loteamento sem muro ao lado da Lagoa Paiaguás, com parque linear no córrego e quadras que o pedestre atravessa.',
    capa: {
      src: '/home/masterplan.avif', w: 2200, h: 1598, inteira: true,
      alt: 'Planta do loteamento sobre imagem de satélite, com lotes, vias, parque linear e legenda',
    },
    ficha: [
      ['Papel', 'Arquivo CAD: parcelamento, vias e rotinas LISP'],
      ['Equipe', 'Guilherme Lucatto e William Moraes'],
      ['Disciplina', 'Projeto de Urbanismo, prof. Frank Fraporti'],
      ['Ferramentas', 'AutoCAD, Civil 3D, Photoshop'],
    ],
    partes: [
      {
        titulo: 'Costurar dois lados',
        texto: ['A gleba era um enclave com topografia difícil que separava bairros. O projeto liga os eixos viários que já existiam e transforma a borda do córrego em parque.'],
        figuras: [{ src: '/masterplan/1.avif', w: 1920, h: 1080, larga: true, alt: 'Mapa de diagnóstico com barreiras, polos e eixos de crescimento em torno da gleba', legenda: 'Diagnóstico: barreiras, polos e vias a conectar.' }],
      },
      {
        titulo: 'A quadra permeável',
        texto: [
          'Faixas públicas de 6 metros cortam as quadras, com comércio no térreo e torres de 4 a 16 pavimentos perto do transporte.',
          'São 10.520 unidades previstas, a 650 habitantes por hectare. A conta fecha com 51% de área vendável, 30% de vias e 19% de áreas públicas e verdes.',
        ],
        figuras: [
          { src: '/masterplan/2.avif', w: 2752, h: 1536, alt: 'Masterplan com os usos do solo por cor', legenda: 'Usos do solo.' },
          { src: '/masterplan/3.avif', w: 2816, h: 1536, alt: 'Imagem de estudo de uma esquina com térreo comercial, ipês e jacarandás', legenda: 'Estudo de volume no SketchUp, finalizado com IA (Gemini).' },
        ],
      },
    ],
  },
  {
    slug: 'archviz',
    titulo: 'Uma faculdade que faz a própria sombra',
    tipo: 'Projeto de arquitetura',
    ano: '2025',
    resumo: 'Lajes que avançam conforme o ângulo do sol, com o cerrado subindo até a cobertura.',
    capa: {
      src: '/home/faculdade.avif', w: 1700, h: 1554,
      alt: 'Vista aérea da faculdade, com lajes em balanço cobertas de vegetação do cerrado sobre arcos',
    },
    ficha: [
      ['Papel', 'Projeto em grupo e lajes paramétricas'],
      ['Equipe', 'Ali Kamel e Kamilly Nauany'],
      ['Disciplina', 'Projeto Arquitetônico 5'],
      ['Ferramentas', 'Archicad, Rhino, Grasshopper, D5 Render'],
    ],
    partes: [
      {
        titulo: 'Térreo livre, sombra em cima',
        texto: ['O térreo é de convivência e fica aberto para o entorno. Ensino e administração sobem em níveis. O eixo principal de circulação aproveita as vistas e a ventilação cruzada.'],
        figuras: [
          { src: '/archviz/arch2.avif', w: 1920, h: 1080, alt: 'Diagrama de setorização em níveis e condicionantes de sol e vento', legenda: 'Setores por nível, sol e vento.' },
          { src: '/archviz/arch3.avif', w: 1920, h: 1080, alt: 'Estudos de forma em maquete digital e croqui à mão do conceito final', legenda: 'Do bloco ao croqui final.' },
        ],
      },
      {
        titulo: 'A borda da laje',
        texto: ['A curva de cada pavimento foi modelada no Grasshopper a partir do cálculo do ângulo solar, para bloquear o sol direto.'],
      },
    ],
  },
  {
    slug: 'pavilhao-paiter-surui',
    titulo: 'Pavilhão Paiter Suruí',
    tipo: 'Projeto de arquitetura',
    ano: '2025',
    resumo: 'Um espaço circular a partir da ideia de Pa’lap, “nossa casa”, na língua Paiter Suruí.',
    capa: { src: '/home/paiter.avif', w: 1150, h: 960, alt: 'Planta baixa do pavilhão, com o espaço circular central e os caminhos em rosa' },
    ficha: [
      ['Papel', 'Projeto em grupo'],
      ['Equipe', 'Guilherme Lucatto e João Henrique Velasco'],
      ['Onde', 'Bairro do Porto, Cuiabá'],
      ['Ferramentas', 'BIM, D5 Render, Illustrator'],
    ],
    partes: [
      {
        titulo: 'Tema e desenho',
        texto: ['O pavilhão parte da história do povo Paiter Suruí e da relação entre casa, permacultura e comunhão. O percurso acompanha o sol, do nascente ao poente.'],
        figuras: [
          { src: '/archviz/arch5.avif', w: 2245, h: 1587, alt: 'Prancha com croquis de concepção, processo das formas e diagrama de espaços', legenda: 'Croquis e processo.' },
          { src: '/archviz/arch6.avif', w: 2245, h: 1587, alt: 'Prancha com implantação, planta baixa, perspectiva e cortes', legenda: 'Implantação, planta e cortes.' },
        ],
      },
    ],
  },
  {
    slug: 'plataforma-epura',
    titulo: 'Plataforma ÉPURA',
    tipo: 'Mapa na web',
    ano: '2025',
    resumo: 'Um mapa 3D para consultar as pesquisas do grupo por município e por lote.',
    capa: { src: '/home/epura.avif', w: 1280, h: 1080, alt: 'Mapa 3D de Cuiabá em tons de rosa, com uma área de estudo destacada' },
    ficha: [
      ['Papel', 'Desenvolvimento'],
      ['Grupo', 'ÉPURA, UFMT'],
      ['Estado', 'Em desenvolvimento'],
      ['Ferramentas', 'MapLibre, JavaScript, Python'],
    ],
    partes: [
      {
        titulo: 'Tirar a pesquisa da gaveta',
        texto: ['A plataforma reúne artigos, TFGs, mestrados e doutorados do grupo e põe cada produção no lugar do mapa a que ela se refere.'],
        figuras: [{ src: '/plataforma/capasite.avif', w: 1920, h: 1080, larga: true, alt: 'Tela da plataforma com o menu de produções e o mapa 3D', legenda: 'Produções do Vale do Rio Cuiabá.' }],
      },
    ],
    link: { href: 'https://github.com/arthurrelke/Plataforma-Digital-EPURA', label: 'Ver o repositório no GitHub' },
  },
  {
    slug: 'analise-gis',
    titulo: 'Recife metropolitano',
    tipo: 'Atlas',
    ano: '2024',
    resumo: 'Meio ambiente, renda e transporte na região metropolitana do Recife, em pranchas.',
    capa: { src: '/home/recife.avif', w: 2200, h: 1650, inteira: true, alt: 'Prancha com o mapa da região metropolitana do Recife por população e densidade' },
    ficha: [
      ['Papel', 'Autoria individual'],
      ['Disciplina', 'Urbanismo II, UFMT'],
      ['Onde', 'Recife, Pernambuco'],
      ['Ferramentas', 'QGIS, Python'],
    ],
    partes: [
      {
        titulo: 'As pranchas',
        texto: ['Cada prancha cruza um tema com o território: quem mora onde, como vai ao trabalho e o que está protegido.'],
        figuras: [
          { src: '/gisana/3.avif', w: 4200, h: 3150, alt: 'Prancha de mobilidade com o modo de transporte principal por município', legenda: 'Como cada município vai ao trabalho.' },
          { src: '/gisana/4.avif', w: 4200, h: 3150, alt: 'Prancha de mobilidade com metrô e arco metropolitano', legenda: 'Metrô, terminais e arco metropolitano.' },
          { src: '/gisana/5.avif', w: 4200, h: 3150, alt: 'Prancha de trabalho e deslocamento pendular', legenda: 'Trabalho e tempo de viagem.' },
          { src: '/gisana/7.avif', w: 4200, h: 3150, alt: 'Prancha ambiental com unidades de conservação', legenda: 'Áreas protegidas.' },
        ],
      },
    ],
  },
];

/** Área da mancha urbana de Confresa, em hectares (TFG I, p. 18). */
export const mancha = [
  { ano: 1979, ha: 45 },
  { ano: 1985, ha: 82 },
  { ano: 1994, ha: 286 },
  { ano: 2007, ha: 555 },
  { ano: 2015, ha: 869 },
  { ano: 2024, ha: 1419 },
];
