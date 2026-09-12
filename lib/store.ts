import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Types
export interface User {
  id: string
  name: string
  email: string
  password: string
  role: 'admin' | 'member'
  avatar: string
  joinedAt: string
  department: 'Engineering' | 'Product' | 'Design' | 'Operations' | 'Finance' | 'Security' | 'People'
  title: string
  location: string
  managerId: string | null
  status: 'active' | 'away' | 'pending'
  performance: number
  utilization: number
  skills: string[]
}

export interface TeamMember {
  id: string
  userId: string
  projectId: string
  role: 'admin' | 'member'
  invitedAt: string
  status: 'pending' | 'accepted'
}

export interface Comment {
  id: string
  taskId: string
  userId: string
  content: string
  createdAt: string
  reactions: { emoji: string; userId: string }[]
}

export interface Task {
  id: string
  projectId: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'review' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assigneeId: string | null
  createdBy: string
  dueDate: string
  createdAt: string
  updatedAt: string
  tags: string[]
}

export interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'archived' | 'completed'
  createdBy: string
  createdAt: string
  updatedAt: string
  color: string
}

export interface Activity {
  id: string
  projectId: string
  taskId?: string
  userId: string
  action: string
  details: string
  createdAt: string
}

// Demo Data
const demoUsers: User[] = [
  {
    id: 'user-1',
    name: 'John Anderson',
    email: 'john@company.com',
    password: 'password123',
    role: 'admin',
    avatar: 'JA',
    joinedAt: '2024-01-15T10:00:00Z',
    department: 'Engineering',
    title: 'VP of Product Engineering',
    location: 'New York, US',
    managerId: null,
    status: 'active',
    performance: 96,
    utilization: 82,
    skills: ['strategy', 'platform', 'delivery']
  },
  {
    id: 'user-2',
    name: 'Sarah Mitchell',
    email: 'sarah@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'SM',
    joinedAt: '2024-01-20T10:00:00Z',
    department: 'Design',
    title: 'Senior Product Designer',
    location: 'Chicago, US',
    managerId: 'user-1',
    status: 'active',
    performance: 94,
    utilization: 76,
    skills: ['ux research', 'design systems', 'prototyping']
  },
  {
    id: 'user-3',
    name: 'Michael Chen',
    email: 'michael@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'MC',
    joinedAt: '2024-02-01T10:00:00Z',
    department: 'Engineering',
    title: 'Full-Stack Engineer',
    location: 'Singapore',
    managerId: 'user-1',
    status: 'active',
    performance: 91,
    utilization: 88,
    skills: ['next.js', 'backend', 'apis']
  },
  {
    id: 'user-4',
    name: 'Emily Davis',
    email: 'emily@company.com',
    password: 'password123',
    role: 'admin',
    avatar: 'ED',
    joinedAt: '2024-02-10T10:00:00Z',
    department: 'Operations',
    title: 'Director of Operations',
    location: 'London, UK',
    managerId: null,
    status: 'active',
    performance: 97,
    utilization: 79,
    skills: ['program management', 'risk', 'governance']
  },
  {
    id: 'user-5',
    name: 'David Wilson',
    email: 'david@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'DW',
    joinedAt: '2024-02-15T10:00:00Z',
    department: 'Security',
    title: 'Security Engineer',
    location: 'Austin, US',
    managerId: 'user-4',
    status: 'away',
    performance: 89,
    utilization: 68,
    skills: ['security audits', 'iam', 'incident response']
  },
  {
    id: 'user-6',
    name: 'Lisa Thompson',
    email: 'lisa@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'LT',
    joinedAt: '2024-03-01T10:00:00Z',
    department: 'Product',
    title: 'Product Manager',
    location: 'Toronto, CA',
    managerId: 'user-1',
    status: 'active',
    performance: 93,
    utilization: 85,
    skills: ['roadmaps', 'stakeholder management', 'analytics']
  },
  {
    id: 'user-7',
    name: 'Priya Nair',
    email: 'priya@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'PN',
    joinedAt: '2024-04-01T10:00:00Z',
    department: 'Engineering',
    title: 'Frontend Engineer',
    location: 'Bengaluru, IN',
    managerId: 'user-1',
    status: 'active',
    performance: 90,
    utilization: 92,
    skills: ['react', 'accessibility', 'performance']
  },
  {
    id: 'user-8',
    name: 'Daniel Kim',
    email: 'daniel@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'DK',
    joinedAt: '2024-05-10T10:00:00Z',
    department: 'Finance',
    title: 'Finance Analyst',
    location: 'Seoul, KR',
    managerId: 'user-4',
    status: 'active',
    performance: 88,
    utilization: 72,
    skills: ['forecasting', 'planning', 'reporting']
  },
  {
    id: 'user-9',
    name: 'Amanda Clark',
    email: 'amanda@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'AC',
    joinedAt: '2024-06-15T10:00:00Z',
    department: 'Engineering',
    title: 'Platform Engineer',
    location: 'Berlin, DE',
    managerId: 'user-1',
    status: 'active',
    performance: 95,
    utilization: 90,
    skills: ['cloud', 'infrastructure', 'devops']
  },
  {
    id: 'user-10',
    name: 'Carlos Ruiz',
    email: 'carlos@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'CR',
    joinedAt: '2024-07-01T10:00:00Z',
    department: 'People',
    title: 'People Partner',
    location: 'Madrid, ES',
    managerId: 'user-4',
    status: 'pending',
    performance: 86,
    utilization: 58,
    skills: ['hiring', 'enablement', 'engagement']
  },
  {
    id: 'user-11',
    name: 'Sofia Patel',
    email: 'sofia@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'SP',
    joinedAt: '2024-08-12T10:00:00Z',
    department: 'Operations',
    title: 'Program Manager',
    location: 'Dubai, AE',
    managerId: 'user-4',
    status: 'active',
    performance: 92,
    utilization: 84,
    skills: ['cross-functional delivery', 'risk', 'communications']
  },
  {
    id: 'user-12',
    name: 'Ethan Brooks',
    email: 'ethan@company.com',
    password: 'password123',
    role: 'member',
    avatar: 'EB',
    joinedAt: '2024-09-20T10:00:00Z',
    department: 'Engineering',
    title: 'QA Automation Engineer',
    location: 'Sydney, AU',
    managerId: 'user-1',
    status: 'active',
    performance: 90,
    utilization: 80,
    skills: ['automation', 'test strategy', 'quality gates']
  }
]

const demoProjects: Project[] = [
  {
    id: 'project-1',
    name: 'E-Commerce Platform',
    description: 'Building a full-featured online shopping platform with payment integration, inventory management, and customer self-service controls.',
    status: 'active',
    createdBy: 'user-1',
    createdAt: '2025-01-20T10:00:00Z',
    updatedAt: '2026-09-09T10:00:00Z',
    color: '#3B82F6'
  },
  {
    id: 'project-2',
    name: 'Mobile Banking App',
    description: 'Developing a secure mobile banking application with real-time transactions, account management, and biometric authentication.',
    status: 'active',
    createdBy: 'user-4',
    createdAt: '2025-02-15T10:00:00Z',
    updatedAt: '2026-09-08T10:00:00Z',
    color: '#10B981'
  },
  {
    id: 'project-3',
    name: 'Healthcare Portal',
    description: 'Patient management system with appointment scheduling, medical records, telemedicine integration, and HIPAA-safe workflows.',
    status: 'active',
    createdBy: 'user-1',
    createdAt: '2025-03-01T10:00:00Z',
    updatedAt: '2026-09-06T10:00:00Z',
    color: '#F59E0B'
  },
  {
    id: 'project-4',
    name: 'CRM Intelligence Suite',
    description: 'Customer relationship management platform with sales pipeline, contact insights, forecasting, and executive dashboards.',
    status: 'completed',
    createdBy: 'user-4',
    createdAt: '2024-10-01T10:00:00Z',
    updatedAt: '2025-12-15T10:00:00Z',
    color: '#8B5CF6'
  },
  {
    id: 'project-5',
    name: 'Customer Experience Portal',
    description: 'Modernizing the enterprise customer portal with better onboarding, knowledge base, support workflows, and self-serve analytics.',
    status: 'active',
    createdBy: 'user-6',
    createdAt: '2025-05-02T10:00:00Z',
    updatedAt: '2026-08-30T10:00:00Z',
    color: '#EF4444'
  },
  {
    id: 'project-6',
    name: 'AI Operations Console',
    description: 'Internal operations dashboard for workload forecasting, automated alerts, and decision support for delivery teams.',
    status: 'active',
    createdBy: 'user-4',
    createdAt: '2025-06-15T10:00:00Z',
    updatedAt: '2026-09-05T10:00:00Z',
    color: '#14B8A6'
  }
]

const demoTasks: Task[] = [
  // E-Commerce Platform Tasks
  {
    id: 'task-1',
    projectId: 'project-1',
    title: 'Implement User Authentication',
    description: 'Set up JWT-based authentication with login, signup, and password reset functionality. Include email verification.',
    status: 'completed',
    priority: 'high',
    assigneeId: 'user-2',
    createdBy: 'user-1',
    dueDate: '2024-04-10T10:00:00Z',
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-04-08T10:00:00Z',
    tags: ['authentication', 'backend', 'security']
  },
  {
    id: 'task-2',
    projectId: 'project-1',
    title: 'Design Product Catalog UI',
    description: 'Create responsive product listing pages with filtering, sorting, and search functionality.',
    status: 'in-progress',
    priority: 'high',
    assigneeId: 'user-3',
    createdBy: 'user-1',
    dueDate: '2024-04-28T10:00:00Z',
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-04-20T10:00:00Z',
    tags: ['frontend', 'ui/ux', 'design']
  },
  {
    id: 'task-3',
    projectId: 'project-1',
    title: 'Integrate Payment Gateway',
    description: 'Implement Stripe payment integration with support for credit cards, PayPal, and Apple Pay.',
    status: 'todo',
    priority: 'urgent',
    assigneeId: 'user-5',
    createdBy: 'user-1',
    dueDate: '2024-05-05T10:00:00Z',
    createdAt: '2024-03-15T10:00:00Z',
    updatedAt: '2024-04-15T10:00:00Z',
    tags: ['payments', 'integration', 'backend']
  },
  {
    id: 'task-4',
    projectId: 'project-1',
    title: 'Build Shopping Cart',
    description: 'Develop shopping cart functionality with add/remove items, quantity updates, and persistent storage.',
    status: 'review',
    priority: 'high',
    assigneeId: 'user-2',
    createdBy: 'user-1',
    dueDate: '2024-04-25T10:00:00Z',
    createdAt: '2024-02-20T10:00:00Z',
    updatedAt: '2024-04-22T10:00:00Z',
    tags: ['frontend', 'feature', 'e-commerce']
  },
  {
    id: 'task-5',
    projectId: 'project-1',
    title: 'Create Order Management System',
    description: 'Build admin dashboard for managing orders, tracking shipments, and handling refunds.',
    status: 'todo',
    priority: 'medium',
    assigneeId: null,
    createdBy: 'user-1',
    dueDate: '2024-05-15T10:00:00Z',
    createdAt: '2024-04-01T10:00:00Z',
    updatedAt: '2024-04-01T10:00:00Z',
    tags: ['admin', 'backend', 'orders']
  },
  // Mobile Banking App Tasks
  {
    id: 'task-6',
    projectId: 'project-2',
    title: 'Design Biometric Authentication',
    description: 'Implement fingerprint and Face ID authentication for secure app access.',
    status: 'completed',
    priority: 'urgent',
    assigneeId: 'user-3',
    createdBy: 'user-4',
    dueDate: '2024-03-20T10:00:00Z',
    createdAt: '2024-02-20T10:00:00Z',
    updatedAt: '2024-03-18T10:00:00Z',
    tags: ['security', 'mobile', 'authentication']
  },
  {
    id: 'task-7',
    projectId: 'project-2',
    title: 'Build Transaction History',
    description: 'Create searchable transaction history with filters for date range, amount, and transaction type.',
    status: 'in-progress',
    priority: 'high',
    assigneeId: 'user-6',
    createdBy: 'user-4',
    dueDate: '2024-04-30T10:00:00Z',
    createdAt: '2024-03-10T10:00:00Z',
    updatedAt: '2024-04-18T10:00:00Z',
    tags: ['feature', 'mobile', 'transactions']
  },
  {
    id: 'task-8',
    projectId: 'project-2',
    title: 'Implement Push Notifications',
    description: 'Set up real-time push notifications for transactions, security alerts, and account updates.',
    status: 'todo',
    priority: 'medium',
    assigneeId: 'user-5',
    createdBy: 'user-4',
    dueDate: '2024-05-10T10:00:00Z',
    createdAt: '2024-04-05T10:00:00Z',
    updatedAt: '2024-04-05T10:00:00Z',
    tags: ['notifications', 'mobile', 'backend']
  },
  {
    id: 'task-9',
    projectId: 'project-2',
    title: 'Account Balance Dashboard',
    description: 'Design and implement real-time account balance display with spending analytics.',
    status: 'review',
    priority: 'high',
    assigneeId: 'user-3',
    createdBy: 'user-4',
    dueDate: '2024-04-22T10:00:00Z',
    createdAt: '2024-03-25T10:00:00Z',
    updatedAt: '2024-04-20T10:00:00Z',
    tags: ['dashboard', 'ui/ux', 'analytics']
  },
  // Healthcare Portal Tasks
  {
    id: 'task-10',
    projectId: 'project-3',
    title: 'Patient Registration System',
    description: 'Build patient registration with medical history form, insurance information, and document upload.',
    status: 'in-progress',
    priority: 'high',
    assigneeId: 'user-2',
    createdBy: 'user-1',
    dueDate: '2024-05-01T10:00:00Z',
    createdAt: '2024-03-15T10:00:00Z',
    updatedAt: '2024-04-18T10:00:00Z',
    tags: ['registration', 'forms', 'healthcare']
  },
  {
    id: 'task-11',
    projectId: 'project-3',
    title: 'Appointment Scheduling',
    description: 'Create calendar-based appointment booking with doctor availability and reminders.',
    status: 'todo',
    priority: 'urgent',
    assigneeId: 'user-6',
    createdBy: 'user-1',
    dueDate: '2024-05-08T10:00:00Z',
    createdAt: '2024-04-01T10:00:00Z',
    updatedAt: '2024-04-01T10:00:00Z',
    tags: ['scheduling', 'calendar', 'feature']
  },
  {
    id: 'task-12',
    projectId: 'project-3',
    title: 'Video Consultation Module',
    description: 'Integrate video conferencing for telemedicine consultations with recording capability.',
    status: 'todo',
    priority: 'medium',
    assigneeId: null,
    createdBy: 'user-1',
    dueDate: '2024-05-20T10:00:00Z',
    createdAt: '2024-04-10T10:00:00Z',
    updatedAt: '2024-04-10T10:00:00Z',
    tags: ['telemedicine', 'video', 'integration']
  },
  {
    id: 'task-13',
    projectId: 'project-3',
    title: 'Medical Records Management',
    description: 'Secure storage and retrieval of patient medical records with HIPAA compliance.',
    status: 'in-progress',
    priority: 'high',
    assigneeId: 'user-5',
    createdBy: 'user-1',
    dueDate: '2024-04-28T10:00:00Z',
    createdAt: '2024-03-20T10:00:00Z',
    updatedAt: '2024-04-15T10:00:00Z',
    tags: ['records', 'security', 'compliance']
  },
  // Overdue tasks for demo
  {
    id: 'task-14',
    projectId: 'project-1',
    title: 'Write API Documentation',
    description: 'Create comprehensive API documentation using Swagger/OpenAPI specification.',
    status: 'in-progress',
    priority: 'medium',
    assigneeId: 'user-3',
    createdBy: 'user-1',
    dueDate: '2024-04-15T10:00:00Z',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-04-10T10:00:00Z',
    tags: ['documentation', 'api', 'backend']
  },
  {
    id: 'task-15',
    projectId: 'project-2',
    title: 'Security Audit Report',
    description: 'Conduct comprehensive security audit and prepare detailed vulnerability report.',
    status: 'todo',
    priority: 'urgent',
    assigneeId: 'user-2',
    createdBy: 'user-4',
    dueDate: '2024-04-20T10:00:00Z',
    createdAt: '2024-04-01T10:00:00Z',
    updatedAt: '2024-04-01T10:00:00Z',
    tags: ['security', 'audit', 'report']
  }
]

const demoTeamMembers: TeamMember[] = [
  // E-Commerce Platform team
  { id: 'tm-1', userId: 'user-1', projectId: 'project-1', role: 'admin', invitedAt: '2024-01-20T10:00:00Z', status: 'accepted' },
  { id: 'tm-2', userId: 'user-2', projectId: 'project-1', role: 'member', invitedAt: '2024-01-22T10:00:00Z', status: 'accepted' },
  { id: 'tm-3', userId: 'user-3', projectId: 'project-1', role: 'member', invitedAt: '2024-01-25T10:00:00Z', status: 'accepted' },
  { id: 'tm-4', userId: 'user-5', projectId: 'project-1', role: 'member', invitedAt: '2024-02-15T10:00:00Z', status: 'accepted' },
  // Mobile Banking App team
  { id: 'tm-5', userId: 'user-4', projectId: 'project-2', role: 'admin', invitedAt: '2024-02-15T10:00:00Z', status: 'accepted' },
  { id: 'tm-6', userId: 'user-3', projectId: 'project-2', role: 'member', invitedAt: '2024-02-18T10:00:00Z', status: 'accepted' },
  { id: 'tm-7', userId: 'user-5', projectId: 'project-2', role: 'member', invitedAt: '2024-02-20T10:00:00Z', status: 'accepted' },
  { id: 'tm-8', userId: 'user-6', projectId: 'project-2', role: 'member', invitedAt: '2024-03-01T10:00:00Z', status: 'accepted' },
  { id: 'tm-9', userId: 'user-2', projectId: 'project-2', role: 'member', invitedAt: '2024-04-01T10:00:00Z', status: 'pending' },
  // Healthcare Portal team
  { id: 'tm-10', userId: 'user-1', projectId: 'project-3', role: 'admin', invitedAt: '2024-03-01T10:00:00Z', status: 'accepted' },
  { id: 'tm-11', userId: 'user-2', projectId: 'project-3', role: 'member', invitedAt: '2024-03-05T10:00:00Z', status: 'accepted' },
  { id: 'tm-12', userId: 'user-5', projectId: 'project-3', role: 'member', invitedAt: '2024-03-10T10:00:00Z', status: 'accepted' },
  { id: 'tm-13', userId: 'user-6', projectId: 'project-3', role: 'member', invitedAt: '2024-03-15T10:00:00Z', status: 'accepted' },
  // CRM System team
  { id: 'tm-14', userId: 'user-4', projectId: 'project-4', role: 'admin', invitedAt: '2023-10-01T10:00:00Z', status: 'accepted' },
  { id: 'tm-15', userId: 'user-1', projectId: 'project-4', role: 'member', invitedAt: '2023-10-05T10:00:00Z', status: 'accepted' },
]

const demoComments: Comment[] = [
  {
    id: 'comment-1',
    taskId: 'task-1',
    userId: 'user-2',
    content: 'I have completed the JWT implementation. Ready for code review!',
    createdAt: '2024-04-08T09:00:00Z',
    reactions: [
      { emoji: '👍', userId: 'user-1' },
      { emoji: '🎉', userId: 'user-3' }
    ]
  },
  {
    id: 'comment-2',
    taskId: 'task-1',
    userId: 'user-1',
    content: 'Great work! The implementation looks solid. Approved and merged.',
    createdAt: '2024-04-08T10:30:00Z',
    reactions: [
      { emoji: '❤️', userId: 'user-2' }
    ]
  },
  {
    id: 'comment-3',
    taskId: 'task-2',
    userId: 'user-3',
    content: 'Working on the responsive grid layout. Should I use CSS Grid or Flexbox for the product cards?',
    createdAt: '2024-04-18T14:00:00Z',
    reactions: []
  },
  {
    id: 'comment-4',
    taskId: 'task-2',
    userId: 'user-1',
    content: 'CSS Grid would be better for the catalog layout. It gives us more control over the responsive breakpoints.',
    createdAt: '2024-04-18T14:30:00Z',
    reactions: [
      { emoji: '👍', userId: 'user-3' },
      { emoji: '💡', userId: 'user-5' }
    ]
  },
  {
    id: 'comment-5',
    taskId: 'task-4',
    userId: 'user-2',
    content: 'Shopping cart is ready for review. I have added local storage persistence and quantity validation.',
    createdAt: '2024-04-22T11:00:00Z',
    reactions: [
      { emoji: '🚀', userId: 'user-1' }
    ]
  },
  {
    id: 'comment-6',
    taskId: 'task-7',
    userId: 'user-6',
    content: 'Need clarification on the date range filter. Should it include transactions from the end date?',
    createdAt: '2024-04-19T10:00:00Z',
    reactions: []
  },
  {
    id: 'comment-7',
    taskId: 'task-7',
    userId: 'user-4',
    content: 'Yes, include the full end date (until 23:59:59). Also add a "Last 30 days" quick filter.',
    createdAt: '2024-04-19T10:45:00Z',
    reactions: [
      { emoji: '✅', userId: 'user-6' }
    ]
  },
  {
    id: 'comment-8',
    taskId: 'task-10',
    userId: 'user-2',
    content: 'Patient registration form is 70% complete. Working on the insurance validation logic.',
    createdAt: '2024-04-18T16:00:00Z',
    reactions: [
      { emoji: '💪', userId: 'user-1' }
    ]
  },
  {
    id: 'comment-9',
    taskId: 'task-14',
    userId: 'user-3',
    content: 'This task is taking longer than expected due to the number of endpoints. Can we extend the deadline?',
    createdAt: '2024-04-14T09:00:00Z',
    reactions: []
  },
  {
    id: 'comment-10',
    taskId: 'task-14',
    userId: 'user-1',
    content: 'Approved the extension. Let us know if you need any help from the team.',
    createdAt: '2024-04-14T10:00:00Z',
    reactions: [
      { emoji: '🙏', userId: 'user-3' }
    ]
  }
]

const demoActivities: Activity[] = [
  {
    id: 'act-1',
    projectId: 'project-1',
    taskId: 'task-1',
    userId: 'user-2',
    action: 'status_changed',
    details: 'Changed status from "In Progress" to "Completed"',
    createdAt: '2024-04-08T10:00:00Z'
  },
  {
    id: 'act-2',
    projectId: 'project-1',
    taskId: 'task-2',
    userId: 'user-1',
    action: 'assigned',
    details: 'Assigned task to Michael Chen',
    createdAt: '2024-04-15T09:00:00Z'
  },
  {
    id: 'act-3',
    projectId: 'project-1',
    taskId: 'task-4',
    userId: 'user-2',
    action: 'status_changed',
    details: 'Changed status from "In Progress" to "Review"',
    createdAt: '2024-04-22T11:00:00Z'
  },
  {
    id: 'act-4',
    projectId: 'project-1',
    userId: 'user-1',
    action: 'member_added',
    details: 'Added David Wilson to the project',
    createdAt: '2024-02-15T10:00:00Z'
  },
  {
    id: 'act-5',
    projectId: 'project-2',
    taskId: 'task-6',
    userId: 'user-3',
    action: 'status_changed',
    details: 'Changed status from "In Progress" to "Completed"',
    createdAt: '2024-03-18T14:00:00Z'
  },
  {
    id: 'act-6',
    projectId: 'project-2',
    taskId: 'task-9',
    userId: 'user-3',
    action: 'status_changed',
    details: 'Changed status from "In Progress" to "Review"',
    createdAt: '2024-04-20T15:00:00Z'
  },
  {
    id: 'act-7',
    projectId: 'project-2',
    userId: 'user-4',
    action: 'comment_added',
    details: 'Commented on "Build Transaction History"',
    createdAt: '2024-04-19T10:45:00Z'
  },
  {
    id: 'act-8',
    projectId: 'project-3',
    taskId: 'task-10',
    userId: 'user-2',
    action: 'comment_added',
    details: 'Added progress update on Patient Registration System',
    createdAt: '2024-04-18T16:00:00Z'
  },
  {
    id: 'act-9',
    projectId: 'project-3',
    userId: 'user-1',
    action: 'task_created',
    details: 'Created task "Video Consultation Module"',
    createdAt: '2024-04-10T10:00:00Z'
  },
  {
    id: 'act-10',
    projectId: 'project-1',
    userId: 'user-1',
    action: 'task_created',
    details: 'Created task "Create Order Management System"',
    createdAt: '2024-04-01T10:00:00Z'
  }
]

// Store Interface
interface AppState {
  // Auth
  currentUser: User | null
  isAuthenticated: boolean
  
  // Data
  users: User[]
  projects: Project[]
  tasks: Task[]
  teamMembers: TeamMember[]
  comments: Comment[]
  activities: Activity[]
  
  // Actions - Auth
  login: (email: string, password: string) => boolean
  signup: (name: string, email: string, password: string) => boolean
  logout: () => void
  
  // Actions - Projects
  createProject: (name: string, description: string, color: string) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  archiveProject: (id: string) => void
  restoreProject: (id: string) => void
  deleteProject: (id: string) => void
  
  // Actions - Tasks
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  
  // Actions - Team
  inviteMember: (projectId: string, email: string, role: 'admin' | 'member') => boolean
  removeMember: (projectId: string, userId: string) => void
  updateMemberRole: (projectId: string, userId: string, role: 'admin' | 'member') => void
  
  // Actions - Comments
  addComment: (taskId: string, content: string) => void
  addReaction: (commentId: string, emoji: string) => void
  removeReaction: (commentId: string, emoji: string) => void
  
  // Actions - Activity
  addActivity: (projectId: string, action: string, details: string, taskId?: string) => void
  
  // Helpers
  getProjectById: (id: string) => Project | undefined
  getTasksByProject: (projectId: string) => Task[]
  getTeamByProject: (projectId: string) => (TeamMember & { user: User })[]
  getCommentsByTask: (taskId: string) => (Comment & { user: User })[]
  getActivitiesByProject: (projectId: string) => (Activity & { user: User })[]
  getUserById: (id: string) => User | undefined
  canUserEditTask: (taskId: string) => boolean
  isProjectAdmin: (projectId: string) => boolean
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      currentUser: null,
      isAuthenticated: false,
      users: demoUsers,
      projects: demoProjects,
      tasks: demoTasks,
      teamMembers: demoTeamMembers,
      comments: demoComments,
      activities: demoActivities,
      
      // Auth Actions
      login: (email, password) => {
        const user = get().users.find(u => u.email === email && u.password === password)
        if (user) {
          set({ currentUser: user, isAuthenticated: true })
          return true
        }
        return false
      },
      
      signup: (name, email, password) => {
        const exists = get().users.find(u => u.email === email)
        if (exists) return false
        
        const newUser: User = {
          id: `user-${Date.now()}`,
          name,
          email,
          password,
          role: 'member',
          avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(),
          joinedAt: new Date().toISOString()
        }
        
        set(state => ({ 
          users: [...state.users, newUser],
          currentUser: newUser,
          isAuthenticated: true
        }))
        return true
      },
      
      logout: () => set({ currentUser: null, isAuthenticated: false }),
      
      // Project Actions
      createProject: (name, description, color) => {
        const user = get().currentUser
        if (!user) return
        
        const newProject: Project = {
          id: `project-${Date.now()}`,
          name,
          description,
          status: 'active',
          createdBy: user.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          color
        }
        
        const newTeamMember: TeamMember = {
          id: `tm-${Date.now()}`,
          userId: user.id,
          projectId: newProject.id,
          role: 'admin',
          invitedAt: new Date().toISOString(),
          status: 'accepted'
        }
        
        set(state => ({
          projects: [...state.projects, newProject],
          teamMembers: [...state.teamMembers, newTeamMember]
        }))
        
        get().addActivity(newProject.id, 'project_created', `Created project "${name}"`)
      },
      
      updateProject: (id, updates) => {
        set(state => ({
          projects: state.projects.map(p => 
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          )
        }))
      },
      
      archiveProject: (id) => {
        set(state => ({
          projects: state.projects.map(p =>
            p.id === id ? { ...p, status: 'archived', updatedAt: new Date().toISOString() } : p
          )
        }))
        get().addActivity(id, 'project_archived', 'Project archived')
      },
      
      restoreProject: (id) => {
        set(state => ({
          projects: state.projects.map(p =>
            p.id === id ? { ...p, status: 'active', updatedAt: new Date().toISOString() } : p
          )
        }))
        get().addActivity(id, 'project_restored', 'Project restored from archive')
      },
      
      deleteProject: (id) => {
        set(state => ({
          projects: state.projects.filter(p => p.id !== id),
          tasks: state.tasks.filter(t => t.projectId !== id),
          teamMembers: state.teamMembers.filter(tm => tm.projectId !== id),
          activities: state.activities.filter(a => a.projectId !== id)
        }))
      },
      
      // Task Actions
      createTask: (task) => {
        const user = get().currentUser
        if (!user) return
        
        const newTask: Task = {
          ...task,
          id: `task-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        
        set(state => ({ tasks: [...state.tasks, newTask] }))
        get().addActivity(task.projectId, 'task_created', `Created task "${task.title}"`, newTask.id)
      },
      
      updateTask: (id, updates) => {
        const task = get().tasks.find(t => t.id === id)
        if (!task) return
        
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
          )
        }))
        
        if (updates.status) {
          get().addActivity(task.projectId, 'status_changed', `Changed status to "${updates.status}"`, id)
        }
        if (updates.assigneeId) {
          const assignee = get().getUserById(updates.assigneeId)
          if (assignee) {
            get().addActivity(task.projectId, 'assigned', `Assigned task to ${assignee.name}`, id)
          }
        }
      },
      
      deleteTask: (id) => {
        const task = get().tasks.find(t => t.id === id)
        if (!task) return
        
        set(state => ({
          tasks: state.tasks.filter(t => t.id !== id),
          comments: state.comments.filter(c => c.taskId !== id)
        }))
        
        get().addActivity(task.projectId, 'task_deleted', `Deleted task "${task.title}"`)
      },
      
      // Team Actions
      inviteMember: (projectId, email, role) => {
        const user = get().users.find(u => u.email === email)
        if (!user) return false
        
        const exists = get().teamMembers.find(tm => tm.projectId === projectId && tm.userId === user.id)
        if (exists) return false
        
        const newMember: TeamMember = {
          id: `tm-${Date.now()}`,
          userId: user.id,
          projectId,
          role,
          invitedAt: new Date().toISOString(),
          status: 'pending'
        }
        
        set(state => ({ teamMembers: [...state.teamMembers, newMember] }))
        get().addActivity(projectId, 'member_invited', `Invited ${user.name} to the project`)
        return true
      },
      
      removeMember: (projectId, userId) => {
        const user = get().getUserById(userId)
        set(state => ({
          teamMembers: state.teamMembers.filter(tm => !(tm.projectId === projectId && tm.userId === userId))
        }))
        if (user) {
          get().addActivity(projectId, 'member_removed', `Removed ${user.name} from the project`)
        }
      },
      
      updateMemberRole: (projectId, userId, role) => {
        set(state => ({
          teamMembers: state.teamMembers.map(tm =>
            tm.projectId === projectId && tm.userId === userId ? { ...tm, role } : tm
          )
        }))
      },
      
      // Comment Actions
      addComment: (taskId, content) => {
        const user = get().currentUser
        if (!user) return
        
        const task = get().tasks.find(t => t.id === taskId)
        if (!task) return
        
        const newComment: Comment = {
          id: `comment-${Date.now()}`,
          taskId,
          userId: user.id,
          content,
          createdAt: new Date().toISOString(),
          reactions: []
        }
        
        set(state => ({ comments: [...state.comments, newComment] }))
        get().addActivity(task.projectId, 'comment_added', `Commented on "${task.title}"`, taskId)
      },
      
      addReaction: (commentId, emoji) => {
        const user = get().currentUser
        if (!user) return
        
        set(state => ({
          comments: state.comments.map(c => {
            if (c.id !== commentId) return c
            const hasReaction = c.reactions.some(r => r.emoji === emoji && r.userId === user.id)
            if (hasReaction) return c
            return { ...c, reactions: [...c.reactions, { emoji, userId: user.id }] }
          })
        }))
      },
      
      removeReaction: (commentId, emoji) => {
        const user = get().currentUser
        if (!user) return
        
        set(state => ({
          comments: state.comments.map(c => {
            if (c.id !== commentId) return c
            return { ...c, reactions: c.reactions.filter(r => !(r.emoji === emoji && r.userId === user.id)) }
          })
        }))
      },
      
      // Activity Actions
      addActivity: (projectId, action, details, taskId) => {
        const user = get().currentUser
        if (!user) return
        
        const newActivity: Activity = {
          id: `act-${Date.now()}`,
          projectId,
          taskId,
          userId: user.id,
          action,
          details,
          createdAt: new Date().toISOString()
        }
        
        set(state => ({ activities: [newActivity, ...state.activities] }))
      },
      
      // Helpers
      getProjectById: (id) => get().projects.find(p => p.id === id),
      
      getTasksByProject: (projectId) => get().tasks.filter(t => t.projectId === projectId),
      
      getTeamByProject: (projectId) => {
        const members = get().teamMembers.filter(tm => tm.projectId === projectId)
        return members.map(tm => ({
          ...tm,
          user: get().users.find(u => u.id === tm.userId)!
        })).filter(tm => tm.user)
      },
      
      getCommentsByTask: (taskId) => {
        const comments = get().comments.filter(c => c.taskId === taskId)
        return comments.map(c => ({
          ...c,
          user: get().users.find(u => u.id === c.userId)!
        })).filter(c => c.user).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      },
      
      getActivitiesByProject: (projectId) => {
        const activities = get().activities.filter(a => a.projectId === projectId)
        return activities.map(a => ({
          ...a,
          user: get().users.find(u => u.id === a.userId)!
        })).filter(a => a.user).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      },
      
      getUserById: (id) => get().users.find(u => u.id === id),
      
      canUserEditTask: (taskId) => {
        const user = get().currentUser
        if (!user) return false
        
        const task = get().tasks.find(t => t.id === taskId)
        if (!task) return false
        
        // Admin can edit any task
        if (user.role === 'admin') return true
        
        // Project admin can edit any task in their project
        const membership = get().teamMembers.find(tm => tm.projectId === task.projectId && tm.userId === user.id)
        if (membership?.role === 'admin') return true
        
        // Member can only edit tasks assigned to them
        return task.assigneeId === user.id
      },
      
      isProjectAdmin: (projectId) => {
        const user = get().currentUser
        if (!user) return false
        
        if (user.role === 'admin') return true
        
        const membership = get().teamMembers.find(tm => tm.projectId === projectId && tm.userId === user.id)
        return membership?.role === 'admin'
      }
    }),
    {
      name: 'task-manager-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        users: state.users,
        projects: state.projects,
        tasks: state.tasks,
        teamMembers: state.teamMembers,
        comments: state.comments,
        activities: state.activities
      })
    }
  )
)
