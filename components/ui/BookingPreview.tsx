import { cn } from '@/lib/utils'

type BookingPreviewProps = {
    className?: string
}

export default function BookingPreview({ className = '' }: BookingPreviewProps) {
    return (
        <div className={cn('portfolio-booking-wrap', className)} aria-hidden="true">
            <div className="portfolio-booking-blob1" />
            <div className="portfolio-booking-blob2" />
            <div className="portfolio-booking-inner">
                <div className="portfolio-booking-header">
                    <span className="portfolio-booking-tag">Custom Booking</span>
                    <span className="portfolio-booking-num">02</span>
                </div>
                <div className="portfolio-booking-title">Full Booking<br />System</div>
                <div className="portfolio-booking-desc">Admin dashboard, client scheduling, and status management — all in one.</div>
                <div className="portfolio-booking-preview">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/images/custom-booking.png"
                        alt="Custom Booking admin dashboard"
                        className="portfolio-booking-image"
                    />
                </div>
            </div>
        </div>
    )
}