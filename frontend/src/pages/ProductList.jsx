import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../utils/api";
import { currency } from "../utils/currency";

function ProductsList() {
  const [products, setProducts] = useState([]);
  const [cats, setCats] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const qParam = searchParams.get("title") || "";
  const catParam = searchParams.get("categoryId") || "";
  const navigate = useNavigate();

  const load = async () => {
    const query = new URLSearchParams();
    if (qParam) query.set("title", qParam);
    if (catParam) query.set("categoryId", catParam);
    const [p, c] = await Promise.all([
      api(`/api/products?${query.toString()}`),
      api("/api/categories"),
    ]);
    setProducts(p);
    setCats(c);
  };
  useEffect(() => {
    load();
  }, [qParam, catParam]);

  const remove = async (id) => {
    await api(`/api/products/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <h2>Productos</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          placeholder="Buscar por nombre..."
          defaultValue={qParam}
          onChange={(e) =>
            setSearchParams((prev) => {
              const p = new URLSearchParams(prev);
              const v = e.target.value;
              if (v) p.set("title", v);
              else p.delete("title");
              if (catParam) p.set("categoryId", catParam);
              return p;
            })
          }
          style={{ flex: 1 }}
        />
        <select
          value={catParam}
          onChange={(e) =>
            setSearchParams((prev) => {
              const p = new URLSearchParams(prev);
              const v = e.target.value;
              if (v) p.set("categoryId", v);
              else p.delete("categoryId");
              if (qParam) p.set("title", qParam);
              return p;
            })
          }
        >
          <option value="">Todas las categorías</option>
          {cats.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
        <button onClick={() => setSearchParams({})}>Limpiar</button>
        <button onClick={() => navigate(`/products/create`)}>
          Agregar Producto
        </button>
      </div>

      <table
        width="100%"
        border="1"
        cellPadding="6"
        style={{ borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>
                <Link to={`/products/${p.id}`}>{p.title}</Link>
              </td>
              <td>{currency(p.price)}</td>
              <td>{p.category_title}</td>
              <td style={{ whiteSpace: "nowrap" }}>
                <>
                  <button onClick={() => navigate(`/products/${p.id}/edit`)}>
                    Editar
                  </button>
                  <button
                    onClick={() => remove(p.id)}
                    style={{ marginLeft: 8 }}
                  >
                    Eliminar
                  </button>
                </>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export {ProductsList}