-- Tabla Category
CREATE TABLE IF NOT EXISTS "category" (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL
);

-- Tabla Product
CREATE TABLE IF NOT EXISTS "product" (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    description TEXT NOT NULL,
    category_id INT NOT NULL,
    image TEXT,
    rate NUMERIC(3,2),
    count INT,
    CONSTRAINT fk_category
        FOREIGN KEY (category_id)
        REFERENCES category(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);