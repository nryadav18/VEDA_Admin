import React from "react";
import { Navigate } from "react-router-dom";


// Dashboard

import DashboardFinal from "../Dashboardfolder/rootdashbord.js";
import SecondDashboard from "../Dashboardfolder/secondrootdashboard.js"

// Import Authentication pages
import Login from "../Pages/Authentication/Login";
import ForgetPasswordPage from "../Pages/Authentication/ForgetPassword";
import Logout from "../Pages/Authentication/Logout";
import Register from "../Pages/Authentication/Register";

import Login1 from "../Pages/AuthenticationPages/Login";
import Register1 from "../Pages/AuthenticationPages/Register";
import RecoverPassword from "../Pages/AuthenticationPages/RecoverPassword";
import LockScreen from "../Pages/AuthenticationPages/LockScreen";

import Maintenance from "../Pages/Utility/Maintenance-Page";
import ComingSoon from "../Pages/Utility/ComingSoon-Page";
import Error404 from "../Pages/Utility/Error404-Page";
import Error500 from "../Pages/Utility/Error500-Page";

// Import UIElement Pages
import ParentComponent from "../Pages/Forms/ParentComponent.js";
// Import Forms

import FormValidations from "../Pages/Forms/FormValidations";
import AddFaculty from "../Pages/Forms/AddFacultyAdmin.js";
import AddStudent from "../Pages/Forms/AddStudentAdmin.js";
import EditStudent from "../Pages/Forms/EditStudent.js";
import StudentAdminCards from "../Pages/UiElements/StudentAdminCards.jsx";

import Departments from "../Pages/Forms/Departments.js";
import FacultyAdminCards from "../Pages/UiElements/FacultyAdminCards.jsx";
import EditFaculty from "../Pages/Forms/EditFacutly.js";
import EditEvent from "../Pages/Forms/Events/EditEvent.js";
import EditDepartment from "../Pages/Forms/Departments/EditDepartment.js";
import DepartmentCards from "../Pages/UiElements/DepartmentCards.jsx";
import EventCards from "../Pages/UiElements/EventCards.jsx";
import ComingSoon1 from "../Pages/Coming/ComingSoon.jsx";
const authProtectedRoutes = [


  // Forms page
  { path: "/vedaadmin/AddEvent", component: <FormValidations /> },
  { path: "/vedaadmin/parent", component: <ParentComponent /> },
  { path: "/vedaadmin/AddDepartments", component: <Departments /> },
  { path: "/vedaadmin/AddFaculty", component: <AddFaculty /> },
  { path: "/vedaadmin/AddStudent", component: <AddStudent /> },
  { path: "/vedaadmin/EditStudent", component: <EditStudent /> },
  { path: "/vedaadmin/ViewStudent", component: <StudentAdminCards /> },
  { path: "/vedaadmin/ViewFaculty", component: <FacultyAdminCards /> },
  { path: "/vedaadmin/ViewEvents", component: <EventCards /> },
  { path: "/vedaadmin/ViewDepartments", component: <DepartmentCards /> },
  { path: "/vedaadmin/EditFaculty", component: <EditFaculty /> },
  { path: "/vedaadmin/EditEvent", component: <EditEvent /> },
  { path: "/vedaadmin/EditDepartment", component: <EditDepartment /> },
  { path: "/vedaadmin/dashboard", component: <DashboardFinal /> },
  { path: "/vedaadmin/Users", component: <SecondDashboard /> },
  

  {
    path: "",
    exact: true,
    component: <Navigate to="/vedaadmin/dashboard" />,
  },
];

const publicRoutes = [

  // Authentication Page
  { path: "/vedaadmin/logout", component: <Logout /> },
  { path: "/vedaadmin/login", component: <Login /> },
  { path: "/forgot-password", component: <ForgetPasswordPage /> },
  { path: "/register", component: <Register /> },

  // Authentication Inner Pages
  { path: "/vedaadmin/auth-login", component: <Login1 /> },
  { path: "/vedaadmin/auth-register", component: <Register1 /> },
  { path: "/auth-recoverpw", component: <RecoverPassword /> },
  { path: "/auth-lock-screen", component: <LockScreen /> },

  // Utility Pages
  { path: "*", component: <Error404 /> },
  { path: "/pages-500", component: <Error500 /> },
  { path: "/pages-maintenance", component: <Maintenance /> },
  { path: "/pages-comingsoon", component: <ComingSoon /> },
];

export { authProtectedRoutes, publicRoutes };
