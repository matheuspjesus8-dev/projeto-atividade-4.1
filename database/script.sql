CREATE DATABASE empresa_db;
USE empresa_db;

CREATE TABLE clientes(
id int auto_increment primary key,
nome varchar(100) not null,
email varchar(100) not null
);

INSERT INTO clientes(nome, email)
VALUES ('Orivaldo Silva', 'orivaldosilvaneto@gmail.com');

SELECT*FROM clientes;