import { notFound } from "next/navigation";
import { Avatar } from "@/components/avatar";
import { BookingPanel } from "@/components/booking-panel";
import { PROFISSIONAIS, getProfissional, SERVICOS, brl } from "@/lib/data";

export function generateStaticParams() {
  return PROFISSIONAIS.map((p) => ({ slug: p.slug }));
}

export default async function PerfilPage({ params }: PageProps<"/profissionais/[slug]">) {
  const { slug } = await params;
  const pro = getProfissional(slug);
  if (!pro) notFound();
  const ativo = pro.status === "ativo";

  return (
    <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-12 md:grid-cols-[1fr_460px]">
      <section className="flex flex-col gap-8">
        <div className="flex items-center gap-5">
          <Avatar pro={pro} size={96} />
          <div>
            <h1 className="text-4xl font-semibold">{pro.nome}</h1>
            {pro.nota && <p className="font-semibold text-orange-strong">★ {pro.nota.toString().replace(".", ",")} · {pro.distanciaKm.toString().replace(".", ",")} km de você</p>}
            <p className="text-muted">{pro.cidade} · Atende em {pro.bairros.join(", ")} · perfil de exemplo</p>
            {!ativo && <span className="mt-2 inline-block rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">Ainda não está na HomeHair</span>}
          </div>
        </div>
        <div><h2 className="text-2xl font-semibold">Sobre</h2><p className="mt-2 text-muted">{pro.bio}</p></div>
        {ativo && (
          <div>
            <h2 className="text-2xl font-semibold">Serviços</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {(Object.keys(pro.precos) as (keyof typeof SERVICOS)[]).map((id) => (
                <li key={id} className="flex items-center justify-between rounded-xl border border-line p-4">
                  <span><span className="block font-semibold">{SERVICOS[id].nome}</span><span className="text-sm text-muted">{SERVICOS[id].duracao}</span></span>
                  <span className="font-semibold">{brl(pro.precos[id]!)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
      <BookingPanel pro={pro} />
    </div>
  );
}
