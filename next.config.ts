import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Esta app es 100% datos dinámicos por usuario (SQLite local) sin contenido
  // estático que valga la pena pre-renderizar, así que no usamos Cache Components.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
