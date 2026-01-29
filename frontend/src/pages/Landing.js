import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Zap, Shield, Database, Rocket } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-50 overflow-x-hidden">
      {/* Noise Texture */}
      <div className="opacity-20 mix-blend-overlay pointer-events-none fixed inset-0 z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-outfit text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Your Business is a Machine.
              <br />
              <span className="text-primary">This is the Cockpit.</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mb-8 leading-relaxed">
              Transform chaotic spreadsheets into crystal-clear dashboards. Real-time KPI tracking, Google Sheets integration, and automated data sync for e-commerce operations.
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => navigate('/login')}
                data-testid="get-started-btn"
                className="bg-primary text-black hover:bg-primary/90 shadow-[0_0_15px_rgba(34,197,94,0.4)] font-medium px-8 py-6 text-lg rounded-md"
              >
                Get Started
              </Button>
              <Button 
                onClick={() => navigate('/docs')}
                data-testid="view-docs-btn"
                className="border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-8 py-6 text-lg rounded-md"
              >
                View Documentation
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Hero Image */}
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1761446812468-d88eef0d01da?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Modern office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]"></div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="relative py-24 px-6 md:px-12 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-outfit text-3xl md:text-4xl font-semibold text-secondary">The Chaos</h2>
              <p className="text-neutral-400 leading-relaxed">
                Scattered data across multiple platforms. Manual data entry. Outdated spreadsheets. No real-time visibility. Critical decisions based on yesterday's numbers.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-outfit text-3xl md:text-4xl font-semibold text-primary">The Clarity</h2>
              <p className="text-neutral-400 leading-relaxed">
                Unified dashboard. Automated sync. Live KPIs. Google Sheets integration. Data-driven decisions in real-time. Complete visibility into your e-commerce operations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-outfit text-3xl md:text-4xl font-semibold text-center mb-16">Precision-Engineered Features</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <TrendingUp className="w-8 h-8 text-primary" />,
                title: "Real-Time KPIs",
                description: "Track total sales, orders, refunds, and customer satisfaction instantly."
              },
              {
                icon: <Database className="w-8 h-8 text-accent" />,
                title: "Google Sheets Sync",
                description: "Seamless bidirectional sync with your existing Google Sheets workflows."
              },
              {
                icon: <Zap className="w-8 h-8 text-primary" />,
                title: "API Integration",
                description: "Connect any REST API. Flexible endpoint configuration for your unique setup."
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-accent" />,
                title: "Visual Analytics",
                description: "Beautiful charts and graphs powered by industry-leading visualization libraries."
              },
              {
                icon: <Shield className="w-8 h-8 text-primary" />,
                title: "Secure & Private",
                description: "Google OAuth authentication. Your data stays yours. Bank-level encryption."
              },
              {
                icon: <Rocket className="w-8 h-8 text-accent" />,
                title: "Ready to Deploy",
                description: "Complete documentation, video tutorials, and onboarding guide included."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-neutral-950 border border-neutral-800 p-8 rounded-xl hover:bg-neutral-900 hover:border-neutral-700 transition-all group"
                data-testid={`feature-card-${i}`}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="font-outfit text-xl font-medium mb-2">{feature.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 md:px-12 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-outfit text-3xl md:text-4xl font-semibold mb-6">
            Start Tracking Your Business Intelligence Today
          </h2>
          <p className="text-neutral-400 mb-8 text-lg">
            Available on Gumroad and Etsy. Complete package with video tutorials and written documentation.
          </p>
          <Button 
            onClick={() => navigate('/login')}
            data-testid="cta-btn"
            className="bg-primary text-black hover:bg-primary/90 shadow-[0_0_20px_rgba(34,197,94,0.5)] font-medium px-10 py-6 text-lg rounded-md"
          >
            Launch Dashboard
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto text-center text-neutral-500 text-sm">
          <p>© 2025 BizData Dashboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
