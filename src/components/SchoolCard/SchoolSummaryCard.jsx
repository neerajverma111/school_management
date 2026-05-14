import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building, Users, GraduationCap, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';

export default function SchoolSummaryCard({ school, stats }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg border-border/50 bg-card/50 backdrop-blur-sm group hover:-translate-y-1">
      <CardHeader className="pb-4 border-b border-border/30 bg-secondary/20">
        <div className="flex justify-between items-start">
          <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <Building className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
          </div>
          <Badge variant="outline" className="bg-background/50 backdrop-blur-md">
            ID: {school.id}
          </Badge>
        </div>
        <CardTitle className="mt-4 text-xl font-bold">{school.name}</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 flex-1">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Users className="w-3 h-3" /> Teachers
            </span>
            <span className="text-lg font-semibold">{stats.teachers}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <GraduationCap className="w-3 h-3" /> Students
            </span>
            <span className="text-lg font-semibold">{stats.students}</span>
          </div>
          <div className="flex flex-col gap-1 col-span-2 mt-2">
            <span className="text-xs text-muted-foreground">Average Marks</span>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-1000 ease-out" 
                  style={{ width: `${stats.avgMarks}%` }}
                />
              </div>
              <span className="text-sm font-bold">{stats.avgMarks.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-4 pb-4 border-t border-border/30 text-xs text-muted-foreground flex items-center justify-between">
        <span className="flex items-center gap-1">
          <CalendarDays className="w-3 h-3" /> Created
        </span>
        <span>{format(new Date(school.created_at), 'MMM dd, yyyy')}</span>
      </CardFooter>
    </Card>
  );
}
