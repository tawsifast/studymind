export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Placeholder for Public Navbar */}
      <header className="sticky top-0 z-40 border-b bg-background h-16 flex items-center px-6">
        <span className="font-semibold">Marketing Header</span>
      </header>
      
      <main className="flex-1">
        {children}
      </main>
      
      {/* Placeholder for Public Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Marketing Footer
      </footer>
    </div>
  );
}
