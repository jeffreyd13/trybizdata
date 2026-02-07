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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
              <div>
                <h1 className="font-outfit text-2xl md:text-3xl font-bold mb-1 md:mb-2">Google Sheets</h1>
                <p className="text-neutral-600 text-sm md:text-base">Connect and sync your data with Google Sheets</p>
              </div>
              
              {!showConnectForm && (
                <Button
                  onClick={() => setShowConnectForm(true)}
                  data-testid="new-connection-btn"
                  className="w-full sm:w-auto bg-primary text-white hover:bg-primary/90 shadow-lg font-medium px-6 py-3 rounded-md"
                >
                  <Database className="w-4 h-4 mr-2" />
                  New Connection
                </Button>
              )}
            </div>

            {/* Connect Form */}
            {showConnectForm && (
              <div className="mb-6 md:mb-8 p-4 md:p-6 bg-neutral-50 border border-neutral-200 rounded-lg">
                <h2 className="font-outfit text-lg md:text-xl font-medium mb-4">Connect New Sheet</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-neutral-700">Spreadsheet ID</label>
                    <Input
                      value={formData.spreadsheet_id}
                      onChange={(e) => setFormData({ ...formData, spreadsheet_id: e.target.value })}
                      placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                      data-testid="spreadsheet-id-input"
                      className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400 font-mono text-xs md:text-sm"
                    />
                    <p className="text-xs text-neutral-500 mt-1">
                      Found in the URL: docs.google.com/spreadsheets/d/<strong>SPREADSHEET_ID</strong>/edit
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-neutral-700">Spreadsheet Name</label>
                    <Input
                      value={formData.spreadsheet_name}
                      onChange={(e) => setFormData({ ...formData, spreadsheet_name: e.target.value })}
                      placeholder="Sales Data 2025"
                      data-testid="spreadsheet-name-input"
                      className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-neutral-700">Sheet Name</label>
                    <Input
                      value={formData.sheet_name}
                      onChange={(e) => setFormData({ ...formData, sheet_name: e.target.value })}
                      placeholder="Sheet1"
                      data-testid="sheet-name-input"
                      className="bg-white border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary text-neutral-900 placeholder:text-neutral-400"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={handleConnectSheet}
                      data-testid="connect-sheet-btn"
                      className="w-full sm:w-auto bg-primary text-white hover:bg-primary/90 font-medium px-6 py-3 rounded-md"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Connect
                    </Button>
                    <Button
                      onClick={() => setShowConnectForm(false)}
                      data-testid="cancel-btn"
                      className="w-full sm:w-auto border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-6 py-3 rounded-md"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Connections List */}
            <div>
              <h2 className="font-outfit text-lg md:text-xl font-medium mb-4">Connected Sheets</h2>
              
              {loading ? (
                <div className="text-neutral-600">Loading...</div>
              ) : connections.length === 0 ? (
                <div className="text-neutral-500 text-center py-8 md:py-12 border-2 border-dashed border-neutral-200 rounded-lg">
                  <Database className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3 opacity-50" />
                  <p>No sheets connected yet</p>
                </div>
              ) : (
                <div className="space-y-3 md:space-y-4">
                  {connections.map((conn) => (
                    <div
                      key={conn.connection_id}
                      className="bg-neutral-50 border border-neutral-200 p-4 md:p-6 rounded-lg"
                      data-testid={`connection-item-${conn.connection_id}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-base md:text-lg mb-1 truncate">{conn.spreadsheet_name}</div>
                          <div className="text-sm text-neutral-500 mb-2">Sheet: {conn.sheet_name}</div>
                          <div className="text-xs text-neutral-400 font-mono truncate">ID: {conn.spreadsheet_id}</div>
                        </div>
                        
                        <Button
                          onClick={() => handleSync(conn.connection_id)}
                          disabled={syncing}
                          data-testid={`sync-btn-${conn.connection_id}`}
                          className="w-full sm:w-auto bg-accent text-white hover:bg-accent/90 font-medium px-6 py-3 rounded-md"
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
            <div className="mt-6 md:mt-8 p-3 md:p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-xs md:text-sm text-neutral-700">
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
