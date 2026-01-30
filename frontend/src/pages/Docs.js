import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Settings, Database, CheckCircle, Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Docs() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', label: 'Overview', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'step1', label: 'Step 1: Sign Up', icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'step2', label: 'Step 2: API Setup', icon: <Settings className="w-4 h-4" /> },
    { id: 'step3', label: 'Step 3: Google Sheets', icon: <Database className="w-4 h-4" /> },
    { id: 'step4', label: 'Step 4: Using Dashboard', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: <Settings className="w-4 h-4" /> }
  ];

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    setSidebarOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <div className="border-b border-neutral-200 bg-white sticky top-0 z-20 shadow-sm">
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
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-4 md:px-8 lg:px-12 py-8 md:py-12 max-w-4xl">
          {/* Header */}
          <div className="mb-8 md:mb-12">
            <h1 className="font-outfit text-3xl md:text-5xl font-bold mb-4">Getting Started with Kama biz-Data</h1>
            <p className="text-neutral-600 text-base md:text-lg">
              Follow this simple 4-step guide to set up your e-commerce dashboard in under 10 minutes.
            </p>
          </div>

          {/* Overview */}
          <section id="overview" className="scroll-mt-24 mb-12 md:mb-16">
            <div className="bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/20 rounded-xl p-6 md:p-8">
              <h2 className="font-outfit text-2xl md:text-3xl font-bold mb-4">What You'll Set Up</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Your Account</h3>
                    <p className="text-sm text-neutral-700">Secure Google OAuth login</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">API Connection</h3>
                    <p className="text-sm text-neutral-700">Link your e-commerce data</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Google Sheets Sync</h3>
                    <p className="text-sm text-neutral-700">Auto-sync to spreadsheets</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Live Dashboard</h3>
                    <p className="text-sm text-neutral-700">Track 10 key metrics</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Step 1: Sign Up */}
          <section id="step1" className="scroll-mt-24 mb-12 md:mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg md:text-xl">
                1
              </div>
              <h2 className="font-outfit text-2xl md:text-3xl font-bold">Create Your Account</h2>
            </div>

            <div className="space-y-4 text-neutral-700">
              <p className="text-base md:text-lg">Getting started is easy and secure with Google authentication.</p>

              <div className="bg-white border-2 border-neutral-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">1</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Visit the Landing Page</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Go to Kama biz-Data homepage and click <strong>"Start Free Trial"</strong> or <strong>"Get Started"</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">2</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Sign In with Google</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Click <strong>"Continue with Google"</strong>. Your credentials stay with Google - we never see your password.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">3</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Grant Permissions</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Select your Google account and approve access. You'll be redirected to your dashboard.
                    </p>
                  </div>
                </div>

                <div className="bg-primary/10 border-l-4 border-primary rounded-lg p-4">
                  <p className="text-sm font-medium text-primary">
                    ✓ Your 30-day free trial starts immediately. No credit card required!
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Step 2: API Setup */}
          <section id="step2" className="scroll-mt-24 mb-12 md:mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg md:text-xl">
                2
              </div>
              <h2 className="font-outfit text-2xl md:text-3xl font-bold">Connect Your API</h2>
            </div>

            <div className="space-y-4 text-neutral-700">
              <p className="text-base md:text-lg">Link your e-commerce platform to start tracking real data.</p>

              <div className="bg-white border-2 border-neutral-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-accent font-semibold text-sm">1</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Navigate to API Settings</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      In your dashboard, click <strong>"API"</strong> in the top navigation bar.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-accent font-semibold text-sm">2</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Enter Configuration Details</h3>
                    <div className="space-y-3 mt-3">
                      <div className="bg-neutral-50 p-3 rounded-lg">
                        <p className="text-xs text-neutral-500 mb-1">Configuration Name</p>
                        <p className="text-sm font-mono">My E-commerce Store</p>
                      </div>
                      <div className="bg-neutral-50 p-3 rounded-lg">
                        <p className="text-xs text-neutral-500 mb-1">Base URL</p>
                        <p className="text-sm font-mono">https://api.mystore.com</p>
                      </div>
                      <div className="bg-neutral-50 p-3 rounded-lg">
                        <p className="text-xs text-neutral-500 mb-1">Sales Endpoint</p>
                        <p className="text-sm font-mono">/api/sales</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-accent font-semibold text-sm">3</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Add Authentication (If Required)</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      If your API requires authentication, add headers like API keys or Bearer tokens.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-accent font-semibold text-sm">4</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Save Configuration</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Click <strong>"Save Configuration"</strong>. Your dashboard will now show real-time data!
                    </p>
                  </div>
                </div>

                <div className="bg-neutral-900 rounded-lg p-4">
                  <p className="text-xs text-neutral-400 mb-2">Expected API Response Format:</p>
                  <pre className="text-xs text-neutral-200 overflow-x-auto">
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

          {/* Step 3: Google Sheets */}
          <section id="step3" className="scroll-mt-24 mb-12 md:mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg md:text-xl">
                3
              </div>
              <h2 className="font-outfit text-2xl md:text-3xl font-bold">Set Up Google Sheets Sync</h2>
            </div>

            <div className="space-y-4 text-neutral-700">
              <p className="text-base md:text-lg">Automatically push your dashboard data to Google Sheets.</p>

              <div className="bg-white border-2 border-neutral-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">1</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Create or Open a Google Sheet</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Go to Google Sheets and create a new spreadsheet or open an existing one.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">2</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Copy Your Spreadsheet ID</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Look at your Google Sheets URL. Copy the ID between <code className="bg-neutral-100 px-1 py-0.5 rounded text-xs">/d/</code> and <code className="bg-neutral-100 px-1 py-0.5 rounded text-xs">/edit</code>
                    </p>
                    <div className="bg-neutral-50 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                      docs.google.com/spreadsheets/d/<span className="bg-primary/20 text-primary px-1">YOUR_ID_HERE</span>/edit
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">3</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Connect in Dashboard</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Click <strong>"Sheets"</strong> → <strong>"New Connection"</strong> → Paste your Spreadsheet ID → Click <strong>"Connect"</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">4</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Sync Your Data</h3>
                    <p className="text-sm text-neutral-600 mb-3">
                      Click <strong>"Sync Now"</strong> to push your KPIs to the sheet. Data updates from cell A1.
                    </p>
                  </div>
                </div>

                <div className="bg-primary/10 border-l-4 border-primary rounded-lg p-4">
                  <p className="text-sm font-medium text-primary">
                    💡 Pro Tip: Sync once daily to keep your sheets updated without overwhelming your API.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Step 4: Using Dashboard */}
          <section id="step4" className="scroll-mt-24 mb-12 md:mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg md:text-xl">
                4
              </div>
              <h2 className="font-outfit text-2xl md:text-3xl font-bold">Understanding Your Dashboard</h2>
            </div>

            <div className="space-y-6 text-neutral-700">
              <p className="text-base md:text-lg">Your dashboard displays 10 essential e-commerce KPIs.</p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'Total Sales (EUR)', desc: 'Your total revenue in Euros' },
                  { name: 'Total Orders', desc: 'Complete count of all orders' },
                  { name: 'Failed Orders', desc: 'Orders that failed (red alert)' },
                  { name: 'Refunds', desc: 'Number of refunded transactions' },
                  { name: 'Customer Satisfaction', desc: 'Average rating (1-5 stars)' },
                  { name: 'Revenue Per Product', desc: 'Average revenue per item' },
                  { name: 'Gross Margin', desc: 'Profitability percentage' },
                  { name: 'Contribution Margin', desc: 'Profit per order after costs' },
                  { name: 'Customer Split', desc: 'Returning vs new customers' },
                  { name: 'Revenue Per Visitor', desc: 'Conversion effectiveness' }
                ].map((kpi, i) => (
                  <div key={i} className="bg-white border-2 border-neutral-200 rounded-lg p-4 hover:border-primary transition-colors">
                    <h3 className="font-semibold mb-1 text-sm">{kpi.name}</h3>
                    <p className="text-xs text-neutral-600">{kpi.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white border-2 border-neutral-200 rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-primary" />
                  Charts & Visualizations
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Sales Trend:</strong> 7-day line chart showing revenue patterns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Customer Distribution:</strong> Pie chart of returning vs new customers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Revenue by Product:</strong> Bar chart identifying top performers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Recent Transactions:</strong> Live table with status indicators</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting" className="scroll-mt-24 mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-8 h-8 text-secondary" />
              <h2 className="font-outfit text-2xl md:text-3xl font-bold">Troubleshooting</h2>
            </div>

            <div className="space-y-4">
              <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                <h3 className="font-semibold mb-2">API Connection Failed</h3>
                <ul className="text-sm space-y-1 ml-4 list-disc text-neutral-600">
                  <li>Verify base URL is correct (must start with https://)</li>
                  <li>Check endpoint paths match your API documentation</li>
                  <li>Ensure authentication headers are properly configured</li>
                  <li>Test your API with Postman before connecting</li>
                </ul>
              </div>

              <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Google Sheets Not Syncing</h3>
                <ul className="text-sm space-y-1 ml-4 list-disc text-neutral-600">
                  <li>Double-check Spreadsheet ID is copied correctly</li>
                  <li>Ensure sheet tab name matches exactly (case-sensitive)</li>
                  <li>Verify you have edit permissions on the sheet</li>
                  <li>Make sure sheet cells A1 onwards are not protected</li>
                </ul>
              </div>

              <div className="bg-white border-2 border-neutral-200 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Dashboard Shows No Data</h3>
                <ul className="text-sm space-y-1 ml-4 list-disc text-neutral-600">
                  <li>Complete API configuration in Step 2</li>
                  <li>Verify API returns data in expected JSON format</li>
                  <li>Check browser console (F12) for error messages</li>
                  <li>Refresh page to reload dashboard</li>
                </ul>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="p-6 md:p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl text-center border-2 border-primary/20">
            <h3 className="font-outfit text-xl md:text-2xl font-bold mb-3">Ready to Start?</h3>
            <p className="text-neutral-600 mb-6 text-sm md:text-base">
              30-day free trial, then only €20 one-time for lifetime access
            </p>
            <Button
              onClick={() => navigate('/login')}
              className="bg-primary text-white hover:bg-primary/90 px-8 py-3 rounded-md font-semibold"
            >
              Start Your Free Trial
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
