import { supabase } from '../lib/supabase'

export interface Product {
    id: string
    name: string
    price: number
    category: string
    stock: number
}

export const productService = {
    getProducts: async (): Promise<Product[]> => {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Error fetching products:', error)
            return []
        }
        return data as Product[]
    },

    addProduct: async (product: Omit<Product, 'id'>): Promise<Product | null> => {
        const { data, error } = await supabase
            .from('products')
            .insert([product])
            .select()
            .single()

        if (error) {
            console.error('Supabase Error adding product:', error)
            alert('Error saving product: ' + error.message)
            return null
        }
        return data as Product
    },

    deleteProduct: async (id: string): Promise<void> => {
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id)

        if (error) {
            console.error('Error deleting product:', error)
        }
    }
}
