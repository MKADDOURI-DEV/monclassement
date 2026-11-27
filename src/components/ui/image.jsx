import * as React from "react"

/**
 * Site image. Every picture is served locally from /public/images, so this
 * renders a plain <img>: lazy-loaded and decoded off the main thread unless
 * the caller asks otherwise (the home hero loads eagerly). Sizing and
 * cropping come from the caller's classes (e.g. `h-full w-full object-cover`).
 */
const Image = React.forwardRef(({ src, alt = "", loading = "lazy", decoding = "async", ...props }, ref) => (
  <img ref={ref} src={src || undefined} alt={alt} loading={loading} decoding={decoding} {...props} />
))
Image.displayName = "Image"

export { Image }
