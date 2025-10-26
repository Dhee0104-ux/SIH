'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  GraduationCap, 
  Brain, 
  MapPin, 
  Calendar, 
  Users, 
  TrendingUp,
  BookOpen,
  Target,
  Award,
  Building,
  Clock
} from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')

  const features = [
    {
      icon: Brain,
      title: 'Aptitude & Interest Test',
      description: 'Discover your strengths and interests through personalized assessments',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: Target,
      title: 'Course Recommendations',
      description: 'Get AI-powered course suggestions based on your profile and aptitude',
      color: 'bg-green-100 text-green-700'
    },
    {
      icon: MapPin,
      title: 'College Directory',
      description: 'Find government colleges near you with detailed information',
      color: 'bg-purple-100 text-purple-700'
    },
    {
      icon: TrendingUp,
      title: 'Career Path Mapping',
      description: 'Visualize career opportunities for different degree programs',
      color: 'bg-orange-100 text-orange-700'
    },
    {
      icon: Calendar,
      title: 'Timeline Tracker',
      description: 'Never miss important dates for admissions and scholarships',
      color: 'bg-red-100 text-red-700'
    },
    {
      icon: Users,
      title: 'Personalized Guidance',
      description: 'Get customized recommendations based on your profile',
      color: 'bg-indigo-100 text-indigo-700'
    }
  ]

  const stats = [
    { number: '500+', label: 'Government Colleges' },
    { number: '1000+', label: 'Career Paths' },
    { number: '50,000+', label: 'Students Helped' },
    { number: '95%', label: 'Success Rate' }
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'B.Sc. Computer Science',
      content: 'This platform helped me choose the right college and course. The aptitude test revealed my strengths I never knew!',
      college: 'Government College, Chennai'
    },
    {
      name: 'Rahul Kumar',
      role: 'B.Com. Student',
      content: 'The career path mapping showed me opportunities I never considered. Now I\'m confident about my future.',
      college: 'Government College, Delhi'
    },
    {
      name: 'Ananya Patel',
      role: 'B.A. Psychology',
      content: 'The timeline tracker ensured I never missed important dates. The college directory was incredibly helpful!',
      college: 'Government College, Mumbai'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-sm px-4 py-2">
              🎓 Digital Guidance Platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Future Starts
              <span className="text-blue-600"> Here</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover the right educational path with our AI-powered guidance platform. 
              Make informed decisions about your future career and education.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/aptitude-test">
                <Button size="lg" className="text-lg px-8 py-3">
                  Start Aptitude Test
                </Button>
              </Link>
              <Link href="/colleges">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                  Explore Colleges
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and resources to guide your educational journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to find your perfect educational path
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Take Aptitude Test', icon: Brain, description: 'Complete our comprehensive assessment' },
              { step: 2, title: 'Get Recommendations', icon: Target, description: 'Receive personalized course suggestions' },
              { step: 3, title: 'Explore Colleges', icon: MapPin, description: 'Find institutions that match your needs' },
              { step: 4, title: 'Track Progress', icon: Clock, description: 'Stay updated with important dates' }
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-sm text-blue-600 font-semibold mb-2">STEP {item.step}</div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from students who found their path with our platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                      <Users className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="text-sm text-gray-500 flex items-center">
                    <Building className="w-4 h-4 mr-1" />
                    {testimonial.college}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Shape Your Future?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students who have found their perfect educational path
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/aptitude-test">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                Get Started Now
              </Button>
            </Link>
            <Link href="/career-paths">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}