
import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check, Clock, Info, AlertTriangle, ShieldCheck, UserPlus, Calendar } from 'lucide-react';
import { AppNotification, NotificationType } from '../types';

interface NotificationBellProps {
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllRead: () => void;
  onViewDetails?: (relatedUrl?: string) => void;
}

const NotificationBell: React.FC<NotificationBellProps> = ({ 
  notifications, 
  onMarkAsRead, 
  onMarkAllRead,
  onViewDetails 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.PROFILE_UPDATE: return <UserPlus className="w-4 h-4 text-blue-500" />;
      case NotificationType.APPROVAL_NEEDED: return <ShieldCheck className="w-4 h-4 text-purple-500" />;
      case NotificationType.SCHEDULE_REMINDER: return <Calendar className="w-4 h-4 text-amber-500" />;
      case NotificationType.HEALTH_ALERT: return <AlertTriangle className="w-4 h-4 text-rose-500" />;
      default: return <Info className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-slate-100 transition-colors focus:outline-none"
      >
        <Bell className={`w-5 h-5 ${unreadCount > 0 ? 'text-blue-600 animate-swing' : 'text-slate-600'}`} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-black ring-2 ring-white">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Thông báo</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{unreadCount} tin nhắn mới</p>
            </div>
            {unreadCount > 0 && (
              <button 
                onClick={onMarkAllRead}
                className="text-[10px] font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Đã đọc tất cả
              </button>
            )}
          </div>

          <div className="max-h-[400px] overflow-y-auto scrollbar-hide">
            {notifications.length > 0 ? (
              <div className="divide-y divide-slate-50">
                {notifications.map((notif) => (
                  <div 
                    key={notif.id}
                    onClick={() => {
                      onMarkAsRead(notif.id);
                      if (onViewDetails && notif.relatedUrl) onViewDetails(notif.relatedUrl);
                      setIsOpen(false);
                    }}
                    className={`px-5 py-4 flex gap-4 cursor-pointer hover:bg-slate-50 transition-colors relative group ${!notif.isRead ? 'bg-indigo-50/30' : ''}`}
                  >
                    {!notif.isRead && (
                      <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-full"></div>
                    )}
                    <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                      notif.type === NotificationType.HEALTH_ALERT ? 'bg-rose-50' : 
                      notif.type === NotificationType.APPROVAL_NEEDED ? 'bg-purple-50' : 
                      notif.type === NotificationType.SCHEDULE_REMINDER ? 'bg-amber-50' : 'bg-blue-50'
                    }`}>
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h4 className={`text-xs font-bold truncate ${!notif.isRead ? 'text-slate-900' : 'text-slate-600'}`}>{notif.title}</h4>
                        <span className="text-[9px] font-bold text-slate-400 whitespace-nowrap flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" /> {notif.createdAt}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">{notif.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 flex flex-col items-center justify-center text-slate-400">
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                  <Bell className="w-6 h-6 opacity-20" />
                </div>
                <p className="text-xs font-medium uppercase tracking-widest opacity-40">Không có thông báo mới</p>
              </div>
            )}
          </div>

          <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 text-center">
            <button className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">
              Xem tất cả lịch sử
            </button>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes swing {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(10deg); }
          30% { transform: rotate(-10deg); }
          50% { transform: rotate(5deg); }
          70% { transform: rotate(-5deg); }
          100% { transform: rotate(0deg); }
        }
        .animate-swing {
          animation: swing 2s ease infinite;
          transform-origin: top center;
        }
      `}</style>
    </div>
  );
};

export default NotificationBell;
