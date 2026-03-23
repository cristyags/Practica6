"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const enlaces = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/servicios", etiqueta: "Servicios" },
  { href: "/reservas", etiqueta: "Reservas" }
]

export function Nav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/90 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div>
          <span className="block text-xs uppercase tracking-[0.3em] text-zinc-500">
            Cristina guillen
          </span>
          <span className="text-sm font-semibold tracking-wide text-white">
            Panel de reservas
          </span>
        </div>
        <nav className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 p-1">
          {enlaces.map((enlace) => {
            const activo =
              enlace.href === "/" ? pathname === enlace.href : pathname.startsWith(enlace.href)

            return (
              <Link
                key={enlace.href}
                href={enlace.href}
                className={
                  activo
                    ? "rounded-full bg-white px-4 py-2 text-sm font-semibold text-black"
                    : "rounded-full px-4 py-2 text-sm text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
                }
              >
                {enlace.etiqueta}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
