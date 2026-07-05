export default function Footer() {
  return (
    <footer className="border-t-2 border-black bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 text-center md:flex-row">

        <div>
          <h3 className="text-2xl font-black uppercase">
            Shruti Gupta
          </h3>

          <p className="mt-2 text-neutral-500">
            Software Engineer • AI Developer • Full Stack Developer
          </p>
        </div>

        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
          © {new Date().getFullYear()} All Rights Reserved
        </p>

      </div>
    </footer>
  );
}