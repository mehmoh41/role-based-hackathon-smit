import { ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AccessDenied() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
            <div className="bg-red-50 p-6 rounded-full mb-6 animate-pulse">
                <ShieldAlert className="h-16 w-16 text-red-600" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Access Restricted</h1>
            <p className="text-lg text-slate-600 mb-10 max-w-md mx-auto">
                You don't have the required permissions (Admin role) to view this page.
            </p>
            <div className="flex gap-4">
                <Link to="/dashboard" className="px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium">
                    Return to Dashboard
                </Link>
                <Link to="/" className="px-6 py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium">
                    Home
                </Link>
            </div>
        </div>
    )
}
