import React from 'react';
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
