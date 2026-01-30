import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Video, FileText, Settings, Database, Zap, Menu, X } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Docs() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('getting-started');

  const sections = [
    { id: 'getting-started', label: 'Getting Started', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'api-setup', label: 'API Setup', icon: <Settings className="w-4 h-4" /> },
    { id: 'sheets-integration', label: 'Google Sheets', icon: <Database className="w-4 h-4" /> },
    { id: 'dashboard-guide', label: 'Dashboard Guide', icon: <Zap className="w-4 h-4" /> },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: <FileText className="w-4 h-4" /> }
  ];

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    setSidebarOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <div className="border-b border-neutral-200 bg-white sticky top-0 z-20">
        <div className="px-4 md:px-6 py-4 flex items-center justify-between">
          <Button
            onClick={() => navigate(-1)}
            data-testid="back-btn"
            className="border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-neutral-100 rounded-md"
            data-testid="mobile-menu-toggle"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed lg:sticky top-[73px] h-[calc(100vh-73px)] bg-white border-r border-neutral-200 z-40
          transition-transform duration-300 lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          w-64 overflow-y-auto
        `}>
          <div className="p-4 md:p-6 space-y-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleSectionClick(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeSection === section.id
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-neutral-700 hover:bg-neutral-100'
                }`}
                data-testid={`nav-${section.id}`}
              >
                {section.icon}
                <span className="text-sm">{section.label}</span>
              </button>
            ))}

            <div className="pt-4 mt-4 border-t border-neutral-200">
              <button
                onClick={() => {
                  navigate('/video-tutorial');
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors text-primary hover:bg-primary/5 font-medium"
                data-testid="video-tutorial-link"
              >
                <Video className="w-4 h-4" />
                <span className="text-sm">Video Tutorials</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-4 md:px-8 lg:px-12 py-8 md:py-12 max-w-4xl">
          <div className="bg-white rounded-xl mb-8">
            <h1 className="font-outfit text-3xl md:text-4xl font-bold mb-3">Documentation</h1>
            <p className="text-neutral-600 text-base md:text-lg">Complete guide to setup and use Kama biz-Data</p>
          </div>

          <div className="space-y-12 md:space-y-16">
            {/* Getting Started */}
            <section id="getting-started" data-testid="getting-started-section" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                <h2 className="font-outfit text-2xl md:text-3xl font-semibold">Getting Started</h2>
              </div>
              
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p className="text-base md:text-lg">
                  Welcome to Kama biz-Data! Track your e-commerce KPIs in real-time with seamless Google Sheets integration.
                </p>

                <h3 className="font-outfit text-xl md:text-2xl font-medium text-neutral-900 mt-6 mb-3">Quick Setup (5 Minutes)</h3>
                <ol className="list-decimal list-inside space-y-2 ml-2 md:ml-4 text-sm md:text-base">
                  <li>Sign in with your Google account</li>
                  <li>Configure your REST API endpoints</li>
                  <li>Connect your Google Sheet</li>
                  <li>Start tracking your metrics</li>
                </ol>

                <div className="bg-primary/10 border-l-4 border-primary rounded-lg p-4 mt-6">
                  <p className="text-sm md:text-base flex items-start gap-2">
                    <Video className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Video Tutorial:</strong> Watch our comprehensive video series.
                      <button
                        onClick={() => navigate('/video-tutorial')}
                        className="text-primary hover:underline ml-2 font-semibold"
                      >
                        Watch Now →
                      </button>
                    </span>
                  </p>
                </div>
              </div>
            </section>

            {/* API Setup */}
            <section id="api-setup" data-testid="api-setup-section" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="w-6 h-6 md:w-7 md:h-7 text-accent" />
                <h2 className="font-outfit text-2xl md:text-3xl font-semibold">API Setup</h2>
              </div>
              
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p className="text-base md:text-lg">
                  Works with any REST API. Configure your endpoints to start syncing data automatically.
                </p>

                <div className="space-y-3 mt-6">
                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">Expected Response Format</h4>
                    <pre className="bg-neutral-900 text-white p-3 rounded text-xs overflow-x-auto">
{`{
  "total_sales": 125430.50,
  "total_orders": 1847,
  "revenue_per_product": 67.95,
  "gross_margin": 42.5
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Google Sheets */}
            <section id="sheets-integration" data-testid="sheets-integration-section" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <Database className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                <h2 className="font-outfit text-2xl md:text-3xl font-semibold">Google Sheets Integration</h2>
              </div>
              
              <div className="space-y-4 text-neutral-700">
                <p className="text-base md:text-lg">Sync your dashboard data to Google Sheets with one click.</p>
                
                <div className="space-y-3">
                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">Get Spreadsheet ID</h4>
                    <code className="block font-mono text-xs bg-neutral-100 px-3 py-2 rounded overflow-x-auto">
                      docs.google.com/spreadsheets/d/<span className="text-primary">ID</span>/edit
                    </code>
                  </div>
                </div>
              </div>
            </section>

            {/* Dashboard Guide */}
            <section id="dashboard-guide" data-testid="dashboard-guide-section" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                <h2 className="font-outfit text-2xl md:text-3xl font-semibold">Dashboard Guide</h2>
              </div>
              
              <div className="space-y-4">
                <p className="text-base md:text-lg">Track 10 key metrics with beautiful visualizations.</p>
                
                <div className="grid sm:grid-cols-2 gap-3">
                  {['Total Sales', 'Orders', 'Revenue/Product', 'Gross Margin', 'Customer Split', 'Revenue/Visitor'].map((m, i) => (
                    <div key={i} className="bg-white border-2 border-neutral-200 rounded-lg p-3">
                      <h4 className="font-medium text-sm">{m}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting" data-testid="troubleshooting-section" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 md:w-7 md:h-7 text-secondary" />
                <h2 className="font-outfit text-2xl md:text-3xl font-semibold">Troubleshooting</h2>
              </div>
              
              <div className="space-y-3">
                <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                  <h4 className="font-medium mb-2 text-sm md:text-base">API Connection Failed</h4>
                  <ul className="text-xs md:text-sm space-y-1 ml-4 list-disc text-neutral-600">
                    <li>Verify base URL is correct</li>
                    <li>Check API returns JSON format</li>
                    <li>Test with Postman</li>
                  </ul>
                </div>

                <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                  <h4 className="font-medium mb-2 text-sm md:text-base">Mobile Issues</h4>
                  <ul className="text-xs md:text-sm space-y-1 ml-4 list-disc text-neutral-600">
                    <li>Fully responsive on all devices</li>
                    <li>Use hamburger menu on mobile</li>
                    <li>Charts adapt to screen size</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* CTA */}
          <div className="mt-12 p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl text-center border-2 border-primary/20">
            <h3 className="font-outfit text-xl md:text-2xl font-bold mb-3">Ready to Get Started?</h3>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => navigate('/login')}
                className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md"
              >
                Start Free Trial
              </Button>
              <Button
                onClick={() => navigate('/video-tutorial')}
                className="border-2 border-primary bg-white hover:bg-primary/5 text-primary px-6 py-3 rounded-md"
              >
                Watch Tutorials
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
