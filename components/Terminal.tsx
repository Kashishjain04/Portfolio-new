import { me } from "@/data/me";

const command = "curl kashishjain.dev/api/me";

type Tok = { t: string; c?: string };

function value(v: unknown): Tok[] {
  if (Array.isArray(v)) {
    const out: Tok[] = [{ t: "[", c: "text-white/50" }];
    v.forEach((x, i) => {
      out.push(...value(x));
      if (i < v.length - 1) out.push({ t: ", ", c: "text-white/50" });
    });
    out.push({ t: "]", c: "text-white/50" });
    return out;
  }
  if (typeof v === "number") return [{ t: String(v), c: "text-[#7cc4ff]" }];
  return [{ t: JSON.stringify(v), c: "text-[#ffd479]" }];
}

const entries = Object.entries(me);
const lines: Tok[][] = [
  [{ t: "{", c: "text-white/50" }],
  ...entries.map(([k, v], i) => [
    { t: "  " },
    { t: JSON.stringify(k), c: "text-[#1fd38a]" },
    { t: ": ", c: "text-white/50" },
    ...value(v),
    ...(i < entries.length - 1 ? [{ t: ",", c: "text-white/50" }] : []),
  ]),
  [{ t: "}", c: "text-white/50" }],
];

export default function Terminal() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-[#0b0b10] text-white shadow-[0_30px_80px_-40px_rgb(0_0_0/0.5)] dark:bg-[#03100a]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 truncate font-mono text-[13px] text-white/50">kashish@dev: ~</span>
      </div>
      <pre className="whitespace-pre-wrap break-words px-5 py-5 font-mono text-[13px] leading-[1.7] sm:text-[14px]" aria-label={`${command}, returns a JSON profile`}>
        <span className="text-[#1fd38a]">$ </span>
        <span className="term-type" style={{ ["--n" as string]: command.length }}>{command}</span>
        {"\n"}
        <span className="term-line text-white/45" style={{ animationDelay: "1.5s" }}>HTTP/2 200  content-type: application/json{"\n"}</span>
        {lines.map((l, i) => (
          <span key={i} className="term-line" style={{ animationDelay: `${1.7 + i * 0.07}s` }}>
            {l.map((tok, j) => <span key={j} className={tok.c}>{tok.t}</span>)}
            {"\n"}
          </span>
        ))}
        <span className="term-line text-[#1fd38a]" style={{ animationDelay: `${1.8 + lines.length * 0.07}s` }}>$ </span>
        <span className="term-line term-cursor" style={{ animationDelay: `${1.8 + lines.length * 0.07}s` }} aria-hidden="true" />
      </pre>
      <figcaption className="border-t border-white/10 px-5 py-3 text-[13px] text-white/55">
        This endpoint is real. Run the command yourself.
      </figcaption>
    </figure>
  );
}
