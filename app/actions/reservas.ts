"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { prisma } from "@/lib/prisma"

type FormState = {
  errores?: Record<string, string[] | undefined>
  mensaje?: string
}

const reservaSchema = z.object({
  nombre: z.string().trim().min(3, "El nombre es obligatorio."),
  correo: z.string().trim().email("El correo no es válido."),
  fecha: z
    .string()
    .min(1, "La fecha es obligatoria.")
    .refine((value) => !Number.isNaN(new Date(value).getTime()), "La fecha no es válida."),
  servicioId: z.coerce.number().int().positive("Debe seleccionar un servicio.")
})

export async function crearReserva(_: FormState, formData: FormData): Promise<FormState> {
  const campos = {
    nombre: String(formData.get("nombre") ?? ""),
    correo: String(formData.get("correo") ?? ""),
    fecha: String(formData.get("fecha") ?? ""),
    servicioId: formData.get("servicioId")
  }

  const validacion = reservaSchema.safeParse(campos)

  if (!validacion.success) {
    return {
      errores: validacion.error.flatten().fieldErrors,
      mensaje: "Error de validación."
    }
  }

  const servicio = await prisma.servicio.findUnique({
    where: { id: validacion.data.servicioId },
    select: { id: true, duracion: true }
  })

  if (!servicio) {
    return {
      errores: { servicioId: ["El servicio seleccionado no existe."] },
      mensaje: "No se pudo crear la reserva."
    }
  }

  const inicioSolicitado = new Date(validacion.data.fecha)
  const finSolicitado = new Date(inicioSolicitado.getTime() + servicio.duracion * 60 * 1000)

  const reservasExistentes = await prisma.reserva.findMany({
    where: {
      servicioId: servicio.id,
      estado: {
        not: "cancelada"
      }
    },
    select: {
      fecha: true
    }
  })

  const hayConflicto = reservasExistentes.some((reserva) => {
    const inicioExistente = reserva.fecha
    const finExistente = new Date(inicioExistente.getTime() + servicio.duracion * 60 * 1000)
    return inicioSolicitado < finExistente && finSolicitado > inicioExistente
  })

  if (hayConflicto) {
    return {
      errores: {
        fecha: ["Ese horario ya está ocupado para este servicio. Selecciona otro."]
      },
      mensaje: "La reserva entra en conflicto con otra existente."
    }
  }

  await prisma.reserva.create({
    data: {
      nombre: validacion.data.nombre,
      correo: validacion.data.correo,
      fecha: inicioSolicitado,
      estado: "pendiente",
      servicioId: validacion.data.servicioId
    }
  })

  revalidatePath("/")
  revalidatePath("/reservas")
  redirect("/reservas")
}

export async function cancelarReserva(id: number) {
  try {
    await prisma.reserva.update({
      where: { id },
      data: { estado: "cancelada" }
    })

    revalidatePath("/")
    revalidatePath("/reservas")

    return { exito: true }
  } catch {
    return { exito: false, mensaje: "No se pudo cancelar la reserva." }
  }
}

export async function confirmarReserva(id: number) {
  try {
    await prisma.reserva.update({
      where: { id },
      data: { estado: "confirmada" }
    })

    revalidatePath("/")
    revalidatePath("/reservas")

    return { exito: true }
  } catch {
    return { exito: false, mensaje: "No se pudo confirmar la reserva." }
  }
}
