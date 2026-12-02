
export function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b bg-white px-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Painel de controle
        </h2>
        <p className="text-sm text-slate-500">
          Gerencie seu estoque em um só lugar.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          C
        </div>
        <span className="text-sm font-medium text-slate-700">
          Minha conta
        </span>
      </div>
    </header>
  );
}
