import type { LucideIcon } from 'lucide-react'

type EmptyStateProps = { icon: LucideIcon; title: string; description: string; action?: string }

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return <section className="empty-state"><Icon size={50} strokeWidth={1.25} /><h1>{title}</h1><p>{description}</p>{action && <button className="primary-button">{action}</button>}</section>
}

