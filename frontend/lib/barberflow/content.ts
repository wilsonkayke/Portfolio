import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  CalendarX2,
  ClipboardList,
  Hammer,
  LayoutDashboard,
  ListOrdered,
  MessagesSquare,
  MonitorSmartphone,
  Scissors,
  Settings2,
  Store,
  UserRound,
  Users,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

export const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#modulos", label: "Módulos" },
  { href: "#contato", label: "Contato" },
] as const;

export type Problem = {
  icon: LucideIcon;
  problem: string;
  description: string;
  solution: string;
};

export const problems: Problem[] = [
  {
    icon: CalendarX2,
    problem: "Agendamentos desorganizados",
    description: "Horários anotados em papel, em conversas e na memória da equipe.",
    solution:
      "O cliente agenda pelo sistema escolhendo data, serviço, barbeiro e horário. Tudo fica registrado em um só lugar.",
  },
  {
    icon: CalendarCheck,
    problem: "Conflitos de horários",
    description: "Dois clientes marcados no mesmo horário com o mesmo barbeiro.",
    solution:
      "Somente horários disponíveis são oferecidos, e o sistema valida a reserva para impedir agendamentos duplicados.",
  },
  {
    icon: ListOrdered,
    problem: "Dificuldade no gerenciamento da fila",
    description: "Ninguém sabe ao certo quem é o próximo nem quanto falta.",
    solution:
      "A fila é organizada automaticamente. O cliente acompanha sua posição e quantas pessoas estão à frente.",
  },
  {
    icon: MessagesSquare,
    problem: "Excesso de mensagens manuais",
    description: "Tempo gasto confirmando horários e avisando clientes um a um.",
    solution:
      "O barbeiro chama o próximo cliente pelo painel e o cliente vê no sistema que foi chamado, sem troca de mensagens.",
  },
  {
    icon: ClipboardList,
    problem: "Falta de controle sobre os atendimentos",
    description: "Sem histórico, fica difícil saber o que foi feito e o que foi cancelado.",
    solution:
      "Cada atendimento é finalizado e registrado, com histórico de serviços, cancelamentos e indicadores no painel administrativo.",
  },
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    icon: CalendarCheck,
    title: "Agendamento online",
    description:
      "O cliente escolhe data, serviço, barbeiro e um horário disponível, com confirmação imediata.",
  },
  {
    icon: ListOrdered,
    title: "Gerenciamento de fila",
    description:
      "Fila digital com posição atualizada e quantidade de pessoas à frente de cada cliente.",
  },
  {
    icon: Scissors,
    title: "Painel do barbeiro",
    description:
      "Lista dos próximos clientes, filtro por data e chamada do próximo atendimento em um clique.",
  },
  {
    icon: Users,
    title: "Gerenciamento de clientes",
    description:
      "Contas individuais com acesso ao próprio agendamento e ao histórico de atendimentos.",
  },
  {
    icon: Settings2,
    title: "Gerenciamento de serviços",
    description:
      "Serviços disponíveis para escolha no agendamento e registro dos serviços realizados por data.",
  },
  {
    icon: LayoutDashboard,
    title: "Painel administrativo",
    description:
      "Visão do dia com fila, atendimentos, desistências e faturamento, além de relatórios por período.",
  },
];

export type FlowStep = {
  icon: LucideIcon;
  role: string;
  summary: string;
  steps: string[];
};

export const flowSteps: FlowStep[] = [
  {
    icon: UserRound,
    role: "Cliente",
    summary: "Agenda e acompanha a vez sem precisar ligar ou mandar mensagem.",
    steps: [
      "Cria sua conta e acessa o sistema.",
      "Escolhe serviço, barbeiro e um horário disponível.",
      "Acompanha sua posição na fila.",
      "Vê no sistema quando é chamado para o atendimento.",
    ],
  },
  {
    icon: Scissors,
    role: "Barbeiro",
    summary: "Foca no atendimento com a fila organizada à sua frente.",
    steps: [
      "Consulta os próximos clientes do dia.",
      "Filtra os agendamentos por data.",
      "Chama o próximo cliente pelo painel.",
    ],
  },
  {
    icon: LayoutDashboard,
    role: "Administrador",
    summary: "Acompanha a operação e o desempenho da barbearia.",
    steps: [
      "Acompanha a fila e os atendimentos do dia.",
      "Consulta a agenda por data.",
      "Analisa faturamento, finalizações e cancelamentos.",
    ],
  },
];

export type ScreenshotGroup = "Cliente" | "Barbeiro" | "Administrador";

export type Screenshot = {
  file: string;
  group: ScreenshotGroup;
  title: string;
  description: string;
  alt: string;
};

export const screenshotBasePath = "/assets/images/barberflow";

export const screenshots: Screenshot[] = [
  {
    file: "BarberFlowLogin.png",
    group: "Cliente",
    title: "Acesso à plataforma",
    description: "O cliente entra com e-mail e senha, com opção de recuperação de senha.",
    alt: "Tela de login do BarberFlow com campos de e-mail e senha",
  },
  {
    file: "BarberFlowAgenda.png",
    group: "Cliente",
    title: "Agendamento de serviços",
    description: "Escolha de data, serviço, barbeiro e um dos horários disponíveis.",
    alt: "Formulário de agendamento com seleção de serviço, barbeiro e horários disponíveis",
  },
  {
    file: "BarberFlowFila.png",
    group: "Cliente",
    title: "Acompanhamento da fila",
    description: "Detalhes da reserva, posição na fila e pessoas à frente.",
    alt: "Tela do cliente com detalhes do agendamento e posição na fila",
  },
  {
    file: "BarberFlowRelatorio.png",
    group: "Cliente",
    title: "Histórico do cliente",
    description: "Atendimentos, cancelamentos, total investido e serviços mais utilizados.",
    alt: "Relatório do cliente com total gasto e histórico de serviços utilizados",
  },
  {
    file: "BarberFlowBarbeiro.png",
    group: "Barbeiro",
    title: "Painel do barbeiro",
    description: "Próximos clientes, filtro por data e chamada do próximo atendimento.",
    alt: "Painel do barbeiro com lista de espera e botão para chamar o próximo cliente",
  },
  {
    file: "BarberFlowAdmin.png",
    group: "Administrador",
    title: "Visão geral da operação",
    description: "Fila, atendimentos do dia, desistências e faturamento em um só painel.",
    alt: "Dashboard administrativo com indicadores do dia e lista de agendamentos",
  },
  {
    file: "BarberFlowAdmin2.png",
    group: "Administrador",
    title: "Agenda por data",
    description: "Atalhos de hoje, amanhã e calendário para consultar os agendamentos.",
    alt: "Calendário do painel administrativo aberto e mensagem de ausência de agendamentos pendentes",
  },
  {
    file: "BarberFlowAdminRelatório.png",
    group: "Administrador",
    title: "Indicadores administrativos",
    description: "Faturamento diário, semanal, mensal e acumulado, com filtros por período.",
    alt: "Relatório administrativo com indicadores financeiros e campos de filtro por data",
  },
  {
    file: "BarberFlowAdminRelatório2.png",
    group: "Administrador",
    title: "Histórico de atendimentos",
    description: "Serviços registrados por data, com finalizações e cancelamentos.",
    alt: "Tabela de histórico com datas, serviços, finalizações e cancelamentos",
  },
];

export const differentials: Feature[] = [
  {
    icon: ShieldCheck,
    title: "Sistema web responsivo",
    description: "Interface que se adapta a qualquer tamanho de tela, sem instalar aplicativos.",
  },
  {
    icon: MonitorSmartphone,
    title: "Computador, tablet e celular",
    description: "Cliente, barbeiro e administrador acessam de onde estiverem, pelo navegador.",
  },
  {
    icon: Hammer,
    title: "Possibilidade de personalização",
    description: "Ajustes avaliados de acordo com a realidade e a rotina de cada barbearia.",
  },
  {
    icon: Store,
    title: "Implantação individual",
    description: "Cada barbearia recebe sua própria implantação do sistema.",
  },
  {
    icon: RefreshCw,
    title: "Evolução contínua",
    description: "O BarberFlow segue em desenvolvimento, com melhorias e novos recursos.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "Como o BarberFlow funciona?",
    answer:
      "O cliente agenda pelo sistema escolhendo serviço, barbeiro e horário, e acompanha sua posição na fila. O barbeiro chama o próximo cliente pelo seu painel, e o administrador acompanha a operação, a agenda e os indicadores pelo painel administrativo.",
  },
  {
    question: "Preciso instalar algum programa ou aplicativo?",
    answer:
      "Não. O BarberFlow é um sistema web, acessado pelo navegador do computador, tablet ou celular.",
  },
  {
    question: "Onde o sistema fica hospedado?",
    answer:
      "O sistema roda na nuvem e é acessado pela internet. Os detalhes de hospedagem são definidos durante a implantação de cada barbearia.",
  },
  {
    question: "É possível personalizar o sistema para a minha barbearia?",
    answer:
      "Sim, existe a possibilidade de personalização. As necessidades são avaliadas individualmente durante o contato comercial.",
  },
  {
    question: "Como funciona o suporte?",
    answer:
      "O formato de suporte é apresentado durante o contato comercial, de acordo com o módulo e a implantação escolhidos.",
  },
  {
    question: "Como faço para contratar?",
    answer:
      "Solicite uma demonstração ou um orçamento pela seção de contato. As condições de contratação são apresentadas individualmente para cada barbearia.",
  },
  {
    question: "Qual a diferença entre o Plus e o Premium?",
    answer:
      "O Plus reúne o essencial para organizar agendamentos, fila e atendimentos. O Premium é voltado para barbearias que precisam de mais controle e automação, incluindo recursos de relatórios e automação, alguns deles ainda em planejamento.",
  },
];
