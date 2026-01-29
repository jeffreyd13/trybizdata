import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid 
} from 'recharts';
import { 
  TrendingUp, Package, AlertCircle, RefreshCw, Star, LogOut, Settings, 
  Database, FileText, ArrowUp, ArrowDown 
} from 'lucide-react';
import { Button } from '../components/ui/button';
import api from '../utils/api';

export default function Dashboard({ user }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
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

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      document.cookie = 'session_token=; path=/; max-age=0';
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-neutral-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-50">
      {/* Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Top Bar */}
      <header className="relative z-10 border-b border-neutral-800 bg-neutral-950/50 backdrop-blur-xl">
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-outfit text-2xl font-bold">BizData Dashboard</h1>
            <p className="text-sm text-neutral-400">Real-time e-commerce intelligence</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right mr-4">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-neutral-400">{user?.email}</p>
            </div>
            <Button
              onClick={() => navigate('/sheets')}
              data-testid="sheets-btn"
              className="border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-4 py-2 rounded-md"
            >
              <Database className="w-4 h-4 mr-2" />
              Sheets
            </Button>
            <Button
              onClick={() => navigate('/api-config')}
              data-testid="api-config-btn"
              className="border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-4 py-2 rounded-md"
            >
              <Settings className="w-4 h-4 mr-2" />
              API
            </Button>
            <Button
              onClick={() => navigate('/docs')}
              data-testid="docs-btn"
              className="border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-4 py-2 rounded-md"
            >
              <FileText className="w-4 h-4 mr-2" />
              Docs
            </Button>
            <Button
              onClick={handleLogout}
              data-testid="logout-btn"
              className="border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-4 py-2 rounded-md"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="relative z-10 p-6 md:p-12">
        <div className="max-w-7xl mx-auto">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-colors p-6 rounded-xl group"
              data-testid="total-sales-card"
            >
              <div className="flex items-start justify-between mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <ArrowUp className="w-4 h-4 text-primary" />
              </div>
              <div className="font-mono text-3xl font-medium text-primary mb-1">
                €{stats?.total_sales?.toLocaleString()}
              </div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider">Total Sales</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-colors p-6 rounded-xl"
              data-testid="total-orders-card"
            >
              <div className="flex items-start justify-between mb-4">
                <Package className="w-5 h-5 text-accent" />
                <ArrowUp className="w-4 h-4 text-primary" />
              </div>
              <div className="font-mono text-3xl font-medium text-neutral-50 mb-1">
                {stats?.total_orders?.toLocaleString()}
              </div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider">Total Orders</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-colors p-6 rounded-xl"
              data-testid="failed-orders-card"
            >
              <div className="flex items-start justify-between mb-4">
                <AlertCircle className="w-5 h-5 text-secondary" />
                <ArrowDown className="w-4 h-4 text-primary" />
              </div>
              <div className="font-mono text-3xl font-medium text-secondary mb-1">
                {stats?.failed_orders}
              </div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider">Failed Orders</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-colors p-6 rounded-xl"
              data-testid="refunds-card"
            >
              <div className="flex items-start justify-between mb-4">
                <RefreshCw className="w-5 h-5 text-secondary" />
              </div>
              <div className="font-mono text-3xl font-medium text-neutral-50 mb-1">
                {stats?.refunds}
              </div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider">Refunds</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-colors p-6 rounded-xl"
              data-testid="satisfaction-card"
            >
              <div className="flex items-start justify-between mb-4">
                <Star className="w-5 h-5 text-primary" />
              </div>
              <div className="font-mono text-3xl font-medium text-primary mb-1">
                {stats?.customer_satisfaction}
              </div>
              <div className="text-xs text-neutral-400 uppercase tracking-wider">Satisfaction</div>
            </motion.div>
          </div>

          {/* Charts */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-xl"
              data-testid="sales-trend-chart"
            >
              <h3 className="font-outfit text-xl font-medium mb-4">Sales Trend (7 Days)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={stats?.sales_trend || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                  <XAxis dataKey="date" stroke="#737373" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#737373" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#171717', 
                      border: '1px solid #404040',
                      borderRadius: '8px',
                      color: '#FAFAFA'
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
              transition={{ duration: 0.4, delay: 0.6 }}
              className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-xl"
              data-testid="orders-chart"
            >
              <h3 className="font-outfit text-xl font-medium mb-4">Orders Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={stats?.sales_trend?.slice(0, 5) || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                  <XAxis dataKey="date" stroke="#737373" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#737373" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#171717', 
                      border: '1px solid #404040',
                      borderRadius: '8px',
                      color: '#FAFAFA'
                    }}
                  />
                  <Bar dataKey="amount" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden"
            data-testid="recent-transactions-table"
          >
            <div className="p-6 border-b border-neutral-800">
              <h3 className="font-outfit text-xl font-medium">Recent Transactions</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-950">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-neutral-400 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs text-neutral-400 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-3 text-left text-xs text-neutral-400 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs text-neutral-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs text-neutral-400 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {stats?.recent_transactions?.map((txn) => (
                    <tr key={txn.id} className="hover:bg-neutral-800/50">
                      <td className="px-6 py-4 font-mono text-sm">{txn.id}</td>
                      <td className="px-6 py-4 text-sm">{txn.customer}</td>
                      <td className="px-6 py-4 font-mono text-sm">€{txn.amount}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs rounded ${
                          txn.status === 'completed' ? 'bg-primary/20 text-primary' :
                          txn.status === 'failed' ? 'bg-secondary/20 text-secondary' :
                          'bg-neutral-700 text-neutral-300'
                        }`}>
                          {txn.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-neutral-400">{txn.date}</td>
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
