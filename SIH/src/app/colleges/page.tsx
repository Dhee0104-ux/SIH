'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  Search, 
  Filter, 
  Building, 
  BookOpen,
  Wifi,
  Utensils,
  Dumbbell,
  Bed,
  FlaskConical,
  Monitor,
  Users,
  IndianRupee,
  GraduationCap,
  Globe,
  ChevronDown
} from 'lucide-react'

interface Course {
  name: string
  seats: number
  fees: number
  cutoff: number
}

interface College {
  id: string
  name: string
  location: string
  district: string
  state: string
  address: string
  phone: string
  email: string
  website: string
  facilities: string[]
  medium: string
  established: number
  latitude: number
  longitude: number
  courses: Course[]
}

const collegesData: College[] = [
  // Tamil Nadu
  {
    id: '1',
    name: 'Government College of Arts and Science',
    location: 'Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    address: '123 Anna Salai, Chennai - 600001',
    phone: '+91-44-2345-6789',
    email: 'principal@gcasc.edu.in',
    website: 'www.gcasc.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports'],
    medium: 'English',
    established: 1857,
    latitude: 13.0827,
    longitude: 80.2707,
    courses: [
      { name: 'B.A. English', seats: 120, fees: 12000, cutoff: 85 },
      { name: 'B.Sc. Mathematics', seats: 60, fees: 15000, cutoff: 80 },
      { name: 'B.Com.', seats: 180, fees: 10000, cutoff: 75 },
      { name: 'B.C.A.', seats: 60, fees: 20000, cutoff: 70 }
    ]
  },
  {
    id: '2',
    name: 'Government Arts College',
    location: 'Coimbatore',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    address: '456 Avinashi Road, Coimbatore - 641001',
    phone: '+91-422-2345-6789',
    email: 'principal@gac.coimbatore.edu.in',
    website: 'www.gac.coimbatore.edu.in',
    facilities: ['library', 'lab', 'internet', 'sports', 'canteen'],
    medium: 'English, Tamil',
    established: 1952,
    latitude: 11.0168,
    longitude: 76.9558,
    courses: [
      { name: 'B.A. Tamil', seats: 100, fees: 8000, cutoff: 65 },
      { name: 'B.A. History', seats: 80, fees: 9000, cutoff: 60 },
      { name: 'B.Com.', seats: 120, fees: 11000, cutoff: 70 },
      { name: 'B.B.A.', seats: 60, fees: 18000, cutoff: 75 }
    ]
  },
  // Delhi
  {
    id: '3',
    name: 'Government Degree College',
    location: 'Delhi',
    district: 'New Delhi',
    state: 'Delhi',
    address: '456 Connaught Place, New Delhi - 110001',
    phone: '+91-11-2345-6789',
    email: 'info@gdcdelhi.edu.in',
    website: 'www.gdcdelhi.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports', 'canteen'],
    medium: 'English, Hindi',
    established: 1952,
    latitude: 28.6139,
    longitude: 77.2090,
    courses: [
      { name: 'B.A. History', seats: 100, fees: 11000, cutoff: 70 },
      { name: 'B.Sc. Physics', seats: 80, fees: 18000, cutoff: 75 },
      { name: 'B.Com. Hons.', seats: 120, fees: 15000, cutoff: 85 },
      { name: 'B.B.A.', seats: 60, fees: 25000, cutoff: 80 }
    ]
  },
  {
    id: '4',
    name: 'Delhi University College',
    location: 'Delhi',
    district: 'North Delhi',
    state: 'Delhi',
    address: '789 University Road, Delhi - 110007',
    phone: '+91-11-2766-7890',
    email: 'principal@duc.edu.in',
    website: 'www.duc.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports', 'auditorium'],
    medium: 'English, Hindi',
    established: 1922,
    latitude: 28.6900,
    longitude: 77.2000,
    courses: [
      { name: 'B.A. Economics', seats: 150, fees: 13000, cutoff: 90 },
      { name: 'B.Sc. Chemistry', seats: 100, fees: 20000, cutoff: 85 },
      { name: 'B.Com. Hons.', seats: 140, fees: 16000, cutoff: 88 },
      { name: 'B.C.A.', seats: 80, fees: 22000, cutoff: 75 }
    ]
  },
  // Maharashtra
  {
    id: '5',
    name: 'Government Science College',
    location: 'Mumbai',
    district: 'Mumbai',
    state: 'Maharashtra',
    address: '789 Marine Drive, Mumbai - 400001',
    phone: '+91-22-2345-6789',
    email: 'principal@gscmumbai.edu.in',
    website: 'www.gscmumbai.edu.in',
    facilities: ['library', 'lab', 'internet', 'sports'],
    medium: 'English',
    established: 1963,
    latitude: 19.0760,
    longitude: 72.8777,
    courses: [
      { name: 'B.Sc. Chemistry', seats: 80, fees: 20000, cutoff: 80 },
      { name: 'B.Sc. Computer Science', seats: 60, fees: 25000, cutoff: 85 },
      { name: 'B.Sc. Biotechnology', seats: 40, fees: 30000, cutoff: 90 },
      { name: 'B.C.A.', seats: 80, fees: 22000, cutoff: 75 }
    ]
  },
  {
    id: '6',
    name: 'Government Arts College',
    location: 'Pune',
    district: 'Pune',
    state: 'Maharashtra',
    address: '321 Shivaji Road, Pune - 411001',
    phone: '+91-20-2345-6789',
    email: 'principal@gacpune.edu.in',
    website: 'www.gacpune.edu.in',
    facilities: ['library', 'auditorium', 'internet', 'sports', 'canteen'],
    medium: 'English, Marathi',
    established: 1948,
    latitude: 18.5204,
    longitude: 73.8567,
    courses: [
      { name: 'B.A. Marathi', seats: 80, fees: 9000, cutoff: 60 },
      { name: 'B.A. Psychology', seats: 60, fees: 12000, cutoff: 65 },
      { name: 'B.A. Sociology', seats: 50, fees: 10000, cutoff: 55 },
      { name: 'B.S.W.', seats: 40, fees: 8000, cutoff: 50 }
    ]
  },
  // West Bengal
  {
    id: '7',
    name: 'Government Commerce College',
    location: 'Kolkata',
    district: 'Kolkata',
    state: 'West Bengal',
    address: '321 Park Street, Kolkata - 700001',
    phone: '+91-33-2345-6789',
    email: 'info@gcckolkata.edu.in',
    website: 'www.gcckolkata.edu.in',
    facilities: ['library', 'computer_lab', 'internet', 'sports', 'canteen'],
    medium: 'English, Bengali',
    established: 1955,
    latitude: 22.5726,
    longitude: 88.3639,
    courses: [
      { name: 'B.Com.', seats: 200, fees: 12000, cutoff: 70 },
      { name: 'B.Com. Hons.', seats: 100, fees: 18000, cutoff: 85 },
      { name: 'B.B.A.', seats: 80, fees: 22000, cutoff: 75 },
      { name: 'B.M.S.', seats: 60, fees: 20000, cutoff: 80 }
    ]
  },
  {
    id: '8',
    name: 'Government Arts College',
    location: 'Siliguri',
    district: 'Siliguri',
    state: 'West Bengal',
    address: '654 Hill Cart Road, Siliguri - 734001',
    phone: '+91-353-2345-6789',
    email: 'principal@gac.siliguri.edu.in',
    website: 'www.gac.siliguri.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports'],
    medium: 'English, Bengali',
    established: 1961,
    latitude: 26.7106,
    longitude: 88.4280,
    courses: [
      { name: 'B.A. English', seats: 100, fees: 10000, cutoff: 65 },
      { name: 'B.A. Geography', seats: 60, fees: 9000, cutoff: 60 },
      { name: 'B.Sc. Environmental Science', seats: 40, fees: 15000, cutoff: 70 },
      { name: 'B.S.W.', seats: 30, fees: 8000, cutoff: 55 }
    ]
  },
  // Karnataka
  {
    id: '9',
    name: 'Government Arts College',
    location: 'Bangalore',
    district: 'Bangalore',
    state: 'Karnataka',
    address: '654 MG Road, Bangalore - 560001',
    phone: '+91-80-2345-6789',
    email: 'principal@gacbangalore.edu.in',
    website: 'www.gacbangalore.edu.in',
    facilities: ['library', 'auditorium', 'internet', 'sports', 'canteen'],
    medium: 'English, Kannada',
    established: 1865,
    latitude: 12.9716,
    longitude: 77.5946,
    courses: [
      { name: 'B.A. English', seats: 120, fees: 10000, cutoff: 65 },
      { name: 'B.A. Psychology', seats: 80, fees: 12000, cutoff: 70 },
      { name: 'B.A. Sociology', seats: 60, fees: 10000, cutoff: 60 },
      { name: 'B.S.W.', seats: 40, fees: 8000, cutoff: 55 }
    ]
  },
  {
    id: '10',
    name: 'Government Science College',
    location: 'Mysore',
    district: 'Mysore',
    state: 'Karnataka',
    address: '987 Chamundi Hill Road, Mysore - 570001',
    phone: '+91-821-2345-6789',
    email: 'principal@gscmysore.edu.in',
    website: 'www.gscmysore.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports'],
    medium: 'English, Kannada',
    established: 1958,
    latitude: 12.2958,
    longitude: 76.6394,
    courses: [
      { name: 'B.Sc. Physics', seats: 80, fees: 18000, cutoff: 75 },
      { name: 'B.Sc. Mathematics', seats: 60, fees: 16000, cutoff: 70 },
      { name: 'B.Sc. Computer Science', seats: 40, fees: 25000, cutoff: 85 },
      { name: 'B.C.A.', seats: 60, fees: 20000, cutoff: 70 }
    ]
  },
  // Telangana
  {
    id: '11',
    name: 'Government Women\'s College',
    location: 'Hyderabad',
    district: 'Hyderabad',
    state: 'Telangana',
    address: '987 Tank Bund, Hyderabad - 500001',
    phone: '+91-40-2345-6789',
    email: 'principal@gwchyderabad.edu.in',
    website: 'www.gwchyderabad.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports', 'canteen'],
    medium: 'English, Telugu, Urdu',
    established: 1927,
    latitude: 17.3850,
    longitude: 78.4867,
    courses: [
      { name: 'B.A. English', seats: 100, fees: 11000, cutoff: 70 },
      { name: 'B.Sc. Home Science', seats: 60, fees: 15000, cutoff: 65 },
      { name: 'B.Com.', seats: 120, fees: 12000, cutoff: 75 },
      { name: 'B.C.A.', seats: 60, fees: 20000, cutoff: 70 }
    ]
  },
  {
    id: '12',
    name: 'Government Degree College',
    location: 'Warangal',
    district: 'Warangal',
    state: 'Telangana',
    address: '456 Kazipet Road, Warangal - 506001',
    phone: '+91-870-2345-6789',
    email: 'principal@gdcwarangal.edu.in',
    website: 'www.gdcwarangal.edu.in',
    facilities: ['library', 'lab', 'internet', 'sports', 'canteen'],
    medium: 'English, Telugu',
    established: 1954,
    latitude: 17.9784,
    longitude: 79.5941,
    courses: [
      { name: 'B.A. Telugu', seats: 80, fees: 9000, cutoff: 60 },
      { name: 'B.Com.', seats: 100, fees: 11000, cutoff: 70 },
      { name: 'B.Sc. Chemistry', seats: 60, fees: 18000, cutoff: 75 },
      { name: 'B.B.A.', seats: 40, fees: 20000, cutoff: 70 }
    ]
  },
  // Gujarat
  {
    id: '13',
    name: 'Government Arts College',
    location: 'Ahmedabad',
    district: 'Ahmedabad',
    state: 'Gujarat',
    address: '123 SG Highway, Ahmedabad - 380001',
    phone: '+91-79-2345-6789',
    email: 'principal@gacahmedabad.edu.in',
    website: 'www.gacahmedabad.edu.in',
    facilities: ['library', 'auditorium', 'internet', 'sports', 'canteen'],
    medium: 'English, Gujarati',
    established: 1860,
    latitude: 23.0225,
    longitude: 72.5714,
    courses: [
      { name: 'B.A. Gujarati', seats: 120, fees: 8000, cutoff: 60 },
      { name: 'B.A. History', seats: 80, fees: 9000, cutoff: 55 },
      { name: 'B.Com.', seats: 140, fees: 10000, cutoff: 65 },
      { name: 'B.B.A.', seats: 60, fees: 18000, cutoff: 70 }
    ]
  },
  {
    id: '14',
    name: 'Government Science College',
    location: 'Vadodara',
    district: 'Vadodara',
    state: 'Gujarat',
    address: '789 Sayajigunj, Vadodara - 390001',
    phone: '+91-265-2345-6789',
    email: 'principal@gscvadodara.edu.in',
    website: 'www.gscvadodara.edu.in',
    facilities: ['library', 'lab', 'internet', 'sports'],
    medium: 'English, Gujarati',
    established: 1949,
    latitude: 22.3072,
    longitude: 73.1812,
    courses: [
      { name: 'B.Sc. Chemistry', seats: 80, fees: 16000, cutoff: 70 },
      { name: 'B.Sc. Physics', seats: 60, fees: 18000, cutoff: 75 },
      { name: 'B.Sc. Mathematics', seats: 40, fees: 15000, cutoff: 65 },
      { name: 'B.C.A.', seats: 60, fees: 20000, cutoff: 70 }
    ]
  },
  // Rajasthan
  {
    id: '15',
    name: 'Government College',
    location: 'Jaipur',
    district: 'Jaipur',
    state: 'Rajasthan',
    address: '123 MI Road, Jaipur - 302001',
    phone: '+91-141-2345-6789',
    email: 'principal@gcjaipur.edu.in',
    website: 'www.gcjaipur.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports', 'canteen'],
    medium: 'English, Hindi',
    established: 1947,
    latitude: 26.9124,
    longitude: 75.7873,
    courses: [
      { name: 'B.A. Hindi', seats: 100, fees: 9000, cutoff: 60 },
      { name: 'B.A. History', seats: 80, fees: 10000, cutoff: 65 },
      { name: 'B.Com.', seats: 120, fees: 12000, cutoff: 70 },
      { name: 'B.B.A.', seats: 60, fees: 20000, cutoff: 75 }
    ]
  },
  {
    id: '16',
    name: 'Government Women\'s College',
    location: 'Udaipur',
    district: 'Udaipur',
    state: 'Rajasthan',
    address: '456 Fateh Sagar Lake, Udaipur - 313001',
    phone: '+91-294-2345-6789',
    email: 'principal@gwcudaipur.edu.in',
    website: 'www.gwcudaipur.edu.in',
    facilities: ['library', 'lab', 'hostel', 'internet', 'sports'],
    medium: 'English, Hindi',
    established: 1965,
    latitude: 24.5854,
    longitude: 73.7125,
    courses: [
      { name: 'B.A. English', seats: 80, fees: 11000, cutoff: 65 },
      { name: 'B.A. Home Science', seats: 60, fees: 12000, cutoff: 60 },
      { name: 'B.Com.', seats: 100, fees: 13000, cutoff: 70 },
      { name: 'B.C.A.', seats: 40, fees: 22000, cutoff: 70 }
    ]
  }
]

const facilityIcons: Record<string, React.ComponentType<any>> = {
  library: BookOpen,
  lab: FlaskConical,
  hostel: Bed,
  internet: Wifi,
  sports: Dumbbell,
  canteen: Utensils,
  computer_lab: Monitor,
  auditorium: Users
}

const facilityLabels: Record<string, string> = {
  library: 'Library',
  lab: 'Laboratory',
  hostel: 'Hostel',
  internet: 'Internet',
  sports: 'Sports',
  canteen: 'Canteen',
  computer_lab: 'Computer Lab',
  auditorium: 'Auditorium'
}

interface CustomSelectProps {
  value: string
  onValueChange: (value: string) => void
  placeholder: string
  options: { value: string; label: string }[]
}

function CustomSelect({ value, onValueChange, placeholder, options }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 text-sm bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <span className={value ? 'text-gray-900' : 'text-gray-500'}>
          {value ? options.find(opt => opt.value === value)?.label : placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          <div className="py-1 max-h-60 overflow-auto">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onValueChange(option.value)
                  setIsOpen(false)
                }}
                className={`w-full px-3 py-2 text-sm text-left hover:bg-gray-100 ${
                  value === option.value ? 'bg-blue-50 text-blue-900' : 'text-gray-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function CollegesPage() {
  const [colleges, setColleges] = useState<College[]>(collegesData)
  const [filteredColleges, setFilteredColleges] = useState<College[]>(collegesData)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedStream, setSelectedStream] = useState('')
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  const states = Array.from(new Set(collegesData.map(college => college.state)))
  const courses = Array.from(new Set(collegesData.flatMap(college => college.courses.map(course => course.name))))
  const streams = ['Arts', 'Science', 'Commerce', 'Vocational']

  // Group colleges by state
  const collegesByState = states.reduce((acc, state) => {
    acc[state] = collegesData.filter(college => college.state === state)
    return acc
  }, {} as Record<string, College[]>)

  useEffect(() => {
    // Get user's location - only in browser environment
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          console.log('Error getting location:', error)
        }
      )
    }
  }, [])

  useEffect(() => {
    let filtered = colleges

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(college =>
        college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        college.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        college.district.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by state
    if (selectedState) {
      filtered = filtered.filter(college => college.state === selectedState)
    }

    // Filter by course
    if (selectedCourse) {
      filtered = filtered.filter(college =>
        college.courses.some(course => course.name === selectedCourse)
      )
    }

    // Filter by stream
    if (selectedStream) {
      filtered = filtered.filter(college =>
        college.courses.some(course => 
          selectedStream === 'Arts' && course.name.startsWith('B.A.') ||
          selectedStream === 'Science' && course.name.startsWith('B.Sc.') ||
          selectedStream === 'Commerce' && (course.name.startsWith('B.Com.') || course.name.startsWith('B.B.A.') || course.name.startsWith('B.M.S.')) ||
          selectedStream === 'Vocational' && (course.name.includes('B.C.A.') || course.name.includes('B.S.W.') || course.name.includes('Home Science'))
        )
      )
    }

    // Sort by distance if user location is available
    if (userLocation) {
      filtered = filtered.sort((a, b) => {
        const distanceA = calculateDistance(userLocation.lat, userLocation.lng, a.latitude, a.longitude)
        const distanceB = calculateDistance(userLocation.lat, userLocation.lng, b.latitude, b.longitude)
        return distanceA - distanceB
      })
    }

    setFilteredColleges(filtered)
  }, [colleges, searchTerm, selectedState, selectedCourse, selectedStream, userLocation])

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371 // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

  const getDistanceFromUser = (collegeLat: number, collegeLng: number) => {
    if (!userLocation) return null
    return calculateDistance(userLocation.lat, userLocation.lng, collegeLat, collegeLng)
  }

  const getStateStats = (state: string) => {
    const stateColleges = collegesByState[state] || []
    const totalSeats = stateColleges.reduce((sum, college) => 
      sum + college.courses.reduce((courseSum, course) => courseSum + course.seats, 0), 0
    )
    const avgFees = stateColleges.reduce((sum, college) => 
      sum + college.courses.reduce((courseSum, course) => courseSum + course.fees, 0) / college.courses.length, 0
    ) / stateColleges.length
    return { colleges: stateColleges.length, totalSeats, avgFees: Math.round(avgFees) }
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      // This will be handled by the individual dropdown components
    }
    
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Government College Directory
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore government colleges across India with detailed information about courses, facilities, and admission criteria
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Search & Filter Colleges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search colleges..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <CustomSelect
                value={selectedState}
                onValueChange={setSelectedState}
                placeholder="Select State"
                options={[
                  { value: '', label: 'All States' },
                  ...states.map(state => ({ value: state, label: state }))
                ]}
              />
              <CustomSelect
                value={selectedStream}
                onValueChange={setSelectedStream}
                placeholder="Select Stream"
                options={[
                  { value: '', label: 'All Streams' },
                  ...streams.map(stream => ({ value: stream, label: stream }))
                ]}
              />
              <CustomSelect
                value={selectedCourse}
                onValueChange={setSelectedCourse}
                placeholder="Select Course"
                options={[
                  { value: '', label: 'All Courses' },
                  ...courses.map(course => ({ value: course, label: course }))
                ]}
              />
              <Button variant="outline" onClick={() => {
                setSearchTerm('')
                setSelectedState('')
                setSelectedCourse('')
                setSelectedStream('')
              }}>
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredColleges.length} of {colleges.length} colleges
            {userLocation && ' (sorted by distance from your location)'}
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-8 lg:w-auto lg:grid-cols-8">
            <TabsTrigger value="all">All Colleges</TabsTrigger>
            {states.slice(0, 7).map(state => (
              <TabsTrigger key={state} value={state}>{state.split(' ')[0]}</TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredColleges.map(college => {
                const distance = getDistanceFromUser(college.latitude, college.longitude)
                
                return (
                  <Card key={college.id} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-lg leading-tight">{college.name}</CardTitle>
                        {distance && (
                          <Badge variant="outline" className="text-xs">
                            {distance.toFixed(1)} km away
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{college.location}, {college.district}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Building className="w-4 h-4" />
                        <span>Est. {college.established}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Facilities */}
                      <div className="mb-4">
                        <h4 className="font-medium mb-2 text-sm">Facilities</h4>
                        <div className="flex flex-wrap gap-1">
                          {college.facilities.slice(0, 4).map(facility => {
                            const Icon = facilityIcons[facility]
                            return (
                              <Badge key={facility} variant="secondary" className="text-xs flex items-center gap-1">
                                {Icon && <Icon className="w-3 h-3" />}
                                {facilityLabels[facility] || facility}
                              </Badge>
                            )
                          })}
                          {college.facilities.length > 4 && (
                            <Badge variant="secondary" className="text-xs">
                              +{college.facilities.length - 4} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Courses */}
                      <div className="mb-4">
                        <h4 className="font-medium mb-2 text-sm flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          Available Courses
                        </h4>
                        <div className="space-y-2">
                          {college.courses.slice(0, 3).map(course => (
                            <div key={course.name} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                              <span className="text-sm font-medium">{course.name}</span>
                              <div className="text-xs text-gray-600">
                                <span className="mr-2 flex items-center gap-1">
                                  <IndianRupee className="w-3 h-3" />
                                  {course.fees.toLocaleString()}
                                </span>
                                <span className="text-green-600">{course.cutoff}%</span>
                              </div>
                            </div>
                          ))}
                          {college.courses.length > 3 && (
                            <p className="text-sm text-gray-500">
                              +{college.courses.length - 3} more courses
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div className="space-y-1 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span>{college.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          <span className="truncate">{college.email}</span>
                        </div>
                      </div>

                      {/* Medium of Instruction */}
                      <div className="mb-4">
                        <Badge variant="outline" className="text-xs">
                          Medium: {college.medium}
                        </Badge>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <Star className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {states.map(state => (
            <TabsContent key={state} value={state} className="mt-6">
              {/* State Header */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{state} - Government Colleges</span>
                    <div className="flex gap-4 text-sm">
                      <span className="text-gray-600">
                        <strong>{getStateStats(state).colleges}</strong> Colleges
                      </span>
                      <span className="text-gray-600">
                        <strong>{getStateStats(state).totalSeats.toLocaleString()}</strong> Seats
                      </span>
                      <span className="text-gray-600">
                        Avg Fees: <strong>₹{getStateStats(state).avgFees.toLocaleString()}</strong>
                      </span>
                    </div>
                  </CardTitle>
                </CardHeader>
              </Card>

              {/* State Colleges */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {collegesByState[state]
                  .filter(college => {
                    if (searchTerm) {
                      return college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             college.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             college.district.toLowerCase().includes(searchTerm.toLowerCase())
                    }
                    if (selectedCourse) {
                      return college.courses.some(course => course.name === selectedCourse)
                    }
                    if (selectedStream) {
                      return college.courses.some(course => 
                        selectedStream === 'Arts' && course.name.startsWith('B.A.') ||
                        selectedStream === 'Science' && course.name.startsWith('B.Sc.') ||
                        selectedStream === 'Commerce' && (course.name.startsWith('B.Com.') || course.name.startsWith('B.B.A.') || course.name.startsWith('B.M.S.')) ||
                        selectedStream === 'Vocational' && (course.name.includes('B.C.A.') || course.name.includes('B.S.W.') || course.name.includes('Home Science'))
                      )
                    }
                    return true
                  })
                  .map(college => {
                    const distance = getDistanceFromUser(college.latitude, college.longitude)
                    
                    return (
                      <Card key={college.id} className="hover:shadow-lg transition-shadow duration-300">
                        <CardHeader>
                          <div className="flex justify-between items-start mb-2">
                            <CardTitle className="text-lg leading-tight">{college.name}</CardTitle>
                            {distance && (
                              <Badge variant="outline" className="text-xs">
                                {distance.toFixed(1)} km away
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{college.location}, {college.district}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Building className="w-4 h-4" />
                            <span>Est. {college.established}</span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          {/* Facilities */}
                          <div className="mb-4">
                            <h4 className="font-medium mb-2 text-sm">Facilities</h4>
                            <div className="flex flex-wrap gap-1">
                              {college.facilities.slice(0, 4).map(facility => {
                                const Icon = facilityIcons[facility]
                                return (
                                  <Badge key={facility} variant="secondary" className="text-xs flex items-center gap-1">
                                    {Icon && <Icon className="w-3 h-3" />}
                                    {facilityLabels[facility] || facility}
                                  </Badge>
                                )
                              })}
                              {college.facilities.length > 4 && (
                                <Badge variant="secondary" className="text-xs">
                                  +{college.facilities.length - 4} more
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Courses */}
                          <div className="mb-4">
                            <h4 className="font-medium mb-2 text-sm flex items-center gap-2">
                              <GraduationCap className="w-4 h-4" />
                              Available Courses
                            </h4>
                            <div className="space-y-2">
                              {college.courses.slice(0, 3).map(course => (
                                <div key={course.name} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                  <span className="text-sm font-medium">{course.name}</span>
                                  <div className="text-xs text-gray-600">
                                    <span className="mr-2 flex items-center gap-1">
                                      <IndianRupee className="w-3 h-3" />
                                      {course.fees.toLocaleString()}
                                    </span>
                                    <span className="text-green-600">{course.cutoff}%</span>
                                  </div>
                                </div>
                              ))}
                              {college.courses.length > 3 && (
                                <p className="text-sm text-gray-500">
                                  +{college.courses.length - 3} more courses
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Contact Info */}
                          <div className="space-y-1 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4" />
                              <span>{college.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4" />
                              <span className="truncate">{college.email}</span>
                            </div>
                          </div>

                          {/* Medium of Instruction */}
                          <div className="mb-4">
                            <Badge variant="outline" className="text-xs">
                              Medium: {college.medium}
                            </Badge>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1">
                              View Details
                            </Button>
                            <Button size="sm" variant="outline">
                              <Star className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* No Results */}
        {filteredColleges.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Building className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No colleges found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or filters
              </p>
              <Button onClick={() => {
                setSearchTerm('')
                setSelectedState('')
                setSelectedCourse('')
                setSelectedStream('')
              }}>
                Clear All Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}