'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from './ThemeProvider'
import { HiMoon, HiSun } from 'react-icons/hi2'

export function Navigation() {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()

  const navItems = [
    { href: '/', label: 'Dashboard' },
    { href: '/analytics', label: 'Analytics' },
  ]

  return (
    <nav className="navbar bg-base-200 shadow-lg w-full overflow-x-hidden fixed top-0 left-0 right-0 z-50">
      <div className="w-full max-w-full px-2 sm:px-3 md:container md:mx-auto md:px-4 flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <Link href="/" className="btn btn-ghost text-xs sm:text-sm md:text-base lg:text-xl text-base-content px-1 sm:px-2 md:px-4 whitespace-nowrap">
            <span className="hidden sm:inline">E-Solve Collections</span>
            <span className="sm:hidden">E-Solve</span>
          </Link>
        </div>
        <div className="flex-none flex items-center gap-1 sm:gap-2">
          <ul className="menu menu-horizontal px-0 sm:px-1 gap-1 sm:gap-2 items-center">
            {navItems.map((item) => (
              <li key={item.href} className="flex-shrink-0">
                <Link
                  href={item.href}
                  className={`text-xs sm:text-sm md:text-base text-base-content px-2 sm:px-3 md:px-4 ${pathname === item.href ? 'active font-semibold' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle btn-sm sm:btn-md flex items-center justify-center flex-shrink-0 p-1 sm:p-2"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <HiMoon className="w-4 h-4 sm:w-5 sm:h-5 text-base-content" />
            ) : (
              <HiSun className="w-4 h-4 sm:w-5 sm:h-5 text-base-content" />
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}

