import magicNightmare from "../assets/magic-nightmare.png";
import atelizie from "../assets/atelizie.png";
import recolabora from "../assets/recolabora.png";
import guardiao from "../assets/guardião.png";
import panc from "../assets/panc.png";
import destelado from "../assets/destelado.png";
import veioArretado from "../assets/veioarretado.png";
import syntropy from "../assets/syntropy.png";


const projects = [

  // ==================================================
  // MAGIC NIGHTMARE
  // ==================================================

  {
    id: "magic-nightmare",

    nome: "Magic Nightmare",

    categoria: "Game • 3D",

    disciplina: "Projeto acadêmico",

    imagem: magicNightmare,

    resumo:
      "Jogo digital 3D de fantasia, terror e mistério ambientado em um tabuleiro mágico que simula um parque de diversões macabro. A protagonista Alice acorda dentro desse pesadelo e precisa explorar as atrações do parque, enfrentando criaturas e resolvendo desafios para voltar à sua realidade.",

    objetivo:
      "Avançar por cada fase e atração do parque, resolver os puzzles propostos no menor tempo possível e sem perder todas as vidas, para libertar Alice do pesadelo e retornar à realidade.",

    desenvolvimento:
      "Participei do desenvolvimento da documentação completa do jogo, incluindo o GDD, estrutura do enredo, mecânicas de puzzle, lógica do mapa progressivo, ambientação e construção da experiência de terror e mistério.",

    tecnologias: [
      "Game Design",
      "GDD",
      "Modelagem 3D",
      "Level Design",
      "Iluminação",
      "Trilha sonora"
    ],

    aprendizados:
      "Desenvolvimento de uma documentação completa de jogo, criação de mecânicas de puzzle, planejamento de mapas progressivos, iluminação direcionada para construção de clima sombrio e criação de trilha sonora original.",

    prototipo:
      "https://jjhonny.itch.io/magic-nightmare",

    github: "",

    equipe: [
      { nome: "Maria Gabriela Heleno" },
      { nome: "Antony Emanuel" },
      { nome: "Bianca Santos" },
      { nome: "Ester Lacerda" },
      { nome: "Miliena Ayres" },
      { nome: "Pedro Vinícius" },
      { nome: "Agatha Batista" },
      { nome: "Jhony Emanoel" },
      { nome: "Kauã Vinícius" },
      { nome: "Maria Luiza" },
      { nome: "Pedro Henrique" }
    ]
  },


  // ==================================================
  // ATELIZIE
  // ==================================================

  {
    id: "atelizie",

    nome: "Atelizie",

    categoria: "UX/UI • Produto",

    disciplina: "Projeto acadêmico",

    imagem: atelizie,

    resumo:
      "Aplicativo móvel para valorização do artesanato e das artes manuais, como cerâmica, bordado, pintura e origami. A plataforma conecta artesãos, aprendizes, lojistas e consumidores, facilitando o aprendizado e a comercialização de produtos artesanais.",

    objetivo:
      "Fortalecer a economia criativa local por meio de cursos interativos, ferramentas para localização de insumos, gamificação e espaços para divulgação e monetização do trabalho manual, alinhando-se ao ODS 8.",

    desenvolvimento:
      "Participei da concepção da solução, estruturação dos fluxos de usuário e prototipação da experiência do aplicativo, pensando na conexão entre aprendizado, localização de insumos e comercialização de produtos artesanais.",

    tecnologias: [
      "Figma",
      "UX/UI Design",
      "Prototipação",
      "Design de Produto",
      "Gamificação"
    ],

    aprendizados:
      "Prototipagem de fluxos de usuário em um marketplace cultural, aplicação de mecanismos de gamificação para aprendizado contínuo, integração de mapeamento geográfico para compra de insumos e análise de pesquisas de mercado focadas na economia criativa.",

    prototipo:
      "https://www.figma.com/proto/6JsxKBuZba8L6KTr8bfO8k/Atelizie?node-id=1-243&p=f&t=8xapzejtOHQfH0t0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A243",

    github: "",

    equipe: [
      { nome: "Maria Gabriela Heleno" },
      { nome: "Antony Emanuel de Araújo" },
      { nome: "Millena Ayres Rosa" },
      { nome: "Pedro Vinícius Lima" },
      { nome: "Ester Lacerda" },
      { nome: "Bianca dos Santos" }
    ]
  },


  // ==================================================
  // RECOLABORA
  // ==================================================

  {
    id: "recolabora",

    nome: "ReColabora",

    categoria: "UX/UI • Produto",

    disciplina: "CAD",

    imagem: recolabora,

    resumo:
      "Plataforma digital para o Recife Antigo voltada ao fortalecimento do uso do espaço público, divulgação de eventos, promoção do comércio local e incentivo ao engajamento comunitário, buscando diminuir a percepção de insegurança e o vazio urbano.",

    objetivo:
      "Estimular a ocupação positiva e a circulação de pessoas no Recife Antigo por meio da integração de eventos, espaços ativos, comércios parceiros e iniciativas de ativismo e comunidade.",

    desenvolvimento:
      "Participei da concepção da solução, estruturação dos fluxos de usuário, prototipação e desenvolvimento da experiência e da interface da plataforma.",

    tecnologias: [
      "UX/UI Design",
      "Figma",
      "Prototipação",
      "Design System",
      "IA"
    ],

    aprendizados:
      "Prototipagem rápida e assistida por IA, criação de Design System focado em usabilidade comunitária, estruturação de fluxos direcionados à ocupação urbana e personalização de marca institucional com foco em impacto social.",

    prototipo:
      "https://recife-colabore.lovable.app",

    github: "",

    equipe: [
      { nome: "Maria Gabriela Heleno" },
      { nome: "Ana Maria Ribeiro" },
      { nome: "Kailani Yoná" },
      { nome: "Heloísa Maria Leite" }
    ]
  },


  // ==================================================
  // GUARDIÃO DAS RELÍQUIAS
  // ==================================================

  {
    id: "guardiao",

    nome: "O Guardião das Relíquias",

    categoria: "Game • Desenvolvimento",

    disciplina: "Introdução à Programação",

    imagem: guardiao,

    resumo:
      "Jogo de plataforma 2D de rolagem vertical em Pixel Art. A história acompanha dois irmãos gêmeos exploradores, Jade e Jasper, que ficam presos em um museu abandonado e precisam se proteger de monstros e coletar artefatos arqueológicos para escapar.",

    objetivo:
      "Atravessar as três fases do museu, coletar as relíquias — mapa, pergaminho, chave e lança — e derrotar o chefão final, o Fóssil de Dinossauro, sem perder as três vidas do personagem.",

    desenvolvimento:
      "Participei do desenvolvimento das mecânicas do jogo, da estruturação da experiência de plataforma e da implementação dos sistemas relacionados aos personagens, inimigos e itens.",

    tecnologias: [
      "Game Design",
      "Pixel Art",
      "Programação",
      "Desenvolvimento de jogos"
    ],

    aprendizados:
      "Planejamento e estruturação de GDD 2D, mecânicas de alternância obrigatória entre Jasper e Jade, balanceamento de inimigos e dano, implementação de inventário de itens e ambientação sonora exploratória.",

    prototipo: "",

    github: "",

    equipe: [
      { nome: "Maria Gabriela Heleno" },
      { nome: "Pedro Vinicius Lima" },
      { nome: "Sofia Moraes" },
      { nome: "Jhonny Emmauel" },
      { nome: "Pedro Henrique" }
    ]
  },


  // ==================================================
  // PANC
  // ==================================================

  {
    id: "panc",

    nome: "PANC",

    categoria: "UX/UI • Produto",

    disciplina: "Projeto acadêmico",

    imagem: panc,

    resumo:
      "Aplicativo móvel voltado para divulgação científica, identificação, mapeamento e incentivo ao uso de Plantas Alimentícias Não Convencionais (PANCs). O aplicativo oferece informações sobre identificação segura, propriedades nutricionais, receitas e locais de cultivo ou venda.",

    objetivo:
      "Democratizar o conhecimento sobre PANCs por meio de uma linguagem acessível, promover a diversificação alimentar e permitir o mapeamento colaborativo de hortas comunitárias e feiras orgânicas.",

    desenvolvimento:
      "Participei da estruturação da solução e da experiência do usuário, incluindo telas de busca, mapeamento de pontos de coleta e venda, fichas técnicas das plantas, receitas e dicas de plantio.",

    tecnologias: [
      "Figma",
      "UX/UI Design",
      "Prototipação",
      "Geolocalização",
      "Design de Produto"
    ],

    aprendizados:
      "Transposição de conceitos científicos e botânicos para interfaces digitais acessíveis, uso de ferramentas no-code para prototipagem rápida de aplicativos sociais e integração de geolocalização e colaboração comunitária voltada à sustentabilidade.",

    prototipo:
      "https://www.figma.com/proto/TGnfvRFNL46cqwhstoUZK0/PANC?node-id=1-14074&p=f&t=OfEP6qsxGa4epeOq-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A10189",

    github: "",

    equipe: [
      { nome: "Maria Gabriela Heleno" },
      { nome: "Bianca dos Santos" },
      { nome: "Vitória Oliveira" },
      { nome: "Álefe Bezerra Sales" }
    ]
  },


  // ==================================================
  // DESTELADO
  // ==================================================

  {
    id: "destelado",

    nome: "Destelado",

    categoria: "Game • Desenvolvimento",

    disciplina: "Introdução à Programação",

    imagem: destelado,

    resumo:
      "Jogo de plataforma 2D em estilo Pixel Art onde o jogador controla um gatinho perdido que percorre ruas e becos da cidade para encontrar o caminho de volta para casa, desviando de perigos urbanos e superando obstáculos.",

    objetivo:
      "Superar os obstáculos do cenário, fugir dos ataques de um cachorro patrulheiro e chegar em segurança ao fim do percurso, utilizando itens para restaurar vida e obter vantagens.",

    desenvolvimento:
      "Participei do desenvolvimento das mecânicas de plataforma e movimentação, da lógica dos inimigos, dos colecionáveis e da estrutura de estados do jogo, incluindo menus, Game Over e Vitória.",

    tecnologias: [
      "Python",
      "Pygame",
      "Pixel Art",
      "Game Design"
    ],

    aprendizados:
      "Desenvolvimento de mecânicas de jogos 2D e movimentação de plataforma, implementação de lógica de patrulha e ataque de inimigos, gestão de colecionáveis e construção de estados de jogo.",

    prototipo: "",

    github: "",

    equipe: [
      { nome: "Maria Gabriela Heleno" },
      { nome: "Ana Maria Ribeiro" },
      { nome: "Kailani Yoná" },
      { nome: "Heloísa Maria Leite" },
      { nome: "David Everton Sales" }
    ]
  },


  // ==================================================
  // VÉIO ARRETADO
  // ==================================================

  {
    id: "veio-arretado",

    nome: "Véio Arretado",

    categoria: "UX/UI • Impacto Social",

    disciplina: "Hackanave",

    imagem: veioArretado,

    resumo:
      "Aplicativo mobile concebido e modelado durante o Hackanave, evento de inovação e hackathon realizado na Cesar School em parceria com a NAVE Recife. A proposta busca combater a solidão e o isolamento social da população idosa.",

    objetivo:
      "Reduzir a sensação de solidão na terceira idade, promovendo inclusão social, bem-estar e criação de conexões humanas significativas entre idosos e a comunidade.",

    desenvolvimento:
      "Participei da concepção da solução e da estruturação da interface mobile, considerando acessibilidade, simplicidade de uso e as necessidades específicas do público idoso.",

    tecnologias: [
      "UX/UI Design",
      "Figma",
      "Design Centrado no Usuário",
      "Prototipação"
    ],

    aprendizados:
      "Design centrado na pessoa idosa, compreensão do impacto social da tecnologia no envelhecimento ativo, análise de dados demográficos e de saúde pública e estruturação de soluções para combate ao isolamento social.",

    prototipo:
      "https://www.figma.com/proto/fy34UL1ZUSi7kp19P0zey5/v%C3%A9io-arretado?node-id=1-902&p=f&t=J5wnvZRWdEHjq2LQ-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A24",

    github: "",

    equipe: [
      { nome: "Maria Gabriela Heleno" },
      { nome: "Giovanna Letícia" }
    ]
  },


  // ==================================================
  // SYNTROPY
  // ==================================================

  {
    id: "syntropy",

    nome: "Syntropy",

    categoria: "IA • Software",

    disciplina: "Projeto acadêmico",

    imagem: syntropy,

    resumo:
      "Solução de IA voltada para automação e governança de documentação de software. O sistema captura contextos híbridos, como código, commits, Pull Requests e mensagens de canais de comunicação, para gerar e manter documentações técnicas e de negócios atualizadas.",

    objetivo:
      "Reduzir o tempo gasto por desenvolvedores na escrita de documentação, evitar a perda de capital intelectual causada pelo turnover, eliminar documentações obsoletas e acelerar o onboarding de novos programadores.",

    desenvolvimento:
      "Participei da elaboração e estruturação da solução, contribuindo para a concepção do produto e para a discussão de estratégias relacionadas à documentação contínua e ao uso de inteligência artificial.",

    tecnologias: [
      "Inteligência Artificial",
      "LLMs",
      "Software",
      "DevOps",
      "SaaS B2B"
    ],

    aprendizados:
      "Elaboração de modelo de negócios SaaS B2B com planejamento financeiro e comercial, estratégias de mitigação de alucinações em LLMs, conceito de decay de código e engenharia de software focada em DevOps e documentação contínua.",

    prototipo:
      "https://docs.google.com/document/d/1mTCNjMc5AHunp_kTysgUw72RHl3MeoWqUr22imDHj8M/edit?usp=sharing",

    github: "",

    equipe: [
      { nome: "Marcus Cézar" },
      { nome: "Sofia Mendonça" },
      { nome: "Maria Eduarda Barbosa" },
      { nome: "Dantte Roberto" },
      { nome: "Maria Gabriela Heleno" },
      { nome: "Gustavo Vieira" },
      { nome: "Mário Daniel Teles" },
      { nome: "Rafael Salles" },
      { nome: "Eduardo Vinnícius" }
    ]
  }

];


export default projects;