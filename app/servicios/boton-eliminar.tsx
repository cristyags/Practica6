"use client"

import { useState, useTransition } from "react"
import { eliminarServicio } from "@/app/actions/servicios"
import { botonPeligro } from "@/app/lib/estilos"

export function BotonEliminarServicio({ id }: { id: number }) {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function manejarClick() {
    setError(null)

    startTransition(async () => {
      const resultado = await eliminarServicio(id)

      if (!resultado.exito) {
        setError(resultado.mensaje ?? "Error desconocido.")
      }
    })
  }

  return (
    <div className="text-right">
      <button
        type="button"
        onClick={manejarClick}
        disabled={pending}
        className={botonPeligro}
      >
        {pending ? "Eliminando..." : "Eliminar"}
      </button>
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  )
}
