"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProfessionalCard } from "./professional-card";
import { DIAS, PROFISSIONAIS, SERVICOS, type ServicoId } from "@/lib/data";

const periodos = ["Qualquer horário", "Manhã", "Tarde"] as const;
const distancias = [2, 5, 10];
const chip = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-medium ${on ? "border-orange-strong bg-peach text-orange-strong" : "border-line bg-white hover:bg-surface"}`;

export function SearchView() {
  const params = useSearchParams();
  const inicial = (params.get("servico") as ServicoId) in SERVICOS ? (params.get("servico") as ServicoId) : "escova";
  const [servico, setServico] = useState<ServicoId>(inicial);
  const [periodo, setPeriodo] = useState<(typeof periodos)[number]>("Qualquer horário");
  const [dist, setDist] = useState(10);
  const [dia, setDia] = useState(18);

  const emPeriodo = (h: string) => periodo === "Qualquer horário" || (periodo === "Manhã" ? +h.slice(0, 2) < 12 : +h.slice(0, 2) >= 12);
  const ativos = PROFISSIONAIS.filter(
    (p) => p.status === "ativo" && p.distanciaKm <= dist && p.precos[servico] && p.horarios.some(emPeriodo),
  ).sort((a, b) => a.distanciaKm - b.distanciaKm);
  const semAgenda = PROFISSIONAIS.filter((p) => p.status === "nao_reivindicado" && p.distanciaKm <= dist);
  const nomeServico = servico === "coloracao" ? "coloração" : servico;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-line px-5 py-3 font-medium">04101-000 · Vila Mariana</span>
        {DIAS.map((d) => (
          <button key={d.dia} onClick={() => setDia(d.dia)} className={chip(dia === d.dia)}>{d.rotulo}, {d.dia}</button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-[260px_1fr]">
        <aside className="flex flex-col gap-8">
          <fieldset><legend className="mb-3 font-semibold">Serviço</legend>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(SERVICOS) as ServicoId[]).map((s) => (
                <button key={s} onClick={() => setServico(s)} className={chip(servico === s)}>{s === "coloracao" ? "Coloração" : s[0].toUpperCase() + s.slice(1)}</button>
              ))}
            </div>
          </fieldset>
          <fieldset><legend className="mb-3 font-semibold">Período</legend>
            <div className="flex flex-wrap gap-2">
              {periodos.map((p) => <button key={p} onClick={() => setPeriodo(p)} className={chip(periodo === p)}>{p}</button>)}
            </div>
          </fieldset>
          <fieldset><legend className="mb-3 font-semibold">Distância</legend>
            <div className="flex flex-wrap gap-2">
              {distancias.map((d) => <button key={d} onClick={() => setDist(d)} className={chip(dist === d)}>Até {d} km</button>)}
            </div>
          </fieldset>
        </aside>

        <section>
          <h1 className="text-3xl font-semibold">
            {ativos.length} {ativos.length === 1 ? "profissional" : "profissionais"} para {nomeServico} na {DIAS.find((d) => d.dia === dia)?.rotulo.toLowerCase()}, {dia}/12
          </h1>
          <p className="mt-1 text-muted">Ordenadas pela distância · perfis de exemplo</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {ativos.map((p) => <ProfessionalCard key={p.slug} pro={p} servico={servico} />)}
            {semAgenda.map((p) => <ProfessionalCard key={p.slug} pro={p} servico={servico} />)}
          </div>
          {ativos.length === 0 && <p className="mt-8 text-muted">Nenhuma profissional com horário nesses filtros. Tente ampliar a distância ou o período.</p>}
        </section>
      </div>
    </div>
  );
}
