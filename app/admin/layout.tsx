export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar - Oricine poate sa adauge aici link-uri in plus */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6">
        <h2 className="text-xl font-bold mb-8">Admin Reznex</h2>
        <nav className="space-y-4">
          <a href="/admin" className="block text-gray-700 hover:text-black">Dashboard</a>
          <a href="/admin/users" className="block text-gray-700 hover:text-black">Utilizatori</a>
          <a href="/admin/proiecte" className="block text-gray-700 hover:text-black">Proiecte</a>
        </nav>
      </aside>

      {/* Continutul principal */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}