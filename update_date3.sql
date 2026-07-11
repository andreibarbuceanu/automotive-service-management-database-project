USE service_auto;

INSERT INTO CLIENT
(nume, telefon, email, localitate, parola)
VALUES
('Demo Client 21', '0710000021', 'demo21@service-auto.local', 'Botosani', 'demo-client-21'),
('Demo Client 22', '0710000022', 'demo22@service-auto.local', 'Deva', 'demo-client-22'),
('Demo Client 23', '0710000023', 'demo23@service-auto.local', 'Piatra Neamt', 'demo-client-23'),
('Demo Client 24', '0710000024', 'demo24@service-auto.local', 'Targoviste', 'demo-client-24'),
('Demo Client 25', '0710000025', 'demo25@service-auto.local', 'Suceava', 'demo-client-25');

INSERT INTO MASINA
(id_client, nr_inmatriculare, marca, model, an_fabricatie)
VALUES
(16, 'BT11BMW', 'BMW', 'X3', 2021),
(16, 'BT22AUD', 'Audi', 'A6', 2020),

(17, 'HD33MER', 'Mercedes', 'GLE Coupe', 2022),
(17, 'HD44VOL', 'Volkswagen', 'Touareg', 2021),

(18, 'NT55TES', 'Tesla', 'Model 3', 2024),
(18, 'NT66POR', 'Porsche', 'Macan', 2023),

(19, 'DB77SKD', 'Skoda', 'Kodiaq', 2020),
(19, 'DB88REN', 'Renault', 'Kadjar', 2019),

(20, 'SV99HYU', 'Hyundai', 'Santa Fe', 2022),
(20, 'SV10KIA', 'Kia', 'Sorento', 2021);

INSERT INTO PIESA
(denumire, producator, pret, stoc)
VALUES
('Etrier Frana', 'ATE', 680.00, 8),
('Injectoare', 'Bosch', 1950.00, 4),
('Planetara Dreapta', 'SKF', 1100.00, 6),
('Bara Fata', 'OEM', 1450.00, 5),
('Radiator AC', 'Valeo', 980.00, 7),
('Senzor Parcare', 'Bosch', 260.00, 20),
('Set Ambreiaj', 'LUK', 1750.00, 4),
('Pompa Combustibil', 'Pierburg', 1350.00, 5),
('Far Xenon', 'Hella', 2900.00, 3),
('Ventilator Racire', 'Valeo', 850.00, 9);

INSERT INTO FACTURA
(id_client, id_masina, data_emitere, valoare_totala, metoda_plata)
VALUES
(16, 41, '2026-07-01', 4600.00, 'card'),
(16, 42, '2026-07-02', 1800.00, 'cash'),

(17, 43, '2026-07-03', 7200.00, 'transfer'),
(17, 44, '2026-07-04', 2600.00, 'card'),

(18, 45, '2026-07-05', 3900.00, 'cash'),
(18, 46, '2026-07-06', 5100.00, 'transfer'),

(19, 47, '2026-07-07', 1450.00, 'card'),
(19, 48, '2026-07-08', 2800.00, 'cash'),

(20, 49, '2026-07-09', 6200.00, 'transfer'),
(20, 50, '2026-07-10', 3400.00, 'card');

INSERT INTO LISTA_FACTURA
(id_factura, id_piesa, cantitate, pret_unitar)
VALUES
(31, 31, 2, 680.00),
(31, 32, 1, 1950.00),

(32, 36, 2, 260.00),
(32, 40, 1, 850.00),

(33, 39, 2, 2900.00),
(33, 35, 1, 980.00),

(34, 38, 1, 1350.00),
(34, 36, 2, 260.00),

(35, 37, 1, 1750.00),
(35, 33, 1, 1100.00),

(36, 39, 1, 2900.00),
(36, 34, 1, 1450.00),

(37, 36, 2, 260.00),
(37, 40, 1, 850.00),

(38, 31, 1, 680.00),
(38, 35, 1, 980.00),

(39, 32, 2, 1950.00),
(39, 37, 1, 1750.00),

(40, 38, 1, 1350.00),
(40, 39, 1, 2900.00);