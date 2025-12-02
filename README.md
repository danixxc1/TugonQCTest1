# 🏛️ TugonQC - Quezon City Citizen Reporting Platform

![TugonQC Banner](https://images.unsplash.com/photo-1658063677205-9fc181e7ad3f?w=1200&h=300&fit=crop)

**Official citizen reporting platform for Quezon City, Philippines**

TugonQC is a comprehensive citizen reporting system that enables residents to report infrastructure issues, track progress in real-time, and see the impact of their contributions to improving Quezon City.

---

## ✨ Features

### 🎯 Four User Portals
- **Citizen Portal** - Submit and track reports
- **Staff Portal** - Validate and assign reports
- **Worker Portal** - Execute and complete tasks
- **Admin Portal** - System oversight and analytics

### 🔄 Complete Workflow
Citizen → Staff → Worker → Staff → Citizen
- Real-time status tracking
- Automated notifications
- Photo documentation
- GPS location mapping

### 🎨 Modern Design
- Blue & Red primary colors (Quezon City theme)
- Fully responsive (desktop & mobile)
- Progressive Web App ready
- Offline capabilities

### 📊 Analytics & Insights
- Real-time dashboard metrics
- Category distribution charts
- Resolution time tracking
- Barangay-level analytics
- Export to CSV

### 🔔 Smart Notifications
- Real-time updates across all user types
- Alert modal for new notifications
- Status change notifications
- Assignment notifications

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/tugonqc.git
cd tugonqc

# Install dependencies
npm install

# Set up environment variables
# Create .env file with:
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Start development server
npm run dev
```

Visit http://localhost:3000

---

## 📦 Tech Stack

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS 4.0
- **Charts:** Recharts
- **Icons:** Lucide React
- **Animations:** Motion (Framer Motion)
- **Backend:** Supabase (Database + Auth + Storage)
- **Deployment:** Vercel
- **Build Tool:** Vite

---

## 🏗️ Project Structure

```
tugonqc/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Logo.tsx
│   ├── InitializingScreen.tsx
│   └── ...
├── pages/              # Page components
│   ├── citizen/        # Citizen portal pages
│   ├── staff/          # Staff portal pages
│   ├── worker/         # Worker portal pages
│   ├── admin/          # Admin portal pages
│   └── LandingPage.tsx
├── utils/              # Utility functions
│   └── supabase/       # Supabase integration
├── styles/             # Global styles
├── types.ts            # TypeScript types
├── App.tsx             # Main app component
└── src/main.tsx        # Entry point
```

---

## 🎯 User Roles & Credentials

### Demo Accounts

**Citizen:**
- Email: `citizen@test.com`
- Password: `password123`

**Staff:**
- Email: `staff@test.com`
- Password: `password123`

**Worker:**
- Email: `worker@test.com`
- Password: `password123`

**Admin:**
- Email: `admin@test.com`
- Password: `password123`

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

**Quick Deploy (5 minutes):**
See [QUICK_DEPLOY.md](QUICK_DEPLOY.md)

**Full Guide:**
See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

**One-Click Deploy:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/tugonqc)

---

## 📱 Progressive Web App

TugonQC is PWA-ready! Users can:
- Install on home screen
- Work offline
- Receive push notifications (coming soon)
- Fast, app-like experience

---

## 🎨 Design System

### Colors
- **Primary Blue:** `#0038A8` - Quezon City official color
- **Secondary Red:** `#CE1126` - Filipino flag red
- **Accent Yellow:** `#FCD116` - Filipino flag yellow (subtle use)

### Typography
- **Font Family:** Poppins
- **Weights:** 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

---

## 📊 Features in Detail

### Citizen Features
- ✅ Submit reports with photos & GPS
- ✅ Track report status in real-time
- ✅ Receive notifications on updates
- ✅ View report history
- ✅ Upload additional photos
- ✅ Rate completed work

### Staff Features
- ✅ View all reports across barangays
- ✅ Validate submitted reports
- ✅ Assign workers by department & barangay
- ✅ Review completed work
- ✅ Resolve or reject reports
- ✅ Analytics dashboard
- ✅ Export reports to CSV

### Worker Features
- ✅ View assigned tasks
- ✅ Update task status
- ✅ Upload proof of completion
- ✅ Track work history
- ✅ Task notifications

### Admin Features
- ✅ Complete system oversight
- ✅ User management
- ✅ Category management
- ✅ System-wide analytics
- ✅ Report export

---

## 🔐 Security

- ✅ Row Level Security (RLS) enabled on all Supabase tables
- ✅ Environment variables for API keys
- ✅ HTTPS only in production
- ✅ Input validation & sanitization
- ✅ Authentication required for sensitive operations
- ✅ XSS and CSRF protection

---

## 🧪 Testing

```bash
# Run type checking
npm run lint

# Build for production (test)
npm run build

# Preview production build
npm run preview
```

---

## 📈 Performance

- ⚡ Fast page loads with Vite
- ⚡ Code splitting & lazy loading
- ⚡ Optimized images
- ⚡ Caching strategies
- ⚡ CDN delivery via Vercel

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary software for Quezon City Government.
All rights reserved © 2024 Quezon City Government

---

## 👥 Team

Built with ❤️ for the citizens of Quezon City

---

## 📞 Support

- **Documentation:** See guides in `/docs` folder
- **Issues:** Open an issue on GitHub
- **Email:** support@tugonqc.gov.ph (placeholder)

---

## 🗺️ Roadmap

### Upcoming Features
- [ ] SMS notifications
- [ ] Push notifications (PWA)
- [ ] Multi-language support (Filipino/English)
- [ ] Mobile apps (iOS/Android)
- [ ] AI-powered report categorization
- [ ] Citizen leaderboard
- [ ] Community discussions
- [ ] Report upvoting
- [ ] Integration with QC Government systems

---

## 📸 Screenshots

### Landing Page
Beautiful, informative landing page with Quezon City branding

### Citizen Portal
Easy-to-use interface for submitting and tracking reports

### Staff Dashboard
Comprehensive view of all reports with filtering and assignment tools

### Analytics
Real-time insights with interactive charts and export capabilities

---

## 🙏 Acknowledgments

- Quezon City Government
- Supabase for backend infrastructure
- Vercel for hosting
- Open source community

---

## 📝 Changelog

### Version 1.0.0 (December 2024)
- ✅ Initial release
- ✅ Four complete user portals
- ✅ Full workflow implementation
- ✅ Real-time notifications
- ✅ Analytics dashboard
- ✅ Export functionality
- ✅ About section
- ✅ Beautiful loading screen
- ✅ Notification alerts

---

**Built for Quezon City. Built for Citizens. Built for Progress.** 🏛️✨

---

*TugonQC - Your Voice for a Better Quezon City*
