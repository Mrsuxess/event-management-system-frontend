import { useAuth } from "../../context/AuthContext";

function Navbar() {

    const { user } = useAuth();

    return (

        <div className="bg-white h-20 shadow flex justify-between items-center px-8">

            <h2 className="text-2xl font-bold">

                Dashboard

            </h2>

            <div>

                Welcome,

                <span className="font-bold ml-2">

                    {user?.name}

                </span>

            </div>

        </div>

    );

}

export default Navbar;