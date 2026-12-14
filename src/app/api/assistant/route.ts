import { NextResponse } from "next/server";
import { generateAssistantReply } from "@/lib/assistant";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { message?: unknown };
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Escribe una pregunta para consultar el portafolio." },
        { status: 400 }
      );
    }

    if (message.length > 500) {
      return NextResponse.json(
        { error: "La consulta supera el límite de 500 caracteres." },
        { status: 400 }
      );
    }

    const result = generateAssistantReply(message);
    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "No se pudo procesar la consulta en este momento." },
      { status: 400 }
    );
  }
}
