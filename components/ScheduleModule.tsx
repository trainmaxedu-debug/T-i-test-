
import React, { useState, useMemo } from 'react';
import { 
  CalendarDays, 
  Plus, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MapPin, 
  User, 
  Users, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  X, 
  MoreVertical,
  Filter,
  Briefcase,
  Activity,
  HeartHandshake,
  GraduationCap,
  Calendar,
  AlertCircle,
  FileText
} from 'lucide-react';
import { 
  Schedule, 
  ScheduleType, 
  ScheduleStatus, 
  Profile 
} from '../types';
import { 
  SCHEDULE_TYPE_LABELS, 
  SCHEDULE_TYPE_COLORS, 
  SCHEDULE_STATUS_LABELS 
} from '../constants';

interface ScheduleModuleProps {
  schedules: Schedule[];
  profiles: Profile[];
  onAddSchedule: (data: any) => void;
  onUpdateSchedule: (id: string, updates: any) => void;
  onDeleteSchedule: (id: string) => void;
  onUpdateAssignment: (scheduleId: string, profileId: string, daThamGia: boolean) => void;
}

const ScheduleModule: React.FC<ScheduleModuleProps> = ({ 
  schedules, 
  profiles,
  onAddSchedule,
  onUpdateSchedule,
  onDeleteSchedule,
  onUpdateAssignment
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'calendar' | 'list' | 'form'>('calendar');
  const [filterType, setFilterType] = useState<string>('');
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<Schedule | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    tieu_de: '',
    loai_lich: ScheduleType.SINH_HOAT_CHUNG,
    ngay_bat_dau: new Date().toISOString().split('T')[0],
    thoi_gian_bat_dau: '08:00',
    thoi_gian_ket_thuc: '10:00',
    mo_ta: '',
    lap_lai: 'NONE' as any,
    trang_thai: ScheduleStatus.PHE_DUYET
  });

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); // 0 is Sunday
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    // Previous month padding
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthDays - i, currentMonth: false, date: new Date(year, month - 1, prevMonthDays - i) });
    }
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, currentMonth: true, date: new Date(year, month, i) });
    }
    // Next month padding to fill 42 cells (6 rows)
    const nextPadding = 42 - days.length;
    for (let i = 1; i <= nextPadding; i++) {
      days.push({ day: i, currentMonth: false, date: new Date(year, month + 1, i) });
    }
    return days;
  }, [currentDate]);

  const monthLabel = useMemo(() => {
    return currentDate.toLocaleString('vi-VN', { month: 'long', year: 'numeric' });
  }, [currentDate]);

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const getEventsForDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return schedules.filter(s => s.ngay_bat_dau === dateStr && (!filterType || s.loai_lich === filterType));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSchedule) {
      onUpdateSchedule(editingSchedule.id, formData);
    } else {
      onAddSchedule({
        ...formData,
        nguoi_tao: 'Lê Quang Đức',
        assignments: []
      });
    }
    setView('calendar');
    setEditingSchedule(null);
  };

  const openForm = (schedule: Schedule | null = null) => {
    if (schedule) {
      setEditingSchedule(schedule);
      setFormData({
        tieu_de: schedule.tieu_de,
        loai_lich: schedule.loai_lich,
        ngay_bat_dau: schedule.ngay_bat_dau,
        thoi_gian_bat_dau: schedule.thoi_gian_bat_dau,
        thoi_gian_ket_thuc: schedule.thoi_gian_ket_thuc,
        mo_ta: schedule.mo_ta || '',
        lap_lai: schedule.lap_lai,
        trang_thai: schedule.trang_thai
      });
    } else {
      setEditingSchedule(null);
      setFormData({
        tieu_de: '',
        loai_lich: ScheduleType.SINH_HOAT_CHUNG,
        ngay_bat_dau: new Date().toISOString().split('T')[0],
        thoi_gian_bat_dau: '08:00',
        thoi_gian_ket_thuc: '10:00',
        mo_ta: '',
        lap_lai: 'NONE',
        trang_thai: ScheduleStatus.PHE_DUYET
      });
    }
    setView('form');
  };

  const renderCalendar = () => (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">{monthLabel}</h3>
          <div className="flex bg-white rounded-xl border border-slate-200 p-1 shadow-sm">
            <button onClick={() => changeMonth(-1)} className="p-1.5 hover:bg-slate-50 text-slate-600 rounded-lg"><ChevronLeft className="w-5 h-5" /></button>
            <button onClick={() => setCurrentDate(new Date())} className="px-3 py-1.5 text-xs font-black text-blue-600 hover:bg-blue-50 rounded-lg">HÔM NAY</button>
            <button onClick={() => changeMonth(1)} className="p-1.5 hover:bg-slate-50 text-slate-600 rounded-lg"><ChevronRight className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="text-xs font-bold px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Tất cả loại lịch</option>
            {Object.entries(SCHEDULE_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/30">
        {['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'].map(day => (
          <div key={day} className="py-3 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest border-r border-slate-100 last:border-0">{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 grid-rows-6 flex-1 min-h-[700px]">
        {calendarDays.map((d, i) => {
          const events = getEventsForDay(d.date);
          const isToday = d.date.toDateString() === new Date().toDateString();
          return (
            <div 
              key={i} 
              className={`min-h-[120px] p-2 border-b border-r border-slate-100 group transition-colors ${d.currentMonth ? 'bg-white' : 'bg-slate-50/30'} hover:bg-blue-50/20`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-xs font-black w-7 h-7 flex items-center justify-center rounded-lg ${
                  isToday ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 
                  d.currentMonth ? 'text-slate-700' : 'text-slate-300'
                }`}>
                  {d.day}
                </span>
                <button 
                  onClick={() => { setFormData({...formData, ngay_bat_dau: d.date.toISOString().split('T')[0]}); setView('form'); }}
                  className="p-1 hover:bg-blue-100 text-blue-600 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-1 overflow-y-auto max-h-[80px] scrollbar-hide">
                {events.map(event => (
                  <button 
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`w-full text-left px-2 py-1 rounded text-[9px] font-black uppercase tracking-tighter truncate border transition-all hover:brightness-95 hover:translate-x-0.5 ${SCHEDULE_TYPE_COLORS[event.loai_lich]}`}
                  >
                    {event.thoi_gian_bat_dau} - {event.tieu_de}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderList = () => (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Thời gian</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Hoạt động / Tiêu đề</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Người tham gia</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Trạng thái</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {schedules.map((s) => (
            <tr key={s.id} className="hover:bg-slate-50/50 group transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-xs font-black text-slate-800">{s.ngay_bat_dau}</span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                    <Clock className="w-3 h-3" /> {s.thoi_gian_bat_dau} - {s.thoi_gian_ket_thuc}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${SCHEDULE_TYPE_COLORS[s.loai_lich]}`}>
                    {s.loai_lich === ScheduleType.LAO_DONG_TRI_LIEU ? <Briefcase className="w-4 h-4" /> :
                     s.loai_lich === ScheduleType.Y_TE_KHAM_CHUA ? <Activity className="w-4 h-4" /> :
                     s.loai_lich === ScheduleType.GIAO_DUC_TU_VAN ? <HeartHandshake className="w-4 h-4" /> :
                     s.loai_lich === ScheduleType.DAO_TAO_NGHE ? <GraduationCap className="w-4 h-4" /> :
                     <Calendar className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">{s.tieu_de}</h4>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{SCHEDULE_TYPE_LABELS[s.loai_lich]}</span>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Users className="w-4 h-4 text-slate-300" />
                  <span className="text-xs font-black text-slate-600">{s.assignments.length} người</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border tracking-widest ${
                  s.trang_thai === ScheduleStatus.PHE_DUYET ? 'bg-blue-50 text-blue-700 border-blue-100' :
                  s.trang_thai === ScheduleStatus.HOAN_THANH ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                  'bg-slate-50 text-slate-600 border-slate-100'
                }`}>
                  {SCHEDULE_STATUS_LABELS[s.trang_thai].toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button onClick={() => openForm(s)} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => onDeleteSchedule(s.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Quản lý lịch biểu công tác</h1>
          <p className="text-slate-500 text-sm mt-1">Theo dõi hoạt động đào tạo, lao động và các công tác chuyên môn tại cơ sở</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white border border-slate-200 p-1 rounded-xl shadow-sm flex">
            <button 
              onClick={() => setView('calendar')}
              className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${view === 'calendar' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Calendar className="w-4 h-4" /> Lịch tháng
            </button>
            <button 
              onClick={() => setView('list')}
              className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${view === 'list' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <FileText className="w-4 h-4" /> Danh sách
            </button>
          </div>
          <button 
            onClick={() => openForm()}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
          >
            <Plus className="w-4 h-4" /> Tạo lịch mới
          </button>
        </div>
      </div>

      {view === 'form' ? (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-8 py-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
                <CalendarDays className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">{editingSchedule ? 'Cập nhật lịch biểu' : 'Khởi tạo lịch biểu công tác mới'}</h3>
            </div>
            <button type="button" onClick={() => setView('calendar')} className="p-2 hover:bg-slate-200 rounded-full text-slate-400"><X className="w-6 h-6" /></button>
          </div>

          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tiêu đề sự kiện / Hoạt động <span className="text-red-500">*</span></label>
                <input 
                  required type="text" value={formData.tieu_de} 
                  onChange={(e) => setFormData({...formData, tieu_de: e.target.value})} 
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="VD: Lao động vệ sinh khuôn viên Cơ sở 1" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phân loại công tác</label>
                <select 
                  value={formData.loai_lich} 
                  onChange={(e) => setFormData({...formData, loai_lich: e.target.value as ScheduleType})} 
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  {Object.entries(SCHEDULE_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              
              <div className="grid grid-cols-3 gap-4 md:col-span-2">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ngày thực hiện</label>
                  <input 
                    type="date" value={formData.ngay_bat_dau} 
                    onChange={(e) => setFormData({...formData, ngay_bat_dau: e.target.value})} 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Giờ bắt đầu</label>
                  <input 
                    type="time" value={formData.thoi_gian_bat_dau} 
                    onChange={(e) => setFormData({...formData, thoi_gian_bat_dau: e.target.value})} 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Giờ kết thúc</label>
                  <input 
                    type="time" value={formData.thoi_gian_ket_thuc} 
                    onChange={(e) => setFormData({...formData, thoi_gian_ket_thuc: e.target.value})} 
                    className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Chu kỳ lặp lại</label>
                <select 
                  value={formData.lap_lai} 
                  onChange={(e) => setFormData({...formData, lap_lai: e.target.value as any})} 
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold"
                >
                  <option value="NONE">Không lặp lại</option>
                  <option value="DAILY">Hàng ngày</option>
                  <option value="WEEKLY">Hàng tuần</option>
                  <option value="MONTHLY">Hàng tháng</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trạng thái phê duyệt</label>
                <select 
                  value={formData.trang_thai} 
                  onChange={(e) => setFormData({...formData, trang_thai: e.target.value as ScheduleStatus})} 
                  className="w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm font-bold"
                >
                  {Object.entries(SCHEDULE_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mô tả chi tiết hoạt động</label>
                <textarea 
                  rows={4} value={formData.mo_ta} 
                  onChange={(e) => setFormData({...formData, mo_ta: e.target.value})} 
                  className="w-full px-5 py-4 border border-slate-200 rounded-3xl text-sm outline-none focus:ring-2 focus:ring-blue-500" 
                  placeholder="Nhập chi tiết về địa điểm, định mức công việc, cán bộ phụ trách..." 
                />
              </div>
            </div>

            <div className="p-6 bg-blue-50 border border-blue-100 rounded-3xl flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-blue-600 shrink-0" />
              <div className="text-xs text-blue-800">
                <p className="font-black uppercase mb-1">Ràng buộc nghiệp vụ (QĐ 1565/QĐ-BCA)</p>
                <ul className="list-disc ml-4 space-y-1 font-medium">
                  <li>Giờ lao động trị liệu không quá 8h/ngày và xen kẽ các hoạt động giáo dục, tư vấn.</li>
                  <li>Lịch đào tạo nghề phải tuân thủ giáo trình của trung tâm giáo dục nghề nghiệp liên kết.</li>
                  <li>Mọi thay đổi về thời gian sự kiện đã phê duyệt phải được cập nhật và thông báo cho cán bộ giám sát liên quan.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
            <button type="button" onClick={() => setView('calendar')} className="px-8 py-3 bg-white border border-slate-200 text-slate-600 text-sm font-black rounded-2xl hover:bg-slate-100 transition-all uppercase tracking-widest">Hủy bỏ</button>
            <button type="submit" className="px-8 py-3 bg-blue-600 text-white text-sm font-black rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all uppercase tracking-widest">
              {editingSchedule ? 'Lưu cập nhật' : 'Xác nhận khởi tạo'}
            </button>
          </div>
        </form>
      ) : (
        view === 'calendar' ? renderCalendar() : renderList()
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl ${SCHEDULE_TYPE_COLORS[selectedEvent.loai_lich]}`}>
                  <CalendarDays className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">{selectedEvent.tieu_de}</h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{SCHEDULE_TYPE_LABELS[selectedEvent.loai_lich]}</p>
                </div>
              </div>
              <button onClick={() => setSelectedEvent(null)} className="p-2 hover:bg-slate-200 rounded-full text-slate-400"><X className="w-6 h-6" /></button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Thời gian diễn ra</p>
                  <div className="flex items-center gap-2 text-sm font-black text-slate-700">
                    <Clock className="w-4 h-4 text-blue-500" /> {selectedEvent.thoi_gian_bat_dau} - {selectedEvent.thoi_gian_ket_thuc} | {selectedEvent.ngay_bat_dau}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trạng thái</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black tracking-widest border ${
                    selectedEvent.trang_thai === ScheduleStatus.PHE_DUYET ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                  }`}>
                    {SCHEDULE_STATUS_LABELS[selectedEvent.trang_thai].toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mô tả công việc</p>
                <div className="p-4 bg-slate-50 rounded-2xl text-xs text-slate-600 leading-relaxed font-medium">
                  {selectedEvent.mo_ta || 'Không có mô tả chi tiết cho hoạt động này.'}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Danh sách phân công ({selectedEvent.assignments.length})</p>
                  <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">+ Gán thêm người</button>
                </div>
                <div className="max-h-[150px] overflow-y-auto space-y-2 pr-2">
                  {selectedEvent.assignments.map(ass => (
                    <div key={ass.id} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:shadow-sm transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-[10px] font-black">
                          {ass.addictName?.charAt(0) || ass.userName?.charAt(0)}
                        </div>
                        <span className="text-xs font-bold text-slate-700">{ass.addictName || ass.userName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input 
                          type="checkbox" 
                          checked={ass.da_tham_gia} 
                          onChange={(e) => onUpdateAssignment(selectedEvent.id, ass.profileId || '', e.target.checked)}
                          className="w-4 h-4 text-blue-600 border-slate-300 rounded" 
                        />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Chấm công</span>
                      </div>
                    </div>
                  ))}
                  {selectedEvent.assignments.length === 0 && (
                    <p className="text-xs text-slate-400 italic text-center py-4">Chưa có cán bộ hoặc học viên nào được gán vào lịch này.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="px-8 py-6 bg-white border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setSelectedEvent(null)} className="px-8 py-3 bg-slate-100 text-slate-600 text-sm font-black rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-widest">Đóng lại</button>
              <button onClick={() => { setSelectedEvent(null); openForm(selectedEvent); }} className="px-8 py-3 bg-blue-600 text-white text-sm font-black rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all uppercase tracking-widest">Sửa nội dung</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleModule;
