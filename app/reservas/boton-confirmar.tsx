"use client"

import { useState, useTransition } from "react"
import { confirmarReserva } from "@/app/actions/reservas"
import { botonExito } from "@/app/lib/estilos"

export function BotonConfirmarReserva({ id }: { id: number }) {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function manejarClick() {
    setError(null)

    startTransition(async () => {
      const resultado = await confirmarReserva(id)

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
        className={botonExito}
      >
        {pending ? "Confirmando..." : "Confirmar"}
      </button>
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  )
}
