import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Database, RefreshCw, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';
import api from '../utils/api';

export default function SheetsSetup({ user }) {
  const navigate = useNavigate();
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [showConnectForm, setShowConnectForm] = useState(false);
  const [formData, setFormData] = useState({
    spreadsheet_id: '',
    spreadsheet_name: '',
    sheet_name: 'Sheet1'
  });

  useEffect(() => {
    fetchConnections();
  }, []);

  const fetchConnections = async () => {
    try {
      const response = await api.get('/sheets/connections');
      setConnections(response.data);
    } catch (error) {
      console.error('Failed to fetch connections:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnectSheet = async () => {
    if (!formData.spreadsheet_id || !formData.spreadsheet_name) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const mockTokens = {
        access_token: 'mock_access_token_' + Date.now(),
        refresh_token: 'mock_refresh_token_' + Date.now()
      };

      await api.post('/sheets/connect', {
        ...formData,
        ...mockTokens
      });

      toast.success('Google Sheet connected successfully');
      setShowConnectForm(false);
      setFormData({ spreadsheet_id: '', spreadsheet_name: '', sheet_name: 'Sheet1' });
      fetchConnections();
    } catch (error) {
      toast.error('Failed to connect sheet');
      console.error(error);
    }
  };

  const handleSync = async (connectionId) => {
    setSyncing(true);
    try {
      await api.post(`/sheets/sync/${connectionId}`);
      toast.success('Data synced successfully');
    } catch (error) {
      toast.error('Sync failed: ' + (error.response?.data?.detail || 'Unknown error'));
      console.error(error);
    } finally {
      setSyncing(false);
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
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="font-outfit text-3xl font-bold mb-2">Google Sheets</h1>
                <p className="text-neutral-400">Connect and sync your data with Google Sheets</p>
              </div>
              
              {!showConnectForm && (
                <Button
                  onClick={() => setShowConnectForm(true)}
                  data-testid="new-connection-btn"
                  className="bg-primary text-black hover:bg-primary/90 shadow-[0_0_15px_rgba(34,197,94,0.4)] font-medium px-6 py-2 rounded-md"
                >
                  <Database className="w-4 h-4 mr-2" />
                  New Connection
                </Button>
              )}
            </div>

            {/* Connect Form */}
            {showConnectForm && (
              <div className="mb-8 p-6 bg-neutral-950 border border-neutral-800 rounded-lg">
                <h2 className="font-outfit text-xl font-medium mb-4">Connect New Sheet</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Spreadsheet ID</label>
                    <Input
                      value={formData.spreadsheet_id}
                      onChange={(e) => setFormData({ ...formData, spreadsheet_id: e.target.value })}
                      placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                      data-testid="spreadsheet-id-input"
                      className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600 font-mono text-sm"
                    />
                    <p className="text-xs text-neutral-500 mt-1">
                      Found in the URL: docs.google.com/spreadsheets/d/<strong>SPREADSHEET_ID</strong>/edit
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Spreadsheet Name</label>
                    <Input
                      value={formData.spreadsheet_name}
                      onChange={(e) => setFormData({ ...formData, spreadsheet_name: e.target.value })}
                      placeholder="Sales Data 2025"
                      data-testid="spreadsheet-name-input"
                      className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Sheet Name</label>
                    <Input
                      value={formData.sheet_name}
                      onChange={(e) => setFormData({ ...formData, sheet_name: e.target.value })}
                      placeholder="Sheet1"
                      data-testid="sheet-name-input"
                      className="bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-200 placeholder:text-neutral-600"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={handleConnectSheet}
                      data-testid="connect-sheet-btn"
                      className="bg-primary text-black hover:bg-primary/90 font-medium px-6 py-2 rounded-md"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Connect
                    </Button>
                    <Button
                      onClick={() => setShowConnectForm(false)}
                      data-testid="cancel-btn"
                      className="border border-neutral-700 bg-transparent hover:bg-neutral-800 text-neutral-200 px-6 py-2 rounded-md"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Connections List */}
            <div>
              <h2 className="font-outfit text-xl font-medium mb-4">Connected Sheets</h2>
              
              {loading ? (
                <div className="text-neutral-400">Loading...</div>
              ) : connections.length === 0 ? (
                <div className="text-neutral-400 text-center py-12 border border-neutral-800 rounded-lg">
                  <Database className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No sheets connected yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {connections.map((conn) => (
                    <div
                      key={conn.connection_id}
                      className="bg-neutral-950 border border-neutral-800 p-6 rounded-lg"
                      data-testid={`connection-item-${conn.connection_id}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-lg mb-1">{conn.spreadsheet_name}</div>
                          <div className="text-sm text-neutral-400 mb-2">Sheet: {conn.sheet_name}</div>
                          <div className="text-xs text-neutral-500 font-mono">ID: {conn.spreadsheet_id}</div>
                        </div>
                        
                        <Button
                          onClick={() => handleSync(conn.connection_id)}
                          disabled={syncing}
                          data-testid={`sync-btn-${conn.connection_id}`}
                          className="bg-accent text-white hover:bg-accent/90 font-medium px-6 py-2 rounded-md"
                        >
                          <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                          {syncing ? 'Syncing...' : 'Sync Now'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Info Box */}
            <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <p className="text-sm text-neutral-300">
                <strong>Note:</strong> Make sure your Google Sheet is shared with the service account email, 
                or use OAuth to grant access. The sync will push your dashboard KPIs to the specified sheet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
