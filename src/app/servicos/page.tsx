import Image from "next/image";
import { ButtonLink } from "@/components/button";
import { brl, SERVICOS, type ServicoId } from "@/lib/data";

export const metadata = { title: "Serviços em casa · HomeHair" };

export default function ServicosPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <h1 className="text-5xl font-bold">Serviços em casa</h1>
      <p className="mt-3 text-lg text-muted">Cada profissional define o próprio preço. Você vê o valor antes de agendar.</p>
      <div className="mt-10 flex flex-col gap-6">
        {(Object.entries(SERVICOS) as [ServicoId, (typeof SERVICOS)[ServicoId]][]).map(([id, s]) => (
          <article key={id} className="flex flex-col gap-6 overflow-hidden rounded-2xl border border-line md:flex-row md:items-center">
            <Image src={s.imagem} alt="" width={420} height={260} className="h-52 w-full object-cover md:h-60 md:w-[320px]" />
            <div className="flex-1 p-2 md:p-0">
              <h2 className="text-2xl font-semibold">{s.nome}</h2>
              <p className="mt-1">{s.descricao}</p>
              <p className="mt-1 text-muted">{s.requisito}</p>
            </div>
            <div className="flex items-center gap-6 p-6 md:pr-8">
              <div className="text-right"><p className="text-xl font-semibold">A partir de {brl(s.aPartirDe)}</p><p className="text-sm text-muted">{s.duracao}</p></div>
              <ButtonLink href={`/buscar?servico=${id}`}>Ver profissionais</ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
