export default function PageContainer({ children, title, subtitle }) {
  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-background">
      <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div className="max-w-7xl mx-auto space-y-8">
          {(title || subtitle) && (
            <div>
              {title && <h2 className="text-3xl font-bold tracking-tight text-foreground">{title}</h2>}
              {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
