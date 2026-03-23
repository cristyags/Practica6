import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { botonPrimario, chip, tarjeta, textoSuave } from "@/app/lib/estilos"
import { FormularioReserva } from "./formulario"

export default async function PaginaNuevaReserva() {
  const servicios = await prisma.servicio.findMany({
    orderBy: {
      nombre: "asc"
    }
  })

  return (
    <div className="max-w-xl space-y-6">
      <div className="space-y-2">
        <span className={chip}>Nueva reserva</span>
        <div>
          <h1 className="text-2xl font-semibold text-white">Nueva reserva</h1>
          <p className={textoSuave}>
            Crea una reserva y valida automáticamente la disponibilidad.
          </p>
        </div>
      </div>

      {servicios.length === 0 ? (
        <div className={tarjeta}>
          <p className="mb-4 text-sm text-zinc-400">
            Antes de crear una reserva necesitas registrar al menos un servicio.
          </p>
          <Link href="/servicios/nuevo" className={botonPrimario}>
            Crear servicio
          </Link>
        </div>
      ) : (
        <FormularioReserva servicios={servicios} />
      )}
    </div>
  )
}
