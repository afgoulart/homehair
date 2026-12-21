import { Suspense } from "react";
import { SearchView } from "@/components/search-view";

export const metadata = { title: "Buscar profissionais · HomeHair" };

export default function BuscarPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1200px] px-6 py-10 text-muted">Carregando…</div>}>
      <SearchView />
    </Suspense>
  );
}
