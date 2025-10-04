export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-indigo-600">BookVerse</div>
        <div className="space-x-4">
          <a href="/" className="text-gray-700 hover:text-indigo-600 font-medium">Home</a>
          <a href="/login" className="text-gray-700 hover:text-indigo-600 font-medium">Login</a>
          <a href="/signup" className="text-gray-700 hover:text-indigo-600 font-medium">Sign Up</a>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-grow px-6 py-10">{children}</main>

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} BookVerse. All rights reserved.
      </footer>
    </div>
  );
}