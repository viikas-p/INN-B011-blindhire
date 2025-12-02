import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/'

    if (code) {
        const supabase = await createClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (!error) {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                // Try to get role from cookie if not in params/metadata
                const cookieStore = await cookies();
                const roleCookie = cookieStore.get('intended_role');

                const role = searchParams.get('role') || roleCookie?.value || user.user_metadata?.role;

                // If we found a role, ensure profile exists
                if (role) {
                    const { data: profile } = await supabase.from('profiles').select('id').eq('id', user.id).single();

                    if (!profile) {
                        await supabase.from('profiles').insert({
                            id: user.id,
                            role: role,
                            full_name: user.user_metadata?.full_name || '',
                        });
                    }

                    if (user.user_metadata?.role !== role) {
                        await supabase.auth.updateUser({
                            data: { role: role }
                        });
                    }
                }

                // If role is company, go to dashboard
                if (role === 'company') {
                    return NextResponse.redirect(`${origin}/dashboard/company`)
                }

                // If role is explicitly candidate, go to home (dashboard)
                if (role === 'candidate') {
                    return NextResponse.redirect(`${origin}/`)
                }

                // If role is unknown (no cookie, no param), go to completion page to check localStorage
                if (!role) {
                    return NextResponse.redirect(`${origin}/auth/complete`)
                }
            }
            return NextResponse.redirect(`${origin}${next}`)
        }
    }

    // return the user to an error page with instructions
    return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
