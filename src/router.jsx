import { createBrowserRouter } from "react-router-dom";
import Login from "./assets/components/login/Login";
import Register from "./assets/components/register/Register";
import Home from "./assets/components/Home/Home";
import Contact from "./assets/components/contact/Contact";
import MainLayout from "./assets/layout/MainLayout";
import DashboardLayout from "./assets/layout/DashboardLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "Login",
        element: <Login />,
      },

      {
        path: "Contact",
        element: <Contact />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  {
    path:'admin',
    element:<DashboardLayout />,
    children:[
        {
            index:true,
            element:<h2>This IS Home Page</h2>
        },
        {
            path:"report",
            element:<h2>This Is Report Page</h2>
        }
    ]
  }
]);
export default router;
