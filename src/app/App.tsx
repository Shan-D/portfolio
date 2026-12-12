import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from "../pages/HomePage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { PointerSpotlight } from "../components/layout/PointerSpotlight";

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
  return (
    <>
      <PointerSpotlight />
      <RouterProvider router={router} />
    </>
  );
}
