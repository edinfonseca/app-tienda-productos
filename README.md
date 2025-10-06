# Proyecto Fullstack con Docker
Aplicación de Tienda Online con **React (frontend)**, **NestJS (backend)** y **PostgreSQL (db)**, orquestados con **Docker Compose**.

## Requisitos
- Tener instalado [Docker](https://www.docker.com/get-started)

## Cómo ejecutar el proyecto

1. Clonar o descomprimir el proyecto
   ```bash
   cd app-tienda-productos
   ```

2. Construir y levantar los servicios
   ```bash
   docker compose up --build
   ```

3. Acceder a:
   - **Frontend:** [http://localhost:8080](http://localhost:8080)
   - **Backend (API):** [http://localhost:3000/api/products](http://localhost:3000/api/products)
   - **Postgres:** en el puerto `5432`

## 🛠️ Servicios
- **frontend:** React compilado y servido por **nginx** (proxy de `/api` hacia backend)
- **backend:** NestJS con **pg**, expone endpoints REST `/api/products` y `/api/categories` 
- **db:** PostgreSQL
