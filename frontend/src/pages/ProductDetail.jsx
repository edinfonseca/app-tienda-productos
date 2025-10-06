import {
  Link,
  useParams,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../utils/api";
import { currency } from "../utils/currency";

function ProductDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api(`/api/products/${id}`).then(setData);
  }, [id]);

  if (!data) return <p>Cargando...</p>;

  return (
    <div>
      <h2>Detalle de producto</h2>
      <p>
        <b>ID:</b> {data.id}
      </p>
      <p>
        <b>Titulo:</b> {data.title}
      </p>
      <p>
        <b>Precio:</b> {currency(data.price)}
      </p>
      <p>
        <b>Descripción:</b> {data.description}
      </p>
      <p>
        <b>Categoría:</b> {data.category_title}
      </p>
      <p>
        <b>Imagen:</b>{" "}
        {data.image && (
          <img src={data.image} alt={data.title} style={{ maxWidth: 300 }} />
        )}
      </p>
      <p>
        <b>Rating:</b> Rate:{data.rate}/5 - Votos:{data.count}
      </p>
      <Link to="/products">Volver</Link>
    </div>
  );
}

export {ProductDetail}