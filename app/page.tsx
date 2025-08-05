"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Clock,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Star,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { ServiceCard } from "@/components/service-card"
import { TestimonialCard } from "@/components/testimonial-card"
import { GallerySection } from "@/components/gallery-section"
import { BookingSection } from "@/components/booking-section"
import { BookingProvider } from "@/contexts/booking-context"

export default function Home() {
  const [showAllServices, setShowAllServices] = useState(false)
  const [activeTab, setActiveTab] = useState("barber")
  const [isScrolled, setIsScrolled] = useState(false)

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Define the number of services to show initially
  const initialServicesToShow = 3

  // Hair services data
  const barberServices = [
    {
      title: "Haircut and Beard Trim",
      description: "Standard beard work with blade.",
      price: "From 15",
      duration: "15 mins",
      imageSrc: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/92903/inspiration/754aa7d7595d4b78b13315a69347e8-yanet-kutz-inspiration-98fbf198aa4f49409036e60b0f4c4b-booksy.jpeg?size=1170x1170",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
    {
      title: "Men's Haircuts",
      description: "Standard haircut with clippers and shears.",
      price: "From $40",
      duration: "50 mins",
      imageSrc: "teen.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
    {
      title: "Men's Haircuts",
      description: "any type of fade with clippers and shears included, Line ups are included if asked for. by Jose Luis",
      price: "From $35",
      duration: "50 mins",
      imageSrc: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/1132148/inspiration/fa922c698fe1482e811c6f06718306-joseluis-sanchez-inspiration-edd9ea785a72421e9cc38e790de306-booksy.jpeg?size=360x360",
      stylist: "Jose Luis",
      stylistId: "stylist2"
    },
    {
      title: "Haircut and Beard Trim",
      description: "Any type of haircut with beard work using clippers and shears. Line up (edge up) with trimmers and razor.",
      price: "From $40",
      duration: "1 hour",
      imageSrc: "haircutb.jpeg",
      stylist: "Jose Luis",
      stylistId: "stylist2"
    },
    {
      title: "Toddler Cuts",
      description: "kids haircuts.",
      price: "From 35",
      duration: "40 min",
      imageSrc: "kidscut.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
    {
      title: "Kids Cuts",
      description: "kids haircuts.",
      price: "From 35",
      duration: "40 min",
      imageSrc: "josekids.jpeg",
      stylist: "Jose Luis",
      stylistId: "stylist2"
    },
    {
      title: "Men's Haircut",
      description: "Standard mens haircut.",
      price: "From 35+",
      duration: "50 min",
      imageSrc: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/1290693/inspiration/418ca23c895e4f1aa4b1092c219924-pam-inspiration-793fbf7a2a3e42e98137c27f058446-booksy.jpeg?size=1170x1170",
      stylist: "Pam Chavez",
      stylistId: "stylist4"
    },
    {
      title: "Men's Design",
      description: "Design of your choice.",
      price: "From 15+",
      duration: "15 min",
      imageSrc:"https://d2zdpiztbgorvt.cloudfront.net/region1/us/1290693/inspiration/4cf25ea8dc064acca8e9fb0ab365e4-pam-inspiration-4c2aaf62db684a26a8eb26e1193b36-booksy.jpeg?size=1170x1170",
      stylist: "Pam Chavez",
      stylistId: "stylist4"
    },
    {
      title: "Baby Cuts",
      description: "baby haircuts.",
      price: "From 25",
      duration: "20 min",
      imageSrc: "baby.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
  ]

  const nailServices = [
    {
      title: "Manicure",
      description: "Classic or gel manicures with a wide range of colors to choose from.",
      price: "From $30+",
      duration: "40 mins",
      imageSrc: "https://images.pexels.com/photos/939836/pexels-photo-939836.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Soak Off",
      description: ".",
      price: "From $20+",
      duration: "30 mins",
      imageSrc: "https://images.pexels.com/photos/1138149/pexels-photo-1138149.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Overlay",
      description: ".",
      price: "From $45+",
      duration: "45 mins",
      imageSrc: "red.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Fill",
      description: ".",
      price: "From $50",
      duration: "1h 50min",
      imageSrc: "spotblue.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Acrylic Nails Size 1-2(s)",
      description: ".",
      price: "From $55+",
      duration: "1 hour",
      imageSrc: "cow.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Acrylic Nails Size 1-2(S)",
      description: ".",
      price: "From $55+",
      duration: "1 hour",
      imageSrc: "pink.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Acrylic Nails Size 3-4(M)",
      description: ".",
      price: "From $60+",
      duration: "1h 30min",
      imageSrc: "blue.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Acrylic Nails Size 5-6(L)",
      description: ".",
      price: "From $65+",
      duration: "1h 55min",
      imageSrc: "bow.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Acrylic Nails Size 7-8(XL)",
      description: ".",
      price: "From $75+",
      duration: "2h 20min",
      imageSrc: "https://images.pexels.com/photos/15491630/pexels-photo-15491630.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Acrylic Nails Size (XXL)",
      description: ".",
      price: "From $100",
      duration: "3 hours",
      imageSrc: "https://images.pexels.com/photos/2268404/pexels-photo-2268404.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
    {
      title: "Dry Acrylic Pedicure",
      description: ".",
      price: "From $55+",
      duration: "3 hours",
      imageSrc: "https://images.pexels.com/photos/13059141/pexels-photo-13059141.jpeg",
      stylist: "Lily Gallegos",
      stylistId: "stylist3"
    },
  ]

  const womensServices = [
    {
      title: "Women's Haircut and Styling",
      description: "Layered Haircut and Styling",
      price: "From $45",
      duration: "45 mins",
      imageSrc: "https://images.pexels.com/photos/3993469/pexels-photo-3993469.jpeg",
      stylist: "Destanie Bejarano",
      stylistId: "stylist6"
    },
    {
      title: "Color",
      description: "Enhance your natural shade or try something new with a single-process color.",
      price: "From $125+",
      duration: "2+ hours",
      imageSrc: "https://images.pexels.com/photos/8468036/pexels-photo-8468036.jpeg",
      stylist: "Destanie Bejarano or Yanet Mendoza",
      stylistId: "stylist6"
    },

    {
      title: "Shampoo",
      description: "Enjoy a relaxing shampoo treatment that gently cleanses the scalp and hair, promoting healthy shine and softness.",
      price: "From $45",
      duration: "45 mins",
      imageSrc: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
    {
      title: "Kids Cut",
      description: "",
      price: "From $35",
      duration: "30 mins",
      imageSrc: "https://cdn.pixabay.com/photo/2018/02/22/17/16/hairdresser-3173438_1280.jpg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
    {
      title: "Root Touch Up Single Color",
      description: "Refresh your color and maintain a seamless look with a root touch-up using single-process color. Perfect for covering grays or maintaining your existing shade.",
      price: "From $70+",
      duration: "1h 30 min ",
      imageSrc: "https://images.pexels.com/photos/3993311/pexels-photo-3993311.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
    {
      title: "Women's Perm Long",
      description: "Add lasting volume, texture, and waves with a customized perm designed for long hair. Includes consultation, perm solution, and finishing style for beautiful, defined curls.",
      price: "From $150+",
      duration: "2h 55min ",
      imageSrc: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
    {
      title: "Little Girls Perm Shoulder Length",
      description: "A gentle perm service designed for young girls with shoulder-length hair. Adds soft, bouncy curls while keeping comfort and care in mind throughout the process.",
      price: "From $100+",
      duration: "2h 30 min ",
      imageSrc: "https://images.pexels.com/photos/12920698/pexels-photo-12920698.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1"
    },
  ]

  const lashServices = [
    {
      title: "Wispy",
      description: "$25 deposit required.",
      price: "From $120",
      duration: "1h 50min",
      imageSrc: "wispy.jpeg",
      stylist: "Daharya Arellano",
      stylistId: "stylist5"
    },
    {
      title: "Hybrid",
      description: "$25 deposit required.",
      price: "From $100",
      duration: "1h 30min",
      imageSrc: "hybrid.jpeg",
      stylist: "Daharya Arellano",
      stylistId: "stylist5"
    },
    {
      title: "Lashlift",
      description: "$25 deposit required.",
      price: "From $65",
      duration: "1h",
      imageSrc: "lashlift.jpeg",
      stylist: "Daharya Arellano",
      stylistId: "stylist5"
    },
    {
      title: "Megas",
      description: "$25 deposit required.",
      price: "From $130",
      duration: "1h 50min",
      imageSrc: "/placeholder.svg?height=300&width=400",
      stylist: "Daharya Arellano",
      stylistId: "stylist5"
    },
    {
      title: "Mega Fill",
      description: "$25 deposit required.",
      price: "From $100",
      duration: "1h 20min",
      imageSrc: "/placeholder.svg?height=300&width=400",
      stylist: "Daharya Arellano",
      stylistId: "stylist5"
    },
    {
      title: "Volume",
      description: "$25 deposit required.",
      price: "From $110",
      duration: "1h 50min",
      imageSrc: "/placeholder.svg?height=300&width=400",
      stylist: "Daharya Arellano",
      stylistId: "stylist5"
    },
    
  ]
  const waxServices = [
    {
      title: "Whole Face Wax",
      description: ".",
      price: "From $45",
      duration: "15 min",
      imageSrc: "https://images.pexels.com/photos/5069412/pexels-photo-5069412.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1",
    },
    {
      title: "Nose, Eye or Upper Lip",
      description: ".",
      price: "From $15",
      duration: "15 min",
      imageSrc: "https://images.pexels.com/photos/7755531/pexels-photo-7755531.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1",
    },
    {
      title: "Brow Wax",
      description: ".",
      price: "From $10",
      duration: "10 min",
      imageSrc: "https://images.pexels.com/photos/8558248/pexels-photo-8558248.jpeg",
      stylist: "Dahayra Arellano",
      stylistId: "stylist5",
    },
    {
      title: "Brazilian Wax",
      description: ".",
      price: "From $65",
      duration: "30 min",
      imageSrc: "https://images.pexels.com/photos/15764070/pexels-photo-15764070.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1",
    },
    {
      title: "Bikini Wax (Side Only)",
      description: ".",
      price: "From $30",
      duration: "15 min",
      imageSrc: "https://images.pexels.com/photos/15577126/pexels-photo-15577126.jpeg",
      stylist: "Yanet Mendoza",
      stylistId: "stylist1",
    },
  ]

  // Get the active services based on the current tab
  const getActiveServices = () => {
    switch (activeTab) {
      case "barber":
        return barberServices
      case "nails":
        return nailServices
      case "womens":
        return womensServices
      case "lashes":
        return lashServices
      case "waxing":
        return waxServices
      default:
        return barberServices
    }
  }

  // Get the services to display based on showAllServices state
  const servicesToDisplay = showAllServices ? getActiveServices() : getActiveServices().slice(0, initialServicesToShow)

  // Toggle function for the "View Full Service Menu" button
  const toggleServiceDisplay = () => {
    setShowAllServices(!showAllServices)
  }

  // Handle tab change
  const handleTabChange = (value) => {
    setActiveTab(value)
    setShowAllServices(false) // Reset to show only initial services when changing tabs
  }

      return (
      <BookingProvider>
        <div className="flex min-h-screen flex-col bg-[#0F0F0F] scroll-smooth">
        {/* Navigation */}
        <header className="sticky top-0 z-40 w-full flex justify-center pt-6">
          <div className="w-full max-w-[1200px] mx-4 md:mx-6">
            <div className={`${isScrolled ? 'backdrop-blur-[15px]' : 'backdrop-blur-[10px]'} bg-[rgba(18,18,18,0.6)] border border-white/10 rounded-[16px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-300`}>
              <div className={`flex ${isScrolled ? 'h-14 md:h-16' : 'h-16 md:h-20'} items-center justify-between px-6 md:px-8 transition-all duration-300`}>
                <div className="flex items-center gap-3">
                  <Image
                    src="refine-logo.svg"
                    alt="Refine Studio logo"
                    width={120}
                    height={40}
                    className="h-8 md:h-10"
                  />
                </div>
                <nav className="hidden md:flex gap-8">
                  <Link href="#services" className="text-sm font-semibold text-[#B0B0B0] hover:text-white transition-all duration-300 relative group">
                    Services
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                  <Link href="#gallery" className="text-sm font-semibold text-[#B0B0B0] hover:text-white transition-all duration-300 relative group">
                    Gallery
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                  <Link href="#testimonials" className="text-sm font-semibold text-[#B0B0B0] hover:text-white transition-all duration-300 relative group">
                    Testimonials
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                  <Link href="#contact" className="text-sm font-semibold text-[#B0B0B0] hover:text-white transition-all duration-300 relative group">
                    Contact
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </nav>
                {/* Mobile menu button */}
                <button className="md:hidden p-2 text-white hover:text-[#d4af37] transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <div>
                  <Button asChild className="rounded-[9999px] px-6 py-2.5 bg-white text-black border border-[#d4af37] hover:bg-gray-100 hover:shadow-[0_0_10px_rgba(212,175,55,0.5)] transition-all duration-300 font-semibold text-sm font-inter">
                    <Link href="#booking">Book Now</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Deep Black Background */}
            <div className="absolute inset-0 bg-[#0F0F0F]" />
            
            {/* Animated Background Blobs */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#A084CA] rounded-full blur-[80px] opacity-30 animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#2B2B2B] rounded-full blur-[80px] opacity-40 animate-pulse" style={{animationDelay: '2s'}}></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#6B5B95] rounded-full blur-[80px] opacity-25 animate-pulse" style={{animationDelay: '4s'}}></div>
            </div>
            
            {/* Frosted Glass Card */}
            <div className="relative z-20 w-full max-w-4xl mx-auto px-4 md:px-6">
              <div 
                className="mx-auto max-w-[800px] backdrop-blur-[20px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.18)] rounded-[24px] p-12 md:p-16 shadow-[0_4px_60px_rgba(0,0,0,0.4)]"
              >
                <div className="text-center space-y-6">
                  <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
                    Welcome to Refine Studio
                  </h1>
                  <p className="font-inter text-lg md:text-xl text-[#B0B0B0] max-w-2xl mx-auto leading-relaxed">
                    Where beauty meets relaxation. Experience premium salon services in an elegant atmosphere.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-4">
                    <Button 
                      size="lg" 
                      className="rounded-[9999px] px-7 py-3.5 bg-white hover:bg-gray-100 text-black border border-white hover:border-gray-200 hover:shadow-lg hover:shadow-white/20 transition-all duration-300 font-inter font-semibold text-base"
                      asChild
                    >
                      <Link href="#booking">Book Appointment</Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="rounded-[9999px] px-7 py-3.5 bg-transparent hover:bg-white/10 text-white border-white hover:border-white/80 hover:shadow-lg hover:shadow-white/20 transition-all duration-300 font-inter font-semibold text-base"
                      asChild
                    >
                      <Link href="#services">Explore Services</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section className="py-12 md:py-24 bg-[#0F0F0F] relative">
            {/* Background Blobs for About Section */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#2B2B2B] rounded-full blur-[60px] opacity-30 animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-1/3 left-1/4 w-56 h-56 bg-[#A084CA] rounded-full blur-[60px] opacity-25 animate-pulse" style={{animationDelay: '3s'}}></div>
            </div>
            
            <div className="container px-4 md:px-6 relative z-10">
              <div className="max-w-[1200px] mx-auto">
                <div 
                  className="backdrop-blur-[20px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.18)] rounded-[24px] p-16 shadow-[0_4px_60px_rgba(0,0,0,0.4)]"
                >
                  <div className="grid gap-12 lg:grid-cols-2 lg:gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-6 animate-fade-in" style={{animationDelay: '0.4s'}}>
                      <h2 className="text-4xl font-bold tracking-tight text-white" style={{fontFamily: 'DM Serif Display, serif'}}>
                        About Refine Studio
                      </h2>
                      <div className="space-y-4">
                        <p className="text-[#B0B0B0] leading-[1.7] text-base">
                          Refine Studio is a premium salon dedicated to enhancing your natural beauty. Our team of skilled
                          professionals is committed to providing exceptional service in a relaxing environment.
                        </p>
                        <p className="text-[#B0B0B0] leading-[1.7] text-base">
                          We use only high-quality products and stay updated with the latest trends and techniques to ensure
                          you receive the best care possible.
                        </p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-[#B0B0B0]">
                          <Clock className="h-5 w-5 text-white flex-shrink-0" />
                          <div>
                            <span className="font-semibold text-white">Mon-Sat: 9am-7pm</span>
                            <br />
                            <span className="text-sm">Sunday by Appointment</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 text-[#B0B0B0]">
                          <MapPin className="h-5 w-5 text-white flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-white">412 W 10th St</span>
                            <br />
                            <span>Odessa, TX 79761</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Image */}
                    <div className="relative aspect-video overflow-hidden rounded-[20px] lg:aspect-square animate-fade-in" style={{animationDelay: '0.6s'}}>
                      <Image
                        src="outside.jpeg"
                        alt="Salon atmosphere"
                        fill
                        className="object-cover shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="py-32 bg-[#0F0F0F] relative -scroll-mt-8">
            {/* Soft Radial Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[800px] h-[600px] bg-[#A084CA] rounded-full blur-[120px] opacity-20"></div>
            </div>
            
            {/* Background Blobs for Services Section */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-[#6B5B95] rounded-full blur-[70px] opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
              <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-[#2B2B2B] rounded-full blur-[70px] opacity-30 animate-pulse" style={{animationDelay: '4s'}}></div>
            </div>
            
            <div className="container px-4 md:px-6 relative z-10">
              <div className="flex flex-col items-center justify-center space-y-12 text-center animate-fade-in">
                <div className="space-y-6">
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white" style={{fontFamily: 'DM Serif Display, serif'}}>
                    Our Services
                  </h2>
                  <p className="mx-auto max-w-[700px] text-[#B0B0B0] text-lg">
                    Discover our range of premium beauty and hair services designed to make you look and feel your best.
                  </p>
                </div>
              </div>
              <Tabs defaultValue="barber" className="mt-16" onValueChange={handleTabChange}>
                <div className="flex justify-center mb-12">
                  <TabsList className="flex justify-center gap-6 bg-transparent border-none p-0">
                    <TabsTrigger 
                      value="barber" 
                      className="rounded-[9999px] px-8 py-4 bg-transparent border border-white text-white data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-300 hover:bg-white/10 hover:scale-105"
                    >
                      Barber Cuts
                    </TabsTrigger>
                    <TabsTrigger 
                      value="womens" 
                      className="rounded-[9999px] px-8 py-4 bg-transparent border border-white text-white data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-300 hover:bg-white/10 hover:scale-105"
                    >
                      Women's
                    </TabsTrigger>
                    <TabsTrigger 
                      value="nails" 
                      className="rounded-[9999px] px-8 py-4 bg-transparent border border-white text-white data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-300 hover:bg-white/10 hover:scale-105"
                    >
                      Nails
                    </TabsTrigger>
                    <TabsTrigger 
                      value="lashes" 
                      className="rounded-[9999px] px-8 py-4 bg-transparent border border-white text-white data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-300 hover:bg-white/10 hover:scale-105"
                    >
                      Lashes
                    </TabsTrigger>
                    <TabsTrigger 
                      value="waxing" 
                      className="rounded-[9999px] px-8 py-4 bg-transparent border border-white text-white data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-300 hover:bg-white/10 hover:scale-105"
                    >
                      Waxing
                    </TabsTrigger>
                  </TabsList>
                </div>
                <TabsContent value="barber" className="mt-12">
                  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {servicesToDisplay.map((service, index) => (
                      <ServiceCard
                        key={`barber-${index}`}
                        title={service.title}
                        description={service.description}
                        price={service.price}
                        duration={service.duration}
                        imageSrc={service.imageSrc}
                        stylist={service.stylist}
                        stylistId={service.stylistId}
                      />
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="womens" className="mt-12">
                  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {servicesToDisplay.map((service, index) => (
                      <ServiceCard
                        key={`womens-${index}`}
                        title={service.title}
                        description={service.description}
                        price={service.price}
                        duration={service.duration}
                        imageSrc={service.imageSrc}
                        stylist={service.stylist}
                        stylistId={service.stylistId}
                      />
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="nails" className="mt-12">
                  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {servicesToDisplay.map((service, index) => (
                      <ServiceCard
                        key={`nails-${index}`}
                        title={service.title}
                        description={service.description}
                        price={service.price}
                        duration={service.duration}
                        imageSrc={service.imageSrc}
                        stylist={service.stylist}
                        stylistId={service.stylistId}
                      />
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="lashes" className="mt-12">
                  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {servicesToDisplay.map((service, index) => (
                      <ServiceCard
                        key={`lashes-${index}`}
                        title={service.title}
                        description={service.description}
                        price={service.price}
                        duration={service.duration}
                        imageSrc={service.imageSrc}
                        stylist={service.stylist}
                        stylistId={service.stylistId}
                      />
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="waxing" className="mt-12">
                  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {servicesToDisplay.map((service, index) => (
                      <ServiceCard
                        key={`waxing-${index}`}
                        title={service.title}
                        description={service.description}
                        price={service.price}
                        duration={service.duration}
                        imageSrc={service.imageSrc}
                        stylist={service.stylist}
                        stylistId={service.stylistId}
                      />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
              <div className="mt-12 flex justify-center">
                <Button
                  onClick={toggleServiceDisplay}
                  className="rounded-[9999px] px-8 py-4 bg-white text-black border border-white hover:bg-gray-100 hover:shadow-lg transition-all duration-300 font-semibold text-base flex items-center gap-3"
                >
                  {showAllServices ? (
                    <>
                      Show Less <ChevronUp className="h-5 w-5" />
                    </>
                  ) : (
                    <>
                      View Full Service Menu <ChevronDown className="h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </section>

                    {/* Gallery Section */}
          <section id="gallery" className="min-h-screen py-24 bg-[#0F0F0F] relative flex items-center">
            {/* Soft Radial Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[800px] h-[600px] bg-[#A084CA] rounded-full blur-[200px] opacity-15"></div>
            </div>
            
            <div className="container px-4 md:px-6 relative z-10 w-full">
              <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col items-center justify-center space-y-6 text-center animate-fade-in">
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white" style={{fontFamily: 'DM Serif Display, serif'}}>
                      Our Gallery
                    </h2>
                    <p className="mx-auto max-w-[700px] text-[#B0B0B0] text-lg">
                      Browse through our portfolio showcasing our best work and salon atmosphere.
                    </p>
                  </div>
                </div>
                <GallerySection />
                
                {/* Soft blurred glow at bottom */}
                <div className="mt-16 flex justify-center">
                  <div className="w-[600px] h-[200px] bg-[#A084CA] rounded-full blur-[100px] opacity-20"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="min-h-screen py-24 bg-[#0F0F0F] relative flex items-center">
            {/* Soft Radial Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[800px] h-[600px] bg-[#A084CA] rounded-full blur-[240px] opacity-8"></div>
            </div>
  
      <div className="container px-4 md:px-6 relative z-10 w-full">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center justify-center space-y-8 text-center animate-fade-in">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white" style={{fontFamily: 'DM Serif Display, serif'}}>
              What Our Clients Say
            </h2>
            <p className="mx-auto max-w-[700px] text-[#B0B0B0] text-lg">
              Read testimonials from our satisfied clients about their experience at Refine Studio.
            </p>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <TestimonialCard
            name="Marcella Ruuemau"
            quote="I took my son to Refine Studio and had a pleasant experience! Barber Louis was amazing with my son and very patient! We'll definitely be going there from now on! Great with children."
            rating={5}
            service="Kids Haircut"
          />
          <TestimonialCard
            name="Bianca Palacios"
            quote="Took my girl in for her first-time trim, little to no wait, walk-in, and she loved it! Thank you!"
            rating={5}
            service="Kids Haircut"
          />
          <TestimonialCard
            name="Raul Franco"
            quote="I had an amazing experience at Refine Studio. The staff was incredibly friendly and professional. My barber, Yanet, took the time to understand exactly what I wanted and delivered a fantastic haircut. The shop was clean and had a relaxing atmosphere. I would highly recommend Refine Studio to anyone looking for top-notch service and a great haircut."
            rating={5}
            service="Men's Haircut"
          />
        </div>

        {/* Footer Rating Row */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 text-sm">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-[#FFD700] text-base">★</span>
              ))}
            </div>
            <span className="text-[#B0B0B0] text-sm">4.8 average rating from 100+ reviews</span>
          </div>
        </div>
      </div>
    </div>
</section>


          {/* Booking Section */}
          <section id="booking" className="py-24 bg-[#0F0F0F] relative">
            {/* Soft Radial Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[800px] h-[600px] bg-[#A084CA] rounded-full blur-[240px] opacity-8"></div>
            </div>
            
            <div className="container px-4 md:px-6 relative z-10">
              <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col items-center justify-center space-y-6 text-center animate-fade-in">
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white" style={{fontFamily: 'DM Serif Display, serif'}}>
                      Book Your Appointment
                    </h2>
                    <p className="mx-auto max-w-[700px] text-[#B0B0B0] text-lg">
                      Choose your stylist and service, then schedule your visit to Refine Studio.
                    </p>
                  </div>
                </div>
                <BookingSection />
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="py-24 md:py-32 bg-[#0F0F0F] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[800px] h-[600px] bg-[#A084CA] rounded-full blur-[240px] opacity-8"></div>
            </div>
            
            <div className="container px-4 md:px-6 relative z-10">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-24">
                  <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-8">Contact Us</h2>
                  <p className="font-inter text-lg text-[#B0B0B0] max-w-2xl mx-auto">
                    Have questions or need more information? Reach out to us using the information below.
                  </p>
                </div>

                <div className="backdrop-blur-[20px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.18)] rounded-[24px] p-10 md:p-16 shadow-[0_4px_60px_rgba(0,0,0,0.4)]">
                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-white mt-1" />
                      <div>
                        <h3 className="font-semibold text-lg text-white">Address</h3>
                        <p className="text-[#B0B0B0]">412 W 10th St, odessa, tx 79761</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Phone className="h-6 w-6 text-white mt-1" />
                      <div>
                        <h3 className="font-semibold text-lg text-white">Phone</h3>
                        <div className="flex gap-3 mt-1">
                          <Link href="tel:1234567890" className="text-white hover:text-[#B0B0B0] transition-colors flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            Call
                          </Link>
                          <Link
                            href="sms:1234567890?body=Hi%20Refine%20Studio%2C%20I%27d%20like%20to%20inquire%20about%20"
                            className="text-white hover:text-[#B0B0B0] transition-colors flex items-center gap-1"
                          >
                            <MessageSquare className="h-4 w-4" />
                            Text
                          </Link>
                        </div>
                        <p className="text-[#B0B0B0] mt-1">(432) 385-9381</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Mail className="h-6 w-6 text-white mt-1" />
                      <div>
                        <h3 className="font-semibold text-lg text-white">Email</h3>
                        <p className="text-[#B0B0B0]">
                          <Link
                            href="mailto:info@refinestudio.com?subject=Inquiry%20from%20Website&body=Hello%20Refine%20Studio%2C%0A%0AI%20would%20like%20to%20inquire%20about%20your%20services.%0A%0AThank%20you%2C%0A"
                            className="hover:text-white transition-colors"
                          >
                            refinestudio40@gmail.com
                          </Link>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Clock className="h-6 w-6 text-white mt-1" />
                      <div>
                        <h3 className="font-semibold text-lg text-white">Hours</h3>
                        <p className="text-[#B0B0B0]">Monday - Friday: 9am - 7pm</p>
                        <p className="text-[#B0B0B0]">Saturday: 10am - 6pm</p>
                        <p className="text-[#B0B0B0]">Sunday: Closed/By Appointment</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center gap-6 mt-12">
                    <Button variant="outline" size="lg" asChild className="group rounded-[9999px] px-8 py-4 bg-transparent text-white border-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-white/20">
                      <Link
                        href="https://www.instagram.com/_refine_studio?igsh=dDNsc2VoNjRtZXp5"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3"
                      >
                        <Instagram className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                        Instagram
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild className="group rounded-[9999px] px-8 py-4 bg-transparent text-white border-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-white/20">
                      <Link
                        href="https://www.facebook.com/share/151A5Pnamy/?mibextid=wwXIfr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3"
                      >
                        <Facebook className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                        Facebook
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild className="group rounded-[9999px] px-8 py-4 bg-transparent text-white border-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-white/20">
                      <Link
                        href="https://www.yelp.com/biz/refine-studio-odessa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 group-hover:scale-110 transition-transform duration-300">
                          <path d="M18 14v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5" />
                          <path d="M12 9V3" />
                          <path d="m9 6 3-3 3 3" />
                        </svg>
                        Yelp
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t py-6 md:py-0">
          <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <div className="flex items-center gap-2">
              <Image
                src="refinelogo.jpeg"
                alt="Refine Studio logo"
                width={24}
                height={24}
                className="rounded-full"
              />
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Refine Studio. All rights reserved.
              </p>
            </div>
            <nav className="flex gap-4 sm:gap-6">
              <Link href="#" className="text-sm text-muted-foreground hover:underline underline-offset-4">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:underline underline-offset-4">
                Terms of Service
              </Link>
            </nav>
          </div>
        </footer>
      </div>
    </BookingProvider>
  )
}