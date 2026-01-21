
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
  AlertCircle
} from 'lucide-react';
import { Profile, ProfileType, Stage, Status } from '../types';
import { PROFILE_TYPE_LABELS, STAGE_LABELS, STATUS_COLORS } from '../constants';

interface ProfileListProps {
  profiles: Profile[];
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, newStage: Stage, newStatus: Status) => void;
  onCreate: () => void;
}

const StageChangeModal = ({ 
  profile, 
  isOpen, 
  onClose, 
  onConfirm 
}: { 
  profile: Profile | null, 
  isOpen: boolean, 
  onClose: () => void, 
  onConfirm: (stage: Stage, status: Status, reason: string) => void 
}) => {
  const [selectedStage, setSelectedStage] = useState<Stage>(profile?.currentStage || Stage.TIEP_NHAN);
  const [selectedStatus, setSelectedStatus] = useState<Status>(profile?.status || Status.CHO_DUYET);
  const [reason, setReason] = useState('');

  if (!isOpen || !profile) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h3 className="font-bold text-slate-800">Cập nhật trạng thái hồ sơ</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-full text-slate-400"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 mb-2">
            <p className="text-xs text-blue-600 font-bold uppercase mb-1">Hồ sơ hiện tại</p>
            <p className="text-sm font-semibold text-slate-800">Mã: {profile.profileCode}</p>
            <p className="text-xs text-slate-500">Đối tượng: {profile.fullName}</p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Chuyển đến Giai đoạn</label>
            <select 
              value={selectedStage}
              onChange={(e) => setSelectedStage(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.entries(STAGE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Trạng thái mới</label>
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as Status)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.values(Status).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Lý do thay đổi</label>
            <textarea 
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Nhập lý do chuyển trạng thái hoặc ghi chú..."
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">Hủy</button>
          <button 
            onClick={() => onConfirm(selectedStage, selectedStatus, reason)}
            className="flex-1 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-all"
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
};

const ProfileList: React.FC<ProfileListProps> = ({ profiles, onView, onEdit, onDelete, onStatusChange, onCreate }) => {
  const [filterStage, setFilterStage] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  const [statusModal, setStatusModal] = useState<{ isOpen: boolean, profile: Profile | null }>({
    isOpen: false,
    profile: null
  });

  const filteredProfiles = useMemo(() => {
    return profiles.filter(p => {
      const matchStage = !filterStage || p.currentStage.toString() === filterStage;
      const matchType = !filterType || p.type === filterType;
      const matchStatus = !filterStatus || p.status === filterStatus;
      const matchSearch = !searchTerm || 
        p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.addictCccd.includes(searchTerm) || 
        p.profileCode.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchStage && matchType && matchStatus && matchSearch;
    });
  }, [profiles, filterStage, filterType, filterStatus, searchTerm]);

  const handleStatusUpdate = (stage: Stage, status: Status, reason: string) => {
    if (statusModal.profile) {
      onStatusChange(statusModal.profile.id, stage, status);
      setStatusModal({ isOpen: false, profile: null });
    }
  };

  const resetFilters = () => {
    setFilterStage('');
    setFilterType('');
    setFilterStatus('');
    setSearchTerm('');
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Danh sách hồ sơ người nghiện</h1>
          <p className="text-slate-500 text-sm mt-1">Quản lý và theo dõi quá trình cai nghiện của từng cá nhân</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50">
            <Download className="w-4 h-4" /> Xuất Excel
          </button>
          <button 
            onClick={onCreate}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-all"
          >
            <UserPlus className="w-4 h-4" /> Tạo hồ sơ mới
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2 text-slate-500">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Bộ lọc:</span>
        </div>
        <div className="flex flex-wrap gap-3 flex-1">
          <select 
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            className="text-sm border-slate-200 rounded-lg py-2 px-3 focus:ring-2 focus:ring-blue-500 outline-none min-w-[160px]"
          >
            <option value="">Tất cả giai đoạn</option>
            {Object.entries(STAGE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="text-sm border-slate-200 rounded-lg py-2 px-3 focus:ring-2 focus:ring-blue-500 outline-none min-w-[160px]"
          >
            <option value="">Tất cả loại hình</option>
            {Object.entries(PROFILE_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm border-slate-200 rounded-lg py-2 px-3 focus:ring-2 focus:ring-blue-500 outline-none min-w-[160px]"
          >
            <option value="">Tất cả trạng thái</option>
            {Object.values(Status).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {(filterStage || filterType || filterStatus || searchTerm) && (
            <button onClick={resetFilters} className="text-sm text-blue-600 font-bold hover:underline ml-2 flex items-center gap-1">
              <RefreshCw className="w-3 h-3" /> Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Table Content */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Người nghiện</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Mã hồ sơ</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Giai đoạn</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Loại hình</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredProfiles.map((profile) => (
                <tr key={profile.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-slate-200 flex-shrink-0 mr-3 overflow-hidden border border-slate-300">
                        <img src={`https://picsum.photos/seed/${profile.addictCccd}/100/100`} alt="avatar" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{profile.fullName}</p>
                        <p className="text-[10px] font-mono text-slate-500">{profile.addictCccd}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600">{profile.profileCode}</td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-[140px]">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tight">GĐ {profile.currentStage}/5</span>
                        <span className="text-[10px] font-medium text-slate-400">{STAGE_LABELS[profile.currentStage]}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full transition-all duration-700 ease-out" 
                          style={{ width: `${(profile.currentStage / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 uppercase">
                      {PROFILE_TYPE_LABELS[profile.type]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full border tracking-wide ${STATUS_COLORS[profile.status]}`}>
                      {profile.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <button onClick={() => setStatusModal({ isOpen: true, profile })} className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-md" title="Chuyển trạng thái">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button onClick={() => onView(profile.id)} className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md" title="Xem chi tiết">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => onEdit(profile.id)} className="p-1.5 hover:bg-emerald-100 text-emerald-600 rounded-md" title="Sửa">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDelete(profile.id)} className="p-1.5 hover:bg-red-100 text-red-600 rounded-md" title="Xóa">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <button className="p-1 text-slate-400 hover:text-slate-600 group-hover:hidden">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProfiles.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <AlertCircle className="w-12 h-12 mb-3 opacity-20" />
                      <p className="text-sm font-medium">Không tìm thấy hồ sơ phù hợp với bộ lọc</p>
                      <button onClick={resetFilters} className="mt-2 text-blue-600 text-xs font-bold hover:underline">Xóa tất cả bộ lọc</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">Đang hiển thị {filteredProfiles.length} của {profiles.length} hồ sơ tổng cộng</p>
          <div className="flex gap-2">
            <button disabled className="px-3 py-1 bg-white border border-slate-200 rounded text-xs text-slate-400 cursor-not-allowed font-bold">Trước</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-bold shadow-sm">1</button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded text-xs text-slate-600 hover:bg-slate-50 font-bold">Sau</button>
          </div>
        </div>
      </div>

      <StageChangeModal 
        isOpen={statusModal.isOpen}
        profile={statusModal.profile}
        onClose={() => setStatusModal({ isOpen: false, profile: null })}
        onConfirm={handleStatusUpdate}
      />
    </div>
  );
};

export default ProfileList;
