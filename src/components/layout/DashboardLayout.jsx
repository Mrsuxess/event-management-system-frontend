import Sidebar from "./Sidebar";
import Navbar from "./Navbar";



function DashboardLayout({ children }) {

    return (

        <div className="flex min-h-screen bg-slate-100">

            <Sidebar />

            <div className="flex-1">

                <Navbar />

                <div className="p-8">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default DashboardLayout;