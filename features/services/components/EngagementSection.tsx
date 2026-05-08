import { ENGAGEMENT_MODELS } from '@/data/services'
import EngagementCard from './EngagementCard'

export default function EngagementSection() {
  return (
    <section className="engagement-section reveal animate-fade-up-delay" aria-labelledby="engagement-title">
      <p id="engagement-title" className="engagement-eyebrow">
        How We Engage
      </p>

      <div className="engagement-grid">
        {ENGAGEMENT_MODELS.map((model, index) => (
          <EngagementCard key={model.label} model={model} index={index} />
        ))}
      </div>

      <p className="engagement-note">
        All services are scoped individually. Timelines and pricing are confirmed upon consultation.
      </p>
    </section>
  )
}
