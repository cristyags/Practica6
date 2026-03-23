import Link from "next/link"
import { prisma } from "@/lib/prisma"
import {
  botonExito,
  botonPrimario,
  botonSecundario,
  chip,
  tarjeta,
  textoSuave
} from "@/app/lib/estilos"
import { BotonCancelarReserva } from "./boton-cancelar"
import { BotonConfirmarReserva } from "./boton-confirmar"

type SearchParams = Promise<{
  estado?: string | string[]
}>

const etiquetaEstado: Record<string, string> = {
  pendiente: "border border-amber-900/70 bg-amber-950/50 text-amber-200",
  confirmada: "border border-emerald-900/70 bg-emerald-950/50 text-emerald-200",
  cancelada: "border border-zinc-700 bg-zinc-900 text-zinc-300"
}

const opcionesEstado = [
  { valor: "todos", etiqueta: "Todas" },
  { valor: "pendiente", etiqueta: "Pendientes" },
  { valor: "confirmada", etiqueta: "Confirmadas" },
  { valor: "cancelada", etiqueta: "Canceladas" }
]

export default async function PaginaReservas({
  searchParams
}: {
  searchParams?: SearchParams
}) {
  const params = searchParams ? await searchParams : {}
  const estadoParam = Array.isArray(params.estado) ? params.estado[0] : params.estado
  const estado = ["pendiente", "confirmada", "cancelada"].includes(estadoParam ?? "")
    ? estadoParam
    : undefined

  const reservas = await prisma.reserva.findMany({
    where: estado ? { estado } : undefined,
    orderBy: {
      fecha: "asc"
    },
    include: {
      servicio: true
    }
  })

  const formateador = new Intl.DateTimeFormat("es-SV", {
    dateStyle: "medium",
    timeStyle: "short"
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <span className={chip}>Reservas</span>
          <div>
            <h1 className="text-2xl font-semibold text-white">Reservas</h1>
            <p className={textoSuave}>
              Consulta, confirma o cancela las reservas registradas.
            </p>
          </div>
        </div>
        <Link href="/reservas/nueva" className={botonPrimario}>
          Nueva reserva
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {opcionesEstado.map((opcion) => {
          const activo = (opcion.valor === "todos" && !estado) || opcion.valor === estado
          const href = opcion.valor === "todos" ? "/reservas" : `/reservas?estado=${opcion.valor}`

          return (
            <Link
              key={opcion.valor}
              href={href}
              className={activo ? botonExito : botonSecundario}
            >
              {opcion.etiqueta}
            </Link>
          )
        })}
      </div>

      {reservas.length === 0 ? (
        <div className={tarjeta}>
          <p className={textoSuave}>No hay reservas registradas.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {reservas.map((reserva) => (
            <li
              key={reserva.id}
              className={`${tarjeta} flex flex-col gap-4 md:flex-row md:items-start md:justify-between`}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-white">{reserva.nombre}</h2>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      etiquetaEstado[reserva.estado] ?? etiquetaEstado.pendiente
                    }`}
                  >
                    {reserva.estado}
                  </span>
                </div>
                <p className="text-sm text-zinc-400">{reserva.correo}</p>
                <p className="text-sm text-zinc-300">
                  <span className="font-medium text-zinc-100">Servicio:</span> {reserva.servicio.nombre}
                </p>
                <p className="text-sm text-zinc-300">
                  <span className="font-medium text-zinc-100">Fecha:</span> {formateador.format(reserva.fecha)}
                </p>
              </div>

              <div className="flex flex-col gap-2 md:items-end">
                {reserva.estado === "pendiente" && <BotonConfirmarReserva id={reserva.id} />}
                {reserva.estado !== "cancelada" && <BotonCancelarReserva id={reserva.id} />}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
