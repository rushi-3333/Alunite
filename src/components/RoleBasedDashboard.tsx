import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import StudentDashboard from '@/pages/StudentDashboard'
import FacultyDashboard from '@/pages/FacultyDashboard'
import AdminDashboard from '@/pages/AdminDashboard'
import AlumniDashboard from '@/pages/AlumniDashboard'
import Dashboard from '@/pages/Dashboard'

const RoleBasedDashboard = () => {
  const { user, userRole, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Render appropriate dashboard based on user role from user_roles table
  switch (userRole?.toLowerCase()) {
    case 'student':
      return <StudentDashboard />
    case 'faculty':
      return <FacultyDashboard />
    case 'admin':
      return <AdminDashboard />
    case 'alumni':
      return <AlumniDashboard />
    default:
      // Default dashboard for users without a specific role
      return <Dashboard />
  }
}

export default RoleBasedDashboard