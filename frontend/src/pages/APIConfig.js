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
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="p-4 md:p-6 lg:p-12">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => navigate('/dashboard')}
            data-testid="back-btn"
            className="mb-4 md:mb-6 border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-3 py-2 md:px-4 rounded-md text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="bg-white border-2 border-neutral-200 rounded-xl p-4 md:p-6 lg:p-8">
            <h1 className="font-outfit text-2xl md:text-3xl font-bold mb-2">API Configuration</h1>
            <p className="text-neutral-600 mb-6 md:mb-8 text-sm md:text-base">Configure your REST API endpoints for data sync</p>

            <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Configuration Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="My E-commerce API"
                  data-testid="config-name-input"
                  className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-neutral-700">Base URL</label>
                <Input
                  value={formData.base_url}
                  onChange={(e) => setFormData({ ...formData, base_url: e.target.value })}
                  placeholder="https://api.mystore.com"
                  data-testid="base-url-input"
                  className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-neutral-700">Sales Endpoint</label>
                  <Input
                    value={formData.endpoints.sales}
                    onChange={(e) => setFormData({
                      ...formData,
                      endpoints: { ...formData.endpoints, sales: e.target.value }
                    })}
                    placeholder="/sales"
                    data-testid="sales-endpoint-input"
                    className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-neutral-700">Orders Endpoint</label>
                  <Input
                    value={formData.endpoints.orders}
                    onChange={(e) => setFormData({
                      ...formData,
                      endpoints: { ...formData.endpoints, orders: e.target.value }
                    })}
                    placeholder="/orders"
                    data-testid="orders-endpoint-input"
                    className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-neutral-700">Customers Endpoint</label>
                  <Input
                    value={formData.endpoints.customers}
                    onChange={(e) => setFormData({
                      ...formData,
                      endpoints: { ...formData.endpoints, customers: e.target.value }
                    })}
                    placeholder="/customers"
                    data-testid="customers-endpoint-input"
                    className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400 font-mono text-sm"
                  />
                </div>
              </div>

              <Button
                onClick={handleSaveConfig}
                data-testid="save-config-btn"
                className="w-full md:w-auto bg-primary text-white hover:bg-primary/90 shadow-lg font-medium px-6 py-3 rounded-md"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Configuration
              </Button>
            </div>

            {/* Saved Configs */}
            <div className="border-t border-neutral-200 pt-6 md:pt-8">
              <h2 className="font-outfit text-lg md:text-xl font-medium mb-4">Saved Configurations</h2>
              
              {loading ? (
                <div className="text-neutral-600">Loading...</div>
              ) : configs.length === 0 ? (
                <div className="text-neutral-500 text-center py-8 border-2 border-dashed border-neutral-200 rounded-lg">No configurations yet</div>
              ) : (
                <div className="space-y-3 md:space-y-4">
                  {configs.map((config) => (
                    <div
                      key={config.config_id}
                      className="bg-neutral-50 border border-neutral-200 p-3 md:p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      data-testid={`config-item-${config.config_id}`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-neutral-900 truncate">{config.name}</div>
                        <div className="text-sm text-neutral-500 font-mono truncate">{config.base_url}</div>
                      </div>
                      <Button
                        onClick={() => handleDeleteConfig(config.config_id)}
                        data-testid={`delete-config-${config.config_id}`}
                        className="border border-secondary bg-white hover:bg-secondary/10 text-secondary px-4 py-2 rounded-md w-full sm:w-auto"
                      >
                        <Trash2 className="w-4 h-4 mr-2 sm:mr-0" />
                        <span className="sm:hidden">Delete</span>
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
