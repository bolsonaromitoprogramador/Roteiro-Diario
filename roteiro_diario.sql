-- apagando banco de dados
drop database dbRoterioDiario;

-- criando o banco de dados
create database dbRoterioDiario;

-- acessando o banco de dados criado
use dbRoterioDiario;

-- criando as tabelas do banco de dados
create table tbRegistrosDiarios(
codReg int not null auto_increment,
atividade varchar(100) not null,
status_atv varchar(50),
primary key(codReg));
--- criando as tabelas dos instrutores
create table tbinstrutores(
    nomeinst varchar(100) not null,
    especialidade varchar(100) not null,
    telefone varchar(15) not null,
    primary key(nomeinst));
 --- criando a tabela dos equipamentos
create table tbequipamentos(
    codEqp int not null auto_increment,
    nomeEqp varchar(100) not null,
    status_eqp varchar(50),
    primary key(codEqp));
-- visualizando as tabelas criadas
show tables;

-- visualizando as estruturas das tabelas criadas
desc tbRegistrosDiarios;

-- inserindo registros nas tabelas

insert into tbRegistrosDiarios(atividade,status_atv)
values('Canoagem','alugado');
insert into tbRegistrosDiarios(atividade,status_atv)
values('Paraquedismo','disponivel');
insert into tbRegistrosDiarios(atividade,status_atv)
values('Arco e flecha','reservado');
insert into tbRegistrosDiarios(atividade,status_atv)
values('Hipismo','disponivel');
insert into tbRegistrosDiarios(atividade,status_atv)
values('Escalagem','alugado');

-- visualizando os registros/dados nas tabelas
select * from tbRegistrosDiarios;

-- busca por nome
select * from tbRegistrosDiarios where atividade like '%i%';

-- busca por código
select * from tbRegistrosDiarios where codReg = 3;