USE service_auto;

INSERT INTO CLIENT
(nume, telefon, email, localitate, parola)
VALUES
('Demo Client 16', '0710000016', 'demo16@service-auto.local', 'Ploiesti', 'demo-client-16'),
('Demo Client 17', '0710000017', 'demo17@service-auto.local', 'Pitesti', 'demo-client-17'),
('Demo Client 18', '0710000018', 'demo18@service-auto.local', 'Galati', 'demo-client-18'),
('Demo Client 19', '0710000019', 'demo19@service-auto.local', 'Braila', 'demo-client-19'),
('Demo Client 20', '0710000020', 'demo20@service-auto.local', 'Timisoara', 'demo-client-20');

INSERT INTO MASINA
(id_client, nr_inmatriculare, marca, model, an_fabricatie)
VALUES
(11, 'PL11RAD', 'BMW', 'X6', 2022),
(11, 'PL22AUD', 'Audi', 'A5', 2021),

(12, 'PT33MER', 'Mercedes', 'C220', 2020),
(12, 'PT44VOL', 'Volkswagen', 'Arteon', 2023),

(13, 'GL55TES', 'Tesla', 'Model S', 2024),
(13, 'GL66POR', 'Porsche', 'Cayenne', 2022),

(14, 'BR77TOY', 'Toyota', 'Camry', 2021),
(14, 'BR88HON', 'Honda', 'Civic', 2020),

(15, 'TM99SKD', 'Skoda', 'Superb', 2019),
(15, 'TM10HYU', 'Hyundai', 'Tucson', 2022);

INSERT INTO PIESA
(denumire, producator, pret, stoc)
VALUES
('Kit Ambreiaj', 'LUK', 1650, 4),
('Injectoare', 'Bosch', 1850, 5),
('Pompa Servo', 'TRW', 820, 9),
('Catalizator', 'Walker', 4700, 2),
('Sonda Lambda', 'Bosch', 390, 16),
('Bieleta Antiruliu', 'Lemforder', 220, 18),
('Termostat', 'Mahle', 260, 13),
('Suport Motor', 'Febi Bilstein', 620, 6),
('Bobina Inductie', 'NGK', 480, 11),
('Semnalizare LED', 'Hella', 340, 14);

INSERT INTO FACTURA
(id_client, id_masina, data_emitere, valoare_totala, metoda_plata)
VALUES
(11, 21, '2026-06-01', 5600, 'card'),
(11, 22, '2026-06-02', 2400, 'cash'),

(12, 23, '2026-06-03', 3900, 'transfer'),
(12, 24, '2026-06-04', 1700, 'card'),

(13, 25, '2026-06-05', 7200, 'cash'),
(13, 26, '2026-06-06', 3100, 'transfer'),

(14, 27, '2026-06-07', 1450, 'card'),
(14, 28, '2026-06-08', 2600, 'cash'),

(15, 29, '2026-06-09', 5100, 'transfer'),
(15, 30, '2026-06-10', 3300, 'card');

INSERT INTO LISTA_FACTURA
(id_factura, id_piesa, cantitate, pret_unitar)
VALUES
(11, 11, 1, 1650),
(11, 14, 1, 4700),

(12, 13, 1, 820),
(12, 15, 2, 390),

(13, 12, 2, 1850),

(14, 16, 2, 220),
(14, 17, 2, 260),

(15, 14, 1, 4700),
(15, 12, 1, 1850),

(16, 18, 2, 620),
(16, 19, 2, 480),

(17, 17, 1, 260),
(17, 15, 3, 390),

(18, 11, 1, 1650),
(18, 13, 1, 820),

(19, 14, 1, 4700),

(20, 19, 2, 480),
(20, 20, 2, 340);
