import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from "../pages/HomePage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";
import { NotFoundPage } from "../pages/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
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
  return <RouterProvider router={router} />;
}
