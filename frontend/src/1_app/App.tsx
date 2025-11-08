/**
* Frontend application entry point.
*
* This module mounts the React application into the DOM and connects the router. It does not contain any
* business logic—only bootstrap code.
*/
import "~shared/assets/styles/ResetStyles.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";

import { Router } from "~processes/Router";

// Mounts the root React tree to the element with id="root". Uses React StrictMode
// and the router from `~processes/Router`.
createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<RouterProvider router={Router} />
	</StrictMode>,
);
