import { useEffect, useState } from "react";
import api from "../lib/api";

function Dashboard() {

  const [stats, setStats] = useState<any>({});
  const [piese, setPiese] = useState<any[]>([]);
  const [topClienti, setTopClienti] = useState<any[]>([]);

  useEffect(() => {

    api
      .get("/dashboard")
      .then((response) => {

        setStats(response.data);

      });

    api
      .get("/piese-stoc-mic")
      .then((response) => {

        setPiese(response.data);

      });

    api
      .get("/top-clienti")
      .then((response) => {

        setTopClienti(response.data);

      });

  }, []);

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
              Panou Principal
              <br />
              Manager 🛠️
            </h1>

            <p className="
              text-blue-100
              text-lg
              sm:text-xl
              lg:text-2xl
              leading-relaxed
            ">
              Monitorizeaza rapid clientii,
              facturile, veniturile si stocurile
              service-ului auto.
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
                📊
              </span>

            </div>

          </div>

        </div>

      </div>

      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        2xl:grid-cols-4
        gap-6
        lg:gap-8
      ">

        <div className="
          bg-gradient-to-br
          from-blue-500
          to-indigo-700
          rounded-[28px]
          lg:rounded-[30px]
          p-6
          lg:p-8
          text-white
          shadow-2xl
          hover:scale-[1.02]
          transition-all
          duration-300
        ">

          <div className="
            flex
            items-start
            justify-between
            gap-4
            mb-8
          ">

            <div className="min-w-0">

              <p className="
                text-blue-100
                text-base
                lg:text-lg
                mb-2
              ">
                Total Clienti
              </p>

              <h2 className="
                text-5xl
                lg:text-6xl
                font-black
                break-words
              ">
                {stats.total_clienti || 0}
              </h2>

            </div>

            <div className="
              min-w-[72px]
              w-[72px]
              h-[72px]
              rounded-3xl
              bg-white/15
              flex
              items-center
              justify-center
              text-4xl
              lg:text-5xl
              backdrop-blur-xl
              shrink-0
            ">
              👥
            </div>

          </div>

          <p className="
            text-blue-100
            text-base
            lg:text-lg
          ">
            Clienti inregistrati
          </p>

        </div>

        <div className="
          bg-gradient-to-br
          from-green-500
          to-emerald-700
          rounded-[28px]
          lg:rounded-[30px]
          p-6
          lg:p-8
          text-white
          shadow-2xl
          hover:scale-[1.02]
          transition-all
          duration-300
        ">

          <div className="
            flex
            items-start
            justify-between
            gap-4
            mb-8
          ">

            <div className="min-w-0">

              <p className="
                text-green-100
                text-base
                lg:text-lg
                mb-2
              ">
                Total Masini
              </p>

              <h2 className="
                text-5xl
                lg:text-6xl
                font-black
                break-words
              ">
                {stats.total_masini || 0}
              </h2>

            </div>

            <div className="
              min-w-[72px]
              w-[72px]
              h-[72px]
              rounded-3xl
              bg-white/15
              flex
              items-center
              justify-center
              text-4xl
              lg:text-5xl
              backdrop-blur-xl
              shrink-0
            ">
              🚗
            </div>

          </div>

          <p className="
            text-green-100
            text-base
            lg:text-lg
          ">
            Vehicule existente
          </p>

        </div>

        <div className="
          bg-gradient-to-br
          from-red-500
          to-pink-700
          rounded-[28px]
          lg:rounded-[30px]
          p-6
          lg:p-8
          text-white
          shadow-2xl
          hover:scale-[1.02]
          transition-all
          duration-300
        ">

          <div className="
            flex
            items-start
            justify-between
            gap-4
            mb-8
          ">

            <div className="min-w-0">

              <p className="
                text-red-100
                text-base
                lg:text-lg
                mb-2
              ">
                Total Facturi
              </p>

              <h2 className="
                text-5xl
                lg:text-6xl
                font-black
                break-words
              ">
                {stats.total_facturi || 0}
              </h2>

            </div>

            <div className="
              min-w-[72px]
              w-[72px]
              h-[72px]
              rounded-3xl
              bg-white/15
              flex
              items-center
              justify-center
              text-4xl
              lg:text-5xl
              backdrop-blur-xl
              shrink-0
            ">
              🧾
            </div>

          </div>

          <p className="
            text-red-100
            text-base
            lg:text-lg
          ">
            Facturi generate
          </p>

        </div>

        <div className="
          bg-gradient-to-br
          from-yellow-500
          to-orange-600
          rounded-[28px]
          lg:rounded-[30px]
          p-6
          lg:p-8
          text-white
          shadow-2xl
          hover:scale-[1.02]
          transition-all
          duration-300
        ">

          <div className="
            flex
            items-start
            justify-between
            gap-4
            mb-8
          ">

            <div className="min-w-0">

              <p className="
                text-yellow-100
                text-base
                lg:text-lg
                mb-2
              ">
                Venit Total
              </p>

              <h2 className="
                text-4xl
                lg:text-5xl
                font-black
                break-words
                leading-tight
              ">
                {stats.venit_total || 0}
              </h2>

              <p className="
                text-xl
                lg:text-2xl
                font-bold
                mt-2
              ">
                RON
              </p>

            </div>

            <div className="
              min-w-[72px]
              w-[72px]
              h-[72px]
              rounded-3xl
              bg-white/15
              flex
              items-center
              justify-center
              text-4xl
              lg:text-5xl
              backdrop-blur-xl
              shrink-0
            ">
              💰
            </div>

          </div>

          <p className="
            text-yellow-100
            text-base
            lg:text-lg
          ">
            Venit total generat
          </p>

        </div>

      </div>

      <div className="
        grid
        grid-cols-1
        2xl:grid-cols-2
        gap-6
        lg:gap-8
      ">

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
                mb-2
              ">
                Top Clienti 🏆
              </h2>

              <p className="
                text-gray-300
                text-base
                lg:text-xl
              ">
                Clientii cu cele mai mari cheltuieli
              </p>

            </div>

            <div className="
              hidden
              md:block
              text-6xl
              lg:text-7xl
            ">
              💎
            </div>

          </div>

          <div className="p-4 lg:p-6">

            {topClienti.map((client, index) => (

              <div
                key={index}
                className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-5
                  p-5
                  lg:p-6
                  mb-4
                  rounded-3xl
                  bg-gray-50
                  hover:bg-blue-50
                  transition-all
                  duration-300
                "
              >

                <div className="
                  flex
                  items-center
                  gap-4
                  min-w-0
                ">

                  <div
                    className={`
                      w-14
                      h-14
                      lg:w-16
                      lg:h-16
                      rounded-2xl
                      flex
                      items-center
                      justify-center
                      text-white
                      font-black
                      text-xl
                      lg:text-2xl
                      shadow-xl
                      shrink-0
                      ${
                        index === 0
                        ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                        : index === 1
                        ? "bg-gradient-to-br from-gray-400 to-gray-600"
                        : "bg-gradient-to-br from-orange-400 to-red-500"
                      }
                    `}
                  >
                    {index + 1}
                  </div>

                  <div className="min-w-0">

                    <h3 className="
                      text-xl
                      lg:text-2xl
                      font-black
                      text-[#06122e]
                      break-words
                    ">
                      {client.nume}
                    </h3>

                    <p className="
                      text-gray-500
                      text-base
                      lg:text-lg
                    ">
                      {client.total_facturi} facturi
                    </p>

                  </div>

                </div>

                <div className="
                  sm:text-right
                  break-words
                ">

                  <p className="
                    text-2xl
                    lg:text-3xl
                    font-black
                    text-green-600
                  ">
                    {client.total_cheltuit} RON
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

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
                mb-2
              ">
                Stoc Mic ⚠️
              </h2>

              <p className="
                text-gray-300
                text-base
                lg:text-xl
              ">
                Produse care necesita reaprovizionare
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

            <table className="w-full min-w-[650px]">

              <thead className="bg-gray-100">

                <tr>

                  <th className="p-6 text-left text-lg font-bold text-gray-700">
                    Piesa
                  </th>

                  <th className="p-6 text-left text-lg font-bold text-gray-700">
                    Producator
                  </th>

                  <th className="p-6 text-left text-lg font-bold text-gray-700">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {piese.map((piesa, index) => (

                  <tr
                    key={index}
                    className="
                      border-b
                      hover:bg-orange-50
                      transition-all
                      duration-300
                    "
                  >

                    <td className="p-6">

                      <div className="flex items-center gap-4">

                        <div className="
                          w-14
                          h-14
                          rounded-2xl
                          bg-gradient-to-br
                          from-orange-400
                          to-red-500
                          flex
                          items-center
                          justify-center
                          text-white
                          text-2xl
                          shadow-lg
                          shrink-0
                        ">
                          ⚙️
                        </div>

                        <div className="min-w-0">

                          <p className="
                            text-lg
                            lg:text-xl
                            font-bold
                            text-[#06122e]
                            break-words
                          ">
                            {piesa.denumire}
                          </p>

                          <p className="text-gray-500">
                            Componenta auto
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
                      {piesa.producator}
                    </td>

                    <td className="p-6">

                      <span
                        className={`
                          px-5
                          py-3
                          rounded-full
                          text-white
                          font-bold
                          text-sm
                          shadow-lg
                          inline-block
                          min-w-[110px]
                          text-center
                          whitespace-nowrap
                          ${
                            piesa.stoc === 0
                            ? "bg-red-600"
                            : piesa.stoc < 5
                            ? "bg-orange-500"
                            : "bg-yellow-500"
                          }
                        `}
                      >
                        {piesa.stoc === 0
                          ? "EPUIZAT"
                          : `${piesa.stoc} buc`}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;