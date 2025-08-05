import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

interface TestimonialCardProps {
  name: string
  quote: string
  rating: number
  service: string
}

export function TestimonialCard({ name, quote, rating, service }: TestimonialCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 backdrop-blur-[16px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.18)] rounded-[20px] shadow-[0_4px_30px_rgba(0,0,0,0.4)] animate-fade-in">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Star Rating */}
          <div className="flex pt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < rating ? "text-[#FFD700] text-base" : "text-[#B0B0B0] text-base"}>★</span>
            ))}
          </div>
          
          {/* Quote */}
          <blockquote className="space-y-4">
            <p className="text-white text-base leading-[1.5]">"{quote}"</p>
            <footer className="pt-2">
              <div className="font-semibold text-base text-white">{name}</div>
              <div className="text-sm text-[#B0B0B0]">{service}</div>
            </footer>
          </blockquote>
        </div>
      </CardContent>
    </Card>
  )
}

