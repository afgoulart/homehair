import Image from "next/image";
import Link from "next/link";

export function Logo({ size = 48 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="HomeHair, página inicial">
      <Image src="/logo.svg" alt="" width={size} height={size} priority />
      <span className="font-title text-2xl leading-none font-semibold tracking-tight">
        <span className="text-orange-strong">home</span>
        <span className="text-ink">hair</span>
      </span>
    </Link>
  );
}
