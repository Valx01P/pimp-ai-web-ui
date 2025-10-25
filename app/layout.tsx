import type { Metadata } from "next"
import "./globals.css"


export const metadata: Metadata = {
  title: "Pimp.AI",
  description: "Create AI Influencers for pure profit",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className='antialiased'>
        {children}
      </body>
    </html>
  )
}
