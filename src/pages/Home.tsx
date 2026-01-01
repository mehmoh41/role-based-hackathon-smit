import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import { postService, type Post } from '../services/postService'

export default function Home() {
    const [posts, setPosts] = useState<Post[]>([])

    useEffect(() => {
        postService.getPosts().then(data => setPosts(data.slice(0, 3)))
    }, [])

    return (
        <div className="min-h-[calc(100vh-73px)] bg-slate-50 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-200/30 rounded-full blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 z-10 relative pt-20 pb-12">
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <div className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm text-indigo-600 mb-8 mx-auto">
                        <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2"></span>
                        Enterprise Ready Logic
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
                        Role-Based Access <br />
                        <span className="text-indigo-600">Made Simple.</span>
                    </h1>

                    <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                        A production-grade React application with Clerk authentication, protected routes, and role management. Built to scale.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link to="/products" className="px-8 py-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center gap-2">
                            Go to App <ArrowRight className="h-5 w-5" />
                        </Link>
                        <a href="https://clerk.com" target="_blank" rel="noreferrer" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-lg font-semibold hover:bg-slate-50 transition-all">
                            Documentation
                        </a>
                    </div>
                </div>

                {/* Public Posts Section */}
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center gap-3 mb-8">
                        <FileText className="h-6 w-6 text-indigo-600" />
                        <h2 className="text-2xl font-bold text-slate-900">Latest Community Updates</h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {posts.map(post => (
                            <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full mb-3 inline-block">
                                    {post.created_at ? new Date(post.created_at).toLocaleDateString() : 'Recent'}
                                </span>
                                <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">{post.title}</h3>
                                <p className="text-slate-600 mb-4 line-clamp-3 text-sm">{post.content}</p>
                                <div className="text-sm text-slate-500 pt-4 border-t border-slate-100">
                                    Posted by {post.author}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
