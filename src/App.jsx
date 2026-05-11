import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Signup from "./Pages/Signup";
import BrowseDoctors from "./Pages/Patient/BrowseDoctors";
import MyAppointments from "./Pages/Patient/MyAppointments";
import AdminOverview from "./Pages/Admin/overview";
import ManageDoctors from "./Pages/Admin/manageDrs";
import ManageSlots from "./Pages/Admin/manageSlots";
import Profile from "./Pages/Patient/Profile";
import DoctorDetails from "./Pages/Patient/DoctorDetails";
import Appointments from "./Pages/Admin/Appointments";
import DoctorSchedule from "./Pages/Doctor/DoctorSchedule";
import DoctorProfile from "./Pages/Doctor/DoctorProfile";

export default function App() {

  const routes = createBrowserRouter(
    [
      {
        index: true,
        element: <Navigate to={"/home"}></Navigate>
      },
      {
        path: "/home",
        element: <Home></Home>
      },
      {
        path: "/signup",
        element: <Signup></Signup>
      },
      {
        path: "/login",
        element: <Login></Login>
      },
      {
        path: "/patient",
        element: <Navigate to={"/patient/profile"}></Navigate>
      },
      {
        path: "/patient/browsedoctors",
        element: <BrowseDoctors></BrowseDoctors>
      },
      {
        path: "/patient/profile",
        element: <Profile></Profile>
      },
      {
        path: "/patient/myappointments",
        element: <MyAppointments></MyAppointments>
      },
      {
        path: "/doctor",
        element: <Navigate to={"/doctor/profile"}></Navigate>
      },
      {
        path: "/doctor/schedule",
        element: <DoctorSchedule></DoctorSchedule>
      },
      {
        path: "/doctor/profile",
        element: <DoctorProfile></DoctorProfile>
      },
      {
        path: "/admin",
        element: <Navigate to={"/admin/overview"}></Navigate>
      },
      {
        path: "/admin/manageslots",
        element: <ManageSlots></ManageSlots>
      },
      {
        path: "/admin/overview",
        element: <AdminOverview></AdminOverview>
      },
      {
        path: "/admin/managedoctors",
        element: <ManageDoctors></ManageDoctors>
      },
      {
        path: "/admin/appointments",
        element: <Appointments></Appointments>
      }
    ])


  return (<>

    <RouterProvider router={routes}></RouterProvider>

  </>
  )
}
