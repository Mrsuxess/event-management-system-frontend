import { useState } from "react";

import { login } from "../../services/auth";

import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { errorAlert } from "../../utils/alerts";
import { successAlert } from "../../utils/alerts";
import { Link } from "react-router-dom";


function Login(){

    const auth = useAuth();
    const navigate = useNavigate();

    const[email,setEmail]=useState("");

    const[password,setPassword]=useState("");

    const[loading,setLoading]=useState(false);


    async function handleLogin(e){

        e.preventDefault();

        try{

            setLoading(true);

            const response=await login({

                email,

                password

            });

            auth.login(response.data.user, response.data.token);

            // alert("Login Successful!");
            await successAlert("Welcome back!");

            console.log(response.data);

//             const user = response.data.user;

// if (user.role === "admin") {
//     navigate("/admin/dashboard");
// } else if (user.role === "vendor") {
//     navigate("/vendor/dashboard");
// } else {
//     navigate("/dashboard");
// }

navigate("/dashboard");

        }

        catch(error){

            console.log(error.response);

            errorAlert("Invalid email or password.");


        }

        finally{

            setLoading(false);

        }

    }

    return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

<div className="w-full max-w-md">

<Card>

<h1 className="text-4xl font-bold text-center text-blue-600">

EventHub

</h1>

<p className="text-center text-gray-500 mb-8">

Welcome Back 👋

</p>

<form onSubmit={handleLogin}>

<Input

label="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

placeholder="Email"

/>

<Input

label="Password"

type="password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

placeholder="Password"

/>

<Button type="submit">

{

loading?

"Logging in..."

:

"Login"

}

</Button>

</form>

<p className="text-center mt-6">

                    You don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-blue-600 font-semibold"
                    >
                        Register
                    </Link>

                </p>

</Card>

</div>

</div>

    );

}

export default Login;