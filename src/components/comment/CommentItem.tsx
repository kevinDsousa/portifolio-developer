import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Avatar } from '@/components/auth/Avatar'
import { userRepository } from '@/repositories/user.repository'
import { useEffect, useState } from 'react'
import type { Database } from '@/lib/supabase'

type UserProfile = Database['public']['Tables']['user_profiles']['Row']

interface CommentItemProps {
  comment: {
    id: string
    user_id: string
    content: string
    created_at: string
  }
}

export function CommentItem({ comment }: CommentItemProps) {
  const [user, setUser] = useState<UserProfile | null>(null)

  useEffect(() => {
    userRepository
      .findById(comment.user_id)
      .then(setUser)
      .catch(() => setUser(null))
  }, [comment.user_id])

  const formattedDate = format(new Date(comment.created_at), "d 'de' MMMM 'de' yyyy 'às' HH:mm", {
    locale: ptBR,
  })

  return (
    <div className="flex gap-3 border-b pb-4 last:border-0">
      <Avatar
        name={user?.name || 'Usuário'}
        avatarUrl={user?.avatar_url}
        gravatarEmail={user?.gravatar_email || undefined}
        className="h-10 w-10"
      />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="font-medium">{user?.name || 'Usuário'}</p>
          <time className="text-xs text-muted-foreground">{formattedDate}</time>
        </div>
        <p className="mt-1 text-sm">{comment.content}</p>
      </div>
    </div>
  )
}

