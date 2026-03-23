"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { prisma } from "@/lib/prisma"

type FormState = {
  errores?: Record<string, string[] | undefined>
  mensaje?: string
}

const servicioSchema = z.object({
  nombre: z.string().trim().min(3, "El nombre es obligatorio."),
  descripcion: z.string().trim().optional(),
  duracion: z.coerce.number().int().positive("La duración debe ser mayor a cero.")
})

export async function crearServicio(_: FormState, formData: FormData): Promise<FormState> {
  const campos = {
    nombre: String(formData.get("nombre") ?? ""),
    descripcion: String(formData.get("descripcion") ?? "").trim() || undefined,
    duracion: formData.get("duracion")
  }

  const validacion = servicioSchema.safeParse(campos)

  if (!validacion.success) {
    return {
      errores: validacion.error.flatten().fieldErrors,
      mensaje: "Error de validación."
    }
  }

  await prisma.servicio.create({
    data: {
      nombre: validacion.data.nombre,
      descripcion: validacion.data.descripcion,
      duracion: validacion.data.duracion
    }
  })

  revalidatePath("/")
  revalidatePath("/servicios")
  revalidatePath("/reservas")
  revalidatePath("/reservas/nueva")
  redirect("/servicios")
}

export async function eliminarServicio(id: number) {
  try {
    await prisma.servicio.delete({
      where: { id }
    })

    revalidatePath("/")
    revalidatePath("/servicios")
    revalidatePath("/reservas")
    revalidatePath("/reservas/nueva")

    return { exito: true }
  } catch {
    return { exito: false, mensaje: "No se pudo eliminar el servicio." }
  }
}
