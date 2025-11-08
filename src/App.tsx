import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoleBasedDashboard from "./components/RoleBasedDashboard";
import AlumniSearch from "./pages/AlumniSearch";
import NotFound from "./pages/NotFound";

// Admin pages
import AdminProfile from "./pages/admin/AdminProfile";
import UserManagement from "./pages/admin/UserManagement";
import EventManagement from "./pages/admin/EventManagement";
import FacultyMonitoring from "./pages/admin/FacultyMonitoring";
import AlumniMonitoring from "./pages/admin/AlumniMonitoring";
import StudentMonitoring from "./pages/admin/StudentMonitoring";
import AdminPostJob from "./pages/admin/PostJob";

// Alumni pages
import AlumniProfile from "./pages/alumni/AlumniProfile";
import PostJob from "./pages/alumni/PostJob";
import AlumniEventManagement from "./pages/alumni/EventManagement";

// Student pages
import StudentsSearch from "./pages/students/StudentsSearch";
import StudentEvents from "./pages/students/StudentEvents";
import StudentProfile from "./pages/students/StudentProfile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <RoleBasedDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/alumni-search" 
              element={
                <ProtectedRoute>
                  <AlumniSearch />
                </ProtectedRoute>
              } 
            />
            
            {/* Admin Routes */}
            <Route 
              path="/admin/profile" 
              element={
                <ProtectedRoute>
                  <AdminProfile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/users" 
              element={
                <ProtectedRoute>
                  <UserManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/events" 
              element={
                <ProtectedRoute>
                  <EventManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/user-management" 
              element={
                <ProtectedRoute>
                  <UserManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/faculty-monitoring" 
              element={
                <ProtectedRoute>
                  <FacultyMonitoring />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/alumni-monitoring" 
              element={
                <ProtectedRoute>
                  <AlumniMonitoring />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/student-monitoring" 
              element={
                <ProtectedRoute>
                  <StudentMonitoring />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/event-management" 
              element={
                <ProtectedRoute>
                  <EventManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/post-job" 
              element={
                <ProtectedRoute>
                  <AdminPostJob />
                </ProtectedRoute>
              } 
            />
            
            {/* Alumni Routes */}
            <Route 
              path="/alumni/profile" 
              element={
                <ProtectedRoute>
                  <AlumniProfile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/alumni/post-job" 
              element={
                <ProtectedRoute>
                  <PostJob />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/alumni/events" 
              element={
                <ProtectedRoute>
                  <AlumniEventManagement />
                </ProtectedRoute>
              } 
            />
            
            {/* Student Routes */}
            <Route 
              path="/students/search" 
              element={
                <ProtectedRoute>
                  <StudentsSearch />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/students/events" 
              element={
                <ProtectedRoute>
                  <StudentEvents />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/students/profile" 
              element={
                <ProtectedRoute>
                  <StudentProfile />
                </ProtectedRoute>
              } 
            />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
