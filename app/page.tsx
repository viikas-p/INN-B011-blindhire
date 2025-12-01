import { createClient } from '@/lib/supabase/server';
import { LandingPage } from '@/components/LandingPage';
import { redirect } from 'next/navigation';

export default async function Home() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    // Fetch user profile to get role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile) {
      if (profile.role === 'company') {
        redirect('/dashboard/company');
      } else if (profile.role === 'candidate') {
        redirect('/dashboard/candidate');
      }
    } else {
      // If no profile exists, redirect to onboarding
      redirect('/onboarding');
    }
  }

  return <LandingPage />;
}
