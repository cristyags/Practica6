import Link from "next/link"
import { prisma } from "@/lib/prisma"
import {
  botonPrimario,
  botonSecundario,
  chip,
  tarjeta,
  textoSuave,
  textoMuySuave
} from "@/app/lib/estilos"

export default async function PaginaInicio() {
  const [totalServicios, totalReservas, pendientes, confirmadas] = await Promise.all([
    prisma.servicio.count(),
    prisma.reserva.count(),
    prisma.reserva.count({ where: { estado: "pendiente" } }),
    prisma.reserva.count({ where: { estado: "confirmada" } })
  ])

  return (
    <div className="space-y-8">
      <section className={`${tarjeta} overflow-hidden`}>
        <div className="space-y-4">
          <span className={chip}>Vista general</span>
          <div className="space-y-2">
            <h1 className="text-4xl font-semibold tracking-tight text-white">Bienvenido</h1>
            <p className={`${textoSuave} max-w-2xl`}>
              
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/servicios/nuevo" className={botonPrimario}>
              Nuevo servicio
            </Link>
            <Link href="/reservas/nueva" className={botonSecundario}>
              Nueva reserva
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className={tarjeta}>
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Servicios</p>
          <p className="mt-3 text-4xl font-semibold text-white">{totalServicios}</p>
          <p className={`${textoMuySuave} mt-2`}>Catálogo activo de citas disponibles.</p>
        </div>
        <div className={tarjeta}>
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Reservas</p>
          <p className="mt-3 text-4xl font-semibold text-white">{totalReservas}</p>
          <p className={`${textoMuySuave} mt-2`}>Total de citas registradas en el sistema.</p>
        </div>
        <div className={tarjeta}>
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Pendientes</p>
          <p className="mt-3 text-4xl font-semibold text-white">{pendientes}</p>
          <p className={`${textoMuySuave} mt-2`}>Reservas esperando confirmación.</p>
        </div>
        <div className={tarjeta}>
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Confirmadas</p>
          <p className="mt-3 text-4xl font-semibold text-white">{confirmadas}</p>
          <p className={`${textoMuySuave} mt-2`}>Citas listas para atenderse.</p>
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <Link href="/servicios" className={botonSecundario}>
          Ver servicios
        </Link>
        <Link href="/reservas" className={botonSecundario}>
          Ver reservas
        </Link>
      </section>
    </div>
  )
}
