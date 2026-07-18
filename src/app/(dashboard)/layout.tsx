export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Placeholder for Dashboard Navbar */}
      <header className="sticky top-0 z-40 border-b bg-background h-16 flex items-center px-6">
        <span className="font-semibold">Dashboard Header</span>
      </header>
      
      <div className="flex flex-1">
        {/* Placeholder for Dashboard Sidebar */}
        <aside className="hidden w-64 border-r bg-muted/20 md:block p-6">
          <nav>Sidebar Navigation</nav>
        </aside>
        
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
