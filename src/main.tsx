import * as React from "react"
import { createRoot } from "react-dom/client"
import OutsideFilms from "./Site"
import content from "./content.json"

const IMG = "https://framerusercontent.com/images/"
const props: any = { ...(content as any).props }
props.lookPhotos = (props.lookPhotos || []).map((s: string) => ({ image: s.startsWith("http") ? s : IMG + s }))

createRoot(document.getElementById("root")!).render(<OutsideFilms {...props} />)
