import Link from 'next/link'

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <div className="footer-main"><span className="section-kicker">THE END IS A GOOD PLACE TO BEGIN</span><Link href="mailto:contact@chaymafarhat.com" className="footer-email">Say hello <span>↗</span></Link><p>Thoughtfully built, from idea to interface.</p></div>
    <div className="footer-side"><span className="footer-label">FIND ME ELSEWHERE</span><div className="footer-links"><a href="https://github.com/h-chayma" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/chayma-farhat" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:contact@chaymafarhat.com">Email ↗</a></div></div>
    <div className="footer-copy"><Link href="/" className="footer-brand">chayma<span>.</span>farhat</Link><span>© {new Date().getFullYear()} CHAYMA FARHAT · TUNISIA</span><a href="#main-content">BACK TO TOP ↑</a></div>
  </div></footer>
}
