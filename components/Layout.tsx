
import React, { useState } from 'react';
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
  Bell, 
  Search,
  Menu,
  ChevronLeft,
  Calendar,
  UserCircle,
  CalendarDays
} from 'lucide-react';
import NotificationBell from './NotificationBell';
import { AppNotification } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllRead: () => void;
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
  onMarkAllRead
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Thống kê', icon: LayoutDashboard },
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
      <aside className={`bg-white border-r border-slate-200 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-6 flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 shadow-md shrink-0">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          {isSidebarOpen && <span className="text-xl font-bold text-slate-800 truncate">CMS Addiction</span>}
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
          <div className="flex items-center p-2 rounded-lg bg-slate-50">
            <UserCircle className="w-8 h-8 text-blue-500 mr-2" />
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">Lê Quang Đức</p>
                <p className="text-xs text-slate-500 truncate">Quản lý cơ sở</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600">
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên, CCCD, mã hồ sơ..."
                className="pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-full text-sm w-80 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Notification Bell Module */}
            <NotificationBell 
              notifications={notifications}
              onMarkAsRead={onMarkAsRead}
              onMarkAllRead={onMarkAllRead}
              onViewDetails={(url) => {
                if (url?.includes('profiles')) setActiveTab('profiles');
                else if (url?.includes('schedule')) setActiveTab('schedule');
              }}
            />
            
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">Tài khoản</button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
