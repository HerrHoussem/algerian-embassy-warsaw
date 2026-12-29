import {notFound} from 'next/navigation';import {locales} from '../../lib/content';
export default async function Layout({children,params}:{children:React.ReactNode,params:Promise<{locale:string}>}){const {locale}=await params;if(!locales.includes(locale as any))notFound();return children}
