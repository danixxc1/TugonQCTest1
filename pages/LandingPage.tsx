import React, { useState, useEffect } from 'react';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { Camera, Activity, CheckCircle, Shield, Users, TrendingUp, Menu, X, ChevronDown, MapPin, Clock, Award, FileText } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrollY > 50 ? 'bg-white/95 backdrop-blur-lg shadow-md' : 'bg-white/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-[#0038A8] transition-colors font-medium">Home</a>
              <a href="#about" className="text-gray-700 hover:text-[#0038A8] transition-colors font-medium">About</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-[#0038A8] transition-colors font-medium">How It Works</a>
              <a href="#features" className="text-gray-700 hover:text-[#0038A8] transition-colors font-medium">Features</a>
              <Button onClick={() => onNavigate('login')} size="sm">Login</Button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-3 border-t pt-4 animate-fadeIn">
              <a href="#home" className="text-gray-700 hover:text-[#0038A8] py-2 font-medium" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#about" className="text-gray-700 hover:text-[#0038A8] py-2 font-medium" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-[#0038A8] py-2 font-medium" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
              <a href="#features" className="text-gray-700 hover:text-[#0038A8] py-2 font-medium" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <Button onClick={() => onNavigate('login')} fullWidth>Login</Button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1658063677205-9fc181e7ad3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxRdWV6b24lMjBDaXR5JTIwSGFsbCUyMFBoaWxpcHBpbmVzfGVufDF8fHx8MTc2NDMyMTQ2Nnww&ixlib=rb-4.1.0&q=80&w=1080)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0038A8]/95 via-[#0038A8]/85 to-[#002a75]/90" />
          
          {/* Animated Circles */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FCD116]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#CE1126]/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/5 rounded-full blur-2xl animate-pulse delay-500" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge - Animated entrance */}
            <div className="mb-6 inline-block animate-slideDown">
              <span className="bg-white text-[#0038A8] px-6 py-2 rounded-full font-medium shadow-lg border-2 border-[#FCD116]">
                ✨ Official Quezon City Platform
              </span>
            </div>
            
            {/* Main Heading - Staggered animation */}
            <h1 className="mb-6 text-white text-5xl md:text-6xl lg:text-7xl animate-slideUp">
              Report. Track. <span className="text-[#CE1126]">Resolve.</span>
            </h1>
            
            <p className="text-2xl md:text-3xl mb-4 text-white/95 animate-slideUp delay-200">
              TugonQC: Your Voice for a Better Quezon City
            </p>
            
            <p className="text-lg md:text-xl mb-10 text-white/80 max-w-2xl mx-auto animate-slideUp delay-300">
              A citizen-powered reporting system that connects you directly with city services. 
              Report infrastructure issues, track progress in real-time, and see the impact of your contributions.
            </p>
            
            {/* CTA Buttons - Animated */}
            <div className="flex flex-wrap justify-center gap-4 animate-slideUp delay-400">
              <Button variant="secondary" size="lg" onClick={() => onNavigate('register')} className="group">
                Report Now
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
              </Button>
              <button 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 text-lg bg-white text-[#0038A8] hover:bg-gray-100 active:bg-gray-200 border-2 border-white shadow-xl rounded-lg transition-all duration-200 font-semibold hover:shadow-2xl"
              >
                Learn More
              </button>
            </div>

            {/* Feature Pills */}
            <div className="mt-12 flex flex-wrap justify-center gap-4 animate-slideUp delay-500">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 flex items-center gap-2">
                <Clock size={20} />
                <span className="text-sm">Real-time Tracking</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 flex items-center gap-2">
                <MapPin size={20} />
                <span className="text-sm">GPS Mapping</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 flex items-center gap-2">
                <Shield size={20} />
                <span className="text-sm">Verified by QC Gov</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator - Animated */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-white/70">
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown size={24} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0038A8]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#CE1126]/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block mb-4">
                <span className="bg-[#0038A8] text-white px-4 py-2 rounded-full text-sm font-medium">
                  About TugonQC
                </span>
              </div>
              <h2 className="text-[#0038A8] mb-6">
                Empowering Citizens, Building a Better Quezon City
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  <strong className="text-[#0038A8]">TugonQC</strong> is the official citizen reporting platform of Quezon City, 
                  designed to bridge the gap between residents and local government services. "Tugon" means "response" in Filipino—
                  and that's exactly what we deliver: swift, transparent responses to the issues that matter to you.
                </p>
                <p>
                  Born from the vision of creating a more responsive and accountable city government, TugonQC transforms how 
                  citizens engage with their local services. Whether it's a pothole disrupting your daily commute, a broken 
                  streetlight affecting community safety, or infrastructure concerns in your barangay, TugonQC ensures your 
                  voice is heard and action is taken.
                </p>
                <p>
                  Our platform follows a transparent workflow: <strong className="text-[#0038A8]">Citizen → Staff → Worker → 
                  Staff → Citizen</strong>. Every step is tracked, every update is shared, and every resolution is documented. 
                  This isn't just about fixing problems—it's about building trust, fostering community participation, and 
                  creating a culture of accountability.
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#0038A8] rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-semibold mb-1">Official Platform</h4>
                    <p className="text-gray-600 text-sm">Verified Quezon City Government system</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#CE1126] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-semibold mb-1">Secure & Private</h4>
                    <p className="text-gray-600 text-sm">Your data is protected and confidential</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#0038A8] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-semibold mb-1">Community Driven</h4>
                    <p className="text-gray-600 text-sm">Every citizen's voice creates impact</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#CE1126] rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-semibold mb-1">Real-Time Updates</h4>
                    <p className="text-gray-600 text-sm">Track every step of your report</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop" 
                  alt="Citizens using digital services"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0038A8]/80 to-transparent" />
                
                {/* Floating Stats Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#0038A8]">142</div>
                      <div className="text-xs text-gray-600">Barangays</div>
                    </div>
                    <div className="text-center border-x border-gray-200">
                      <div className="text-2xl font-bold text-[#CE1126]">444+</div>
                      <div className="text-xs text-gray-600">Resolved</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#0038A8]">2.3d</div>
                      <div className="text-xs text-gray-600">Avg Time</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FCD116] rounded-full opacity-20 blur-xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#CE1126] rounded-full opacity-20 blur-xl" />
            </div>
          </div>

          {/* Mission Statement */}
          <div className="mt-20 text-center">
            <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#0038A8] to-[#002a75] text-white rounded-2xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FCD116]/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#CE1126]/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <Award size={48} className="mx-auto mb-4 text-[#FCD116]" />
                <h3 className="text-white mb-4 text-2xl lg:text-3xl">Our Mission</h3>
                <p className="text-white/90 text-lg leading-relaxed max-w-3xl mx-auto">
                  To create a more responsive, transparent, and accountable Quezon City by empowering every citizen 
                  to actively participate in improving their community. Through technology and collaboration, we're 
                  building a city that listens, responds, and grows together.
                </p>
                <div className="mt-6 flex justify-center gap-2">
                  <span className="w-2 h-2 bg-[#FCD116] rounded-full" />
                  <span className="w-2 h-2 bg-white rounded-full" />
                  <span className="w-2 h-2 bg-[#CE1126] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-[#F5F5F5] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[#0038A8] mb-4">How TugonQC Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              A simple, transparent process that puts you at the heart of city improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: Camera, color: '#0038A8', title: 'Submit Report', desc: 'Take a photo, describe the issue, and pinpoint the location. Submit in seconds.', step: 1 },
              { icon: Shield, color: '#CE1126', title: 'Staff Validation', desc: 'City staff review and validate your report, then assign it to field workers.', step: 2 },
              { icon: Activity, color: '#0038A8', title: 'Work in Progress', desc: 'Field workers fix the issue and upload proof of completion for verification.', step: 3 },
              { icon: CheckCircle, color: '#28a745', title: 'Resolved', desc: 'Staff confirms completion. You get notified and see the results!', step: 4 }
            ].map(({ icon: Icon, color, title, desc, step }) => (
              <div key={step} className="group">
                <div className="bg-white rounded-xl shadow-lg p-6 lg:p-8 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300 relative">
                  <div 
                    className="w-16 lg:w-20 h-16 lg:h-20 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6 shadow-lg group-hover:shadow-xl transition-shadow"
                    style={{ backgroundColor: color }}
                  >
                    <Icon size={32} className="text-white lg:w-9 lg:h-9" />
                  </div>
                  <div className="w-8 lg:w-10 h-8 lg:h-10 bg-white border-4 border-[#FCD116] rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4 text-[#0038A8] font-bold shadow-md text-sm lg:text-base">
                    {step}
                  </div>
                  <h3 className="text-[#0038A8] mb-2 lg:mb-3 text-lg lg:text-xl">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                  
                  {/* Connector Line */}
                  {step < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-gray-300 to-transparent" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[#0038A8] mb-4">Powerful Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Built with cutting-edge technology to serve Quezon City better.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-gradient-to-br from-[#0038A8] to-[#002a75] text-white rounded-2xl p-6 lg:p-8 transform hover:scale-105 transition-all shadow-xl hover:shadow-2xl">
              <div className="w-14 lg:w-16 h-14 lg:h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 lg:mb-6">
                <TrendingUp size={28} className="lg:w-8 lg:h-8" />
              </div>
              <h3 className="mb-3 lg:mb-4 text-white text-lg lg:text-xl">Real-Time Tracking</h3>
              <p className="text-white/90 leading-relaxed text-sm lg:text-base">
                Follow your report's progress from submission to resolution with live updates and instant notifications.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#CE1126] to-[#a00e1e] text-white rounded-2xl p-6 lg:p-8 transform hover:scale-105 transition-all shadow-xl hover:shadow-2xl">
              <div className="w-14 lg:w-16 h-14 lg:h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 lg:mb-6">
                <Users size={28} className="lg:w-8 lg:h-8" />
              </div>
              <h3 className="mb-3 lg:mb-4 text-white text-lg lg:text-xl">Community Impact</h3>
              <p className="text-white/90 leading-relaxed text-sm lg:text-base">
                See how your reports contribute to improving your barangay and the entire city through data visualization.
              </p>
            </div>

            <div className="bg-white border-4 border-[#FCD116] rounded-2xl p-6 lg:p-8 transform hover:scale-105 transition-all shadow-xl hover:shadow-2xl">
              <div className="w-14 lg:w-16 h-14 lg:h-16 bg-[#FCD116]/20 rounded-2xl flex items-center justify-center mb-4 lg:mb-6">
                <Shield size={28} className="text-[#0038A8] lg:w-8 lg:h-8" />
              </div>
              <h3 className="mb-3 lg:mb-4 text-[#0038A8] text-lg lg:text-xl">Verified & Secure</h3>
              <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
                Official QC Government platform with secure data handling, verified accounts, and privacy protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[#0038A8] mb-4">What Citizens Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Real stories from Quezon City residents making a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { name: 'Maria Santos', location: 'Commonwealth', text: 'Reported a pothole and it was fixed in 3 days! Amazing response time from the city.', color: '#0038A8' },
              { name: 'Juan Dela Cruz', location: 'Batasan Hills', text: 'Finally, a direct line to city services. The tracking feature keeps me informed every step of the way.', color: '#CE1126' },
              { name: 'Ana Garcia', location: 'Fairview', text: 'TugonQC made it so easy to report street light issues. Our community is safer now!', color: '#0038A8' }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6 lg:p-8 hover:shadow-xl transition-shadow border-t-4" style={{ borderTopColor: testimonial.color }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: testimonial.color }}>
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed text-sm lg:text-base">"{testimonial.text}"</p>
                <div className="flex gap-1 mt-4">
                  {[1,2,3,4,5].map(star => (
                    <span key={star} className="text-[#FCD116] text-lg">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#0038A8] via-[#002a75] to-[#0038A8] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-96 h-96 bg-[#FCD116] rounded-full blur-3xl top-0 -right-20 animate-pulse" />
          <div className="absolute w-96 h-96 bg-[#CE1126] rounded-full blur-3xl bottom-0 -left-20 animate-pulse delay-1000" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Award size={64} className="mx-auto mb-6 text-[#FCD116]" />
          <h2 className="mb-6 text-white">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 text-white/90 leading-relaxed">
            Join thousands of Quezon City residents who are actively improving their community.
            Your voice matters. Your reports create change.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="yellow" size="lg" onClick={() => onNavigate('register')} className="group">
              Create Free Account
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Button>
            <Button 
              variant="secondary" 
              size="lg" 
              onClick={() => onNavigate('login')}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border-2 border-white/30"
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <Logo size="md" variant="white" />
              <p className="mt-4 text-white/70 text-sm leading-relaxed">
                Empowering citizens to build a better Quezon City through technology, transparency, and collaboration.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-white font-semibold">Quick Links</h4>
              <div className="flex flex-col gap-2 text-sm">
                <a href="#home" className="text-white/70 hover:text-white transition-colors">Home</a>
                <a href="#about" className="text-white/70 hover:text-white transition-colors">About</a>
                <a href="#how-it-works" className="text-white/70 hover:text-white transition-colors">How It Works</a>
                <a href="#features" className="text-white/70 hover:text-white transition-colors">Features</a>
              </div>
            </div>
            <div>
              <h4 className="mb-4 text-white font-semibold">Contact</h4>
              <div className="text-sm text-white/70 space-y-2 leading-relaxed">
                <p>Quezon City Hall</p>
                <p>Elliptical Road, Diliman</p>
                <p>Quezon City 1100</p>
                <p>Metro Manila, Philippines</p>
              </div>
            </div>
            <div>
              <h4 className="mb-4 text-white font-semibold">Support</h4>
              <div className="text-sm text-white/70 space-y-2 leading-relaxed">
                <p>Email: support@tugonqc.gov.ph</p>
                <p>Hotline: (02) 8988-4242</p>
                <p>Hours: Mon-Fri 8AM-5PM</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 Quezon City Government. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}