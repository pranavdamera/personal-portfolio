export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#010120]">
      <div className="mono-label mx-auto w-full max-w-6xl px-5 py-6 text-center text-zinc-500 md:px-10">
        <p>© {new Date().getFullYear()} Pranav Damera</p>
      </div>
    </footer>
  );
}
