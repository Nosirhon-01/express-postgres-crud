-- USERS table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    age INT,
    phone VARCHAR(20),
    email VARCHAR(100) UNIQUE,
    password TEXT
);

-- POSTS table
CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200),
    description TEXT,
    userId INT REFERENCES users(id) ON DELETE CASCADE
);


