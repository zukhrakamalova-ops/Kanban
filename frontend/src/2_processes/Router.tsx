import { lazy } from "react";
import { createBrowserRouter } from "react-router";

import { asyncImportLoader } from "~shared/helpers/async";

/**
* Lazy-loading route configuration.
* Uses `asyncImportLoader` for more reliable dynamic imports.
*/

const IndexPage = lazy(() => asyncImportLoader(() =>
	import("~pages/index/Index")));


/** Application router configuration used by `RouterProvider`. */

export const Router = createBrowserRouter([
	{
		path: "/",
		element: <IndexPage />,
	},
]);
