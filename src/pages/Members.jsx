import React, { useState, useMemo } from 'react';
import PageContainer from '@/components/Layout/PageContainer';
import FilterBar from '@/components/Filters/FilterBar';
import MembersTable from '@/components/MembersTable/MembersTable';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import data from '@/data/data.json';
import { getSchoolName, getTeacherName, exportToCSV } from '@/utils/helpers';

export default function Members() {
  const { schools, members } = data;
  
  const [filters, setFilters] = useState({
    search: '',
    role: '',
    school: '',
    teacher: '',
  });

  const teachers = useMemo(() => members.filter(m => m.role === 'teacher'), [members]);

  const mappedMembers = useMemo(() => {
    return members.map(m => ({
      ...m,
      schoolName: getSchoolName(m.school_id, schools),
      teacherName: getTeacherName(m.teacher_id, members),
    }));
  }, [members, schools]);

  const filteredMembers = useMemo(() => {
    return mappedMembers.filter(m => {
      const matchSearch = m.name.toLowerCase().includes(filters.search.toLowerCase()) || m.id.toLowerCase().includes(filters.search.toLowerCase());
      const matchRole = filters.role ? m.role === filters.role : true;
      const matchSchool = filters.school ? m.school_id === filters.school : true;
      const matchTeacher = filters.teacher ? m.teacher_id === filters.teacher : true;
      
      return matchSearch && matchRole && matchTeacher && matchSchool;
    });
  }, [mappedMembers, filters]);

  const handleExport = () => {
    const exportData = filteredMembers.map(m => ({
      ID: m.id,
      Name: m.name,
      Role: m.role,
      'School ID': m.school_id,
      'School Name': m.schoolName,
      'Teacher ID': m.teacher_id || 'N/A',
      'Teacher Name': m.teacherName,
      Marks: m.marks || 'N/A',
      'Joined Date': m.created_at,
    }));
    exportToCSV(exportData, 'school_members_export.csv');
  };

  return (
    <PageContainer title="Members Directory" subtitle="Manage all students and teachers">
      <div className="flex justify-end mb-4 -mt-16">
        <Button onClick={handleExport} variant="outline" className="gap-2 border-primary/20 hover:bg-primary/10">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="mt-4">
        <FilterBar 
          filters={filters} 
          setFilters={setFilters} 
          schools={schools} 
          teachers={teachers} 
        />
        <div className="h-[600px]">
          <MembersTable data={filteredMembers} />
        </div>
      </div>
    </PageContainer>
  );
}
