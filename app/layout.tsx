import type { Metadata } from "next"
import "./globals.css"
import { Nav } from "./components/nav"

export const metadata: Metadata = {
  title: "Panel de reservas",
  description: "Gestión de citas y servicios"
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scheme-dark">
      <body className="bg-black text-zinc-50 antialiased">
        <Nav />
        <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
      </body>
    </html>
  )
}
