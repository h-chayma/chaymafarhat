import Link from 'next/link'

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner"><div><Link href="/" className="footer-brand">chayma<span>.</span>farhat</Link><p>Thoughtfully built, from idea to interface.</p></div><div className="footer-links"><a href="https://github.com/h-chayma" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/chayma-farhat" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:contact@chaymafarhat.com">Email ↗</a></div><span className="footer-copy">© {new Date().getFullYear()} CHAYMA FARHAT · TUNISIA</span></div></footer>
}
