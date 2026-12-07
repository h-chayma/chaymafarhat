import Link from 'next/link'

export function HomeHero() {
  return <section className="home-hero shell">
    <div className="hero-copy-new">
      <div className="hero-topline"><span><span className="status-dot"/> FULL-STACK DEVELOPER / TUNISIA</span></div>
      <p className="hero-intro">Hello, I’m</p>
      <h1>Chayma Farhat<span className="accent">.</span></h1>
      <p className="hero-role">Full-stack developer <span>&</span> digital strategist</p>
      <p className="hero-description-new">I’m Chayma Farhat. I build complete digital products—from thoughtful interfaces to the systems behind them.</p>
      <div className="hero-actions"><Link className="button button-primary" href="/work">Explore my work <span>↗</span></Link><Link className="text-link" href="/about">More about me <span>↗</span></Link></div>
      <div className="hero-footnote"><span>DEVELOPMENT + STRATEGY</span><span>BUILDING FOR REAL LIFE ↘</span></div>
    </div>
    <div className="intro-window">
      <div className="window-bar"><span className="window-dots" aria-hidden="true"><i/><i/><i/></span><span>chayma / studio notes</span><span aria-hidden="true">↗</span></div>
      <div className="window-body"><span className="window-label">A LITTLE ABOUT MY WORK</span><div className="window-heading">Ideas, engineered<br/><span>for real life.</span></div><div className="window-divider"/><div className="window-line"><span>01 /</span><span>Thoughtful interfaces</span></div><div className="window-line"><span>02 /</span><span>Systems behind the screen</span></div><div className="window-line"><span>03 /</span><span>From idea to interface</span></div></div>
      <div className="window-bottom"><span><i/> THOUGHTFULLY BUILT</span><span>CF / STUDIO NOTES</span></div>
    </div>
  </section>
}
