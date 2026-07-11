import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Layout from "./layout/Layout";

import Dashboard from "./pages/Dashboard";
import DashboardClient from "./pages/DashboardClient";
import Clienti from "./pages/Clienti";
import Masini from "./pages/Masini";
import Facturi from "./pages/Facturi";
import Piese from "./pages/Piese";
import Login from "./pages/Login";

function App() {

  const role = localStorage.getItem("role");

  return (

    <BrowserRouter>

      <Routes>

        {!role ? (

          <Route
            path="*"
            element={<Login />}
          />

        ) : (

          <Route path="/" element={<Layout />}>

            {role === "manager" && (
              <Route
                index
                element={<Dashboard />}
              />
            )}

            {role === "client" && (
              <Route
                index
                element={<DashboardClient />}
              />
            )}

            {role === "manager" && (
              <Route
                path="clienti"
                element={<Clienti />}
              />
            )}

            <Route
              path="masini"
              element={<Masini />}
            />

            <Route
              path="facturi"
              element={<Facturi />}
            />

            <Route
              path="piese"
              element={<Piese />}
            />

            <Route
              path="dashboard-client"
              element={<DashboardClient />}
            />

            <Route
              path="*"
              element={
                <Navigate
                  to="/"
                />
              }
            />

          </Route>

        )}

      </Routes>

    </BrowserRouter>

  );

}

export default App;