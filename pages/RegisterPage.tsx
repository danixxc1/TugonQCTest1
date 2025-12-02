import React, { useState, useEffect } from 'react';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Mail, Lock, Eye, EyeOff, User, Phone, MapPin, CheckCircle } from 'lucide-react';
import { authService } from '../utils/supabase/auth';
import { barangayDB } from '../utils/supabase/database';
import { UserRole } from '../types';

interface RegisterPageProps {
  onNavigate: (page: string) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    barangay: '',
    role: 'citizen' as UserRole
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [barangays, setBarangays] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load barangays from database
  useEffect(() => {
    async function loadBarangays() {
      try {
        const data = await barangayDB.getActive();
        setBarangays(data.map(b => b.name));
      } catch (err) {
        console.error('Error loading barangays:', err);
        // Fallback to default barangays if database fails
        setBarangays(['Bagong Silangan', 'Batasan Hills', 'Commonwealth', 'Payatas', 'Project 6', 'Tatalon']);
      }
    }
    loadBarangays();
  }, []);

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }

      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters long');
        setIsLoading(false);
        return;
      }

      if (!acceptTerms) {
        setError('You must accept the terms and conditions');
        setIsLoading(false);
        return;
      }

      // Register user through auth service
      const result = await authService.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        barangay: formData.barangay,
        phone: formData.phoneNumber
      });

      if (result.success) {
        setRegistrationSuccess(true);
        setTimeout(() => {
          onNavigate('login');
        }, 3000);
      } else {
        setError(result.error || 'Registration failed. Please try again.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = 
    formData.name &&
    formData.email &&
    formData.password &&
    formData.password === formData.confirmPassword &&
    formData.phoneNumber &&
    formData.barangay &&
    acceptTerms;

  if (registrationSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] p-8">
        <Card className="max-w-md w-full text-center shadow-xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="text-[#0038A8] mb-3">Registration Successful!</h2>
          <p className="text-gray-700 mb-4">
            Welcome to TugonQC! Your account has been created successfully.
          </p>
          <p className="text-gray-600 text-sm mb-6">
            Redirecting you to login page...
          </p>
          <Button onClick={() => onNavigate('login')} fullWidth>
            Go to Login
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#CE1126] to-[#a00e1e] p-12 flex-col justify-between relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200)'
          }}
        />
        
        <div className="relative z-10">
          <Logo size="lg" variant="white" />
        </div>

        <div className="relative z-10 text-white space-y-6">
          <h1 className="text-white mb-4">Join the Movement</h1>
          <p className="text-xl text-white/90 mb-6">
            Be part of thousands of citizens making Quezon City better
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h4 className="text-white mb-4">What You Can Do:</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#FCD116] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#CE1126] text-sm">1</span>
                </div>
                <p className="text-white/90">Report infrastructure problems in your area</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#FCD116] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#CE1126] text-sm">2</span>
                </div>
                <p className="text-white/90">Track progress and receive real-time updates</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#FCD116] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#CE1126] text-sm">3</span>
                </div>
                <p className="text-white/90">See the impact of your contributions to the city</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative z-10 text-white/70 text-sm">
          <p>© 2024 Quezon City Government</p>
        </div>
      </div>

      {/* Right Side - Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#F5F5F5]">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <Logo size="lg" />
          </div>

          <Card className="shadow-xl">
            <h2 className="text-[#0038A8] mb-2">Create Account</h2>
            <p className="text-gray-600 mb-6">Register as a Quezon City Citizen</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleChange('phoneNumber', e.target.value)}
                    placeholder="+63 917 123 4567"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Barangay *</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <select
                    value={formData.barangay}
                    onChange={(e) => handleChange('barangay', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8] appearance-none"
                    required
                  >
                    <option value="">Select your barangay</option>
                    {barangays.map(barangay => (
                      <option key={barangay} value={barangay}>{barangay}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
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
                <p className="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password *</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-xs text-red-600 mt-1">Passwords do not match</p>
                )}
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="w-4 h-4 text-[#0038A8] border-gray-300 rounded focus:ring-[#0038A8] mt-1"
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  I agree to the <a href="#" className="text-[#0038A8] hover:underline">Terms of Service</a> and{' '}
                  <a href="#" className="text-[#0038A8] hover:underline">Privacy Policy</a>
                </label>
              </div>

              <Button type="submit" fullWidth disabled={!isFormValid} loading={isLoading}>
                Create Account
              </Button>
            </form>

            {error && (
              <p className="text-red-600 text-sm mt-2 text-center">{error}</p>
            )}

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                Already have an account?{' '}
                <button
                  onClick={() => onNavigate('login')}
                  className="text-[#0038A8] hover:underline font-medium"
                >
                  Sign In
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