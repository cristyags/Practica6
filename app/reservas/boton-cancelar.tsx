"use client"

import { useState, useTransition } from "react"
import { cancelarReserva } from "@/app/actions/reservas"
import { botonPeligro } from "@/app/lib/estilos"

export function BotonCancelarReserva({ id }: { id: number }) {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function manejarClick() {
    setError(null)

    startTransition(async () => {
      const resultado = await cancelarReserva(id)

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
        {pending ? "Cancelando..." : "Cancelar"}
      </button>
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  )
}
