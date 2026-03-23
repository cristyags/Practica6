"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { crearServicio } from "@/app/actions/servicios"
import { botonPrimario, chip, input, label, tarjeta, textoSuave } from "@/app/lib/estilos"

const estadoInicial = {
  errores: {} as Record<string, string[] | undefined>,
  mensaje: ""
}

function BotonEnviar() {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending} className={botonPrimario}>
      {pending ? "Guardando..." : "Crear servicio"}
    </button>
  )
}

export default function PaginaNuevoServicio() {
  const [estado, accion] = useActionState(crearServicio, estadoInicial)

  return (
    <div className="max-w-xl space-y-6">
      <div className="space-y-2">
        <span className={chip}>Nuevo servicio</span>
        <div>
          <h1 className="text-2xl font-semibold text-white">Nuevo servicio</h1>
          <p className={textoSuave}>
            Completa la información para registrar un nuevo servicio.
          </p>
        </div>
      </div>

      <form action={accion} className={`${tarjeta} space-y-5`}>
        <div>
          <label className={label}>Nombre</label>
          <input name="nombre" type="text" className={input} />
          {estado.errores?.nombre && (
            <p className="mt-1 text-xs text-red-400">{estado.errores.nombre[0]}</p>
          )}
        </div>

        <div>
          <label className={label}>Descripción</label>
          <textarea name="descripcion" rows={4} className={input} />
          {estado.errores?.descripcion && (
            <p className="mt-1 text-xs text-red-400">{estado.errores.descripcion[0]}</p>
          )}
        </div>

        <div>
          <label className={label}>Duración en minutos</label>
          <input name="duracion" type="number" min={1} className={input} />
          {estado.errores?.duracion && (
            <p className="mt-1 text-xs text-red-400">{estado.errores.duracion[0]}</p>
          )}
        </div>

        {estado.mensaje && Object.keys(estado.errores ?? {}).length > 0 && (
          <p className="text-sm text-red-400">{estado.mensaje}</p>
        )}

        <BotonEnviar />
      </form>
    </div>
  )
}
