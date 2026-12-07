import Link from 'next/link'

export function HomeHero() {
  return <section className="home-hero shell">
    <div className="hero-topline"><span><span className="status-dot"/> FULL-STACK DEVELOPER / TUNISIA</span><span>DEVELOPMENT + STRATEGY</span></div>
    <div className="hero-title-block"><p className="hero-intro">Hello, I’m</p><h1>Chayma <span>Farhat</span><i>.</i></h1><div className="hero-title-caption"><span>FULL-STACK DEVELOPER<br/> & DIGITAL STRATEGIST</span><span>BUILDING FOR<br/> REAL LIFE ↘</span></div></div>
    <div className="hero-bottom-row"><div className="hero-manifesto"><span className="section-kicker">A LITTLE ABOUT MY WORK</span><h2>Ideas, engineered<br/><span>for real life.</span></h2></div><div className="hero-summary"><p>I’m Chayma Farhat. I build complete digital products—from thoughtful interfaces to the systems behind them.</p><div className="hero-actions"><Link className="button button-primary" href="/work">Explore my work <span>↗</span></Link><Link className="text-link" href="/about">More about me <span>↗</span></Link></div></div><div className="hero-signature" aria-hidden="true"><span>CF / STUDIO NOTES</span><strong>{'{ ideas →'}<br/>{'  impact }'}</strong><small>THOUGHTFULLY BUILT<br/>FROM IDEA TO INTERFACE</small></div></div>
  </section>
}
