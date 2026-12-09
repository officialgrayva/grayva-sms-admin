import React, { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { COLORS } from '../../theme'

export function BrandMark({ size = 'md' }) {
  const box = size === 'lg' ? 'w-11 h-11 text-base' : 'w-9 h-9 text-sm'

  return (
    <span className={`${box} rounded flex items-center justify-center font-semibold flex-shrink-0`}
      style={{
        backgroundColor: COLORS.navyAccent,
        color: '#fff',
        fontFamily: "'IBM Plex Mono', monospace",
        letterSpacing: '0.02em',
      }}>
      GY
    </span>
  )
}

function PrimaryLink({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center gap-1.5 rounded px-4 py-2 text-sm font-medium text-white transition-colors duration-150"
      style={{ backgroundColor: COLORS.navyAccent }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = COLORS.navyAccentHover)}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = COLORS.navyAccent)}
    >
      {children}
    </button>
  )
}

const SECTION_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Benefits', href: '#benefits' },
]

export default function PublicLayout({ children, onNavigate, authenticated = false, showSectionLinks = true }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function go(path) {
    setMenuOpen(false)
    onNavigate(path)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: COLORS.surface, color: COLORS.textPrimary }}>
      <header
        className="sticky top-0 z-40"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          borderBottom: `1px solid ${COLORS.border}`,
          backdropFilter: 'blur(10px)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button type="button" onClick={() => go('/')} className="flex items-center gap-2.5" aria-label="GRAYVA home">
            <BrandMark />
            <span className="text-lg font-semibold tracking-tight" style={{ color: COLORS.navyDeep }}>
              GRAYVA
            </span>
            <span
              className="hidden sm:inline-block text-[10px] font-medium uppercase tracking-widest px-1.5 py-0.5 rounded"
              style={{ color: COLORS.textSecondary, backgroundColor: COLORS.surface, border: `1px solid ${COLORS.border}` }}
            >
              School platform
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm" style={{ color: COLORS.textSecondary }}>
            {showSectionLinks && SECTION_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:opacity-70 transition-opacity">
                {link.label}
              </a>
            ))}
            <button type="button" onClick={() => go('/privacy-policy')} className="hover:opacity-70 transition-opacity">
              Privacy Policy
            </button>
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            {!authenticated && (
              <button
                type="button"
                onClick={() => go('/login')}
                className="rounded px-3.5 py-2 text-sm font-medium transition-colors duration-150"
                style={{ color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`, backgroundColor: '#fff' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = COLORS.surface)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
              >
                Sign in
              </button>
            )}

            {authenticated ? (
              <PrimaryLink onClick={() => go('/app')}>
                Open dashboard <ArrowRight size={14} />
              </PrimaryLink>
            ) : (
              <PrimaryLink onClick={() => go('/register')}>
                Register school <ArrowRight size={14} />
              </PrimaryLink>
            )}
          </div>

          <button
            type="button"
            className="lg:hidden p-2 rounded"
            style={{ color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`, backgroundColor: '#fff' }}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden px-4 pb-5 pt-1 bg-white" style={{ borderBottom: `1px solid ${COLORS.border}` }}>
            <div className="flex flex-col gap-1 text-sm">
              {showSectionLinks && SECTION_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5"
                  style={{ color: COLORS.textSecondary }}
                >
                  {link.label}
                </a>
              ))}
              <button type="button" onClick={() => go('/privacy-policy')} className="py-2.5 text-left" style={{ color: COLORS.textSecondary }}>
                Privacy Policy
              </button>
            </div>

            <div className="flex flex-col gap-2 mt-3">
              {!authenticated && (
                <button
                  type="button"
                  onClick={() => go('/login')}
                  className="w-full rounded px-4 py-2.5 text-sm font-medium"
                  style={{ color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`, backgroundColor: '#fff' }}
                >
                  Sign in
                </button>
              )}

              {authenticated ? (
                <PrimaryLink onClick={() => go('/app')}>
                  Open dashboard <ArrowRight size={14} />
                </PrimaryLink>
              ) : (
                <PrimaryLink onClick={() => go('/register')}>
                  Register school <ArrowRight size={14} />
                </PrimaryLink>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer style={{ backgroundColor: COLORS.navyDeep, color: COLORS.textOnNavy }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <BrandMark />
                <span className="text-lg font-semibold text-white">GRAYVA</span>
              </div>
              <p className="text-sm leading-relaxed max-w-md" style={{ color: COLORS.textOnNavyMuted }}>
                One platform for school administration, academics, attendance, assessments,
                fees and communication — built for multi-tenant schools.
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: COLORS.textOnNavyMuted }}>
                Platform
              </div>
              <div className="flex flex-col gap-2.5 text-sm">
                {showSectionLinks && (
                  <>
                    <a href="#features" className="hover:text-white transition-colors">Features</a>
                    <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
                    <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
                  </>
                )}
                <button type="button" onClick={() => go('/')} className="text-left hover:text-white transition-colors">
                  Home
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: COLORS.textOnNavyMuted }}>
                Get started
              </div>
              <div className="flex flex-col gap-2.5 text-sm">
                <button type="button" onClick={() => go('/login')} className="text-left hover:text-white transition-colors">
                  Sign in
                </button>
                <button type="button" onClick={() => go('/register')} className="text-left hover:text-white transition-colors">
                  Register your school
                </button>
                <button type="button" onClick={() => go('/privacy-policy')} className="text-left hover:text-white transition-colors">
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>

          <div
            className="mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
            style={{ borderTop: `1px solid ${COLORS.navyLine}`, color: COLORS.textOnNavyMuted }}
          >
            <span>© {new Date().getFullYear()} GRAYVA. All rights reserved.</span>
            <span>Each school controls the student information it submits to the platform.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
