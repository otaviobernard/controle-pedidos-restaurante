-- Banco do Controle de Pedidos de Restaurante (MySQL 8)
set names utf8mb4;
set time_zone = '-03:00'; -- horário de Brasília nas datas gravadas por este script

create database if not exists restaurante;
use restaurante;

-- 1. Usuários e perfis
-- usuarios guarda o login (a senha fica criptografada com bcrypt);
-- perfis guarda o nome e o papel de cada usuário
create table usuarios (
  id_usuario int auto_increment primary key,
  email varchar(255) not null unique,
  senha_hash varchar(255) not null
);

create table perfis (
  id_perfil int auto_increment primary key,
  user_id int not null unique,
  nome varchar(100) not null,
  perfil enum('admin', 'usuario') not null default 'usuario',
  created_at datetime not null default current_timestamp,
  foreign key (user_id) references usuarios (id_usuario) on delete cascade
);

-- 2. Entidades do restaurante
create table mesas (
  id_mesa int auto_increment primary key,
  numero int not null unique,
  capacidade int not null check (capacidade > 0),
  status enum('livre', 'ocupada') not null default 'livre'
);

create table produtos (
  id_produto int auto_increment primary key,
  nome varchar(100) not null,
  descricao varchar(255),
  preco decimal(10, 2) not null check (preco >= 0),
  ativo boolean not null default true
);

create table pedidos (
  id_pedido int auto_increment primary key,
  id_mesa int not null,
  user_id int not null,
  data_pedido datetime not null default current_timestamp,
  valor_total decimal(10, 2) not null default 0,
  status enum('aberto', 'preparando', 'entregue', 'cancelado') not null default 'aberto',
  foreign key (id_mesa) references mesas (id_mesa),
  foreign key (user_id) references usuarios (id_usuario) on delete cascade
);

create table itens_pedidos (
  id_item_pedido int auto_increment primary key,
  id_pedido int not null,
  id_produto int not null,
  quantidade int not null check (quantidade > 0),
  preco_unitario decimal(10, 2) not null,
  foreign key (id_pedido) references pedidos (id_pedido) on delete cascade,
  foreign key (id_produto) references produtos (id_produto)
);

-- 3. Dados iniciais
insert into mesas (numero, capacidade) values (1, 2), (2, 4), (3, 4), (4, 6);

insert into produtos (nome, descricao, preco) values
  ('X-Burguer', 'Pão, carne, queijo e salada', 25.90),
  ('Batata frita', 'Porção média', 18.00),
  ('Refrigerante lata', '350 ml', 6.50),
  ('Suco natural', 'Laranja ou limão, 500 ml', 9.00),
  ('Pudim', 'Fatia de pudim de leite', 12.00);

-- Administrador inicial: admin@restaurante.com / admin123
insert into usuarios (email, senha_hash) values
  ('admin@restaurante.com', '$2b$10$NzTBCqTSvXIKzKiIPREO1eCTb.7UIWyHh1NnUMIJAqnBMQX39BINu');

insert into perfis (user_id, nome, perfil) values
  (last_insert_id(), 'Administrador', 'admin');
