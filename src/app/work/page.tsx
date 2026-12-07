import { getProjects } from '@/lib/cms'
import { ProjectExplorer } from '@/components/project-explorer'
import type { Metadata } from 'next'
export const metadata: Metadata = {title:'Work', description:'Explore Chayma Farhat’s web, mobile and API projects.'}
export default async function WorkPage(){const projects=await getProjects(); return <div className="shell page-section"><div className="page-heading"><span className="section-kicker">THE PROJECT INDEX / SELECTED & EXPERIMENTAL</span><h1>Things I’ve built<span className="accent">.</span></h1><p>Applications, experiments, and digital experiences—each made with a purpose.</p></div><ProjectExplorer projects={projects}/></div>}
