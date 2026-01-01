import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SignIn, SignUp } from '@clerk/clerk-react'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Posts from './pages/Posts'
import UsersPage from './pages/Users'
import ProtectedRoute from './components/ProtectedRoute'
import AccessDenied from './pages/AccessDenied'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/sign-in/*"
            element={
              <div className="flex justify-center py-20">
                <SignIn routing="path" path="/sign-in" />
              </div>
            }
          />
          <Route
            path="/sign-up/*"
            element={
              <div className="flex justify-center py-20">
                <SignUp routing="path" path="/sign-up" />
              </div>
            }
          />

          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <Products />
              </ProtectedRoute>
            }
          />

          <Route
            path="/posts"
            element={
              <ProtectedRoute>
                <Posts />
              </ProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <ProtectedRoute role="admin">
                <UsersPage />
              </ProtectedRoute>
            }
          />

          <Route path="/access-denied" element={<AccessDenied />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
