// src/data/projects.ts

export const projects = [
  {
    id: "nippoar",
    title: "NippoarApp",
    shortDescription: "Solução mobile completa para gestão e agendamento de estética automotiva.",
    fullDescription: "Projeto desenvolvido durante o Estágio Obrigatório na UniFil, sob orientação da Professora Simone Tanaka. Trata-se de uma aplicação multiplataforma (Android/iOS) projetada para modernizar o atendimento de um lava-rápido. O sistema conta com um módulo de agendamento de serviços (lavagem completa, interna, externa), um sistema de fidelidade gamificado (conversão de gastos em pontos/descontos) e um motor de promoções dinâmicas para campanhas sazonais. Além da interface do cliente, desenvolvi um Dashboard Administrativo completo para controle financeiro, gerando gráficos de receitas e despesas, permitindo a gestão híbrida de pedidos (via app e balcão).",
    tags: ["Mobile", "Fidelidade", "Dashboard Financeiro", "Estágio Obrigatório"],
    imagePrefix: "nippoar", 
    imageCount: 10, 
  },
  {
    id: "unisalas",
    title: "UNIsalas",
    shortDescription: "Sistema de localização de salas para otimização logística acadêmica.",
    fullDescription: "Desenvolvido como parte de um Projeto de Extensão, o UNIsalas surgiu para solucionar uma dor latente dos estudantes da UniFil: a dificuldade em localizar salas de aula em um cenário de alocação dinâmica e reestruturação de espaços físicos. O sistema substituiu a necessidade de consultas manuais e complexas, oferecendo uma interface direta e simples. O projeto se destacou não apenas pela usabilidade, mas também pela infraestrutura, sendo implantado e hospedado em servidores Oracle Cloud, garantindo performance e alta disponibilidade para o acesso simultâneo dos alunos.",
    tags: ["Oracle Cloud", "Projeto de Extensão", "Usabilidade", "Solução Logística"],
    imagePrefix: "unisalas", 
    imageCount: 3, 
  },
  {
    id: "tcc",
    title: "TCC: IA e Visão Computacional na Soja",
    shortDescription: "Pesquisa comparativa sobre o impacto da Tecnologia e Agentes Inteligentes na agricultura.",
    fullDescription: "Trabalho de Conclusão de Curso (em desenvolvimento) focado na análise da transformação digital no agronegócio, especificamente na cultura da soja. A pesquisa realiza um estudo comparativo entre os métodos tradicionais de cultivo e a nova era da Agricultura 4.0. O objetivo é demonstrar, através de dados e revisão bibliográfica, como a implementação de Inteligência Artificial, Agentes Inteligentes e Visão Computacional otimiza processos, aumenta a produtividade e revoluciona o monitoramento de safras em comparação aos modelos anteriores.",
    tags: ["Inteligência Artificial", "Visão Computacional", "AgroTech", "Pesquisa Acadêmica"],
    imagePrefix: "tcc", 
    imageCount: 1, 
  },
  {
    id: "dashboard-fancore",
    title: "Dashboard Estratégico Fancore",
    shortDescription: "Painel de Business Intelligence para métricas de vendas e expansão.",
    fullDescription: "Ferramenta corporativa desenvolvida para transformar dados brutos em visão estratégica. O dashboard centraliza os principais KPIs da empresa, oferecendo visualização clara de taxas de conversão de funil, comparativo de performance entre SDRs, cálculo de CAC (Custo de Aquisição) e ROI de marketing. Destaque para o módulo de geolocalização, que mapeia a expansão da franquia distinguindo unidades ativas de obras em andamento. O projeto segue uma filosofia de melhoria contínua, recebendo atualizações frequentes de novas features e otimizações baseadas no feedback da diretoria.",
    tags: ["Business Intelligence", "KPIs", "Geolocalização", "Desenvolvimento Contínuo"],
    imagePrefix: "dashboard", 
    imageCount: 4, 
  },
  {
    id: "reserva-salas",
    title: "Gestor de Salas & TV Corporativa",
    shortDescription: "Sistema de agendamento de reuniões com Dashboard em tempo real.",
    fullDescription: "Desenvolvido para organizar o fluxo de reuniões e eliminar conflitos de horário no escritório. O sistema possui autenticação segura e validação lógica que impede agendamentos simultâneos (double booking). Implementei também um módulo de 'Digital Signage' para exibição em TVs, atualizando a agenda do dia em tempo real. Atualmente estou trabalhando na etapa final de engenharia: a integração bidirecional com a API do Google Workspace/Calendar, superando desafios de autenticação OAuth2 para garantir sincronia total entre o sistema e as agendas corporativas.",
    tags: ["Full Stack", "Google Workspace API", "Real-time", "Digital Signage"],
    imagePrefix: "reserva", 
    imageCount: 3, 
  }
];