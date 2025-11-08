import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Briefcase, Calendar, Users, X, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Notification } from './NotificationBell'

interface NotificationItemProps {
  notification: Notification
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
  onClose: () => void
}

export const NotificationItem = ({
  notification,
  onMarkAsRead,
  onDelete,
  onClose
}: NotificationItemProps) => {
  const navigate = useNavigate()

  const getIcon = () => {
    switch (notification.type) {
      case 'job':
        return <Briefcase className="w-5 h-5 text-blue-500" />
      case 'event':
        return <Calendar className="w-5 h-5 text-purple-500" />
      case 'connection':
        return <Users className="w-5 h-5 text-green-500" />
      default:
        return <Circle className="w-5 h-5 text-muted-foreground" />
    }
  }

  const handleClick = () => {
    if (!notification.is_read) {
      onMarkAsRead(notification.id)
    }
    
    // Navigate based on notification type
    if (notification.type === 'job') {
      navigate('/students/events')
    } else if (notification.type === 'event') {
      navigate('/students/events')
    } else if (notification.type === 'connection') {
      navigate('/students/search')
    }
    
    onClose()
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (seconds < 60) return 'Just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div
      className={cn(
        'p-4 hover:bg-muted/50 transition-colors cursor-pointer relative group',
        !notification.is_read && 'bg-primary/5'
      )}
      onClick={handleClick}
    >
      <div className="flex gap-3">
        <div className="flex-shrink-0 mt-1">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className={cn(
              'text-sm font-medium',
              !notification.is_read && 'font-semibold'
            )}>
              {notification.title}
            </h4>
            {!notification.is_read && (
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {notification.message}
          </p>
          <span className="text-xs text-muted-foreground mt-2 block">
            {getTimeAgo(notification.created_at)}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2"
          onClick={(e) => {
            e.stopPropagation()
            onDelete(notification.id)
          }}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
