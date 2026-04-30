'use client'

import { useMemo } from 'react'
import { useStore } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { format } from 'date-fns'
import {
  Archive,
  MoreHorizontal,
  FolderKanban,
  RotateCcw,
  Trash2,
  CheckCircle
} from 'lucide-react'

export default function ArchivePage() {
  const { projects, tasks, restoreProject, deleteProject, getTeamByProject, isProjectAdmin } = useStore()
  
  const archivedProjects = useMemo(() => {
    return projects
      .filter(p => p.status === 'archived' || p.status === 'completed')
      .map(project => {
        const projectTasks = tasks.filter(t => t.projectId === project.id)
        const completed = projectTasks.filter(t => t.status === 'completed').length
        const total = projectTasks.length
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0
        const team = getTeamByProject(project.id)
        return { ...project, progress, completed, total, team }
      })
  }, [projects, tasks, getTeamByProject])
  
  const completedProjects = archivedProjects.filter(p => p.status === 'completed')
  const archivedOnly = archivedProjects.filter(p => p.status === 'archived')
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Archive</h1>
        <p className="text-muted-foreground">View completed and archived projects</p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedProjects.length}</p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
              <Archive className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{archivedOnly.length}</p>
              <p className="text-xs text-muted-foreground">Archived</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Completed Projects */}
      {completedProjects.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Completed Projects
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedProjects.map(project => (
              <Card key={project.id} className="bg-green-50/50 border-green-100">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${project.color}20` }}
                      >
                        <FolderKanban className="w-5 h-5" style={{ color: project.color }} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{project.name}</CardTitle>
                        <CardDescription className="text-xs">
                          Completed {format(new Date(project.updatedAt), 'MMM d, yyyy')}
                        </CardDescription>
                      </div>
                    </div>
                    
                    {isProjectAdmin(project.id) && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => restoreProject(project.id)}>
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Reopen Project
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => deleteProject(project.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Permanently
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0 space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{project.completed} / {project.total} tasks</span>
                      <Badge className="bg-green-100 text-green-700">{project.progress}%</Badge>
                    </div>
                    <Progress value={project.progress} className="h-1.5" />
                  </div>
                  
                  <div className="flex items-center gap-2 pt-2 border-t">
                    <div className="flex -space-x-2">
                      {project.team.slice(0, 3).map(member => (
                        <Avatar key={member.id} className="h-6 w-6 border-2 border-background">
                          <AvatarFallback className="text-xs bg-primary/10 text-primary">
                            {member.user.avatar}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {project.team.length} member{project.team.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
      
      {/* Archived Projects */}
      {archivedOnly.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Archive className="w-5 h-5 text-slate-600" />
            Archived Projects
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {archivedOnly.map(project => (
              <Card key={project.id} className="bg-slate-50/50 border-slate-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center opacity-60"
                        style={{ backgroundColor: `${project.color}20` }}
                      >
                        <FolderKanban className="w-5 h-5" style={{ color: project.color }} />
                      </div>
                      <div>
                        <CardTitle className="text-base text-muted-foreground">{project.name}</CardTitle>
                        <CardDescription className="text-xs">
                          Archived {format(new Date(project.updatedAt), 'MMM d, yyyy')}
                        </CardDescription>
                      </div>
                    </div>
                    
                    {isProjectAdmin(project.id) && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => restoreProject(project.id)}>
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Restore Project
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => deleteProject(project.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Permanently
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0 space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{project.completed} / {project.total} tasks</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-1.5" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
      
      {/* Empty State */}
      {archivedProjects.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Archive className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium text-foreground mb-1">No archived projects</h3>
            <p className="text-sm text-muted-foreground">
              Completed and archived projects will appear here
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
