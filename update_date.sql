USE service_auto;

INSERT INTO CLIENT
(nume, telefon, email, localitate, parola)
VALUES
('Demo Client 11', '0710000011', 'demo11@service-auto.local', 'Bucuresti', 'demo-client-11'),
('Demo Client 12', '0710000012', 'demo12@service-auto.local', 'Cluj', 'demo-client-12'),
('Demo Client 13', '0710000013', 'demo13@service-auto.local', 'Iasi', 'demo-client-13'),
('Demo Client 14', '0710000014', 'demo14@service-auto.local', 'Constanta', 'demo-client-14'),
('Demo Client 15', '0710000015', 'demo15@service-auto.local', 'Brasov', 'demo-client-15');

INSERT INTO MASINA
(id_client, nr_inmatriculare, marca, model, an_fabricatie)
VALUES
(1, 'B900AAA', 'BMW', 'X5', 2021),
(1, 'B901BBB', 'Audi', 'A7', 2020),
(2, 'CJ22CCC', 'Mercedes', 'GLE', 2022),
(2, 'CJ33DDD', 'Volkswagen', 'Passat B8', 2019),
(3, 'IS44EEE', 'Porsche', 'Panamera', 2023),
(3, 'IS55FFF', 'Skoda', 'Octavia', 2018),
(4, 'CT66GGG', 'Tesla', 'Model 3', 2024),
(4, 'CT77HHH', 'Toyota', 'Corolla', 2021),
(5, 'BV88III', 'Ford', 'Focus', 2017),
(5, 'BV99JJJ', 'Renault', 'Megane', 2020),
(6, 'SB11KKK', 'BMW', '320D', 2019),
(6, 'SB22LLL', 'Audi', 'Q5', 2021),
(7, 'PH33MMM', 'Mercedes', 'E220', 2020),
(7, 'PH44NNN', 'Dacia', 'Duster', 2022),
(8, 'BH55OOO', 'Volkswagen', 'Golf 7', 2018),
(8, 'BH66PPP', 'Seat', 'Leon', 2019),
(9, 'AR77QQQ', 'Tesla', 'Model Y', 2024),
(9, 'AR88RRR', 'Porsche', '911', 2023),
(10, 'AG99SSS', 'Hyundai', 'Tucson', 2021),
(10, 'AG10TTT', 'Kia', 'Sportage', 2020);

INSERT INTO PIESA
(denumire, producator, pret, stoc)
VALUES
('Turbina', 'Garrett', 3800, 3),
('Alternator', 'Valeo', 1250, 5),
('Cap Bara', 'Meyle', 180, 22),
('Planetara', 'SKF', 950, 7),
('Radiator', 'Nissens', 780, 6),
('Compresor AC', 'Denso', 2200, 2),
('Far LED', 'Hella', 3200, 4),
('Senzor ABS', 'Bosch', 240, 14),
('Caseta Directie', 'TRW', 2600, 2),
('Volanta', 'Sachs', 2100, 5);

INSERT INTO FACTURA
(id_client, id_masina, data_emitere, valoare_totala, metoda_plata)
VALUES
(1, 11, '2026-05-01', 4200, 'card'),
(1, 12, '2026-05-02', 1850, 'cash'),
(2, 13, '2026-05-03', 2600, 'transfer'),
(2, 14, '2026-05-04', 950, 'card'),
(3, 15, '2026-05-05', 5400, 'cash'),
(3, 16, '2026-05-06', 1200, 'transfer'),
(4, 17, '2026-05-07', 7600, 'card'),
(4, 18, '2026-05-08', 3300, 'cash'),
(5, 19, '2026-05-09', 1450, 'transfer'),
(5, 20, '2026-05-10', 2800, 'card');

INSERT INTO LISTA_FACTURA
(id_factura, id_piesa, cantitate, pret_unitar)
VALUES
(11, 11, 1, 3800),
(11, 18, 1, 240),

(12, 12, 1, 1250),
(12, 13, 2, 180),

(13, 19, 1, 2600),

(14, 18, 2, 240),
(14, 13, 2, 180),

(15, 11, 1, 3800),
(15, 17, 1, 3200),

(16, 15, 1, 780),
(16, 13, 2, 180),

(17, 17, 2, 3200),

(18, 16, 1, 2200),
(18, 18, 2, 240),

(19, 14, 1, 950),

(20, 10, 1, 2100),
(20, 13, 2, 180);