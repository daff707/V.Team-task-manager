'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Field, FieldLabel, FieldGroup } from '@/components/ui/field'
import { format, isBefore } from 'date-fns'
import {
  ArrowLeft,
  MessageSquare,
  Clock,
  User,
  Tag,
  Edit,
  Trash2,
  Send,
  Smile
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

const emojis = ['👍', '❤️', '🎉', '🚀', '💡', '✅', '🙏', '💪']

export default function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const {
    tasks, projects, currentUser,
    updateTask, deleteTask,
    addComment, addReaction, removeReaction,
    getCommentsByTask, getTeamByProject,
    getUserById, isProjectAdmin, canUserEditTask
  } = useStore()
  
  const task = tasks.find(t => t.id === resolvedParams.id)
  const project = task ? projects.find(p => p.id === task.projectId) : null
  const comments = task ? getCommentsByTask(task.id) : []
  const team = project ? getTeamByProject(project.id) : []
  const canEdit = task ? canUserEditTask(task.id) : false
  const isAdmin = project ? isProjectAdmin(project.id) : false
  
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [editingTask, setEditingTask] = useState<typeof task | null>(null)
  const [activeEmojiPicker, setActiveEmojiPicker] = useState<string | null>(null)
  
  if (!task || !project) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-lg font-medium text-foreground mb-2">Task not found</h2>
        <Link href="/tasks">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Tasks
          </Button>
        </Link>
      </div>
    )
  }
  
  const assignee = task.assigneeId ? getUserById(task.assigneeId) : null
  const creator = getUserById(task.createdBy)
  const isOverdue = isBefore(new Date(task.dueDate), new Date()) && task.status !== 'completed'
  
  const handleEditTask = () => {
    if (!editingTask) return
    updateTask(task.id, {
      title: editingTask.title,
      description: editingTask.description,
      status: editingTask.status,
      priority: editingTask.priority,
      assigneeId: editingTask.assigneeId,
      dueDate: editingTask.dueDate,
      tags: editingTask.tags
    })
    setEditDialogOpen(false)
    setEditingTask(null)
  }
  
  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id)
      router.push(`/projects/${project.id}`)
    }
  }
  
  const handleAddComment = () => {
    if (!newComment.trim()) return
    addComment(task.id, newComment)
    setNewComment('')
  }
  
  const handleReaction = (commentId: string, emoji: string) => {
    const comment = comments.find(c => c.id === commentId)
    const hasReaction = comment?.reactions.some(r => r.emoji === emoji && r.userId === currentUser?.id)
    
    if (hasReaction) {
      removeReaction(commentId, emoji)
    } else {
      addReaction(commentId, emoji)
    }
    setActiveEmojiPicker(null)
  }
  
  const openEditDialog = () => {
    setEditingTask({ ...task })
    setEditDialogOpen(true)
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link href={`/projects/${project.id}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground w-fit">
          <ArrowLeft className="w-4 h-4" />
          Back to {project.name}
        </Link>
        
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={statusColors[task.status]} variant="secondary">
                {task.status.replace('-', ' ')}
              </Badge>
              <Badge className={priorityColors[task.priority]} variant="secondary">
                {task.priority}
              </Badge>
              {isOverdue && (
                <Badge variant="destructive">Overdue</Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold text-foreground">{task.title}</h1>
          </div>
          
          {(canEdit || isAdmin) && (
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={openEditDialog}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              {isAdmin && (
                <Button variant="destructive" onClick={handleDelete}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {task.description || 'No description provided.'}
              </p>
            </CardContent>
          </Card>
          
          {/* Comments */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Comments ({comments.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Comment List */}
              <div className="space-y-4">
                {comments.map(comment => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {comment.user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{comment.user.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(comment.createdAt), 'MMM d, yyyy HH:mm')}
                        </span>
                      </div>
                      <p className="text-sm text-foreground mb-2">{comment.content}</p>
                      
                      {/* Reactions */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Grouped reactions */}
                        {Object.entries(
                          comment.reactions.reduce((acc, r) => {
                            acc[r.emoji] = (acc[r.emoji] || 0) + 1
                            return acc
                          }, {} as Record<string, number>)
                        ).map(([emoji, count]) => {
                          const hasReacted = comment.reactions.some(r => r.emoji === emoji && r.userId === currentUser?.id)
                          return (
                            <button
                              key={emoji}
                              onClick={() => handleReaction(comment.id, emoji)}
                              className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs transition-colors ${
                                hasReacted 
                                  ? 'bg-primary/10 border border-primary/20' 
                                  : 'bg-muted hover:bg-muted/80 border border-transparent'
                              }`}
                            >
                              <span>{emoji}</span>
                              <span className="text-muted-foreground">{count}</span>
                            </button>
                          )
                        })}
                        
                        {/* Add reaction button */}
                        <div className="relative">
                          <button
                            onClick={() => setActiveEmojiPicker(activeEmojiPicker === comment.id ? null : comment.id)}
                            className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-muted text-muted-foreground"
                          >
                            <Smile className="w-4 h-4" />
                          </button>
                          
                          {activeEmojiPicker === comment.id && (
                            <div className="absolute bottom-full left-0 mb-1 p-1 bg-background border rounded-lg shadow-lg flex gap-1 z-10">
                              {emojis.map(emoji => (
                                <button
                                  key={emoji}
                                  onClick={() => handleReaction(comment.id, emoji)}
                                  className="w-7 h-7 rounded hover:bg-muted flex items-center justify-center text-lg"
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {comments.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No comments yet. Be the first to comment!
                  </p>
                )}
              </div>
              
              {/* Add Comment */}
              <div className="flex gap-3 pt-4 border-t">
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarFallback className="text-xs bg-primary/10 text-primary">
                    {currentUser?.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 flex gap-2">
                  <Input
                    placeholder="Write a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleAddComment()}
                  />
                  <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Assignee
                </span>
                {assignee ? (
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {assignee.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{assignee.name}</span>
                  </div>
                ) : (
                  <span className="text-sm text-muted-foreground">Unassigned</span>
                )}
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Due Date
                </span>
                <span className={`text-sm font-medium ${isOverdue ? 'text-red-600' : ''}`}>
                  {format(new Date(task.dueDate), 'MMM d, yyyy')}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span className="text-sm">{format(new Date(task.createdAt), 'MMM d, yyyy')}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Created by</span>
                <span className="text-sm">{creator?.name || 'Unknown'}</span>
              </div>
              
              {/* Quick Status Change */}
              {canEdit && (
                <div className="pt-4 border-t">
                  <label className="text-sm text-muted-foreground mb-2 block">Quick Status</label>
                  <Select 
                    value={task.status} 
                    onValueChange={(v) => updateTask(task.id, { status: v as typeof task.status })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Tags */}
          {task.tags.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map(tag => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Project Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Project</CardTitle>
            </CardHeader>
            <CardContent>
              <Link 
                href={`/projects/${project.id}`}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${project.color}20` }}
                >
                  <div 
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: project.color }}
                  />
                </div>
                <div>
                  <p className="font-medium text-foreground">{project.name}</p>
                  <p className="text-xs text-muted-foreground">{team.length} members</p>
                </div>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
            <DialogDescription>
              Update task details.
            </DialogDescription>
          </DialogHeader>
          {editingTask && (
            <FieldGroup>
              <Field>
                <FieldLabel>Title</FieldLabel>
                <Input
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel>Description</FieldLabel>
                <Textarea
                  value={editingTask.description}
                  onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                  rows={4}
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel>Status</FieldLabel>
                  <Select 
                    value={editingTask.status} 
                    onValueChange={(v) => setEditingTask({ ...editingTask, status: v as typeof task.status })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel>Priority</FieldLabel>
                  <Select 
                    value={editingTask.priority} 
                    onValueChange={(v) => setEditingTask({ ...editingTask, priority: v as typeof task.priority })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <FieldLabel>Assignee</FieldLabel>
                <Select 
                  value={editingTask.assigneeId || ''} 
                  onValueChange={(v) => setEditingTask({ ...editingTask, assigneeId: v || null })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Unassigned</SelectItem>
                    {team.map(member => (
                      <SelectItem key={member.userId} value={member.userId}>
                        {member.user.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Due Date</FieldLabel>
                <Input
                  type="date"
                  value={editingTask.dueDate.split('T')[0]}
                  onChange={(e) => setEditingTask({ ...editingTask, dueDate: new Date(e.target.value).toISOString() })}
                />
              </Field>
            </FieldGroup>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleEditTask}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
