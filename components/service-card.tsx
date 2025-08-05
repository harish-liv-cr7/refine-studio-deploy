"use client"

import Image from "next/image"
import { Clock, User } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useBooking } from "@/contexts/booking-context"
import { useRouter } from "next/navigation"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

interface ServiceCardProps {
  title: string
  description: string
  price: string
  duration: string
  imageSrc: string
  stylist?: string
  stylistId?: string
}

export function ServiceCard({ title, description, price, duration, imageSrc, stylist, stylistId }: ServiceCardProps) {
  const { setSelectedStylistId } = useBooking()
  const router = useRouter()

  const handleBookClick = () => {
    if (stylistId) {
      setSelectedStylistId(stylistId)

      // Navigate to the booking section
      const bookingSection = document.getElementById("booking")
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // If no stylist ID, just navigate to the booking section
      router.push("#booking")
    }
  }

  const handleTabChange = (value: string) => {
    // Handle tab change logic
  }

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 backdrop-blur-[16px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.18)] rounded-[20px] shadow-[0_4px_30px_rgba(0,0,0,0.4)] animate-fade-in">
      <div className="relative h-48 overflow-hidden rounded-t-[20px]">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105 rounded-t-[16px]"
        />
      </div>
      <CardContent className="p-6">
        <div className="space-y-3">
          <h3 className="font-semibold text-xl text-white">{title}</h3>
          <p className="text-[#B0B0B0] text-sm leading-relaxed">{description}</p>

          {/* Display stylist if provided */}
          {stylist && (
            <div className="flex items-center gap-2 text-sm mt-3">
              <User className="h-4 w-4 text-white" />
              <span className="text-[#B0B0B0]">By {stylist}</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-6 pt-0">
        <div className="space-y-1">
          <p className="font-semibold text-lg text-white">{price}</p>
          <div className="flex items-center gap-2 text-sm text-[#B0B0B0]">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
        </div>
        <Button 
          onClick={handleBookClick}
          className="rounded-[9999px] px-5 py-2.5 bg-black text-white border border-black hover:bg-gray-800 hover:shadow-lg transition-all duration-300"
        >
          Book
        </Button>
      </CardFooter>
    </Card>
  )
}

