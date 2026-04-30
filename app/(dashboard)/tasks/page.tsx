'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { format, isBefore } from 'date-fns'
import {
  Search,
  MoreHorizontal,
  CheckSquare,
  Filter,
  MessageSquare,
  Edit,
  Trash2,
  ArrowRight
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

export default function TasksPage() {
  const { tasks, projects, currentUser, updateTask, deleteTask, getUserById, getCommentsByTask, isProjectAdmin } = useStore()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [projectFilter, setProjectFilter] = useState<string>('all')
  const [viewFilter, setViewFilter] = useState<'all' | 'my' | 'overdue'>('all')
  
  const activeProjects = projects.filter(p => p.status === 'active')
  
  const filteredTasks = useMemo(() => {
    const now = new Date()
    return tasks
      .filter(task => {
        const project = projects.find(p => p.id === task.projectId)
        if (!project || project.status !== 'active') return false
        
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
        const matchesStatus = statusFilter === 'all' || task.status === statusFilter
        const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter
        const matchesProject = projectFilter === 'all' || task.projectId === projectFilter
        
        let matchesView = true
        if (viewFilter === 'my') {
          matchesView = task.assigneeId === currentUser?.id
        } else if (viewFilter === 'overdue') {
          matchesView = isBefore(new Date(task.dueDate), now) && task.status !== 'completed'
        }
        
        return matchesSearch && matchesStatus && matchesPriority && matchesProject && matchesView
      })
      .sort((a, b) => {
        // Sort by due date, then by priority
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 }
        const dateA = new Date(a.dueDate).getTime()
        const dateB = new Date(b.dueDate).getTime()
        if (dateA !== dateB) return dateA - dateB
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      })
  }, [tasks, projects, searchQuery, statusFilter, priorityFilter, projectFilter, viewFilter, currentUser])
  
  const stats = useMemo(() => {
    const now = new Date()
    const activeTasks = tasks.filter(t => {
      const project = projects.find(p => p.id === t.projectId)
      return project?.status === 'active'
    })
    return {
      all: activeTasks.length,
      my: activeTasks.filter(t => t.assigneeId === currentUser?.id).length,
      overdue: activeTasks.filter(t => isBefore(new Date(t.dueDate), now) && t.status !== 'completed').length
    }
  }, [tasks, projects, currentUser])
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
        <p className="text-muted-foreground">View and manage all your tasks across projects</p>
      </div>
      
      {/* View Tabs */}
      <Tabs value={viewFilter} onValueChange={(v) => setViewFilter(v as typeof viewFilter)}>
        <TabsList>
          <TabsTrigger value="all">All Tasks ({stats.all})</TabsTrigger>
          <TabsTrigger value="my">My Tasks ({stats.my})</TabsTrigger>
          <TabsTrigger value="overdue" className="text-red-600">
            Overdue ({stats.overdue})
          </TabsTrigger>
        </TabsList>
      </Tabs>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks by title, description, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={projectFilter} onValueChange={setProjectFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {activeProjects.map(project => (
              <SelectItem key={project.id} value={project.id}>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  {project.name}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="todo">To Do</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="review">Review</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priority</SelectItem>
            <SelectItem value="urgent">Urgent</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.map(task => {
          const project = projects.find(p => p.id === task.projectId)
          const assignee = task.assigneeId ? getUserById(task.assigneeId) : null
          const isOverdue = isBefore(new Date(task.dueDate), new Date()) && task.status !== 'completed'
          const comments = getCommentsByTask(task.id)
          const canDelete = isProjectAdmin(task.projectId)
          
          return (
            <Card key={task.id} className={isOverdue ? 'border-red-200 bg-red-50/50' : ''}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {project && (
                        <div 
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: project.color }}
                        />
                      )}
                      <Link href={`/tasks/${task.id}`} className="font-medium text-foreground hover:text-primary truncate">
                        {task.title}
                      </Link>
                      {comments.length > 0 && (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                          <MessageSquare className="w-3 h-3" />
                          {comments.length}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                      {task.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={statusColors[task.status]} variant="secondary">
                        {task.status.replace('-', ' ')}
                      </Badge>
                      <Badge className={priorityColors[task.priority]} variant="secondary">
                        {task.priority}
                      </Badge>
                      {project && (
                        <Link href={`/projects/${project.id}`}>
                          <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                            {project.name}
                          </Badge>
                        </Link>
                      )}
                      {task.tags.slice(0, 2).map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs bg-muted/50">
                          {tag}
                        </Badge>
                      ))}
                      {task.tags.length > 2 && (
                        <span className="text-xs text-muted-foreground">+{task.tags.length - 2}</span>
                      )}
                      <span className={`text-xs ${isOverdue ? 'text-red-600 font-medium' : 'text-muted-foreground'}`}>
                        {isOverdue ? 'Overdue: ' : 'Due: '}
                        {format(new Date(task.dueDate), 'MMM d, yyyy')}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {assignee ? (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary">
                          {assignee.avatar}
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className="h-8 w-8 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">?</span>
                      </div>
                    )}
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/tasks/${task.id}`}>
                            <Edit className="w-4 h-4 mr-2" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => updateTask(task.id, { status: 'todo' })}>
                          Mark as To Do
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateTask(task.id, { status: 'in-progress' })}>
                          Mark as In Progress
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateTask(task.id, { status: 'review' })}>
                          Mark as Review
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => updateTask(task.id, { status: 'completed' })}>
                          Mark as Completed
                        </DropdownMenuItem>
                        {canDelete && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => deleteTask(task.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    <Link href={`/tasks/${task.id}`}>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
        
        {filteredTasks.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-1">No tasks found</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery || statusFilter !== 'all' || priorityFilter !== 'all' || projectFilter !== 'all'
                  ? 'Try adjusting your filters'
                  : viewFilter === 'my' 
                    ? 'No tasks assigned to you'
                    : viewFilter === 'overdue'
                      ? 'Great job! No overdue tasks'
                      : 'No tasks available'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
