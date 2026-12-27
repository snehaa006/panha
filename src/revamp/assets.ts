const files = import.meta.glob<string>('./assets/*.webp', { eager: true, import: 'default' })

/** `art('kite')` → URL of `assets/kite.webp`. */
export function art(name: string): string {
  const url = files[`./assets/${name}.webp`]
  if (!url) throw new Error(`Missing artwork: ${name}`)
  return url
}

/** The four repaints of a scene, cycled to make the brushwork shimmer. */
export const frames = (name: string) => [1, 2, 3, 4].map((frame) => art(`${name}-${frame}`))
