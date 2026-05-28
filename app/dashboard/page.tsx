import { createClient } from '@/lib/supabase/server';
import { Course } from '@/types/database.types';
import Sidebar from '@/components/dashboard/Sidebar';
import BentoGrid from '@/components/dashboard/BentoGrid';
import HeroTile from '@/components/dashboard/HeroTile';
import CourseCard from '@/components/dashboard/CourseCard';
import ActivityTile from '@/components/dashboard/ActivityTile';

export default async function DashboardPage() {
  // Fetch courses from Supabase (Server Component)
  const supabase = await createClient();
  const { data: courses, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error('Failed to fetch courses from database');
  }

  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">
      <Sidebar />
      
      <BentoGrid>
        <HeroTile />
        
        {courses && courses.length > 0 ? (
          courses.map((course: Course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              iconName={course.icon_name}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-400">
            No courses found. Please add courses to your database.
          </div>
        )}
        
        <ActivityTile />
      </BentoGrid>
    </div>
  );
}
