import Header from '../components/Header';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 min-h-0">
        <Outlet />
      </main>
      <footer className="bg-white border-t border-gray-100 py-3 px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-400">
          <p>© 2026 AutoTest Pro. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Version 1.0.0</span>
            <span>•</span>
            <span>Powered by Claude</span>
          </div>
        </div>
      </footer>
    </div>
  );
}