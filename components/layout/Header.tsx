"use client";

import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/lib/store/cart";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems)();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#1e6fa3] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M12 2C8.5 6 4 9.5 4 14a8 8 0 0016 0c0-4.5-4.5-8-8-12z" />
            </svg>
          </div>
          <span className="font-bold text-[#1a6b5a] text-lg tracking-tight">
            Waterful<span className="text-[#e8a04a]">Burundi</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-[#1a6b5a] transition-colors">홈</Link>
          <Link href="/products" className="hover:text-[#1a6b5a] transition-colors">상품</Link>
          <Link href="/story" className="hover:text-[#1a6b5a] transition-colors">스토리</Link>
          <Link href="/impact" className="hover:text-[#1a6b5a] transition-colors">임팩트</Link>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link href="/cart" className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#e8a04a] text-white text-xs flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            href="/products"
            className="hidden md:inline-flex items-center gap-1 bg-[#1a6b5a] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#134f43] transition-colors"
          >
            <span>💧</span> 지금 후원하기
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-3 text-sm font-medium">
          <Link href="/" onClick={() => setMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#1a6b5a]">홈</Link>
          <Link href="/products" onClick={() => setMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#1a6b5a]">상품</Link>
          <Link href="/story" onClick={() => setMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#1a6b5a]">스토리</Link>
          <Link href="/impact" onClick={() => setMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#1a6b5a]">임팩트</Link>
          <Link
            href="/products"
            onClick={() => setMenuOpen(false)}
            className="mt-2 bg-[#1a6b5a] text-white px-4 py-2 rounded-full text-center font-semibold"
          >
            💧 지금 후원하기
          </Link>
        </div>
      )}
    </header>
  );
}
