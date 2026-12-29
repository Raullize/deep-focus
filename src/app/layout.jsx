import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '../hooks/useLanguage'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata = {
  title: 'DeepFocus | Pomodoro Timer',
  description: 'Um temporizador Pomodoro calmo e preciso para sessões de foco profundo.',
  applicationName: 'DeepFocus',
  icons: {
    icon: '/logos/logo.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <head>
        <meta name="theme-color" content="#0f1115" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} bg-canvas font-sans text-ink antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
