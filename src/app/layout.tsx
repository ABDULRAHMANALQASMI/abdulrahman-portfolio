import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Abdulrahman Al-Qasmi | Geology · GIS · Data · Design',
  description: 'The bilingual portfolio of Abdulrahman Mohammed Al-Qasmi, an Omani geologist and mud logger with interests in GIS, data, design and photography.',
  applicationName: 'AQ. Portfolio',
  keywords: ['Abdulrahman Al-Qasmi', 'Geology', 'Mud Logging', 'GIS', 'Data Analysis', 'Graphic Design', 'Oman', 'عبدالرحمن القاسمي'],
  authors: [{ name: 'Abdulrahman Mohammed Al-Qasmi' }],
  robots: { index:true, follow:true },
};
export const viewport: Viewport = {width:'device-width',initialScale:1,themeColor:'#20201f'};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
