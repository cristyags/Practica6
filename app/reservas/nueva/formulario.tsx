"use client"

import type { Servicio } from "@prisma/client"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { crearReserva } from "@/app/actions/reservas"
import { botonPrimario, input, label, tarjeta } from "@/app/lib/estilos"

const estadoInicial = {
  errores: {} as Record<string, string[] | undefined>,
  mensaje: ""
}

function BotonEnviar() {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending} className={botonPrimario}>
      {pending ? "Guardando..." : "Confirmar reserva"}
    </button>
  )
}

export function FormularioReserva({ servicios }: { servicios: Servicio[] }) {
  const [estado, accion] = useActionState(crearReserva, estadoInicial)

  return (
    <form action={accion} className={`${tarjeta} space-y-5`}>
      <div>
        <label className={label}>Nombre</label>
        <input name="nombre" type="text" className={input} />
        {estado.errores?.nombre && (
          <p className="mt-1 text-xs text-red-400">{estado.errores.nombre[0]}</p>
        )}
      </div>

      <div>
        <label className={label}>Correo</label>
        <input name="correo" type="email" className={input} />
        {estado.errores?.correo && (
          <p className="mt-1 text-xs text-red-400">{estado.errores.correo[0]}</p>
        )}
      </div>

      <div>
        <label className={label}>Fecha y hora</label>
        <input name="fecha" type="datetime-local" className={input} />
        {estado.errores?.fecha && (
          <p className="mt-1 text-xs text-red-400">{estado.errores.fecha[0]}</p>
        )}
      </div>

      <div>
        <label className={label}>Servicio</label>
        <select name="servicioId" className={input} defaultValue="">
          <option value="" disabled>
            Selecciona un servicio
          </option>
          {servicios.map((servicio) => (
            <option key={servicio.id} value={servicio.id}>
              {servicio.nombre} ({servicio.duracion} min)
            </option>
          ))}
        </select>
        {estado.errores?.servicioId && (
          <p className="mt-1 text-xs text-red-400">{estado.errores.servicioId[0]}</p>
        )}
      </div>

      {estado.mensaje && Object.keys(estado.errores ?? {}).length > 0 && (
        <p className="text-sm text-red-400">{estado.mensaje}</p>
      )}

      <BotonEnviar />
    </form>
  )
}
