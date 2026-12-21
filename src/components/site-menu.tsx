import Link from "next/link";
import { Logo } from "./logo";
import { ButtonLink } from "./button";

export function SiteMenu() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-24 max-w-[1200px] items-center justify-between px-6">
        <Logo size={56} />
        <nav className="flex items-center gap-6 text-[15px] font-medium">
          <Link href="/servicos" className="hidden hover:text-orange-strong sm:block">Serviços</Link>
          <Link href="/#como-funciona" className="hidden hover:text-orange-strong sm:block">Como funciona</Link>
          <Link href="/entrar" className="hover:text-orange-strong">Entrar</Link>
          <ButtonLink href="/para-cabeleireiras" variant="secondary" className="!h-11 !px-5">
            Sou cabeleireira
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
