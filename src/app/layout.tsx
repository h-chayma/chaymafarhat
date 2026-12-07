import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google'
import '../styles/globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const sans = Space_Grotesk({ subsets:['latin'], variable:'--font-space', display:'swap' })
const mono = IBM_Plex_Mono({ subsets:['latin'], weight:['400','500'], variable:'--font-plex', display:'swap' })
export const metadata: Metadata = { metadataBase:new URL('https://www.chaymafarhat.com'), title:{default:'Chayma Farhat | Full-Stack Developer', template:'%s | Chayma Farhat'}, description:'Full-stack developer building thoughtful web and mobile applications, APIs, and digital experiences.', openGraph:{title:'Chayma Farhat | Full-Stack Developer',description:'Thoughtful digital products, from interface to infrastructure.',images:['/images/og-image.jpg'],type:'website'} }
export const viewport: Viewport = {themeColor:'#e8eef0', colorScheme:'light'}
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" className={`bg-background ${sans.variable} ${mono.variable}`}><body className="font-sans"><a href="#main-content" className="skip-link">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></body></html>}
