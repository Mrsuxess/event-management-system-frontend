import Dashboard from "../pages/dashboard/Dashboard";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import CreateEvent from "../pages/events/CreateEvent";

export default [

    {

        path:"/login",

        element:<Login/>

    },

    {

        path:"/register",

        element:<Register/>

    },

    {

        path:"/dashboard",

        element:<Dashboard/>,

        protected:true

    },

    {

        path:"/events/create",

        element:<CreateEvent/>,

        protected:true

    }

];