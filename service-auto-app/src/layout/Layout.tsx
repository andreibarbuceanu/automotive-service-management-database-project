import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {

    return (

        <div className="
            flex
            min-h-screen
            bg-gradient-to-br
            from-gray-100
            via-slate-50
            to-blue-50
            overflow-hidden
        ">

            <Sidebar />

            <div className="
                flex-1
                xl:p-10
                lg:p-8
                md:p-6
                p-4
                overflow-x-hidden
            ">

                <Outlet />

            </div>

        </div>

    );

}

export default Layout;