import Link from 'next/link'

export function Header() {
  return <header className="site-header"><div className="shell header-inner">
    <Link href="/" className="brand" aria-label="Chayma Farhat home"><span className="brand-mark">cf<span>.</span></span><span className="brand-name">CHAYMA FARHAT<span>INDEPENDENT DEVELOPER</span></span></Link>
    <nav aria-label="Main navigation" className="nav-links"><Link href="/work">Work</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav>
    <Link className="header-cta" href="/contact">Let’s talk <span>↗</span></Link>
  </div></header>
}
