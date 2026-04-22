// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute";
import ProdutoListPage from "./pages/ProdutoListPage";
import ProdutoCreatePage from "./pages/ProdutoCreatePage";
import ProdutoEditPage from "./pages/ProdutoEditPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/produtos"
          element={
            <PrivateRoute>
              <ProdutoListPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/produtos/novo"
          element={
            <PrivateRoute>
              <ProdutoCreatePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/produtos/editar/:id"
          element={
            <PrivateRoute>
              <ProdutoEditPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}