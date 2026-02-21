import './globals.css'
import { Toaster } from '@/components/ui/toaster'

export const metadata = {
  title: 'AI Reply Pro - Respuestas con IA para tu Negocio',
  description: 'Asistente de respuestas con IA para pequeños negocios locales. Genera respuestas profesionales para WhatsApp, Instagram y Facebook.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
