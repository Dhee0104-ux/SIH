'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  TrendingUp, 
  Briefcase, 
  GraduationCap, 
  DollarSign, 
  Users, 
  Building,
  Target,
  BookOpen,
  Award,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const careerData = {
  'Science': {
    description: 'Science stream opens doors to research, technology, healthcare, and innovation careers.',
    icon: TrendingUp,
    color: 'bg-blue-100 text-blue-700',
    courses: [
      {
        name: 'B.Sc. Physics',
        duration: '3 years',
        description: 'Study of matter, energy, and the fundamental laws of nature',
        careerPaths: [
          {
            title: 'Research Scientist',
            description: 'Conduct research in physics, work in laboratories, universities, or research institutions',
            salary: '₹6-12 LPA',
            growth: 'High',
            skills: ['Analytical thinking', 'Mathematics', 'Research methodology', 'Problem-solving']
          },
          {
            title: 'Data Scientist',
            description: 'Analyze complex data to help organizations make better decisions',
            salary: '₹8-20 LPA',
            growth: 'Very High',
            skills: ['Statistics', 'Programming', 'Machine learning', 'Data visualization']
          },
          {
            title: 'Physics Teacher',
            description: 'Teach physics at schools, colleges, or universities',
            salary: '₹4-8 LPA',
            growth: 'Moderate',
            skills: ['Teaching', 'Communication', 'Subject expertise', 'Patience']
          }
        ],
        higherEducation: ['M.Sc. Physics', 'M.Tech', 'Ph.D. Physics', 'M.S. Data Science'],
        governmentExams: ['CSIR NET', 'GATE', 'SET', 'TET/CTET'],
        skills: ['Mathematical aptitude', 'Analytical thinking', 'Research skills', 'Problem-solving']
      },
      {
        name: 'B.Sc. Computer Science',
        duration: '3 years',
        description: 'Study of computers, programming, and computational systems',
        careerPaths: [
          {
            title: 'Software Developer',
            description: 'Design, develop, and maintain software applications',
            salary: '₹6-15 LPA',
            growth: 'Very High',
            skills: ['Programming', 'Algorithms', 'Database management', 'Problem-solving']
          },
          {
            title: 'System Analyst',
            description: 'Analyze and design information systems for organizations',
            salary: '₹8-18 LPA',
            growth: 'High',
            skills: ['System design', 'Business analysis', 'Technical writing', 'Communication']
          },
          {
            title: 'IT Consultant',
            description: 'Advise organizations on technology solutions and digital transformation',
            salary: '₹10-25 LPA',
            growth: 'High',
            skills: ['Technical expertise', 'Business acumen', 'Communication', 'Project management']
          }
        ],
        higherEducation: ['M.C.A.', 'M.Sc. CS', 'M.Tech CS', 'MBA IT'],
        governmentExams: ['GATE', 'ISRO', 'DRDO', 'SSC CGL'],
        skills: ['Programming', 'Algorithms', 'Database management', 'Problem-solving']
      },
      {
        name: 'B.Sc. Chemistry',
        duration: '3 years',
        description: 'Study of matter, its properties, composition, and chemical reactions',
        careerPaths: [
          {
            title: 'Chemist',
            description: 'Work in laboratories, research chemical compounds and reactions',
            salary: '₹4-10 LPA',
            growth: 'Moderate',
            skills: ['Laboratory techniques', 'Analytical skills', 'Research methodology', 'Safety protocols']
          },
          {
            title: 'Quality Control Analyst',
            description: 'Ensure product quality in pharmaceutical, food, and chemical industries',
            salary: '₹3-8 LPA',
            growth: 'High',
            skills: ['Quality assurance', 'Analytical testing', 'Documentation', 'Attention to detail']
          },
          {
            title: 'Pharmaceutical Sales',
            description: 'Sell and promote pharmaceutical products to healthcare professionals',
            salary: '₹4-12 LPA',
            growth: 'High',
            skills: ['Sales skills', 'Product knowledge', 'Communication', 'Relationship building']
          }
        ],
        higherEducation: ['M.Sc. Chemistry', 'M.Pharm', 'Ph.D. Chemistry', 'MBA Pharmaceutical'],
        governmentExams: ['CSIR NET', 'GATE Chemistry', 'Drug Inspector', 'SSC Scientific Assistant'],
        skills: ['Laboratory techniques', 'Analytical skills', 'Research methodology', 'Safety protocols']
      }
    ]
  },
  'Arts': {
    description: 'Arts stream develops creativity, critical thinking, and communication skills for diverse careers.',
    icon: BookOpen,
    color: 'bg-purple-100 text-purple-700',
    courses: [
      {
        name: 'B.A. English',
        duration: '3 years',
        description: 'Study of English literature, language, and communication',
        careerPaths: [
          {
            title: 'Content Writer',
            description: 'Create engaging content for websites, blogs, and marketing materials',
            salary: '₹3-8 LPA',
            growth: 'High',
            skills: ['Writing', 'Editing', 'SEO', 'Creativity']
          },
          {
            title: 'Journalist',
            description: 'Report news and current events for media organizations',
            salary: '₹4-10 LPA',
            growth: 'Moderate',
            skills: ['Writing', 'Research', 'Interviewing', 'Time management']
          },
          {
            title: 'Public Relations Officer',
            description: 'Manage public image and communications for organizations',
            salary: '₹5-12 LPA',
            growth: 'High',
            skills: ['Communication', 'Media relations', 'Event management', 'Crisis management']
          }
        ],
        higherEducation: ['M.A. English', 'Mass Communication', 'MBA', 'B.Ed.'],
        governmentExams: ['UGC NET', 'SSC CGL', 'Bank PO', 'State PSC'],
        skills: ['Writing', 'Critical thinking', 'Communication', 'Cultural awareness']
      },
      {
        name: 'B.A. Psychology',
        duration: '3 years',
        description: 'Study of human behavior, mental processes, and psychological principles',
        careerPaths: [
          {
            title: 'Counselor',
            description: 'Provide guidance and support to individuals dealing with personal issues',
            salary: '₹3-8 LPA',
            growth: 'High',
            skills: ['Active listening', 'Empathy', 'Communication', 'Problem-solving']
          },
          {
            title: 'HR Specialist',
            description: 'Manage recruitment, training, and employee relations in organizations',
            salary: '₹5-12 LPA',
            growth: 'High',
            skills: ['People skills', 'Communication', 'Organizational skills', 'Confidentiality']
          },
          {
            title: 'Market Research Analyst',
            description: 'Study consumer behavior and market trends for businesses',
            salary: '₹4-10 LPA',
            growth: 'High',
            skills: ['Research', 'Data analysis', 'Statistics', 'Report writing']
          }
        ],
        higherEducation: ['M.A. Psychology', 'M.Sc. Psychology', 'MBA HR', 'M.S.W.'],
        governmentExams: ['UGC NET', 'SSC CGL', 'Bank PO', 'State PSC'],
        skills: ['Understanding behavior', 'Research', 'Communication', 'Empathy']
      },
      {
        name: 'B.A. History',
        duration: '3 years',
        description: 'Study of past events, civilizations, and historical analysis',
        careerPaths: [
          {
            title: 'Historian',
            description: 'Research and interpret historical events and documents',
            salary: '₹4-10 LPA',
            growth: 'Moderate',
            skills: ['Research', 'Analysis', 'Writing', 'Critical thinking']
          },
          {
            title: 'Archaeologist',
            description: 'Excavate and study historical artifacts and sites',
            salary: '₹5-12 LPA',
            growth: 'Moderate',
            skills: ['Field research', 'Analysis', 'Documentation', 'Preservation']
          },
          {
            title: 'Museum Curator',
            description: 'Manage museum collections and exhibitions',
            salary: '₹4-9 LPA',
            growth: 'Moderate',
            skills: ['Collection management', 'Exhibition design', 'Research', 'Public speaking']
          }
        ],
        higherEducation: ['M.A. History', 'M.A. Archaeology', 'Museum Studies', 'MBA'],
        governmentExams: ['UGC NET', 'SSC CGL', 'State PSC', 'Archaeological Survey'],
        skills: ['Research', 'Analysis', 'Writing', 'Critical thinking']
      }
    ]
  },
  'Commerce': {
    description: 'Commerce stream prepares students for business, finance, and management careers.',
    icon: DollarSign,
    color: 'bg-green-100 text-green-700',
    courses: [
      {
        name: 'B.Com.',
        duration: '3 years',
        description: 'Study of accounting, finance, business, and commerce',
        careerPaths: [
          {
            title: 'Accountant',
            description: 'Manage financial records and ensure compliance with regulations',
            salary: '₹4-10 LPA',
            growth: 'High',
            skills: ['Accounting', 'Taxation', 'Financial analysis', 'Compliance']
          },
          {
            title: 'Financial Analyst',
            description: 'Analyze financial data and provide investment recommendations',
            salary: '₹6-15 LPA',
            growth: 'High',
            skills: ['Financial analysis', 'Excel', 'Research', 'Communication']
          },
          {
            title: 'Auditor',
            description: 'Examine financial records for accuracy and compliance',
            salary: '₹5-12 LPA',
            growth: 'High',
            skills: ['Auditing', 'Accounting', 'Risk assessment', 'Report writing']
          }
        ],
        higherEducation: ['M.Com.', 'MBA Finance', 'CA', 'CS'],
        governmentExams: ['SSC CGL', 'Bank PO', 'RBI Grade B', 'State PSC'],
        skills: ['Accounting', 'Finance', 'Business law', 'Economics']
      },
      {
        name: 'B.B.A.',
        duration: '3 years',
        description: 'Study of business administration, management, and entrepreneurship',
        careerPaths: [
          {
            title: 'Business Development Manager',
            description: 'Identify and develop new business opportunities',
            salary: '₹6-15 LPA',
            growth: 'High',
            skills: ['Sales', 'Strategy', 'Communication', 'Networking']
          },
          {
            title: 'Marketing Manager',
            description: 'Plan and execute marketing strategies for products/services',
            salary: '₹7-18 LPA',
            growth: 'High',
            skills: ['Marketing strategy', 'Digital marketing', 'Analytics', 'Creativity']
          },
          {
            title: 'Operations Manager',
            description: 'Oversee daily operations and improve efficiency',
            salary: '₹8-20 LPA',
            growth: 'High',
            skills: ['Operations management', 'Process improvement', 'Leadership', 'Problem-solving']
          }
        ],
        higherEducation: ['MBA', 'M.B.A.', 'PGDM', 'Executive MBA'],
        governmentExams: ['SSC CGL', 'Bank PO', 'RBI Grade B', 'State PSC'],
        skills: ['Management', 'Leadership', 'Communication', 'Strategic thinking']
      },
      {
        name: 'B.C.A.',
        duration: '3 years',
        description: 'Study of computer applications and business software',
        careerPaths: [
          {
            title: 'Software Developer',
            description: 'Develop business software applications',
            salary: '₹5-12 LPA',
            growth: 'Very High',
            skills: ['Programming', 'Database', 'Software development', 'Problem-solving']
          },
          {
            title: 'System Administrator',
            description: 'Manage and maintain computer systems and networks',
            salary: '₹4-10 LPA',
            growth: 'High',
            skills: ['System administration', 'Networking', 'Security', 'Troubleshooting']
          },
          {
            title: 'IT Manager',
            description: 'Oversee IT operations and technology strategy',
            salary: '₹8-20 LPA',
            growth: 'High',
            skills: ['IT management', 'Strategic planning', 'Leadership', 'Project management']
          }
        ],
        higherEducation: ['M.C.A.', 'M.B.A. IT', 'M.Sc. IT', 'M.Tech'],
        governmentExams: ['GATE', 'SSC CGL', 'Bank IT Officer', 'State PSC'],
        skills: ['Programming', 'Database management', 'Networking', 'Business applications']
      }
    ]
  }
}

export default function CareerPathsPage() {
  const [selectedStream, setSelectedStream] = useState('Science')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedCareer, setSelectedCareer] = useState('')

  const streamData = careerData[selectedStream as keyof typeof careerData]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Career Path Mapping
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore career opportunities and future prospects for different degree programs
          </p>
        </div>

        {/* Stream Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Select Your Stream</CardTitle>
            <CardDescription>
              Choose a stream to explore available courses and career paths
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(careerData).map(([stream, data]) => (
                <Card
                  key={stream}
                  className={`cursor-pointer transition-all duration-300 ${
                    selectedStream === stream ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
                  }`}
                  onClick={() => {
                    setSelectedStream(stream)
                    setSelectedCourse('')
                    setSelectedCareer('')
                  }}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-lg ${data.color} flex items-center justify-center mx-auto mb-3`}>
                      <data.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold mb-2">{stream}</h3>
                    <p className="text-sm text-gray-600">{data.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Courses */}
        {streamData && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Available Courses in {selectedStream}</CardTitle>
              <CardDescription>
                Select a course to view detailed career paths and opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {streamData.courses.map((course) => (
                  <Card
                    key={course.name}
                    className={`cursor-pointer transition-all duration-300 ${
                      selectedCourse === course.name ? 'ring-2 ring-green-500 bg-green-50' : 'hover:shadow-md'
                    }`}
                    onClick={() => {
                      setSelectedCourse(course.name)
                      setSelectedCareer('')
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{course.name}</h3>
                        <Badge variant="outline">{course.duration}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{course.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {course.skills.slice(0, 3).map((skill, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {course.skills.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{course.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Career Paths */}
        {selectedCourse && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Career Paths for {selectedCourse}</CardTitle>
              <CardDescription>
                Explore various career opportunities and their requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                {streamData.courses
                  .find(course => course.name === selectedCourse)
                  ?.careerPaths.map((career, index) => (
                    <Card
                      key={index}
                      className={`cursor-pointer transition-all duration-300 ${
                        selectedCareer === career.title ? 'ring-2 ring-purple-500 bg-purple-50' : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedCareer(career.title)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold">{career.title}</h3>
                          <div className="text-right">
                            <div className="text-sm font-medium text-green-600">{career.salary}</div>
                            <Badge variant="outline" className="text-xs">
                              {career.growth} Growth
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{career.description}</p>
                        <div className="space-y-2">
                          <div className="text-sm font-medium">Key Skills:</div>
                          <div className="flex flex-wrap gap-1">
                            {career.skills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detailed Career Information */}
        {selectedCareer && selectedCourse && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                {selectedCareer} - Detailed Career Path
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Higher Education Opportunities
                  </h4>
                  <div className="space-y-2">
                    {streamData.courses
                      .find(course => course.name === selectedCourse)
                      ?.higherEducation.map((edu, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{edu}</span>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Government Exams & Certifications
                  </h4>
                  <div className="space-y-2">
                    {streamData.courses
                      .find(course => course.name === selectedCourse)
                      ?.governmentExams.map((exam, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{exam}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold mb-2 text-blue-800">Career Progression Path</h4>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span className="text-sm">Entry Level</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Mid Level</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    <span className="text-sm">Senior Level</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                    <span className="text-sm">Leadership</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}