// components/ProdutoForm.jsx
import { useState, useEffect } from "react";

export default function ProdutoForm({ initialData, onSubmit }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState(0);

  useEffect(() => {
    if (initialData) {
      setNome(initialData.nome);
      setPreco(initialData.preco);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ nome, preco });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(Number(e.target.value))}
      />
      <button type="submit">Salvar</button>
    </form>
  );
}