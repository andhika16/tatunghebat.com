'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface AdminContextProps {
  sidebarOpen: boolean
  toggleSidebar: () => void
}

const AdminContext = createContext<AdminContextProps>({
  sidebarOpen: false,
  toggleSidebar: () => {},
})

export function AdminProvider({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)

  return (
    <AdminContext.Provider value={{ sidebarOpen, toggleSidebar }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  return useContext(AdminContext)
}
