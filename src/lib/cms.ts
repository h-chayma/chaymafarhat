import { createCms } from 'v0-cms'
import config from '../../v0-cms.config'

export const cms = createCms({ config })
export async function getProjects() {
  const projects = await cms.getEntries('projects')
  return projects.sort((a, b) => b.data.date.localeCompare(a.data.date))
}
