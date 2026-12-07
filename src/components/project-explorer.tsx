'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ProjectVisual } from './project-visual'

type Project = {slug:string; data:{title:string; description:string; images:string[]; tags:string[]; category:string; date:string}}
const filters = ['All', 'Web', 'Mobile', 'API', 'Education', 'Business'] as const
function matches(project:Project, filter:string) {
 if(filter === 'All') return true
 if(filter === 'Education') return project.data.tags.some(tag => /education|quiz|learning|school/i.test(tag)) || /teacher|education|school|quiz|newton|bthub/i.test(project.data.title)
 if(filter === 'Business') return /management|business|tracking|fleet|real estate/i.test([...project.data.tags, project.data.title].join(' '))
 return project.data.category.toLowerCase() === filter.toLowerCase()
}
export function ProjectExplorer({projects}:{projects:Project[]}) {
 const [filter,setFilter] = useState<string>('All')
 const shown = projects.filter(p => matches(p, filter))
 return <><div className="filter-bar"><div className="filters" aria-label="Filter projects">{filters.map(f => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div><span>{shown.length} PROJECT{shown.length === 1 ? '' : 'S'}</span></div><div className="explorer-grid">{shown.map(p => <article className="explorer-project" key={p.slug}><Link href={`/work/${p.slug}`}><ProjectVisual title={p.data.title} image={p.data.images[1] || p.data.images[0]}/></Link><div className="explorer-info"><div><span className="section-kicker">{p.data.category.toUpperCase()} / {p.data.date.slice(0,4)}</span><h2><Link href={`/work/${p.slug}`}>{p.data.title}</Link></h2></div><Link href={`/work/${p.slug}`} aria-label={`View ${p.data.title}`}>↗</Link></div><p>{p.data.description}</p><div className="tag-list">{p.data.tags.slice(0,3).map(t => <span key={t}>{t}</span>)}</div></article>)}</div>{shown.length === 0 && <p>No projects in this category yet.</p>}</>
}
