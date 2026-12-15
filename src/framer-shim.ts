// Minimal stand-ins for the Framer runtime so the component runs as a normal React app.
export const RenderTarget = { canvas: "CANVAS", preview: "PREVIEW", export: "EXPORT", thumbnail: "THUMBNAIL", current: () => "PREVIEW" }
export const ControlType: any = new Proxy({}, { get: (_t, k) => String(k) })
export function addPropertyControls(_c: any, _p: any) {}
