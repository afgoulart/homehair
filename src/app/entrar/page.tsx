export const metadata = { title: "Entrar · HomeHair" };

export default function EntrarPage() {
  return (
    <div className="mx-auto max-w-md px-6 py-20">
      <h1 className="text-4xl font-semibold">Entrar</h1>
      <p className="mt-2 text-muted">Entre para ver suas visitas e remarcar quando precisar.</p>
      <form className="mt-8 flex flex-col gap-4">
        <label className="flex flex-col gap-2 text-sm font-medium">Seu WhatsApp
          <input placeholder="(00) 00000-0000" className="h-13 rounded-xl border border-line px-4 text-base font-normal" />
        </label>
        <button type="button" className="h-13 rounded-full bg-orange-strong font-semibold text-white">Receber código</button>
        <p className="text-sm text-muted">Enviamos um código de 6 dígitos. Não precisa de senha.</p>
      </form>
    </div>
  );
}
