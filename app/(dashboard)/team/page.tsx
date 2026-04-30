'use client'

import { useState, useMemo } from 'react'
import { useStore } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { format } from 'date-fns'
import {
  Search,
  Users,
  Mail,
  Calendar,
  FolderKanban,
  CheckSquare,
  Shield
} from 'lucide-react'

export default function TeamPage() {
  const { users, projects, tasks, teamMembers } = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  
  const teamStats = useMemo(() => {
    return users.map(user => {
      const memberOf = teamMembers.filter(tm => tm.userId === user.id && tm.status === 'accepted')
      const projectIds = memberOf.map(tm => tm.projectId)
      const activeProjects = projects.filter(p => projectIds.includes(p.id) && p.status === 'active')
      const userTasks = tasks.filter(t => t.assigneeId === user.id)
      const completedTasks = userTasks.filter(t => t.status === 'completed')
      const inProgressTasks = userTasks.filter(t => t.status === 'in-progress')
      
      return {
        ...user,
        projectCount: activeProjects.length,
        totalTasks: userTasks.length,
        completedTasks: completedTasks.length,
        inProgressTasks: inProgressTasks.length,
        isAdmin: memberOf.some(tm => tm.role === 'admin') || user.role === 'admin'
      }
    })
  }, [users, projects, tasks, teamMembers])
  
  const filteredTeam = teamStats.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  const stats = useMemo(() => ({
    totalMembers: users.length,
    admins: users.filter(u => u.role === 'admin').length,
    activeOnProjects: new Set(teamMembers.filter(tm => tm.status === 'accepted').map(tm => tm.userId)).size
  }), [users, teamMembers])
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Team</h1>
        <p className="text-muted-foreground">View all team members and their activity</p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.totalMembers}</p>
              <p className="text-xs text-muted-foreground">Total Members</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.admins}</p>
              <p className="text-xs text-muted-foreground">Admins</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <FolderKanban className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.activeOnProjects}</p>
              <p className="text-xs text-muted-foreground">Active on Projects</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search team members..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>
      
      {/* Team Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTeam.map(member => (
          <Card key={member.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-medium">
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground truncate">{member.name}</h3>
                    {member.isAdmin && (
                      <Badge variant="default" className="text-xs">Admin</Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{member.email}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Joined {format(new Date(member.joinedAt), 'MMM yyyy')}</span>
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t">
                    <div className="text-center">
                      <p className="text-lg font-bold text-foreground">{member.projectCount}</p>
                      <p className="text-xs text-muted-foreground">Projects</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-foreground">{member.totalTasks}</p>
                      <p className="text-xs text-muted-foreground">Tasks</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-green-600">{member.completedTasks}</p>
                      <p className="text-xs text-muted-foreground">Done</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredTeam.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="py-12 text-center">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-1">No team members found</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery ? 'Try a different search term' : 'No team members available'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
