export type ServicoId = "corte" | "escova" | "coloracao";

export const SERVICOS: Record<ServicoId, { nome: string; descricao: string; requisito: string; aPartirDe: number; duracao: string; imagem: string }> = {
  corte: {
    nome: "Corte em casa",
    descricao: "Corte feminino, com conversa sobre o resultado antes de começar.",
    requisito: "Você precisa de uma cadeira e um espelho.",
    aPartirDe: 80,
    duracao: "45 min",
    imagem: "/images/servico-corte.jpg",
  },
  escova: {
    nome: "Escova em casa",
    descricao: "Escova lisa ou modelada, com secador e escovas da profissional.",
    requisito: "Você precisa de uma tomada perto da cadeira.",
    aPartirDe: 60,
    duracao: "45 min",
    imagem: "/images/servico-escova.jpg",
  },
  coloracao: {
    nome: "Coloração em casa",
    descricao: "Tintura e retoque de raiz, com teste combinado antes.",
    requisito: "Você precisa de um ponto de água e uma toalha velha.",
    aPartirDe: 180,
    duracao: "2 h",
    imagem: "/images/servico-coloracao.jpg",
  },
};

export type Profissional = {
  slug: string;
  foto?: string;
  nome: string;
  /** "ativo": recebe agendamentos. "nao_reivindicado": só aparece com "Fazer contato" (spec 4.9). */
  status: "ativo" | "nao_reivindicado";
  nota?: number;
  cidade: string;
  distanciaKm: number;
  bairros: string[];
  bio: string;
  precos: Partial<Record<ServicoId, number>>;
  horarios: string[];
};

export const PROFISSIONAIS: Profissional[] = [
  {
    slug: "ana-paula",
    foto: "/images/avatar-ana-paula.jpg",
    nome: "Ana Paula",
    status: "ativo",
    nota: 4.9,
    cidade: "São Paulo, SP",
    distanciaKm: 1.2,
    bairros: ["Vila Mariana", "Saúde"],
    bio: "Cachos e cabelos crespos são minha especialidade.",
    precos: { corte: 80, escova: 60 },
    horarios: ["09:00", "11:00", "16:00"],
  },
  {
    slug: "juliana",
    foto: "/images/avatar-juliana.jpg",
    nome: "Juliana",
    status: "ativo",
    nota: 4.8,
    cidade: "São Paulo, SP",
    distanciaKm: 2.0,
    bairros: ["Vila Mariana", "Saúde", "Moema"],
    bio: "Corte e escova com calma, no seu ritmo. Levo cadeira de apoio, capa, secador e todo o material higienizado. Você só precisa de uma tomada e um espelho.",
    precos: { corte: 80, escova: 65, coloracao: 180 },
    horarios: ["10:30", "14:00", "16:00"],
  },
  {
    slug: "renata",
    foto: "/images/avatar-renata.jpg",
    nome: "Renata",
    status: "ativo",
    nota: 4.9,
    cidade: "São Paulo, SP",
    distanciaKm: 3.4,
    bairros: ["Moema", "Vila Mariana"],
    bio: "Atendo em casa há mais de 20 anos.",
    precos: { corte: 85, escova: 70 },
    horarios: ["15:00", "17:00"],
  },
  {
    slug: "marcela",
    nome: "Marcela (exemplo)",
    status: "nao_reivindicado",
    cidade: "São Paulo, SP",
    distanciaKm: 2.8,
    bairros: ["Moema"],
    bio: "Perfil de exemplo de uma profissional que ainda não está na HomeHair.",
    precos: {},
    horarios: [],
  },
];

export const DIAS = [
  { rotulo: "Qui", dia: 17 },
  { rotulo: "Sex", dia: 18 },
  { rotulo: "Sáb", dia: 19 },
  { rotulo: "Seg", dia: 21 },
  { rotulo: "Ter", dia: 22 },
];

export const brl = (v: number) => `R$ ${v.toLocaleString("pt-BR")}`;
export const getProfissional = (slug: string) => PROFISSIONAIS.find((p) => p.slug === slug);
