"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Phone, MessageSquare, User } from "lucide-react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"
import { useBooking } from "@/contexts/booking-context"

  // Staff data with phone numbers and optional Booksy URLs
  const staffMembers = [
  {
    id: "stylist1",
    name: " Yanet Mendoza",
    role: "Senior Stylist",
    specialties: ["Haircuts", "beard trims", "kids haircuts"],
    image: "yanetred.jpg",
    phone: "(432) 385-9381",
    booksyUrl: "https://booksy.com/en-us/92903_yanet-kutz_barber-shop_36585_odessa#ba_s=sh_1", // Optional
  },
  {
    id: "stylist2",
    name: "Jose Luis Sanchez",
    role: " Barber",
    specialties: ["male haircuts", "beard trims", "kids haircuts"],
    image: "joseLuis.jpeg",
    phone: "(432) 813-6873",
    booksyUrl: "https://booksy.com/en-us/1132148_joseluis-sanchez_barber-shop_36585_odessa#ba_s=sh_1", // No Booksy link
  },
  {
    id: "stylist3",
    name: "Lily Gallegos",
    role: "Nail Technician",
    specialties: ["Manicures", "Pedicures", "Nail Art"],
    image: "/Lily.jpeg",
    phone: "(123) 456-7892",
    booksyUrl: "https://booksy.com/en-us/1408726_refine-studio_nail-salon_36585_odessa?do=invite&_branch_match_id=1318834396752231070&utm_medium=profile_share_from_profile&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT07J0UvKz88urtRLzs%2FVdzL3MypK8jC2CEyyrytKTUstKsrMS49PKsovL04tsnVNSU8FAFJvC286AAAA",
  },
  {
    id: "stylist4",
    name: "Pam Chavez",
    role: "barber",
    specialties: ["male haircuts", "beard trims",],
    image: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/1290693/biz_photo/e15a870df7ff4b4da49b6d5eac3888-pam-biz-photo-910db9f2679f40e3b1707a30ba21ba-booksy.jpeg?size=640x427",
    phone: "(432) 853-6030",
    booksyUrl: "https://booksy.com/en-us/1290693_pam_barber-shop_36585_odessa#ba_s=sr_1",
  },
  {
    id: "stylist5",
    name: "Dahayra Arellano",
    role: "Lash artist , Cosmetologist",
    specialties: ["Lash extensions", "Cosmetology"],
    image: "glam.jpeg",
    phone: "(123) 456-7893",
    booksyUrl: "https://glambydee1993.glossgenius.com/services",
  },
  {
    id: "stylist6",
    name: "Destanie Bejarano",
    role: "hair stylist",
    specialties: ["haircuts"],
    image: "destini.jpeg",
    phone: "(432) 225-2899",
    booksyUrl: "",
  },
]

export function BookingSection() {
  const { selectedStylistId, setSelectedStylistId } = useBooking()
  const [selectedStaff, setSelectedStaff] = useState(staffMembers[0].id)
  const [selectedService, setSelectedService] = useState("hair")
  const [contactMethod, setContactMethod] = useState<"call" | "text" | "online">("online")
  const [activeTab, setActiveTab] = useState("staff")

  // Update selected staff when selectedStylistId changes
  useEffect(() => {
    if (selectedStylistId) {
      setSelectedStaff(selectedStylistId)
      setActiveTab("staff")

      // Clear the selected stylist ID after it's been used
      setSelectedStylistId(null)
    }
  }, [selectedStylistId, setSelectedStylistId])

  const selectedStaffMember = staffMembers.find((staff) => staff.id === selectedStaff)

  // Set default contact method based on Booksy availability
  useEffect(() => {
    if (selectedStaffMember?.booksyUrl) {
      setContactMethod("online")
    } else {
      setContactMethod("call")
    }
  }, [selectedStaff, selectedStaffMember])

  // Auto-select online booking if available
  useEffect(() => {
    if (selectedStaffMember?.booksyUrl) {
      setContactMethod("online")
    }
  }, [selectedStaffMember])

  const handleBooking = () => {
    if (selectedStaffMember) {
      if (contactMethod === "online" && selectedStaffMember.booksyUrl) {
        window.open(selectedStaffMember.booksyUrl, "_blank")
      } else if (contactMethod === "call") {
        window.location.href = `tel:${selectedStaffMember.phone.replace(/[^0-9]/g, "")}`
      } else if (contactMethod === "text") {
        window.location.href = `sms:${selectedStaffMember.phone.replace(/[^0-9]/g, "")}?body=Hi ${selectedStaffMember.name}, I'd like to book an appointment for ${selectedService} services.`
      }
    }
  }

  return (
    <div className="mt-8 w-full max-w-7xl mx-auto">
      <Card className="backdrop-blur-[16px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.18)] rounded-[20px] shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-1 bg-transparent border-none p-0">
              <TabsTrigger 
                value="staff" 
                className="rounded-[9999px] px-6 py-3 bg-transparent border border-white text-white data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-300 hover:bg-white/10"
              >
                Choose Staff
              </TabsTrigger>
            </TabsList>
            <TabsContent value="staff" className="mt-8">
              <h3 className="text-2xl font-bold mb-6 text-white">Select Your Stylist</h3>
              <RadioGroup value={selectedStaff} onValueChange={setSelectedStaff} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {staffMembers.map((staff) => (
                  <div key={staff.id} className="relative">
                    <RadioGroupItem value={staff.id} id={staff.id} className="peer sr-only" />
                    <Label
                      htmlFor={staff.id}
                      className="flex flex-col gap-3 p-4 border border-[rgba(255,255,255,0.1)] rounded-[20px] cursor-pointer hover:bg-[rgba(255,255,255,0.05)] peer-data-[state=checked]:border-white peer-data-[state=checked]:bg-[rgba(255,255,255,0.1)] transition-all duration-300 backdrop-blur-[8px] bg-[rgba(255,255,255,0.03)] h-[200px]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative h-16 w-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-[rgba(255,255,255,0.2)]">
                          <Image src={staff.image || "/placeholder.svg"} alt={staff.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-base text-white truncate">{staff.name}</h4>
                          <p className="text-sm text-[#B0B0B0] truncate">{staff.role}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {staff.specialties.map((specialty, index) => (
                          <span key={index} className="text-xs bg-[rgba(255,255,255,0.1)] text-white px-2 py-0.5 rounded-full border border-[rgba(255,255,255,0.2)]">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </TabsContent>
          </Tabs>

          {selectedStaffMember && (
            <div className="mt-8 pt-8 border-t border-[rgba(255,255,255,0.1)]">
              <h3 className="font-semibold mb-4 text-white">How would you like to book with {selectedStaffMember.name}?</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Button
                  variant={contactMethod === "call" ? "default" : "outline"}
                  className={`flex gap-2 justify-center rounded-[9999px] px-6 py-3 transition-all duration-300 ${
                    contactMethod === "call" 
                      ? "bg-white text-black hover:bg-gray-100" 
                      : "bg-transparent text-white border-white hover:bg-white/10"
                  }`}
                  onClick={() => setContactMethod("call")}
                >
                  <Phone className="h-4 w-4" />
                  Call
                </Button>

                <Button
                  variant={contactMethod === "text" ? "default" : "outline"}
                  className={`flex gap-2 justify-center rounded-[9999px] px-6 py-3 transition-all duration-300 ${
                    contactMethod === "text" 
                      ? "bg-white text-black hover:bg-gray-100" 
                      : "bg-transparent text-white border-white hover:bg-white/10"
                  }`}
                  onClick={() => setContactMethod("text")}
                >
                  <MessageSquare className="h-4 w-4" />
                  Text
                </Button>
              </div>

              <Button 
                onClick={handleBooking} 
                className="w-full rounded-[9999px] px-8 py-4 bg-black text-white border border-black hover:bg-gray-800 hover:shadow-lg transition-all duration-300 font-semibold text-base"
              >
                {contactMethod === "online" ? "Book Online" : contactMethod === "call" ? "Call Now" : "Text Now"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}