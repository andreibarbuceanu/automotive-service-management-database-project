import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function Sidebar() {

    const role = localStorage.getItem("role");

    const clientName =
    localStorage.getItem("clientName");

    const [showLogoutConfirm, setShowLogoutConfirm] =
    useState(false);

    const location = useLocation();

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";

    };

    const getLinkClass = (path: string) => {

        return `
            group
            relative
            flex
            items-center
            gap-3
            text-white
            xl:text-[22px]
            text-[18px]
            px-4
            py-3
            rounded-2xl
            transition-all
            duration-300
            overflow-hidden
            whitespace-nowrap
            ${
                location.pathname === path
                ? `
                    bg-gradient-to-r
                    from-blue-500
                    to-cyan-500
                    shadow-[0_10px_30px_rgba(37,99,235,0.45)]
                    font-bold
                    scale-[1.02]
                  `
                : `
                    hover:bg-white/10
                    hover:translate-x-1
                  `
            }
        `;

    };

    return (

        <div className="
            xl:w-[290px]
            lg:w-[250px]
            w-[220px]
            min-h-screen
            bg-gradient-to-b
            from-[#020617]
            via-[#06122e]
            to-[#0b1f4d]
            xl:p-6
            p-4
            flex
            flex-col
            justify-between
            border-r
            border-white/10
            shadow-2xl
            relative
            overflow-hidden
            shrink-0
        ">

            <div className="
                absolute
                top-[-100px]
                left-[-100px]
                w-[220px]
                h-[220px]
                bg-blue-500/20
                rounded-full
                blur-3xl
            " />

            <div className="
                absolute
                bottom-[-120px]
                right-[-120px]
                w-[260px]
                h-[260px]
                bg-cyan-400/10
                rounded-full
                blur-3xl
            " />

            <div className="relative z-10">

                <div className="xl:mb-12 mb-8">

                    <div className="
                        xl:w-20
                        xl:h-20
                        w-16
                        h-16
                        rounded-3xl
                        bg-gradient-to-br
                        from-blue-500
                        to-cyan-400
                        flex
                        items-center
                        justify-center
                        xl:text-5xl
                        text-4xl
                        shadow-2xl
                        xl:mb-6
                        mb-4
                    ">
                        🚗
                    </div>

                    <h1 className="
                        text-white
                        xl:text-5xl
                        text-3xl
                        font-black
                        leading-tight
                        tracking-tight
                    ">
                        Service
                        <br />
                        Auto
                    </h1>

                </div>

                {role === "client" && (

                    <div className="
                        xl:mb-10
                        mb-8
                        bg-white/5
                        border
                        border-white/10
                        rounded-3xl
                        xl:p-5
                        p-4
                        backdrop-blur-md
                    ">

                        <p className="
                            text-blue-200
                            text-xs
                            uppercase
                            tracking-widest
                            mb-3
                        ">
                            Conectat ca
                        </p>

                        <div className="
                            flex
                            items-center
                            gap-3
                        ">

                            <div className="
                                xl:w-12
                                xl:h-12
                                w-10
                                h-10
                                rounded-full
                                bg-gradient-to-br
                                from-blue-500
                                to-cyan-400
                                flex
                                items-center
                                justify-center
                                xl:text-2xl
                                text-xl
                                shadow-lg
                                shrink-0
                            ">
                                👤
                            </div>

                            <div className="min-w-0">

                                <p className="
                                    text-white
                                    xl:text-lg
                                    text-sm
                                    font-bold
                                    truncate
                                ">
                                    {clientName}
                                </p>

                                <p className="
                                    text-gray-400
                                    text-xs
                                ">
                                    Client
                                </p>

                            </div>

                        </div>

                    </div>

                )}

                {role === "manager" && (

                    <div className="
                        xl:mb-10
                        mb-8
                        bg-white/5
                        border
                        border-white/10
                        rounded-3xl
                        xl:p-5
                        p-4
                        backdrop-blur-md
                    ">

                        <p className="
                            text-blue-200
                            text-xs
                            uppercase
                            tracking-widest
                            mb-3
                        ">
                            Conectat ca
                        </p>

                        <div className="
                            bg-gradient-to-r
                            from-blue-500
                            to-cyan-400
                            text-white
                            xl:px-5
                            px-4
                            xl:py-4
                            py-3
                            rounded-2xl
                            inline-flex
                            items-center
                            gap-3
                            font-bold
                            xl:text-lg
                            text-sm
                            shadow-2xl
                            w-full
                            justify-center
                        ">
                            🛠 Manager
                        </div>

                    </div>

                )}

                {role === "manager" && (

                    <div className="flex flex-col gap-3">

                        <Link
                            to="/"
                            className={getLinkClass("/")}
                        >
                            📊 Dashboard
                        </Link>

                        <Link
                            to="/clienti"
                            className={getLinkClass("/clienti")}
                        >
                            👥 Clienti
                        </Link>

                        <Link
                            to="/masini"
                            className={getLinkClass("/masini")}
                        >
                            🚘 Masini
                        </Link>

                        <Link
                            to="/facturi"
                            className={getLinkClass("/facturi")}
                        >
                            🧾 Facturi
                        </Link>

                        <Link
                            to="/piese"
                            className={getLinkClass("/piese")}
                        >
                            🔧 Piese
                        </Link>

                    </div>

                )}

                {role === "client" && (

                    <div className="flex flex-col gap-3">

                        <Link
                            to="/dashboard-client"
                            className={getLinkClass("/dashboard-client")}
                        >
                            📊 Dashboard
                        </Link>

                        <Link
                            to="/masini"
                            className={getLinkClass("/masini")}
                        >
                            🚗 Masinile Mele
                        </Link>

                        <Link
                            to="/facturi"
                            className={getLinkClass("/facturi")}
                        >
                            🧾 Facturile Mele
                        </Link>

                        <Link
                            to="/piese"
                            className={getLinkClass("/piese")}
                        >
                            🔩 Comanda Piese
                        </Link>

                    </div>

                )}

            </div>

            <div className="relative z-10 mt-8">

                <button
                    onClick={() =>
                        setShowLogoutConfirm(true)
                    }
                    className="
                        w-full
                        bg-gradient-to-r
                        from-red-500
                        to-pink-600
                        hover:from-red-600
                        hover:to-pink-700
                        hover:scale-[1.02]
                        text-white
                        xl:text-xl
                        text-lg
                        xl:py-4
                        py-3
                        rounded-2xl
                        transition-all
                        duration-300
                        font-bold
                        shadow-2xl
                    "
                >
                    Logout
                </button>

            </div>

            {showLogoutConfirm && (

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
                        xl:p-10
                        p-6
                        rounded-[35px]
                        shadow-2xl
                        xl:w-[420px]
                        w-full
                        max-w-[420px]
                    ">

                        <div className="
                            xl:w-20
                            xl:h-20
                            w-16
                            h-16
                            mx-auto
                            mb-6
                            rounded-full
                            bg-red-100
                            flex
                            items-center
                            justify-center
                            xl:text-5xl
                            text-4xl
                        ">
                            🔒
                        </div>

                        <h2 className="
                            xl:text-4xl
                            text-3xl
                            font-black
                            mb-4
                            text-center
                            text-[#06122e]
                        ">
                            Logout
                        </h2>

                        <p className="
                            text-gray-500
                            text-center
                            mb-8
                            xl:text-lg
                            text-base
                        ">
                            Esti sigur ca vrei sa te deloghezi?
                        </p>

                        <div className="flex gap-4">

                            <button
                                onClick={() =>
                                    setShowLogoutConfirm(false)
                                }
                                className="
                                    flex-1
                                    bg-gray-200
                                    hover:bg-gray-300
                                    text-black
                                    py-3
                                    rounded-2xl
                                    xl:text-lg
                                    text-base
                                    font-semibold
                                    transition
                                "
                            >
                                Anuleaza
                            </button>

                            <button
                                onClick={logout}
                                className="
                                    flex-1
                                    bg-red-500
                                    hover:bg-red-600
                                    text-white
                                    py-3
                                    rounded-2xl
                                    xl:text-lg
                                    text-base
                                    font-semibold
                                    transition
                                "
                            >
                                Logout
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}

export default Sidebar;