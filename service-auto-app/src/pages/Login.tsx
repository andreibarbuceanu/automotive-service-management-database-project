import { useState } from "react";
import api from "../lib/api";
import { MANAGER_PASSWORD, MANAGER_USERNAME } from "../config/env";

function Login() {

    const [isRegister, setIsRegister] = useState(false);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [email, setEmail] = useState("");

    const [nume, setNume] = useState("");
    const [telefon, setTelefon] = useState("");
    const [localitate, setLocalitate] = useState("");

    const [error, setError] = useState("");

    const handleLogin = async () => {

        setError("");

        if(
            username === MANAGER_USERNAME &&
            password === MANAGER_PASSWORD
        ) {

            localStorage.setItem("role", "manager");

            window.location.href = "/";

            return;

        }

        try {

            const response = await api.post(

                "/login-client",

                {
                    email: email,
                    parola: password
                }

            );

            if(response.data) {

                localStorage.setItem("role", "client");

                localStorage.setItem(
                    "clientId",
                    response.data.id_client
                );

                localStorage.setItem(
                    "clientName",
                    response.data.nume
                );

                window.location.href =
                "/dashboard-client";

            } else {

                setError("Date invalide");

            }

        } catch {

            setError("Eroare server");

        }

    };

    const handleRegister = async () => {

        try {

            await api.post(

                "/register",

                {
                    nume,
                    telefon,
                    email,
                    localitate,
                    parola: password
                }

            );

            alert("Cont creat cu succes");

            setIsRegister(false);

        } catch {

            setError("Eroare la inregistrare");

        }

    };

    return (

        <div className="
            min-h-screen
            flex
            items-center
            justify-center
            bg-gradient-to-br
            from-[#020617]
            via-[#06122e]
            to-[#2563eb]
            relative
            overflow-hidden
            p-4
            sm:p-6
        ">

            <div className="
                absolute
                top-[-120px]
                left-[-120px]
                w-[350px]
                h-[350px]
                bg-blue-500/20
                rounded-full
                blur-3xl
            " />

            <div className="
                absolute
                bottom-[-120px]
                right-[-120px]
                w-[400px]
                h-[400px]
                bg-cyan-400/20
                rounded-full
                blur-3xl
            " />

            <div className="
                relative
                bg-white/10
                backdrop-blur-2xl
                border
                border-white/20
                rounded-[28px]
                lg:rounded-[40px]
                shadow-[0_20px_80px_rgba(0,0,0,0.45)]
                w-full
                max-w-[580px]
                overflow-hidden
            ">

                <div className="
                    bg-gradient-to-r
                    from-blue-600
                    to-cyan-500
                    p-6
                    sm:p-8
                    text-white
                    relative
                ">

                    <div className="
                        absolute
                        top-0
                        right-0
                        w-40
                        h-40
                        bg-white/10
                        rounded-full
                        blur-2xl
                    " />

                    <div className="relative z-10">

                        <div className="
                            text-5xl
                            sm:text-6xl
                            lg:text-7xl
                            mb-4
                        ">
                            🚗
                        </div>

                        <h1 className="
                            text-4xl
                            sm:text-5xl
                            lg:text-6xl
                            font-black
                            mb-3
                            break-words
                        ">
                            Service Auto
                        </h1>

                        <p className="
                            text-blue-100
                            text-base
                            sm:text-lg
                            lg:text-xl
                            leading-relaxed
                        ">
                            {isRegister
                                ? "Creeaza-ti contul si acceseaza platforma"
                                : "Platforma inteligenta pentru gestionarea service-ului auto"}
                        </p>

                    </div>

                </div>

                <div className="
                    p-6
                    sm:p-8
                    lg:p-10
                ">

                    {!isRegister && (

                        <div className="space-y-5">

                            <div>

                                <label className="
                                    block
                                    text-gray-700
                                    font-semibold
                                    mb-3
                                    text-base
                                    lg:text-lg
                                ">
                                    Email
                                </label>

                                <input
                                    type="text"
                                    placeholder="Introdu email-ul"
                                    value={username}
                                    onChange={(e) => {

                                        setUsername(e.target.value);
                                        setEmail(e.target.value);

                                    }}
                                    className="
                                        w-full
                                        bg-white/70
                                        border-2
                                        border-gray-200
                                        focus:border-blue-500
                                        focus:ring-4
                                        focus:ring-blue-200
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

                            <div>

                                <label className="
                                    block
                                    text-gray-700
                                    font-semibold
                                    mb-3
                                    text-base
                                    lg:text-lg
                                ">
                                    Parola
                                </label>

                                <input
                                    type="password"
                                    placeholder="Introdu parola"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    className="
                                        w-full
                                        bg-white/70
                                        border-2
                                        border-gray-200
                                        focus:border-blue-500
                                        focus:ring-4
                                        focus:ring-blue-200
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

                    )}

                    {isRegister && (

                        <div className="
                            grid
                            grid-cols-1
                            sm:grid-cols-2
                            gap-5
                        ">

                            <input
                                type="text"
                                placeholder="Nume complet"
                                value={nume}
                                onChange={(e) =>
                                    setNume(e.target.value)
                                }
                                className="
                                    bg-white/70
                                    border-2
                                    border-gray-200
                                    focus:border-blue-500
                                    focus:ring-4
                                    focus:ring-blue-200
                                    outline-none
                                    p-4
                                    rounded-2xl
                                    transition-all
                                "
                            />

                            <input
                                type="text"
                                placeholder="Telefon"
                                value={telefon}
                                onChange={(e) =>
                                    setTelefon(e.target.value)
                                }
                                className="
                                    bg-white/70
                                    border-2
                                    border-gray-200
                                    focus:border-blue-500
                                    focus:ring-4
                                    focus:ring-blue-200
                                    outline-none
                                    p-4
                                    rounded-2xl
                                    transition-all
                                "
                            />

                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                className="
                                    bg-white/70
                                    border-2
                                    border-gray-200
                                    focus:border-blue-500
                                    focus:ring-4
                                    focus:ring-blue-200
                                    outline-none
                                    p-4
                                    rounded-2xl
                                    transition-all
                                "
                            />

                            <input
                                type="text"
                                placeholder="Localitate"
                                value={localitate}
                                onChange={(e) =>
                                    setLocalitate(e.target.value)
                                }
                                className="
                                    bg-white/70
                                    border-2
                                    border-gray-200
                                    focus:border-blue-500
                                    focus:ring-4
                                    focus:ring-blue-200
                                    outline-none
                                    p-4
                                    rounded-2xl
                                    transition-all
                                "
                            />

                            <input
                                type="password"
                                placeholder="Parola"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                className="
                                    sm:col-span-2
                                    bg-white/70
                                    border-2
                                    border-gray-200
                                    focus:border-blue-500
                                    focus:ring-4
                                    focus:ring-blue-200
                                    outline-none
                                    p-4
                                    rounded-2xl
                                    transition-all
                                "
                            />

                        </div>

                    )}

                    {error && (

                        <div className="
                            bg-red-500/10
                            border
                            border-red-400/30
                            text-red-600
                            text-center
                            py-4
                            px-4
                            rounded-2xl
                            mt-6
                            font-semibold
                            text-base
                            lg:text-lg
                            break-words
                        ">
                            {error}
                        </div>

                    )}

                    <button
                        onClick={
                            isRegister
                            ? handleRegister
                            : handleLogin
                        }
                        className="
                            w-full
                            bg-gradient-to-r
                            from-blue-600
                            to-cyan-500
                            hover:from-blue-700
                            hover:to-cyan-600
                            hover:scale-[1.02]
                            transition-all
                            text-white
                            py-4
                            lg:py-5
                            rounded-2xl
                            text-lg
                            sm:text-xl
                            lg:text-2xl
                            font-bold
                            mt-8
                            shadow-2xl
                        "
                    >
                        {isRegister
                            ? "Creeaza Cont"
                            : "Conecteaza-te"}
                    </button>

                    <div className="
                        flex
                        items-center
                        gap-4
                        my-8
                    ">

                        <div className="flex-1 h-[1px] bg-gray-300" />

                        <p className="
                            text-gray-400
                            font-medium
                            text-sm
                            sm:text-base
                            text-center
                        ">
                            Service Auto Platform
                        </p>

                        <div className="flex-1 h-[1px] bg-gray-300" />

                    </div>

                    {!isRegister && (

                        <p
                            onClick={() =>
                                setIsRegister(true)
                            }
                            className="
                                text-blue-600
                                text-center
                                cursor-pointer
                                font-bold
                                text-base
                                lg:text-lg
                                hover:text-blue-800
                                transition
                            "
                        >
                            Nu ai cont? Inregistreaza-te →
                        </p>

                    )}

                    {isRegister && (

                        <p
                            onClick={() =>
                                setIsRegister(false)
                            }
                            className="
                                text-blue-600
                                text-center
                                cursor-pointer
                                font-bold
                                text-base
                                lg:text-lg
                                hover:text-blue-800
                                transition
                            "
                        >
                            ← Ai deja cont? Conecteaza-te
                        </p>

                    )}

                </div>

            </div>

        </div>

    );

}

export default Login;