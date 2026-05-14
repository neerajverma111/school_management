import Papa from 'papaparse';

export const getSchoolName = (schoolId, schools) => {
  const school = schools.find((s) => s.id === schoolId);
  return school ? school.name : 'Unknown School';
};

export const getTeacherName = (teacherId, members) => {
  if (!teacherId) return 'N/A';
  const teacher = members.find((m) => m.id === teacherId);
  return teacher ? teacher.name : 'Unknown Teacher';
};

export const exportToCSV = (data, filename = 'export.csv') => {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
