import './globals.css';import type {Metadata} from 'next';
export const metadata:Metadata={title:'Embassy of Algeria in Warsaw | Embassy information',description:'Independent multilingual website concept with consular information and contact details for the Embassy of Algeria in Warsaw.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
