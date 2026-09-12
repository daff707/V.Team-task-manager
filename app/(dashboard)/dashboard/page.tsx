'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { useStore } from '@/lib/store'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, CheckSquare, Clock3, FolderKanban, TrendingUp, Users } from 'lucide-react'
import { format, isBefore } from 'date-fns'

export default function DashboardPage() {
  const { currentUser, users, projects, tasks, activities, getTeamByProject, getUserById } = useStore()

  const summary = useMemo(() => {
    const activeProjects = projects.filter(project => project.status === 'active')
    const totalActiveTasks = tasks.filter(task => activeProjects.some(project => project.id === task.projectId))
    const completedTasks = totalActiveTasks.filter(task => task.status === 'completed').length
    const inProgressTasks = totalActiveTasks.filter(task => task.status === 'in-progress').length
    const overdueTasks = totalActiveTasks.filter(task => task.status !== 'completed' && isBefore(new Date(task.dueDate), new Date())).length
    const completionRate = totalActiveTasks.length ? Math.round((completedTasks / totalActiveTasks.length) * 100) : 0

    return {
      activeProjects: activeProjects.length,
      totalEmployees: users.length,
      totalTasks: totalActiveTasks.length,
      completedTasks,
      inProgressTasks,
      overdueTasks,
      completionRate
    }
  }, [projects, tasks, users])

  const projectCards = useMemo(() => {
    return projects
      .filter(project => project.status === 'active')
      .map(project => {
        const projectTasks = tasks.filter(task => task.projectId === project.id)
        const completed = projectTasks.filter(task => task.status === 'completed').length
        const progress = projectTasks.length ? Math.round((completed / projectTasks.length) * 100) : 0
        const team = getTeamByProject(project.id).slice(0, 3)

        return {
          ...project,
          progress,
          completed,
          total: projectTasks.length,
          team
        }
      })
      .slice(0, 4)
  }, [projects, tasks, getTeamByProject])

  const upcomingTasks = useMemo(() => {
    return tasks
      .filter(task => task.status !== 'completed')
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 5)
  }, [tasks])

  const teamOverview = useMemo(() => {
    return users.slice(0, 5).map(user => {
      const assignedTasks = tasks.filter(task => task.assigneeId === user.id)
      const completed = assignedTasks.filter(task => task.status === 'completed').length
      return {
        ...user,
        assigned: assignedTasks.length,
        completed,
        utilization: user.utilization
      }
    })
  }, [users, tasks])

  const activityFeed = useMemo(() => {
    return activities.slice(0, 5).map(activity => ({
      ...activity,
      user: getUserById(activity.userId)
    }))
  }, [activities, getUserById])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-[32px] font-bold tracking-[-0.04em] text-[#1f2430]">Hello, {currentUser?.name.split(' ')[0]}</h1>
          <p className="mt-1 text-[15px] text-[#7d8393]">Here is your live project snapshot.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Active projects</span>
              <FolderKanban className="h-4 w-4 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground">{summary.activeProjects}</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Open tasks</span>
              <CheckSquare className="h-4 w-4 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground">{summary.totalTasks}</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Team members</span>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground">{summary.totalEmployees}</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Completion rate</span>
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground">{summary.completionRate}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="grid gap-4 md:grid-cols-2">
          {projectCards.map(project => (
            <Card key={project.id} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: `${project.color}22` }}>
                      <FolderKanban className="h-5 w-5" style={{ color: project.color }} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{project.name}</p>
                      <p className="text-xs text-muted-foreground">{project.completed}/{project.total} tasks complete</p>
                    </div>
                  </div>
                  <Badge variant="secondary">{project.progress}%</Badge>
                </div>

                <div className="mb-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full" style={{ width: `${project.progress}%`, backgroundColor: project.color }} />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex -space-x-2">
                    {project.team.map(member => (
                      <Avatar key={member.id} className="h-7 w-7 border-2 border-white">
                        <AvatarFallback className="bg-primary/10 text-[10px] font-semibold text-primary">
                          {member.user.avatar}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>

                  <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    Open <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Live status</h2>
              <Badge variant="secondary">{summary.completionRate}%</Badge>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Completed</span>
                  <span className="font-medium text-foreground">{summary.completedTasks}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-green-500" style={{ width: `${summary.completionRate}%` }} />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">In progress</span>
                  <span className="font-medium text-foreground">{summary.inProgressTasks}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-blue-500" style={{ width: `${summary.inProgressTasks ? (summary.inProgressTasks / Math.max(summary.totalTasks, 1)) * 100 : 0}%` }} />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overdue</span>
                  <span className="font-medium text-foreground">{summary.overdueTasks}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-red-500" style={{ width: `${summary.totalTasks ? (summary.overdueTasks / summary.totalTasks) * 100 : 0}%` }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Upcoming tasks</h2>
              <Link href="/tasks" className="text-sm font-medium text-primary hover:underline">View all</Link>
            </div>

            <div className="space-y-3">
              {upcomingTasks.map(task => {
                const project = projects.find(project => project.id === task.projectId)
                const assignee = task.assigneeId ? getUserById(task.assigneeId) : null
                const isOverdue = task.status !== 'completed' && isBefore(new Date(task.dueDate), new Date())

                return (
                  <div key={task.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: project?.color ?? '#3B82F6' }} />
                        <Link href={`/tasks/${task.id}`} className="font-medium text-foreground hover:text-primary">
                          {task.title}
                        </Link>
                      </div>
                      <Badge variant={isOverdue ? 'destructive' : 'secondary'} className={isOverdue ? '' : 'bg-slate-200 text-slate-700'}>
                        {task.priority}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span>{project?.name ?? 'Project'}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="h-3.5 w-3.5" />
                        {format(new Date(task.dueDate), 'MMM d, yyyy')}
                      </span>
                      <span>{assignee ? assignee.name : 'Unassigned'}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Team capacity</h2>
              <Link href="/team" className="text-sm font-medium text-primary hover:underline">View all</Link>
            </div>

            <div className="space-y-3">
              {teamOverview.map(user => (
                <div key={user.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{user.utilization}%</p>
                    <p className="text-[11px] text-muted-foreground">{user.completed}/{user.assigned} done</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recent activity</h2>
          </div>

          <div className="space-y-3">
            {activityFeed.map(activity => (
              <div key={activity.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-[10px] font-semibold text-primary">
                      {activity.user?.avatar ?? 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{activity.user?.name ?? 'Unknown user'}</p>
                    <p className="text-xs text-muted-foreground">{activity.details}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{format(new Date(activity.createdAt), 'MMM d, yyyy')}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
