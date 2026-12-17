/**
 * Tailored 3D miniature device/UI preview for each project card.
 * Uses layered perspective transforms that react smoothly on card hover.
 */
export default function ProjectPreview3D({ type }) {
  return (
    <div className="group/preview relative mb-5 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#140E1E] p-3.5 shadow-[inset_0_2px_12px_rgba(0,0,0,0.45)]">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-[#F43F65]/20 blur-2xl transition-opacity duration-300 group-hover/preview:opacity-100"
      />

      {/* Tilted mini window frame */}
      <div className="relative rounded-xl border border-white/10 bg-[#1D1826]/95 p-3 transition-transform duration-500 ease-out [transform:perspective(700px)_rotateX(5deg)_rotateY(-4deg)] group-hover/preview:[transform:perspective(700px)_rotateX(1deg)_rotateY(0deg)_translateY(-2px)]">
        {/* Window controls */}
        <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F43F65]" />
            <span className="h-2 w-2 rounded-full bg-[#FFAA75]" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
          <span className="font-mono text-[10px] text-[#A1A1AA]">
            {type === 'findit' && 'findit.local:3000'}
            {type === 'ml' && 'attendance_model.py'}
            {type === 'simon' && 'simon-says.html'}
            {type === 'cat' && 'GET /catfact'}
          </span>
        </div>

        {/* Tailored mockup content */}
        {type === 'findit' && (
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className="rounded-lg bg-white/5 px-2 py-1.5">
                <span className="block font-mono text-[9px] text-[#A1A1AA]">LOST</span>
                <span className="font-display text-xs font-bold text-[#FF8290]">12</span>
              </div>
              <div className="rounded-lg bg-white/5 px-2 py-1.5">
                <span className="block font-mono text-[9px] text-[#A1A1AA]">FOUND</span>
                <span className="font-display text-xs font-bold text-[#FFAA75]">19</span>
              </div>
              <div className="rounded-lg bg-[#F43F65]/15 px-2 py-1.5 border border-[#F43F65]/30">
                <span className="block font-mono text-[9px] text-[#FF8290]">REUNITED</span>
                <span className="font-display text-xs font-bold text-white">08</span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/25 px-2.5 py-1.5 text-[10px] text-slate-300">
              <span>Docker · Flask · SQLite</span>
              <span className="rounded bg-[#F43F65]/20 px-1.5 py-0.5 font-mono text-[9px] text-[#FF8290]">
                /api/items
              </span>
            </div>
          </div>
        )}

        {type === 'ml' && (
          <div className="space-y-2">
            <div className="flex items-end justify-between gap-1.5 rounded-lg bg-black/25 px-3 pb-2 pt-3 h-14">
              <div className="h-4 w-full rounded-t bg-white/15" />
              <div className="h-7 w-full rounded-t bg-[#FF8290]/55" />
              <div className="h-9 w-full rounded-t bg-[#F43F65]/80" />
              <div className="h-6 w-full rounded-t bg-[#FFAA75]/70" />
              <div className="h-10 w-full rounded-t bg-gradient-to-t from-[#F43F65] to-[#FFAA75]" />
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>RF · LogReg · K-Means</span>
              <span className="text-[#FFAA75]">Safe Margin Calc</span>
            </div>
          </div>
        )}

        {type === 'simon' && (
          <div className="flex items-center justify-between gap-3">
            <div className="grid grid-cols-2 gap-1.5">
              <span className="h-6 w-9 rounded-tl-xl rounded-br-sm bg-emerald-400/80 shadow-[0_0_10px_rgba(52,211,153,0.35)]" />
              <span className="h-6 w-9 rounded-tr-xl rounded-bl-sm bg-[#F43F65]/85 shadow-[0_0_10px_rgba(244,63,101,0.45)]" />
              <span className="h-6 w-9 rounded-bl-xl rounded-tr-sm bg-[#FFAA75]/85" />
              <span className="h-6 w-9 rounded-br-xl rounded-tl-sm bg-sky-400/80" />
            </div>
            <div className="flex-1 space-y-1 text-right font-mono text-[10px]">
              <p className="text-[#FF8290]">LEVEL 07</p>
              <p className="text-[#A1A1AA]">DOM Sequence</p>
              <p className="text-white">Score: 140</p>
            </div>
          </div>
        )}

        {type === 'cat' && (
          <div className="space-y-2">
            <div className="rounded-lg border border-white/10 bg-black/25 p-2 text-[10px] leading-relaxed text-slate-300">
              <span className="font-mono text-[#FF8290]">&quot;fact&quot;:</span> &quot;Cats spend
              nearly 70% of their lives sleeping...&quot;
            </div>
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-emerald-400">200 OK · JSON</span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-white">Next Fact →</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
