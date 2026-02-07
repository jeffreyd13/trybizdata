import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend
} from 'recharts';
import { 
  TrendingUp, Package, AlertCircle, RefreshCw, Star, LogOut, Settings, 
  Database, FileText, ArrowUp, ArrowDown, DollarSign, Users, Eye, CreditCard, Menu, X
} from 'lucide-react';
import { Button } from '../components/ui/button';
import api from '../utils/api';

export default function Dashboard({ user }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchStats();
    fetchSubscription();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/dashboard/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubscription = async () => {
    try {
      const response = await api.get('/subscription/status');
      setSubscription(response.data);
    } catch (error) {
      console.error('Failed to fetch subscription:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      document.cookie = 'session_token=; path=/; max-age=0';
      localStorage.removeItem('session_token');
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      // Still clear local storage on error
      localStorage.removeItem('session_token');
      navigate('/login');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-neutral-600">Loading dashboard...</div>
      </div>
    );
  }

  const customerData = [
    { name: 'Returning', value: stats?.returning_customers || 0, color: '#22C55E' },
    { name: 'New', value: stats?.new_customers || 0, color: '#3B82F6' }
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-xl">
        <div className="px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div>
            <h1 className="font-outfit text-xl md:text-2xl font-bold text-primary">trybizdata</h1>
            <p className="text-xs md:text-sm text-neutral-500 hidden sm:block">Real-time e-commerce intelligence</p>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            data-testid="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            {subscription?.trial_expired && subscription?.status !== 'active' && (
              <Button
                onClick={() => navigate('/subscription')}
                data-testid="upgrade-btn"
                className="bg-secondary text-white hover:bg-secondary/90 px-4 py-2 rounded-md animate-pulse"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Upgrade Now
              </Button>
            )}
            {subscription?.status === 'trial' && !subscription?.trial_expired && (
              <span className="text-sm text-neutral-600 px-3 py-1 bg-yellow-50 border border-yellow-200 rounded-md">
                Trial: {subscription?.trial_days_left} days left
              </span>
            )}
            <div className="text-right mr-2 hidden lg:block">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-neutral-500">{user?.email}</p>
            </div>
            <Button
              onClick={() => navigate('/sheets')}
              data-testid="sheets-btn"
              className="border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md"
            >
              <Database className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Sheets</span>
            </Button>
            <Button
              onClick={() => navigate('/api-config')}
              data-testid="api-config-btn"
              className="border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md"
            >
              <Settings className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">API</span>
            </Button>
            <Button
              onClick={() => navigate('/docs')}
              data-testid="docs-btn"
              className="border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md"
            >
              <FileText className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Docs</span>
            </Button>
            <Button
              onClick={handleLogout}
              data-testid="logout-btn"
              className="border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md"
            >
              <LogOut className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Logout</span>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-white p-4 space-y-2">
            {subscription?.trial_expired && subscription?.status !== 'active' && (
              <Button
                onClick={() => { navigate('/subscription'); setMobileMenuOpen(false); }}
                className="w-full bg-secondary text-white hover:bg-secondary/90 px-4 py-3 rounded-md"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Upgrade Now
              </Button>
            )}
            {subscription?.status === 'trial' && !subscription?.trial_expired && (
              <div className="text-sm text-neutral-600 px-3 py-2 bg-yellow-50 border border-yellow-200 rounded-md text-center">
                Trial: {subscription?.trial_days_left} days left
              </div>
            )}
            <div className="text-center py-2 border-b border-neutral-200">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-neutral-500">{user?.email}</p>
            </div>
            <Button
              onClick={() => { navigate('/sheets'); setMobileMenuOpen(false); }}
              className="w-full border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-3 rounded-md justify-start"
            >
              <Database className="w-4 h-4 mr-2" />
              Sheets
            </Button>
            <Button
              onClick={() => { navigate('/api-config'); setMobileMenuOpen(false); }}
              className="w-full border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-3 rounded-md justify-start"
            >
              <Settings className="w-4 h-4 mr-2" />
              API Configuration
            </Button>
            <Button
              onClick={() => { navigate('/docs'); setMobileMenuOpen(false); }}
              className="w-full border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-3 rounded-md justify-start"
            >
              <FileText className="w-4 h-4 mr-2" />
              Documentation
            </Button>
            <Button
              onClick={handleLogout}
              className="w-full border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-3 rounded-md justify-start"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        )}
      </header>

      {/* Dashboard Content */}
      <main className="p-4 md:p-6 lg:p-12">
        <div className="max-w-7xl mx-auto">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 mb-6 md:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border-2 border-neutral-200 hover:border-primary hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="total-sales-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                <ArrowUp className="w-3 h-3 md:w-4 md:h-4 text-primary" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-primary mb-1">
                €{stats?.total_sales?.toLocaleString()}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Total Sales</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-white border-2 border-neutral-200 hover:border-accent hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="total-orders-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <Package className="w-4 h-4 md:w-5 md:h-5 text-accent" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-neutral-900 mb-1">
                {stats?.total_orders?.toLocaleString()}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Total Orders</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white border-2 border-neutral-200 hover:border-secondary hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="failed-orders-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-secondary" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-secondary mb-1">
                {stats?.failed_orders}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Failed Orders</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white border-2 border-neutral-200 hover:border-neutral-400 hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="refunds-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <RefreshCw className="w-4 h-4 md:w-5 md:h-5 text-neutral-600" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-neutral-900 mb-1">
                {stats?.refunds}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Refunds</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white border-2 border-neutral-200 hover:border-primary hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="satisfaction-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <Star className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-yellow-600 mb-1">
                {stats?.customer_satisfaction}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Satisfaction</div>
            </motion.div>

            {/* New Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white border-2 border-neutral-200 hover:border-primary hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="revenue-per-product-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-primary mb-1">
                €{stats?.revenue_per_product}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Revenue/Product</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white border-2 border-neutral-200 hover:border-primary hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="gross-margin-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-primary mb-1">
                {stats?.gross_margin}%
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Gross Margin</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-white border-2 border-neutral-200 hover:border-accent hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="contribution-margin-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-accent" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-accent mb-1">
                €{stats?.contribution_margin_per_order}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Margin/Order</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white border-2 border-neutral-200 hover:border-accent hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="returning-customers-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <Users className="w-4 h-4 md:w-5 md:h-5 text-accent" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-neutral-900 mb-1">
                {stats?.returning_customers}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Returning</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="bg-white border-2 border-neutral-200 hover:border-primary hover:shadow-md transition-all p-4 md:p-6 rounded-xl"
              data-testid="revenue-per-visitor-card"
            >
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <Eye className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <div className="font-mono text-2xl md:text-3xl font-medium text-primary mb-1">
                €{stats?.revenue_per_visitor}
              </div>
              <div className="text-xs text-neutral-500 uppercase tracking-wider">Revenue/Visitor</div>
            </motion.div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white border-2 border-neutral-200 p-4 md:p-6 rounded-xl"
              data-testid="sales-trend-chart"
            >
              <h3 className="font-outfit text-lg md:text-xl font-medium mb-4">Sales Trend (7 Days)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={stats?.sales_trend || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                  <XAxis dataKey="date" stroke="#737373" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#737373" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      border: '2px solid #E5E5E5',
                      borderRadius: '8px',
                      color: '#0A0A0A'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#22C55E" 
                    strokeWidth={2}
                    dot={{ fill: '#22C55E', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="bg-white border-2 border-neutral-200 p-4 md:p-6 rounded-xl"
              data-testid="customer-distribution-chart"
            >
              <h3 className="font-outfit text-lg md:text-xl font-medium mb-4">Customer Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={customerData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {customerData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white border-2 border-neutral-200 p-4 md:p-6 rounded-xl"
              data-testid="revenue-by-product-chart"
            >
              <h3 className="font-outfit text-lg md:text-xl font-medium mb-4">Revenue by Product</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={stats?.revenue_by_product || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                  <XAxis dataKey="product" stroke="#737373" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#737373" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      border: '2px solid #E5E5E5',
                      borderRadius: '8px',
                      color: '#0A0A0A'
                    }}
                  />
                  <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="bg-white border-2 border-neutral-200 rounded-xl overflow-hidden"
            data-testid="recent-transactions-table"
          >
            <div className="p-4 md:p-6 border-b border-neutral-200">
              <h3 className="font-outfit text-lg md:text-xl font-medium">Recent Transactions</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-50">
                  <tr>
                    <th className="px-3 md:px-6 py-3 text-left text-xs text-neutral-600 uppercase tracking-wider">ID</th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs text-neutral-600 uppercase tracking-wider">Customer</th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs text-neutral-600 uppercase tracking-wider">Amount</th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs text-neutral-600 uppercase tracking-wider">Status</th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs text-neutral-600 uppercase tracking-wider hidden sm:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {stats?.recent_transactions?.map((txn) => (
                    <tr key={txn.id} className="hover:bg-neutral-50">
                      <td className="px-3 md:px-6 py-4 font-mono text-xs md:text-sm">{txn.id}</td>
                      <td className="px-3 md:px-6 py-4 text-xs md:text-sm">{txn.customer}</td>
                      <td className="px-3 md:px-6 py-4 font-mono text-xs md:text-sm">€{txn.amount}</td>
                      <td className="px-3 md:px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs rounded ${
                          txn.status === 'completed' ? 'bg-primary/20 text-primary' :
                          txn.status === 'failed' ? 'bg-secondary/20 text-secondary' :
                          'bg-neutral-200 text-neutral-700'
                        }`}>
                          {txn.status}
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-4 text-xs md:text-sm text-neutral-500 hidden sm:table-cell">{txn.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
