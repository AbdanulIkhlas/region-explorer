import React, { useMemo } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FilterLayout from "../components/FilterLayout";
import regionData from "../data/indonesia_regions.json";
import type { RegionData } from "../types/region";

// Extract data and cast type
const MOCK_DATA: RegionData = regionData as RegionData;
const loader = async () => MOCK_DATA;

export default function FilterPage() {
  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          path: "/",
          element: <FilterLayout />,
          loader: loader,
        },
      ]),
    [],
  );

  return <RouterProvider router={router} />;
}
