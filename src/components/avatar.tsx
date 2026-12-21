import Image from "next/image";
import type { Profissional } from "@/lib/data";

export function Avatar({ pro, size = 56 }: { pro: Profissional; size?: number }) {
  const px = { width: size, height: size };
  if (pro.foto) {
    return <Image src={pro.foto} alt={`Foto de ${pro.nome}`} {...px} className="shrink-0 rounded-full object-cover" style={px} />;
  }
  return (
    <div style={{ ...px, fontSize: size * 0.4 }} className="flex shrink-0 items-center justify-center rounded-full bg-peach font-title font-semibold text-orange-strong">
      {pro.nome[0]}
    </div>
  );
}
