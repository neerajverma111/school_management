import React, { useMemo } from 'react';
import PageContainer from '@/components/Layout/PageContainer';
import SummaryCard from '@/components/DashboardCards/SummaryCard';
import { School, Users, GraduationCap, TrendingUp } from 'lucide-react';
import data from '@/data/data.json';

export default function Dashboard() {
  const { schools, members } = data;
  
  const teachers = useMemo(() => members.filter(m => m.role === 'teacher'), [members]);
  const students = useMemo(() => members.filter(m => m.role === 'student'), [members]);
  
  const avgMarks = useMemo(() => {
    if (students.length === 0) return 0;
    const sum = students.reduce((acc, s) => acc + (s.marks || 0), 0);
    return (sum / students.length).toFixed(1);
  }, [students]);

  const schoolStats = useMemo(() => {
    return schools.map(school => {
      const schoolStudents = students.filter(s => s.school_id === school.id);
      const avg = schoolStudents.length > 0
        ? schoolStudents.reduce((sum, s) => sum + s.marks, 0) / schoolStudents.length
        : 0;
      return {
        ...school,
        avgMarks: avg
      };
    });
  }, [schools, students]);

  const topSchool = useMemo(() => {
    if (schoolStats.length === 0) return null;
    return schoolStats.reduce((prev, current) => (prev.avgMarks > current.avgMarks) ? prev : current);
  }, [schoolStats]);

  return (
    <PageContainer 
      title="Dashboard Overview" 
      subtitle="Manage your schools, teachers, and students efficiently."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
        <SummaryCard 
          title="Total Schools" 
          value={schools.length} 
          icon={School} 
          trend="up" 
          trendValue="12"
        />
        <SummaryCard 
          title="Total Teachers" 
          value={teachers.length} 
          icon={Users} 
          trend="up" 
          trendValue="5"
        />
        <SummaryCard 
          title="Total Students" 
          value={students.length} 
          icon={GraduationCap} 
          trend="up" 
          trendValue="8"
        />
        <SummaryCard 
          title="Avg Student Marks" 
          value={`${avgMarks}%`} 
          icon={TrendingUp} 
          description="Across all schools"
        />
        <SummaryCard 
          title="Top Performing" 
          value={topSchool ? topSchool.avgMarks.toFixed(1) : 'N/A'} 
          icon={TrendingUp} 
          description={topSchool ? topSchool.name : 'N/A'}
          className="bg-primary/5 border-primary/20"
        />
      </div>

      <div className="mt-12 bg-card border border-border rounded-xl p-8 text-center shadow-sm">
        <h3 className="text-xl font-bold mb-2">Welcome to SchoolDash</h3>
        <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
          Navigate through the sidebar to view detailed directories for members, schools, and in-depth performance analytics.
        </p>
      </div>
    </PageContainer>
  );
}
