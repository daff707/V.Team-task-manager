'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  ClipboardList,
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Archive,
  LogOut,
  Settings,
  Menu,
  X,
  Bell,
  ChevronDown,
  HelpCircle,
  Search,
  Plus
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Projects', href: '/projects', icon: FolderKanban },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Team', href: '/team', icon: Users },
  { name: 'Archive', href: '/archive', icon: Archive },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { currentUser, isAuthenticated, logout } = useStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, mounted, router])

  if (!mounted || !isAuthenticated || !currentUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg" />
          <span className="text-lg font-semibold text-foreground">Loading...</span>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-[#e9e9ee] p-0">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="h-screen w-full overflow-hidden bg-[#f6f7fb]">
        <div className="flex h-full w-full">
          <aside className={`fixed left-0 top-0 z-50 h-full w-[290px] border-r border-[#e8e8ee] bg-[#f7f7fb] p-4 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3 px-2 pb-4 pt-1">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#5b4ef1] to-[#8d74ff] shadow-sm">
                  <div className="h-5 w-5 rounded-sm border-2 border-white/90 rotate-45" />
                </div>
                <div className="text-2xl font-black tracking-tight text-[#1d2433]">TaskMinder</div>
              </div>

              <div className="mb-4 flex items-center gap-3 rounded-xl border border-[#e7e7ec] bg-white p-2.5 shadow-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9f4d9] text-[10px] font-bold text-[#1d7d48]">
                  O
                </div>
                <div className="flex flex-1 items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-[#1d2433]">Opndoo Studio</div>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b8f9d]">
                Main Menu
              </div>

              <nav className="space-y-1.5 px-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#f0ecff] text-[#4f46e5] shadow-sm'
                          : 'text-[#4d5261] hover:bg-white hover:text-[#1d2433]'
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-6 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b8f9d]">
                General
              </div>

              <div className="mt-3 space-y-1.5 px-1">
                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#4d5261] hover:bg-white hover:text-[#1d2433]">
                  <Settings className="h-4 w-4" />
                  Setting
                </button>
                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#4d5261] hover:bg-white hover:text-[#1d2433]">
                  <HelpCircle className="h-4 w-4" />
                  Help
                </button>
              </div>

              <div className="mt-auto space-y-2 p-1">
                <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5b4ef1] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(91,78,241,0.25)] transition hover:opacity-95">
                  <Plus className="h-4 w-4" />
                  Add Project
                </button>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f7e4e7] px-4 py-3 text-sm font-semibold text-[#d45769] transition hover:bg-[#f4d9de]"
                >
                  <LogOut className="h-4 w-4" />
                  Log Out
                </button>
              </div>
            </div>
          </aside>

          <main className="flex-1 overflow-hidden bg-[#f6f7fb] p-3 lg:p-4">
            <div className="flex items-center justify-between gap-3 pb-3 pt-1">
              <button
                className="lg:hidden text-muted-foreground hover:text-foreground"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>

              <div className="hidden lg:block" />

              <div className="ml-auto flex items-center gap-3">
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d919b]" />
                  <input
                    placeholder="Search anything"
                    className="h-11 w-[300px] rounded-xl border border-[#e7e8ee] bg-white pl-10 pr-3 text-sm outline-none placeholder:text-[#a4a9b3] focus:border-[#cfcfff]"
                  />
                </div>
                <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e8ee] bg-white text-[#4d5261]">
                  <Bell className="h-4 w-4" />
                </button>
                <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7e8ee] bg-white text-[#4d5261]">
                  <Settings className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-3 rounded-xl border border-[#e7e8ee] bg-white px-2 py-1.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f5d0a7] to-[#f7b5b0] text-xs font-bold text-[#4d3d2e]">
                    {currentUser.avatar}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-sm font-semibold text-[#1d2433]">{currentUser.name}</div>
                    <div className="text-[11px] text-[#8b8f9d]">User</div>
                  </div>
                </div>
              </div>
            </div>

            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
