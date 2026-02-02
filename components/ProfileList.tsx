
import React, { useState, useMemo } from 'react';
import { 
  MoreHorizontal, 
  Eye, 
  Edit2, 
  Trash2, 
  UserPlus, 
  Filter,
  ChevronRight,
  Download,
  RefreshCw,
  X,
  CheckCircle2,
  AlertCircle,
  Search,
  ChevronDown,
  ChevronUp,
  MapPin,
  Calendar,
  User,
  IdCard,
  FileSpreadsheet,
  ArrowRightCircle,
  ShieldCheck,
  CheckSquare,
  Square,
  Loader2
} from 'lucide-react';
import { Profile, ProfileType, Stage, Status, Gender } from '../types';
import { 
  PROFILE_TYPE_LABELS, 
  STAGE_LABELS, 
  STATUS_COLORS, 
  NATIONALITIES 
} from '../constants';

interface ProfileListProps {
  profiles: Profile[];
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, newStage: Stage, newStatus: Status) => void;
  onCreate: () => void;
}

const PROVINCES = [
  'Hà Nội', 'TP. Hồ Chí Minh', 'Hải Phòng', 'Đà Nẵng', 'Cần Thơ',
  'Bắc Giang', 'Bắc Ninh', 'Quảng Ninh', 'Nghệ An', 'Hà Tĩnh', 'Thanh Hóa',
  'Lâm Đồng', 'Đắk Lắk', 'Bình Dương', 'Đồng Nai', 'Long An', 'Tiền Giang'
].sort();

const ProfileList: React.FC<ProfileListProps> = ({ profiles, onView, onEdit, onDelete, onStatusChange, onCreate }) => {
  // Filter States
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);
  const [filters, setFilters] = useState({
    fullName: '',
    cccd: '',
    gender: '',
    ageMin: '',
    ageMax: '',
    province: '',
    stage: '',
    type: '',
    status: '',
    category: '',
    profileCode: ''
  });

  // Bulk Selection States
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isBulkProcessing, setIsBulkProcessing] = useState(false);

  // Helper: Calculate age
  const calculateAge = (dob: string) => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  // Filter Logic
  const filteredProfiles = useMemo(() => {
    return profiles.filter(p => {
      const age = calculateAge(p.dob);
      const matchFullName = !filters.fullName || p.fullName.toLowerCase().includes(filters.fullName.toLowerCase());
      const matchCccd = !filters.cccd || p.addictCccd.includes(filters.cccd);
      const matchGender = !filters.gender || p.gender === filters.gender;
      const matchAgeMin = !filters.ageMin || age >= parseInt(filters.ageMin);
      const matchAgeMax = !filters.ageMax || age <= parseInt(filters.ageMax);
      const matchProvince = !filters.province || (p.permanentAddress && p.permanentAddress.includes(filters.province));
      const matchStage = !filters.stage || p.currentStage.toString() === filters.stage;
      const matchType = !filters.type || p.type === filters.type;
      const matchStatus = !filters.status || p.status === filters.status;
      const matchCategory = !filters.category || p.profileCategory === filters.category;
      const matchCode = !filters.profileCode || p.profileCode.toLowerCase().includes(filters.profileCode.toLowerCase());
      
      return matchFullName && matchCccd && matchGender && matchAgeMin && matchAgeMax && 
             matchProvince && matchStage && matchType && matchStatus && matchCategory && matchCode;
    });
  }, [profiles, filters]);

  // Bulk Action Logic
  const selectedProfiles = useMemo(() => 
    profiles.filter(p => selectedIds.includes(p.id)), 
    [profiles, selectedIds]
  );

  const canBulkChangeStage = useMemo(() => {
    if (selectedIds.length === 0) return false;
    const stages = new Set(selectedProfiles.map(p => p.currentStage));
    return stages.size === 1; // Only if all are in the same stage
  }, [selectedProfiles, selectedIds]);

  const handleApplyFilter = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 500);
  };

  const resetFilters = () => {
    setFilters({
      fullName: '', cccd: '', gender: '', ageMin: '', ageMax: '',
      province: '', stage: '', type: '', status: '', category: '', profileCode: ''
    });
  };

  const updateFilter = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredProfiles.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProfiles.map(p => p.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBulkAction = (action: string) => {
    setIsBulkProcessing(true);
    setTimeout(() => {
      alert(`Đã thực hiện: ${action} cho ${selectedIds.length} hồ sơ.`);
      setIsBulkProcessing(false);
      setSelectedIds([]);
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700 pb-20 relative">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight uppercase">Danh sách hồ sơ người nghiện</h1>
          <p className="text-slate-500 text-sm mt-1 font-medium italic">CMS ADDICTION MANAGEMENT SYSTEM • LAW 2025</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 shadow-sm transition-all active:scale-95">
            <Download className="w-4 h-4" /> Xuất Excel
          </button>
          <button 
            onClick={onCreate}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-95"
          >
            <UserPlus className="w-4 h-4" /> Tạo hồ sơ mới
          </button>
        </div>
      </div>

      {/* FILTER SYSTEM */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden transition-all duration-300">
        <div className="p-6">
          <div className="flex flex-wrap items-end gap-4">
            {/* Basic Filters (Always Visible) */}
            <div className="flex-1 min-w-[200px] space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Họ và tên</label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" placeholder="Tìm tên..." value={filters.fullName} onChange={e => updateFilter('fullName', e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
              </div>
            </div>
            <div className="w-48 space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Số CCCD</label>
              <input 
                type="text" placeholder="12 số..." value={filters.cccd} onChange={e => updateFilter('cccd', e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
            <div className="w-48 space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Giai đoạn</label>
              <select value={filters.stage} onChange={e => updateFilter('stage', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Tất cả giai đoạn</option>
                {Object.entries(STAGE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div className="w-48 space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Trạng thái</label>
              <select value={filters.status} onChange={e => updateFilter('status', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Tất cả trạng thái</option>
                {Object.values(Status).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={handleApplyFilter}
                className="px-6 py-2.5 bg-slate-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all flex items-center gap-2"
              >
                {isFiltering ? <Loader2 className="w-3 h-3 animate-spin" /> : <Filter className="w-3 h-3" />} Áp dụng
              </button>
              <button 
                onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                className={`p-2.5 rounded-xl border transition-all ${isAdvancedOpen ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-200 text-slate-400 hover:bg-slate-50'}`}
              >
                {isAdvancedOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Advanced Filter Panel (Collapsible) */}
          {isAdvancedOpen && (
            <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-5 gap-6 animate-in slide-in-from-top-4 duration-300">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Giới tính</label>
                <select value={filters.gender} onChange={e => updateFilter('gender', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none">
                  <option value="">Tất cả</option>
                  <option value={Gender.MALE}>Nam</option>
                  <option value={Gender.FEMALE}>Nữ</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Độ tuổi (Từ - Đến)</label>
                <div className="flex items-center gap-2">
                  <input type="number" placeholder="Min" value={filters.ageMin} onChange={e => updateFilter('ageMin', e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold" />
                  <span className="text-slate-300">-</span>
                  <input type="number" placeholder="Max" value={filters.ageMax} onChange={e => updateFilter('ageMax', e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Quê quán (Tỉnh/TP)</label>
                <select value={filters.province} onChange={e => updateFilter('province', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none">
                  <option value="">Tất cả tỉnh thành</option>
                  {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Phân loại BCA</label>
                <select value={filters.category} onChange={e => updateFilter('category', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none">
                  <option value="">Tất cả</option>
                  <option value="MT">MT</option><option value="MT1">MT1</option><option value="MT2">MT2</option><option value="MT3">MT3</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Mã hồ sơ hệ thống</label>
                <input type="text" placeholder="HS-..." value={filters.profileCode} onChange={e => updateFilter('profileCode', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold outline-none" />
              </div>
            </div>
          )}

          {isAdvancedOpen && (
            <div className="mt-6 flex justify-end">
              <button onClick={resetFilters} className="text-[10px] font-black text-rose-500 hover:text-rose-700 uppercase tracking-widest flex items-center gap-1.5 transition-all">
                <RefreshCw className="w-3 h-3" /> Xóa tất cả bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>

      {/* BULK ACTIONS BAR (Floating) */}
      {selectedIds.length > 0 && (
        <div className="bg-slate-900 text-white p-4 rounded-3xl shadow-2xl flex items-center justify-between animate-in slide-in-from-top-10 duration-300 sticky top-2 z-50 ring-4 ring-white">
          <div className="flex items-center gap-6 pl-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center font-black text-sm">{selectedIds.length}</div>
              <span className="text-[11px] font-black uppercase tracking-widest">Hồ sơ được chọn</span>
            </div>
            <button onClick={() => setSelectedIds([])} className="text-[10px] font-bold text-slate-400 hover:text-white uppercase tracking-tighter transition-colors underline">Bỏ chọn tất cả</button>
          </div>
          
          <div className="flex gap-2">
            <button onClick={() => handleBulkAction('Xuất báo cáo')} className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Xuất báo cáo
            </button>
            <button 
              disabled={!canBulkChangeStage || isBulkProcessing}
              onClick={() => handleBulkAction('Chuyển giai đoạn')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${canBulkChangeStage ? 'bg-blue-600 hover:bg-blue-500' : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'}`}
            >
              {isBulkProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRightCircle className="w-4 h-4" />}
              Chuyển giai đoạn
            </button>
            <button onClick={() => handleBulkAction('Chuyển trạng thái')} className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Chuyển trạng thái
            </button>
          </div>
        </div>
      )}

      {/* TABLE CONTENT */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-5 w-10">
                  <button onClick={toggleSelectAll} className="p-1 text-slate-300 hover:text-blue-600 transition-colors">
                    {selectedIds.length === filteredProfiles.length && filteredProfiles.length > 0 ? <CheckSquare className="w-5 h-5 text-blue-600" /> : <Square className="w-5 h-5" />}
                  </button>
                </th>
                <th className="px-4 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Học viên định danh</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Mã hồ sơ (BCA)</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tiến độ 5 Giai đoạn</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Loại hình</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Trạng thái</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredProfiles.map((profile) => (
                <tr key={profile.id} className={`hover:bg-blue-50/20 transition-all group ${selectedIds.includes(profile.id) ? 'bg-blue-50/40' : ''}`}>
                  <td className="px-6 py-5">
                    <button onClick={() => toggleSelect(profile.id)} className="p-1 text-slate-300 hover:text-blue-600 transition-colors">
                      {selectedIds.includes(profile.id) ? <CheckSquare className="w-5 h-5 text-blue-600" /> : <Square className="w-5 h-5" />}
                    </button>
                  </td>
                  <td className="px-4 py-5">
                    <div className="flex items-center">
                      <div className="h-11 w-11 rounded-2xl bg-slate-100 flex-shrink-0 mr-4 overflow-hidden border border-slate-200 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                        <img src={`https://picsum.photos/seed/${profile.addictCccd}/100/100`} alt="avatar" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-800 uppercase tracking-tight">{profile.fullName}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                           <p className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 rounded uppercase">{calculateAge(profile.dob)} tuổi</p>
                           <p className="text-[10px] font-mono font-bold text-slate-400 tracking-tighter">CCCD: {profile.addictCccd}</p>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-slate-600 font-mono tracking-tight">{profile.profileCode}</span>
                      <span className="text-[9px] font-black text-blue-500 uppercase mt-0.5">Mã BCA: {profile.profileCategory}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="w-full max-w-[160px]">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-black text-blue-600 uppercase tracking-tighter">GĐ {profile.currentStage}/5</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter truncate max-w-[100px]">{STAGE_LABELS[profile.currentStage]}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out" 
                          style={{ width: `${(profile.currentStage / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-[9px] font-black px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-tighter inline-block min-w-[100px]">
                      {PROFILE_TYPE_LABELS[profile.type]}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[9px] font-black px-3 py-1 rounded-full border tracking-widest uppercase shadow-sm ${STATUS_COLORS[profile.status]}`}>
                      {profile.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <button onClick={() => onView(profile.id)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-xl transition-colors border border-transparent hover:border-blue-100" title="Chi tiết">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => onEdit(profile.id)} className="p-2 hover:bg-emerald-50 text-emerald-600 rounded-xl transition-colors border border-transparent hover:border-emerald-100" title="Sửa">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDelete(profile.id)} className="p-2 hover:bg-rose-50 text-rose-600 rounded-xl transition-colors border border-transparent hover:border-rose-100" title="Xóa">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-slate-600 group-hover:hidden transition-all">
                      <MoreHorizontal className="w-6 h-6" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProfiles.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-24 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <div className="w-20 h-20 bg-slate-50 rounded-[32px] flex items-center justify-center mb-4 border-2 border-dashed border-slate-200">
                         <AlertCircle className="w-10 h-10 opacity-20" />
                      </div>
                      <p className="text-sm font-black uppercase tracking-widest text-slate-500">Không tìm thấy hồ sơ phù hợp</p>
                      <p className="text-xs text-slate-400 mt-2 font-medium">Vui lòng kiểm tra lại điều kiện lọc hoặc từ khóa tìm kiếm</p>
                      <button onClick={resetFilters} className="mt-6 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] border-2 border-blue-100 px-6 py-2.5 rounded-2xl hover:bg-blue-50 transition-all">Thiết lập lại bộ lọc</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* PAGINATION */}
        <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hiển thị {filteredProfiles.length} kết quả</p>
          <div className="flex gap-2">
            <button disabled className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black text-slate-400 cursor-not-allowed uppercase">Trước</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-blue-100">1</button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black text-slate-600 hover:bg-slate-50 uppercase">Sau</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileList;
