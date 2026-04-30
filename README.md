# TaskFlow - Team Task Manager

A full-stack task management application built with Next.js 15, React 19, and TypeScript. Features role-based access control, team collaboration, project management, and comprehensive reporting capabilities.

## Live Demo

Visit the deployed application and use any of the demo credentials below to explore all features.

## Features

### Core Functionality
- **Dashboard** - Overview with statistics, charts, recent activity, and quick actions
- **Project Management** - Create, edit, archive, and restore projects with team assignments
- **Task Management** - Full CRUD operations with priority levels, status tracking, due dates, and assignees
- **Team Collaboration** - Comments system, activity timeline, and team member profiles
- **Archive System** - Soft delete with restore capability for projects and tasks
- **Export Reports** - Download data as CSV or PDF formats

### Technical Features
- Role-based access control (Admin, Manager, Developer, Designer, Marketing)
- Real-time search and filtering across all views
- Responsive design for desktop, tablet, and mobile
- Progress visualization with interactive charts
- Due date tracking with overdue indicators

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Charts**: Recharts
- **PDF Export**: jsPDF with AutoTable
- **Date Handling**: date-fns
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd taskflow
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Credentials

Use any of the following accounts to explore the application:

| Name | Email | Password | Role |
|------|-------|----------|------|
| Sarah Chen | sarah@company.com | demo123 | Admin |
| Michael Rodriguez | michael@company.com | demo123 | Manager |
| Emily Watson | emily@company.com | demo123 | Developer |
| David Kim | david@company.com | demo123 | Designer |
| Lisa Thompson | lisa@company.com | demo123 | Marketing |
| James Wilson | james@company.com | demo123 | Developer |
| Anna Martinez | anna@company.com | demo123 | Designer |
| Robert Taylor | robert@company.com | demo123 | Manager |

## Project Structure

```
taskflow/
├── app/
│   ├── (dashboard)/
│   │   ├── archive/          # Archived items management
│   │   ├── dashboard/        # Main dashboard
│   │   ├── projects/         # Projects list and detail pages
│   │   ├── tasks/            # Tasks list and detail pages
│   │   ├── team/             # Team members directory
│   │   └── layout.tsx        # Dashboard layout with sidebar
│   ├── login/                # Login page
│   ├── signup/               # Registration page
│   ├── globals.css           # Global styles and design tokens
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── export.ts             # CSV and PDF export utilities
│   ├── store.ts              # Zustand store with demo data
│   └── utils.ts              # Utility functions
├── types/
│   └── jspdf-autotable.d.ts  # Type declarations
└── README.md
```

## Demo Data

The application comes pre-loaded with realistic demo data:

### Projects (4)
1. **Website Redesign** - Complete overhaul of company website (75% complete)
2. **Mobile App Development** - Native iOS and Android apps (45% complete)
3. **Marketing Campaign** - Q1 2024 digital campaign (30% complete)
4. **API Integration** - Third-party API connections (60% complete)

### Tasks (12)
Tasks are distributed across projects with varying priorities (Low, Medium, High, Urgent), statuses (Todo, In Progress, In Review, Done), and assignees.

### Team Members (8)
Diverse team with roles including Admin, Manager, Developer, Designer, and Marketing across departments like Engineering, Design, and Marketing.

## Usage Guide

### Dashboard
- View key metrics: total tasks, completion rate, overdue items
- Monitor recent activity across the team
- Quick access to create new tasks or projects
- Visual charts showing task distribution by status and priority

### Projects
- Browse all active projects with progress indicators
- Click any project to view details, tasks, and team members
- Create new projects with name, description, and team assignment
- Archive completed projects to keep the workspace clean

### Tasks
- Filter tasks by status, priority, or assignee
- Search tasks by title or description
- Click any task to view full details, comments, and activity
- Update status, priority, due date, and assignee inline
- Add comments for team collaboration

### Team
- View all team members with their roles and contact info
- See department groupings and reporting structure
- Quick access to email team members

### Archive
- View all archived projects and tasks
- Restore items to active status
- Permanently delete items when no longer needed

### Export
- Download task reports as CSV for spreadsheet analysis
- Generate PDF reports for documentation and sharing

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository at [vercel.com/new](https://vercel.com/new)
3. Deploy with default settings

Or use the Vercel CLI:
```bash
pnpm i -g vercel
vercel
```

### Build for Production

```bash
pnpm build
pnpm start
```

## Customization

### Adding New Team Members
Edit the `demoUsers` array in `lib/store.ts` to add or modify team members.

### Creating New Projects
Edit the `demoProjects` array in `lib/store.ts` or use the in-app project creation form.

### Modifying Themes
Update the design tokens in `app/globals.css` to customize colors, fonts, and spacing.

## License

MIT License - feel free to use this project for learning, personal, or commercial purposes.

## Author

Built with Next.js and deployed on Vercel.

---

For questions or support, please open an issue in the repository.
