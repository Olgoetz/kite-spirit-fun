import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Move-Spirit-Fun 2027 – Ocean Edition",
    short_name: "Move Spirit Fun",
    description:
      "Kitesurfen, Yoga und Fitness vom 09.05. – 15.05.2027 in Soma Bay (Ägypten) mit Michaela Süßbauer und Katja Frank",
    start_url: "/",
    display: "standalone",
    background_color: "#fff",
    theme_color: "#fff",
    lang: "de-DE",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
