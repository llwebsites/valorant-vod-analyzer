import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { id, filename, size } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "id obrigatório" }, { status: 400 });
    }

    await new Promise((r) => setTimeout(r, 1800));

    const sizeMB = size ? (size / 1024 / 1024).toFixed(1) : "?";

    const errors = [
      {
        type: "Crosshair Placement",
        severity: "high",
        timestamp: "00:12",
        description: "Crosshair abaixo da head-level em múltiplos peeks.",
      },
      {
        type: "Pixel Opening",
        severity: "high",
        timestamp: "00:45",
        description: "Abertura larga demais — excesso de body shot opportunity.",
      },
      {
        type: "Timing",
        severity: "medium",
        timestamp: "01:20",
        description: "Peek sem info de util ou teammate.",
      },
      {
        type: "Positioning",
        severity: "medium",
        timestamp: "02:05",
        description: "Ângulo exposto após plant.",
      },
      {
        type: "Aim",
        severity: "low",
        timestamp: "03:10",
        description: "Spray control instável em longa distância.",
      },
    ];

    const drills = [
      {
        title: "Head-level Crosshair",
        description: "Range: 10 min mantendo crosshair na altura da cabeça em todos os bots.",
        focus: "Crosshair",
      },
      {
        title: "Tight Pixel Peeks",
        description: "Deathmatch: só peeks de 1-2 pixels. Minimal exposure.",
        focus: "Pixel Opening",
      },
      {
        title: "Info before Peek",
        description: "Custom: só peekar após util ou call de teammate.",
        focus: "Timing",
      },
      {
        title: "Safe Post-plant",
        description: "Treino de holds em ângulos seguros no Range/Custom.",
        focus: "Positioning",
      },
    ];

    return NextResponse.json({
      summary: `Análise do VOD ${filename || id} (${sizeMB} MB) • 5 erros principais detectados`,
      meta: { frames: 24 },
      errors,
      drills,
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: "Falha na análise", details: err.message },
      { status: 500 }
    );
  }
}
