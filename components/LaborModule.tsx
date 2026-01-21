
import React, { useState, useMemo } from 'react';
import { 
  Wrench, 
  Plus, 
  Search, 
  Users, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  X, 
  FileText, 
  UserCheck, 
  Award, 
  Calendar,
  MoreVertical,
  AlertCircle,
  Briefcase,
  History,
  TrendingUp,
  Activity,
  Coins,
  Clock,
  MapPin,
  ClipboardList
} from 'lucide-react';
import { 
  LaborActivity, 
  LaborParticipation, 
  LaborActivityType, 
  LaborStatus, 
  Profile 
} from '../types';
import { 
  LABOR_ACTIVITY_TYPE_LABELS, 
  LABOR_STATUS_LABELS, 
  LABOR_STATUS_COLORS 
} from '../constants';

interface LaborModuleProps {
  activities: LaborActivity[];
  participations: LaborParticipation[];
  profiles: Profile[];
  onAddActivity: (data: any) => void;
  onUpdateActivity: (id: string, updates: any) => void;
  onDeleteActivity: (id: string) => void;
  onAddParticipation: (data: any) => void;
  onUpdateParticipation: (id: string, updates: any) => void;
  onDeleteParticipation: (id: string) => void;
}

const LaborModule: React.FC<LaborModuleProps> = ({ 
  activities, 
  participations, 
  profiles,
  onAddActivity,
  onUpdateActivity,
  onDeleteActivity,
  onAddParticipation,
  onUpdateParticipation,
  onDeleteParticipation
}) => {
  const [activeTab, setActiveTab] = useState<'activities' | 'attendance' | 'report'>('activities');
  const [view, setView] = useState<'list' | 'form'>('list');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form states for Activity
  const [activityForm, setActivityForm] = useState({
    ten_hoat_dong: '',
    loai_hoat_dong: LaborActivityType.TRONG_TROT,
    nguoi_giam_sat: '',
    ngay_bat_dau: new Date().toISOString().split('T')[0],
    ngay_ket_thuc: '',
    thoi_gian_hang_ngay: '08:00 - 12:00',
    dinh_muc_cong_viec: '',
    dia_diem: 'Khu sản xuất số 1',
    trang_thai: LaborStatus.CHO_PHE_DUYET,
    ghi_chu: ''
  });

  // Form states for Participation (Attendance)
  const [participationForm, setParticipationForm] = useState({
    activityId: '',
    profileId: '',
    ngay_tham_gia: new Date().toISOString().split('T')[0],
    thoi_gian_thuc_te: '4 giờ',
    hoan_than_dinh_muc: true,
    diem_danh_gia: 8,
    ket_qua: '',
    tien_cong: 50000,
    khen_thuong_ky_luat: '',
    trang_thai: LaborStatus.DANG_THAM_GIA
  });

  const filteredActivities = useMemo(() => 
    activities.filter(a => a.ten_hoat_dong.toLowerCase().includes(searchTerm.toLowerCase()) || a.ma_hoat_dong.toLowerCase().includes(searchTerm.toLowerCase())),
    [activities, searchTerm]
  );

  const filteredParticipations = useMemo(() => 
    participations.filter(p => p.addictName.toLowerCase().includes(searchTerm.toLowerCase()) || p.profileCode.toLowerCase().includes(searchTerm.toLowerCase())),
    [participations, searchTerm]
  );

  const reportStats = useMemo(() => {
    if (participations.length === 0) return { totalWages: 0, avgScore: 0, totalHours: 0 };
    const totalWages = participations.reduce((acc, curr) => acc + curr.tien_cong, 0);
    const avgScore = (participations.reduce((acc, curr) => acc + curr.diem_danh_gia, 0) / participations.length).toFixed(1);
    return { totalWages, avgScore, totalHours: participations.length * 4 }; // Mocking 4 hours per session
  }, [participations]);

  const handleActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onUpdateActivity(editingItem.id, activityForm);
    } else {
      onAddActivity(activityForm);
    }
    setView('list');
    setEditingItem(null);
  };

  const handleParticipationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onUpdateParticipation(editingItem.id, participationForm);
    } else {
      const profile = profiles.find(p => p.id === participationForm.profileId);
      const activity = activities.find(a => a.id === participationForm.activityId);
      onAddParticipation({
        ...participationForm,
        activityName: activity?.ten_hoat_dong,
        profileCode: profile?.profileCode,
        addictName: profile?.fullName || 'Chưa xác định'
      });
    }
    setView('list');
    setEditingItem(null);
  };

  const renderActivitiesList = () => (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Mã / Hoạt động</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Loại hình</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Giám sát / Địa điểm</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Định mức</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Trạng thái</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {filteredActivities.map((a) => (
            <tr key={a.id} className="hover:bg-slate-50/50 group transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800">{a.ten_hoat_dong}</span>
                  <span className="text-[10px] font-mono text-slate-400">{a.ma_hoat_dong}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="text-xs font-medium text-slate-600">{LABOR_ACTIVITY_TYPE_LABELS[a.loai_hoat_dong]}</span>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1 text-xs text-slate-600"><UserCheck className="w-3 h-3 text-blue-500" /> {a.nguoi_giam_sat}</div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium"><MapPin className="w-3 h-3" /> {a.dia_diem}</div>
                </div>
              </td>
              <td className="px-6 py-4">
                <p className="text-xs text-slate-500 line-clamp-1 italic">{a.dinh_muc_cong_viec || 'Chưa thiết lập'}</p>
              </td>
              <td className="px-6 py-4">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${LABOR_STATUS_COLORS[a.trang_thai]}`}>
                  {LABOR_STATUS_LABELS[a.trang_thai].toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button onClick={() => { setEditingItem(a); setActivityForm(a as any); setView('form'); }} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => onDeleteActivity(a.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderAttendanceList = () => (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Học viên / Hồ sơ</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Ngày / Hoạt động</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Định mức</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Điểm số</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Tiền công</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {filteredParticipations.map((p) => (
            <tr key={p.id} className="hover:bg-slate-50/50 group transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800">{p.addictName}</span>
                  <span className="text-[10px] font-mono text-slate-400">{p.profileCode}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{p.ngay_tham_gia}</span>
                  <span className="text-[10px] text-slate-500">{p.activityName}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                {p.hoan_than_dinh_muc ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-orange-400 mx-auto" />
                )}
              </td>
              <td className="px-6 py-4 text-center">
                <div className="inline-block px-2 py-1 bg-blue-50 rounded text-blue-700 font-bold text-xs border border-blue-100">
                  {p.diem_danh_gia}
                </div>
              </td>
              <td className="px-6 py-4 text-center text-xs font-black text-slate-700">
                {p.tien_cong.toLocaleString()}đ
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button onClick={() => { setEditingItem(p); setParticipationForm(p as any); setView('form'); }} className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded"><ClipboardList className="w-4 h-4" /></button>
                  <button onClick={() => onDeleteParticipation(p.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl"><Coins className="w-8 h-8" /></div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Tổng tiền công chi trả</p>
            <p className="text-3xl font-black text-slate-800">{reportStats.totalWages.toLocaleString()}đ</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><TrendingUp className="w-8 h-8" /></div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Điểm lao động TB</p>
            <p className="text-3xl font-black text-slate-800">{reportStats.avgScore}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-violet-50 text-violet-600 rounded-2xl"><Clock className="w-8 h-8" /></div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Tổng lượt giờ lao động</p>
            <p className="text-3xl font-black text-slate-800">{reportStats.totalHours}h</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-100 text-slate-600 rounded-lg"><TrendingUp className="w-5 h-5" /></div>
          <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight text-sm">Phân tích hiệu quả trị liệu</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Activity className="w-12 h-12 opacity-20 mb-4" />
          <p className="text-sm italic font-medium">Báo cáo phân tích chuyên sâu sẽ khả dụng sau khi có ít nhất 30 bản ghi chấm công</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Lao động trị liệu</h1>
          <p className="text-slate-500 text-sm mt-1">Giai đoạn 4: Cải thiện sức khỏe, rèn luyện kỷ luật và nâng cao nhận thức giá trị lao động</p>
        </div>
        {view === 'list' && activeTab !== 'report' && (
          <button 
            onClick={() => { setEditingItem(null); setView('form'); }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> 
            {activeTab === 'activities' ? 'Tạo hoạt động mới' : 'Chấm công lao động'}
          </button>
        )}
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit border border-slate-200">
        <button 
          onClick={() => { setActiveTab('activities'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'activities' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Briefcase className="w-4 h-4" /> Danh sách hoạt động
        </button>
        <button 
          onClick={() => { setActiveTab('attendance'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'attendance' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <History className="w-4 h-4" /> Chấm công & Đánh giá
        </button>
        <button 
          onClick={() => { setActiveTab('report'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'report' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <TrendingUp className="w-4 h-4" /> Báo cáo lao động
        </button>
      </div>

      {view === 'list' ? (
        activeTab === 'report' ? renderReport() : (
          <>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder={activeTab === 'activities' ? "Tìm mã, tên hoạt động..." : "Tìm tên học viên, hồ sơ..."} 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            {activeTab === 'activities' ? renderActivitiesList() : renderAttendanceList()}
          </>
        )
      ) : (
        <form onSubmit={activeTab === 'activities' ? handleActivitySubmit : handleParticipationSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase text-xs">
              {activeTab === 'activities' ? (editingItem ? 'Cập nhật hoạt động' : 'Khởi tạo hoạt động lao động mới') : (editingItem ? 'Cập nhật đánh giá lao động' : 'Chấm công hàng ngày')}
            </h3>
          </div>
          
          <div className="p-6 space-y-6">
            {activeTab === 'activities' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tên hoạt động <span className="text-red-500">*</span></label>
                  <input required type="text" value={activityForm.ten_hoat_dong} onChange={(e) => setActivityForm({...activityForm, ten_hoat_dong: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="VD: Trồng rau sạch khu 1" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Loại hoạt động</label>
                  <select value={activityForm.loai_hoat_dong} onChange={(e) => setActivityForm({...activityForm, loai_hoat_dong: e.target.value as LaborActivityType})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    {Object.entries(LABOR_ACTIVITY_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cán bộ giám sát</label>
                  <input type="text" value={activityForm.nguoi_giam_sat} onChange={(e) => setActivityForm({...activityForm, nguoi_giam_sat: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Địa điểm</label>
                  <input type="text" value={activityForm.dia_diem} onChange={(e) => setActivityForm({...activityForm, dia_diem: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày bắt đầu</label>
                  <input type="date" value={activityForm.ngay_bat_dau} onChange={(e) => setActivityForm({...activityForm, ngay_bat_dau: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Thời gian hàng ngày</label>
                  <input type="text" value={activityForm.thoi_gian_hang_ngay} onChange={(e) => setActivityForm({...activityForm, thoi_gian_hang_ngay: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="VD: 07:00 - 11:00" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Định mức công việc (QĐ 1565)</label>
                  <textarea rows={3} value={activityForm.dinh_muc_cong_viec} onChange={(e) => setActivityForm({...activityForm, dinh_muc_cong_viec: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Mô tả số lượng/chất lượng sản phẩm dự kiến..." />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hoạt động tham gia <span className="text-red-500">*</span></label>
                  <select required value={participationForm.activityId} onChange={(e) => setParticipationForm({...participationForm, activityId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option value="">-- Chọn hoạt động --</option>
                    {activities.map(a => <option key={a.id} value={a.id}>{a.ma_hoat_dong} - {a.ten_hoat_dong}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Học viên (Hồ sơ) <span className="text-red-500">*</span></label>
                  <select required value={participationForm.profileId} onChange={(e) => setParticipationForm({...participationForm, profileId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option value="">-- Chọn đối tượng --</option>
                    {profiles.map(p => <option key={p.id} value={p.id}>{p.profileCode} - {p.fullName}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày tham gia</label>
                  <input type="date" value={participationForm.ngay_tham_gia} onChange={(e) => setParticipationForm({...participationForm, ngay_tham_gia: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Thời gian thực tế</label>
                  <input type="text" value={participationForm.thoi_gian_thuc_te} onChange={(e) => setParticipationForm({...participationForm, thoi_gian_thuc_te: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="VD: 3 giờ 30 phút" />
                </div>
                
                {editingItem && (
                  <>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Điểm đánh giá lao động (0-10)</label>
                      <input type="number" min="0" max="10" step="0.5" value={participationForm.diem_danh_gia} onChange={(e) => setParticipationForm({...participationForm, diem_danh_gia: parseFloat(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-blue-600" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tiền công / Thưởng (VND)</label>
                      <input type="number" value={participationForm.tien_cong} onChange={(e) => setParticipationForm({...participationForm, tien_cong: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-emerald-600" />
                    </div>
                    <div className="flex items-center gap-3 py-2">
                      <input 
                        type="checkbox" id="quota_reached"
                        checked={participationForm.hoan_than_dinh_muc} 
                        onChange={(e) => setParticipationForm({...participationForm, hoan_than_dinh_muc: e.target.checked})}
                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" 
                      />
                      <label htmlFor="quota_reached" className="text-xs font-bold text-slate-600 uppercase tracking-tight">Hoàn thành định mức công việc</label>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Khen thưởng / Kỷ luật</label>
                      <select value={participationForm.trang_thai} onChange={(e) => setParticipationForm({...participationForm, trang_thai: e.target.value as LaborStatus})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                        {Object.entries(LABOR_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                      </select>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ghi nhận kết quả / Nhận xét</label>
                      <textarea rows={3} value={participationForm.ket_qua} onChange={(e) => setParticipationForm({...participationForm, ket_qua: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Mô tả thái độ, tinh thần tự giác và chất lượng lao động..." />
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <button type="button" onClick={() => setView('list')} className="px-6 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">Hủy bỏ</button>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
              {editingItem ? 'Lưu cập nhật' : 'Xác nhận chấm công'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default LaborModule;
