import { Wrench, BookOpen, Code, Terminal, Zap, Globe, Shield, FileText, ExternalLink } from 'lucide-react';

const tools = [
  {
    name: 'Device Controller',
    description: 'Control and manage connected mobile devices programmatically',
    icon: Zap,
    status: 'available',
    commands: ['connect', 'disconnect', 'list', 'execute']
  },
  {
    name: 'Test Executor',
    description: 'Execute automated test sequences on connected devices',
    icon: Terminal,
    status: 'available',
    commands: ['run', 'stop', 'pause', 'resume']
  },
  {
    name: 'Screen Capture',
    description: 'Capture screenshots and screen recordings during test runs',
    icon: Globe,
    status: 'available',
    commands: ['screenshot', 'record', 'stream']
  },
  {
    name: 'Log Viewer',
    description: 'Access and analyze device logs in real-time',
    icon: BookOpen,
    status: 'available',
    commands: ['fetch', 'filter', 'export']
  },
  {
    name: 'File Manager',
    description: 'Transfer files between host and connected devices',
    icon: FileText,
    status: 'available',
    commands: ['push', 'pull', 'list', 'delete']
  },
  {
    name: 'Security Scanner',
    description: 'Run security validation tests on mobile applications',
    icon: Shield,
    status: 'beta',
    commands: ['scan', 'report', 'audit']
  },
];

const exampleCode = `// MCP Tool Example: Connect to Device
const { device } = await mcp.connect({
  platform: 'ios',
  udid: '00001234-56789ABC'
});

// Execute Test
const result = await device.runTest({
  name: 'Login Flow',
  sequence: ['open_app', 'enter_credentials', 'submit']
});

console.log(result.status); // 'passed' | 'failed'`;

export default function MCPTools() {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">MCP Tools Guide</h1>
        <p className="text-slate-500 mt-1">Master Control Protocol tools for mobile device automation</p>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 mb-8 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Wrench className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-1">Getting Started with MCP</h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              MCP (Master Control Protocol) enables seamless communication between your test automation system
              and connected mobile devices. Each tool provides specialized capabilities for device control,
              test execution, and result collection.
            </p>
          </div>
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <div key={tool.name} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  tool.status === 'available'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                }`}>
                  {tool.status}
                </span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{tool.name}</h3>
              <p className="text-sm text-slate-500 mb-4">{tool.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {tool.commands.map((cmd) => (
                  <span key={cmd} className="px-2 py-1 bg-slate-100 rounded text-xs font-mono text-slate-600">
                    {cmd}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Code Example */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-slate-500" />
            <h2 className="font-semibold text-slate-900">Usage Example</h2>
          </div>
          <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
            <ExternalLink className="w-4 h-4" />
            View Full Docs
          </button>
        </div>
        <div className="p-5 bg-slate-900 overflow-x-auto">
          <pre className="text-sm font-mono text-slate-300 leading-relaxed">
            <code>{exampleCode}</code>
          </pre>
        </div>
      </div>

      {/* Quick Reference */}
      <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-900 mb-1">Pro Tip</h3>
            <p className="text-sm text-amber-800">
              Chain multiple MCP tool calls together for complex test scenarios. Use the <code className="px-1.5 py-0.5 bg-amber-100 rounded text-xs">batch</code> mode
              to execute parallel test sequences across multiple devices simultaneously.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}