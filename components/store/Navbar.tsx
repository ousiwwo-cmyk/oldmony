"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingBag, Menu, X } from "lucide-react"
import { useCartStore } from "@/store/cartStore"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const totalItems = useCartStore((s) => s.totalItems())

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-serif tracking-wider text-gold">
          OLDEMONY
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-gold transition-colors">الرئيسية</Link>
          <Link href="/products" className="hover:text-gold transition-colors">المنتجات</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative p-2 hover:text-gold transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-background text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            className="md:hidden p-2 hover:text-gold transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="flex flex-col p-4 gap-3 text-sm font-medium">
            <Link href="/" onClick={() => setOpen(false)} className="py-2 hover:text-gold transition-colors">الرئيسية</Link>
            <Link href="/products" onClick={() => setOpen(false)} className="py-2 hover:text-gold transition-colors">المنتجات</Link>
            <Link href="/cart" onClick={() => setOpen(false)} className="py-2 hover:text-gold transition-colors">سلة التسوق ({totalItems})</Link>
          </nav>
        </div>
      )}
    </header>
  )
}
