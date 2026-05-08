import Image from 'next/image'
import TabletPair from '@/components/ui/TabletPair'
import BookingPreview from '@/components/ui/BookingPreview'

type PortfolioBlockProps = {
    title: string
    className: string
    showTablets?: boolean
    showRobot?: boolean
    showBooking?: boolean
}

export default function PortfolioBlock({
    title,
    className,
    showTablets = true,
    showRobot = false,
    showBooking = false,
}: PortfolioBlockProps) {
    return (
        <article className={`portfolio-block ${className} animate-fade-up`}>
            <div className="portfolio-block-surface" />

            {showTablets ? <TabletPair className="animate-float-soft" /> : null}

            {showRobot ? (
                <div className="portfolio-robot-wrap animate-float-soft" aria-hidden="true">
                    <Image
                        src="/images/chatbot-robot.png"
                        alt="Chatbot AI robot illustration"
                        width={320}
                        height={320}
                        className="portfolio-robot-image"
                        priority
                    />
                    <div className="portfolio-robot-shadow" />
                </div>
            ) : null}

            {showBooking ? <BookingPreview className="animate-float-soft" /> : null}

            <h2 className="portfolio-block-title">{title}</h2>
        </article>
    )
}