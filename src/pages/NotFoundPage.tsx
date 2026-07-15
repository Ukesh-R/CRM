import { Link } from 'react-router-dom'
import { CompassIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-lg">
        <CompassIcon className="h-8 w-8" />
      </div>
      <h1 className="text-5xl font-semibold tracking-tight text-foreground">404</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        We couldn't find the page you're looking for. It may have been moved or doesn't exist.
      </p>
      <Button asChild>
        <Link to={ROUTES.dashboard}>Back to dashboard</Link>
      </Button>
    </div>
  )
}
