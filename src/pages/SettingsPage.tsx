import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Loader2, Moon, RotateCcw, Sun } from 'lucide-react'
import { z } from 'zod'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import { useUserMutations } from '@/hooks/useUserMutations'
import { db } from '@/api/db'
import { initials } from '@/utils/format'

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  title: z.string().min(1, 'Title is required.'),
  phone: z.string().min(1, 'Phone is required.'),
})
type ProfileFormValues = z.infer<typeof profileSchema>

export function SettingsPage() {
  const { user, setUser } = useAuthStore()
  const { theme, set: setTheme } = useThemeStore()
  const { update } = useUserMutations()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({ resolver: zodResolver(profileSchema) })

  useEffect(() => {
    if (user) reset({ name: user.name, title: user.title, phone: user.phone })
  }, [user, reset])

  if (!user) return null

  async function onSubmit(values: ProfileFormValues) {
    const updated = await update.mutateAsync({ id: user!.id, input: values })
    setUser(updated)
  }

  function handleResetData() {
    db.resetAll()
    toast.success('Demo data reset. Reloading…')
    setTimeout(() => window.location.reload(), 600)
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your profile and workspace preferences.</p>
      </div>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-sm font-semibold text-foreground">Profile</h2>
        <div className="mt-4 flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="text-lg">{initials(user.name)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-foreground">{user.email}</p>
            <Badge variant="outline" className="mt-1 font-medium">
              {user.role === 'ADMIN' ? 'Admin' : 'User'}
            </Badge>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" {...register('name')} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input id="title" {...register('title')} />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" {...register('phone')} />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={!isDirty || update.isPending}>
              {update.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save changes
            </Button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-sm font-semibold text-foreground">Appearance</h2>
        <p className="mt-1 text-sm text-muted-foreground">Choose how Nimbus CRM looks on this device.</p>
        <div className="mt-4 flex gap-3">
          <button
            onClick={() => setTheme('light')}
            className={`flex flex-1 flex-col items-center gap-2 rounded-xl border p-4 transition-colors ${theme === 'light' ? 'border-primary bg-primary/5' : 'border-border'}`}
          >
            <Sun className="h-5 w-5" />
            <span className="text-sm font-medium">Light</span>
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`flex flex-1 flex-col items-center gap-2 rounded-xl border p-4 transition-colors ${theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border'}`}
          >
            <Moon className="h-5 w-5" />
            <span className="text-sm font-medium">Dark</span>
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
        <h2 className="text-sm font-semibold text-destructive">Danger zone</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Reset all demo data back to its original seed state. This clears anything you've created or edited in
          this browser.
        </p>
        <Button variant="outline" className="mt-4 text-destructive hover:text-destructive" onClick={handleResetData}>
          <RotateCcw className="mr-1.5 h-4 w-4" /> Reset demo data
        </Button>
      </section>
    </div>
  )
}
