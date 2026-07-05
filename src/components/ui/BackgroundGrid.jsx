export default function BackgroundGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-[0.04]">

      <div
        className="
          absolute
          inset-0
          bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

    </div>
  );
}