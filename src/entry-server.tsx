import * as React from "react"
import { renderToString } from "react-dom/server"
import OutsideFilms from "./Site"
import { props } from "./props"

export function render() {
    return renderToString(<OutsideFilms {...props} />)
}
export { props }
export { servicesDefault } from "./Site"
