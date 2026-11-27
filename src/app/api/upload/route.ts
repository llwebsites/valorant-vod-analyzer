import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("video") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Nenhum arquivo enviado" }, { status: 400 });
    }

    if (!file.type.startsWith("video/")) {
      return NextResponse.json({ error: "Apenas vídeos são aceitos" }, { status: 400 });
    }

    const id = randomUUID();

    return NextResponse.json({
      id,
      filename: file.name,
      size: file.size,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Falha no upload" }, { status: 500 });
  }
}
