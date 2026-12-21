import Link from "next/link";
import { Avatar } from "./avatar";
import { brl, type Profissional, type ServicoId } from "@/lib/data";

export function ProfessionalCard({ pro, servico = "escova" }: { pro: Profissional; servico?: ServicoId }) {
  const ativo = pro.status === "ativo";
  const preco = pro.precos[servico];
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6">
      <div className="flex items-start gap-4">
        <Avatar pro={pro} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-xl font-semibold">{pro.nome}</h3>
            {pro.nota && <span className="text-sm font-semibold text-orange-strong">★ {pro.nota.toString().replace(".", ",")}</span>}
          </div>
          <p className="text-sm text-muted">
            {pro.cidade} · {pro.distanciaKm.toString().replace(".", ",")} km de você
          </p>
        </div>
      </div>
      <p className="text-[15px] text-muted">{pro.bio}</p>

      {ativo ? (
        <>
          <div className="flex flex-wrap gap-2">
            {pro.horarios.map((h) => (
              <span key={h} className="rounded-full border border-line px-3 py-1.5 text-sm font-medium">{h}</span>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between">
            <span className="font-semibold">{preco ? `${servico === "corte" ? "Corte" : servico === "escova" ? "Escova" : "Coloração"} ${brl(preco)}` : "Consulte"}</span>
            <Link href={`/profissionais/${pro.slug}`} className="rounded-full bg-orange-strong px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-strong/90">
              Ver perfil
            </Link>
          </div>
        </>
      ) : (
        <div className="mt-auto flex flex-col gap-3">
          <span className="w-fit rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">Ainda não está na HomeHair</span>
          <Link href={`/profissionais/${pro.slug}`} className="inline-flex h-11 items-center justify-center rounded-full border border-orange-strong font-semibold text-orange-strong hover:bg-peach">
            Fazer contato
          </Link>
        </div>
      )}
    </article>
  );
}
