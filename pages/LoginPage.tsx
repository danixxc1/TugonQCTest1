import React, { useState } from 'react';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Mail, Lock, Eye, EyeOff, Shield, Users, Briefcase, User } from 'lucide-react';
import { UserRole } from '../types';

interface LoginPageProps {
  onLogin: (email: string, password: string, role: UserRole) => void;
  onNavigate: (page: string) => void;
}

export function LoginPage({ onLogin, onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('citizen');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      if (email && password) {
        // Auto-detect role based on email for demo accounts
        let detectedRole: UserRole = selectedRole;
        if (email === 'staff@demo.com') {
          detectedRole = 'staff';
        } else if (email === 'worker@demo.com') {
          detectedRole = 'worker';
        } else if (email === 'admin@demo.com') {
          detectedRole = 'admin';
        } else if (email === 'citizen@demo.com') {
          detectedRole = 'citizen';
        }
        await onLogin(email, password, detectedRole);
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { role: 'citizen' as UserRole, email: 'citizen@demo.com', icon: User, color: '#0038A8', label: 'Citizen' },
    { role: 'staff' as UserRole, email: 'staff@demo.com', icon: Shield, color: '#CE1126', label: 'Staff' },
    { role: 'worker' as UserRole, email: 'worker@demo.com', icon: Briefcase, color: '#FCD116', label: 'Worker' },
    { role: 'admin' as UserRole, email: 'admin@demo.com', icon: Users, color: '#28a745', label: 'Admin' }
  ];

  const quickLogin = (demoEmail: string, demoRole: UserRole) => {
    setEmail(demoEmail);
    setPassword('demo123');
    setSelectedRole(demoRole);
    setTimeout(() => onLogin(demoEmail, 'demo123', demoRole), 100);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0038A8] to-[#002a75] p-12 flex-col justify-between relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1658063677205-9fc181e7ad3f?w=1200)'
          }}
        />
        
        <div className="relative z-10">
          <Logo size="lg" variant="white" />
        </div>

        <div className="relative z-10 text-white space-y-6">
          <h1 className="text-white mb-4">Welcome to TugonQC</h1>
          <p className="text-xl text-white/90 mb-6">
            Quezon City's Official Citizen Reporting Platform
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#FCD116] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-[#0038A8]">✓</span>
              </div>
              <div>
                <h4 className="text-white mb-1">Report Infrastructure Issues</h4>
                <p className="text-white/80 text-sm">Potholes, streetlights, drainage, and more</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#FCD116] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-[#0038A8]">✓</span>
              </div>
              <div>
                <h4 className="text-white mb-1">Track Progress in Real-Time</h4>
                <p className="text-white/80 text-sm">Stay updated from submission to resolution</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#FCD116] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-[#0038A8]">✓</span>
              </div>
              <div>
                <h4 className="text-white mb-1">Make a Difference</h4>
                <p className="text-white/80 text-sm">Help improve your community and city</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-white/70 text-sm">
          <p>© 2024 Quezon City Government</p>
          <p>Official Government Platform</p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#F5F5F5]">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <Logo size="lg" />
          </div>

          <Card className="shadow-xl">
            <h2 className="text-[#0038A8] mb-2">Sign In</h2>
            <p className="text-gray-600 mb-6">Access your TugonQC account</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-[#0038A8] border-gray-300 rounded focus:ring-[#0038A8]" />
                  <span className="text-sm text-gray-700">Remember me</span>
                </label>
                <a href="#" className="text-sm text-[#0038A8] hover:underline">
                  Forgot password?
                </a>
              </div>

              <Button type="submit" fullWidth loading={isLoading} disabled={isLoading}>
                Sign In
              </Button>
            </form>

            {error && (
              <p className="text-red-600 text-sm mt-4 text-center">{error}</p>
            )}

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                Don't have an account?{' '}
                <button
                  onClick={() => onNavigate('register')}
                  className="text-[#0038A8] hover:underline font-medium"
                >
                  Register as Citizen
                </button>
              </p>
            </div>
          </Card>

          {/* Back to Home */}
          <div className="mt-6 text-center">
            <button
              onClick={() => onNavigate('landing')}
              className="text-gray-600 hover:text-[#0038A8] text-sm transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}