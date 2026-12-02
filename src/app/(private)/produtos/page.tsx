
const produtos = [
  {
    nome: "Notebook Lenovo",
    categoria: "Eletrônicos",
    codigo: "PROD-001",
    estoque: 12,
    preco: "R$ 3.200,00",
    status: "Disponível",
  },
  {
    nome: "Mouse sem fio",
    categoria: "Acessórios",
    codigo: "PROD-002",
    estoque: 3,
    preco: "R$ 85,00",
    status: "Estoque baixo",
  },
  {
    nome: "Teclado mecânico",
    categoria: "Acessórios",
    codigo: "PROD-003",
    estoque: 0,
    preco: "R$ 250,00",
    status: "Sem estoque",
  },
];

export default function ProdutosPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Produtos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gerencie os produtos cadastrados no seu estoque.
          </p>
        </div>

        <button
          disabled
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white opacity-70"
        >
          + Novo produto
        </button>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-800">
            Lista de produtos
          </h2>
          <p className="text-sm text-slate-500">
            Visualize os produtos e acompanhe suas quantidades.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="px-4 py-3 font-medium">Produto</th>
                <th className="px-4 py-3 font-medium">Código</th>
                <th className="px-4 py-3 font-medium">Categoria</th>
                <th className="px-4 py-3 font-medium">Estoque</th>
                <th className="px-4 py-3 font-medium">Preço</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.codigo} className="border-b last:border-0">
                  <td className="px-4 py-4 font-medium text-slate-800">
                    {produto.nome}
                  </td>
                  <td className="px-4 py-4 text-slate-500">
                    {produto.codigo}
                  </td>
                  <td className="px-4 py-4 text-slate-600">
                    {produto.categoria}
                  </td>
                  <td className="px-4 py-4 text-slate-600">
                    {produto.estoque}
                  </td>
                  <td className="px-4 py-4 text-slate-600">
                    {produto.preco}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        produto.estoque === 0
                          ? "bg-red-100 text-red-700"
                          : produto.estoque <= 5
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {produto.status}
                    </span>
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
