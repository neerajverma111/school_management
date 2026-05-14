import React, { useMemo } from 'react';
import PageContainer from '@/components/Layout/PageContainer';
import SchoolSummaryCard from '@/components/SchoolCard/SchoolSummaryCard';
import TeacherDetails from '@/components/TeacherAccordion/TeacherDetails';
import data from '@/data/data.json';

export default function Schools() {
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
    <PageContainer title="Schools Directory" subtitle="Manage all enrolled schools and their teacher performance">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-4 mb-8">
        <div className="xl:col-span-1 space-y-4">
          <h3 className="text-xl font-bold mb-2">School Summaries</h3>
          {schoolStats.map(school => (
            <SchoolSummaryCard key={school.id} school={school} stats={school} />
          ))}
        </div>
        <div className="xl:col-span-2 space-y-4">
          <h3 className="text-xl font-bold mb-2">Teacher Performance Directory</h3>
          <TeacherDetails teachers={teachers} students={students} />
        </div>
      </div>
    </PageContainer>
  );
}
