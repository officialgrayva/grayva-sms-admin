
import React, { useState, useEffect } from 'react'
import { DEFAULT_BASE_URL, apiFetch } from './api'
import { decodeJwt } from './theme'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import { PageLoader } from './components/ui'
import LoginScreen from './components/LoginScreen'
import RegisterSchoolScreen from './components/RegisterSchoolScreen'
import ForgotPasswordFlow from './components/ForgotPasswordFlow'
import VerifyEmailScreen from './components/VerifyEmailScreen'
import ForcedPasswordChange from './components/ForcedPasswordChange'
import SettingsModal from './components/SettingsModal'

import DashboardHome from './pages/DashboardHome'
import AcademicSetup from './pages/academic/AcademicSetup'
import StaffList from './pages/staff/StaffList'
import StudentsList from './pages/students/StudentsList'
import ParentsList from './pages/parents/ParentsList'
import ScoresResults from './pages/scores/ScoresResults'
import AttendanceView from './pages/attendance/AttendanceMark'
import FeesManagement from './pages/fees/FeesManagement'
import AssessmentsHome from './pages/assessments/AssessmentsHome'
import EventsManagement from './pages/events/EventsManagement'
import MessagingHome from './pages/messaging/MessagingHome'
import BillingHome from './pages/billing/BillingHome'
import SchoolProfile from './pages/settings/SchoolProfile'
import WalletHome from './pages/wallet/WalletHome'
import ErrorLogs from './pages/superadmin/ErrorLogs'
import NotificationsPage from './pages/notifications/NotificationsPage'
import SchoolsManagement from './pages/superadmin/SchoolsManagement'
import PaymentsView from './pages/superadmin/PaymentsView'
import AnnouncementsView from './pages/superadmin/AnnouncementsView'

import HomePage from './pages/public/HomePage'
import PrivacyPolicyPage from './pages/public/PrivacyPolicyPage'

import { useRealtimeNotifications } from './hooks/useRealtimeNotifications'
import Toast from './components/Toast'

// ---------- session persistence ----------
const SESSION_KEY = 'schoolnest_session'

const loadSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY))
  } catch {
    return null
  }
}

const saveSession = (session) => {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // Ignore storage errors.
  }
}

const clearSession = () => {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    // Ignore storage errors.
  }
}

const ROUTES = {
  '/': 'home',
  '/privacy-policy': 'privacy',
  '/login': 'login',
  '/register': 'register',
  '/forgot-password': 'forgot',
  '/verify-email': 'verify',
  '/app': 'app',
  '/dashboard': 'app',
}

const normalisePath = (pathname) => pathname.replace(/\/+$/, '') || '/'

const routeFromPath = (pathname) => ROUTES[normalisePath(pathname)] || 'home'

export default function App() {
  const [baseUrl, setBaseUrl] = useState(DEFAULT_BASE_URL)
  const [showSettings, setShowSettings] = useState(false)

  const [route, setRoute] = useState(() => {
    const cleanPath = normalisePath(window.location.pathname)

    if (!ROUTES[cleanPath]) {
      window.history.replaceState({}, document.title, '/')
      return 'home'
    }

    return ROUTES[cleanPath]
  })

  function navigate(path, { replace = false } = {}) {
    if (replace) {
      window.history.replaceState({}, document.title, path)
    } else {
      window.history.pushState({}, document.title, path)
    }

    setRoute(routeFromPath(path))
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const [prefill, setPrefill] = useState(null)
  const [verificationNotice, setVerificationNotice] = useState('')
  const [forgotSubdomain, setForgotSubdomain] = useState('')

  const [auth, setAuth] = useState(null)
  const [booting, setBooting] = useState(true)

  const [activeSection, setActiveSection] = useState('dashboard')
  const [errorFilter, setErrorFilter] = useState({
    schoolId: null,
    schoolName: null,
  })
  const [unreadCount, setUnreadCount] = useState(0)
  const [activeToast, setActiveToast] = useState(null)

  const { latestNotification } = useRealtimeNotifications(
    baseUrl,
    auth?.token
  )

  function handleLoggedIn(data, subdomain) {
    const decoded = decodeJwt(data.accessToken)

    saveSession({
      refreshToken: data.refreshToken,
      subdomain,
      user: data.user,
      mustChangePassword: data.mustChangePassword,
    })

    setAuth({
      token: data.accessToken,
      role: decoded?.role,
      schoolId: decoded?.schoolId,
      subdomain,
      mustChangePassword: data.mustChangePassword,
      user: data.user,
    })

    setVerificationNotice('')
    setPrefill(null)
    navigate('/app')
  }

  function handleRegistered(info) {
    setPrefill({
      subdomain: info.subdomain,
      identifier: info.identifier,
    })

    setVerificationNotice(
      info.verificationEmailQueued
        ? 'Your school has been registered. We have sent a verification link to your email address. Please verify your email before signing in.'
        : 'Your school has been registered, but we could not confirm that the verification email was queued. Please try signing in or request a new verification email.'
    )

    navigate('/login')
  }

  function handlePasswordChanged() {
    const saved = loadSession()

    if (saved) {
      saveSession({
        ...saved,
        mustChangePassword: false,
      })
    }

    setAuth((previous) => ({
      ...previous,
      mustChangePassword: false,
    }))
  }

  function handleLogout() {
    const saved = loadSession()

    if (saved?.refreshToken && auth?.token) {
      apiFetch(baseUrl, '/auth/logout', {
        method: 'POST',
        body: { refreshToken: saved.refreshToken },
        token: auth.token,
        subdomain: auth.subdomain,
      }).catch(() => {})
    }

    clearSession()
    setAuth(null)
    setActiveSection('dashboard')
    navigate('/login')
  }

  function handleAvatarUpdated(url) {
    const saved = loadSession()

    if (saved) {
      saveSession({
        ...saved,
        user: {
          ...saved.user,
          avatarUrl: url,
        },
      })
    }

    setAuth((previous) => ({
      ...previous,
      user: {
        ...previous.user,
        avatarUrl: url,
      },
    }))
  }

  // Restore the saved session on page load.
  useEffect(() => {
    const saved = loadSession()

    if (!saved?.refreshToken) {
      setBooting(false)
      return
    }

    apiFetch(baseUrl, '/auth/refresh', {
      method: 'POST',
      body: { refreshToken: saved.refreshToken },
      subdomain: saved.subdomain,
    })
      .then((data) => {
        const decoded = decodeJwt(data.accessToken)

        saveSession({
          ...saved,
          refreshToken: data.refreshToken,
        })

        setAuth({
          token: data.accessToken,
          role: decoded?.role,
          schoolId: decoded?.schoolId,
          subdomain: saved.subdomain,
          mustChangePassword: saved.mustChangePassword,
          user: saved.user,
        })
      })
      .catch(() => clearSession())
      .finally(() => setBooting(false))

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const handlePopState = () => setRoute(routeFromPath(window.location.pathname))

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (booting) return

    if (!auth && route === 'app') {
      window.history.replaceState({}, document.title, '/login')
      setRoute('login')
      return
    }

    if (auth && (route === 'login' || route === 'register' || route === 'forgot')) {
      window.history.replaceState({}, document.title, '/app')
      setRoute('app')
    }
  }, [auth, booting, route])

  useEffect(() => {
    if (latestNotification) {
      setUnreadCount((count) => count + 1)
      setActiveToast(latestNotification)
    }
  }, [latestNotification])

  const isMarketingRoute = route === 'home' || route === 'privacy'

  if (booting && !isMarketingRoute) {
    return <PageLoader label="Loading GRAYVA…" />
  }

  if (route === 'home') {
    return <HomePage onNavigate={navigate} authenticated={!!auth} />
  }

  if (route === 'privacy') {
    return <PrivacyPolicyPage onNavigate={navigate} authenticated={!!auth} />
  }

  // Public verification route. It must be accessible without logging in.
  if (route === 'verify') {
    return (
      <VerifyEmailScreen
        baseUrl={baseUrl}
        onBackToLogin={() => navigate(auth ? '/app' : '/login')}
      />
    )
  }

  if (!auth) {
    if (route === 'register') {
      return (
        <RegisterSchoolScreen
          baseUrl={baseUrl}
          onBack={() => navigate('/login')}
          onRegistered={handleRegistered}
        />
      )
    }

    if (route === 'forgot') {
      return (
        <ForgotPasswordFlow
          baseUrl={baseUrl}
          initialSubdomain={forgotSubdomain}
          onBack={() => navigate('/login')}
        />
      )
    }

    return (
      <>
        <PrefilledLogin
          baseUrl={baseUrl}
          prefill={prefill}
          verificationNotice={verificationNotice}
          onLoggedIn={handleLoggedIn}
          onOpenSettings={() => setShowSettings(true)}
          onGoToRegister={() => navigate('/register')}
          onGoToForgotPassword={(subdomain) => {
            setForgotSubdomain(subdomain)
            navigate('/forgot-password')
          }}
        />

        {showSettings && (
          <SettingsModal
            baseUrl={baseUrl}
            onSave={setBaseUrl}
            onClose={() => setShowSettings(false)}
          />
        )}
      </>
    )
  }

  if (auth.mustChangePassword) {
    return (
      <ForcedPasswordChange
        baseUrl={baseUrl}
        token={auth.token}
        subdomain={auth.subdomain}
        onDone={handlePasswordChanged}
      />
    )
  }

  return (
    <div
      className="flex"
      style={{ backgroundColor: '#F5F6F8', minHeight: '100vh' }}
    >
      <Sidebar
        role={auth.role}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        onLogout={handleLogout}
      />

      <div className="flex-1">
        <Topbar
          activeSection={activeSection}
          userName={auth.user?.fullName}
          avatarUrl={auth.user?.avatarUrl}
          unreadCount={unreadCount}
          onOpenNotifications={() => setActiveSection('notifications')}
        />

        <main className="p-6">
          {activeSection === 'dashboard' && (
            <DashboardHome
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
              role={auth.role}
              schoolId={auth.schoolId}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'academic' && (
            <AcademicSetup
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'staff' && (
            <StaffList
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'students' && (
            <StudentsList
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'parents' && (
            <ParentsList
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'scores' && (
            <ScoresResults
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'attendance' && (
            <AttendanceView
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'fees' && (
            <FeesManagement
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'assessments' && (
            <AssessmentsHome
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'events' && (
            <EventsManagement
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'messaging' && (
            <MessagingHome
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'billing' && (
            <BillingHome
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'profile' && (
            <SchoolProfile
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
              schoolId={auth.schoolId}
              avatarUrl={auth.user?.avatarUrl}
              onAvatarUpdated={handleAvatarUpdated}
            />
          )}

          {activeSection === 'schools' && (
            <SchoolsManagement
              baseUrl={baseUrl}
              token={auth.token}
              onViewSchoolErrors={(id, name) => {
                setErrorFilter({
                  schoolId: id,
                  schoolName: name,
                })
                setActiveSection('errors')
              }}
            />
          )}

          {activeSection === 'errors' && (
            <ErrorLogs
              baseUrl={baseUrl}
              token={auth.token}
              initialSchoolId={errorFilter.schoolId}
              initialSchoolName={errorFilter.schoolName}
              onClearSchoolFilter={() =>
                setErrorFilter({
                  schoolId: null,
                  schoolName: null,
                })
              }
            />
          )}

          {activeSection === 'notifications' && (
            <NotificationsPage
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
              onUnreadCountChange={setUnreadCount}
            />
          )}

          {activeSection === 'payments' && (
            <PaymentsView baseUrl={baseUrl} token={auth.token} />
          )}

          {activeSection === 'wallet' && (
            <WalletHome
              baseUrl={baseUrl}
              token={auth.token}
              subdomain={auth.subdomain}
            />
          )}

          {activeSection === 'announcements' && (
            <AnnouncementsView baseUrl={baseUrl} token={auth.token} />
          )}
        </main>
      </div>

      <Toast
        notification={activeToast}
        onClose={() => setActiveToast(null)}
        onClick={() => {
          setActiveSection('notifications')
          setActiveToast(null)
        }}
      />

      {showSettings && (
        <SettingsModal
          baseUrl={baseUrl}
          onSave={setBaseUrl}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}

// Small wrapper for the registration prefill and verification notice.
function PrefilledLogin({
  baseUrl,
  prefill,
  verificationNotice,
  onLoggedIn,
  onOpenSettings,
  onGoToRegister,
  onGoToForgotPassword,
}) {
  return (
    <LoginScreen
      key={prefill?.subdomain || 'blank'}
      baseUrl={baseUrl}
      initialSubdomain={prefill?.subdomain}
      initialIdentifier={prefill?.identifier}
      verificationNotice={verificationNotice}
      onLoggedIn={onLoggedIn}
      onOpenSettings={onOpenSettings}
      onGoToRegister={onGoToRegister}
      onGoToForgotPassword={onGoToForgotPassword}
    />
  )
}
