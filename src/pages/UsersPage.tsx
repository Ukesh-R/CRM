import { useState } from 'react'
import { Plus, Shield, Trash2, User as UserIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { TableSkeleton } from '@/components/shared/LoadingSkeletons'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { UserFormModal } from '@/features/users/components/UserFormModal'
import { useUsers } from '@/hooks/useUsers'
import { useUserMutations } from '@/hooks/useUserMutations'
import { useAuthStore } from '@/store/authStore'
import { initials } from '@/utils/format'
import type { User } from '@/types/user'
import type { UserFormValues } from '@/features/users/schemas'

export function UsersPage() {
  const currentUser = useAuthStore((s) => s.user)
  const { data: users, isLoading } = useUsers()
  const { create, remove } = useUserMutations()

  const [formOpen, setFormOpen] = useState(false)
  const [deleting, setDeleting] = useState<User | null>(null)

  async function handleCreate(values: UserFormValues) {
    await create.mutateAsync({ ...values, avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(values.email)}` })
    setFormOpen(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Users</h1>
          <p className="text-sm text-muted-foreground">Manage who has access to this workspace.</p>
        </div>
        <Button onClick={() => setFormOpen(true)}>
          <Plus className="mr-1.5 h-4 w-4" /> Add user
        </Button>
      </div>

      {isLoading ? (
        <TableSkeleton rows={5} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {users?.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{initials(user.name)}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{user.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1 font-medium">
                      {user.role === 'ADMIN' ? <Shield className="h-3 w-3" /> : <UserIcon className="h-3 w-3" />}
                      {user.role === 'ADMIN' ? 'Admin' : 'User'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{user.phone}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      disabled={user.id === currentUser?.id}
                      onClick={() => setDeleting(user)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <UserFormModal open={formOpen} onOpenChange={setFormOpen} onSubmit={handleCreate} submitting={create.isPending} />

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Remove user"
        description={`This will revoke ${deleting?.name ?? 'this user'}'s access to the workspace.`}
        confirmLabel="Remove"
        destructive
        loading={remove.isPending}
        onConfirm={() => {
          if (!deleting) return
          remove.mutate(deleting.id, { onSuccess: () => setDeleting(null) })
        }}
      />
    </div>
  )
}
