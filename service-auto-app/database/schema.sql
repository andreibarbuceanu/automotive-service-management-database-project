CREATE DATABASE IF NOT EXISTS service_auto;
USE service_auto;

CREATE TABLE CLIENT (
    id_client INT PRIMARY KEY AUTO_INCREMENT,
    nume VARCHAR(100) NOT NULL,
    telefon VARCHAR(15) NOT NULL UNIQUE,
    email VARCHAR(100),
    localitate VARCHAR(50) NOT NULL,
    parola VARCHAR(255)
) ENGINE=InnoDB;

CREATE TABLE MASINA (
    id_masina INT PRIMARY KEY AUTO_INCREMENT,
    id_client INT NOT NULL,
    nr_inmatriculare VARCHAR(15) NOT NULL UNIQUE,
    marca VARCHAR(50) NOT NULL,
    model VARCHAR(50) NOT NULL,
    an_fabricatie YEAR NOT NULL,
    FOREIGN KEY (id_client) REFERENCES CLIENT(id_client)
) ENGINE=InnoDB;

CREATE TABLE FACTURA (
    id_factura INT PRIMARY KEY AUTO_INCREMENT,
    id_client INT NOT NULL,
    id_masina INT NOT NULL,
    data_emitere DATE NOT NULL,
    valoare_totala DECIMAL(10,2) DEFAULT 0,
    metoda_plata VARCHAR(20) NOT NULL,
    FOREIGN KEY (id_client) REFERENCES CLIENT(id_client),
    FOREIGN KEY (id_masina) REFERENCES MASINA(id_masina)
) ENGINE=InnoDB;

CREATE TABLE PIESA (
    id_piesa INT PRIMARY KEY AUTO_INCREMENT,
    denumire VARCHAR(100) NOT NULL,
    producator VARCHAR(100) NOT NULL,
    pret DECIMAL(10,2) NOT NULL,
    stoc INT DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE LISTA_FACTURA (
    id_factura INT NOT NULL,
    id_piesa INT NOT NULL,
    cantitate INT NOT NULL,
    pret_unitar DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (id_factura, id_piesa),
    FOREIGN KEY (id_factura) REFERENCES FACTURA(id_factura),
    FOREIGN KEY (id_piesa) REFERENCES PIESA(id_piesa)
) ENGINE=InnoDB;
