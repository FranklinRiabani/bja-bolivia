import Link from 'next/link'

export function Navbar() {
  return (
    <header className="h-14 border-b flex items-center px-6 gap-4 bg-[#0F6E56]">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-white font-bold text-lg tracking-tight">BJA</span>
        <span className="text-white/80 text-sm hidden sm:block">Bono Juana Azurduy</span>
      </Link>
      <div className="ml-auto flex items-center gap-4 text-white/80 text-sm">
        <Link href="/docs" className="hover:text-white transition-colors">API Docs</Link>
        <span className="text-white/40">|</span>
        <span className="text-white/60">UCB · Data Warehouse</span>
      </div>
    </header>
  )
}
