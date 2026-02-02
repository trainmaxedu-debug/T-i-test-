
import React, { useState, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  ClipboardCheck, 
  Activity, 
  GraduationCap, 
  Wrench, 
  HeartHandshake, 
  Settings, 
  Search,
  Menu,
  Calendar,
  UserCircle,
  CalendarDays,
  AlertTriangle,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Building2,
  Clock
} from 'lucide-react';
import NotificationBell from './NotificationBell';
import { AppNotification, UserAccount } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllRead: () => void;
  user: UserAccount;
  onLogout: () => void;
}

const SidebarItem: React.FC<{ icon: any, label: string, active: boolean, onClick: () => void }> = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 mb-1 transition-colors rounded-lg ${
      active ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    <Icon className="w-5 h-5 mr-3" />
    <span className="text-sm font-medium">{label}</span>
  </button>
);

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeTab, 
  setActiveTab, 
  notifications,
  onMarkAsRead,
  onMarkAllRead,
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Thống kê', icon: LayoutDashboard },
    { id: 'alerts', label: 'Cảnh báo rủi ro', icon: AlertTriangle },
    { id: 'schedule', label: 'Lịch biểu công tác', icon: CalendarDays },
    { id: 'profiles', label: 'Hồ sơ người nghiện', icon: Users },
    { id: 'reception', label: 'Tiếp nhận', icon: FileText },
    { id: 'planning', label: 'Kế hoạch CN', icon: Calendar },
    { id: 'assessment', label: 'Đánh giá', icon: ClipboardCheck },
    { id: 'treatment', label: 'Điều trị cai nghiện', icon: Activity },
    { id: 'education', label: 'Giáo dục & Tư vấn', icon: HeartHandshake },
    { id: 'vocational', label: 'Đào tạo nghề', icon: GraduationCap },
    { id: 'labor', label: 'Lao động trị liệu', icon: Wrench },
    { id: 'settings', label: 'Danh mục', icon: Settings },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-200 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col shadow-xl z-30`}>
        <div className="p-6 flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-blue-200 shrink-0">
            <span className="text-white font-black text-2xl">C</span>
          </div>
          {isSidebarOpen && <span className="text-xl font-black text-slate-800 tracking-tighter">CMS ADDICTION</span>}
        </div>

        <nav className="flex-1 px-3 mt-4 overflow-y-auto scrollbar-hide">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={isSidebarOpen ? item.label : ''}
              active={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
           <div className={`flex items-center p-2 rounded-xl bg-slate-50 border border-slate-100 ${isSidebarOpen ? '' : 'justify-center'}`}>
             <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600"><ShieldCheck className="w-5 h-5" /></div>
             {isSidebarOpen && (
               <div className="ml-2 overflow-hidden">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Hệ thống quản lý</p>
                 <p className="text-[9px] font-bold text-slate-800 truncate">SỞ LĐTBXH - BCA 2025</p>
               </div>
             )}
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-20 shadow-sm">
          <div className="flex items-center gap-6">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative group">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                placeholder="Tìm nhanh học viên, mã hồ sơ..."
                className="pl-12 pr-6 py-3 bg-slate-50 border-transparent rounded-2xl text-sm w-96 focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-inner transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationBell 
              notifications={notifications}
              onMarkAsRead={onMarkAsRead}
              onMarkAllRead={onMarkAllRead}
              onViewDetails={(url) => {
                if (url?.includes('profiles')) setActiveTab('profiles');
                else if (url?.includes('schedule')) setActiveTab('schedule');
                else if (url?.includes('alerts')) setActiveTab('alerts');
              }}
            />
            
            <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>
            
            {/* User Account Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-100 group-hover:scale-105 transition-transform">
                  <span className="font-black text-lg">{user.username.charAt(0).toUpperCase()}</span>
                </div>
                <div className="text-left hidden md:block">
                  <p className="text-xs font-black text-slate-800 uppercase tracking-tight">{user.fullName}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{user.role}</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-3 w-72 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                  <div className="p-6 bg-slate-50 border-b border-slate-100">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-xl font-black shadow-xl shadow-blue-100">
                        {user.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800 uppercase">{user.fullName}</h4>
                        <p className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full inline-block border border-blue-100">{user.username}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                        <Building2 className="w-3 h-3" /> {user.facility}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                        <Clock className="w-3 h-3" /> Đăng nhập: {user.lastLogin}
                      </div>
                    </div>
                  </div>
                  <div className="p-2">
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-2xl transition-all">
                      <Settings className="w-4 h-4" /> Thiết lập tài khoản
                    </button>
                    <button 
                      onClick={() => { setIsUserMenuOpen(false); onLogout(); }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"
                    >
                      <LogOut className="w-4 h-4" /> ĐĂNG XUẤT HỆ THỐNG
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
