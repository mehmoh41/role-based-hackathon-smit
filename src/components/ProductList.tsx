import { Trash2 } from 'lucide-react'
import type { Product } from '../services/productService'

interface ProductListProps {
    products: Product[]
    loading: boolean
    isAdmin?: boolean
    onDelete?: (id: string) => void
}

export default function ProductList({ products, loading, isAdmin, onDelete }: ProductListProps) {
    if (loading) {
        return <div className="p-12 text-center text-slate-500 animate-pulse">Loading inventory data...</div>
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500 tracking-wider">
                    <tr>
                        <th className="px-6 py-4">Product Name</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Stock</th>
                        {isAdmin && <th className="px-6 py-4 text-right">Actions</th>}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                    {products.map((product) => (
                        <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-900">{product.name}</td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                                    {product.category}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-emerald-600 font-semibold">${product.price.toFixed(2)}</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className={`h-2 w-2 rounded-full ${product.stock < 20 ? 'bg-amber-400' : 'bg-green-400'}`} />
                                    <span className={product.stock < 20 ? 'text-amber-700 font-medium' : 'text-slate-600'}>
                                        {product.stock} units
                                    </span>
                                </div>
                            </td>
                            {isAdmin && (
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => onDelete?.(product.id)}
                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                        title="Delete Product"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </td>
                            )}
                        </tr>
                    ))}
                    {products.length === 0 && (
                        <tr>
                            <td colSpan={isAdmin ? 5 : 4} className="px-6 py-12 text-center text-slate-400 bg-slate-50/50">
                                No products found matching your search.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
