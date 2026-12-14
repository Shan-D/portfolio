import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { HomePage } from "../pages/HomePage";
import { AboutPage } from "../pages/AboutPage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { CustomCursor } from "../components/layout/CustomCursor";
import { FluidCursorTrail } from "../components/FluidCursorTrail";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/about",
    Component: AboutPage,
  },
  {
    path: "/projects/supply-management",
    element: <Navigate to="/projects/supply-management-system" replace />,
  },
  {
    path: "/projects/vat-invoice-generator",
    element: <Navigate to="/projects/vat-fuel-tax-invoice-generator" replace />,
  },
  {
    path: "/projects/:slug",
    Component: ProjectDetailPage,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);

export function App() {
  return (
    <>
      <FluidCursorTrail />
      <CustomCursor />
      <RouterProvider router={router} />
    </>
  );
}
