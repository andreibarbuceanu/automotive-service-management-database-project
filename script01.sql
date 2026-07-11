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

INSERT INTO CLIENT VALUES
(1, 'Demo Client 01', '0710000001', 'demo01@service-auto.local', 'Bucuresti', NULL),
(2, 'Demo Client 02', '0710000002', 'demo02@service-auto.local', 'Bucuresti', NULL),
(3, 'Demo Client 03', '0710000003', NULL, 'Valeni', NULL),
(4, 'Demo Client 04', '0710000004', 'demo04@service-auto.local', 'Valcea', NULL),
(5, 'Demo Client 05', '0710000005', 'demo05@service-auto.local', 'Ticleni', NULL),
(6, 'Demo Client 06', '0710000006', NULL, 'Bucuresti', NULL),
(7, 'Demo Client 07', '0710000007', 'demo07@service-auto.local', 'Caracal', NULL),
(8, 'Demo Client 08', '0710000008', 'demo08@service-auto.local', 'Sibiu', NULL),
(9, 'Demo Client 09', '0710000009', 'demo09@service-auto.local', 'Craiova', NULL),
(10, 'Demo Client 10', '0710000010', 'demo10@service-auto.local', 'Buzau', NULL);

INSERT INTO MASINA VALUES
(1, 1, 'B101AAA', 'Volkswagen', 'Passat', 2016),
(2, 2, 'PH22BBB', 'Dacia', 'Logan', 2019),
(3, 3, 'AG03CCC', 'BMW', '320d', 2015),
(4, 4, 'VL14DDD', 'Ford', 'Focus', 2018),
(5, 5, 'GJ55EEE', 'Audi', 'A4', 2017),
(6, 6, 'B66FFF', 'Skoda', 'Octavia', 2020),
(7, 7, 'OT77GGG', 'Renault', 'Megane', 2014),
(8, 8, 'SB88HHH', 'Mercedes', 'C220', 2021),
(9, 9, 'DJ99III', 'Opel', 'Astra', 2013),
(10, 10, 'BZ10JJJ', 'Toyota', 'Corolla', 2022);

INSERT INTO FACTURA VALUES
(1, 1, 1, '2026-03-01', 520.00, 'card'),
(2, 2, 2, '2026-03-03', 395.00, 'cash'),
(3, 3, 3, '2026-03-05', 860.00, 'transfer'),
(4, 4, 4, '2026-03-07', 435.00, 'card'),
(5, 5, 5, '2026-03-09', 625.00, 'cash'),
(6, 6, 6, '2026-03-11', 265.00, 'card'),
(7, 7, 7, '2026-03-13', 610.00, 'transfer'),
(8, 8, 8, '2026-03-15', 980.00, 'card'),
(9, 9, 9, '2026-03-17', 305.00, 'cash'),
(10, 10, 10, '2026-03-19', 720.00, 'transfer');

INSERT INTO PIESA VALUES
(1, 'Filtru ulei', 'Bosch', 45.00, 30),
(2, 'Placute frana fata', 'ATE', 180.00, 20),
(3, 'Baterie auto 74Ah', 'Varta', 420.00, 12),
(4, 'Filtru aer', 'Mann', 55.00, 25),
(5, 'Bujii set', 'NGK', 120.00, 18),
(6, 'Amortizor spate', 'Monroe', 230.00, 10),
(7, 'Kit distributie', 'Contitech', 540.00, 8),
(8, 'Pompa apa', 'SKF', 210.00, 14),
(9, 'Discuri frana fata', 'Brembo', 320.00, 0),
(10, 'Ulei motor 5W30 4L', 'Castrol', 160.00, 40);

INSERT INTO LISTA_FACTURA VALUES
(1, 1, 2, 45.00),
(1, 10, 2, 160.00),
(1, 4, 2, 55.00),

(2, 2, 1, 180.00),
(2, 4, 1, 55.00),
(2, 10, 1, 160.00),

(3, 7, 1, 540.00),
(3, 8, 1, 210.00),
(3, 4, 2, 55.00),

(4, 6, 1, 230.00),
(4, 1, 1, 45.00),
(4, 10, 1, 160.00),

(5, 3, 1, 420.00),
(5, 1, 1, 45.00),
(5, 10, 1, 160.00),

(6, 5, 1, 120.00),
(6, 4, 1, 55.00),
(6, 1, 2, 45.00),

(7, 2, 1, 180.00),
(7, 9, 1, 320.00),
(7, 4, 2, 55.00),

(8, 7, 1, 540.00),
(8, 9, 1, 320.00),
(8, 4, 2, 60.00),

(9, 1, 2, 45.00),
(9, 4, 1, 55.00),
(9, 10, 1, 160.00),

(10, 3, 1, 420.00),
(10, 2, 1, 180.00),
(10, 4, 2, 60.00);

SELECT * FROM CLIENT;
SELECT * FROM MASINA;
SELECT * FROM FACTURA;
SELECT * FROM PIESA;
SELECT * FROM LISTA_FACTURA;

SELECT c.nume, f.id_factura, f.data_emitere, f.valoare_totala
FROM CLIENT c, FACTURA f
WHERE c.id_client = f.id_client
AND c.nume = 'Demo Client 01';

SELECT c.nume, p.denumire, lf.cantitate, lf.pret_unitar, f.id_factura
FROM CLIENT c, FACTURA f, LISTA_FACTURA lf, PIESA p
WHERE c.id_client = f.id_client
AND f.id_factura = lf.id_factura
AND lf.id_piesa = p.id_piesa
AND c.nume = 'Demo Client 01';

SELECT f.id_factura, p.denumire, lf.cantitate, lf.pret_unitar
FROM FACTURA f, LISTA_FACTURA lf, PIESA p
WHERE f.id_factura = lf.id_factura
AND lf.id_piesa = p.id_piesa
AND f.id_factura = 3;

SELECT m.marca, m.model, c.nume
FROM MASINA m, CLIENT c
WHERE m.id_client = c.id_client
ORDER BY c.nume;

SELECT denumire, producator, stoc
FROM PIESA
WHERE stoc < 15
ORDER BY stoc ASC;