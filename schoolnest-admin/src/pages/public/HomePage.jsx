import React from 'react'
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  CreditCard,
  FileText,
  GraduationCap,
  Layers,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react'
import PublicLayout from '../../components/public/PublicLayout'
import { COLORS } from '../../theme'

const FEATURES = [
  {
    icon: Users,
    title: 'Student records and enrollment',
    body: 'Enroll students, import existing records, scan admission documents, transfer or graduate students, and link parents to the right children.',
  },
  {
    icon: Layers,
    title: 'Academic structure',
    body: 'Configure sessions, terms, classes, arms, subjects and teacher assignments, with continuous assessment settings and grading scales.',
  },
  {
    icon: CalendarCheck2,
    title: 'Attendance',
    body: 'Record daily attendance by class and arm, spot low-attendance patterns, collect parent responses and sync records taken offline.',
  },
  {
    icon: FileText,
    title: 'Assessments and results',
    body: 'Build assessments and exams, manage questions and attempts, review proctoring signals, and publish results and report cards.',
  },
  {
    icon: CreditCard,
    title: 'Fees and payments',
    body: 'Set fee items and balances, collect payments through Paystack, and manage school wallet activity and withdrawals.',
  },
  {
    icon: MessageSquare,
    title: 'Communication',
    body: 'Send broadcasts and announcements, receive replies, publish events and keep staff, parents and students informed in real time.',
  },
]

const STEPS = [
  {
    title: 'Register your school',
    body: 'Choose a school subdomain and create the administrator account. A 30-day trial starts automatically — no card required.',
  },
  {
    title: 'Set up your structure',
    body: 'Add sessions, terms, classes, arms, subjects and grading rules, then invite staff and assign their responsibilities.',
  },
  {
    title: 'Enroll and connect',
    body: 'Add students, import records where needed, and link parents so results, fees and attendance reach the right people.',
  },
  {
    title: 'Run daily operations',
    body: 'Take attendance, manage assessments, collect fees, communicate with families and review reports from one dashboard.',
  },
]

const ROLES = [
  { title: 'School administrators', body: 'Full oversight of students, academics, staff, fees, billing and communication.' },
  { title: 'Teachers', body: 'Assigned classes, attendance, assessments, scores, results and parent communication.' },
  { title: 'Parents', body: 'Their children’s results, attendance, fees, payment history and permit requests.' },
  { title: 'Students', body: 'Assessments, events, results and their own attendance record.' },
  { title: 'Platform administrators', body: 'Multi-school oversight for the team operating the platform.' },
]

const TRUST_POINTS = [
  'Tenant-scoped access controls keep each school’s data separate',
  'Role-based permissions for administrators, staff, parents and students',
  'Passwords are stored using one-way hashing, never in plain text',
  'Privacy policy written with Nigerian data protection obligations in mind',
]

function Eyebrow({ children, dark = false }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
      style={
        dark
          ? { backgroundColor: 'rgba(255,255,255,0.08)', color: COLORS.textOnNavy, border: '1px solid rgba(255,255,255,0.14)' }
          : { backgroundColor: '#fff', color: COLORS.textSecondary, border: `1px solid ${COLORS.border}` }
      }
    >
      {children}
    </span>
  )
}

function DashboardPreview() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-6 rounded-2xl opacity-30 blur-2xl"
        style={{ background: 'radial-gradient(circle at 50% 30%, #1B7A4F 0%, transparent 65%)' }}
        aria-hidden="true"
      />

      <div className="relative rounded-lg overflow-hidden shadow-2xl" style={{ backgroundColor: '#fff', border: '1px solid rgba(255,255,255,0.18)' }}>
        <div className="flex items-center justify-between px-4 py-3" style={{ backgroundColor: COLORS.navyDeep }}>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-semibold text-white" style={{ backgroundColor: COLORS.navyAccent }}>
              GY
            </span>
            <span className="text-xs font-semibold text-white">School overview</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: COLORS.textOnNavy }}>
            Admin
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { label: 'Students', value: '1,284' },
              { label: 'Attendance', value: '96%' },
              { label: 'Fees collected', value: '₦8.4m' },
            ].map((stat) => (
              <div key={stat.label} className="rounded p-2.5 sm:p-3" style={{ backgroundColor: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-wide" style={{ color: COLORS.textSecondary }}>
                  {stat.label}
                </div>
                <div className="text-sm sm:text-lg font-semibold mt-0.5" style={{ color: COLORS.textPrimary }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded p-3 sm:p-4" style={{ border: `1px solid ${COLORS.border}` }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-wide font-medium" style={{ color: COLORS.textSecondary }}>
                Weekly attendance
              </span>
              <span className="text-[10px] font-medium" style={{ color: COLORS.green }}>
                +2.4%
              </span>
            </div>
            <div className="flex items-end gap-1.5 h-16">
              {[46, 62, 54, 78, 70, 86, 74].map((height, index) => (
                <div key={index} className="flex-1 rounded-sm" style={{ height: `${height}%`, backgroundColor: index === 5 ? COLORS.green : '#C9D6EA' }} />
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {[
              { name: 'JSS 2 · Arm A', status: 'Marked', color: COLORS.green, bg: '#E7F3EC' },
              { name: 'JSS 2 · Arm B', status: 'Pending', color: COLORS.amber, bg: '#FBF1E1' },
              { name: 'Primary 5', status: 'Marked', color: COLORS.green, bg: '#E7F3EC' },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between rounded px-3 py-2" style={{ backgroundColor: COLORS.surface }}>
                <span className="text-[11px] font-medium" style={{ color: COLORS.textPrimary }}>
                  {row.name}
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ color: row.color, backgroundColor: row.bg }}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-[10px] mt-3" style={{ color: COLORS.textOnNavyMuted }}>
        Illustrative product preview
      </p>
    </div>
  )
}

export default function HomePage({ onNavigate, authenticated = false }) {
  const go = onNavigate

  return (
    <PublicLayout onNavigate={go} authenticated={authenticated}>
      <section className="grayva-navy-glow relative overflow-hidden">
        <div className="absolute inset-0 grayva-grid-bg opacity-40" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="grayva-fade-up">
              <Eyebrow dark>
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.green }} />
                Built for multi-tenant schools
              </Eyebrow>

              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-white">
                Run your school on one
                <span className="block" style={{ color: '#9DB8E8' }}>connected platform.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: COLORS.textOnNavy }}>
                GRAYVA brings student records, academics, attendance, assessments, fees and
                communication together — with role-based access for administrators, teachers,
                parents and students.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                {authenticated ? (
                  <button
                    type="button"
                    onClick={() => go('/app')}
                    className="inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-sm font-medium transition-colors"
                    style={{ backgroundColor: '#fff', color: COLORS.navyDeep }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E9EEF6')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                  >
                    Open your dashboard <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => go('/register')}
                    className="inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-sm font-medium transition-colors"
                    style={{ backgroundColor: '#fff', color: COLORS.navyDeep }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E9EEF6')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                  >
                    Register your school <ArrowRight size={16} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => go('/login')}
                  className="inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-sm font-medium transition-colors"
                  style={{ color: '#fff', border: '1px solid rgba(255,255,255,0.28)', backgroundColor: 'rgba(255,255,255,0.04)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)')}
                >
                  Sign in
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs" style={{ color: COLORS.textOnNavyMuted }}>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} style={{ color: COLORS.green }} /> 30-day free trial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} style={{ color: COLORS.green }} /> No card required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} style={{ color: COLORS.green }} /> School subdomain included
                </span>
              </div>
            </div>

            <div className="grayva-fade-up grayva-delay-2">
              <DashboardPreview />
            </div>
          </div>
        </div>

        <div className="relative" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(7,16,30,0.5)' }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Building2, label: 'Multi-tenant by design' },
              { icon: ShieldCheck, label: 'Role-based access' },
              { icon: BarChart3, label: 'Live dashboards' },
              { icon: CreditCard, label: 'Naira payments' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5 text-xs sm:text-sm" style={{ color: COLORS.textOnNavy }}>
                <item.icon size={16} style={{ color: '#9DB8E8' }} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="max-w-2xl">
          <Eyebrow>Everything in one place</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight" style={{ color: COLORS.navyDeep }}>
            From enrollment to report cards
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: COLORS.textSecondary }}>
            Replace scattered spreadsheets and chat threads with a single system of record for
            your school’s daily operations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg p-6 transition-shadow duration-200 hover:shadow-md"
              style={{ backgroundColor: '#fff', border: `1px solid ${COLORS.border}` }}
            >
              <div className="w-10 h-10 rounded flex items-center justify-center" style={{ backgroundColor: '#EDF2FA', color: COLORS.navyAccent }}>
                <feature.icon size={19} />
              </div>
              <h3 className="mt-4 text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                {feature.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed" style={{ color: COLORS.textSecondary }}>
          Also included: events, referral tracking, permit requests, subscription billing and
          real-time in-app notifications.
        </p>
      </section>

      <section id="how-it-works" className="scroll-mt-20" style={{ backgroundColor: '#fff', borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight" style={{ color: COLORS.navyDeep }}>
              Set up in four clear steps
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: COLORS.textSecondary }}>
              Start with your school structure, then bring staff, students and parents onto the
              platform as you are ready.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((step, index) => (
              <div key={step.title} className="rounded-lg p-5" style={{ backgroundColor: COLORS.surface, border: `1px solid ${COLORS.border}` }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold" style={{ backgroundColor: COLORS.navyAccent, color: '#fff' }}>
                  {index + 1}
                </div>
                <h3 className="mt-4 text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <Eyebrow>Why GRAYVA</Eyebrow>
            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight" style={{ color: COLORS.navyDeep }}>
              One source of truth for every role
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: COLORS.textSecondary }}>
              Different people need different views of the same school. GRAYVA gives each role a
              focused portal without exposing information they should not see.
            </p>

            <div className="mt-8 space-y-5">
              {ROLES.map((role) => (
                <div key={role.title} className="flex gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#E7F3EC', color: COLORS.green }}>
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
                      {role.title}
                    </div>
                    <p className="text-sm leading-relaxed mt-0.5" style={{ color: COLORS.textSecondary }}>
                      {role.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-lg p-6" style={{ backgroundColor: COLORS.navyDeep }}>
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={18} style={{ color: '#9DB8E8' }} />
                <h3 className="text-sm font-semibold text-white">Built with data separation in mind</h3>
              </div>
              <ul className="mt-4 space-y-3">
                {TRUST_POINTS.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: COLORS.textOnNavy }}>
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: COLORS.green }} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => go('/privacy-policy')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80"
                style={{ color: '#9DB8E8' }}
              >
                Read the Privacy Policy <ArrowRight size={13} />
              </button>
            </div>

            <div className="rounded-lg p-6" style={{ backgroundColor: '#fff', border: `1px solid ${COLORS.border}` }}>
              <div className="flex items-center gap-2.5">
                <GraduationCap size={18} style={{ color: COLORS.navyAccent }} />
                <h3 className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
                  For growing school groups
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                Each school gets its own subdomain, data boundary and administrator account, so
                a group can operate multiple schools without mixing records.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: COLORS.navyDeep }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">Ready to bring your school together?</h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: COLORS.textOnNavy }}>
            Create your school workspace in minutes. The 30-day trial includes the platform’s
            core administration features, with no card required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            {!authenticated && (
              <button
                type="button"
                onClick={() => go('/register')}
                className="inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-sm font-medium transition-colors"
                style={{ backgroundColor: '#fff', color: COLORS.navyDeep }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E9EEF6')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
              >
                Register your school <ArrowRight size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={() => go(authenticated ? '/app' : '/login')}
              className="inline-flex items-center justify-center gap-2 rounded px-6 py-3 text-sm font-medium transition-colors"
              style={{ color: '#fff', border: '1px solid rgba(255,255,255,0.28)', backgroundColor: 'rgba(255,255,255,0.04)' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)')}
            >
              {authenticated ? 'Open dashboard' : 'Sign in'} <ArrowRight size={16} />
            </button>
          </div>
          <p className="mt-6 text-xs" style={{ color: COLORS.textOnNavyMuted }}>
            By registering, you agree to use the platform responsibly and in line with your
            school’s data protection obligations.
          </p>
        </div>
      </section>
    </PublicLayout>
  )
}
