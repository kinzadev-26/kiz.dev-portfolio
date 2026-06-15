import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";
import tailwindcss from '@tailwindcss/vite'
import { Component } from 'react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@layout": path.resolve(__dirname, "src/layout"),
      "@sections": path.resolve(__dirname, "src/sections"),
      "@/components": path.resolve(__dirname, "src/components"),
    }
  }
});
