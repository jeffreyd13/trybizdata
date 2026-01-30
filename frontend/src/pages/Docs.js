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
                  Welcome to Kama biz-Data! This comprehensive CRM solution helps you track e-commerce KPIs 
                  in real-time with seamless Google Sheets integration.
                </p>

                <h3 className="font-outfit text-xl md:text-2xl font-medium text-neutral-900 mt-6 mb-3">Quick Setup (5 Minutes)</h3>
                <ol className="list-decimal list-inside space-y-2 ml-2 md:ml-4 text-sm md:text-base">
                  <li>Sign in with your Google account</li>
                  <li>Configure your REST API endpoints</li>
                  <li>Connect your Google Sheet</li>
                  <li>Start tracking your business metrics</li>
                </ol>

                <div className="bg-primary/10 border-l-4 border-primary rounded-lg p-4 mt-6">
                  <p className="text-sm md:text-base flex items-start gap-2">
                    <Video className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Video Tutorial:</strong> Watch our comprehensive video series for a complete walkthrough.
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
                  Kama biz-Data works with any REST API that provides your e-commerce data. 
                  Configure your endpoints to start syncing data automatically.
                </p>

                <h3 className="font-outfit text-xl md:text-2xl font-medium text-neutral-900 mt-6 mb-3">Configuration Steps</h3>
                
                <div className="space-y-3">
                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">1. Navigate to API Configuration</h4>
                    <p className="text-sm text-neutral-600">Click the "API" button in your dashboard header</p>
                  </div>

                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">2. Add Base URL</h4>
                    <p className="text-sm text-neutral-600 mb-2">Enter your API's base URL</p>
                    <code className="block font-mono bg-neutral-100 px-3 py-2 rounded text-xs md:text-sm overflow-x-auto">
                      https://api.mystore.com
                    </code>
                  </div>

                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">3. Expected Response Format</h4>
                    <pre className="bg-neutral-900 text-white p-3 md:p-4 rounded text-xs overflow-x-auto">
{`{
  "total_sales": 125430.50,
  "total_orders": 1847,
  "failed_orders": 23,
  "refunds": 12,
  "customer_satisfaction": 4.7,
  "revenue_per_product": 67.95,
  "gross_margin": 42.5
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Google Sheets Integration */}
            <section id="sheets-integration" data-testid="sheets-integration-section" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <Database className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                <h2 className="font-outfit text-2xl md:text-3xl font-semibold">Google Sheets Integration</h2>
              </div>
              
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p className="text-base md:text-lg">
                  Sync your dashboard data directly to Google Sheets for further analysis, reporting, 
                  or integration with other tools.
                </p>

                <h3 className="font-outfit text-xl md:text-2xl font-medium text-neutral-900 mt-6 mb-3">Setup Instructions</h3>
                
                <div className="space-y-3">
                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">Step 1: Create Google Sheet</h4>
                    <p className="text-sm text-neutral-600">Create a new spreadsheet or open an existing one</p>
                  </div>

                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">Step 2: Get Spreadsheet ID</h4>
                    <p className="text-sm text-neutral-600 mb-2">Copy the ID from your sheet's URL:</p>
                    <code className="block font-mono text-xs bg-neutral-100 px-3 py-2 rounded overflow-x-auto">
                      docs.google.com/spreadsheets/d/<span className="text-primary font-bold">SPREADSHEET_ID</span>/edit
                    </code>
                  </div>

                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">Step 3: Connect & Sync</h4>
                    <p className="text-sm text-neutral-600">
                      Click "Sheets" in dashboard → "New Connection" → Paste ID → "Sync Now"
                    </p>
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
              
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p className="text-base md:text-lg">
                  Your dashboard provides real-time visibility into 10 key e-commerce metrics with 
                  beautiful visualizations and actionable insights.
                </p>

                <h3 className="font-outfit text-xl md:text-2xl font-medium text-neutral-900 mt-6 mb-3">Key Metrics</h3>
                
                <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
                  {[
                    { name: 'Total Sales (EUR)', desc: 'Total revenue across all orders', color: 'primary' },
                    { name: 'Total Orders', desc: 'Complete count of orders', color: 'accent' },
                    { name: 'Failed Orders', desc: 'Orders that failed processing', color: 'secondary' },
                    { name: 'Refunds', desc: 'Number of refunded transactions', color: 'neutral' },
                    { name: 'Customer Satisfaction', desc: 'Average rating from feedback', color: 'primary' },
                    { name: 'Revenue Per Product', desc: 'Average revenue per item', color: 'primary' },
                    { name: 'Gross Margin', desc: 'Profitability percentage', color: 'primary' },
                    { name: 'Contribution Margin', desc: 'Profit per order after costs', color: 'accent' },
                    { name: 'Customer Split', desc: 'Returning vs new customers', color: 'accent' },
                    { name: 'Revenue Per Visitor', desc: 'Conversion effectiveness', color: 'primary' }
                  ].map((metric, i) => (
                    <div key={i} className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                      <h4 className={`font-medium mb-1 text-sm md:text-base text-${metric.color}`}>{metric.name}</h4>
                      <p className="text-xs md:text-sm text-neutral-600">{metric.desc}</p>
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
              
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <div className="space-y-3 md:space-y-4">
                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">API Connection Failed</h4>
                    <ul className="text-xs md:text-sm space-y-1 ml-4 list-disc text-neutral-600">
                      <li>Verify your base URL is correct and accessible</li>
                      <li>Check that endpoints return expected JSON format</li>
                      <li>Ensure authentication headers are configured</li>
                      <li>Test API using tools like Postman</li>
                    </ul>
                  </div>

                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">Google Sheets Sync Failed</h4>
                    <ul className="text-xs md:text-sm space-y-1 ml-4 list-disc text-neutral-600">
                      <li>Verify Spreadsheet ID is correct</li>
                      <li>Ensure sheet name matches exactly (case-sensitive)</li>
                      <li>Check you have edit permissions</li>
                      <li>Make sure sheet isn't protected</li>
                    </ul>
                  </div>

                  <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                    <h4 className="font-medium mb-2 text-sm md:text-base">Mobile Display Issues</h4>
                    <ul className="text-xs md:text-sm space-y-1 ml-4 list-disc text-neutral-600">
                      <li>Dashboard is fully responsive on all devices</li>
                      <li>Use hamburger menu for navigation on mobile</li>
                      <li>Charts adapt automatically to screen size</li>
                      <li>Scroll horizontally for transaction tables</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-primary/10 border-l-4 border-primary rounded-lg p-4 mt-6">
                  <p className="text-sm md:text-base">
                    <strong>Still having issues?</strong> Check our video tutorials or contact support with 
                    details about your setup and error messages.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 md:mt-16 p-6 md:p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl text-center border-2 border-primary/20">
            <h3 className="font-outfit text-xl md:text-2xl font-bold mb-3">Ready to Get Started?</h3>
            <p className="text-neutral-600 mb-6 text-sm md:text-base">
              Start your 30-day free trial and see the difference real-time data makes
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => navigate('/login')}
                className="bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md font-semibold"
              >
                Start Free Trial
              </Button>
              <Button
                onClick={() => navigate('/video-tutorial')}
                className="border-2 border-primary bg-white hover:bg-primary/5 text-primary px-6 py-3 rounded-md font-semibold"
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
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Video, FileText, Settings, Database, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Docs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-50">
      {/* Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative z-10 p-6 md:p-12">
        <div className="max-w-5xl mx-auto">
          <Button
            onClick={() => navigate(-1)}
            data-testid="back-btn"
            className="mb-6 border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-4 py-2 rounded-md"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden">
            <div className="p-8 border-b border-neutral-800">
              <h1 className="font-outfit text-4xl font-bold mb-2">Documentation</h1>
              <p className="text-neutral-400">Complete guide to setup and use BizData Dashboard</p>
            </div>

            <div className="grid md:grid-cols-4 divide-x divide-neutral-800">
              {/* Sidebar */}
              <div className="p-6 bg-neutral-950/50 space-y-2">
                <a href="#getting-started" className="block px-3 py-2 rounded text-sm hover:bg-neutral-800 transition-colors text-primary">
                  Getting Started
                </a>
                <a href="#api-setup" className="block px-3 py-2 rounded text-sm hover:bg-neutral-800 transition-colors">
                  API Setup
                </a>
                <a href="#sheets-integration" className="block px-3 py-2 rounded text-sm hover:bg-neutral-800 transition-colors">
                  Google Sheets Integration
                </a>
                <a href="#dashboard-guide" className="block px-3 py-2 rounded text-sm hover:bg-neutral-800 transition-colors">
                  Dashboard Guide
                </a>
                <a href="#troubleshooting" className="block px-3 py-2 rounded text-sm hover:bg-neutral-800 transition-colors">
                  Troubleshooting
                </a>
              </div>

              {/* Content */}
              <div className="md:col-span-3 p-8 space-y-12">
                {/* Getting Started */}
                <section id="getting-started" data-testid="getting-started-section">
                  <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                    <h2 className="font-outfit text-2xl font-semibold">Getting Started</h2>
                  </div>
                  
                  <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <p>
                      Welcome to BizData Dashboard! This comprehensive CRM solution helps you track e-commerce KPIs 
                      in real-time with seamless Google Sheets integration.
                    </p>

                    <h3 className="font-outfit text-xl font-medium text-neutral-50 mt-6 mb-3">Quick Setup (5 Minutes)</h3>
                    <ol className="list-decimal list-inside space-y-2 ml-4">
                      <li>Sign in with your Google account</li>
                      <li>Configure your REST API endpoints</li>
                      <li>Connect your Google Sheet</li>
                      <li>Start tracking your business metrics</li>
                    </ol>

                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-6">
                      <p className="text-sm flex items-start gap-2">
                        <Video className="w-5 h-5 mt-0.5 flex-shrink-0" />
                        <span>
                          <strong>Video Tutorial:</strong> Watch our 10-minute setup video for a complete walkthrough of all features.
                        </span>
                      </p>
                    </div>
                  </div>
                </section>

                {/* API Setup */}
                <section id="api-setup" data-testid="api-setup-section">
                  <div className="flex items-center gap-3 mb-4">
                    <Settings className="w-6 h-6 text-accent" />
                    <h2 className="font-outfit text-2xl font-semibold">API Setup</h2>
                  </div>
                  
                  <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <p>
                      BizData Dashboard works with any REST API that provides your e-commerce data. 
                      Configure your endpoints to start syncing data automatically.
                    </p>

                    <h3 className="font-outfit text-xl font-medium text-neutral-50 mt-6 mb-3">Configuration Steps</h3>
                    
                    <div className="space-y-3">
                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">1. Navigate to API Configuration</h4>
                        <p className="text-sm">Click the "API" button in your dashboard header</p>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">2. Add Base URL</h4>
                        <p className="text-sm mb-2">Enter your API's base URL (e.g., <code className="font-mono bg-neutral-900 px-2 py-1 rounded">https://api.mystore.com</code>)</p>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">3. Configure Endpoints</h4>
                        <p className="text-sm mb-2">Define your API endpoints:</p>
                        <ul className="text-sm space-y-1 ml-4">
                          <li>• <strong>Sales Endpoint:</strong> Returns total sales and revenue data</li>
                          <li>• <strong>Orders Endpoint:</strong> Returns order counts and status</li>
                          <li>• <strong>Customers Endpoint:</strong> Returns customer satisfaction metrics</li>
                        </ul>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">4. Expected API Response Format</h4>
                        <pre className="bg-neutral-900 p-3 rounded text-xs font-mono overflow-x-auto mt-2">
{`{
  "total_sales": 125430.50,
  "total_orders": 1847,
  "failed_orders": 23,
  "refunds": 12,
  "customer_satisfaction": 4.7
}`}
                        </pre>
                      </div>
                    </div>

                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mt-6">
                      <p className="text-sm">
                        <strong>Authentication:</strong> If your API requires authentication headers (API keys, Bearer tokens), 
                        you can add them in the headers section of the configuration form.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Google Sheets Integration */}
                <section id="sheets-integration" data-testid="sheets-integration-section">
                  <div className="flex items-center gap-3 mb-4">
                    <Database className="w-6 h-6 text-primary" />
                    <h2 className="font-outfit text-2xl font-semibold">Google Sheets Integration</h2>
                  </div>
                  
                  <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <p>
                      Sync your dashboard data directly to Google Sheets for further analysis, reporting, 
                      or integration with other tools.
                    </p>

                    <h3 className="font-outfit text-xl font-medium text-neutral-50 mt-6 mb-3">Setup Instructions</h3>
                    
                    <div className="space-y-3">
                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">Step 1: Create or Open a Google Sheet</h4>
                        <p className="text-sm">Go to Google Sheets and create a new spreadsheet or open an existing one</p>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">Step 2: Get the Spreadsheet ID</h4>
                        <p className="text-sm mb-2">Copy the ID from your sheet's URL:</p>
                        <code className="font-mono text-xs bg-neutral-900 px-2 py-1 rounded block">
                          docs.google.com/spreadsheets/d/<span className="text-primary">1BxiMVs0XRA5nFMd...</span>/edit
                        </code>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">Step 3: Connect in Dashboard</h4>
                        <p className="text-sm">
                          Click "Sheets" in your dashboard, then "New Connection", and paste your Spreadsheet ID
                        </p>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">Step 4: Sync Data</h4>
                        <p className="text-sm">
                          Click "Sync Now" to push your current KPIs to the sheet. Data will be written starting at cell A1.
                        </p>
                      </div>
                    </div>

                    <h3 className="font-outfit text-xl font-medium text-neutral-50 mt-8 mb-3">Data Structure</h3>
                    <p>Your synced data will appear in this format:</p>
                    <div className="overflow-x-auto mt-3">
                      <table className="w-full text-sm border border-neutral-800">
                        <thead className="bg-neutral-950">
                          <tr>
                            <th className="border border-neutral-800 px-3 py-2 text-left">Total Sales (EUR)</th>
                            <th className="border border-neutral-800 px-3 py-2 text-left">Total Orders</th>
                            <th className="border border-neutral-800 px-3 py-2 text-left">Failed Orders</th>
                            <th className="border border-neutral-800 px-3 py-2 text-left">Refunds</th>
                            <th className="border border-neutral-800 px-3 py-2 text-left">Satisfaction</th>
                            <th className="border border-neutral-800 px-3 py-2 text-left">Last Updated</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-neutral-800 px-3 py-2 font-mono">125430.50</td>
                            <td className="border border-neutral-800 px-3 py-2 font-mono">1847</td>
                            <td className="border border-neutral-800 px-3 py-2 font-mono">23</td>
                            <td className="border border-neutral-800 px-3 py-2 font-mono">12</td>
                            <td className="border border-neutral-800 px-3 py-2 font-mono">4.7</td>
                            <td className="border border-neutral-800 px-3 py-2 font-mono text-xs">2025-01-07T10:30:00Z</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>

                {/* Dashboard Guide */}
                <section id="dashboard-guide" data-testid="dashboard-guide-section">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                    <h2 className="font-outfit text-2xl font-semibold">Dashboard Guide</h2>
                  </div>
                  
                  <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <p>
                      Your dashboard provides real-time visibility into key e-commerce metrics with 
                      beautiful visualizations and actionable insights.
                    </p>

                    <h3 className="font-outfit text-xl font-medium text-neutral-50 mt-6 mb-3">Key Metrics</h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-neutral-950 border border-primary/20 rounded-lg p-4">
                        <h4 className="font-medium text-primary mb-2">Total Sales (EUR)</h4>
                        <p className="text-sm">Total revenue across all orders in Euros</p>
                      </div>

                      <div className="bg-neutral-950 border border-accent/20 rounded-lg p-4">
                        <h4 className="font-medium text-accent mb-2">Total Orders</h4>
                        <p className="text-sm">Complete count of all orders placed</p>
                      </div>

                      <div className="bg-neutral-950 border border-secondary/20 rounded-lg p-4">
                        <h4 className="font-medium text-secondary mb-2">Failed Orders</h4>
                        <p className="text-sm">Orders that failed processing or payment</p>
                      </div>

                      <div className="bg-neutral-950 border border-secondary/20 rounded-lg p-4">
                        <h4 className="font-medium text-secondary mb-2">Refunds</h4>
                        <p className="text-sm">Total number of refunded transactions</p>
                      </div>

                      <div className="bg-neutral-950 border border-primary/20 rounded-lg p-4">
                        <h4 className="font-medium text-primary mb-2">Customer Satisfaction</h4>
                        <p className="text-sm">Average rating from customer feedback</p>
                      </div>
                    </div>

                    <h3 className="font-outfit text-xl font-medium text-neutral-50 mt-8 mb-3">Charts & Visualizations</h3>
                    <ul className="space-y-2 ml-4">
                      <li>• <strong>Sales Trend:</strong> 7-day line chart showing sales performance</li>
                      <li>• <strong>Orders Distribution:</strong> Bar chart of daily order volumes</li>
                      <li>• <strong>Recent Transactions:</strong> Live table of latest transactions with status indicators</li>
                    </ul>
                  </div>
                </section>

                {/* Troubleshooting */}
                <section id="troubleshooting" data-testid="troubleshooting-section">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText className="w-6 h-6 text-secondary" />
                    <h2 className="font-outfit text-2xl font-semibold">Troubleshooting</h2>
                  </div>
                  
                  <div className="space-y-4 text-neutral-300 leading-relaxed">
                    <div className="space-y-4">
                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">API Connection Failed</h4>
                        <ul className="text-sm space-y-1 ml-4">
                          <li>• Verify your base URL is correct and accessible</li>
                          <li>• Check that your API endpoints return the expected JSON format</li>
                          <li>• Ensure authentication headers are properly configured</li>
                          <li>• Test your API directly using tools like Postman or curl</li>
                        </ul>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">Google Sheets Sync Failed</h4>
                        <ul className="text-sm space-y-1 ml-4">
                          <li>• Verify the Spreadsheet ID is correct</li>
                          <li>• Ensure the sheet name matches exactly (case-sensitive)</li>
                          <li>• Check that you have edit permissions on the sheet</li>
                          <li>• Make sure the sheet is not protected or locked</li>
                        </ul>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">Dashboard Shows No Data</h4>
                        <ul className="text-sm space-y-1 ml-4">
                          <li>• Configure your API endpoints in the API Configuration page</li>
                          <li>• Verify your API is returning data in the correct format</li>
                          <li>• Check browser console for any error messages</li>
                          <li>• Try refreshing the page to reload data</li>
                        </ul>
                      </div>

                      <div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
                        <h4 className="font-medium mb-2">Authentication Issues</h4>
                        <ul className="text-sm space-y-1 ml-4">
                          <li>• Clear browser cookies and try logging in again</li>
                          <li>• Make sure you're using a Google account</li>
                          <li>• Check if third-party cookies are enabled in your browser</li>
                          <li>• Try using an incognito/private browsing window</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-6">
                      <p className="text-sm">
                        <strong>Still having issues?</strong> Contact support with details about your setup and 
                        the specific error messages you're seeing.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
