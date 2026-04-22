// pages/ProdutoEditPage.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProdutoForm from "../components/ProdutoForm";
import {
  getProdutoById,
  updateProduto,
} from "../services/produtoService";

export default function ProdutoEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);

  useEffect(() => {
    if (id) carregarProduto(id);
  }, [id]);

  const carregarProduto = async (id) => {
    const data = await getProdutoById(id);
    setProduto(data);
  };

  const handleSubmit = async (data) => {
    await updateProduto(id, data);
    navigate("/produtos");
  };

  if (!produto) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Editar Produto</h1>
      <ProdutoForm initialData={produto} onSubmit={handleSubmit} />
    </div>
  );
}