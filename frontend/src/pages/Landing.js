import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Zap, Shield, Database, Rocket, Check, Eye, DollarSign, Users, Package, AlertCircle, RefreshCw, Star } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-12 bg-gradient-to-br from-primary/5 via-white to-accent/5">
        <div className="max-w-7xl mx-auto text-center z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                E-commerce Intelligence Platform
              </span>
            </div>
            <h1 className="font-outfit text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-neutral-900">
              Transform Data Into
              <br />
              <span className="text-primary">Profitable Decisions</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Kama biz-Data gives you real-time visibility into your e-commerce metrics. Track 10 essential KPIs, sync with Google Sheets, and make data-driven decisions that grow your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => navigate('/login')}
                data-testid="get-started-btn"
                className="bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl font-medium px-8 py-6 text-lg rounded-md w-full sm:w-auto"
              >
                Start Free Trial
              </Button>
              <Button 
                onClick={() => navigate('/docs')}
                data-testid="view-docs-btn"
                className="border-2 border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-8 py-6 text-lg rounded-md w-full sm:w-auto"
              >
                Read Documentation
              </Button>
            </div>
            <p className="text-sm text-neutral-500 mt-6">
              30 days free · Then only €20 one-time payment · No subscription
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 md:px-12 bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10</div>
              <div className="text-neutral-600">Key Metrics</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1-Click</div>
              <div className="text-neutral-600">Sheets Sync</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">€20</div>
              <div className="text-neutral-600">Lifetime Access</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-neutral-600">Mobile Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-20 px-4 md:px-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-4">Stop Guessing. Start Knowing.</h2>
            <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
              Most e-commerce businesses are flying blind. Scattered data, outdated reports, and manual updates waste time and money.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white border-2 border-neutral-200 p-8 rounded-xl"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-outfit text-xl font-semibold mb-3 text-secondary">The Problem</h3>
              <ul className="space-y-2 text-neutral-600">
                <li>• Data scattered across multiple platforms</li>
                <li>• Manual spreadsheet updates waste hours daily</li>
                <li>• No real-time visibility into performance</li>
                <li>• Critical metrics buried in complex reports</li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-primary/5 border-2 border-primary p-8 rounded-xl"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-outfit text-xl font-semibold mb-3 text-primary">The Solution</h3>
              <ul className="space-y-2 text-neutral-700">
                <li>• All KPIs unified in one dashboard</li>
                <li>• Automatic sync with Google Sheets</li>
                <li>• Real-time updates every time you refresh</li>
                <li>• 10 essential metrics at your fingertips</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features - All 10 Metrics */}
      <section className="py-20 px-4 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-4">Track What Matters</h2>
            <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
              10 carefully selected metrics that give you complete visibility into your e-commerce operations
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <DollarSign />, title: "Total Sales", description: "Track revenue in real-time with trend indicators" },
              { icon: <Package />, title: "Total Orders", description: "Monitor order volume and fulfillment status" },
              { icon: <AlertCircle />, title: "Failed Orders", description: "Catch and fix issues before they cost you" },
              { icon: <RefreshCw />, title: "Refunds", description: "Track return rates and identify problem products" },
              { icon: <Star />, title: "Customer Satisfaction", description: "Monitor ratings and customer feedback scores" },
              { icon: <DollarSign />, title: "Revenue Per Product", description: "Identify your best performers instantly" },
              { icon: <TrendingUp />, title: "Gross Margin", description: "Understand profitability at a glance" },
              { icon: <DollarSign />, title: "Contribution Margin", description: "Track profit per order after costs" },
              { icon: <Users />, title: "Customer Split", description: "Returning vs new customer breakdown" },
              { icon: <Eye />, title: "Revenue Per Visitor", description: "Measure conversion effectiveness" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white border-2 border-neutral-200 p-6 rounded-xl hover:border-primary hover:shadow-lg transition-all group"
                data-testid={`feature-card-${i}`}
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <div className="text-primary">{feature.icon}</div>
                </div>
                <h3 className="font-outfit text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-neutral-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Sheets Integration */}
      <section className="py-20 px-4 md:px-12 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-6">Sync With Google Sheets</h2>
              <p className="text-neutral-600 text-lg mb-6">
                Already use Google Sheets? Perfect. Connect your spreadsheet and push your dashboard data with one click. No complex setup, no data exports.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-primary mr-3 mt-1" />
                  <span className="text-neutral-700">One-click sync to any Google Sheet</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-primary mr-3 mt-1" />
                  <span className="text-neutral-700">Automatic data formatting</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-primary mr-3 mt-1" />
                  <span className="text-neutral-700">Works with your existing workflows</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-primary mr-3 mt-1" />
                  <span className="text-neutral-700">Secure Google OAuth connection</span>
                </li>
              </ul>
            </div>
            <div className="bg-white border-2 border-neutral-200 rounded-xl p-8 shadow-xl">
              <div className="font-mono text-sm text-neutral-700 space-y-2">
                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded border border-primary/20">
                  <Database className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Connected: Sales Data 2025</span>
                </div>
                <div className="p-4 bg-neutral-50 rounded text-xs">
                  <div className="grid grid-cols-3 gap-2 font-semibold mb-2 pb-2 border-b border-neutral-300">
                    <span>Metric</span>
                    <span>Value</span>
                    <span>Trend</span>
                  </div>
                  <div className="space-y-1">
                    <div className="grid grid-cols-3 gap-2">
                      <span>Sales</span>
                      <span>€125,430</span>
                      <span className="text-primary">↑ 12%</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span>Orders</span>
                      <span>1,847</span>
                      <span className="text-primary">↑ 8%</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span>Margin</span>
                      <span>42.5%</span>
                      <span className="text-primary">↑ 3%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-4">Simple, Honest Pricing</h2>
          <p className="text-neutral-600 text-lg mb-12">
            Try free for 30 days. Love it? Pay once and own it forever.
          </p>

          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-white text-sm font-bold px-4 py-2 rounded-bl-xl">
              ONE-TIME PAYMENT
            </div>
            <div className="mb-6">
              <div className="text-6xl md:text-7xl font-bold text-primary mb-2">€20</div>
              <div className="text-xl text-neutral-600">Lifetime Access · No Subscription</div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 text-left mb-8 max-w-2xl mx-auto">
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>30-day free trial</span>
              </div>
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>All 10 KPI metrics</span>
              </div>
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Google Sheets sync</span>
              </div>
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>API integration</span>
              </div>
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Mobile responsive</span>
              </div>
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Lifetime updates</span>
              </div>
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Step-by-step guide</span>
              </div>
              <div className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>14-day money-back</span>
              </div>
            </div>

            <Button 
              onClick={() => navigate('/login')}
              data-testid="cta-pricing-btn"
              className="bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl font-semibold px-10 py-6 text-lg rounded-md"
            >
              Start Your Free Trial
            </Button>
            <p className="text-sm text-neutral-600 mt-4">
              No credit card required for trial
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-12 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-6">
            Ready to Make Better Decisions?
          </h2>
          <p className="text-neutral-300 mb-8 text-lg">
            Join e-commerce businesses using Kama biz-Data to track their metrics and grow faster.
          </p>
          <Button 
            onClick={() => navigate('/login')}
            data-testid="cta-btn"
            className="bg-primary text-white hover:bg-primary/90 shadow-xl hover:shadow-2xl font-semibold px-10 py-6 text-lg rounded-md"
          >
            Start Free 30-Day Trial
          </Button>
          <p className="text-sm text-neutral-400 mt-4">
            Then only €20 for lifetime access · Available on Gumroad & Etsy
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto text-center text-neutral-500 text-sm">
          <p>© 2025 Kama biz-Data. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
