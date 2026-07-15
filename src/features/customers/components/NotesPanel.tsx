import { useState } from 'react'
import { Loader2, Pin, PinOff, Send, Trash2 } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/shared/EmptyState'
import { useNotes, useNoteMutations } from '@/hooks/useNotes'
import { useAuthStore } from '@/store/authStore'
import { formatRelativeTime } from '@/utils/format'
import { MessageSquare } from 'lucide-react'

export function NotesPanel({ customerId }: { customerId: string }) {
  const { data: notes, isLoading } = useNotes(customerId)
  const { create, togglePin, remove } = useNoteMutations(customerId)
  const user = useAuthStore((s) => s.user)
  const [content, setContent] = useState('')

  function handleAdd() {
    if (!content.trim() || !user) return
    create.mutate(
      { customerId, authorId: user.id, content: content.trim() },
      { onSuccess: () => setContent('') },
    )
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-3">
        <Textarea
          placeholder="Add a note about this customer…"
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="mt-2 flex justify-end">
          <Button size="sm" onClick={handleAdd} disabled={!content.trim() || create.isPending}>
            {create.isPending ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Send className="mr-1.5 h-3.5 w-3.5" />}
            Add note
          </Button>
        </div>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading notes…</p>
      ) : !notes || notes.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No notes yet" description="Notes you add will show up here." />
      ) : (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li key={note.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm text-foreground">{note.content}</p>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => togglePin.mutate(note.id)}
                    className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
                  >
                    {note.pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    onClick={() => remove.mutate(note.id)}
                    className="rounded-md p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    aria-label="Delete note"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                {note.pinned && 'Pinned · '}
                {formatRelativeTime(note.createdAt)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
