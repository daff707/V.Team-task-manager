'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { format, isAfter, isBefore, addDays } from 'date-fns'
import {
  CheckSquare,
  Clock,
  AlertTriangle,
  TrendingUp,
  FolderKanban,
  Users,
  ArrowRight,
  Circle
} from 'lucide-react'

const statusColors = {
  todo: 'bg-slate-100 text-slate-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  review: 'bg-amber-100 text-amber-700',
  completed: 'bg-green-100 text-green-700'
}

const priorityColors = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-blue-100 text-blue-600',
  high: 'bg-orange-100 text-orange-600',
  urgent: 'bg-red-100 text-red-600'
}

export default function DashboardPage() {
  const { currentUser, tasks, projects, teamMembers, users, getUserById } = useStore()
  
  const stats = useMemo(() => {
    const now = new Date()
    const activeProjects = projects.filter(p => p.status === 'active')
    const userTasks = tasks.filter(t => {
      const project = projects.find(p => p.id === t.projectId)
      return project?.status === 'active' && (t.assigneeId === currentUser?.id || !t.assigneeId)
    })
    
    const completedTasks = tasks.filter(t => t.status === 'completed')
    const overdueTasks = tasks.filter(t => 
      isBefore(new Date(t.dueDate), now) && 
      t.status !== 'completed' &&
      projects.find(p => p.id === t.projectId)?.status === 'active'
    )
    const upcomingTasks = tasks.filter(t => 
      isAfter(new Date(t.dueDate), now) && 
      isBefore(new Date(t.dueDate), addDays(now, 7)) &&
      t.status !== 'completed' &&
      projects.find(p => p.id === t.projectId)?.status === 'active'
    )
    
    const uniqueMembers = new Set(teamMembers.filter(tm => tm.status === 'accepted').map(tm => tm.userId))
    
    return {
      activeProjects: activeProjects.length,
      totalTasks: tasks.filter(t => projects.find(p => p.id === t.projectId)?.status === 'active').length,
      completedTasks: completedTasks.length,
      overdueTasks: overdueTasks.length,
      upcomingTasks: upcomingTasks.length,
      teamMembers: uniqueMembers.size,
      myTasks: userTasks.length,
      completionRate: tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0
    }
  }, [tasks, projects, teamMembers, currentUser])
  
  const recentTasks = useMemo(() => {
    return tasks
      .filter(t => projects.find(p => p.id === t.projectId)?.status === 'active')
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5)
  }, [tasks, projects])
  
  const overdueTasks = useMemo(() => {
    const now = new Date()
    return tasks
      .filter(t => 
        isBefore(new Date(t.dueDate), now) && 
        t.status !== 'completed' &&
        projects.find(p => p.id === t.projectId)?.status === 'active'
      )
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 5)
  }, [tasks, projects])
  
  const projectProgress = useMemo(() => {
    return projects
      .filter(p => p.status === 'active')
      .map(project => {
        const projectTasks = tasks.filter(t => t.projectId === project.id)
        const completed = projectTasks.filter(t => t.status === 'completed').length
        const total = projectTasks.length
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0
        return { ...project, progress, completed, total }
      })
      .slice(0, 4)
  }, [projects, tasks])
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {currentUser?.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground mt-1">
          {"Here's what's happening with your projects today."}
        </p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FolderKanban className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.activeProjects}</p>
                <p className="text-xs text-muted-foreground">Active Projects</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.completedTasks}</p>
                <p className="text-xs text-muted-foreground">Completed Tasks</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.overdueTasks}</p>
                <p className="text-xs text-muted-foreground">Overdue Tasks</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.teamMembers}</p>
                <p className="text-xs text-muted-foreground">Team Members</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Progress Overview */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-medium text-foreground">Overall Task Completion</p>
              <p className="text-xs text-muted-foreground">{stats.completedTasks} of {stats.totalTasks} tasks completed</p>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-lg font-bold text-foreground">{stats.completionRate}%</span>
            </div>
          </div>
          <Progress value={stats.completionRate} className="h-2" />
        </CardContent>
      </Card>
      
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Recent Tasks</CardTitle>
                <CardDescription>Your latest task updates</CardDescription>
              </div>
              <Link href="/tasks">
                <Button variant="ghost" size="sm" className="text-primary">
                  View All <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {recentTasks.map(task => {
                const project = projects.find(p => p.id === task.projectId)
                const assignee = task.assigneeId ? getUserById(task.assigneeId) : null
                return (
                  <div key={task.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <div 
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: project?.color || '#6B7280' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{project?.name}</p>
                    </div>
                    <Badge className={statusColors[task.status]} variant="secondary">
                      {task.status.replace('-', ' ')}
                    </Badge>
                    {assignee && (
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary">
                          {assignee.avatar}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                )
              })}
              {recentTasks.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">No recent tasks</p>
              )}
            </div>
          </CardContent>
        </Card>
        
        {/* Overdue Tasks */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  Overdue Tasks
                </CardTitle>
                <CardDescription>Tasks that need immediate attention</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {overdueTasks.map(task => {
                const project = projects.find(p => p.id === task.projectId)
                const daysOverdue = Math.ceil((new Date().getTime() - new Date(task.dueDate).getTime()) / (1000 * 60 * 60 * 24))
                return (
                  <div key={task.id} className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                    <Clock className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                      <p className="text-xs text-red-600">{daysOverdue} day{daysOverdue > 1 ? 's' : ''} overdue</p>
                    </div>
                    <Badge className={priorityColors[task.priority]} variant="secondary">
                      {task.priority}
                    </Badge>
                  </div>
                )
              })}
              {overdueTasks.length === 0 && (
                <div className="text-center py-6">
                  <CheckSquare className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No overdue tasks!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Project Progress */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Project Progress</CardTitle>
              <CardDescription>Track your active project completion</CardDescription>
            </div>
            <Link href="/projects">
              <Button variant="ghost" size="sm" className="text-primary">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid sm:grid-cols-2 gap-4">
            {projectProgress.map(project => (
              <div key={project.id} className="p-4 border rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <h3 className="font-medium text-foreground truncate">{project.name}</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{project.completed} of {project.total} tasks</span>
                    <span className="font-medium text-foreground">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
              </div>
            ))}
            {projectProgress.length === 0 && (
              <p className="text-sm text-muted-foreground col-span-2 text-center py-4">No active projects</p>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4 flex items-center gap-3">
            <Circle className="w-3 h-3 text-blue-500 fill-blue-500" />
            <div>
              <p className="text-lg font-bold text-blue-700">{tasks.filter(t => t.status === 'in-progress').length}</p>
              <p className="text-xs text-blue-600">In Progress</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-amber-50 border-amber-100">
          <CardContent className="p-4 flex items-center gap-3">
            <Circle className="w-3 h-3 text-amber-500 fill-amber-500" />
            <div>
              <p className="text-lg font-bold text-amber-700">{tasks.filter(t => t.status === 'review').length}</p>
              <p className="text-xs text-amber-600">In Review</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-50 border-slate-100">
          <CardContent className="p-4 flex items-center gap-3">
            <Circle className="w-3 h-3 text-slate-500 fill-slate-500" />
            <div>
              <p className="text-lg font-bold text-slate-700">{tasks.filter(t => t.status === 'todo').length}</p>
              <p className="text-xs text-slate-600">To Do</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-4 flex items-center gap-3">
            <Circle className="w-3 h-3 text-green-500 fill-green-500" />
            <div>
              <p className="text-lg font-bold text-green-700">{stats.upcomingTasks}</p>
              <p className="text-xs text-green-600">Due This Week</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
