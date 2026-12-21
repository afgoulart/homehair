import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { SiteMenu } from "@/components/site-menu";
import { SiteFooter } from "@/components/site-footer";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HomeHair · Cabeleireira em domicílio",
  description:
    "A beleza que valoriza seu tempo. Escolha a profissional, o serviço e o horário. Ela leva o salão até a sua porta.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteMenu />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
