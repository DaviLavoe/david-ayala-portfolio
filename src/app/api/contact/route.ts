import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  projectType?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const projectType =
      typeof body.projectType === "string" ? body.projectType.trim() : "Proyecto Web";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Por favor ingresa tu nombre (mínimo 2 caracteres)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Cuéntame un poco más sobre el proyecto (mínimo 10 caracteres)." },
        { status: 400 }
      );
    }

    const referenceId = `DA-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: `Mensaje registrado para David Ayala (${projectType}). Referencia ${referenceId}.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Error al procesar la solicitud de contacto." },
      { status: 400 }
    );
  }
}
