import { supabase } from '../lib/supabase'

export interface Post {
    id: string
    title: string
    content: string
    author: string
    created_at?: string
}

export const postService = {
    getPosts: async (): Promise<Post[]> => {
        const { data, error } = await supabase
            .from('posts')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Error fetching posts:', error)
            return []
        }
        return data as Post[]
    },

    addPost: async (post: Omit<Post, 'id'>): Promise<Post | null> => {
        const { data, error } = await supabase
            .from('posts')
            .insert([post])
            .select()
            .single()

        if (error) {
            console.error('Supabase Error adding post:', error)
            alert('Error saving post: ' + error.message)
            return null
        }
        return data as Post
    },

    deletePost: async (id: string): Promise<void> => {
        const { error } = await supabase
            .from('posts')
            .delete()
            .eq('id', id)

        if (error) {
            console.error('Error deleting post:', error)
        }
    }
}
