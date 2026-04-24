import {
  Info,
  Code,
  Heart,
  ExternalLink,
  Link,
  Mail,
  Shield,
  Zap,
  Globe,
  Smartphone
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Execute tests in parallel across multiple devices with optimized performance'
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with encrypted data transmission and privacy protection'
  },
  {
    icon: Globe,
    title: 'Cross-Platform',
    description: 'Support for iOS, Android, and web applications in a single unified platform'
  },
  {
    icon: Smartphone,
    title: 'Device Farm',
    description: 'Connect multiple physical devices or use emulators for comprehensive testing'
  },
];

const techStack = [
  'React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'React Router'
];

const contributors = [
  { name: 'Development Team', role: 'Lead Developers' },
  { name: 'UI/UX Team', role: 'Design & Research' },
  { name: 'QA Team', role: 'Testing & Quality' },
];

export default function About() {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Smartphone className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">AutoTest Pro</h1>
        <p className="text-slate-500">Version 1.0.0</p>
      </div>

      {/* About Description */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-slate-500" />
          About AutoTest Pro
        </h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          AutoTest Pro is a comprehensive mobile device automation testing platform designed for
          QA teams and developers. Our mission is to simplify the process of running automated
          tests across multiple devices, making it faster, easier, and more reliable to ensure
          your applications work perfectly on every device and platform.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Whether you're testing native iOS apps, Android applications, or responsive web interfaces,
          AutoTest Pro provides the tools and infrastructure you need to automate your testing
          workflows and deliver high-quality software with confidence.
        </p>
      </div>

      {/* Features */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="font-semibold text-slate-900 mb-5">Key Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="p-4 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-slate-500" />
          Built With
        </h2>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Contributors */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="font-semibold text-slate-900 mb-4">Contributors</h2>
        <div className="space-y-3">
          {contributors.map((contributor) => (
            <div key={contributor.name} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">{contributor.name}</p>
                <p className="text-sm text-slate-500">{contributor.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
        <h2 className="font-semibold mb-4">Get In Touch</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="#"
            className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <Link className="w-5 h-5" />
            <span className="text-sm font-medium">GitHub</span>
            <ExternalLink className="w-4 h-4 ml-auto opacity-70" />
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span className="text-sm font-medium">Contact</span>
            <ExternalLink className="w-4 h-4 ml-auto opacity-70" />
          </a>
          <a
            href="#"
            className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span className="text-sm font-medium">Website</span>
            <ExternalLink className="w-4 h-4 ml-auto opacity-70" />
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-slate-500 text-sm flex items-center justify-center gap-1.5">
          Made with <Heart className="w-4 h-4 text-red-500" /> by the AutoTest Pro Team
        </p>
        <p className="text-slate-400 text-xs mt-2">
          © 2026 AutoTest Pro. All rights reserved.
        </p>
      </div>
    </div>
  );
}