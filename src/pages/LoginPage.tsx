import { motion } from 'framer-motion'
import { BarChart3, Sparkles, Users2 } from 'lucide-react'
import { LoginForm } from '@/features/auth/components/LoginForm'

export function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-brand p-10 text-white lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_45%)]" />
        <div className="relative flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Nimbus CRM</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative space-y-6"
        >
          <h1 className="max-w-md text-4xl font-semibold leading-tight tracking-tight">
            Every customer relationship, beautifully organized.
          </h1>
          <p className="max-w-sm text-white/80">
            Pipelines, tasks, and meetings in one fast, focused workspace built for modern sales teams.
          </p>
          <div className="flex gap-6 pt-4">
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Users2 className="h-4 w-4" /> 400+ contacts
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <BarChart3 className="h-4 w-4" /> Live analytics
            </div>
          </div>
        </motion.div>

        <p className="relative text-xs text-white/60">© {new Date().getFullYear()} Nimbus CRM. All data is local demo data.</p>
      </div>

      <div className="flex items-center justify-center bg-background px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-sm"
        >
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-semibold tracking-tight">Welcome back</h2>
            <p className="text-sm text-muted-foreground">Sign in to your workspace to continue.</p>
          </div>
          <LoginForm />
        </motion.div>
      </div>
    </div>
  )
}
