import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { format } from 'date-fns'
import type { Task, Project, User, Activity } from './store'

export function exportTasksToCSV(
  tasks: Task[],
  project: Project,
  getUserById: (id: string) => User | undefined
): void {
  const headers = ['Title', 'Description', 'Status', 'Priority', 'Assignee', 'Due Date', 'Created At', 'Tags']
  
  const rows = tasks.map(task => [
    task.title,
    task.description.replace(/,/g, ';'),
    task.status,
    task.priority,
    task.assigneeId ? getUserById(task.assigneeId)?.name || 'Unknown' : 'Unassigned',
    format(new Date(task.dueDate), 'MMM dd, yyyy'),
    format(new Date(task.createdAt), 'MMM dd, yyyy'),
    task.tags.join('; ')
  ])
  
  const csvContent = [
    `Project: ${project.name}`,
    `Exported: ${format(new Date(), 'MMM dd, yyyy HH:mm')}`,
    '',
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n')
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${project.name.replace(/\s+/g, '_')}_tasks_${format(new Date(), 'yyyy-MM-dd')}.csv`
  link.click()
  URL.revokeObjectURL(link.href)
}

export function exportTasksToPDF(
  tasks: Task[],
  project: Project,
  activities: (Activity & { user: User })[],
  getUserById: (id: string) => User | undefined
): void {
  const doc = new jsPDF()
  
  // Title
  doc.setFontSize(20)
  doc.setTextColor(31, 41, 55)
  doc.text(project.name, 14, 20)
  
  // Subtitle
  doc.setFontSize(10)
  doc.setTextColor(107, 114, 128)
  doc.text(`Project Report - Generated on ${format(new Date(), 'MMM dd, yyyy HH:mm')}`, 14, 28)
  
  // Project Description
  doc.setFontSize(11)
  doc.setTextColor(55, 65, 81)
  const descLines = doc.splitTextToSize(project.description, 180)
  doc.text(descLines, 14, 38)
  
  // Task Statistics
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    todo: tasks.filter(t => t.status === 'todo').length,
    review: tasks.filter(t => t.status === 'review').length,
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length
  }
  
  let yPos = 38 + descLines.length * 5 + 10
  
  doc.setFontSize(14)
  doc.setTextColor(31, 41, 55)
  doc.text('Task Summary', 14, yPos)
  yPos += 8
  
  doc.setFontSize(10)
  doc.setTextColor(55, 65, 81)
  doc.text(`Total Tasks: ${taskStats.total}`, 14, yPos)
  doc.text(`Completed: ${taskStats.completed}`, 60, yPos)
  doc.text(`In Progress: ${taskStats.inProgress}`, 106, yPos)
  yPos += 6
  doc.text(`To Do: ${taskStats.todo}`, 14, yPos)
  doc.text(`In Review: ${taskStats.review}`, 60, yPos)
  doc.text(`Overdue: ${taskStats.overdue}`, 106, yPos)
  yPos += 12
  
  // Tasks Table
  doc.setFontSize(14)
  doc.setTextColor(31, 41, 55)
  doc.text('Tasks', 14, yPos)
  yPos += 4
  
  const tableData = tasks.map(task => [
    task.title.substring(0, 30) + (task.title.length > 30 ? '...' : ''),
    task.status.charAt(0).toUpperCase() + task.status.slice(1).replace('-', ' '),
    task.priority.charAt(0).toUpperCase() + task.priority.slice(1),
    task.assigneeId ? getUserById(task.assigneeId)?.name || 'Unknown' : 'Unassigned',
    format(new Date(task.dueDate), 'MMM dd, yyyy')
  ])
  
  autoTable(doc, {
    startY: yPos,
    head: [['Task', 'Status', 'Priority', 'Assignee', 'Due Date']],
    body: tableData,
    theme: 'striped',
    headStyles: { fillColor: [31, 41, 55], textColor: 255 },
    styles: { fontSize: 9 },
    columnStyles: {
      0: { cellWidth: 55 },
      1: { cellWidth: 28 },
      2: { cellWidth: 22 },
      3: { cellWidth: 35 },
      4: { cellWidth: 28 }
    }
  })
  
  // Recent Activity (new page)
  doc.addPage()
  doc.setFontSize(14)
  doc.setTextColor(31, 41, 55)
  doc.text('Recent Activity', 14, 20)
  
  const activityData = activities.slice(0, 15).map(activity => [
    activity.user.name,
    activity.action.replace(/_/g, ' ').charAt(0).toUpperCase() + activity.action.replace(/_/g, ' ').slice(1),
    activity.details.substring(0, 50) + (activity.details.length > 50 ? '...' : ''),
    format(new Date(activity.createdAt), 'MMM dd, yyyy HH:mm')
  ])
  
  autoTable(doc, {
    startY: 26,
    head: [['User', 'Action', 'Details', 'Date']],
    body: activityData,
    theme: 'striped',
    headStyles: { fillColor: [31, 41, 55], textColor: 255 },
    styles: { fontSize: 9 },
    columnStyles: {
      0: { cellWidth: 35 },
      1: { cellWidth: 30 },
      2: { cellWidth: 75 },
      3: { cellWidth: 35 }
    }
  })
  
  // Save
  doc.save(`${project.name.replace(/\s+/g, '_')}_report_${format(new Date(), 'yyyy-MM-dd')}.pdf`)
}
