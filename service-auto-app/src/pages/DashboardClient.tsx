import { useEffect, useState } from "react";
import api from "../lib/api";

function DashboardClient() {

    const [stats, setStats] = useState<any>({});

    const [ultimaMasina, setUltimaMasina] =
    useState<any>(null);

    const [ultimaFactura, setUltimaFactura] =
    useState<any>(null);

    const [ultimaPiesa, setUltimaPiesa] =
    useState<any>(null);

    const clientName =
    localStorage.getItem("clientName");

    const clientId =
    localStorage.getItem("clientId");

    useEffect(() => {

        api
            .get(
                `/dashboard-client/${clientId}`
            )
            .then((response) => {

                setStats(response.data);

            });

        api
            .get(
                `/ultima-masina/${clientId}`
            )
            .then((response) => {

                setUltimaMasina(response.data);

            });

        api
            .get(
                `/ultima-factura/${clientId}`
            )
            .then((response) => {

                setUltimaFactura(response.data);

            });

        api
            .get(
                `/ultima-piesa/${clientId}`
            )
            .then((response) => {

                setUltimaPiesa(response.data);

            });

    }, []);

    return (

        <div className="space-y-6 lg:space-y-10">

            <div className="
                relative
                overflow-hidden
                bg-gradient-to-br
                from-[#06122e]
                via-[#12357d]
                to-cyan-500
                rounded-[28px]
                lg:rounded-[40px]
                p-6
                sm:p-8
                lg:p-10
                text-white
                shadow-[0_25px_70px_rgba(37,99,235,0.35)]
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
                    bg-cyan-300/10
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

                            Bine ai venit,
                            <br />
                            {clientName}! 👋

                        </h1>

                        <p className="
                            text-blue-100
                            text-lg
                            sm:text-xl
                            lg:text-2xl
                            leading-relaxed
                        ">
                            Urmareste rapid masinile,
                            facturile si activitatea recenta
                            din contul tau.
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
                        🚗
                    </div>

                </div>

            </div>

            <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                2xl:grid-cols-3
                gap-6
                lg:gap-8
            ">

                <div className="
                    relative
                    overflow-hidden
                    bg-gradient-to-br
                    from-green-500
                    to-green-700
                    p-6
                    lg:p-8
                    rounded-[30px]
                    lg:rounded-[35px]
                    shadow-2xl
                    text-white
                    hover:-translate-y-2
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                ">

                    <div className="
                        absolute
                        top-[-30px]
                        right-[-10px]
                        text-[120px]
                        opacity-10
                    ">
                        🚘
                    </div>

                    <div className="relative z-10">

                        <div className="
                            w-16
                            h-16
                            rounded-2xl
                            bg-white/20
                            backdrop-blur-md
                            flex
                            items-center
                            justify-center
                            text-3xl
                            mb-8
                        ">
                            🚗
                        </div>

                        <h2 className="
                            text-xl
                            lg:text-2xl
                            font-semibold
                            mb-4
                        ">
                            Masini
                        </h2>

                        <p className="
                            text-6xl
                            lg:text-7xl
                            font-black
                            leading-none
                        ">
                            {stats.total_masini || 0}
                        </p>

                        <p className="
                            mt-5
                            text-green-100
                            text-base
                            lg:text-lg
                        ">
                            Vehicule inregistrate
                        </p>

                    </div>

                </div>

                <div className="
                    relative
                    overflow-hidden
                    bg-gradient-to-br
                    from-red-500
                    to-pink-600
                    p-6
                    lg:p-8
                    rounded-[30px]
                    lg:rounded-[35px]
                    shadow-2xl
                    text-white
                    hover:-translate-y-2
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                ">

                    <div className="
                        absolute
                        top-[-30px]
                        right-[-10px]
                        text-[120px]
                        opacity-10
                    ">
                        🧾
                    </div>

                    <div className="relative z-10">

                        <div className="
                            w-16
                            h-16
                            rounded-2xl
                            bg-white/20
                            backdrop-blur-md
                            flex
                            items-center
                            justify-center
                            text-3xl
                            mb-8
                        ">
                            💳
                        </div>

                        <h2 className="
                            text-xl
                            lg:text-2xl
                            font-semibold
                            mb-4
                        ">
                            Facturi
                        </h2>

                        <p className="
                            text-6xl
                            lg:text-7xl
                            font-black
                            leading-none
                        ">
                            {stats.total_facturi || 0}
                        </p>

                        <p className="
                            mt-5
                            text-red-100
                            text-base
                            lg:text-lg
                        ">
                            Facturi emise
                        </p>

                    </div>

                </div>

                <div className="
                    relative
                    overflow-hidden
                    bg-gradient-to-br
                    from-yellow-500
                    to-orange-500
                    p-6
                    lg:p-8
                    rounded-[30px]
                    lg:rounded-[35px]
                    shadow-2xl
                    text-white
                    hover:-translate-y-2
                    hover:scale-[1.02]
                    transition-all
                    duration-300
                    sm:col-span-2
                    2xl:col-span-1
                ">

                    <div className="
                        absolute
                        top-[-30px]
                        right-[-10px]
                        text-[120px]
                        opacity-10
                    ">
                        💰
                    </div>

                    <div className="relative z-10">

                        <div className="
                            w-16
                            h-16
                            rounded-2xl
                            bg-white/20
                            backdrop-blur-md
                            flex
                            items-center
                            justify-center
                            text-3xl
                            mb-8
                        ">
                            💵
                        </div>

                        <h2 className="
                            text-xl
                            lg:text-2xl
                            font-semibold
                            mb-4
                        ">
                            Total Cheltuit
                        </h2>

                        <p className="
                            text-4xl
                            lg:text-5xl
                            font-black
                            leading-tight
                            break-words
                        ">
                            {stats.total_cheltuit || 0}
                        </p>

                        <p className="
                            text-2xl
                            lg:text-3xl
                            font-bold
                            mt-2
                        ">
                            RON
                        </p>

                        <p className="
                            mt-5
                            text-yellow-100
                            text-base
                            lg:text-lg
                        ">
                            Servicii si piese auto
                        </p>

                    </div>

                </div>

            </div>

            <div className="
                bg-white
                rounded-[30px]
                lg:rounded-[40px]
                shadow-2xl
                border
                border-gray-100
                overflow-hidden
            ">

                <div className="
                    bg-[#06122e]
                    text-white
                    p-6
                    lg:p-10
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
                            Activitate Recenta 📊
                        </h2>

                        <p className="
                            text-gray-300
                            text-base
                            lg:text-xl
                        ">
                            Ultimele informatii importante din contul tau
                        </p>

                    </div>

                    <div className="
                        hidden
                        md:block
                        text-6xl
                        lg:text-7xl
                    ">
                        ⚡
                    </div>

                </div>

                <div className="
                    p-6
                    lg:p-10
                    grid
                    grid-cols-1
                    xl:grid-cols-3
                    gap-6
                    lg:gap-8
                ">

                    <div className="
                        relative
                        overflow-hidden
                        bg-gradient-to-br
                        from-green-500
                        via-green-600
                        to-green-800
                        rounded-[30px]
                        lg:rounded-[35px]
                        p-6
                        lg:p-8
                        text-white
                        shadow-2xl
                        hover:-translate-y-2
                        hover:scale-[1.02]
                        transition
                        duration-300
                    ">

                        <div className="
                            absolute
                            top-[-40px]
                            right-[-20px]
                            text-[140px]
                            opacity-10
                        ">
                            🚘
                        </div>

                        <div className="
                            w-16
                            h-16
                            rounded-2xl
                            bg-white/20
                            backdrop-blur-md
                            flex
                            items-center
                            justify-center
                            text-3xl
                            mb-8
                        ">
                            🚗
                        </div>

                        <p className="
                            text-green-100
                            text-base
                            lg:text-lg
                            mb-2
                        ">
                            Ultima masina adaugata
                        </p>

                        {ultimaMasina ? (

                            <>

                                <h3 className="
                                    text-4xl
                                    lg:text-5xl
                                    font-black
                                    mb-3
                                    leading-tight
                                    break-words
                                ">
                                    {ultimaMasina.marca}
                                </h3>

                                <p className="
                                    text-xl
                                    lg:text-2xl
                                    font-semibold
                                    mb-6
                                    break-words
                                ">
                                    {ultimaMasina.model}
                                </p>

                                <div className="
                                    inline-flex
                                    items-center
                                    gap-2
                                    bg-white/20
                                    px-4
                                    py-2
                                    rounded-2xl
                                    text-base
                                    lg:text-lg
                                    font-semibold
                                    break-all
                                ">
                                    📍
                                    {ultimaMasina.nr_inmatriculare}
                                </div>

                            </>

                        ) : (

                            <p className="text-green-100 text-lg">
                                Nu exista masini adaugate
                            </p>

                        )}

                    </div>

                    <div className="
                        relative
                        overflow-hidden
                        bg-gradient-to-br
                        from-red-500
                        via-pink-500
                        to-pink-700
                        rounded-[30px]
                        lg:rounded-[35px]
                        p-6
                        lg:p-8
                        text-white
                        shadow-2xl
                        hover:-translate-y-2
                        hover:scale-[1.02]
                        transition
                        duration-300
                    ">

                        <div className="
                            absolute
                            top-[-40px]
                            right-[-20px]
                            text-[140px]
                            opacity-10
                        ">
                            🧾
                        </div>

                        <div className="
                            w-16
                            h-16
                            rounded-2xl
                            bg-white/20
                            backdrop-blur-md
                            flex
                            items-center
                            justify-center
                            text-3xl
                            mb-8
                        ">
                            💳
                        </div>

                        <p className="
                            text-red-100
                            text-base
                            lg:text-lg
                            mb-2
                        ">
                            Ultima factura emisa
                        </p>

                        {ultimaFactura ? (

                            <>

                                <h3 className="
                                    text-4xl
                                    lg:text-5xl
                                    font-black
                                    leading-tight
                                    mb-2
                                    break-words
                                ">
                                    {ultimaFactura.valoare_totala}
                                </h3>

                                <p className="
                                    text-2xl
                                    lg:text-3xl
                                    font-bold
                                    mb-6
                                ">
                                    RON
                                </p>

                                <div className="space-y-3">

                                    <div className="
                                        inline-flex
                                        items-center
                                        gap-2
                                        bg-white/20
                                        px-4
                                        py-2
                                        rounded-2xl
                                        text-base
                                        lg:text-lg
                                        font-semibold
                                    ">
                                        💳
                                        {ultimaFactura.metoda_plata}
                                    </div>

                                    <p className="
                                        text-red-100
                                        text-base
                                        lg:text-lg
                                    ">
                                        {ultimaFactura.data_emitere?.split("T")[0]}
                                    </p>

                                </div>

                            </>

                        ) : (

                            <p className="text-red-100 text-lg">
                                Nu exista facturi
                            </p>

                        )}

                    </div>

                    <div className="
                        relative
                        overflow-hidden
                        bg-gradient-to-br
                        from-yellow-500
                        via-orange-500
                        to-orange-600
                        rounded-[30px]
                        lg:rounded-[35px]
                        p-6
                        lg:p-8
                        text-white
                        shadow-2xl
                        hover:-translate-y-2
                        hover:scale-[1.02]
                        transition
                        duration-300
                    ">

                        <div className="
                            absolute
                            top-[-40px]
                            right-[-20px]
                            text-[140px]
                            opacity-10
                        ">
                            🔧
                        </div>

                        <div className="
                            w-16
                            h-16
                            rounded-2xl
                            bg-white/20
                            backdrop-blur-md
                            flex
                            items-center
                            justify-center
                            text-3xl
                            mb-8
                        ">
                            ⚙️
                        </div>

                        <p className="
                            text-yellow-100
                            text-base
                            lg:text-lg
                            mb-2
                        ">
                            Ultima piesa comandata
                        </p>

                        {ultimaPiesa ? (

                            <>

                                <h3 className="
                                    text-3xl
                                    lg:text-4xl
                                    font-black
                                    mb-4
                                    leading-tight
                                    break-words
                                ">
                                    {ultimaPiesa.denumire}
                                </h3>

                                <p className="
                                    text-xl
                                    lg:text-2xl
                                    font-semibold
                                    mb-6
                                    break-words
                                ">
                                    {ultimaPiesa.producator}
                                </p>

                                <div className="
                                    inline-flex
                                    items-center
                                    gap-2
                                    bg-white/20
                                    px-4
                                    py-2
                                    rounded-2xl
                                    text-base
                                    lg:text-lg
                                    font-semibold
                                    break-all
                                ">
                                    💵
                                    {ultimaPiesa.pret} RON
                                </div>

                            </>

                        ) : (

                            <p className="text-yellow-100 text-lg">
                                Nu exista piese comandate
                            </p>

                        )}

                    </div>

                </div>

            </div>

        </div>

    );

}

export default DashboardClient;