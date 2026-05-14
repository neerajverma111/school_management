import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, GraduationCap } from "lucide-react";

export default function TeacherDetails({ teachers, students }) {
  // Compute stats for each teacher
  const teacherStats = teachers.map(teacher => {
    const teacherStudents = students.filter(s => s.teacher_id === teacher.id);
    const avgMarks = teacherStudents.length > 0 
      ? teacherStudents.reduce((sum, s) => sum + s.marks, 0) / teacherStudents.length 
      : 0;
    
    return {
      ...teacher,
      studentsList: teacherStudents,
      avgMarks: avgMarks.toFixed(1)
    };
  });

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="p-4 bg-secondary/30 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary" /> Teacher Roster & Performance
        </h3>
        <Badge variant="secondary">{teachers.length} Teachers</Badge>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {teacherStats.map((teacher, index) => (
          <AccordionItem key={teacher.id} value={`item-${index}`} className="border-b-0 px-4">
            <AccordionTrigger className="hover:no-underline py-4">
              <div className="flex items-center justify-between w-full pr-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {teacher.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm">{teacher.name}</p>
                    <p className="text-xs text-muted-foreground">ID: {teacher.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" /> Students
                    </span>
                    <span className="font-medium text-sm">{teacher.studentsList.length}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-muted-foreground">Avg Marks</span>
                    <span className={`font-medium text-sm ${parseFloat(teacher.avgMarks) > 75 ? 'text-emerald-500' : 'text-amber-500'}`}>
                      {teacher.avgMarks}
                    </span>
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <div className="pl-14 pr-4">
                {teacher.studentsList.length > 0 ? (
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-secondary/50 text-muted-foreground">
                        <tr>
                          <th className="px-4 py-2 text-left font-medium">Student Name</th>
                          <th className="px-4 py-2 text-left font-medium">ID</th>
                          <th className="px-4 py-2 text-right font-medium">Marks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {teacher.studentsList.map(student => (
                          <tr key={student.id} className="border-t border-border hover:bg-secondary/20 transition-colors">
                            <td className="px-4 py-2">{student.name}</td>
                            <td className="px-4 py-2 text-muted-foreground">{student.id}</td>
                            <td className="px-4 py-2 text-right">
                              <Badge variant="outline" className={
                                student.marks >= 80 ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                student.marks >= 60 ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                'bg-rose-500/10 text-rose-500 border-rose-500/20'
                              }>
                                {student.marks}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground py-2 italic">No students assigned.</p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
