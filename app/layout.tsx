import './globals.css';import type {Metadata} from 'next';
export const metadata:Metadata={title:'Algerian Embassy Warsaw | Unofficial redesign',description:'Unofficial multilingual design concept for the Embassy of Algeria in Warsaw.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html><body>{children}</body></html>}
