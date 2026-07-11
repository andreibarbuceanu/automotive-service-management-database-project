require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();

const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.get("/clienti", (req, res) => {

    db.query(

        "SELECT * FROM CLIENT",

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.post("/clienti", (req, res) => {

    const {
        id_client,
        nume,
        telefon,
        email,
        localitate
    } = req.body;

    db.query(

        "INSERT INTO CLIENT VALUES (?, ?, ?, ?, ?)",

        [
            id_client,
            nume,
            telefon,
            email,
            localitate
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.delete("/clienti/:id", (req, res) => {

    const id = req.params.id;

    db.query(

        "DELETE FROM CLIENT WHERE id_client = ?",

        [id],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.put("/clienti/:id", (req, res) => {

    const id = req.params.id;

    const {
        nume,
        telefon,
        email,
        localitate
    } = req.body;

    db.query(

        `
        UPDATE CLIENT
        SET
            nume = ?,
            telefon = ?,
            email = ?,
            localitate = ?
        WHERE id_client = ?
        `,

        [
            nume,
            telefon,
            email,
            localitate,
            id
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.get("/masini", (req, res) => {

    const role = req.query.role;
    const clientId = req.query.clientId;

    let sql = `
        SELECT
            MASINA.id_masina,
            MASINA.id_client,
            CLIENT.nume AS proprietar,
            MASINA.marca,
            MASINA.model,
            MASINA.nr_inmatriculare,
            MASINA.an_fabricatie
        FROM MASINA
        JOIN CLIENT
            ON MASINA.id_client = CLIENT.id_client
    `;

    let values = [];

    if(role === "client") {

        sql += `
            WHERE MASINA.id_client = ?
        `;

        values.push(clientId);

    }

    sql += `
        ORDER BY MASINA.id_masina DESC
    `;

    db.query(

        sql,

        values,

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.post("/masini", (req, res) => {

    const {
        id_client,
        nr_inmatriculare,
        marca,
        model,
        an_fabricatie
    } = req.body;

    db.query(

        `
        INSERT INTO MASINA
        (
            id_client,
            nr_inmatriculare,
            marca,
            model,
            an_fabricatie
        )
        VALUES (?, ?, ?, ?, ?)
        `,

        [
            id_client,
            nr_inmatriculare,
            marca,
            model,
            an_fabricatie
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.delete("/masini/:id", (req, res) => {

    const id = req.params.id;

    db.query(

        `
        DELETE FROM MASINA
        WHERE id_masina = ?
        `,

        [id],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.put("/masini/:id", (req, res) => {

    const id = req.params.id;

    const {
        id_client,
        nr_inmatriculare,
        marca,
        model,
        an_fabricatie
    } = req.body;

    db.query(

        `
        UPDATE MASINA
        SET
            id_client = ?,
            nr_inmatriculare = ?,
            marca = ?,
            model = ?,
            an_fabricatie = ?
        WHERE id_masina = ?
        `,

        [
            id_client,
            nr_inmatriculare,
            marca,
            model,
            an_fabricatie,
            id
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.get("/clienti-dropdown", (req, res) => {

    db.query(

        `
        SELECT
            id_client,
            nume
        FROM CLIENT
        ORDER BY nume
        `,

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});


app.get("/piese", (req, res) => {

    db.query(

        "SELECT * FROM PIESA",

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.get("/dashboard", (req, res) => {

    db.query(

        `
        SELECT
            (SELECT COUNT(*) FROM CLIENT) AS total_clienti,
            (SELECT COUNT(*) FROM MASINA) AS total_masini,
            (SELECT COUNT(*) FROM FACTURA) AS total_facturi,
            (SELECT SUM(valoare_totala) FROM FACTURA) AS venit_total
        `,

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result[0]);

            }

        }

    );

});


app.get("/dashboard-client/:id", (req, res) => {

    const id = req.params.id;

    db.query(

        `
        SELECT

            (
                SELECT COUNT(*)
                FROM MASINA
                WHERE id_client = ?
            ) AS total_masini,

            (
                SELECT COUNT(*)
                FROM FACTURA
                WHERE id_client = ?
            ) AS total_facturi,

            (
                SELECT IFNULL(SUM(valoare_totala), 0)
                FROM FACTURA
                WHERE id_client = ?
            ) AS total_cheltuit

        `,
        
        [id, id, id],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result[0]);

            }

        }

    );

});



app.get("/ultima-masina/:id", (req, res) => {

    const idClient = req.params.id;

    const sql = `
        SELECT
            id_masina,
            marca,
            model,
            nr_inmatriculare,
            an_fabricatie
        FROM MASINA
        WHERE id_client = ?
        ORDER BY id_masina DESC
        LIMIT 1
    `;

    db.query(sql, [idClient], (err, result) => {

        if(err) {

            console.log(err);

            res.send(null);

        } else {

            res.send(result[0] || null);

        }

    });

});



app.get("/ultima-factura/:id", (req, res) => {

    const idClient = req.params.id;

    const sql = `
        SELECT
            FACTURA.id_factura,
            FACTURA.data_emitere,
            FACTURA.valoare_totala,
            FACTURA.metoda_plata,
            MASINA.marca,
            MASINA.model
        FROM FACTURA

        JOIN MASINA
            ON FACTURA.id_masina = MASINA.id_masina

        WHERE FACTURA.id_client = ?

        ORDER BY FACTURA.id_factura DESC

        LIMIT 1
    `;

    db.query(sql, [idClient], (err, result) => {

        if(err) {

            console.log(err);

            res.send(null);

        } else {

            res.send(result[0] || null);

        }

    });

});


app.get("/ultima-piesa/:id", (req, res) => {

    const idClient = req.params.id;

    const sql = `
        SELECT
            PIESA.denumire,
            PIESA.producator,
            PIESA.pret
        FROM FACTURA

        JOIN LISTA_FACTURA
            ON FACTURA.id_factura = LISTA_FACTURA.id_factura

        JOIN PIESA
            ON LISTA_FACTURA.id_piesa = PIESA.id_piesa

        WHERE FACTURA.id_client = ?

        ORDER BY FACTURA.id_factura DESC

        LIMIT 1
    `;

    db.query(sql, [idClient], (err, result) => {

        if(err) {

            console.log(err);

            res.send(null);

        } else {

            res.send(result[0] || null);

        }

    });

});


app.get("/piese-stoc-mic", (req, res) => {

    db.query(

        `
        SELECT
            denumire,
            producator,
            stoc
        FROM PIESA
        WHERE stoc < 15
        ORDER BY stoc ASC
        `,

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.get("/top-clienti", (req, res) => {

    db.query(

        `
        SELECT
            CLIENT.nume,
            COUNT(FACTURA.id_factura) AS total_facturi,
            SUM(FACTURA.valoare_totala) AS total_cheltuit

        FROM CLIENT

        JOIN MASINA
            ON CLIENT.id_client = MASINA.id_client

        JOIN FACTURA
            ON MASINA.id_masina = FACTURA.id_masina

        GROUP BY CLIENT.id_client

        ORDER BY total_cheltuit DESC

        LIMIT 5
        `,

        (err, result) => {

            if(err) {

                console.log(err);

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.post("/login-client", (req, res) => {

    const {
        email,
        parola
    } = req.body;

    db.query(

        `
        SELECT
            id_client,
            nume,
            email
        FROM CLIENT
        WHERE email = ?
        AND parola = ?
        `,

        [
            email,
            parola
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                if(result.length > 0) {

                    res.send(result[0]);

                } else {

                    res.send(null);

                }

            }

        }

    );

});

app.post("/register", (req, res) => {

    const {
        nume,
        telefon,
        email,
        localitate,
        parola
    } = req.body;

    db.query(

        `
        INSERT INTO CLIENT
        (
            nume,
            telefon,
            email,
            localitate,
            parola
        )
        VALUES (?, ?, ?, ?, ?)
        `,

        [
            nume,
            telefon,
            email,
            localitate,
            parola
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.post("/comanda-piesa", (req, res) => {

    const {
        id_client,
        id_piesa
    } = req.body;

    db.query(

        `
        SELECT *
        FROM PIESA
        WHERE id_piesa = ?
        `,

        [id_piesa],

        (err, piesaResult) => {

            if(err) {

                res.send(err);

            } else {

                if(piesaResult.length === 0) {

                    return res.send({
                        error: "Piesa nu exista"
                    });

                }

                const piesa = piesaResult[0];

                db.query(

                    `
                    SELECT *
                    FROM MASINA
                    WHERE id_client = ?
                    LIMIT 1
                    `,

                    [id_client],

                    (err2, masinaResult) => {

                        if(err2) {

                            res.send(err2);

                        } else {

                            if(masinaResult.length === 0) {

                                return res.send({
                                    error: "Clientul nu are masina"
                                });

                            }

                            const masina = masinaResult[0];

                            db.query(

                                `
                                INSERT INTO FACTURA
                                (
                                    id_client,
                                    id_masina,
                                    data_emitere,
                                    valoare_totala,
                                    metoda_plata
                                )
                                VALUES (?, ?, CURDATE(), ?, ?)
                                `,

                                [
                                    id_client,
                                    masina.id_masina,
                                    piesa.pret,
                                    "card"
                                ],

                                (err3, facturaResult) => {

                                    if(err3) {

                                        res.send(err3);

                                    } else {

                                        const facturaId =
                                        facturaResult.insertId;

                                        db.query(

                                            `
                                            INSERT INTO LISTA_FACTURA
                                            (
                                                id_factura,
                                                id_piesa,
                                                cantitate,
                                                pret_unitar
                                            )
                                            VALUES (?, ?, ?, ?)
                                            `,

                                            [
                                                facturaId,
                                                id_piesa,
                                                1,
                                                piesa.pret
                                            ],

                                            (err4) => {

                                                if(err4) {

                                                    res.send(err4);

                                                } else {

                                                    db.query(

                                                        `
                                                        UPDATE PIESA
                                                        SET stoc = stoc - 1
                                                        WHERE id_piesa = ?
                                                        `,

                                                        [id_piesa],

                                                        (err5) => {

                                                            if(err5) {

                                                                res.send(err5);

                                                            } else {

                                                                res.send({
                                                                    message:
                                                                    "Comanda plasata"
                                                                });

                                                            }

                                                        }

                                                    );

                                                }

                                            }

                                        );

                                    }

                                }

                            );

                        }

                    }

                );

            }

        }

    );

});

app.get("/factura-detalii/:id", (req, res) => {

    const id = req.params.id;

    db.query(

        `
        SELECT
            PIESA.denumire,
            LISTA_FACTURA.cantitate,
            LISTA_FACTURA.pret_unitar
        FROM LISTA_FACTURA
        JOIN PIESA
            ON LISTA_FACTURA.id_piesa = PIESA.id_piesa
        WHERE LISTA_FACTURA.id_factura = ?
        `,

        [id],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.get("/facturi", (req, res) => {

    const role = req.query.role;

    const clientId = req.query.clientId;

    const metodaPlata = req.query.metodaPlata;

    const sortareValoare = req.query.sortareValoare;

    let sql = `
        SELECT
            FACTURA.id_factura,
            CLIENT.nume AS client,
            MASINA.marca,
            MASINA.model,
            FACTURA.data_emitere,
            FACTURA.valoare_totala,
            FACTURA.metoda_plata
        FROM FACTURA
        JOIN CLIENT
            ON FACTURA.id_client = CLIENT.id_client
        JOIN MASINA
            ON FACTURA.id_masina = MASINA.id_masina
    `;

    let values = [];

    let conditions = [];

    if(role === "client") {

        conditions.push("FACTURA.id_client = ?");

        values.push(clientId);

    }

    if(
        metodaPlata &&
        metodaPlata !== "toate"
    ) {

        conditions.push("FACTURA.metoda_plata = ?");

        values.push(metodaPlata);

    }

    if(conditions.length > 0) {

        sql += `
            WHERE ${conditions.join(" AND ")}
        `;

    }

    if(sortareValoare === "asc") {

        sql += `
            ORDER BY FACTURA.valoare_totala ASC
        `;

    } else {

        sql += `
            ORDER BY FACTURA.valoare_totala DESC
        `;

    }

    db.query(

        sql,

        values,

        (err, result) => {

            if(err) {

                console.log(err);

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.post("/piese", (req, res) => {

    const {
        denumire,
        producator,
        pret,
        stoc
    } = req.body;

    db.query(

        `
        INSERT INTO PIESA
        (
            denumire,
            producator,
            pret,
            stoc
        )
        VALUES (?, ?, ?, ?)
        `,

        [
            denumire,
            producator,
            pret,
            stoc
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.delete("/piese/:id", (req, res) => {

    const id = req.params.id;

    db.query(

        `
        DELETE FROM PIESA
        WHERE id_piesa = ?
        `,

        [id],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.put("/piese/:id", (req, res) => {

    const id = req.params.id;

    const {
        denumire,
        producator,
        pret,
        stoc
    } = req.body;

    db.query(

        `
        UPDATE PIESA
        SET
            denumire = ?,
            producator = ?,
            pret = ?,
            stoc = ?
        WHERE id_piesa = ?
        `,

        [
            denumire,
            producator,
            pret,
            stoc,
            id
        ],

        (err, result) => {

            if(err) {

                res.send(err);

            } else {

                res.send(result);

            }

        }

    );

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});