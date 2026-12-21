"use client";

import { useState } from "react";
import { brl, DIAS, SERVICOS, type Profissional, type ServicoId } from "@/lib/data";

export function BookingPanel({ pro }: { pro: Profissional }) {
  const ativo = pro.status === "ativo";
  const [dia, setDia] = useState(18);
  const [hora, setHora] = useState<string | null>(ativo ? pro.horarios[0] : null);
  const [sel, setSel] = useState<ServicoId[]>(ativo ? ["corte"] : []);
  const [endereco, setEndereco] = useState("");
  const [enviado, setEnviado] = useState(false);

  const ids = Object.keys(pro.precos) as ServicoId[];
  const NOMES = { Qui: "Quinta", Sex: "Sexta", "Sáb": "Sábado", Seg: "Segunda", Ter: "Terça" } as const;
  const rotuloDia = NOMES[DIAS.find((d) => d.dia === dia)!.rotulo as keyof typeof NOMES];
  const total = sel.reduce((s, id) => s + (pro.precos[id] ?? 0), 0);
  const toggle = (id: ServicoId) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  if (enviado) {
    return (
      <div className="rounded-2xl border border-line p-6">
        <h2 className="text-2xl font-semibold text-success">{ativo ? "Pedido enviado!" : "Recebemos seu interesse!"}</h2>
        <p className="mt-2 text-muted">
          {ativo
            ? `${pro.nome} vai responder pelo seu WhatsApp. O agendamento só é fechado quando ela aceitar.`
            : "Vamos avisar a profissional. Você será chamada quando ela entrar na HomeHair."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}
      className="flex flex-col gap-5 rounded-2xl border border-line p-6"
    >
      <h2 className="text-2xl font-semibold">{ativo ? `Agendar com ${pro.nome}` : "Fazer contato"}</h2>
      {!ativo && <p className="text-sm text-muted">Esta profissional ainda não está na HomeHair. Deixe seu WhatsApp e avisamos quando ela entrar.</p>}

      {ativo && (
        <>
          <div className="flex flex-wrap gap-2">
            {DIAS.map((d) => (
              <button type="button" key={d.dia} onClick={() => setDia(d.dia)} className={`h-16 w-16 rounded-xl border text-sm ${dia === d.dia ? "border-orange-strong bg-peach font-semibold" : "border-line"}`}>
                <span className="block">{d.rotulo}</span><span className="block text-lg">{d.dia}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {pro.horarios.map((h) => (
              <button type="button" key={h} onClick={() => setHora(h)} className={`h-12 w-24 rounded-xl border font-medium ${hora === h ? "border-orange-strong bg-peach text-orange-strong" : "border-line"}`}>{h}</button>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            {ids.map((id) => (
              <label key={id} className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 ${sel.includes(id) ? "border-orange-strong bg-peach" : "border-line"}`}>
                <span className="flex items-center gap-3">
                  <input type="checkbox" checked={sel.includes(id)} onChange={() => toggle(id)} className="accent-orange-strong" />
                  <span><span className="block font-semibold">{SERVICOS[id].nome.replace(" em casa", "")}</span><span className="text-sm text-muted">{SERVICOS[id].duracao}</span></span>
                </span>
                <span className="font-semibold">{brl(pro.precos[id]!)}</span>
              </label>
            ))}
          </div>
        </>
      )}

      <label className="flex flex-col gap-2 text-sm font-medium">
        {ativo ? "Onde vai ser o atendimento?" : "Seu WhatsApp"}
        <input required value={endereco} onChange={(e) => setEndereco(e.target.value)} placeholder={ativo ? "Rua das Acácias, 120, apto 32" : "(00) 00000-0000"} className="h-13 rounded-xl border border-line px-4 text-base font-normal" />
      </label>

      {ativo && (
        <div className="rounded-xl bg-surface p-4 text-sm">
          <p className="font-semibold">{rotuloDia}, {dia} de dezembro{hora ? `, às ${hora}` : ""}</p>
          <p className="text-muted">Total {brl(total)} · pague no atendimento</p>
        </div>
      )}
      <button disabled={ativo && (!sel.length || !hora)} className="h-13 rounded-full bg-orange-strong font-semibold text-white hover:bg-orange-strong/90 disabled:opacity-50">
        {ativo ? "Enviar pedido" : "Quero ser avisada"}
      </button>
    </form>
  );
}
