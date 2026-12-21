import Image from "next/image";
import { ButtonLink } from "@/components/button";

export const metadata = { title: "Para cabeleireiras · HomeHair" };

const pilares = [
  ["Novos clientes", "Clientes do seu bairro encontram seu perfil e pedem horário."],
  ["Atendimentos", "Agenda, endereços e rota do dia, com aviso para a cliente."],
  ["Controle financeiro", "Quanto entrou, de quem e como foi pago, semana a semana."],
];

export default function ParaCabeleireiras() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <h1 className="max-w-3xl text-5xl leading-tight font-bold sm:text-6xl">Mais clientes. Agenda em dia. Ganhos sob controle.</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">A plataforma para cabeleireiras que atendem em domicílio captarem novos clientes, gerenciarem os atendimentos e acompanharem o financeiro.</p>
      <div className="mt-8"><ButtonLink href="#">Criar meu perfil</ButtonLink></div>
      <Image src="/images/equipe.jpg" alt="Três cabeleireiras sorrindo com tesoura, escova e secador" width={1400} height={700} className="mt-12 h-80 w-full rounded-3xl object-cover object-top md:h-[460px]" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {pilares.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-surface p-8"><h2 className="text-2xl font-semibold">{t}</h2><p className="mt-2 text-muted">{d}</p></div>
        ))}
      </div>
      <p className="mt-10 text-lg font-medium">Você segue sendo a sua marca. A gente cuida do resto.</p>
    </div>
  );
}
