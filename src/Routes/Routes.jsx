import React from "react";
import Root from "../Pages/Root/Root";
import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home/Home";
import AllApp from "../Pages/AllApps/AllApp";
import Installed from "../Pages/Installation/Installed";
import AppDetails from "../Pages/AppDetails/AppDetails";
import ErrorPage from "../Pages/Error/ErrorPage";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
        {
            index: true,
            path: "/",
            loader: () => fetch('/AppData.json'),
            Component: Home
        },
        {
            path: '/app',
            loader: () => fetch('/AppData.json'),
            Component: AllApp
        },
        {
          path: '/installed',
          Component: Installed
        },
        {
          path: '/appdetails/:id',
          loader: () => fetch('/AppData.json'),
          Component: AppDetails
        },
        {
          path: "*",
          Component: ErrorPage
        }
    ]
  }
]);
