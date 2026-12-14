// Sizes a canvas to its box at the device's pixel ratio

export type Screen = { c: CanvasRenderingContext2D; W: number; H: number; D: number }

export function sizeCanvas(cv: HTMLCanvasElement): Screen {
  const r = cv.getBoundingClientRect(), D = devicePixelRatio || 1
  cv.width = Math.max(1, Math.round(r.width * D))
  cv.height = Math.max(1, Math.round(r.height * D))
  return { W: cv.width, H: cv.height, D, c: cv.getContext('2d')! }
}
