import { Avatar as UIAvatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import md5 from 'md5'

interface AvatarProps {
  name: string
  avatarUrl?: string | null
  gravatarEmail?: string | null
  className?: string
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}


export function Avatar({ name, avatarUrl, gravatarEmail, className }: AvatarProps) {
  const initials = getInitials(name)
  
  let imageUrl: string | undefined
  if (avatarUrl) {
    imageUrl = avatarUrl
  } else if (gravatarEmail) {
    const emailHash = md5(gravatarEmail.toLowerCase().trim())
    imageUrl = `https://www.gravatar.com/avatar/${emailHash}?d=404`
  }

  return (
    <UIAvatar className={cn(className)}>
      {imageUrl && <AvatarImage src={imageUrl} alt={name} />}
      <AvatarFallback>{initials}</AvatarFallback>
    </UIAvatar>
  )
}

