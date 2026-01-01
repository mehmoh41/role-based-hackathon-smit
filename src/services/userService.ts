import { supabase } from '../lib/supabase'

export interface AppUser {
    id: string
    email: string
    role: 'admin' | 'user'
    created_at: string
}

export const userService = {
    // In a real app, you'd use Clerk's Backend API to get users.
    // For this demo, we'll maintain a parallel 'profiles' table in Supabase
    // that gets updated when users sign in or manually by admin.

    getUsers: async (): Promise<AppUser[]> => {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) return []
        return data as AppUser[]
    },

    // Mock function to simulate creating a user (invitation style)
    inviteUser: async (email: string, role: 'admin' | 'user'): Promise<AppUser | null> => {
        const { data, error } = await supabase
            .from('profiles')
            .insert([{
                email,
                role,
                // generate a fake ID since we don't have a real clerk ID yet
                id: crypto.randomUUID()
            }])
            .select()
            .single()

        if (error) return null
        return data as AppUser
    },

    updateRole: async (id: string, role: 'admin' | 'user'): Promise<void> => {
        await supabase
            .from('profiles')
            .update({ role })
            .eq('id', id)
    }
}
