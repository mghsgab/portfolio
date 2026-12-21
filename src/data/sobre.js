// Trajetória da seção "Sobre", da etapa mais recente para a mais antiga.
// O foco são as metodologias: cada uma com o que eu aprendi usando na prática.
// Os projetos ficam só na seção de projetos, para não repetir.

export const trajetoria = [
  {
    periodo: '2026 — hoje',
    titulo: 'CITi',
    lugar: 'Empresa júnior do CIn/UFPE · Analista de Produto, hoje Product Tech Lead',
    tema: 'ameixa',
    fiz: 'Entrei como Analista de Produto, fazendo discovery com clientes reais. Hoje sou Product Tech Lead: o apoio técnico do time de Produto, ligando o que o cliente precisa ao que dá para construir.',
    metodologias: [
      { nome: 'Matriz CSD', texto: 'Separar certezas, suposições e dúvidas antes de falar com o cliente, para saber o que ainda precisa ser validado.' },
      { nome: 'Fluxo As-Is', texto: 'Desenhar o processo atual etapa por etapa, com os gargalos de cada uma, para o cliente reconhecer onde a operação trava.' },
      { nome: 'Priorização por score e em ondas', texto: 'Dar nota de dor, alcance, risco, esforço e confiança, e agrupar o que entra primeiro e o que depende de terceiros.' },
      { nome: 'Protótipo navegável', texto: 'Validar a solução com o cliente antes do código e transformar o feedback em mudanças fechadas, sem mexer no que já foi aprovado.' },
      { nome: 'PRD e especificação funcional', texto: 'Descrever tela por tela e cada regra de negócio, transformando o que falta em perguntas para o cliente.' },
      { nome: 'Business case', texto: 'Conferir cada número com a fonte e tirar o que não se sustenta.' },
    ],
  },
  {
    periodo: '2026 — hoje',
    titulo: 'Sistemas de Informação',
    lugar: 'Centro de Informática · UFPE',
    tema: 'azul',
    fiz: 'Passei do protótipo para o código: sistemas orientados a objetos, módulos em equipes grandes e um app full-stack meu.',
    metodologias: [
      { nome: 'Programação orientada a objetos', texto: 'Usar herança, polimorfismo e encapsulamento para modelar um sistema real, com as regras protegidas dentro das classes.' },
      { nome: 'Sprints com Jira', texto: 'Dividir o trabalho em sprints e em tarefas por dupla, para várias pessoas avançarem no mesmo sistema ao mesmo tempo.' },
      { nome: 'Gitflow e revisão de código', texto: 'Trabalhar em branches por funcionalidade e só juntar à principal depois de um pull request revisado.' },
      { nome: 'Testes automatizados', texto: 'Testar as regras e a API de ponta a ponta, para mudar o código sem medo de quebrar o que já funcionava.' },
      { nome: 'Decisões de arquitetura (ADRs)', texto: 'Registrar cada decisão técnica com o motivo e as alternativas, para quem chegar depois entender o porquê.' },
      { nome: 'MoSCoW e histórias de usuário', texto: 'Separar o que é essencial do que pode esperar e escrever cada necessidade do ponto de vista de quem usa.' },
    ],
  },
  {
    periodo: 'Até 2025',
    titulo: 'Técnico em Multimídias',
    lugar: 'ETE Cícero Dias · NAVE Recife',
    tema: 'musgo',
    fiz: 'Foi onde design e tecnologia se misturaram pela primeira vez: jogos, apps e peças gráficas, sempre em equipe.',
    metodologias: [
      { nome: 'Game design e GDD', texto: 'Documentar um jogo do começo ao fim: enredo, mecânicas de puzzle, mapa de fases e progressão.' },
      { nome: 'Design centrado no usuário', texto: 'Pensar a interface a partir de quem vai usar, como pessoas idosas, com acessibilidade e uso simples.' },
      { nome: 'Prototipação no Figma', texto: 'Estruturar fluxos de usuário e transformar a ideia em protótipo navegável.' },
      { nome: 'Identidade visual', texto: 'Criar logo, cores e peças gráficas que contam a mesma história.' },
    ],
  },
]
