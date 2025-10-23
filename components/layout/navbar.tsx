'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              Vannak E-commerce
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/#features" className="text-slate-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Features
              </Link>
              <Link href="/#pricing" className="text-slate-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                Pricing
              </Link>
              <Link href="/#about" className="text-slate-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">
                About
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
