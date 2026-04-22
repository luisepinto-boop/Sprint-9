// pages/ProdutoCreatePage.jsx
import { useNavigate } from "react-router-dom";
import ProdutoForm from "../components/ProdutoForm";
import { createProduto } from "../services/produtoService";

export default function ProdutoCreatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (produto) => {
    await createProduto(produto);
    navigate("/produtos");
  };

  return (
    <div>
      <h1>Novo Produto</h1>
      <ProdutoForm onSubmit={handleSubmit} />
    </div>
  );
}