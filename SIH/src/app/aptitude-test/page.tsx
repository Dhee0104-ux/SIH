'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Brain, CheckCircle, Clock, Target, Lightbulb, Users } from 'lucide-react'

const aptitudeQuestions = [
  {
    category: 'Interests',
    icon: Target,
    questions: [
      {
        id: 1,
        question: 'Which activities do you enjoy the most?',
        options: [
          { value: 'science', label: 'Conducting experiments and research', category: 'Science' },
          { value: 'arts', label: 'Creative writing and artistic expression', category: 'Arts' },
          { value: 'commerce', label: 'Business planning and financial analysis', category: 'Commerce' },
          { value: 'social', label: 'Helping others and community service', category: 'Social' }
        ]
      },
      {
        id: 2,
        question: 'What type of problems do you like solving?',
        options: [
          { value: 'analytical', label: 'Mathematical and logical problems', category: 'Science' },
          { value: 'creative', label: 'Design and creative challenges', category: 'Arts' },
          { value: 'business', label: 'Market and business strategy problems', category: 'Commerce' },
          { value: 'interpersonal', label: 'People and communication issues', category: 'Social' }
        ]
      },
      {
        id: 3,
        question: 'Which subjects interest you most?',
        options: [
          { value: 'stem', label: 'Physics, Chemistry, Mathematics', category: 'Science' },
          { value: 'humanities', label: 'Literature, History, Philosophy', category: 'Arts' },
          { value: 'business_studies', label: 'Economics, Accountancy, Business Studies', category: 'Commerce' },
          { value: 'social_sciences', label: 'Psychology, Sociology, Political Science', category: 'Social' }
        ]
      }
    ]
  },
  {
    category: 'Skills',
    icon: Brain,
    questions: [
      {
        id: 4,
        question: 'What are your strongest abilities?',
        options: [
          { value: 'analytical', label: 'Analytical thinking and problem-solving', category: 'Science' },
          { value: 'creative', label: 'Creativity and artistic expression', category: 'Arts' },
          { value: 'leadership', label: 'Leadership and management', category: 'Commerce' },
          { value: 'communication', label: 'Communication and empathy', category: 'Social' }
        ]
      },
      {
        id: 5,
        question: 'How do you prefer to work?',
        options: [
          { value: 'independent', label: 'Working independently on focused tasks', category: 'Science' },
          { value: 'creative', label: 'Collaborative creative projects', category: 'Arts' },
          { value: 'team', label: 'Leading teams and managing projects', category: 'Commerce' },
          { value: 'supportive', label: 'Supporting and guiding others', category: 'Social' }
        ]
      }
    ]
  },
  {
    category: 'Personality',
    icon: Users,
    questions: [
      {
        id: 6,
        question: 'What motivates you most?',
        options: [
          { value: 'discovery', label: 'Making new discoveries and innovations', category: 'Science' },
          { value: 'expression', label: 'Expressing ideas and emotions', category: 'Arts' },
          { value: 'achievement', label: 'Achieving financial success and recognition', category: 'Commerce' },
          { value: 'impact', label: 'Making a positive impact on society', category: 'Social' }
        ]
      },
      {
        id: 7,
        question: 'What work environment do you prefer?',
        options: [
          { value: 'structured', label: 'Structured, research-oriented environment', category: 'Science' },
          { value: 'flexible', label: 'Flexible, creative workspace', category: 'Arts' },
          { value: 'dynamic', label: 'Fast-paced, business environment', category: 'Commerce' },
          { value: 'community', label: 'Community-focused, service-oriented', category: 'Social' }
        ]
      }
    ]
  }
]

export default function AptitudeTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [isCompleted, setIsCompleted] = useState(false)
  const [results, setResults] = useState<any>(null)

  const allQuestions = aptitudeQuestions.flatMap(section => section.questions)
  const progress = ((Object.keys(answers).length) / allQuestions.length) * 100

  const handleAnswer = (questionId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }))
    
    if (currentQuestion < allQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      calculateResults()
    }
  }

  const calculateResults = () => {
    const categoryScores: Record<string, number> = {}
    const interests: string[] = []
    const strengths: string[] = []
    const personality: string[] = []

    Object.entries(answers).forEach(([questionId, answer]) => {
      const question = allQuestions.find(q => q.id === parseInt(questionId))
      if (question) {
        const selectedOption = question.options.find(opt => opt.value === answer)
        if (selectedOption) {
          categoryScores[selectedOption.category] = (categoryScores[selectedOption.category] || 0) + 1
          
          if (questionId <= '3') {
            interests.push(selectedOption.category)
          } else if (questionId <= '5') {
            strengths.push(selectedOption.category)
          } else {
            personality.push(selectedOption.category)
          }
        }
      }
    })

    const topCategory = Object.entries(categoryScores).reduce((a, b) => 
      categoryScores[a[0]] > categoryScores[b[0]] ? a : b
    )[0]

    const streamRecommendations = {
      Science: ['B.Sc. Physics', 'B.Sc. Chemistry', 'B.Sc. Mathematics', 'B.Tech', 'B.C.A.'],
      Arts: ['B.A. English', 'B.A. History', 'B.A. Psychology', 'B.F.A.', 'B.M.M.'],
      Commerce: ['B.Com.', 'B.B.A.', 'B.C.A.', 'B.M.S.', 'Eco Hons.'],
      Social: ['B.A. Social Work', 'B.A. Sociology', 'B.A. Political Science', 'B.Ed.', 'B.S.W.']
    }

    setResults({
      topCategory,
      categoryScores,
      interests: [...new Set(interests)],
      strengths: [...new Set(strengths)],
      personality: [...new Set(personality)],
      recommendedCourses: streamRecommendations[topCategory as keyof typeof streamRecommendations] || []
    })
    
    setIsCompleted(true)
  }

  const restartTest = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setIsCompleted(false)
    setResults(null)
  }

  if (isCompleted && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl text-green-700">Test Completed!</CardTitle>
              <CardDescription className="text-lg">
                Based on your responses, here's your personalized assessment
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Primary Interest Area
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary" className="text-lg px-4 py-2 mb-4">
                  {results.topCategory}
                </Badge>
                <p className="text-gray-600">
                  You show strong aptitude and interest in {results.topCategory.toLowerCase()} fields.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Your Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {results.strengths.map((strength: string, index: number) => (
                    <Badge key={index} variant="outline">
                      {strength}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Recommended Courses
              </CardTitle>
              <CardDescription>
                Based on your aptitude and interests, these courses would be ideal for you
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {results.recommendedCourses.map((course: string, index: number) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <h4 className="font-semibold mb-2">{course}</h4>
                    <p className="text-sm text-gray-600">
                      {results.topCategory} stream with excellent career prospects
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Personality Traits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {results.personality.map((trait: string, index: number) => (
                  <Badge key={index} variant="outline">
                    {trait}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button onClick={restartTest} size="lg" className="mr-4">
              Retake Test
            </Button>
            <Link href="/colleges">
              <Button size="lg" variant="outline">
                Explore Colleges
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = allQuestions[currentQuestion]
  const currentSection = aptitudeQuestions.find(section => 
    section.questions.some(q => q.id === currentQ.id)
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-blue-600" />
                <CardTitle className="text-2xl">Aptitude & Interest Test</CardTitle>
              </div>
              <Badge variant="outline" className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {currentQuestion + 1} / {allQuestions.length}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              {currentSection && <currentSection.icon className="w-5 h-5 text-blue-600" />}
              <Badge variant="secondary">{currentSection?.category}</Badge>
            </div>
            <CardTitle className="text-xl">{currentQ.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={answers[currentQ.id] || ''}
              onValueChange={(value) => handleAnswer(currentQ.id, value)}
              className="space-y-4"
            >
              {currentQ.options.map((option) => (
                <div key={option.value} className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-gray-500">{option.category}</div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        <div className="mt-6 flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          <Button
            onClick={() => {
              if (currentQuestion < allQuestions.length - 1) {
                setCurrentQuestion(prev => prev + 1)
              } else {
                calculateResults()
              }
            }}
            disabled={!answers[currentQ.id]}
          >
            {currentQuestion === allQuestions.length - 1 ? 'Complete Test' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  )
}