import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { BotonEliminarServicio } from "./boton-eliminar"
import { botonPrimario, chip, tarjeta, textoMuySuave, textoSuave } from "@/app/lib/estilos"

export default async function PaginaServicios() {
  const servicios = await prisma.servicio.findMany({
    orderBy: {
      createdAt: "desc"
    },
    include: {
      _count: {
        select: {
          reservas: true
        }
      }
    }
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <span className={chip}>Servicios</span>
          <div>
            <h1 className="text-2xl font-semibold text-white">Servicios</h1>
            <p className={textoSuave}>Administra los servicios disponibles.</p>
          </div>
        </div>
        <Link href="/servicios/nuevo" className={botonPrimario}>
          Agregar servicio
        </Link>
      </div>

      {servicios.length === 0 ? (
        <div className={tarjeta}>
          <p className={textoSuave}>No hay servicios registrados.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {servicios.map((servicio) => (
            <li
              key={servicio.id}
              className={`${tarjeta} flex flex-col gap-4 md:flex-row md:items-start md:justify-between`}
            >
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-white">{servicio.nombre}</h2>
                {servicio.descripcion ? (
                  <p className={textoSuave}>{servicio.descripcion}</p>
                ) : (
                  <p className={textoMuySuave}>Sin descripción.</p>
                )}
                <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1">
                    {servicio.duracion} min
                  </span>
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1">
                    {servicio._count.reservas} reservas
                  </span>
                </div>
              </div>
              <BotonEliminarServicio id={servicio.id} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
