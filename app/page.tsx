'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  ClipboardList,
  CheckSquare,
  Users,
  FolderKanban,
  ArrowRight,
  Shield,
  MessageSquare,
  Download,
  Zap
} from 'lucide-react'

const features = [
  {
    icon: FolderKanban,
    title: 'Portfolio Planning',
    description: 'Organize strategic initiatives, track execution health, and align programs across business units.'
  },
  {
    icon: CheckSquare,
    title: 'Execution Tracking',
    description: 'Monitor delivery velocity, blockages, recent changes, and task health across every active initiative.'
  },
  {
    icon: Users,
    title: 'Workforce Visibility',
    description: 'See team capacity, manager coverage, and workload distribution to reduce risk before delivery slips.'
  },
  {
    icon: Shield,
    title: 'Governance Controls',
    description: 'Support secure collaboration with admin permissions, project-level access, and operational oversight.'
  },
  {
    icon: MessageSquare,
    title: 'Team Coordination',
    description: 'Capture decisions, feedback, and approvals in context with comments and lightweight team reactions.'
  },
  {
    icon: Download,
    title: 'Board-Ready Reporting',
    description: 'Export project intelligence to CSV or PDF for leadership reviews, audits, and stakeholder updates.'
  }
]

export default function HomePage() {
  const router = useRouter()
  const isAuthenticated = useStore(state => state.isAuthenticated)
  
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">TaskMinder</span>
          </Link>
          
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Enterprise Portfolio Operations Suite
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Turn project execution into a clear operating system
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Coordinate multi-team delivery, track employee capacity, surface at-risk work early, and keep leadership aligned with an intelligent task and project workspace built for scale.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="px-8">
                Launch Workspace <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="px-8">
                Explore Demo
              </Button>
            </Link>
          </div>
          
          <p className="mt-4 text-sm text-muted-foreground">
            Includes enterprise-style demo accounts, employee data, and strategic portfolio insights.
          </p>
        </div>
      </section>
      
      {/* Features */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Everything You Need for Team Productivity
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to help your team stay organized, collaborate effectively, and deliver projects on time.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Demo Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden">
            <CardContent className="p-8 sm:p-12">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                    Try the Demo Now
                  </h2>
                  <p className="text-primary-foreground/80 mb-6">
                    Explore the full application with pre-loaded demo data. 
                    See projects, tasks, team members, and all features in action.
                  </p>
                  <div className="space-y-2 text-sm text-primary-foreground/80 mb-6">
                    <p><strong>Admin:</strong> john@company.com</p>
                    <p><strong>Member:</strong> sarah@company.com</p>
                    <p><strong>Password:</strong> password123</p>
                  </div>
                  <Link href="/login">
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                      Sign in to Demo <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
                
                <div className="flex-shrink-0">
                  <div className="w-40 h-40 bg-white/10 rounded-2xl flex items-center justify-center">
                    <ClipboardList className="w-20 h-20 text-white/80" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      
      {/* Stats */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">6</p>
              <p className="text-muted-foreground">Active portfolios</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">20+</p>
              <p className="text-muted-foreground">Program tasks</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">12</p>
              <p className="text-muted-foreground">Employee profiles</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">94%</p>
              <p className="text-muted-foreground">Delivery readiness</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ClipboardList className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">TaskMinder</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for the Full-Stack Assignment - Team Task Manager
          </p>
        </div>
      </footer>
    </main>
  )
}
