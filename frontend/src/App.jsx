import {
  Link,
  Route,
  Routes
} from "react-router-dom";

import { Home } from "./pages/Home";
import { ProductsList } from "./pages/ProductList";
import { ProductDetail } from "./pages/ProductDetail";
import { ProductCreate } from "./pages/ProductCreate";
import { ProductEdit } from "./pages/ProductEdit";
import { CategoriesPage } from "./pages/CategoriesPage";


export default function App() {
  return (
    <div
      style={{ maxWidth: 960, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <header
        style={{
          display: "flex",
          gap: 12,
          alignItems: "baseline",
          marginBottom: 16,
        }}
      >
        <h1 style={{ margin: 0 }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            Home
          </Link>
        </h1>
        <nav style={{ display: "flex", gap: 8 }}>
          <Link to="/products">Productos</Link>
          <Link to="/categories">Categorías</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/products/create" element={<ProductCreate />} />
        <Route path="/products/:id/edit" element={<ProductEdit />} />
        <Route path="/categories" element={<CategoriesPage />} />
      </Routes>
    </div>
  );
}




