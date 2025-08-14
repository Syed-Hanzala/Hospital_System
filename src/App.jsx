import Navbar from "./Navbar";
import {createBrowserRouter,RouterProvider
} from "react-router-dom";
import Home from "./components/Home";
import Appointment from "./components/Appointment";
import Doctors from "./components/Doctors";
import Login from "./components/Login";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/appointment",
      element: <Appointment />,
    },
    {
      path: "/doctors",
      element: <Doctors />,
    },
    {
      path: "/Login",
      element: <Login />,
    },
  ]);

  return (
    <>
      <Navbar />
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
