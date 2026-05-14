import { Home, Users, School, Settings, PieChart } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { icon: Home, label: 'Dashboard', href: '/' },
  { icon: Users, label: 'Members', href: '/members' },
  { icon: School, label: 'Schools', href: '/schools' },
  { icon: PieChart, label: 'Analytics', href: '/analytics' },
];

export default function Sidebar({ className }) {
  return (
    <aside className={cn("flex flex-col w-64 h-screen px-4 py-8 bg-gradient-to-b from-card to-card/50 border-r border-border shadow-[4px_0_24px_0_rgba(0,0,0,0.02)]", className)}>
      <div className="flex items-center gap-2 px-2 mb-10">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold shadow-sm">
          S
        </div>
        <h1 className="text-xl font-bold tracking-tight text-card-foreground">SchoolDash</h1>
      </div>
      
      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item, i) => (
          <NavLink
            key={i}
            to={item.href}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              isActive 
                ? "bg-primary/20 text-primary shadow-[inset_0px_1px_0px_0px_hsl(var(--primary)/0.2)]" 
                : "text-muted-foreground hover:bg-secondary/80 hover:text-secondary-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

    </aside>
  );
}
