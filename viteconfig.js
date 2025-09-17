import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './'
})

import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";


/**
* Single-file React + Bootstrap SPA demo
* - Uses React Router for /, /products, /products/:id
* - Consumes Fake Store API via Axios
* - Implements Navbar + Footer as persistent layout components
* - All code is contained in one file for easy copy-paste into a fresh React app
*
* To use in a real project:
* 1) create-react-app/vite + react-router-dom + axios
* 2) Drop these components into /src, or split into files as noted in comments
*/


// --- Utility: Dynamically inject Bootstrap CDN so the preview renders correctly ---
function useBootstrapCDN() {
useEffect(() => {
const cssId = "bootstrap-css-cdn";
const jsId = "bootstrap-js-cdn";


if (!document.getElementById(cssId)) {
const link = document.createElement("link");
link.id = cssId;
link.rel = "stylesheet";
link.href = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
document.head.appendChild(link);
}


if (!document.getElementById(jsId)) {
const script = document.createElement("script");
script.id = jsId;
script.src = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js";
script.defer = true;
document.body.appendChild(script);
}
}, []);
}