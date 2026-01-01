import { useUser } from '@clerk/clerk-react'
import { Navigate, useLocation } from 'react-router-dom'

interface ProtectedRouteProps {
    children: React.ReactNode
    role?: 'admin'
}

export default function ProtectedRoute({ children, role }: ProtectedRouteProps) {
    const { isLoaded, isSignedIn, user } = useUser()
    const location = useLocation()

    if (!isLoaded) {
        return (
            <div className="flex h-screen items-center justify-center space-x-2">
                <div className="h-4 w-4 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]"></div>
                <div className="h-4 w-4 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]"></div>
                <div className="h-4 w-4 animate-bounce rounded-full bg-slate-400"></div>
            </div>
        )
    }

    if (!isSignedIn) {
        return <Navigate to="/sign-in" state={{ from: location }} replace />
    }

    // @ts-ignore
    if (role === 'admin' && user?.publicMetadata?.role !== 'admin') {
        return <Navigate to="/access-denied" replace />
    }

    return <>{children}</>
}
