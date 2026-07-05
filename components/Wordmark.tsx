export default function Wordmark() {
  return (
    <div className="flex flex-col items-center gap-3 pt-14 pb-8 px-6 text-center">
      <h1
        className="font-[family-name:var(--font-chaumont)] text-[clamp(2.2rem,7vw,4.2rem)] leading-none text-accent"
        style={{ color: "var(--color-accent)" }}
      >
        Alison Grasso is an editor.
      </h1>
      <h2 className="font-[family-name:var(--font-vcr)] text-sm sm:text-base tracking-[0.5em] text-[#ededed]/85">
        WORK
      </h2>
    </div>
  );
}
