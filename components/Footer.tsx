export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950/70 backdrop-blur-md">
      <div className="mx-auto w-full max-w-6xl px-5 py-6 text-center text-sm text-zinc-500 md:px-10">
        <p>© {new Date().getFullYear()} Pranav Damera</p>
      </div>
    </footer>
  );
}
