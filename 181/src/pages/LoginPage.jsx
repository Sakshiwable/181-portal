import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  Mail,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { usePortal } from '../context/portalContext'
import { DEFAULT_EMAIL, DEFAULT_PASSWORD } from '../data/constants'
import { masthead } from '../lib/copy'

export function LoginPage() {
  const { data, login } = usePortal()
  const copy = masthead(data.profile?.language)

  const [email, setEmail] = useState(data.profile?.email || DEFAULT_EMAIL)
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Please enter both your official email and desk password.')
      return
    }
    setSubmitting(true)
    window.setTimeout(() => {
      const result = login(email, password, remember)
      setSubmitting(false)
      if (!result.ok) {
        setError(result.error)
      }
    }, 320)
  }

  const fillDemo = () => {
    setEmail(data.profile?.email || DEFAULT_EMAIL)
    setPassword(data.password || DEFAULT_PASSWORD)
    setError('')
  }

  return (
    <div className="flex min-h-screen bg-canvas font-sans text-slate-900">
      {/* Left Branded Gov-Tech Panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-royal-950 via-royal-900 to-royal-800 p-12 text-white lg:flex">
        {/* Subtle Decorative Rings */}
        <div className="pointer-events-none absolute -top-28 -right-28 h-96 w-96 rounded-full bg-royal-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/25 backdrop-blur-xs">
            <ShieldCheck className="h-6 w-6 text-amber-300" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-widest text-blue-200 uppercase">{copy.gov}</p>
            <p className="text-base font-extrabold tracking-tight text-white">{copy.system}</p>
          </div>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-100 ring-1 ring-white/15">
            <PhoneCall className="h-3.5 w-3.5 text-emerald-300" />
            Toll-Free Citizen Helpline · State Command Desk
          </div>

          <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-white">
            Unified Citizen Grievance &amp; SLA Redressal Workspace
          </h1>

          <p className="text-sm leading-relaxed text-blue-100/85">
            Monitor incoming 181 helpline calls, coordinate ward-level field officers across 10
            districts, enforce priority SLA timelines, and close the feedback loop with verified
            citizen ratings.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/12 backdrop-blur-xs">
              <p className="text-2xl font-extrabold text-white">24h</p>
              <p className="mt-1 text-xs text-blue-200/80">Critical SLA Target</p>
            </div>
            <div className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/12 backdrop-blur-xs">
              <p className="text-2xl font-extrabold text-emerald-300">10</p>
              <p className="mt-1 text-xs text-blue-200/80">Active Districts</p>
            </div>
            <div className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/12 backdrop-blur-xs">
              <p className="text-2xl font-extrabold text-amber-300">4.2★</p>
              <p className="mt-1 text-xs text-blue-200/80">Citizen CSAT Index</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-blue-200/75">
          <span>Directorate of Information Technology · Mantralaya</span>
          <span>Desk v2.4 · Local Session</span>
        </div>
      </div>

      {/* Right Login Card */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* Mobile Brand Header */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-900 text-white shadow-md">
              <ShieldCheck className="h-5 w-5 text-amber-300" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-royal-700 uppercase">{copy.gov}</p>
              <p className="text-sm font-extrabold text-slate-900">181 Redressal Desk</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-9">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Officer Sign In
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Access the 181 Complaint &amp; Feedback Redressal Portal.
                </p>
              </div>
              <span className="rounded-lg bg-royal-900/8 px-2.5 py-1 text-[11px] font-bold text-royal-800">
                181 Desk
              </span>
            </div>

            {error && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Official Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="admin.user@181.maharashtra.gov.in"
                    autoComplete="username"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-4 pl-10 text-sm text-slate-900 outline-none transition focus:border-royal-700 focus:bg-white focus:ring-2 focus:ring-royal-700/15"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => setShowHelp((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-royal-700 hover:text-royal-900 cursor-pointer"
                  >
                    <HelpCircle className="h-3 w-3" />
                    Demo credentials
                  </button>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your desk password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-10 pl-10 text-sm text-slate-900 outline-none transition focus:border-royal-700 focus:bg-white focus:ring-2 focus:ring-royal-700/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-royal-900 focus:ring-royal-700"
                  />
                  Keep me signed in on this device
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal-900 px-4 py-3 text-sm font-bold text-white shadow-md shadow-royal-900/20 transition hover:bg-royal-800 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Verifying Desk Session...' : 'Sign In to Redressal Desk'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Quick Demo Fill Box */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-royal-900">
                  <Sparkles className="h-3.5 w-3.5 text-royal-700" />
                  Authorized Demo Access
                </div>
                <button
                  type="button"
                  onClick={fillDemo}
                  className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-royal-800 shadow-2xs ring-1 ring-blue-200 transition hover:bg-royal-900 hover:text-white cursor-pointer"
                >
                  Auto-fill
                </button>
              </div>
              <div className="mt-2 space-y-1 text-[11px] text-slate-600">
                <p>
                  Email: <span className="font-mono font-semibold text-slate-800">{data.profile?.email || DEFAULT_EMAIL}</span>
                </p>
                <p>
                  Password:{' '}
                  <span className="font-mono font-semibold text-slate-800">
                    {showHelp ? data.password || DEFAULT_PASSWORD : '••••••••••'}
                  </span>{' '}
                  {!showHelp && (
                    <button
                      type="button"
                      onClick={() => setShowHelp(true)}
                      className="ml-1 font-semibold text-royal-700 underline cursor-pointer"
                    >
                      reveal
                    </button>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            All case updates &amp; preferences persist locally in your browser.
          </div>
        </div>
      </div>
    </div>
  )
}
