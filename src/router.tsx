import { createBrowserRouter } from "react-router";
import MainLayout from "./Layouts/MainLayout";
import ArtistLayout from "./Layouts/ArtistLayout";
import ArtistHub from "./Pages/ArtistHub";
import Pictures from "./Pages/Pictures";
import AllPicture from "./Pages/AllPictures";
import WondersOfTheWorldLayout from "./Layouts/WondersOfTheWorldLayout";
import Heops from "./Pages/heops";
import GardensSemiramis from "./GardensSemiramis";
import Zeus from "./Pages/Zeus";
import TempleArtemis from "./Pages/TempleArtemis";
import Mausoleum from "./Mausoleum";
import ColossusRhodes from "./ColossusRhodes";
import LighthouseAlexandria from "./Pages/LighthouseAlexandria";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <p>Page not found</p>,
    children: [
      {
        index: true,
        // element:
      },
      {
        path: "artist",
        element: <ArtistLayout />,
        children: [
          { index: true, element: <ArtistHub /> },
          { path: "pictures", element: <Pictures /> },
          { path: "allpicture", element: <AllPicture /> },
        ],
      },
      {
        path: "wonder",
        element: <WondersOfTheWorldLayout />,
        children: [
          { index: true, element: <Heops /> },
          { path: "GardensSemiramis", element: <GardensSemiramis /> },
          { path: "Zeus", element: <Zeus /> },
          { path: "TempleArtemis", element: <TempleArtemis /> },
          { path: "Mausoleum", element: <Mausoleum /> },
          { path: "ColossusRhodes", element: <ColossusRhodes /> },
          { path: "LighthouseAlexandria", element: <LighthouseAlexandria /> },
        ],
      },
    ],
  },
]);
