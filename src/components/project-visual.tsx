import Image from 'next/image'

export function ProjectVisual({title, image, priority = false}: {title:string; image?:string; priority?:boolean}) {
  return <div className="project-visual"><div className="visual-bar"><span className="visual-dots"><i/><i/><i/></span><span>{title.toLowerCase().replaceAll(' ', '-')} / project preview</span><span>↗</span></div>{image ? <div className="visual-image"><Image src={image} alt={`${title} application screenshot`} fill sizes="(max-width: 768px) 100vw, 60vw" priority={priority} className="project-image" /></div> : <div className="visual-empty">PROJECT PREVIEW</div>}</div>
}
