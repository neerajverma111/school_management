const fs = require('fs');

const schools = [
  { id: 's1', name: 'Springfield High', created_at: '2023-01-15T08:00:00Z' },
  { id: 's2', name: 'Shelbyville Academy', created_at: '2023-02-20T08:00:00Z' },
  { id: 's3', name: 'Capital City Tech', created_at: '2023-03-10T08:00:00Z' },
  { id: 's4', name: 'Oak Creek Elementary', created_at: '2023-04-05T08:00:00Z' },
  { id: 's5', name: 'Pine Valley Middle', created_at: '2023-05-12T08:00:00Z' },
];

const firstNames = ['John', 'Jane', 'Michael', 'Emily', 'Chris', 'Sarah', 'David', 'Laura', 'Robert', 'Emma', 'William', 'Olivia', 'Joseph', 'Sophia', 'Thomas', 'Isabella', 'Charles', 'Mia', 'Daniel', 'Charlotte'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

function getRandomName() {
  return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
}

function getRandomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
}

const members = [];
let memberId = 1;

// Generate 15 Teachers
const teachers = [];
for (let i = 0; i < 15; i++) {
  const school = schools[Math.floor(Math.random() * schools.length)];
  const teacher = {
    id: `m${memberId++}`,
    school_id: school.id,
    teacher_id: null,
    name: getRandomName(),
    role: 'teacher',
    created_at: getRandomDate(new Date('2023-06-01'), new Date('2024-01-01'))
  };
  members.push(teacher);
  teachers.push(teacher);
}

// Generate 85 Students
for (let i = 0; i < 85; i++) {
  const teacher = teachers[Math.floor(Math.random() * teachers.length)];
  const student = {
    id: `m${memberId++}`,
    school_id: teacher.school_id, // Student must be in same school as teacher
    teacher_id: teacher.id,
    name: getRandomName(),
    role: 'student',
    created_at: getRandomDate(new Date('2024-01-02'), new Date()),
    marks: Math.floor(Math.random() * 61) + 40 // marks between 40 and 100
  };
  members.push(student);
}

const data = { schools, members };
fs.writeFileSync('./src/data/data.json', JSON.stringify(data, null, 2));
console.log('Data generated successfully at src/data/data.json');
