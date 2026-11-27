"use client";

import { useState, useRef } from "react";
import { Upload, Play, Target, Crosshair, AlertTriangle, Dumbbell, Loader2 } from "lucide-react";

type AnalysisResult = {
  summary: string;
  meta?: { frames: number };
  errors: { type: string; severity: "high" | "medium" | "low"; timestamp: string; description: string }[];
  drills: { title: string; description: string; focus: string }[];
};

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"idle" | "uploading" | "analyzing" | "done" | "error">("idle");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setResult(null);
    setStatus("idle");
    setProgress(0);
    setErrorMsg("");
  };

  const run = async () => {
    if (!file) return;
    setStatus("uploading");
    setProgress(15);
    setErrorMsg("");

    try {
      const form = new FormData();
      form.append("video", file);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });

      if (!uploadRes.ok) {
        const err = await uploadRes.json();
        throw new Error(err.error || "Upload falhou");
      }

      const { id } = await uploadRes.json();
      setProgress(55);
      setStatus("analyzing");

      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, filename: file.name, size: file.size }),
      });

      if (!analyzeRes.ok) {
        const err = await analyzeRes.json();
        throw new Error(err.error || "Análise falhou");
      }

      const data = await analyzeRes.json();
      setResult(data);
      setProgress(100);
      setStatus("done");
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message || "Erro desconhecido");
    }
  };

  return (
    <main className="min-h-screen">
      <header className="border-b border-valorant-red/20 bg-valorant-dark/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-valorant-red">
              <Target className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">VOD Analyzer</span>
          </div>
          <span className="text-xs text-gray-400">Valorant • Web</span>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            Envie seu VOD. Receba os erros. Treine o que importa.
          </h1>
          <p className="text-gray-400">
            Upload de VODs grandes • Análise + treinos personalizados
          </p>
        </div>

        <div className="mb-10 rounded-xl border border-gray-800 bg-valorant-dark p-8">
          <label className="flex cursor-pointer flex-col items-center gap-4 rounded-lg border-2 border-dashed border-gray-700 bg-valorant-darker/50 p-10 transition hover:border-valorant-red/50">
            <Upload className="h-10 w-10 text-valorant-red" />
            <div className="text-center">
              <p className="font-medium">
                {file ? `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)` : "Arraste ou clique para enviar o VOD"}
              </p>
              <p className="mt-1 text-sm text-gray-500">MP4, MKV, WebM • arquivos grandes ok</p>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={handleFile}
            />
          </label>

          {file && status !== "done" && (
            <button
              onClick={run}
              disabled={status === "uploading" || status === "analyzing"}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-valorant-red py-3 font-semibold text-white transition hover:bg-red-600 disabled:opacity-60"
            >
              {(status === "uploading" || status === "analyzing") && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              {status === "uploading" && "Enviando..."}
              {status === "analyzing" && "Analisando VOD..."}
              {status === "idle" && (
                <>
                  <Play className="h-4 w-4" /> Analisar VOD
                </>
              )}
              {status === "error" && "Tentar novamente"}
            </button>
          )}

          {(status === "uploading" || status === "analyzing") && (
            <div className="mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-gray-800">
                <div
                  className="h-full bg-valorant-red transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 text-center text-xs text-gray-500">
                {status === "uploading" ? "Upload em andamento..." : "Processando análise..."}
              </p>
            </div>
          )}

          {status === "error" && (
            <p className="mt-4 text-center text-sm text-red-400">{errorMsg}</p>
          )}
        </div>

        {result && (
          <div className="space-y-8">
            <div className="rounded-xl border border-gray-800 bg-valorant-dark p-6">
              <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
                <AlertTriangle className="h-5 w-5 text-valorant-red" />
                Resumo
              </h2>
              <p className="text-gray-300">{result.summary}</p>
            </div>

            <div className="rounded-xl border border-gray-800 bg-valorant-dark p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Crosshair className="h-5 w-5 text-valorant-teal" />
                Erros Detectados
              </h2>
              <div className="space-y-3">
                {result.errors.map((err, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 rounded-lg border border-gray-800 bg-valorant-darker p-4"
                  >
                    <span
                      className={`mt-0.5 rounded px-2 py-0.5 text-xs font-medium ${
                        err.severity === "high"
                          ? "bg-red-500/20 text-red-400"
                          : err.severity === "medium"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {err.severity}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{err.type}</span>
                        <span className="text-xs text-gray-500">{err.timestamp}</span>
                      </div>
                      <p className="mt-1 text-sm text-gray-400">{err.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-gray-800 bg-valorant-dark p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Dumbbell className="h-5 w-5 text-valorant-teal" />
                Treinos Recomendados
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {result.drills.map((drill, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-gray-800 bg-valorant-darker p-4"
                  >
                    <span className="mb-2 inline-block rounded bg-valorant-red/10 px-2 py-0.5 text-xs text-valorant-red">
                      {drill.focus}
                    </span>
                    <h3 className="font-medium">{drill.title}</h3>
                    <p className="mt-1 text-sm text-gray-400">{drill.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
