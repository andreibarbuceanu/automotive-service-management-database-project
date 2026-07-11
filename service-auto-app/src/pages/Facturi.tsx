import { useEffect, useState } from "react";
import api from "../lib/api";

function Facturi() {

    const [facturi, setFacturi] = useState<any[]>([]);

    const [showDetails, setShowDetails] = useState(false);

    const [detaliiFactura, setDetaliiFactura] =
    useState<any[]>([]);

    const [filtruPlata, setFiltruPlata] =
    useState("toate");

    const [sortareValoare, setSortareValoare] =
    useState("desc");

    const role = localStorage.getItem("role");

    useEffect(() => {

        getFacturi();

    }, [filtruPlata, sortareValoare]);

    const getFacturi = () => {

        api
            .get("/facturi", {

                params: {

                    role: localStorage.getItem("role"),

                    clientId: localStorage.getItem("clientId"),

                    metodaPlata: filtruPlata,

                    sortareValoare: sortareValoare

                }

            })
            .then((response) => {

                setFacturi(response.data);

            });

    };

    const openFactura = (idFactura: number) => {

        api
            .get(`/factura-detalii/${idFactura}`)
            .then((response) => {

                setDetaliiFactura(response.data);

                setShowDetails(true);

            });

    };

    return (

        <div className="space-y-6 lg:space-y-10">

            <div className="
                relative
                overflow-hidden
                bg-gradient-to-br
                from-[#06122e]
                via-[#132f75]
                to-pink-600
                rounded-[30px]
                lg:rounded-[40px]
                p-6
                sm:p-8
                lg:p-10
                text-white
                shadow-[0_25px_70px_rgba(236,72,153,0.35)]
            ">

                <div className="
                    absolute
                    top-0
                    right-0
                    w-72
                    h-72
                    bg-white/10
                    rounded-full
                    blur-3xl
                    -translate-y-16
                    translate-x-16
                "></div>

                <div className="
                    absolute
                    bottom-0
                    left-0
                    w-60
                    h-60
                    bg-pink-400/10
                    rounded-full
                    blur-3xl
                    translate-y-16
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
                            break-words
                        ">

                            {role === "client"
                                ? "Facturile Mele 🧾"
                                : "Evidenta Facturi 💳"}

                        </h1>

                        <p className="
                            text-pink-100
                            text-lg
                            sm:text-xl
                            lg:text-2xl
                            leading-relaxed
                        ">

                            {role === "client"
                                ? "Consulta rapid istoricul comenzilor si platilor efectuate."
                                : "Monitorizeaza facturile, metodele de plata si valorile incasate."}

                        </p>

                    </div>

                    <div className="
                        hidden
                        xl:flex
                        items-center
                        justify-center
                        w-52
                        h-52
                        rounded-full
                        bg-white/10
                        backdrop-blur-xl
                        border
                        border-white/10
                        text-[110px]
                        shrink-0
                    ">
                        🧾
                    </div>

                </div>

                <div className="relative z-10 mt-10">

                    <div className="
                        bg-white/15
                        backdrop-blur-xl
                        border
                        border-white/20
                        rounded-3xl
                        px-6
                        lg:px-8
                        py-5
                        lg:py-6
                        w-fit
                        hover:scale-105
                        transition-all
                        duration-300
                    ">

                        <p className="
                            text-pink-100
                            text-base
                            lg:text-lg
                            mb-2
                        ">
                            Total facturi
                        </p>

                        <h3 className="
                            text-5xl
                            lg:text-6xl
                            font-black
                        ">
                            {facturi.length}
                        </h3>

                    </div>

                </div>

            </div>

            {role === "manager" && (

                <div className="
                    bg-white
                    rounded-[30px]
                    lg:rounded-[35px]
                    shadow-2xl
                    border
                    border-gray-100
                    p-6
                    lg:p-8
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
                                Filtrare Facturi ⚙️
                            </h2>

                            <p className="
                                text-gray-500
                                text-lg
                                lg:text-xl
                            ">
                                Controleaza rapid afisarea si sortarea facturilor
                            </p>

                        </div>

                        <div className="
                            hidden
                            sm:flex
                            w-24
                            h-24
                            rounded-3xl
                            bg-gradient-to-br
                            from-pink-500
                            to-red-500
                            items-center
                            justify-center
                            text-5xl
                            text-white
                            shadow-2xl
                            shrink-0
                        ">
                            💳
                        </div>

                    </div>

                    <div className="
                        grid
                        grid-cols-1
                        lg:grid-cols-2
                        gap-6
                    ">

                        <div>

                            <label className="
                                block
                                mb-3
                                text-lg
                                font-bold
                                text-[#06122e]
                            ">
                                Metoda de plata
                            </label>

                            <select
                                value={filtruPlata}
                                onChange={(e) =>
                                    setFiltruPlata(e.target.value)
                                }
                                className="
                                    w-full
                                    bg-gray-50
                                    border-2
                                    border-transparent
                                    focus:border-pink-500
                                    focus:bg-white
                                    outline-none
                                    p-4
                                    lg:p-5
                                    rounded-2xl
                                    text-base
                                    lg:text-lg
                                    transition-all
                                "
                            >

                                <option value="toate">
                                    Toate metodele
                                </option>

                                <option value="card">
                                    Plata cu cardul
                                </option>

                                <option value="cash">
                                    Plata cash
                                </option>

                                <option value="transfer">
                                    Transfer bancar
                                </option>

                            </select>

                        </div>

                        <div>

                            <label className="
                                block
                                mb-3
                                text-lg
                                font-bold
                                text-[#06122e]
                            ">
                                Sortare valoare
                            </label>

                            <select
                                value={sortareValoare}
                                onChange={(e) =>
                                    setSortareValoare(e.target.value)
                                }
                                className="
                                    w-full
                                    bg-gray-50
                                    border-2
                                    border-transparent
                                    focus:border-pink-500
                                    focus:bg-white
                                    outline-none
                                    p-4
                                    lg:p-5
                                    rounded-2xl
                                    text-base
                                    lg:text-lg
                                    transition-all
                                "
                            >

                                <option value="desc">
                                    Valori descrescatoare
                                </option>

                                <option value="asc">
                                    Valori crescatoare
                                </option>

                            </select>

                        </div>

                    </div>

                </div>

            )}

            <div className="
                bg-white
                rounded-[30px]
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
                            Lista Facturi 💰
                        </h2>

                        <p className="
                            text-gray-300
                            text-base
                            lg:text-xl
                        ">
                            Vizualizeaza toate facturile si detaliile acestora
                        </p>

                    </div>

                    <div className="
                        hidden
                        md:block
                        text-6xl
                        lg:text-7xl
                    ">
                        📄
                    </div>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[900px]">

                        <thead className="bg-gray-100">

                            <tr>

                                {role === "manager" && (

                                    <th className="
                                        p-6
                                        text-left
                                        text-lg
                                        font-bold
                                        text-gray-700
                                    ">
                                        Client
                                    </th>

                                )}

                                <th className="
                                    p-6
                                    text-left
                                    text-lg
                                    font-bold
                                    text-gray-700
                                ">
                                    Data
                                </th>

                                <th className="
                                    p-6
                                    text-left
                                    text-lg
                                    font-bold
                                    text-gray-700
                                ">
                                    Valoare
                                </th>

                                <th className="
                                    p-6
                                    text-left
                                    text-lg
                                    font-bold
                                    text-gray-700
                                ">
                                    Plata
                                </th>

                                <th className="
                                    p-6
                                    text-left
                                    text-lg
                                    font-bold
                                    text-gray-700
                                ">
                                    Detalii
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {facturi.map((factura) => (

                                <tr
                                    key={factura.id_factura}
                                    className="
                                        border-b
                                        hover:bg-pink-50/40
                                        transition-all
                                        duration-300
                                    "
                                >

                                    {role === "manager" && (

                                        <td className="p-6">

                                            <div className="flex items-center gap-4">

                                                <div className="
                                                    w-14
                                                    h-14
                                                    rounded-2xl
                                                    bg-gradient-to-br
                                                    from-pink-500
                                                    to-red-500
                                                    flex
                                                    items-center
                                                    justify-center
                                                    text-white
                                                    text-2xl
                                                    shadow-lg
                                                    shrink-0
                                                ">
                                                    👤
                                                </div>

                                                <div className="min-w-0">

                                                    <p className="
                                                        text-xl
                                                        font-bold
                                                        text-[#06122e]
                                                        break-words
                                                    ">
                                                        {factura.client}
                                                    </p>

                                                    <p className="text-gray-500">
                                                        Client activ
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                    )}

                                    <td className="
                                        p-6
                                        text-lg
                                        text-gray-700
                                        font-medium
                                        whitespace-nowrap
                                    ">
                                        {factura.data_emitere?.split("T")[0]}
                                    </td>

                                    <td className="p-6 whitespace-nowrap">

                                        <span className="
                                            text-xl
                                            lg:text-2xl
                                            font-black
                                            text-green-600
                                        ">
                                            {factura.valoare_totala} RON
                                        </span>

                                    </td>

                                    <td className="p-6">

                                        <span
                                            className={`
                                                px-5
                                                py-3
                                                rounded-full
                                                text-white
                                                text-sm
                                                font-bold
                                                shadow-lg
                                                inline-block
                                                whitespace-nowrap
                                                ${
                                                    factura.metoda_plata === "card"
                                                    ? "bg-blue-500"
                                                    : factura.metoda_plata === "cash"
                                                    ? "bg-green-500"
                                                    : "bg-purple-500"
                                                }
                                            `}
                                        >
                                            {factura.metoda_plata}
                                        </span>

                                    </td>

                                    <td className="p-6">

                                        <button
                                            onClick={() =>
                                                openFactura(factura.id_factura)
                                            }
                                            className="
                                                bg-gradient-to-r
                                                from-blue-600
                                                to-indigo-700
                                                hover:scale-105
                                                transition-all
                                                duration-300
                                                text-white
                                                px-5
                                                lg:px-6
                                                py-3
                                                rounded-2xl
                                                shadow-xl
                                                font-semibold
                                                whitespace-nowrap
                                            "
                                        >
                                            Vezi Detalii
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {showDetails && (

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
                        lg:p-10
                        rounded-[30px]
                        lg:rounded-[35px]
                        shadow-2xl
                        w-full
                        max-w-[700px]
                        max-h-[90vh]
                        overflow-y-auto
                    ">

                        <div className="
                            flex
                            flex-col
                            sm:flex-row
                            sm:items-center
                            sm:justify-between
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
                                    Detalii Factura 📄
                                </h2>

                                <p className="
                                    text-gray-500
                                    text-base
                                    lg:text-lg
                                ">
                                    Produsele incluse in factura selectata
                                </p>

                            </div>

                            <div className="
                                hidden
                                sm:flex
                                w-24
                                h-24
                                rounded-3xl
                                bg-gradient-to-br
                                from-pink-500
                                to-red-500
                                items-center
                                justify-center
                                text-5xl
                                text-white
                                shadow-2xl
                                shrink-0
                            ">
                                💳
                            </div>

                        </div>

                        <div className="
                            bg-gray-50
                            rounded-3xl
                            overflow-x-auto
                            border
                            border-gray-200
                            mb-8
                        ">

                            <table className="w-full min-w-[500px]">

                                <thead className="bg-gray-100">

                                    <tr>

                                        <th className="
                                            text-left
                                            p-5
                                            text-lg
                                            font-bold
                                            text-gray-700
                                        ">
                                            Piesa
                                        </th>

                                        <th className="
                                            text-left
                                            p-5
                                            text-lg
                                            font-bold
                                            text-gray-700
                                        ">
                                            Cantitate
                                        </th>

                                        <th className="
                                            text-left
                                            p-5
                                            text-lg
                                            font-bold
                                            text-gray-700
                                        ">
                                            Pret
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {detaliiFactura.map((item, index) => (

                                        <tr
                                            key={index}
                                            className="
                                                border-b
                                                hover:bg-pink-50/50
                                                transition-all
                                            "
                                        >

                                            <td className="
                                                p-5
                                                font-bold
                                                text-[#06122e]
                                                text-lg
                                                break-words
                                            ">
                                                {item.denumire}
                                            </td>

                                            <td className="
                                                p-5
                                                text-lg
                                            ">
                                                {item.cantitate}
                                            </td>

                                            <td className="p-5 whitespace-nowrap">

                                                <span className="
                                                    text-green-600
                                                    font-black
                                                    text-lg
                                                    lg:text-xl
                                                ">
                                                    {item.pret_unitar} RON
                                                </span>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                        <button
                            onClick={() => setShowDetails(false)}
                            className="
                                w-full
                                bg-gradient-to-r
                                from-red-500
                                to-pink-600
                                hover:scale-[1.02]
                                transition-all
                                duration-300
                                text-white
                                py-4
                                lg:py-5
                                rounded-2xl
                                text-lg
                                lg:text-xl
                                font-bold
                                shadow-2xl
                            "
                        >
                            Inchide
                        </button>

                    </div>

                </div>

            )}

        </div>

    );

}

export default Facturi;