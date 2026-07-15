import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Building2, CalendarClock, CheckSquare, Users } from 'lucide-react'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { listCustomers } from '@/api/customer'
import { listTasks } from '@/api/task'
import { listMeetings } from '@/api/meeting'
import { ROUTES } from '@/constants/routes'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange: setOpen }: CommandPaletteProps) {
  const navigate = useNavigate()

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(!open)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, setOpen])

  const { data: customers } = useQuery({
    queryKey: ['search', 'customers'],
    queryFn: () => listCustomers({ pageSize: 1000 }),
    enabled: open,
    staleTime: 60_000,
  })
  const { data: tasks } = useQuery({
    queryKey: ['search', 'tasks'],
    queryFn: () => listTasks(),
    enabled: open,
    staleTime: 60_000,
  })
  const { data: meetings } = useQuery({
    queryKey: ['search', 'meetings'],
    queryFn: () => listMeetings(),
    enabled: open,
    staleTime: 60_000,
  })

  function go(path: string) {
    setOpen(false)
    navigate(path)
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search customers, tasks, meetings…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Customers">
          {customers?.data.slice(0, 6).map((c) => (
            <CommandItem key={c.id} value={`${c.name} ${c.company}`} onSelect={() => go(ROUTES.customerDetail(c.id))}>
              <Users className="mr-2 h-4 w-4" />
              <span>{c.name}</span>
              <span className="ml-2 text-xs text-muted-foreground">{c.company}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Tasks">
          {tasks?.slice(0, 6).map((t) => (
            <CommandItem key={t.id} value={t.title} onSelect={() => go(ROUTES.tasks)}>
              <CheckSquare className="mr-2 h-4 w-4" />
              <span>{t.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Meetings">
          {meetings?.slice(0, 6).map((m) => (
            <CommandItem key={m.id} value={m.title} onSelect={() => go(ROUTES.meetings)}>
              <CalendarClock className="mr-2 h-4 w-4" />
              <span>{m.title}</span>
              <span className="ml-2 text-xs text-muted-foreground">{m.customerName}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Go to">
          <CommandItem onSelect={() => go(ROUTES.dashboard)}>
            <Building2 className="mr-2 h-4 w-4" />
            Dashboard
          </CommandItem>
          <CommandItem onSelect={() => go(ROUTES.customers)}>
            <Users className="mr-2 h-4 w-4" />
            Customers
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
