
const categorias = [
  {
    nome: "Eletrônicos",
    descricao: "Computadores, celulares e outros eletrônicos.",
    produtos: 12,
  },
  {
    nome: "Acessórios",
    descricao: "Periféricos e acessórios em geral.",
    produtos: 8,
  },
  {
    nome: "Informática",
    descricao: "Equipamentos e materiais de informática.",
    produtos: 5,
  },
];

export default function CategoriasPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Categorias
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize seus produtos por categorias.
          </p>
        </div>

        <button
          disabled
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white opacity-70"
        >
          + Nova categoria
        </button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold text-slate-800">
            Categorias cadastradas
          </h2>
          <p className="text-sm text-slate-500">
            Confira as categorias utilizadas no controle de estoque.
          </p>
        </div>

        <div className="divide-y">
          {categorias.map((categoria) => (
            <div
              key={categoria.nome}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-semibold text-slate-800">
                  {categoria.nome}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {categoria.descricao}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {categoria.produtos} produtos
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
