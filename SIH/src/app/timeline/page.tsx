'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, Clock, Bell, CheckCircle, AlertTriangle, Info, GraduationCap, Award, BookOpen } from 'lucide-react'

interface TimelineEvent {
  id: string
  title: string
  description: string
  date: string
  category: 'admission' | 'scholarship' | 'exam' | 'counseling' | 'workshop'
  isNotified: boolean
  priority: 'high' | 'medium' | 'low'
  link?: string
  eligibility?: string
}

const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    title: 'DU UG Admission 2024',
    description: 'Delhi University Undergraduate Admission process begins',
    date: '2024-05-15',
    category: 'admission',
    isNotified: false,
    priority: 'high',
    link: 'https://admission.uod.ac.in',
    eligibility: 'Class 12 with minimum 60% marks'
  },
  {
    id: '2',
    title: 'JEE Main 2024 Session 2',
    description: 'Joint Entrance Examination Main for engineering admissions',
    date: '2024-04-04',
    category: 'exam',
    isNotified: false,
    priority: 'high',
    link: 'https://jeemain.nta.nic.in',
    eligibility: 'Class 12 with Physics, Chemistry, Mathematics'
  },
  {
    id: '3',
    title: 'NEET UG 2024',
    description: 'National Eligibility cum Entrance Test for medical admissions',
    date: '2024-05-05',
    category: 'exam',
    isNotified: false,
    priority: 'high',
    link: 'https://neet.nta.nic.in',
    eligibility: 'Class 12 with Physics, Chemistry, Biology'
  },
  {
    id: '4',
    title: 'National Scholarship Portal',
    description: 'Application window for central government scholarships',
    date: '2024-06-01',
    category: 'scholarship',
    isNotified: false,
    priority: 'medium',
    link: 'https://scholarships.gov.in',
    eligibility: 'Annual family income less than ₹2.5 Lakhs'
  },
  {
    id: '5',
    title: 'CUET UG 2024',
    description: 'Common University Entrance Test for central universities',
    date: '2024-05-15',
    category: 'exam',
    isNotified: false,
    priority: 'high',
    link: 'https://cuet.samarth.ac.in',
    eligibility: 'Class 12 appearing or passed'
  },
  {
    id: '6',
    title: 'State University Counseling',
    description: 'Counseling process for state university admissions',
    date: '2024-06-15',
    category: 'counseling',
    isNotified: false,
    priority: 'medium',
    eligibility: 'Based on state board exam results'
  },
  {
    id: '7',
    title: 'Career Guidance Workshop',
    description: 'Free workshop on career choices and college selection',
    date: '2024-04-20',
    category: 'workshop',
    isNotified: false,
    priority: 'low',
    eligibility: 'Class 10 and 12 students'
  },
  {
    id: '8',
    title: 'PM Scholarship Scheme',
    description: 'Prime Minister Scholarship Scheme for professional courses',
    date: '2024-07-01',
    category: 'scholarship',
    isNotified: false,
    priority: 'medium',
    link: 'https://www.scholarships.gov.in',
    eligibility: 'Family income less than ₹6 Lakhs per annum'
  },
  {
    id: '9',
    title: 'CLAT 2024',
    description: 'Common Law Admission Test for law programs',
    date: '2024-12-01',
    category: 'exam',
    isNotified: false,
    priority: 'high',
    link: 'https://consortiumofnlus.ac.in',
    eligibility: 'Class 12 with minimum 45% marks'
  },
  {
    id: '10',
    title: 'IGNOU Admission',
    description: 'Indira Gandhi National Open University admission process',
    date: '2024-06-15',
    category: 'admission',
    isNotified: false,
    priority: 'medium',
    link: 'https://ignouadmission.samarth.edu.in',
    eligibility: 'Class 10 or 12 based on program'
  }
]

const categoryIcons = {
  admission: GraduationCap,
  scholarship: Award,
  exam: BookOpen,
  counseling: Calendar,
  workshop: Bell
}

const categoryColors = {
  admission: 'bg-blue-100 text-blue-700',
  scholarship: 'bg-green-100 text-green-700',
  exam: 'bg-red-100 text-red-700',
  counseling: 'bg-purple-100 text-purple-700',
  workshop: 'bg-orange-100 text-orange-700'
}

const priorityColors = {
  high: 'bg-red-500',
  medium: 'bg-yellow-500',
  low: 'bg-green-500'
}

export default function TimelinePage() {
  const [events, setEvents] = useState<TimelineEvent[]>(timelineEvents)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [upcomingEvents, setUpcomingEvents] = useState<TimelineEvent[]>([])
  const [pastEvents, setPastEvents] = useState<TimelineEvent[]>([])

  useEffect(() => {
    const now = new Date()
    const upcoming = events.filter(event => new Date(event.date) >= now)
    const past = events.filter(event => new Date(event.date) < now)
    
    setUpcomingEvents(upcoming.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()))
    setPastEvents(past.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
  }, [events])

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory)

  const toggleNotification = (eventId: string) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, isNotified: !event.isNotified }
        : event
    ))
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const isUpcoming = (dateString: string) => {
    return new Date(dateString) >= new Date()
  }

  const getDaysUntil = (dateString: string) => {
    const eventDate = new Date(dateString)
    const now = new Date()
    const diffTime = eventDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Timeline Tracker
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with important dates for admissions, scholarships, exams, and more
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Upcoming Events</p>
                  <p className="text-2xl font-bold text-blue-600">{upcomingEvents.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">High Priority</p>
                  <p className="text-2xl font-bold text-red-600">
                    {events.filter(e => e.priority === 'high').length}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Notifications Set</p>
                  <p className="text-2xl font-bold text-green-600">
                    {events.filter(e => e.isNotified).length}
                  </p>
                </div>
                <Bell className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {events.filter(e => {
                      const eventDate = new Date(e.date)
                      const now = new Date()
                      return eventDate.getMonth() === now.getMonth() && 
                             eventDate.getFullYear() === now.getFullYear()
                    }).length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Filter */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filter by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
              >
                All Events
              </Button>
              {Object.entries(categoryIcons).map(([category, Icon]) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Events Timeline */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
            <TabsTrigger value="past">Past Events</TabsTrigger>
          </TabsList>
          
          <TabsContent value="upcoming">
            <div className="space-y-4">
              {upcomingEvents.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No upcoming events</h3>
                    <p className="text-gray-600">Check back later for new events and deadlines</p>
                  </CardContent>
                </Card>
              ) : (
                upcomingEvents.map((event) => {
                  const Icon = categoryIcons[event.category]
                  const daysUntil = getDaysUntil(event.date)
                  
                  return (
                    <Card key={event.id} className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`w-10 h-10 rounded-lg ${categoryColors[event.category]} flex items-center justify-center`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold">{event.title}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline" className="text-xs">
                                    {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                                  </Badge>
                                  <div className="flex items-center gap-1">
                                    <div className={`w-2 h-2 rounded-full ${priorityColors[event.priority]}`}></div>
                                    <span className="text-xs text-gray-600">
                                      {event.priority.charAt(0).toUpperCase() + event.priority.slice(1)} Priority
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <p className="text-gray-600 mb-3">{event.description}</p>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDate(event.date)}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span className={daysUntil <= 7 ? 'text-red-600 font-semibold' : ''}>
                                  {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days left`}
                                </span>
                              </div>
                            </div>
                            
                            {event.eligibility && (
                              <div className="bg-blue-50 p-3 rounded-lg mb-3">
                                <div className="flex items-center gap-2 mb-1">
                                  <Info className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm font-medium text-blue-800">Eligibility</span>
                                </div>
                                <p className="text-sm text-blue-700">{event.eligibility}</p>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex flex-col gap-2 ml-4">
                            <Button
                              variant={event.isNotified ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => toggleNotification(event.id)}
                              className="flex items-center gap-2"
                            >
                              <Bell className="w-4 h-4" />
                              {event.isNotified ? 'Notified' : 'Notify Me'}
                            </Button>
                            {event.link && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={event.link} target="_blank" rel="noopener noreferrer">
                                  Visit Site
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="past">
            <div className="space-y-4">
              {pastEvents.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No past events</h3>
                    <p className="text-gray-600">Events you've missed will appear here</p>
                  </CardContent>
                </Card>
              ) : (
                pastEvents.map((event) => {
                  const Icon = categoryIcons[event.category]
                  
                  return (
                    <Card key={event.id} className="opacity-75">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`w-10 h-10 rounded-lg ${categoryColors[event.category]} flex items-center justify-center`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold">{event.title}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline" className="text-xs">
                                    {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs">
                                    Completed
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            
                            <p className="text-gray-600 mb-3">{event.description}</p>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDate(event.date)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}