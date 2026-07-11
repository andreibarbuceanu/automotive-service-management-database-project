import { useEffect, useState } from "react";
import api from "../lib/api";

function Piese() {

    const [piese, setPiese] = useState<any[]>([]);

    const [search, setSearch] = useState("");

    const [denumire, setDenumire] = useState("");

    const [producator, setProducator] = useState("");

    const [pret, setPret] = useState("");

    const [stoc, setStoc] = useState("");

    const [editId, setEditId] =
    useState<number | null>(null);

    const [showConfirm, setShowConfirm] =
    useState(false);

    const [piesaToDelete, setPiesaToDelete] =
    useState<number | null>(null);

    const role = localStorage.getItem("role");

    useEffect(() => {

        getPiese();

    }, []);

    const getPiese = () => {

        api
            .get("/piese")
            .then((response) => {

                setPiese(response.data);

            });

    };

    const addPiesa = () => {

        api.post(

            "/piese",

            {
                denumire,
                producator,
                pret,
                stoc
            }

        )
        .then(() => {

            getPiese();

            setDenumire("");
            setProducator("");
            setPret("");
            setStoc("");

        });

    };

    const editPiesa = (piesa: any) => {

        setEditId(piesa.id_piesa);

        setDenumire(piesa.denumire);

        setProducator(piesa.producator);

        setPret(String(piesa.pret));

        setStoc(String(piesa.stoc));

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

    };

    const updatePiesa = () => {

        api.put(

            `/piese/${editId}`,

            {
                denumire,
                producator,
                pret,
                stoc
            }

        )
        .then(() => {

            getPiese();

            setEditId(null);

            setDenumire("");
            setProducator("");
            setPret("");
            setStoc("");

        });

    };

    const openDeleteConfirm = (id: number) => {

        setPiesaToDelete(id);

        setShowConfirm(true);

    };

    const confirmDelete = () => {

        api
            .delete(`/piese/${piesaToDelete}`)
            .then(() => {

                getPiese();

                setShowConfirm(false);

                setPiesaToDelete(null);

            });

    };

    const comandaPiesa = (idPiesa: number) => {

        api.post(

            "/comanda-piesa",

            {
                id_client: localStorage.getItem("clientId"),
                id_piesa: idPiesa
            }

        )
        .then(() => {

            alert("Comanda plasata!");

            getPiese();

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
                to-orange-500
                rounded-[28px]
                lg:rounded-[40px]
                p-6
                sm:p-8
                lg:p-10
                text-white
                shadow-[0_25px_70px_rgba(249,115,22,0.35)]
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
                    bg-orange-300/10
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
                    gap-8
                ">

                    <div>

                        <h1 className="
                            text-4xl
                            sm:text-5xl
                            lg:text-6xl
                            font-black
                            leading-tight
                            mb-5
                        ">

                            {role === "client"
                                ? "Comanda Piese 🔧"
                                : "Gestionare Piese 🛠️"}

                        </h1>

                        <p className="
                            text-orange-100
                            text-base
                            sm:text-lg
                            lg:text-2xl
                            max-w-3xl
                            leading-relaxed
                        ">

                            {role === "client"
                                ? "Comanda rapid piesele necesare pentru masina ta."
                                : "Administreaza stocurile si piesele disponibile in service."}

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
                    ">
                        🔩
                    </div>

                </div>

                <div className="relative z-10 mt-8 lg:mt-10">

                    <div className="
                        bg-white/15
                        backdrop-blur-xl
                        border
                        border-white/20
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
                            text-orange-100
                            text-base
                            lg:text-lg
                            mb-2
                        ">
                            Total piese
                        </p>

                        <h3 className="
                            text-5xl
                            lg:text-6xl
                            font-black
                        ">
                            {piese.length}
                        </h3>

                    </div>

                </div>

            </div>

            <div className="
                bg-white
                rounded-[28px]
                lg:rounded-[35px]
                shadow-2xl
                border
                border-gray-100
                p-5
                lg:p-8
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
                            lg:text-4xl
                            font-black
                            text-[#06122e]
                            mb-3
                        ">
                            Cautare Piese 🔎
                        </h2>

                        <p className="
                            text-gray-500
                            text-base
                            lg:text-xl
                        ">
                            Gaseste rapid piesele dupa denumire
                        </p>

                    </div>

                    <div className="flex-1 w-full">

                        <input
                            type="text"
                            placeholder="Cauta piesa dupa denumire..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="
                                w-full
                                bg-gray-50
                                border-2
                                border-transparent
                                focus:border-orange-500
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
                            Lista Piese ⚙️
                        </h2>

                        <p className="
                            text-gray-300
                            text-base
                            lg:text-xl
                        ">
                            Vizualizeaza toate piesele disponibile
                        </p>

                    </div>

                    <div className="
                        hidden
                        md:block
                        text-6xl
                        lg:text-7xl
                    ">
                        🔧
                    </div>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[850px]">

                        <thead className="bg-gray-100">

                            <tr>

                                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                                    Piesa
                                </th>

                                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                                    Producator
                                </th>

                                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                                    Pret
                                </th>

                                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                                    Status
                                </th>

                                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                                    Actiuni
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {piese
                            .filter((piesa) =>

                                piesa.denumire
                                .toLowerCase()
                                .includes(search.toLowerCase())

                            )
                            .map((piesa) => (

                                <tr
                                    key={piesa.id_piesa}
                                    className="
                                        border-b
                                        hover:bg-orange-50/40
                                        transition-all
                                        duration-300
                                    "
                                >

                                    <td className="p-5 lg:p-6">

                                        <div className="flex items-center gap-4">

                                            <div className="
                                                w-12
                                                h-12
                                                lg:w-14
                                                lg:h-14
                                                rounded-2xl
                                                bg-gradient-to-br
                                                from-orange-500
                                                to-red-500
                                                flex
                                                items-center
                                                justify-center
                                                text-white
                                                text-xl
                                                lg:text-2xl
                                                shadow-lg
                                                shrink-0
                                            ">
                                                ⚙️
                                            </div>

                                            <div>

                                                <p className="
                                                    text-lg
                                                    lg:text-xl
                                                    font-bold
                                                    text-[#06122e]
                                                ">
                                                    {piesa.denumire}
                                                </p>

                                                <p className="
                                                    text-sm
                                                    lg:text-base
                                                    text-gray-500
                                                ">
                                                    Componenta auto
                                                </p>

                                            </div>

                                        </div>

                                    </td>

                                    <td className="
                                        p-5
                                        lg:p-6
                                        text-base
                                        lg:text-lg
                                        font-medium
                                        text-gray-700
                                    ">
                                        {piesa.producator}
                                    </td>

                                    <td className="p-5 lg:p-6">

                                        <span className="
                                            text-xl
                                            lg:text-2xl
                                            font-black
                                            text-green-600
                                        ">
                                            {piesa.pret} RON
                                        </span>

                                    </td>

                                    <td className="p-5 lg:p-6">

                                        <span
                                            className={`
                                                px-4
                                                py-2
                                                lg:px-5
                                                lg:py-3
                                                rounded-full
                                                text-white
                                                font-bold
                                                text-xs
                                                lg:text-sm
                                                shadow-lg
                                                whitespace-nowrap
                                                ${
                                                    piesa.stoc === 0
                                                    ? "bg-red-500"
                                                    : piesa.stoc < 10
                                                    ? "bg-yellow-500"
                                                    : "bg-green-500"
                                                }
                                            `}
                                        >
                                            {piesa.stoc === 0
                                                ? "Fara stoc"
                                                : `${piesa.stoc} buc`}
                                        </span>

                                    </td>

                                    {role === "client" && (

                                        <td className="p-5 lg:p-6">

                                            <button
                                                onClick={() =>
                                                    comandaPiesa(piesa.id_piesa)
                                                }
                                                disabled={piesa.stoc === 0}
                                                className={`
                                                    px-5
                                                    py-3
                                                    rounded-2xl
                                                    text-white
                                                    shadow-xl
                                                    font-semibold
                                                    transition-all
                                                    duration-300
                                                    hover:scale-105
                                                    text-sm
                                                    lg:text-base
                                                    whitespace-nowrap
                                                    ${
                                                        piesa.stoc === 0
                                                        ? "bg-gray-400"
                                                        : "bg-gradient-to-r from-blue-600 to-indigo-700"
                                                    }
                                                `}
                                            >
                                                Comanda
                                            </button>

                                        </td>

                                    )}

                                    {role === "manager" && (

                                        <td className="p-5 lg:p-6">

                                            <div className="
                                                flex
                                                flex-col
                                                xl:flex-row
                                                gap-3
                                            ">

                                                <button
                                                    onClick={() => editPiesa(piesa)}
                                                    className="
                                                        bg-gradient-to-r
                                                        from-yellow-400
                                                        to-orange-500
                                                        hover:scale-105
                                                        transition-all
                                                        duration-300
                                                        text-white
                                                        px-4
                                                        py-3
                                                        lg:px-5
                                                        rounded-2xl
                                                        shadow-lg
                                                        font-semibold
                                                        text-sm
                                                        lg:text-base
                                                        whitespace-nowrap
                                                    "
                                                >
                                                    ✏️ Editeaza
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        openDeleteConfirm(
                                                            piesa.id_piesa
                                                        )
                                                    }
                                                    className="
                                                        bg-gradient-to-r
                                                        from-red-500
                                                        to-pink-600
                                                        hover:scale-105
                                                        transition-all
                                                        duration-300
                                                        text-white
                                                        px-4
                                                        py-3
                                                        lg:px-5
                                                        rounded-2xl
                                                        shadow-lg
                                                        font-semibold
                                                        text-sm
                                                        lg:text-base
                                                        whitespace-nowrap
                                                    "
                                                >
                                                    🗑 Sterge
                                                </button>

                                            </div>

                                        </td>

                                    )}

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {role === "manager" && (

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

                                {editId
                                    ? "Editeaza Piesa ✏️"
                                    : "Adauga Piesa Noua ⚙️"}

                            </h2>

                            <p className="
                                text-gray-500
                                text-base
                                lg:text-xl
                            ">
                                Completeaza datele piesei auto
                            </p>

                        </div>

                        <div className="
                            hidden
                            sm:flex
                            w-24
                            h-24
                            rounded-3xl
                            bg-gradient-to-br
                            from-orange-500
                            to-red-500
                            items-center
                            justify-center
                            text-5xl
                            text-white
                            shadow-2xl
                        ">
                            🔩
                        </div>

                    </div>

                    <div className="
                        grid
                        grid-cols-1
                        lg:grid-cols-2
                        gap-6
                    ">

                        <input
                            type="text"
                            placeholder="Denumire"
                            value={denumire}
                            onChange={(e) => setDenumire(e.target.value)}
                            className="
                                bg-gray-50
                                border-2
                                border-transparent
                                focus:border-orange-500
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
                            placeholder="Producator"
                            value={producator}
                            onChange={(e) => setProducator(e.target.value)}
                            className="
                                bg-gray-50
                                border-2
                                border-transparent
                                focus:border-orange-500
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
                            placeholder="Pret"
                            value={pret}
                            onChange={(e) => setPret(e.target.value)}
                            className="
                                bg-gray-50
                                border-2
                                border-transparent
                                focus:border-orange-500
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
                            placeholder="Stoc"
                            value={stoc}
                            onChange={(e) => setStoc(e.target.value)}
                            className="
                                bg-gray-50
                                border-2
                                border-transparent
                                focus:border-orange-500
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
                        onClick={
                            editId
                            ? updatePiesa
                            : addPiesa
                        }
                        className="
                            w-full
                            lg:w-auto
                            mt-8
                            bg-gradient-to-r
                            from-orange-500
                            to-red-500
                            hover:scale-[1.02]
                            transition-all
                            duration-300
                            text-white
                            px-8
                            lg:px-10
                            py-4
                            lg:py-5
                            rounded-2xl
                            text-lg
                            lg:text-xl
                            font-bold
                            shadow-2xl
                        "
                    >

                        {editId
                            ? "Salveaza Modificarile"
                            : "Adauga Piesa"}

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
                                Stergere Piesa
                            </h2>

                            <p className="
                                text-gray-600
                                text-base
                                lg:text-xl
                                mb-10
                            ">
                                Esti sigur ca vrei sa stergi aceasta piesa?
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
                                    text-base
                                    lg:text-lg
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
                                    text-base
                                    lg:text-lg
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

export default Piese;