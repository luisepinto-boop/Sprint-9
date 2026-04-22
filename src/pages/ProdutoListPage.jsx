// components/ProdutoList.jsx
import { useEffect, useState } from "react";
import { getProdutos, deleteProduto } from "../services/produtoService";
import { useNavigate } from "react-router-dom";

export default function ProdutoList() {
  const [produtos, setProdutos] = useState([]);
  const navigate = useNavigate();

  const carregarProdutos = async () => {
    const data = await getProdutos();
    setProdutos(data);
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Deseja excluir?")) return;
    await deleteProduto(id);
    carregarProdutos();
  };

  return (
    <div>
      <button onClick={() => navigate("/produtos/novo")}>
        Novo Produto
      </button>

      <ul>
        {produtos.map((p) => (
          <li key={p.id}>
            {p.nome} - R$ {p.preco}
            <button onClick={() => navigate(`/produtos/editar/${p.id}`)}>
              Editar
            </button>
            <button onClick={() => handleDelete(p.id)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}