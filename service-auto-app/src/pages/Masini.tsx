import { useEffect, useState } from "react";
import api from "../lib/api";

function Masini() {

  const [masini, setMasini] = useState<any[]>([]);

  const [clienti, setClienti] = useState<any[]>([]);

  const [search, setSearch] = useState("");

  const [criteriuCautare, setCriteriuCautare] =
  useState("marca");

  const [idClient, setIdClient] = useState("");

  const [nrInmatriculare, setNrInmatriculare] = useState("");
  const [marca, setMarca] = useState("");
  const [model, setModel] = useState("");
  const [anFabricatie, setAnFabricatie] = useState("");

  const [editId, setEditId] =
  useState<number | null>(null);

  const [showConfirm, setShowConfirm] =
  useState(false);

  const [masinaToDelete, setMasinaToDelete] =
  useState<number | null>(null);

  const role = localStorage.getItem("role");

  const clientId = localStorage.getItem("clientId");

  useEffect(() => {

    getMasini();

    if(role === "manager") {

      getClienti();

    }

  }, []);

  const getMasini = () => {

    api
      .get("/masini", {

        params: {

          role: localStorage.getItem("role"),

          clientId: localStorage.getItem("clientId")

        }

      })
      .then((response) => {

        setMasini(response.data);

      });

  };

  const getClienti = () => {

    api
      .get("/clienti")
      .then((response) => {

        setClienti(response.data);

      });

  };

  const addMasina = () => {

    api.post(

      "/masini",

      {
        id_client:
          role === "client"
          ? clientId
          : idClient,

        nr_inmatriculare: nrInmatriculare,
        marca: marca,
        model: model,
        an_fabricatie: anFabricatie
      }

    )
    .then(() => {

      getMasini();

      setIdClient("");
      setNrInmatriculare("");
      setMarca("");
      setModel("");
      setAnFabricatie("");

    });

  };

  const editMasina = (masina: any) => {

    setEditId(masina.id_masina);

    setIdClient(String(masina.id_client));

    setNrInmatriculare(masina.nr_inmatriculare);

    setMarca(masina.marca);

    setModel(masina.model);

    setAnFabricatie(String(masina.an_fabricatie));

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });

  };

  const updateMasina = () => {

    api.put(

      `/masini/${editId}`,

      {
        id_client:
          role === "client"
          ? clientId
          : idClient,

        nr_inmatriculare: nrInmatriculare,
        marca: marca,
        model: model,
        an_fabricatie: anFabricatie
      }

    )
    .then(() => {

      getMasini();

      setEditId(null);

      setIdClient("");
      setNrInmatriculare("");
      setMarca("");
      setModel("");
      setAnFabricatie("");

    });

  };

  const openDeleteConfirm = (id: number) => {

    setMasinaToDelete(id);

    setShowConfirm(true);

  };

  const confirmDelete = () => {

    api
      .delete(`/masini/${masinaToDelete}`)
      .then(() => {

        getMasini();

        setShowConfirm(false);

        setMasinaToDelete(null);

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
          to-emerald-600
          rounded-[28px]
          lg:rounded-[38px]
          p-6
          sm:p-8
          lg:p-10
          text-white
          shadow-[0_25px_70px_rgba(16,185,129,0.35)]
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
          bg-emerald-300/10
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
                ? "Masinile Mele 🚗"
                : "Gestionare Masini 🚘"}

            </h1>

            <p className="
              text-green-100
              text-base
              sm:text-lg
              lg:text-2xl
              max-w-2xl
              leading-relaxed
            ">

              {role === "client"
                ? "Administreaza rapid vehiculele tale si verifica toate datele importante."
                : "Gestioneaza rapid vehiculele si proprietarii acestora."}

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
                🚘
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
            transition
            duration-300
          ">

            <p className="
              text-green-100
              text-base
              lg:text-lg
              mb-2
            ">
              Total masini
            </p>

            <h3 className="
              text-5xl
              lg:text-6xl
              font-black
            ">
              {masini.length}
            </h3>

          </div>

        </div>

      </div>

      <div className="
        bg-white
        rounded-[28px]
        lg:rounded-[32px]
        shadow-2xl
        border
        border-gray-100
        p-5
        lg:p-6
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
              Cautare Vehicule 🔎
            </h2>

            <p className="
              text-gray-500
              text-base
              lg:text-lg
            ">
              Gaseste rapid masinile dupa marca, model sau numar
            </p>

          </div>

          <div className="
            flex
            flex-col
            lg:flex-row
            gap-4
            flex-1
            w-full
          ">

            <select
              value={criteriuCautare}
              onChange={(e) =>
                setCriteriuCautare(e.target.value)
              }
              className="
                w-full
                lg:w-[280px]
                border-2
                border-transparent
                bg-gray-50
                focus:border-green-500
                outline-none
                p-4
                lg:p-5
                rounded-2xl
                text-base
                lg:text-lg
                transition-all
              "
            >

              <option value="marca">
                Cauta dupa Marca
              </option>

              <option value="model">
                Cauta dupa Model
              </option>

              <option value="nr">
                Cauta dupa Nr. Inmatriculare
              </option>

            </select>

            <input
              type="text"
              placeholder="Introdu valoarea cautata..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                flex-1
                w-full
                bg-gray-50
                border-2
                border-transparent
                focus:border-green-500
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
              mb-2
            ">
              Lista Masini 🚗
            </h2>

            <p className="
              text-gray-300
              text-base
              lg:text-xl
            ">
              Vizualizeaza si administreaza vehiculele existente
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

          <table className="w-full min-w-[950px]">

            <thead className="bg-gray-100">

              <tr>

                {role === "manager" && (

                  <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                    Proprietar
                  </th>

                )}

                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                  Marca
                </th>

                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                  Model
                </th>

                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                  Nr. Inmatriculare
                </th>

                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                  An Fabricatie
                </th>

                <th className="p-5 lg:p-6 text-left text-base lg:text-lg font-bold text-gray-700">
                  Actiuni
                </th>

              </tr>

            </thead>

            <tbody>

              {masini
              .filter((masina) => {

                if(criteriuCautare === "marca") {

                  return masina.marca
                    .toLowerCase()
                    .includes(search.toLowerCase());

                }

                if(criteriuCautare === "model") {

                  return masina.model
                    .toLowerCase()
                    .includes(search.toLowerCase());

                }

                if(criteriuCautare === "nr") {

                  return masina.nr_inmatriculare
                    .toLowerCase()
                    .includes(search.toLowerCase());

                }

                return true;

              })
              .map((masina) => (

                <tr
                  key={masina.id_masina}
                  className="
                    border-b
                    hover:bg-green-50/40
                    transition-all
                    duration-300
                  "
                >

                  {role === "manager" && (

                    <td className="p-5 lg:p-6">

                      <div className="flex items-center gap-4">

                        <div className="
                          w-12
                          h-12
                          lg:w-14
                          lg:h-14
                          rounded-2xl
                          bg-gradient-to-br
                          from-blue-500
                          to-indigo-700
                          flex
                          items-center
                          justify-center
                          text-white
                          text-xl
                          lg:text-2xl
                          shadow-lg
                          shrink-0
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
                            {masina.proprietar}
                          </p>

                          <p className="
                            text-sm
                            lg:text-base
                            text-gray-500
                          ">
                            Proprietar vehicul
                          </p>

                        </div>

                      </div>

                    </td>

                  )}

                  <td className="p-5 lg:p-6">

                    <span className="
                      bg-green-100
                      text-green-700
                      px-4
                      py-2
                      rounded-full
                      font-bold
                      text-sm
                      lg:text-base
                    ">
                      {masina.marca}
                    </span>

                  </td>

                  <td className="
                    p-5
                    lg:p-6
                    text-base
                    lg:text-lg
                    font-semibold
                    text-[#06122e]
                  ">
                    {masina.model}
                  </td>

                  <td className="
                    p-5
                    lg:p-6
                    text-base
                    lg:text-lg
                    font-medium
                  ">
                    {masina.nr_inmatriculare}
                  </td>

                  <td className="
                    p-5
                    lg:p-6
                    text-base
                    lg:text-lg
                  ">
                    {masina.an_fabricatie}
                  </td>

                  <td className="p-5 lg:p-6">

                    <div className="
                        flex
                        flex-col
                        md:flex-row
                        gap-3
                        w-full
                    ">

                        {role === "manager" && (

                        <button
                            onClick={() => editMasina(masina)}
                            className="
                            flex-1
                            bg-gradient-to-r
                            from-yellow-400
                            to-orange-500
                            hover:scale-105
                            transition-all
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

                        )}

                        <button
                        onClick={() =>
                            openDeleteConfirm(masina.id_masina)
                        }
                        className="
                            flex-1
                            bg-gradient-to-r
                            from-red-500
                            to-pink-600
                            hover:scale-105
                            transition-all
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
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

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
                ? "Editeaza Masina ✏️"
                : "Adauga Masina Noua 🚘"}

            </h2>

            <p className="
              text-gray-500
              text-base
              lg:text-xl
            ">
              Completeaza datele vehiculului
            </p>

          </div>

          <div className="
            hidden
            sm:flex
            w-24
            h-24
            rounded-3xl
            bg-gradient-to-br
            from-green-500
            to-emerald-700
            items-center
            justify-center
            text-5xl
            text-white
            shadow-2xl
          ">
            🚗
          </div>

        </div>

        <div className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
        ">

          {role === "manager" && (

            <select
              value={idClient}
              onChange={(e) => setIdClient(e.target.value)}
              className="
                bg-gray-50
                border-2
                border-transparent
                focus:border-green-500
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

              <option value="">
                Selecteaza Client
              </option>

              {clienti.map((client) => (

                <option
                  key={client.id_client}
                  value={client.id_client}
                >
                  {client.nume}
                </option>

              ))}

            </select>

          )}

          <input
            type="text"
            placeholder="Nr. Inmatriculare"
            value={nrInmatriculare}
            onChange={(e) => setNrInmatriculare(e.target.value)}
            className="
              bg-gray-50
              border-2
              border-transparent
              focus:border-green-500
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
            placeholder="Marca"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            className="
              bg-gray-50
              border-2
              border-transparent
              focus:border-green-500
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
            placeholder="Model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="
              bg-gray-50
              border-2
              border-transparent
              focus:border-green-500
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
            placeholder="An Fabricatie"
            value={anFabricatie}
            onChange={(e) => setAnFabricatie(e.target.value)}
            className="
              bg-gray-50
              border-2
              border-transparent
              focus:border-green-500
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
            ? updateMasina
            : addMasina
          }
          className="
            w-full
            lg:w-auto
            mt-8
            bg-gradient-to-r
            from-green-500
            to-emerald-700
            hover:scale-[1.02]
            transition-all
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
            : "Adauga Masina"}

        </button>

      </div>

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
                Stergere Masina
              </h2>

              <p className="
                text-gray-600
                text-base
                lg:text-xl
                mb-10
              ">
                Esti sigur ca vrei sa stergi aceasta masina?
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

export default Masini;