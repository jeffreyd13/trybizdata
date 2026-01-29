import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';
import api from '../utils/api';

export default function APIConfig({ user }) {
  const navigate = useNavigate();
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    base_url: '',
    endpoints: {
      sales: '/sales',
      orders: '/orders',
      customers: '/customers'
    },
    headers: {}
  });

  useEffect(() => {
    fetchConfigs();
  }, []);

  const fetchConfigs = async () => {
    try {
      const response = await api.get('/api-configs');
      setConfigs(response.data);
    } catch (error) {
      console.error('Failed to fetch configs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveConfig = async () => {
    if (!formData.name || !formData.base_url) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      await api.post('/api-configs', formData);
      toast.success('API configuration saved');
      fetchConfigs();
      setFormData({
        name: '',
        base_url: '',
        endpoints: { sales: '/sales', orders: '/orders', customers: '/customers' },
        headers: {}
      });
    } catch (error) {
      toast.error('Failed to save configuration');
      console.error(error);
    }
  };

  const handleDeleteConfig = async (configId) => {
    try {
      await api.delete(`/api-configs/${configId}`);
      toast.success('Configuration deleted');
      fetchConfigs();
    } catch (error) {
      toast.error('Failed to delete configuration');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-50">
      {/* Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative z-10 p-6 md:p-12">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => navigate('/dashboard')}
            data-testid="back-btn"
            className="mb-6 border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-4 py-2 rounded-md"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-8">
            <h1 className="font-outfit text-3xl font-bold mb-2">API Configuration</h1>
            <p className="text-neutral-400 mb-8">Configure your REST API endpoints for data sync</p>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium mb-2">Configuration Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="My E-commerce API"
                  data-testid="config-name-input"
                  className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Base URL</label>
                <Input
                  value={formData.base_url}
                  onChange={(e) => setFormData({ ...formData, base_url: e.target.value })}
                  placeholder="https://api.mystore.com"
                  data-testid="base-url-input"
                  className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Sales Endpoint</label>
                  <Input
                    value={formData.endpoints.sales}
                    onChange={(e) => setFormData({
                      ...formData,
                      endpoints: { ...formData.endpoints, sales: e.target.value }
                    })}
                    placeholder="/sales"
                    data-testid="sales-endpoint-input"
                    className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Orders Endpoint</label>
                  <Input
                    value={formData.endpoints.orders}
                    onChange={(e) => setFormData({
                      ...formData,
                      endpoints: { ...formData.endpoints, orders: e.target.value }
                    })}
                    placeholder="/orders"
                    data-testid="orders-endpoint-input"
                    className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Customers Endpoint</label>
                  <Input
                    value={formData.endpoints.customers}
                    onChange={(e) => setFormData({
                      ...formData,
                      endpoints: { ...formData.endpoints, customers: e.target.value }
                    })}
                    placeholder="/customers"
                    data-testid="customers-endpoint-input"
                    className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600 font-mono text-sm"
                  />
                </div>
              </div>

              <Button
                onClick={handleSaveConfig}
                data-testid="save-config-btn"
                className="bg-primary text-black hover:bg-primary/90 shadow-[0_0_15px_rgba(34,197,94,0.4)] font-medium px-6 py-2 rounded-md"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Configuration
              </Button>
            </div>

            {/* Saved Configs */}
            <div className="border-t border-neutral-800 pt-8">
              <h2 className="font-outfit text-xl font-medium mb-4">Saved Configurations</h2>
              
              {loading ? (
                <div className="text-neutral-400">Loading...</div>
              ) : configs.length === 0 ? (
                <div className="text-neutral-400 text-center py-8">No configurations yet</div>
              ) : (
                <div className="space-y-4">
                  {configs.map((config) => (
                    <div
                      key={config.config_id}
                      className="bg-neutral-950 border border-neutral-800 p-4 rounded-lg flex items-center justify-between"
                      data-testid={`config-item-${config.config_id}`}
                    >
                      <div>
                        <div className="font-medium">{config.name}</div>
                        <div className="text-sm text-neutral-400 font-mono">{config.base_url}</div>
                      </div>
                      <Button
                        onClick={() => handleDeleteConfig(config.config_id)}
                        data-testid={`delete-config-${config.config_id}`}
                        className="border border-secondary bg-transparent hover:bg-secondary/20 text-secondary px-4 py-2 rounded-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
