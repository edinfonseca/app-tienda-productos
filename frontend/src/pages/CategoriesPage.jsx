import { useEffect, useState } from "react";
import { api } from "../utils/api";


function CategoriesPage() {
  const [list, setList] = useState([]);
  const [title, setTitle] = useState("");
  const [editing, setEditing] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const load = async () => setList(await api("/api/categories"));
  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await api("/api/categories", {
      method: "POST",
      body: JSON.stringify({ title }),
    });
    setTitle("");
    load();
  };

  const startEdit = (c) => {
    setEditing(c.id);
    setEditingTitle(c.title);
  };
  const saveEdit = async (id) => {
    await api(`/api/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify({ title: editingTitle }),
    });
    setEditing(null);
    setEditingTitle("");
    load();
  };
  const remove = async (id) => {
    await api(`/api/categories/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <h2>Categorías</h2>
      <form
        onSubmit={create}
        style={{ display: "flex", gap: 8, marginBottom: 12 }}
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nueva categoría..."
        />
        <button>Crear</button>
      </form>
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
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {list.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>
                {editing === c.id ? (
                  <input
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                  />
                ) : (
                  c.title
                )}
              </td>
              <td>
                {editing === c.id ? (
                  <>
                    <button onClick={() => saveEdit(c.id)}>Guardar</button>
                    <button
                      onClick={() => {
                        setEditing(null);
                        setEditingTitle("");
                      }}
                    >
                      Cancelar
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(c)}>Editar</button>
                    <button onClick={() => remove(c.id)}>Eliminar</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export {CategoriesPage};