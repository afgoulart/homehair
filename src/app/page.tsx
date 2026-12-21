import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { ProfessionalCard } from "@/components/professional-card";
import { PROFISSIONAIS } from "@/lib/data";

const passosCliente = [
  ["Digite seu CEP", "Veja quem atende no seu bairro."],
  ["Compare os perfis", "Serviços, preços, avaliações e horários livres."],
  ["Agende a visita", "Ela vai até a sua casa no horário escolhido."],
];
const passosPro = [
  ["Crie seu perfil", "Informe serviços, preços, bairros e horários."],
  ["Apareça nas buscas", "Clientes da sua região encontram você."],
  ["Atenda em domicílio", "Confirme os pedidos e organize sua agenda."],
];
const depoimentos = [
  ["Fiz a escova em casa antes de sair para o trabalho.", "Cliente de exemplo · Moema"],
  ["Não precisei arrumar ninguém para ficar com as crianças.", "Cliente de exemplo · Saúde"],
  ["Escolhi o horário e ela chegou com tudo o que precisava.", "Cliente de exemplo · Vila Mariana"],
];

function Passos({ titulo, itens }: { titulo: string; itens: string[][] }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-surface p-8">
      <h3 className="text-2xl font-semibold">{titulo}</h3>
      {itens.map(([t, d], i) => (
        <div key={t} className="flex gap-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-strong font-title font-semibold text-white">{i + 1}</span>
          <div><p className="font-semibold">{t}</p><p className="text-muted">{d}</p></div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="bg-peach">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
          <h1 className="max-w-2xl text-5xl leading-tight font-bold sm:text-6xl">Cabeleireira na sua casa, perto de você.</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">Escolha a profissional, o serviço e o horário. Ela leva o salão até a sua porta.</p>
          <form action="/buscar" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input name="cep" defaultValue="04101-000" aria-label="CEP" className="h-14 flex-1 rounded-full border border-line bg-white px-6 text-lg" />
            <button className="h-14 rounded-full bg-orange-strong px-8 font-semibold text-white hover:bg-orange-strong/90">Buscar profissionais</button>
          </form>
          <p className="mt-3 text-sm text-muted">Digite seu CEP ou use sua localização.</p>
          <p className="mt-6 text-sm">É cabeleireira? <a href="/para-cabeleireiras" className="font-semibold text-orange-strong">Divulgue seu trabalho na HomeHair →</a></p>
          <ul className="mt-10 flex flex-wrap gap-3 text-sm font-medium">
            {["Em domicílio · sem sair de casa", "Corte a partir de R$ 80 · preço antes de agendar", "Sexta, 10:30 · horário livre"].map((t) => (
              <li key={t} className="rounded-full bg-white px-4 py-2">{t}</li>
            ))}
          </ul>
          </div>
          <Image src="/images/hero-atendimento.jpg" alt="Cabeleireira secando o cabelo de uma cliente na sala de casa" width={900} height={600} priority className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="text-3xl font-semibold">Perto de Vila Mariana</h2>
        <p className="mt-1 text-muted">3 profissionais para escova na sexta, 18/12 · perfis de exemplo</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PROFISSIONAIS.filter((p) => p.status === "ativo").map((p) => <ProfessionalCard key={p.slug} pro={p} />)}
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-[1200px] px-6 pb-20">
        <h2 className="text-3xl font-semibold">Menos deslocamento. Mais tempo seu.</h2>
        <p className="mt-1 text-muted">Um caminho para quem agenda e outro para quem atende.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Passos titulo="Para quem quer agendar" itens={passosCliente} />
          <Passos titulo="Para cabeleireiras" itens={passosPro} />
        </div>
        <Image src="/images/chegada-profissional.jpg" alt="Profissional chegando com o kit na porta da cliente" width={1200} height={650} className="mt-8 aspect-[1408/768] w-full rounded-3xl object-cover" />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="/buscar">Buscar profissionais</ButtonLink>
          <span className="text-muted">Pague no atendimento.</span>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <h2 className="text-3xl font-semibold">Quem agenda conta como foi</h2>
          <p className="mt-1 text-muted">Depoimentos de exemplo, para substituir pelas avaliações reais das clientes.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {depoimentos.map(([t, a]) => (
              <figure key={a} className="rounded-2xl bg-white p-6"><blockquote className="text-lg">“{t}”</blockquote><figcaption className="mt-3 text-sm text-muted">{a}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
