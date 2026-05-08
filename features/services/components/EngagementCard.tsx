import type { EngagementModel } from '@/types/service'

type EngagementCardProps = {
  model: EngagementModel
  index: number
}

export default function EngagementCard({ model, index }: EngagementCardProps) {
  return (
    <article className="engagement-card" style={{ animationDelay: `${index * 90}ms` }}>
      <span className="engagement-card-icon" aria-hidden="true">
        {model.icon}
      </span>
      <h3 className="engagement-card-title">{model.label}</h3>
      <p className="engagement-card-desc">{model.desc}</p>
    </article>
  )
}
