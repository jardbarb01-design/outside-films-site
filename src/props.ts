import content from "./content.json"

const IMG = "https://framerusercontent.com/images/"
export const props: any = { ...(content as any).props }
props.lookPhotos = (props.lookPhotos || []).map((s: string) => ({ image: s.startsWith("http") ? s : IMG + s }))
