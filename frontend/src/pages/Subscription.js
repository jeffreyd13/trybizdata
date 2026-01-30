import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, CreditCard, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';
import api from '../utils/api';

export default function Subscription({ user }) {
  const navigate = useNavigate();
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchSubscription();
  }, []);

  const fetchSubscription = async () => {
    try {
      const response = await api.get('/subscription/status');
      setSubscription(response.data);
    } catch (error) {
      console.error('Failed to fetch subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleActivateSubscription = async () => {
    setProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await api.post('/subscription/activate', { payment_confirmed: true });
      toast.success('Subscription activated successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to activate subscription');
      console.error(error);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-neutral-600">Loading...</div>
      </div>
    );
  }

  if (subscription?.status === 'active') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border-2 border-primary rounded-xl p-8 text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-outfit text-2xl font-bold mb-2">Subscription Active</h2>
          <p className="text-neutral-600 mb-6">You have lifetime access to Kama biz-Data!</p>
          <Button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-primary text-white hover:bg-primary/90 px-6 py-3 rounded-md"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Button
          onClick={() => navigate('/dashboard')}
          className="mb-6 border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 px-4 py-2 rounded-md"
          data-testid="back-btn"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="text-center mb-12">
          <h1 className="font-outfit text-4xl md:text-5xl font-bold mb-4">Upgrade Your Plan</h1>
          <p className="text-lg text-neutral-600">
            {subscription?.trial_expired 
              ? 'Your free trial has ended. Upgrade to continue accessing your dashboard.'
              : `You have ${subscription?.trial_days_left} days left in your free trial.`
            }
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Free Trial Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-2 border-neutral-200 rounded-xl p-8"
          >
            <h3 className="font-outfit text-xl font-semibold mb-2">Free Trial</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold">30 Days</span>
              <span className="text-neutral-600 ml-2">Free</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700">Full dashboard access</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700">All 10 KPI metrics</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700">Google Sheets integration</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700">API configuration</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700">Mobile responsive</span>
              </li>
            </ul>
            {subscription?.status === 'trial' && !subscription?.trial_expired && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 text-sm text-primary font-medium">
                Active - {subscription?.trial_days_left} days remaining
              </div>
            )}
          </motion.div>

          {/* Lifetime Access Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary rounded-xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              BEST VALUE
            </div>
            <h3 className="font-outfit text-xl font-semibold mb-2">Lifetime Access</h3>
            <div className="mb-6">
              <span className="text-5xl font-bold text-primary">€20</span>
              <span className="text-neutral-600 ml-2">One-time payment</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700 font-medium">Everything in Free Trial</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700 font-medium">Lifetime access - pay once, use forever</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700 font-medium">All future updates included</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700 font-medium">Priority email support</span>
              </li>
              <li className="flex items-start">
                <Check className="w-5 h-5 text-primary mr-2 mt-0.5" />
                <span className="text-neutral-700 font-medium">No monthly fees ever</span>
              </li>
            </ul>
            <Button
              onClick={handleActivateSubscription}
              disabled={processing}
              data-testid="activate-subscription-btn"
              className="w-full bg-primary text-white hover:bg-primary/90 px-6 py-4 rounded-md font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              {processing ? (
                'Processing...'
              ) : (
                <>
                  <CreditCard className="w-5 h-5 mr-2" />
                  Activate Lifetime Access
                </>
              )}
            </Button>
            <p className="text-xs text-neutral-500 text-center mt-4">
              Secure payment · 14-day money-back guarantee
            </p>
          </motion.div>
        </div>

        {/* Features Comparison */}
        <div className="bg-white border-2 border-neutral-200 rounded-xl p-8">
          <h3 className="font-outfit text-2xl font-semibold mb-6 text-center">What You Get</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">10 Essential KPIs</h4>
              <p className="text-sm text-neutral-600">
                Track sales, orders, margins, customer metrics and more
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Google Sheets Sync</h4>
              <p className="text-sm text-neutral-600">
                Automatic data sync with your existing workflows
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">API Integration</h4>
              <p className="text-sm text-neutral-600">
                Connect any REST API for real-time data
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 text-sm text-neutral-500">
          <p>Questions? Check our <button onClick={() => navigate('/docs')} className="text-primary hover:underline">documentation</button> or contact support.</p>
        </div>
      </div>
    </div>
  );
}
