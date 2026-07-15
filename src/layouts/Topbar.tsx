import { Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Breadcrumbs } from './Breadcrumbs'
import { NotificationBell } from '@/components/shared/NotificationBell'
import { ProfileMenu } from '@/components/shared/ProfileMenu'
import { ThemeToggle } from '@/components/shared/ThemeToggle'

interface TopbarProps {
  onMenuClick: () => void
  onSearchClick: () => void
}

export function Topbar({ onMenuClick, onSearchClick }: TopbarProps) {
  const isMac = typeof navigator !== 'undefined' && navigator.platform.toLowerCase().includes('mac')

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick} aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </Button>

      <div className="hidden min-w-0 flex-1 lg:block">
        <Breadcrumbs />
      </div>

      <button
        onClick={onSearchClick}
        className="ml-auto flex w-full max-w-xs items-center gap-2 rounded-lg border border-input bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted sm:ml-0 lg:ml-auto"
      >
        <Search className="h-4 w-4" />
        <span className="hidden truncate sm:inline">Search…</span>
        <kbd className="ml-auto hidden rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium sm:inline">
          {isMac ? '⌘K' : 'Ctrl K'}
        </kbd>
      </button>

      <div className="flex items-center gap-1">
        <ThemeToggle />
        <NotificationBell />
        <ProfileMenu />
      </div>
    </header>
  )
}
