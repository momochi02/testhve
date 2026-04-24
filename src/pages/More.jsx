import {
  MoreHorizontal,
  FileText,
  BarChart3,
  Download,
  HelpCircle,
  MessageSquare,
  Settings,
  Palette,
  Keyboard,
  Cloud,
  Database,
  Terminal,
  Book,
  LifeBuoy,
  ChevronRight
} from 'lucide-react';

const menuItems = [
  {
    category: 'Reports & Analytics',
    items: [
      { icon: BarChart3, label: 'Test Reports', description: 'View detailed test execution reports' },
      { icon: FileText, label: 'Export Data', description: 'Export test results in various formats' },
      { icon: Download, label: 'Download Logs', description: 'Download system and test logs' },
    ]
  },
  {
    category: 'Resources',
    items: [
      { icon: Book, label: 'Documentation', description: 'Complete documentation and guides' },
      { icon: HelpCircle, label: 'Help Center', description: 'FAQs and troubleshooting guides' },
      { icon: MessageSquare, label: 'Feedback', description: 'Send feedback and suggestions' },
    ]
  },
  {
    category: 'System',
    items: [
      { icon: Database, label: 'Data Management', description: 'Manage stored data and cache' },
      { icon: Cloud, label: 'Cloud Sync', description: 'Configure cloud synchronization' },
      { icon: Terminal, label: 'Developer Console', description: 'Access developer tools' },
    ]
  },
  {
    category: 'Preferences',
    items: [
      { icon: Palette, label: 'Appearance', description: 'Customize look and feel' },
      { icon: Keyboard, label: 'Keyboard Shortcuts', description: 'View and customize shortcuts' },
      { icon: Settings, label: 'Preferences', description: 'Application preferences' },
    ]
  },
];

export default function More() {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">More</h1>
        <p className="text-slate-500 mt-1">Additional tools and settings</p>
      </div>

      {/* Menu Grid */}
      <div className="space-y-6">
        {menuItems.map((section) => (
          <div key={section.category}>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              {section.category}
            </h2>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              {section.items.map((item, index) => {
                const Icon = item.icon;
                const isLast = index === section.items.length - 1;
                return (
                  <button
                    key={item.label}
                    className={`w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors text-left ${
                      !isLast ? 'border-b border-slate-100' : ''
                    }`}
                  >
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900">{item.label}</h3>
                      <p className="text-sm text-slate-500">{item.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="mt-8 p-5 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900">Quick Links</h3>
          <LifeBuoy className="w-5 h-5 text-slate-400" />
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors">
            API Documentation
          </a>
          <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors">
            Status Page
          </a>
          <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors">
            Changelog
          </a>
          <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors">
            Release Notes
          </a>
          <a href="#" className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors">
            Community
          </a>
        </div>
      </div>

      {/* Version Info */}
      <div className="mt-6 text-center text-sm text-slate-400">
        <p>AutoTest Pro v1.0.0</p>
        <p className="mt-1">Build 2026.04.24</p>
      </div>
    </div>
  );
}