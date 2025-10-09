import React from "react";
import Root from "../Pages/Root/Root";
import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import AllApp from "../Pages/AllApps/AllApp";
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
        }
    ]
  },
]);
