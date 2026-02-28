import { useMemo } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FilterPage from "../pages/FilterPage";
import regionData from "../data/indonesia_regions.json";
import type { RegionData } from "../types/region";

// Extract data and cast type
const MOCK_DATA: RegionData = regionData as RegionData;
const loader = async () => MOCK_DATA;

export default function Router() {
  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          path: "/",
          element: <FilterPage />,
          loader: loader,
        },
      ]),
    [],
  );

  return <RouterProvider router={router} />;
}
