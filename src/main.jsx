import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";

import React, { StrictMode } from "react";
import ReactDOM, { createRoot } from "react-dom/client";
import Home from "./pages/Home";
import Register from "./pages/register/Register";
import RootLayOut from "./layout/RootLayOut";
import AuthProvider from "./context/AuthProvider";
import SignIn from "./signin/SignIn";
import JobDetails from "./jobDetails/JobDetails";
import PrivateRoute from "./routes/PrivateRoute";
import JobApply from "./jobApply/JobApply";
import MyApplications from "./myApplications/MyApplications";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayOut></RootLayOut>,
    children: [
      { index: true, Component: Home },
      {
        path:'/jobs/:id',
        Component:JobDetails,
        loader:({params})=>fetch(`http://localhost:3000/jobs/${params.id}`)
      },
      {
path:'jobapply/:id',
element:<PrivateRoute><JobApply></JobApply></PrivateRoute>

      },
      {
path:'myapplications',
element:<PrivateRoute><MyApplications></MyApplications></PrivateRoute>
      },
      { path: "register", Component: Register },
      { path: "signin", Component: SignIn },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
