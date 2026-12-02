
const movimentacoes = [
  {
    produto: "Notebook Lenovo",
    tipo: "Entrada",
    quantidade: 10,
    data: "02/12/2026",
    observacao: "Reposição de estoque",
  },
  {
    produto: "Mouse sem fio",
    tipo: "Saída",
    quantidade: 2,
    data: "01/12/2026",
    observacao: "Venda de produtos",
  },
  {
    produto: "Teclado mecânico",
    tipo: "Entrada",
    quantidade: 5,
    data: "30/11/2026",
    observacao: "Nova compra",
  },
];

export default function MovimentacoesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Movimentações
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Acompanhe as entradas e saídas dos produtos do estoque.
          </p>
        </div>

        <button
          disabled
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white opacity-70"
        >
          + Nova movimentação
        </button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold text-slate-800">
            Histórico de movimentações
          </h2>
          <p className="text-sm text-slate-500">
            Consulte as últimas alterações realizadas no estoque.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="px-5 py-3 font-medium">Produto</th>
                <th className="px-5 py-3 font-medium">Tipo</th>
                <th className="px-5 py-3 font-medium">Quantidade</th>
                <th className="px-5 py-3 font-medium">Data</th>
                <th className="px-5 py-3 font-medium">Observação</th>
              </tr>
            </thead>

            <tbody>
              {movimentacoes.map((movimentacao, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {movimentacao.produto}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        movimentacao.tipo === "Entrada"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {movimentacao.tipo}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {movimentacao.quantidade}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {movimentacao.data}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {movimentacao.observacao}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
