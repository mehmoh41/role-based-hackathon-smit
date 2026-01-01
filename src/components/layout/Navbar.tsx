import { UserButton, useUser } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'
import { Shield, LayoutDashboard, Users as UsersIcon } from 'lucide-react'

export default function Navbar() {
    const { user, isSignedIn } = useUser()
    // @ts-ignore - Clerk types might not have publicMetadata typed by default without extension
    const isAdmin = user?.publicMetadata?.role === 'admin'

    return (
        <nav className="border-b bg-background px-6 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-sm bg-white/80">
            <div className="flex items-center gap-8">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <Shield className="h-6 w-6 text-indigo-600" />
                    <span>Nexus</span>
                </Link>

                {isSignedIn && (
                    <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
                        <Link to="/products" className="hover:text-indigo-600 transition-colors flex items-center gap-2">
                            <LayoutDashboard className="h-4 w-4" />
                            Products
                        </Link>
                        <Link to="/posts" className="hover:text-indigo-600 transition-colors flex items-center gap-2">
                            <LayoutDashboard className="h-4 w-4" />
                            Posts
                        </Link>
                        {isAdmin && (
                            <Link to="/users" className="hover:text-indigo-600 transition-colors flex items-center gap-2">
                                <UsersIcon className="h-4 w-4" />
                                Users
                            </Link>
                        )}
                    </div>
                )}
            </div>

            <div className="flex items-center gap-4">
                {!isSignedIn ? (
                    <div className="flex items-center gap-2">
                        <Link to="/sign-in" className="px-4 py-2 hover:bg-slate-100 rounded-full text-sm font-medium transition-colors text-slate-700">
                            Sign In
                        </Link>
                        <Link to="/sign-up" className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-all shadow-sm">
                            Get Started
                        </Link>
                    </div>
                ) : (
                    <UserButton afterSignOutUrl="/" />
                )}
            </div>
        </nav>
    )
}
