import type { ImageMetadata } from 'astro';
import agentBoard from '../assets/projects/agent-board.png';
import efeitos from '../assets/projects/estudio-de-efeitos.png';
import efeitosPhone from '../assets/projects/estudio-de-efeitos-celular.png';
import gaveta from '../assets/projects/gaveta-da-bagunca.png';
import gavetaPhone from '../assets/projects/gaveta-da-bagunca-celular.png';
import horaLivre from '../assets/projects/hora-livre.png';
import horaLivrePhone from '../assets/projects/hora-livre-celular.png';
import wuwa from '../assets/projects/wuwa-calculator.png';
import wuwaPhone from '../assets/projects/wuwa-calculator-celular.png';
import warframe from '../assets/projects/warframe-tracker.png';
import warframePhone from '../assets/projects/warframe-tracker-celular.png';

export type Lang = 'pt' | 'en';
export type PageId = 'home' | 'projects' | 'list' | 'thinking' | 'resume';

export const NAME = 'Leandro Souto de Paula';
export const EMAIL = 'le-soutopaula@hotmail.com';
export const GITHUB = 'https://github.com/nfekted';
/** Preencha com o endereço do perfil para o LinkedIn aparecer no rodapé e no currículo. */
export const LINKEDIN: string = '';

export const paths: Record<Lang, Record<PageId, string>> = {
  pt: { home: '/', projects: '/projetos/', list: '/projetos/lista/', thinking: '/como-penso/', resume: '/curriculo/' },
  en: { home: '/en/', projects: '/en/projects/', list: '/en/projects/list/', thinking: '/en/thinking/', resume: '/en/resume/' },
};

export const skills = {
  daily: ['Angular', 'TypeScript', 'PostgreSQL'],
  work: ['Java', 'Spring Boot', 'JSF', 'PrimeFaces', 'PrimeNG', 'Bootstrap'],
  explored: ['React', 'Python', 'Streamlit', 'Astro', 'Angular Material'],
  college: ['C#'],
};

const app = (slug: string) => `https://nfekted.github.io/${slug}/`;
const code = (slug: string) => `${GITHUB}/${slug}`;

export type Shot = { image: ImageMetadata; alt: Record<Lang, string>; phone?: ImageMetadata };
export type Project = {
  name: string;
  tech: string[];
  tone: 'sea' | 'moss' | 'clay' | 'dusk';
  text: Record<Lang, string>;
  href: string;
  source?: string;
  shot?: Shot;
  /** Por que o projeto existe, na voz do Leandro. */
  why?: Record<Lang, string>;
};
export type PlayableProject = Project & { why: Record<Lang, string>; shot: { image: ImageMetadata; phone: ImageMetadata; alt: Record<Lang, string> } };

export const playable: PlayableProject[] = [
  { name: 'Gaveta da Bagunça', tech: ['JavaScript', 'Vite', 'GSAP'], tone: 'clay', href: app('gaveta-da-bagunca'), source: code('gaveta-da-bagunca'),
    text: { pt: 'Ferramentas pequenas e aleatórias para usar no navegador, sem criar conta. Já tem um amigo secreto por link com senha e um bingo com narração.', en: 'A junk drawer of small, random browser tools, no account needed. In Portuguese. So far: a secret santa with password-protected links and a narrated bingo caller.' },
    why: { pt: 'São ferramentas que eu procurava e não encontrava. Para o amigo secreto, todo mundo precisava criar conta. Para sortear um bingo, também não achei nada funcional sem cadastro. Então estou fazendo as minhas.',
      en: 'These are tools I looked for and could not find. For a secret santa, everyone had to create an account. For drawing bingo numbers, I found nothing that worked without signing up either. So I am making my own.' },
    shot: { image: gaveta, phone: gavetaPhone, alt: { pt: 'Gaveta aberta com amigo secreto, bingo, Hora Livre, Estúdio de Efeitos e algumas tralhas.', en: 'An open drawer with a secret santa, a bingo, Hora Livre, Estúdio de Efeitos and some odds and ends.' } } },
  { name: 'Estúdio de Efeitos', tech: ['HTML', 'CSS', 'JavaScript'], tone: 'sea', href: app('estudio-de-efeitos'), source: code('estudio-de-efeitos'),
    text: { pt: 'Efeitos animados para vídeos ou apresentações, com prévia e exportação em imagem ou vídeo.', en: 'Animated effects for videos or presentations, with preview and export to image or video.' },
    why: { pt: 'Um dia precisei disso para um projeto e simplesmente não encontrava nada na internet. Começou com um efeito simples. Quando vi, já tinha quase 10.',
      en: 'One day I needed this for a project and simply could not find anything online. It started with one simple effect. Before I knew it, I had almost 10.' },
    shot: { image: efeitos, phone: efeitosPhone, alt: { pt: 'Editor do Estúdio de Efeitos com um mapa animado e os controles do efeito.', en: 'Estúdio de Efeitos editor with an animated map and the effect controls.' } } },
  { name: 'Hora Livre', tech: ['React', 'TypeScript', 'Dexie'], tone: 'moss', href: app('hora-livre'), source: code('hora-livre'),
    text: { pt: 'Divide o tempo livre do dia entre tudo o que você quer fazer, para nada ficar semanas parado.', en: 'Splits your free time between everything you want to do, so nothing sits untouched for weeks.' },
    why: { pt: 'Por 4 meses, me vi fazendo exatamente as mesmas coisas, de novo e de novo. Agora jogo ali tudo o que tenho para fazer nas horas livres, e controlo de forma que sempre haja tempo para terminar algo que estava parado.',
      en: 'For 4 months I caught myself doing exactly the same things, again and again. Now I throw in everything I have to do in my free time, and manage it so there is always time to finish something that was sitting still.' },
    shot: { image: horaLivre, phone: horaLivrePhone, alt: { pt: 'Plano do dia no Hora Livre, com quatro horas divididas entre cinco atividades.', en: 'Hora Livre day plan, with four hours split between five activities.' } } },
  { name: 'WuWa Calculator', tech: ['Angular', 'TypeScript', 'Tailwind CSS'], tone: 'dusk', href: app('wutheringCalculator'), source: code('wutheringCalculator'),
    text: { pt: 'Calculadora de dano e montagem de personagens de Wuthering Waves. Projeto de fã, em inglês.', en: 'Damage calculator and build helper for Wuthering Waves. A fan project.' },
    why: { pt: 'Nunca encontrei algo que me ajudasse de verdade com o que eu precisava, e os que chegavam perto eram entulhados de propaganda. Então eu mesmo fiz o meu.',
      en: 'I never found anything that truly helped with what I needed, and the ones that came close were buried in ads. So I made my own.' },
    shot: { image: wuwa, phone: wuwaPhone, alt: { pt: 'Ficha de uma personagem na WuWa Calculator, com atributos e dano previsto.', en: 'A character sheet in WuWa Calculator, with attributes and predicted damage.' } } },
  { name: 'Warframe Tracker', tech: ['Angular', 'TypeScript', 'Bootstrap'], tone: 'clay', href: app('warframe-tracker'), source: code('warframe-tracker'),
    text: { pt: 'Acompanha o progresso de Maestria em Warframe e o que ainda falta buscar. Projeto de fã, sem vínculo com a Digital Extremes.', en: 'Tracks Warframe Mastery progress and what is left to farm. Fan-made, not affiliated with Digital Extremes.' },
    why: { pt: 'Nasceu do mesmo incômodo da calculadora, mas com outra pergunta. Lá, eu queria saber o quanto um personagem é forte. Aqui, o que ainda falta. São mais de 800 itens, e ninguém guarda isso de cabeça.',
      en: 'It came from the same frustration as the calculator, but with a different question. There, I wanted to know how strong a character is. Here, what is still missing. There are over 800 items, and nobody keeps that in their head.' },
    shot: { image: warframe, phone: warframePhone, alt: { pt: 'Lista de itens do Warframe Tracker com o progresso de Maestria.', en: 'Warframe Tracker item list with Mastery progress.' } } },
  { name: 'Gaveta da Bagunça', tech: ['JavaScript', 'Vite', 'GSAP'], tone: 'clay', href: app('gaveta-da-bagunca'), source: code('gaveta-da-bagunca'),
    text: { pt: 'Ferramentas pequenas e aleatórias para usar no navegador, sem criar conta. Já tem um amigo secreto por link com senha e um bingo com narração.', en: 'A junk drawer of small, random browser tools, no account needed. In Portuguese. So far: a secret santa with password-protected links and a narrated bingo caller.' },
    why: { pt: 'São ferramentas que eu procurava e não encontrava. Para o amigo secreto, todo mundo precisava criar conta. Para sortear um bingo, também não achei nada funcional sem cadastro. Então estou fazendo as minhas.',
      en: 'These are tools I looked for and could not find. For a secret santa, everyone had to create an account. For drawing bingo numbers, I found nothing that worked without signing up either. So I am making my own.' },
    shot: { image: gaveta, phone: gavetaPhone, alt: { pt: 'Gaveta aberta com amigo secreto, bingo, Hora Livre, Estúdio de Efeitos e algumas tralhas.', en: 'An open drawer with a secret santa, a bingo, Hora Livre, Estúdio de Efeitos and some odds and ends.' } } },
];

export const tools: Project[] = [
  { name: 'agent-board', tech: ['TypeScript', 'Node.js', 'Preact', 'MCP'], tone: 'sea', href: code('agent-board'),
    text: { pt: 'Quadro kanban local para agentes de IA: você aprova o plano antes de qualquer código.', en: 'A local kanban board for AI coding agents: you approve the plan before any code is written.' },
    shot: { image: agentBoard, alt: { pt: 'Quadro do agent-board com cards na fila e em planejamento.', en: 'The agent-board board with cards in the queue and in planning.' } } },
  { name: 'skill-loadout', tech: ['Python', 'Streamlit'], tone: 'clay', href: code('skill-loadout'),
    text: { pt: 'Biblioteca local de skills, regras e configurações de agentes, para levar a cada projeto.', en: 'A local library of agent skills, rules and configs that you sync into each project.' } },
  { name: 'World Album', tech: ['JavaScript', 'Tailwind CSS', 'Dexie'], tone: 'moss', href: code('world-album'),
    text: { pt: 'Álbum de figurinhas digital sobre o mundo, com dados da Wikipedia e da Wikidata.', en: 'A digital sticker album about the world, powered by Wikipedia and Wikidata.' } },
  { name: 'Mesa de RPG', tech: ['Python', 'FastAPI', 'LangChain', 'React'], tone: 'dusk', href: code('agentic-tabletop-rpg'),
    text: { pt: 'Você é o mestre e agentes de IA são os jogadores, com memória que também esquece.', en: 'You are the Game Master and AI agents are the players, with memory that also forgets.' } },
];

const pick = (name: string) => {
  const p = [...playable, ...tools].find((x) => x.name === name);
  if (!p?.shot) throw new Error(`Destaque sem captura: ${name}`);
  return { ...p, shot: p.shot };
};
/** Destaques da página inicial, em ordem; o primeiro aparece maior. */
export const featured = [pick('Gaveta da Bagunça'), pick('Estúdio de Efeitos'), pick('agent-board')];

/** A história do agent-board, em pergunta e resposta. */
export const boardCase: Record<Lang, [string, string][]> = {
  pt: [
    ['O problema', 'Eu tinha muitas tarefas, e elas dependiam de um sistema estar no ar. Então fiz o agente replicar tudo para um kanban local, que ele mesmo controla.'],
    ['O que ele permite', 'Mudar o escopo quando preciso, planejar, relacionar arquivos e deixar coisas para depois. Ou analisar tudo de uma vez e dividir entre equipes de agentes, em paralelo.'],
    ['O mais difícil', 'Ajustar os passos do desenvolvimento: acionar o modo de planejamento, voltar ao modo comum, exibir os planos no terminal. Refiz praticamente o quadro inicial inteiro até chegar à versão final.'],
    ['Hoje', 'Uso todos os dias.'],
  ],
  en: [
    ['The problem', 'I had many tasks, and they depended on a system being online. So I had the agent replicate everything to a local kanban board that it controls itself.'],
    ['What it allows', 'Changing the scope when needed, planning, linking files and leaving things for later. Or analyzing everything at once and splitting it between teams of agents, in parallel.'],
    ['The hardest part', 'Getting the development steps right: entering plan mode, returning to normal mode, showing the plans in the terminal. I rebuilt practically the whole first board before reaching the final version.'],
    ['Today', 'I use it every day.'],
  ],
};

export const ui = {
  pt: {
    htmlLang: 'pt-BR',
    nav: { home: 'Início', projects: 'Projetos', list: 'Projetos', thinking: 'Como eu penso', resume: 'Currículo' },
    titles: { home: 'Desenvolvedor de software', projects: 'Projetos', list: 'Todos os projetos', thinking: 'Como eu penso', resume: 'Currículo' },
    other: 'English', skip: 'Ir para o conteúdo', theme: 'Apagar ou acender a luz', contact: 'Vamos conversar?',
    tagline: 'Desenvolvedor com base em Java e Angular. Com IA, construo o que eu mesmo quero usar.',
    descriptions: {
      home: 'Leandro Souto de Paula, desenvolvedor de software desde 2018. Java, Spring Boot, Angular, TypeScript e PostgreSQL.',
      projects: 'Aplicativos para usar no navegador, ferramentas para agentes de IA e experimentos feitos por Leandro Souto de Paula.',
      list: 'Todos os projetos de Leandro Souto de Paula em uma lista simples, com links para usar e ver o código.',
      thinking: 'Como Leandro Souto de Paula pensa sobre programar com IA, criar as próprias ferramentas e aprender lógica antes de linguagem.',
      resume: 'Currículo de Leandro Souto de Paula: experiência de júnior a sênior, projetos de destaque, formação e tecnologias.',
    },
    lost: { title: 'Esta porta não leva a lugar nenhum.', back: 'Voltar ao corredor' },
    coverAlt: 'Um corredor escuro com três portas fechadas e luz passando pelas frestas.',
    featuredTitle: 'O que eu construí', allProjects: 'Ver todos os projetos', seeList: 'Ver todos em grade', seePlaces: 'Prefiro atravessar as portas', onlyCode: 'Código no GitHub',
    aboutTitle: 'Quem eu sou',
    about: [
      'Comecei a programar como júnior em 2018, com Java 7 e Swing. Passei por Spring Boot, cheguei a programador sênior em Java e hoje trabalho principalmente com Angular, TypeScript e PostgreSQL. O Java continua comigo na assinatura digital com certificados A1 e A3 e em projetos pessoais.',
      'Com IA, passei a fazer de tudo: além de desenvolver, projeto rotinas para agilizar fluxos de trabalho.',
      'Já fiz desde rotinas simples até implementações completas e conversões de sistemas. Também participei de reuniões com clientes, do usuário final a quem decidia na instituição, levantando requisitos e planejando a execução.',
      'Antes disso, em 2012, ainda pré-adolescente, eu já montava lógica no RPG Maker e me aventurava no editor de scripts. Um dos meus sonhos continua lá: fazer um jogo que alcance algum sucesso e que as pessoas comentem na internet.',
      'Gosto de limiares: o mistério do que há do outro lado e a sensação estranha de um lugar vazio. Por isso este site é feito de portas.',
    ],
    skillsTitle: 'O que eu uso', daily: 'No dia a dia', work: 'Também no trabalho', explored: 'Explorando com ajuda da IA', college: 'Na faculdade', story: 'Como ele nasceu',
    projectsIntro: 'Quando penso “eu queria isso”, eu faço.',
    playable: 'Para usar no navegador', tools: 'Ferramentas e experimentos', open: 'Abrir', source: 'Ver o código',
  },
  en: {
    htmlLang: 'en',
    nav: { home: 'Home', projects: 'Projects', list: 'Projects', thinking: 'How I think', resume: 'Résumé' },
    titles: { home: 'Software developer', projects: 'Projects', list: 'All projects', thinking: 'How I think', resume: 'Résumé' },
    other: 'Português', skip: 'Skip to content', theme: 'Switch the light on or off', contact: 'Shall we talk?',
    tagline: 'Developer with roots in Java and Angular. With AI, I build what I want to use myself.',
    descriptions: {
      home: 'Leandro Souto de Paula, software developer since 2018. Java, Spring Boot, Angular, TypeScript and PostgreSQL.',
      projects: 'Browser apps, tools for AI agents and experiments built by Leandro Souto de Paula.',
      list: 'Every project by Leandro Souto de Paula in one simple list, with links to use them and view the code.',
      thinking: 'How Leandro Souto de Paula thinks about coding with AI, building your own tools and learning logic before language.',
      resume: 'Résumé of Leandro Souto de Paula: experience from junior to senior, selected projects, education and technologies.',
    },
    lost: { title: 'This door leads nowhere.', back: 'Back to the hallway' },
    coverAlt: 'A dark hallway with three closed doors and light leaking through the gaps.',
    featuredTitle: 'What I have built', allProjects: 'See all projects', seeList: 'See all in a grid', seePlaces: 'I’d rather walk through the doors', onlyCode: 'Code on GitHub',
    aboutTitle: 'Who I am',
    about: [
      'I started as a junior developer in 2018 with Java 7 and Swing. I moved on to Spring Boot, became a senior Java developer, and today I work mainly with Angular, TypeScript and PostgreSQL. Java is still with me in digital signing with A1 and A3 certificates and in personal projects.',
      'With AI, I now do a bit of everything: besides developing, I design routines that speed up workflows.',
      'I have done everything from small routines to complete implementations and system conversions. I have also met with clients, from end users to the person in charge of the institution, gathering requirements and planning delivery.',
      'Before that, in 2012, barely a teenager, I was already building logic in RPG Maker and poking around its script editor. One of my dreams still lives there: making a game that finds some success and gets talked about online.',
      'I like thresholds: the mystery of what lies on the other side and the strange feeling of an empty place. That is why this site is made of doors.',
    ],
    skillsTitle: 'What I use', daily: 'Every day', work: 'Also at work', explored: 'Exploring with help from AI', college: 'In college', story: 'How it came to be',
    projectsIntro: 'When I think “I wish I had this”, I build it.',
    playable: 'Use them in your browser', tools: 'Tools and experiments', open: 'Open', source: 'View the code',
  },
};

export const thoughts = {
  pt: [
    { title: 'Programar com IA', body: [
      'No começo, eu era cético. Hoje procuro ideias do que fazer, porque a ferramenta economiza tempo. A ideia ainda precisa sair da minha cabeça, mas agora tenho um tempo que nunca tive.',
      'Muita gente abre o terminal e digita “veja isso, faça sem erros!”. Eu percebi que o caminho é outro: entender a ideia ou o projeto primeiro, conversar com o agente até ele levantar todas as dúvidas, planejar, revisar o plano, executar e melhorar.',
      'O agente é como um funcionário que trabalha dez vezes mais rápido. Ele também vai ter dúvidas e também vai cometer erros.' ] },
    { title: 'Quando criar a própria ferramenta', body: [
      'A partir do momento em que penso “eu queria isso” ou “eu preciso disso”. Se existe a necessidade, faça, por mais simples que seja.',
      'Foi assim que nasceu a minha salada mista de projetos. Ferramentas feitas por outras pessoas nem sempre são como a gente imagina, quer ou precisa.' ] },
    { title: 'Lógica primeiro, linguagem depois', body: [
      'Carro, car e kuruma não são três coisas: são três nomes para a mesma ideia. Programar é parecido. Variáveis, objetos, condições e laços existem em quase toda linguagem; o que muda é a forma de escrever.',
      'Quem entende o que um for, um while ou um if faz não começa do zero a cada tecnologia. A lógica é o foco. A nova linguagem é bônus.' ] },
  ],
  en: [
    { title: 'Coding with AI', body: [
      'At first I was skeptical. Today I go looking for ideas, because the tool saves time. The idea still has to come from my head, but now I have time I never had before.',
      'Many people open the terminal and type “look at this, do it with no mistakes!”. I learned the way is different: understand the idea or project first, talk with the agent until it has raised every question, plan, review the plan, build and improve.',
      'An agent is like a coworker who works ten times faster. It will also have questions, and it will also make mistakes.' ] },
    { title: 'When to build your own tool', body: [
      'The moment I think “I wish I had this” or “I need this”. If the need exists, build it, however simple it is.',
      'That is how my mixed bag of projects was born. Tools made by others are not always what we imagine, want or need.' ] },
    { title: 'Logic first, language second', body: [
      'Carro, car and kuruma are not three things: they are three names for one idea. Programming is similar. Variables, objects, conditions and loops exist in almost every language; what changes is how you write them.',
      'Once you understand what a for, a while or an if does, you don’t start from zero with each new technology. Logic is the focus. A new language is a bonus.' ] },
  ],
};

export const resume = {
  pt: {
    print: 'Salvar em PDF', experience: 'Experiência', role: 'Programador, de Júnior a Sênior', company: 'Empresa de software para o setor público', period: '2018 até hoje',
    scope: 'Nestes projetos, fiz praticamente tudo: levantamento de regras, reuniões, planejamento, desenvolvimento e testes.', personal: 'Projetos pessoais',
    highlights: 'Projetos de destaque',
    projects: [
      'Integração com o sistema da EFD-Reinf.',
      'Integração com o sistema do PNCP (Portal Nacional de Contratações Públicas).',
      'Assinador digital em Java para certificados A1 e A3.',
      'Sistema acadêmico para graduação e pós-graduação, integrado à certificação digital do e-MEC.',
    ],
    education: 'Formação',
    courses: [
      ['Tecnólogo em Banco de Dados', 'UniBTA', '2022'],
      ['MBA em Gestão de Projetos e Processos (pós-graduação)', 'Dândaro Educacional', '2020'],
      ['Análise e Desenvolvimento de Sistemas', 'FATEC Franca', '2018'],
    ],
    more: 'Idioma e outras experiências',
    extras: [
      'Inglês intermediário: TOEFL ITP, 560 pontos (2018).',
      'Facilitador em curso de extensão (2017): pacote Office e uso básico de computadores para alunos de todas as idades.',
    ],
  },
  en: {
    print: 'Save as PDF', experience: 'Experience', role: 'Developer, from Junior to Senior', company: 'Software company for the public sector', period: '2018 to present',
    scope: 'On these projects I did practically everything: gathering rules, meetings, planning, development and testing.', personal: 'Personal projects',
    highlights: 'Selected projects',
    projects: [
      'Integration with EFD-Reinf, a Brazilian tax reporting system.',
      'Integration with PNCP, Brazil’s National Public Procurement Portal.',
      'Java digital signer for A1 and A3 certificates.',
      'Academic system for undergraduate and graduate programs, integrated with e-MEC digital certification.',
    ],
    education: 'Education',
    courses: [
      ['Technology degree in Databases', 'UniBTA', '2022'],
      ['MBA in Project and Process Management (postgraduate)', 'Dândaro Educacional', '2020'],
      ['Systems Analysis and Development', 'FATEC Franca', '2018'],
    ],
    more: 'Language and other experience',
    extras: [
      'Intermediate English: TOEFL ITP, 560 points (2018).',
      'Facilitator in an extension course (2017): Office suite and basic computer use for students of all ages.',
    ],
  },
};
