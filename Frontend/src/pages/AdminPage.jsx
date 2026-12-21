import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Ticket,
  Activity,
  Package,
  Car,
  Hospital,
  Shield,
  Radio,
  BarChart3,
  UserCog,
  Settings,
  FileText,
  ShieldCheck,
  ShieldAlert,
  Bell,
  RefreshCw,
  Zap,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Search,
  Filter,
  Download,
  Plus,
  X,
  ExternalLink,
  ChevronDown,
  Building,
  HeartPulse,
  Bus,
  ParkingCircle,
  Phone,
  Send,
  Trash2,
  Eye,
  Check
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('10:30 AM, 16 May 2025');
  const [isLiveMonitoring, setIsLiveMonitoring] = useState(true);

  // Modals state
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showCrowdAlertModal, setShowCrowdAlertModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Forms
  const [announcementText, setAnnouncementText] = useState('');
  const [announcementCategory, setAnnouncementCategory] = useState('General');
  const [selectedZoneAlert, setSelectedZoneAlert] = useState('Mahakal');
  const [alertSeverity, setAlertSeverity] = useState('warning');

  // Stats baseline matching design
  const stats = {
    totalDevotees: 48256,
    activeBookings: 12842,
    liveCrowd: 28975,
    reportedItems: 156,
    emergencyAlerts: 2
  };

  const [users, setUsers] = useState([]);
  const [lostItems, setLostItems] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [alerts, setAlerts] = useState([]);

  const BACKEND_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/v1/admin`;

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    const headers = token ? { 'Authorization': `Bearer ${token}` } : {};

    try {
      const [usersRes, lostRes, ticketsRes, alertsRes] = await Promise.allSettled([
        fetch(`${BACKEND_URL}/users`, { headers }),
        fetch(`${BACKEND_URL}/lostfound`, { headers }),
        fetch(`${BACKEND_URL}/tickets`, { headers }),
        fetch(`${BACKEND_URL}/alerts/active`, { headers })
      ]);

      if (usersRes.status === 'fulfilled' && usersRes.value.ok) setUsers(await usersRes.value.json());
      if (lostRes.status === 'fulfilled' && lostRes.value.ok) setLostItems(await lostRes.value.json());
      if (ticketsRes.status === 'fulfilled' && ticketsRes.value.ok) setBookings(await ticketsRes.value.json());
      if (alertsRes.status === 'fulfilled' && alertsRes.value.ok) setAlerts(await alertsRes.value.json());
    } catch (e) {
      console.warn("Using dashboard data:", e.message);
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'devotees', label: 'Devotees', icon: Users },
    { id: 'bookings', label: 'Bookings', icon: Ticket },
    { id: 'flow', label: 'Flow & Crowd', icon: Activity },
    { id: 'lostfound', label: 'Lost & Found', icon: Package },
    { id: 'transport', label: 'Transport & Parking', icon: Car },
    { id: 'hospitals', label: 'Hospitals & Services', icon: Hospital },
    { id: 'police', label: 'Police & Security', icon: Shield },
    { id: 'announcements', label: 'Announcements', icon: Radio },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'users', label: 'User Management', icon: UserCog },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'logs', label: 'System Logs', icon: FileText }
  ];

  // 6 Zones for Crowd Distribution
  const crowdZones = [
    { name: 'Mahakal', status: 'Very High', statusColor: 'bg-[#fff1f2] text-[#f43f5e] border-[#ffe4e6]', count: '12,450', max: '15,000', percent: 83, barColor: 'bg-[#ff5722]', icon: '🛕' },
    { name: 'Ram Ghat', status: 'High', statusColor: 'bg-[#fff7ed] text-[#ea580c] border-[#ffedd5]', count: '8,320', max: '12,000', percent: 69, barColor: 'bg-[#ff5722]', icon: '🌊' },
    { name: 'Kshipra Ghat', status: 'Moderate', statusColor: 'bg-[#fefce8] text-[#ca8a04] border-[#fef9c3]', count: '5,120', max: '10,000', percent: 51, barColor: 'bg-[#eab308]', icon: '🌅' },
    { name: 'Har Siddhi', status: 'Low', statusColor: 'bg-[#f0fdf4] text-[#16a34a] border-[#dcfce7]', count: '2,150', max: '8,000', percent: 27, barColor: 'bg-[#22c55e]', icon: '🛕' },
    { name: 'Harsiddhi Marg', status: 'Low', statusColor: 'bg-[#f0fdf4] text-[#16a34a] border-[#dcfce7]', count: '1,980', max: '7,000', percent: 28, barColor: 'bg-[#22c55e]', icon: '🛣️' },
    { name: 'Bhairav', status: 'Low', statusColor: 'bg-[#f0fdf4] text-[#16a34a] border-[#dcfce7]', count: '955', max: '5,000', percent: 19, barColor: 'bg-[#22c55e]', icon: '🛕' }
  ];

  // Activity Logs
  const activityLogs = [
    { id: 1, title: 'New Booking Confirmed', subtitle: 'Booking ID: BK-2025-0516-2487', time: '10:28 AM', icon: Ticket, iconBg: 'bg-[#fff7ed] text-[#ff5722] border-[#ffedd5]' },
    { id: 2, title: 'Lost Item Reported', subtitle: 'Mobile Phone • Near Ram Ghat', time: '10:24 AM', icon: AlertCircle, iconBg: 'bg-[#fff1f2] text-[#f43f5e] border-[#ffe4e6]' },
    { id: 3, title: 'Medical Assistance Provided', subtitle: 'At Ram Ghat Medical Booth', time: '10:18 AM', icon: HeartPulse, iconBg: 'bg-[#fdf2f8] text-[#ec4899] border-[#fce7f3]' },
    { id: 4, title: 'Crowd Alert: High Density', subtitle: 'Ram Ghat Area', time: '10:15 AM', icon: Users, iconBg: 'bg-[#f0fdf4] text-[#16a34a] border-[#dcfce7]' },
    { id: 5, title: 'Parking Slot Booked', subtitle: 'Slot ID: PS-2025-0516-1422', time: '10:12 AM', icon: ParkingCircle, iconBg: 'bg-[#fff7ed] text-[#ff5722] border-[#ffedd5]' }
  ];

  // Smooth Sparkline Component
  const Sparkline = () => (
    <svg className="w-24 h-5 overflow-visible" viewBox="0 0 90 20" fill="none">
      <path
        d="M 0 15 Q 18 19 30 13 T 55 9 T 72 15 T 90 6"
        fill="none"
        stroke="#f97316"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b] flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#ff5722] selection:text-white antialiased">
      <Header />

      <div className="flex-1 flex max-w-[1720px] w-full mx-auto pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8 pb-12 gap-7">

        {/* ── LEFT SIDEBAR (ADMIN CONSOLE) ────────────────────────────────── */}
        <aside className="w-64 shrink-0 hidden lg:flex flex-col justify-between py-1">
          <div>
            <div className="px-3 mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#94a3b8] font-['Outfit',sans-serif]">
                Admin Console
              </span>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-2xl text-[13px] transition-all text-left font-semibold ${
                      isActive
                        ? 'bg-[#ff5722] text-white shadow-[0_4px_14px_rgba(255,87,34,0.35)] font-bold'
                        : 'text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]'
                    }`}
                  >
                    <Icon size={17} className={isActive ? 'text-white' : 'text-[#64748b]'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* System Status Pill at bottom */}
          <div className="mt-8 p-3.5 bg-white rounded-2xl border border-[#f1f5f9] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#ecfdf5] border border-[#d1fae5] flex items-center justify-center text-[#10b981]">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider font-['Outfit',sans-serif]">System Status</p>
              <p className="text-xs font-bold text-[#10b981] flex items-center gap-1.5 font-['Outfit',sans-serif]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
                All Systems Operational
              </p>
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT WORKSPACE ─────────────────────────────────────── */}
        <main className="flex-1 min-w-0 flex flex-col gap-6">

          {/* 1. Header Bar: Welcome & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)]">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#0f172a] font-['Outfit',sans-serif] flex items-center gap-2">
                Welcome back, Admin! <span className="text-xl">🙏</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#64748b] mt-0.5 font-medium">
                Here's what's happening in Ujjain Simhastha 2028 today.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Live Monitor Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#fff7ed] border border-[#ffedd5] text-[#ea580c] text-xs font-bold font-['Outfit',sans-serif]">
                <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-ping"></span>
                Live Monitor
              </div>

              {/* Force Update Button */}
              <button
                onClick={() => {
                  fetchDashboardData();
                  setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }));
                }}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold text-xs shadow-[0_4px_12px_rgba(255,87,34,0.3)] active:scale-95 transition-all cursor-pointer font-['Outfit',sans-serif]"
              >
                <Zap size={14} className={loading ? 'animate-spin' : ''} />
                Force Update
              </button>

              {/* Last Updated text */}
              <div className="text-[11px] text-[#94a3b8] font-medium flex items-center gap-1 font-['Outfit',sans-serif]">
                <span>Last updated: {lastUpdated}</span>
                <RefreshCw size={12} className="cursor-pointer hover:rotate-180 transition-transform text-[#94a3b8]" onClick={fetchDashboardData} />
              </div>
            </div>
          </div>

          {/* ── CONDITIONAL SUB-VIEWS OR MASTER DASHBOARD ─────────────────── */}
          {activeTab !== 'dashboard' ? (
            <div className="bg-white rounded-2xl border border-[#f1f5f9] shadow-sm p-6 min-h-[500px]">
              <div className="flex items-center justify-between pb-4 border-b border-[#f1f5f9] mb-6">
                <div>
                  <h2 className="text-lg font-black text-[#0f172a] font-['Outfit',sans-serif] capitalize">{activeTab} Management</h2>
                  <p className="text-xs text-[#64748b]">Live active records and configurations for {activeTab}</p>
                </div>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#334155] text-xs font-bold transition-all"
                >
                  ← Back to Dashboard
                </button>
              </div>

              {/* Sub-view Content Mock/Real */}
              {activeTab === 'devotees' || activeTab === 'users' ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-[#475569]">
                    <thead className="bg-[#f8fafc] text-[#334155] font-bold uppercase text-[10px] tracking-wider border-y border-[#f1f5f9] font-['Outfit',sans-serif]">
                      <tr>
                        <th className="py-3 px-4">Devotee Name</th>
                        <th className="py-3 px-4">Phone</th>
                        <th className="py-3 px-4">Pass / Role</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f1f5f9]">
                      {(users.length > 0 ? users : [
                        { name: 'Harsh Manmode', phone: '+91 9876543210', userType: 'Pass Holder', email: 'harsh@example.com' },
                        { name: 'Ramesh Sharma', phone: '+91 9123456780', userType: 'Devotee', email: 'ramesh@example.com' },
                        { name: 'Pooja Verma', phone: '+91 9811223344', userType: 'Devotee', email: 'pooja@example.com' }
                      ]).map((u, i) => (
                        <tr key={i} className="hover:bg-[#f8fafc]">
                          <td className="py-3 px-4 font-bold text-[#0f172a]">{u.name || u.email}</td>
                          <td className="py-3 px-4">{u.phone || 'N/A'}</td>
                          <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full bg-[#fff7ed] text-[#ea580c] font-bold text-[10px] border border-[#ffedd5]">{u.userType || 'Devotee'}</span></td>
                          <td className="py-3 px-4"><span className="text-[#16a34a] font-bold">● Active</span></td>
                          <td className="py-3 px-4"><button className="text-[#ff5722] hover:underline font-bold">View Pass</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : activeTab === 'bookings' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: 'BK-2025-0516-2487', title: 'Bhasma Aarti VIP Darshan', pilgrim: 'Harsh Manmode', time: '04:00 AM, Tomorrow', status: 'Confirmed' },
                    { id: 'BK-2025-0516-2488', title: 'Ram Ghat Snan Pass', pilgrim: 'Ramesh Sharma', time: '06:30 AM, Tomorrow', status: 'Confirmed' },
                    { id: 'BK-2025-0516-2489', title: 'Mahakal Lok Electric Cart', pilgrim: 'Pooja Verma', time: '11:00 AM, Today', status: 'Pending' }
                  ].map((b, i) => (
                    <div key={i} className="p-4 rounded-xl border border-[#f1f5f9] bg-[#f8fafc]">
                      <span className="text-[10px] font-bold text-[#94a3b8] uppercase font-['Outfit',sans-serif]">{b.id}</span>
                      <h4 className="font-bold text-[#0f172a] text-sm mt-1 font-['Outfit',sans-serif]">{b.title}</h4>
                      <p className="text-xs text-[#64748b] mt-1">Devotee: <span className="font-semibold text-[#334155]">{b.pilgrim}</span></p>
                      <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-[#e2e8f0]">
                        <span className="text-[#64748b]">{b.time}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#f0fdf4] text-[#16a34a] font-bold text-[10px]">{b.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-[#94a3b8]">
                  <Activity size={36} className="mx-auto mb-2 text-[#ff5722] opacity-60" />
                  <p className="font-bold text-[#334155]">Live {activeTab} stream active</p>
                  <p className="text-xs text-[#64748b] mt-1">Connected with Simhastha 2028 IoT Sensors & Police Network.</p>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* 2. Top 5 Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

                {/* Card 1: Total Devotees */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#fff7ed] border border-[#ffedd5] flex items-center justify-center text-[#ff5722]">
                      <Users size={19} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] font-['Outfit',sans-serif]">Total Devotees</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-[#0f172a] tracking-tight font-['Outfit',sans-serif]">48,256</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#f8fafc]">
                      <span className="text-[11px] font-bold text-[#16a34a] font-['Outfit',sans-serif]">+12.5% vs yesterday</span>
                      <Sparkline />
                    </div>
                  </div>
                </div>

                {/* Card 2: Active Bookings */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#fff7ed] border border-[#ffedd5] flex items-center justify-center text-[#ff5722]">
                      <Ticket size={19} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] font-['Outfit',sans-serif]">Active Bookings</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-[#0f172a] tracking-tight font-['Outfit',sans-serif]">12,842</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#f8fafc]">
                      <span className="text-[11px] font-bold text-[#16a34a] font-['Outfit',sans-serif]">+8.2% vs yesterday</span>
                      <Sparkline />
                    </div>
                  </div>
                </div>

                {/* Card 3: Live Crowd Count */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#fff7ed] border border-[#ffedd5] flex items-center justify-center text-[#ff5722]">
                      <MapPin size={19} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] font-['Outfit',sans-serif]">Live Crowd Count</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-[#0f172a] tracking-tight font-['Outfit',sans-serif]">28,975</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#f8fafc]">
                      <span className="text-[11px] font-bold text-[#64748b] font-['Outfit',sans-serif]">Ram Ghat Area</span>
                      <Sparkline />
                    </div>
                  </div>
                </div>

                {/* Card 4: Reported Items */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#fff7ed] border border-[#ffedd5] flex items-center justify-center text-[#ff5722]">
                      <Package size={19} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] font-['Outfit',sans-serif]">Reported Items</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-[#0f172a] tracking-tight font-['Outfit',sans-serif]">156</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#f8fafc]">
                      <span className="text-[11px] font-bold text-[#16a34a] font-['Outfit',sans-serif]">+18 today</span>
                      <Sparkline />
                    </div>
                  </div>
                </div>

                {/* Card 5: Emergency Alerts */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#fff7ed] border border-[#ffedd5] flex items-center justify-center text-[#ff5722]">
                      <Bell size={19} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] font-['Outfit',sans-serif]">Emergency Alerts</span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-[#0f172a] tracking-tight font-['Outfit',sans-serif]">2</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#f8fafc]">
                      <button onClick={() => setShowCrowdAlertModal(true)} className="text-[11px] font-bold text-[#ff5722] hover:underline font-['Outfit',sans-serif] cursor-pointer">
                        View All Alerts
                      </button>
                      <Sparkline />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Row 2: Crowd Distribution (Live) + Live Activity Log */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Card: Crowd Distribution (Live) (7 Cols) */}
                <div className="lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-black text-[#0f172a] font-['Outfit',sans-serif]">Crowd Distribution (Live)</h3>
                    <button
                      onClick={() => setActiveTab('flow')}
                      className="text-xs font-bold text-[#ff5722] hover:underline cursor-pointer font-['Outfit',sans-serif]"
                    >
                      Full Map
                    </button>
                  </div>

                  {/* 6 Zones Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {crowdZones.map((zone, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl border border-[#f1f5f9] bg-[#fbfcfd] hover:border-[#fed7aa] transition-all flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#1e293b] flex items-center gap-1.5 font-['Outfit',sans-serif]">
                            <span>{zone.icon}</span> {zone.name}
                          </span>
                          <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border font-['Outfit',sans-serif] ${zone.statusColor}`}>
                            {zone.status}
                          </span>
                        </div>

                        <div className="mt-3">
                          <p className="text-sm font-black text-[#0f172a] font-['Outfit',sans-serif]">
                            {zone.count} <span className="text-[10px] font-normal text-[#94a3b8]">/ {zone.max}</span>
                          </p>
                          <div className="mt-2 w-full bg-[#f1f5f9] h-1.5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${zone.barColor}`}
                              style={{ width: `${zone.percent}%` }}
                            ></div>
                          </div>
                          <div className="text-right mt-1">
                            <span className="text-[10px] font-bold text-[#94a3b8] font-['Outfit',sans-serif]">{zone.percent}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Card: Live Activity Log (5 Cols) */}
                <div className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-black text-[#0f172a] font-['Outfit',sans-serif]">Live Activity Log</h3>
                    <button onClick={() => setActiveTab('logs')} className="text-xs font-bold text-[#ff5722] hover:underline cursor-pointer font-['Outfit',sans-serif]">
                      View All
                    </button>
                  </div>

                  <div className="space-y-3">
                    {activityLogs.map((log) => {
                      const Icon = log.icon;
                      return (
                        <div key={log.id} className="flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-[#f8fafc] transition-colors">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-9 h-9 shrink-0 rounded-xl border flex items-center justify-center ${log.iconBg}`}>
                              <Icon size={16} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0f172a] truncate font-['Outfit',sans-serif]">{log.title}</p>
                              <p className="text-[11px] text-[#94a3b8] truncate">{log.subtitle}</p>
                            </div>
                          </div>
                          <span className="text-[11px] font-medium text-[#94a3b8] shrink-0 font-['Outfit',sans-serif]">{log.time}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4. Row 3: 4 Analytics Widgets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {/* Widget 1: Devotees Trend (This Year) */}
                <div className="bg-white p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-bold text-[#0f172a] font-['Outfit',sans-serif]">Devotees Trend (This Year)</h4>
                    <span className="text-[10px] font-bold text-[#94a3b8] flex items-center gap-0.5 cursor-pointer font-['Outfit',sans-serif]">
                      This Year <ChevronDown size={12} />
                    </span>
                  </div>

                  {/* SVG Line Chart */}
                  <div className="my-2">
                    <svg className="w-full h-28 overflow-visible" viewBox="0 0 200 100" fill="none">
                      <defs>
                        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ff5722" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#ff5722" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {/* Grid Lines */}
                      <line x1="0" y1="20" x2="200" y2="20" stroke="#f1f5f9" strokeDasharray="3 3" />
                      <line x1="0" y1="50" x2="200" y2="50" stroke="#f1f5f9" strokeDasharray="3 3" />
                      <line x1="0" y1="80" x2="200" y2="80" stroke="#f1f5f9" strokeDasharray="3 3" />

                      {/* Area Fill */}
                      <path
                        d="M 10 75 L 50 62 L 95 48 L 145 32 L 190 20 L 190 90 L 10 90 Z"
                        fill="url(#areaGrad)"
                      />
                      {/* Line */}
                      <path
                        d="M 10 75 L 50 62 L 95 48 L 145 32 L 190 20"
                        stroke="#ff5722"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Points */}
                      <circle cx="10" cy="75" r="3" fill="#ff5722" />
                      <circle cx="50" cy="62" r="3" fill="#ff5722" />
                      <circle cx="95" cy="48" r="3" fill="#ff5722" />
                      <circle cx="145" cy="32" r="3" fill="#ff5722" />
                      <circle cx="190" cy="20" r="3" fill="#ff5722" />

                      {/* Labels */}
                      <text x="5" y="68" fontSize="7" fill="#64748b" fontWeight="bold">18.2K</text>
                      <text x="45" y="55" fontSize="7" fill="#64748b" fontWeight="bold">24.6K</text>
                      <text x="90" y="41" fontSize="7" fill="#64748b" fontWeight="bold">32.1K</text>
                      <text x="140" y="25" fontSize="7" fill="#64748b" fontWeight="bold">41.8K</text>
                      <text x="175" y="13" fontSize="7" fill="#ff5722" fontWeight="bold">48.3K</text>
                    </svg>
                    <div className="flex justify-between text-[9px] text-[#94a3b8] font-bold px-1 mt-1 font-['Outfit',sans-serif]">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                    </div>
                  </div>
                </div>

                {/* Widget 2: Booking Status Overview */}
                <div className="bg-white p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <h4 className="text-xs font-bold text-[#0f172a] mb-2 font-['Outfit',sans-serif]">Booking Status Overview</h4>

                  <div className="flex items-center gap-3 my-auto">
                    {/* SVG Donut */}
                    <div className="relative w-24 h-24 shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#f1f5f9" strokeWidth="4.5" />
                        {/* Confirmed 47.9% (Orange) */}
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#ff5722" strokeWidth="4.5" strokeDasharray="42 100" strokeDashoffset="0" />
                        {/* Pending 25.3% (Yellow) */}
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#facc15" strokeWidth="4.5" strokeDasharray="22 100" strokeDashoffset="-42" />
                        {/* Cancelled 12.0% (Rose) */}
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="11 100" strokeDashoffset="-64" />
                        {/* Completed 14.8% (Emerald) */}
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#10b981" strokeWidth="4.5" strokeDasharray="13 100" strokeDashoffset="-75" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                        <span className="text-xs font-black text-[#0f172a] leading-tight font-['Outfit',sans-serif]">12,842</span>
                        <span className="text-[8px] font-bold text-[#94a3b8] uppercase font-['Outfit',sans-serif]">Total</span>
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="space-y-1.5 text-[10px] min-w-0 flex-1 font-['Outfit',sans-serif]">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[#475569] truncate"><span className="w-2 h-2 rounded-full bg-[#ff5722]"></span> Confirmed</span>
                        <span className="font-bold text-[#1e293b]">6,152 (47.9%)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[#475569] truncate"><span className="w-2 h-2 rounded-full bg-[#facc15]"></span> Pending</span>
                        <span className="font-bold text-[#1e293b]">3,246 (25.3%)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[#475569] truncate"><span className="w-2 h-2 rounded-full bg-[#f43f5e]"></span> Cancelled</span>
                        <span className="font-bold text-[#1e293b]">1,544 (12.0%)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[#475569] truncate"><span className="w-2 h-2 rounded-full bg-[#10b981]"></span> Completed</span>
                        <span className="font-bold text-[#1e293b]">1,900 (14.8%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Widget 3: Facility Availability */}
                <div className="bg-white p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-bold text-[#0f172a] font-['Outfit',sans-serif]">Facility Availability</h4>
                    <span onClick={() => setActiveTab('hospitals')} className="text-[10px] font-bold text-[#ff5722] hover:underline cursor-pointer font-['Outfit',sans-serif]">
                      View All
                    </span>
                  </div>

                  <div className="space-y-2.5 my-auto font-['Outfit',sans-serif]">
                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="flex items-center gap-1.5 text-[#475569] font-semibold"><Building size={12} className="text-[#ff5722]" /> Accommodation</span>
                        <span className="font-bold text-[#0f172a]">82%</span>
                      </div>
                      <div className="w-full bg-[#f1f5f9] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#ff5722] h-full rounded-full" style={{ width: '82%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="flex items-center gap-1.5 text-[#475569] font-semibold"><HeartPulse size={12} className="text-[#ff5722]" /> Medical Facilities</span>
                        <span className="font-bold text-[#0f172a]">74%</span>
                      </div>
                      <div className="w-full bg-[#f1f5f9] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#ff5722] h-full rounded-full" style={{ width: '74%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="flex items-center gap-1.5 text-[#475569] font-semibold"><Bus size={12} className="text-[#ff5722]" /> Transport Services</span>
                        <span className="font-bold text-[#0f172a]">68%</span>
                      </div>
                      <div className="w-full bg-[#f1f5f9] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#ff5722] h-full rounded-full" style={{ width: '68%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="flex items-center gap-1.5 text-[#475569] font-semibold"><ParkingCircle size={12} className="text-[#ff5722]" /> Parking Availability</span>
                        <span className="font-bold text-[#0f172a]">56%</span>
                      </div>
                      <div className="w-full bg-[#f1f5f9] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#ff5722] h-full rounded-full" style={{ width: '56%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Widget 4: NF Category Distribution */}
                <div className="bg-white p-5 rounded-2xl border border-[#f1f5f9] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <h4 className="text-xs font-bold text-[#0f172a] mb-2 font-['Outfit',sans-serif]">NF Category Distribution</h4>

                  <div className="flex items-center gap-3 my-auto">
                    {/* SVG Donut */}
                    <div className="relative w-24 h-24 shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#f1f5f9" strokeWidth="4.5" />
                        {/* NF 1 38.7% (Emerald) */}
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#10b981" strokeWidth="4.5" strokeDasharray="34 100" strokeDashoffset="0" />
                        {/* NF 2 35.7% (Yellow) */}
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#facc15" strokeWidth="4.5" strokeDasharray="31 100" strokeDashoffset="-34" />
                        {/* NF 3 25.6% (Orange) */}
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#ff5722" strokeWidth="4.5" strokeDasharray="23 100" strokeDashoffset="-65" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                        <span className="text-xs font-black text-[#0f172a] leading-tight font-['Outfit',sans-serif]">48,256</span>
                        <span className="text-[8px] font-bold text-[#94a3b8] uppercase font-['Outfit',sans-serif]">Total</span>
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="space-y-1.5 text-[10px] min-w-0 flex-1 font-['Outfit',sans-serif]">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-[#475569] truncate"><span className="w-2 h-2 rounded-full bg-[#10b981]"></span> NF 1 (Ready)</span>
                        </div>
                        <span className="font-bold text-[#1e293b] text-[10px]">18,650 (38.7%)</span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-[#475569] truncate"><span className="w-2 h-2 rounded-full bg-[#facc15]"></span> NF 2 (Moderate)</span>
                        </div>
                        <span className="font-bold text-[#1e293b] text-[10px]">17,248 (35.7%)</span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-[#475569] truncate"><span className="w-2 h-2 rounded-full bg-[#ff5722]"></span> NF 3 (High Support)</span>
                        </div>
                        <span className="font-bold text-[#1e293b] text-[10px]">12,358 (25.6%)</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[9px] text-center text-[#94a3b8] pt-2 border-t border-[#f8fafc] font-medium font-['Outfit',sans-serif]">Verified in Territory Hub</p>
                </div>
              </div>

              {/* 5. Row 4: Quick Actions */}
              <div>
                <h3 className="text-sm font-black text-[#0f172a] mb-3 font-['Outfit',sans-serif]">Quick Actions</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">

                  {/* 1. Add Announcement */}
                  <button
                    onClick={() => setShowAnnouncementModal(true)}
                    className="p-3.5 bg-white hover:bg-[#fff7ed] rounded-2xl border border-[#f1f5f9] hover:border-[#fed7aa] transition-all text-left flex flex-col justify-between group shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fff7ed] text-[#ff5722] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Radio size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0f172a] group-hover:text-[#ff5722] font-['Outfit',sans-serif]">Add Announcement</p>
                      <p className="text-[10px] text-[#94a3b8] mt-0.5">Broadcast to devotees</p>
                    </div>
                  </button>

                  {/* 2. Manage Bookings */}
                  <button
                    onClick={() => setActiveTab('bookings')}
                    className="p-3.5 bg-white hover:bg-[#fff7ed] rounded-2xl border border-[#f1f5f9] hover:border-[#fed7aa] transition-all text-left flex flex-col justify-between group shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fff7ed] text-[#ff5722] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Ticket size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0f172a] group-hover:text-[#ff5722] font-['Outfit',sans-serif]">Manage Bookings</p>
                      <p className="text-[10px] text-[#94a3b8] mt-0.5">View all bookings</p>
                    </div>
                  </button>

                  {/* 3. Update Crowd Alert */}
                  <button
                    onClick={() => setShowCrowdAlertModal(true)}
                    className="p-3.5 bg-white hover:bg-[#fff7ed] rounded-2xl border border-[#f1f5f9] hover:border-[#fed7aa] transition-all text-left flex flex-col justify-between group shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fff7ed] text-[#ff5722] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Users size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0f172a] group-hover:text-[#ff5722] font-['Outfit',sans-serif]">Update Crowd Alert</p>
                      <p className="text-[10px] text-[#94a3b8] mt-0.5">Set area wise alert</p>
                    </div>
                  </button>

                  {/* 4. Manage Lost & Found */}
                  <button
                    onClick={() => setActiveTab('lostfound')}
                    className="p-3.5 bg-white hover:bg-[#fff7ed] rounded-2xl border border-[#f1f5f9] hover:border-[#fed7aa] transition-all text-left flex flex-col justify-between group shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fff7ed] text-[#ff5722] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Search size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0f172a] group-hover:text-[#ff5722] font-['Outfit',sans-serif]">Manage Lost & Found</p>
                      <p className="text-[10px] text-[#94a3b8] mt-0.5">View reported items</p>
                    </div>
                  </button>

                  {/* 5. Generate Report */}
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="p-3.5 bg-white hover:bg-[#fff7ed] rounded-2xl border border-[#f1f5f9] hover:border-[#fed7aa] transition-all text-left flex flex-col justify-between group shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fff7ed] text-[#ff5722] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <BarChart3 size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0f172a] group-hover:text-[#ff5722] font-['Outfit',sans-serif]">Generate Report</p>
                      <p className="text-[10px] text-[#94a3b8] mt-0.5">Download analytics</p>
                    </div>
                  </button>

                  {/* 6. System Settings */}
                  <button
                    onClick={() => setShowSettingsModal(true)}
                    className="p-3.5 bg-white hover:bg-[#fff7ed] rounded-2xl border border-[#f1f5f9] hover:border-[#fed7aa] transition-all text-left flex flex-col justify-between group shadow-[0_2px_8px_-2px_rgba(0,0,0,0.03)] cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fff7ed] text-[#ff5722] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <Settings size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0f172a] group-hover:text-[#ff5722] font-['Outfit',sans-serif]">System Settings</p>
                      <p className="text-[10px] text-[#94a3b8] mt-0.5">Configure system</p>
                    </div>
                  </button>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* ── MODALS FOR QUICK ACTIONS ────────────────────────────────────────── */}

      {/* Modal 1: Add Announcement */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 font-['Plus_Jakarta_Sans',sans-serif]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-[#0f172a] text-base flex items-center gap-2 font-['Outfit',sans-serif]">
                <Radio className="text-[#ff5722]" size={18} /> Broadcast Announcement
              </h3>
              <button onClick={() => setShowAnnouncementModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1 font-['Outfit',sans-serif]">Target Category</label>
                <select
                  value={announcementCategory}
                  onChange={(e) => setAnnouncementCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-orange-500 outline-none"
                >
                  <option value="General">All Pilgrims (General)</option>
                  <option value="Aarti">Bhasma Aarti Queue</option>
                  <option value="Traffic">Traffic & Parking Division</option>
                  <option value="Emergency">Urgent Safety Broadcast</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1 font-['Outfit',sans-serif]">Message</label>
                <textarea
                  rows={3}
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  placeholder="Enter message to display on digital boards & mobile app..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-orange-500 outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6 pt-3 border-t border-slate-100">
              <button
                onClick={() => setShowAnnouncementModal(false)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs font-['Outfit',sans-serif]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Announcement broadcasted successfully to all live signage boards!');
                  setShowAnnouncementModal(false);
                  setAnnouncementText('');
                }}
                className="px-4 py-2 rounded-xl bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold text-xs shadow-md shadow-orange-500/20 font-['Outfit',sans-serif]"
              >
                Broadcast Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Update Crowd Alert */}
      {showCrowdAlertModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 font-['Plus_Jakarta_Sans',sans-serif]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-[#0f172a] text-base flex items-center gap-2 font-['Outfit',sans-serif]">
                <Users className="text-[#ff5722]" size={18} /> Update Crowd Alert
              </h3>
              <button onClick={() => setShowCrowdAlertModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1 font-['Outfit',sans-serif]">Select Temple Zone</label>
                <select
                  value={selectedZoneAlert}
                  onChange={(e) => setSelectedZoneAlert(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-orange-500 outline-none"
                >
                  <option value="Mahakal">Mahakaleshwar Sanctum Corridor</option>
                  <option value="Ram Ghat">Ram Ghat Holy Bathing Area</option>
                  <option value="Kshipra Ghat">Kshipra Ghat Area</option>
                  <option value="Har Siddhi">Har Siddhi Mata Mandir</option>
                  <option value="Kal Bhairav">Kal Bhairav Temple</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1 font-['Outfit',sans-serif]">Alert Severity</label>
                <div className="grid grid-cols-3 gap-2 font-['Outfit',sans-serif]">
                  {['normal', 'warning', 'critical'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setAlertSeverity(s)}
                      className={`p-2 rounded-xl text-center font-bold capitalize border ${
                        alertSeverity === s
                          ? s === 'critical'
                            ? 'bg-rose-500 text-white border-rose-600'
                            : s === 'warning'
                            ? 'bg-orange-500 text-white border-orange-600'
                            : 'bg-emerald-500 text-white border-emerald-600'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6 pt-3 border-t border-slate-100">
              <button
                onClick={() => setShowCrowdAlertModal(false)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs font-['Outfit',sans-serif]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Alert updated for ${selectedZoneAlert} (${alertSeverity.toUpperCase()})`);
                  setShowCrowdAlertModal(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold text-xs shadow-md shadow-orange-500/20 font-['Outfit',sans-serif]"
              >
                Apply Alert
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Generate Report */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 font-['Plus_Jakarta_Sans',sans-serif]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-[#0f172a] text-base flex items-center gap-2 font-['Outfit',sans-serif]">
                <BarChart3 className="text-[#ff5722]" size={18} /> Simhastha Analytics Report
              </h3>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3 mt-4 text-xs font-['Outfit',sans-serif]">
              <p className="text-slate-600">Select formats for official divisional report export:</p>
              <div className="space-y-2">
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" defaultChecked className="text-orange-600 rounded" />
                  <span className="font-bold text-slate-800">Devotee Footfall & Density Breakdown (.PDF)</span>
                </label>
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" defaultChecked className="text-orange-600 rounded" />
                  <span className="font-bold text-slate-800">Darshan Bookings & Gate Verification (.CSV)</span>
                </label>
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <input type="checkbox" defaultChecked className="text-orange-600 rounded" />
                  <span className="font-bold text-slate-800">Lost & Found Recovery Log (.XLSX)</span>
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6 pt-3 border-t border-slate-100">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold text-xs font-['Outfit',sans-serif]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert('Analytics report generated & downloaded!');
                  setShowReportModal(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#ff5722] hover:bg-[#f4511e] text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-orange-500/20 font-['Outfit',sans-serif]"
              >
                <Download size={14} /> Download Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 4: System Settings */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 font-['Plus_Jakarta_Sans',sans-serif]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-[#0f172a] text-base flex items-center gap-2 font-['Outfit',sans-serif]">
                <Settings className="text-[#ff5722]" size={18} /> Simhastha Control Settings
              </h3>
              <button onClick={() => setShowSettingsModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3 mt-4 text-xs font-['Outfit',sans-serif]">
              <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-slate-50/50">
                <div>
                  <p className="font-bold text-slate-800">Live AI Crowd Estimation</p>
                  <p className="text-[10px] text-slate-400">YOLOv8 Full Body Density Scanner</p>
                </div>
                <span className="text-[#10b981] font-bold">Enabled</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-slate-50/50">
                <div>
                  <p className="font-bold text-slate-800">Aiven Cloud MySQL Sync</p>
                  <p className="text-[10px] text-slate-400">Real-time devotee pass replication</p>
                </div>
                <span className="text-[#10b981] font-bold">Connected</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-slate-50/50">
                <div>
                  <p className="font-bold text-slate-800">Groq LLM Multilingual Dispatcher</p>
                  <p className="text-[10px] text-slate-400">Sub-second auto response & travel planner</p>
                </div>
                <span className="text-[#10b981] font-bold">Active</span>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6 pt-3 border-t border-slate-100">
              <button
                onClick={() => setShowSettingsModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs font-['Outfit',sans-serif]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default AdminPage;
