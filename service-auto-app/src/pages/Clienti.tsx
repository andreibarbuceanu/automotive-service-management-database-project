import { useEffect, useState } from "react";

import api from "../lib/api";

function Clienti() {

    const [clienti, setClienti] = useState<any[]>([]);

    const [search, setSearch] = useState("");

    const [nume, setNume] = useState("");

    const [telefon, setTelefon] = useState("");

    const [email, setEmail] = useState("");

    const [localitate, setLocalitate] = useState("");

    const [editId, setEditId] =

    useState<number | null>(null);

    const [showConfirm, setShowConfirm] =

    useState(false);

    const [clientToDelete, setClientToDelete] =

    useState<number | null>(null);

    useEffect(() => {

        getClienti();

    }, []);

    const getClienti = () => {

        api

            .get("/clienti")

            .then((response) => {

                setClienti(response.data);

            });

    };

    const editClient = (client: any) => {

        setEditId(client.id_client);

        setNume(client.nume);

        setTelefon(client.telefon);

        setEmail(client.email);

        setLocalitate(client.localitate);

        window.scrollTo({

            top: document.body.scrollHeight,

            behavior: "smooth"

        });

    };

    const updateClient = () => {

        api

            .put(`/clienti/${editId}`, {

                nume,

                telefon,

                email,

                localitate

            })

            .then(() => {

                getClienti();

                setEditId(null);

                setNume("");

                setTelefon("");

                setEmail("");

                setLocalitate("");

            });

    };

    const openDeleteConfirm = (id: number) => {

        setClientToDelete(id);

        setShowConfirm(true);

    };

    const confirmDelete = () => {

        api

            .delete(`/clienti/${clientToDelete}`)

            .then(() => {

                getClienti();

                setShowConfirm(false);

                setClientToDelete(null);

            });

    };

    return (

        <div className="space-y-6 lg:space-y-10">

            <div

                className="

                    relative

                    overflow-hidden

                    bg-gradient-to-br

                    from-[#06122e]

                    via-[#0d2d6c]

                    to-blue-600

                    rounded-[28px]

                    lg:rounded-[38px]

                    p-6

                    sm:p-8

                    lg:p-10

                    text-white

                    shadow-[0_25px_70px_rgba(37,99,235,0.35)]

                "

            >

                <div className="

                    absolute

                    top-0

                    right-0

                    w-72

                    h-72

                    bg-white/10

                    rounded-full

                    blur-3xl

                    -translate-y-20

                    translate-x-20

                "></div>

                <div className="

                    absolute

                    bottom-0

                    left-0

                    w-60

                    h-60

                    bg-cyan-400/10

                    rounded-full

                    blur-3xl

                    translate-y-20

                    -translate-x-10

                "></div>

                <div className="

                    relative

                    z-10

                    flex

                    flex-col

                    xl:flex-row

                    xl:items-center

                    xl:justify-between

                    gap-10

                ">

                    <div className="max-w-3xl">

                        <h1 className="

                            text-4xl

                            sm:text-5xl

                            lg:text-6xl

                            font-black

                            leading-tight

                            mb-5

                        ">

                            Gestionare

                            <br />

                            Clienti 👥

                        </h1>

                        <p className="

                            text-blue-100

                            text-lg

                            sm:text-xl

                            lg:text-2xl

                            leading-relaxed

                        ">

                            Administreaza rapid baza de clienti,

                            actualizeaza informatiile importante

                            si gestioneaza toate datele intr-un singur loc.

                        </p>

                    </div>

                    <div className="

                        hidden

                        xl:flex

                        items-center

                        justify-center

                    ">

                        <div className="

                            w-[190px]

                            h-[190px]

                            rounded-full

                            bg-white/10

                            backdrop-blur-xl

                            border

                            border-white/10

                            flex

                            items-center

                            justify-center

                            shadow-2xl

                        ">

                            <span className="text-[100px]">

                                👨‍🔧

                            </span>

                        </div>

                    </div>

                </div>

                <div className="relative z-10 mt-8 lg:mt-10">

                    <div className="

                        bg-white/15

                        border

                        border-white/20

                        backdrop-blur-xl

                        rounded-3xl

                        px-6

                        py-5

                        lg:px-8

                        lg:py-6

                        w-fit

                        hover:scale-105

                        transition-all

                        duration-300

                    ">

                        <p className="

                            text-blue-100

                            text-base

                            lg:text-lg

                            mb-2

                        ">

                            Total clienti

                        </p>

                        <h3 className="

                            text-5xl

                            sm:text-6xl

                            lg:text-7xl

                            font-black

                        ">

                            {clienti.length}

                        </h3>

                    </div>

                </div>

            </div>

            <div className="

                bg-white

                rounded-[26px]

                lg:rounded-[30px]

                shadow-2xl

                border

                border-gray-100

                p-5

                sm:p-6

            ">

                <div className="

                    flex

                    flex-col

                    xl:flex-row

                    xl:items-center

                    xl:justify-between

                    gap-6

                ">

                    <div>

                        <h2 className="

                            text-2xl

                            lg:text-3xl

                            font-black

                            text-[#06122e]

                            mb-2

                        ">

                            Cautare Rapida 🔎

                        </h2>

                        <p className="

                            text-gray-500

                            text-base

                            lg:text-lg

                        ">

                            Gaseste instant clientii dupa nume

                        </p>

                    </div>

                    <div className="w-full xl:flex-1">

                        <input

                            type="text"

                            placeholder="Cauta client dupa nume..."

                            value={search}

                            onChange={(e) => setSearch(e.target.value)}

                            className="

                                w-full

                                bg-gray-50

                                border-2

                                border-transparent

                                focus:border-blue-500

                                focus:bg-white

                                outline-none

                                p-4

                                lg:p-5

                                rounded-2xl

                                text-base

                                lg:text-lg

                                shadow-inner

                                transition-all

                            "

                        />

                    </div>

                </div>

            </div>

            <div className="

                bg-white

                rounded-[28px]

                lg:rounded-[35px]

                shadow-2xl

                overflow-hidden

                border

                border-gray-100

            ">

                <div className="

                    bg-[#06122e]

                    text-white

                    p-6

                    lg:p-8

                    flex

                    items-center

                    justify-between

                ">

                    <div>

                        <div className="flex items-center gap-3 mb-3">

                            <div className="w-3 h-3 rounded-full bg-green-400"></div>

                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>

                            <div className="w-3 h-3 rounded-full bg-red-400"></div>

                        </div>

                        <h2 className="

                            text-3xl

                            sm:text-4xl

                            lg:text-5xl

                            font-black

                            mb-3

                        ">

                            Lista Clienti 📋

                        </h2>

                        <p className="

                            text-gray-300

                            text-base

                            lg:text-xl

                        ">

                            Vizualizeaza si administreaza clientii existenti

                        </p>

                    </div>

                    <div className="

                        hidden

                        md:block

                        text-6xl

                        lg:text-7xl

                    ">

                        🚘

                    </div>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1000px]">

                        <thead className="bg-gray-100">

                            <tr>

                                <th className="p-6 text-left text-lg font-bold text-gray-700">

                                    Client

                                </th>

                                <th className="p-6 text-left text-lg font-bold text-gray-700">

                                    Telefon

                                </th>

                                <th className="p-6 text-left text-lg font-bold text-gray-700">

                                    Email

                                </th>

                                <th className="p-6 text-left text-lg font-bold text-gray-700">

                                    Localitate

                                </th>

                                <th className="p-6 text-left text-lg font-bold text-gray-700">

                                    Actiuni

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {clienti

                            .filter((client) =>

                                client.nume

                                .toLowerCase()

                                .includes(search.toLowerCase())

                            )

                            .map((client) => (

                                <tr

                                    key={client.id_client}

                                    className="

                                        border-b

                                        hover:bg-blue-50/40

                                        transition-all

                                        duration-300

                                    "

                                >

                                    <td className="p-6">

                                        <div className="flex items-center gap-4">

                                            <div className="

                                                min-w-[56px]

                                                w-14

                                                h-14

                                                rounded-2xl

                                                bg-gradient-to-br

                                                from-blue-500

                                                to-indigo-600

                                                flex

                                                items-center

                                                justify-center

                                                text-white

                                                text-2xl

                                                shadow-lg

                                            ">

                                                👤

                                            </div>

                                            <div>

                                                <p className="

                                                    text-lg

                                                    lg:text-xl

                                                    font-bold

                                                    text-[#06122e]

                                                ">

                                                    {client.nume}

                                                </p>

                                                <p className="text-gray-500">

                                                    Client Service Auto

                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                    <td className="

                                        p-6

                                        text-base

                                        lg:text-lg

                                        font-medium

                                        text-gray-700

                                    ">

                                        {client.telefon}

                                    </td>

                                    <td className="

                                        p-6

                                        text-base

                                        lg:text-lg

                                        text-gray-700

                                    ">

                                        {client.email}

                                    </td>

                                    <td className="p-6">

                                        <span className="

                                            bg-blue-100

                                            text-blue-700

                                            px-4

                                            py-2

                                            rounded-full

                                            font-semibold

                                            whitespace-nowrap

                                        ">

                                            📍 {client.localitate}

                                        </span>

                                    </td>

                                    <td className="p-6">

                                        <div className="

                                            flex

                                            flex-wrap

                                            gap-3

                                        ">

                                            <button

                                                onClick={() =>

                                                    editClient(client)

                                                }

                                                className="

                                                    bg-gradient-to-r

                                                    from-yellow-400

                                                    to-orange-500

                                                    hover:scale-105

                                                    transition-all

                                                    text-white

                                                    px-5

                                                    py-3

                                                    rounded-2xl

                                                    shadow-lg

                                                    font-semibold

                                                    whitespace-nowrap

                                                "

                                            >

                                                ✏️ Editeaza

                                            </button>

                                            <button

                                                onClick={() =>

                                                    openDeleteConfirm(client.id_client)

                                                }

                                                className="

                                                    bg-gradient-to-r

                                                    from-red-500

                                                    to-pink-600

                                                    hover:scale-105

                                                    transition-all

                                                    text-white

                                                    px-5

                                                    py-3

                                                    rounded-2xl

                                                    shadow-lg

                                                    font-semibold

                                                    whitespace-nowrap

                                                "

                                            >

                                                🗑 Sterge

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {editId && (

            <div className="

                bg-white

                rounded-[28px]

                lg:rounded-[35px]

                shadow-2xl

                border

                border-gray-100

                p-6

                sm:p-8

                lg:p-10

            ">

                <div className="

                    flex

                    flex-col

                    lg:flex-row

                    lg:items-center

                    lg:justify-between

                    gap-6

                    mb-8

                ">

                    <div>

                        <h2 className="

                            text-3xl

                            lg:text-4xl

                            font-black

                            text-[#06122e]

                            mb-3

                        ">

                            Editeaza Client ✏️

                        </h2>

                        <p className="

                            text-gray-500

                            text-lg

                            lg:text-xl

                        ">

                            Completeaza informatiile clientului

                        </p>

                    </div>

                    <div className="

                        hidden

                        lg:flex

                        w-24

                        h-24

                        rounded-3xl

                        bg-gradient-to-br

                        from-blue-500

                        to-indigo-700

                        items-center

                        justify-center

                        text-5xl

                        text-white

                        shadow-2xl

                    ">

                        👥

                    </div>

                </div>

                <div className="

                    grid

                    grid-cols-1

                    md:grid-cols-2

                    gap-6

                ">

                    <input

                        type="text"

                        placeholder="Nume complet"

                        value={nume}

                        onChange={(e) => setNume(e.target.value)}

                        className="

                            bg-gray-50

                            border-2

                            border-transparent

                            focus:border-blue-500

                            focus:bg-white

                            outline-none

                            p-4

                            lg:p-5

                            rounded-2xl

                            text-base

                            lg:text-lg

                            transition-all

                        "

                    />

                    <input

                        type="text"

                        placeholder="Telefon"

                        value={telefon}

                        onChange={(e) => setTelefon(e.target.value)}

                        className="

                            bg-gray-50

                            border-2

                            border-transparent

                            focus:border-blue-500

                            focus:bg-white

                            outline-none

                            p-4

                            lg:p-5

                            rounded-2xl

                            text-base

                            lg:text-lg

                            transition-all

                        "

                    />

                    <input

                        type="text"

                        placeholder="Email"

                        value={email}

                        onChange={(e) => setEmail(e.target.value)}

                        className="

                            bg-gray-50

                            border-2

                            border-transparent

                            focus:border-blue-500

                            focus:bg-white

                            outline-none

                            p-4

                            lg:p-5

                            rounded-2xl

                            text-base

                            lg:text-lg

                            transition-all

                        "

                    />

                    <input

                        type="text"

                        placeholder="Localitate"

                        value={localitate}

                        onChange={(e) => setLocalitate(e.target.value)}

                        className="

                            bg-gray-50

                            border-2

                            border-transparent

                            focus:border-blue-500

                            focus:bg-white

                            outline-none

                            p-4

                            lg:p-5

                            rounded-2xl

                            text-base

                            lg:text-lg

                            transition-all

                        "

                    />

                </div>

                <button

                    onClick={updateClient}

                    className="

                        mt-8

                        w-full

                        sm:w-auto

                        bg-gradient-to-r

                        from-blue-600

                        to-indigo-700

                        hover:scale-[1.02]

                        transition-all

                        text-white

                        px-10

                        py-5

                        rounded-2xl

                        text-lg

                        lg:text-xl

                        font-bold

                        shadow-2xl

                    "

                >

                    Salveaza Modificarile

                </button>

            </div>

            )}

            {showConfirm && (

                <div className="

                    fixed

                    inset-0

                    bg-black/50

                    backdrop-blur-sm

                    flex

                    items-center

                    justify-center

                    z-50

                    p-4

                ">

                    <div className="

                        bg-white

                        p-6

                        sm:p-8

                        lg:p-10

                        rounded-[35px]

                        shadow-2xl

                        w-full

                        max-w-[450px]

                    ">

                        <div className="text-center">

                            <div className="text-6xl lg:text-7xl mb-5">

                                ⚠️

                            </div>

                            <h2 className="

                                text-3xl

                                lg:text-4xl

                                font-black

                                mb-4

                                text-[#06122e]

                            ">

                                Stergere Client

                            </h2>

                            <p className="

                                text-gray-600

                                text-lg

                                lg:text-xl

                                mb-10

                            ">

                                Esti sigur ca vrei sa stergi acest client?

                            </p>

                        </div>

                        <div className="

                            flex

                            flex-col

                            sm:flex-row

                            gap-4

                        ">

                            <button

                                onClick={() => setShowConfirm(false)}

                                className="

                                    flex-1

                                    bg-gray-200

                                    hover:bg-gray-300

                                    text-black

                                    py-4

                                    rounded-2xl

                                    text-lg

                                    font-semibold

                                    transition-all

                                "

                            >

                                Anuleaza

                            </button>

                            <button

                                onClick={confirmDelete}

                                className="

                                    flex-1

                                    bg-gradient-to-r

                                    from-red-500

                                    to-pink-600

                                    hover:scale-105

                                    transition-all

                                    text-white

                                    py-4

                                    rounded-2xl

                                    text-lg

                                    font-semibold

                                    shadow-lg

                                "

                            >

                                Sterge

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default Clienti;
