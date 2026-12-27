create database if not exists camaras_alerta;
use camaras_alerta;

create table camaras(
id int auto_increment primary key,
nome varchar(50) not null,
temperatura decimal(5,2) not null,
set_temp_elevada decimal(5,2) not null,
criado_em timestamp default current_timestamp,
mensagem varchar(150),
alarme enum('ativo', 'desativado')not null default 'ativo'
);