import React, { useMemo } from 'react';
import PageContainer from '@/components/Layout/PageContainer';
import StudentsPerSchoolChart from '@/components/Charts/StudentsPerSchoolChart';
import MarksDistributionChart from '@/components/Charts/MarksDistributionChart';
import data from '@/data/data.json';

export default function Analytics() {
  const { schools, members } = data;
  
  const teachers = useMemo(() => members.filter(m => m.role === 'teacher'), [members]);
  const students = useMemo(() => members.filter(m => m.role === 'student'), [members]);

  const schoolStats = useMemo(() => {
    return schools.map(school => {
      const schoolStudents = students.filter(s => s.school_id === school.id);
      const schoolTeachers = teachers.filter(t => t.school_id === school.id);
      const avg = schoolStudents.length > 0
        ? schoolStudents.reduce((sum, s) => sum + s.marks, 0) / schoolStudents.length
        : 0;
      return {
        ...school,
        students: schoolStudents.length,
        teachers: schoolTeachers.length,
        avgMarks: avg
      };
    });
  }, [schools, students, teachers]);

  return (
    <PageContainer title="Analytics" subtitle="Deep dive into performance metrics across all schools">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <StudentsPerSchoolChart data={schoolStats} />
        <MarksDistributionChart data={schoolStats} />
      </div>
    </PageContainer>
  );
}
