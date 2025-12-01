'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { JobForm } from '@/components/dashboard/JobForm';
import { Loader2 } from 'lucide-react';

export default function EditJobPage() {
    const params = useParams();
    const supabase = createClient();
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            const { data, error } = await supabase
                .from('jobs')
                .select('*')
                .eq('id', params.id)
                .single();

            if (error) {
                console.error('Error fetching job:', error);
            } else {
                setJob(data);
            }
            setLoading(false);
        };

        if (params.id) {
            fetchJob();
        }
    }, [params.id, supabase]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            </div>
        );
    }

    if (!job) {
        return <div className="text-center py-12 text-slate-400">Job not found</div>;
    }

    return (
        <JobForm
            mode="edit"
            jobId={job.id}
            initialData={{
                title: job.title,
                description: job.description,
                location: job.location,
                salary_range: job.salary_range,
                experience_level: job.experience_level,
                skills: job.skills || []
            }}
        />
    );
}
