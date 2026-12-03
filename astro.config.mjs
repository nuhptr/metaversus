/**
 * Astro configuration for the Metaversus landing page.
 * Wires the Tailwind CSS v4 Vite plugin for zero-config CSS compilation.
 */
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
    vite: {
        plugins: [tailwindcss()],
    },
});
