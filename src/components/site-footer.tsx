import Link from "next/link";
import { Logo } from "./logo";

const col = "flex flex-col gap-2 text-sm text-muted";

export function SiteFooter() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo size={44} />
          <p className="text-sm text-muted">A beleza que valoriza seu tempo.</p>
        </div>
        <div className={col}>
          <h3 className="mb-1 text-base font-semibold text-ink">Ajuda</h3>
          <Link href="/#como-funciona">Como funciona</Link>
          <Link href="/servicos">Perguntas frequentes</Link>
          <Link href="/">Termos de uso</Link>
          <Link href="/">Privacidade</Link>
        </div>
        <div className={col}>
          <h3 className="mb-1 text-base font-semibold text-ink">Serviços</h3>
          <Link href="/buscar?servico=corte">Corte em casa</Link>
          <Link href="/buscar?servico=escova">Escova em casa</Link>
          <Link href="/buscar?servico=coloracao">Coloração em casa</Link>
        </div>
        <div className={col}>
          <h3 className="mb-1 text-base font-semibold text-ink">Bairros de exemplo</h3>
          <span>Vila Mariana</span>
          <span>Moema</span>
          <span>Saúde</span>
        </div>
        <div className={col}>
          <h3 className="mb-1 text-base font-semibold text-ink">Contato</h3>
          <span>WhatsApp (00) 00000-0000</span>
          <span>@seu.perfil</span>
          <Link href="/para-cabeleireiras" className="font-semibold text-orange-strong">
            Para cabeleireiras
          </Link>
        </div>
      </div>
    </footer>
  );
}
