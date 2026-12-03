type LogoProps = {
  /** `dark` = white letters for dark UI; `light` = black letters on white */
  variant?: 'dark' | 'light'
}

/** Cropped EUCHIO wordmark from the designed logo asset. */
export function Logo({ variant = 'dark' }: LogoProps) {
  const src = variant === 'light' ? '/brand/logo.png?v=4' : '/brand/logo-dark.png?v=4'

  return (
    <span className="logo">
      <img className="logo-img" src={src} alt="EUCHIO" width={464} height={96} />
    </span>
  )
}
