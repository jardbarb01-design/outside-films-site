import * as React from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import OutsideFilms from "./Site"
import { props } from "./props"

const el = document.getElementById("root")!
const app = <OutsideFilms {...props} />
if (el.hasChildNodes()) hydrateRoot(el, app)
else createRoot(el).render(app)
