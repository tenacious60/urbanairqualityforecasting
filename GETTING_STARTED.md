# Getting Started with Air Quality Forecasting System

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at **http://localhost:5173/**

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

The production preview will be available at **http://localhost:4173/**

---

## 🔐 Authentication

When you first open the application, you'll see the **Login Page** with:
- Beautiful blue gradient background
- Air Quality System logo
- Toggle between Login and Sign Up
- Email and password fields
- Show/hide password button

### Demo Credentials (if you created a demo account):
```
Email: demo@aqsystem.com
Password: demo123
```

### Creating a New Account:
1. Click "Sign Up" button
2. Enter your email
3. Enter a password (minimum 6 characters)
4. Confirm your password
5. Click "Create Account"

---

## 🎨 Features Overview

### After Login, You'll See:

#### **Sidebar (Left Side)**
- AQ System logo
- Navigation menu:
  - Dashboard (default page)
  - Forecast
  - Health Advisory
  - Policy Support
  - Historical Data
  - Settings
- Theme Toggle (Light/Dark Mode) at bottom

#### **Top Bar**
- Profile dropdown with:
  - User email
  - Profile Settings button
  - Sign Out button

#### **Dashboard Page**
- State selector dropdown (Delhi, Mumbai, Bangalore, etc.)
- Date range picker
- Export button (downloads CSV)
- Interactive map placeholder
- Hourly forecasts for NO₂ and O₃
- Health advisory cards
- Contributing factors (Wind, Temperature, Humidity)
- Critical alerts

---

## 🌓 Dark Mode

Click the **Moon icon** (Light Mode) or **Sun icon** (Dark Mode) in the sidebar to toggle themes.

**Dark Mode Features:**
- Smooth transitions
- Proper contrast on all elements
- Saves preference to localStorage
- All pages fully styled

---

## 📊 Current State

The application is fully functional with:

✅ Authentication system working
✅ Login/Signup pages with validation
✅ Profile dropdown with logout
✅ Theme toggle (light/dark)
✅ State selection (changes data context)
✅ Export functionality (CSV)
✅ Responsive design
✅ Database schema created
✅ All pages styled for dark mode

---

## 🗄️ Database Structure

The following tables are created in your Supabase database:

1. **forecast_data** - Air quality predictions
2. **meteorological_data** - Weather information
3. **health_advisories** - Health guidance
4. **spatial_forecast** - Heatmap data
5. **user_profiles** - User information
6. **user_preferences** - User settings
7. **policy_recommendations** - Policy insights
8. **critical_alerts** - System alerts
9. **historical_data** - Past measurements

---

## 🔧 Troubleshooting

### If you see a blank screen:

1. **Open Browser Console** (F12 or Right-click → Inspect → Console)
2. Look for any error messages
3. Common issues:
   - Supabase connection error: Check `.env` file
   - Context error: Make sure you're accessing pages after login
   - Theme not loading: Clear localStorage and refresh

### If login doesn't work:

1. Check Supabase credentials in `.env`
2. Verify Supabase project is active
3. Check browser console for errors

### If theme toggle doesn't work:

1. Check if `dark` class is added to `<html>` element
2. Clear browser cache
3. Check localStorage for `theme` key

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

---

## 🔑 Environment Variables

Your `.env` file should contain:

```env
VITE_SUPABASE_URL=https://cblgrdapjlxqjeemyddv.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNibGdyZGFwamx4cWplZW15ZGR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3MjExMDQsImV4cCI6MjA3NTI5NzEwNH0.Bh4SbeEG0Jiu2vhHVVkd9k7zlkzu9w5ncoVY9Udkflk
```

---

## 🎯 What You Should See

### Login Page:
- Clean, modern design
- Blue gradient background
- Wind icon in blue circle
- "AQ System" title
- Login/Sign Up toggle buttons
- Email and password fields
- Submit button

### Dashboard (After Login):
- White/Dark background (based on theme)
- Sidebar with navigation
- Top bar with profile dropdown
- State selector showing "Delhi"
- Date pickers
- Export button
- Map placeholder
- Charts and visualizations
- Health advisory cards
- Alerts section

---

## 🐛 Known Issues

1. **Mock Data**: Currently using fallback mock data since database is empty
2. **Maps**: Placeholder shown (need to integrate Leaflet/Mapbox)
3. **Charts**: Static visualizations (can integrate Chart.js)

---

## 📞 Support

If you continue to see a blank screen:
1. Share browser console errors
2. Check Network tab for failed requests
3. Verify Supabase connection
4. Try incognito/private mode

---

## ✨ Next Steps

1. **Add Real Data**: Populate Supabase tables
2. **Integrate Maps**: Add Leaflet for heatmaps
3. **Add Charts**: Use Chart.js or Recharts
4. **Complete Pages**: Finish Forecast, Health Advisory, etc.
5. **Add Tests**: Write unit and integration tests
