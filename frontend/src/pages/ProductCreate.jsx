import {
  useNavigate
} from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../utils/api";

function ProductCreate() {
  const [cats, setCats] = useState([]);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    image: "",
    rate: "",
    count: "",
  });

  const load = async () => setCats(await api("/api/categories"));
  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      price: Number(form.price),
      description: form.description,
      categoryId: form.categoryId ? Number(form.categoryId) : null,
      image: form.image ? form.image : null,
      rate: Number(form.rate),
      count: Number(form.count),
    };
    await api("/api/products", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    setForm({
      title: "",
      price: "",
      description: "",
      categoryId: "",
      image: "",
      rate: "",
      count: "",
    });
    navigate("/products");
  };
  return (
    <div>
      <h2>Agregar Producto</h2>
      <form
        onSubmit={create}
        style={{
          display: "grid",
          gap: 12,
          maxWidth: 640,
        }}
      >
        <label>
          Titulo:
          <input
            id="title"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
        </label>
        <label htmlFor="price">
          Precio:
          <input
            id="price"
            required
            type="number"
            value={form.price}
            min="0"
            step="0.01"
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
          />
        </label>
        <label htmlFor="description">
          Descripción:
          <textarea
            rows="4"
            cols="50"
            id="description"
            required
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
          />
        </label>
        <label htmlFor="category">
          Categoría:
          <select
            id="category"
            value={form.categoryId}
            onChange={(e) =>
              setForm((f) => ({ ...f, categoryId: e.target.value }))
            }
          >
            {cats.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <label htmlFor="image">
          Imagen(URL):
          <input
            id="image"
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
          />
        </label>
        <label htmlFor="rate">
          Rate:
          <input
            type="number"
            required
            id="rate"
            min="0"
            step="0.01"
            max="5.00"
            value={form.rate}
            onChange={(e) => setForm((f) => ({ ...f, rate: e.target.value }))}
          />
        </label>
        <label htmlFor="count">
          Votos:
          <input
            type="number"
            required
            id="count"
            value={form.count}
            onChange={(e) => setForm((f) => ({ ...f, count: e.target.value }))}
          />
        </label>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit">Crear</button>
          <button type="button" onClick={() => navigate(-1)}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export { ProductCreate };
