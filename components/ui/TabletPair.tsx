import { cn } from '@/lib/utils'

type TabletPairProps = {
  className?: string
}

const tabletItems = [0, 1, 2, 3] as const

function TabletContent({ withModal = false }: { withModal?: boolean }) {
  return (
    <div className="tablet-screen">
      <div className="tablet-tabs">
        <span className="is-on">On Board</span>
        <span>Discontinued</span>
      </div>

      <div className="tablet-search" />

      <div className="tablet-list">
        {tabletItems.map((item) => (
          <div key={item} className="tablet-item">
            <span className={`tablet-dot tablet-dot--${item}`} />
            <div className="tablet-item-lines">
              <span className="tablet-line tablet-line--md" />
              <span className="tablet-line tablet-line--sm" />
            </div>
          </div>
        ))}
      </div>

      {withModal ? (
        <div className="tablet-modal" aria-hidden="true">
          <div className="tablet-modal-top">
            <span className="tablet-line tablet-line--label" />
            <span className="tablet-close">×</span>
          </div>

          <div className="tablet-form-grid">
            {Array.from({ length: 6 }).map((_, index) => (
              <span key={index} className="tablet-input" />
            ))}
          </div>

          <div className="tablet-button-row">
            <span className="tablet-button" />
          </div>
        </div>
      ) : null}
    </div>
  )
}

function Tablet({ variant, withModal = false }: { variant: 'back' | 'front'; withModal?: boolean }) {
  return (
    <div className={`tablet tablet--${variant}`}>
      <div className="tablet-shell">
        <div className="tablet-header">
          <div className="tablet-header-lines">
            <span className="tablet-line tablet-line--tiny" />
            <span className="tablet-line tablet-line--sm" />
            <span className="tablet-line tablet-line--xs" />
          </div>
        </div>

        <TabletContent withModal={withModal} />
      </div>
    </div>
  )
}

export default function TabletPair({ className = '' }: TabletPairProps) {
  return (
    <div className={cn('tablet-pair', className)} aria-hidden="true">
      <Tablet variant="back" />
      <Tablet variant="front" withModal />
    </div>
  )
}
