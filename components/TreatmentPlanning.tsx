
import React, { useState, useMemo } from 'react';
import { 
  ClipboardCheck, 
  Plus, 
  Search, 
  Filter, 
  RefreshCw, 
  Eye, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  X,
  FileText,
  Calendar,
  User,
  AlertCircle,
  MoreVertical
} from 'lucide-react';
import { TreatmentPlan, PlanStatus, ProfileType, Profile } from '../types';
import { PROFILE_TYPE_LABELS } from '../constants';

interface TreatmentPlanningProps {
  plans: TreatmentPlan[];
  profiles: Profile[];
  onAddPlan: (plan: any) => void;
  onUpdatePlan: (id: string, updates: any) => void;
  onDeletePlan: (id: string) => void;
}

const PLAN_STATUS_LABELS: Record<PlanStatus, string> = {
  [PlanStatus.CHO_DUYET]: 'Chờ duyệt',
  [PlanStatus.DANG_DUYET]: 'Đang duyệt',
  [PlanStatus.DA_DUYET]: 'Đã duyệt',
  [PlanStatus.HOAN_THANH]: 'Hoàn thành',
  [PlanStatus.TU_CHOI]: 'Từ chối',
  [PlanStatus.DIEU_CHINH]: 'Điều chỉnh'
};

const PLAN_STATUS_COLORS: Record<PlanStatus, string> = {
  [PlanStatus.CHO_DUYET]: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  [PlanStatus.DANG_DUYET]: 'bg-blue-100 text-blue-700 border-blue-200',
  [PlanStatus.DA_DUYET]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [PlanStatus.HOAN_THANH]: 'bg-purple-100 text-purple-700 border-purple-200',
  [PlanStatus.TU_CHOI]: 'bg-red-100 text-red-700 border-red-200',
  [PlanStatus.DIEU_CHINH]: 'bg-orange-100 text-orange-700 border-orange-200'
};

const TreatmentPlanning: React.FC<TreatmentPlanningProps> = ({ plans, profiles, onAddPlan, onUpdatePlan, onDeletePlan }) => {
  const [view, setView] = useState<'list' | 'form'>('list');
  const [editingPlan, setEditingPlan] = useState<TreatmentPlan | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [formData, setFormData] = useState({
    profileId: '',
    durationMonths: 24,
    goals: '',
    medicalMeasures: '',
    educationalMeasures: '',
    vocationalMeasures: '',
    reintegrationMeasures: '',
    assignedStaff: 'Bs. Nguyễn Văn A'
  });

  const filteredPlans = useMemo(() => {
    return plans.filter(p => {
      const matchStatus = !filterStatus || p.status === filterStatus;
      const matchSearch = !searchTerm || 
        p.planCode.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.addictName.toLowerCase().includes(searchTerm.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [plans, filterStatus, searchTerm]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.durationMonths < 24) {
      alert("Thời gian cai nghiện phải tối thiểu 24 tháng theo Luật 2025.");
      return;
    }

    const profile = profiles.find(p => p.id === formData.profileId);
    if (!profile) {
      alert("Vui lòng chọn hồ sơ người nghiện.");
      return;
    }

    if (editingPlan) {
      onUpdatePlan(editingPlan.id, formData);
    } else {
      onAddPlan({
        ...formData,
        addictName: "Trần Xuất Nhập", // Mock name
        profileCode: profile.profileCode,
        type: profile.type,
      });
    }
    setView('list');
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      profileId: '',
      durationMonths: 24,
      goals: '',
      medicalMeasures: '',
      educationalMeasures: '',
      vocationalMeasures: '',
      reintegrationMeasures: '',
      assignedStaff: 'Bs. Nguyễn Văn A'
    });
    setEditingPlan(null);
  };

  const handleEdit = (plan: TreatmentPlan) => {
    setEditingPlan(plan);
    setFormData({
      profileId: plan.profileId,
      durationMonths: plan.durationMonths,
      goals: plan.goals,
      medicalMeasures: plan.medicalMeasures || '',
      educationalMeasures: plan.educationalMeasures || '',
      vocationalMeasures: plan.vocationalMeasures || '',
      reintegrationMeasures: plan.reintegrationMeasures || '',
      assignedStaff: plan.assignedStaff || 'Bs. Nguyễn Văn A'
    });
    setView('form');
  };

  const handleApprove = (id: string) => {
    if (window.confirm("Phê duyệt kế hoạch này?")) {
      onUpdatePlan(id, { status: PlanStatus.DA_DUYET, approvedAt: new Date().toISOString().split('T')[0] });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Kế hoạch cai nghiện</h1>
          <p className="text-slate-500 text-sm mt-1">Giai đoạn 3: Xây dựng lộ trình điều trị và phục hồi hành vi</p>
        </div>
        {view === 'list' ? (
          <button 
            onClick={() => { resetForm(); setView('form'); }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> Lập kế hoạch mới
          </button>
        ) : (
          <button 
            onClick={() => setView('list')}
            className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 transition-all"
          >
            Quay lại danh sách
          </button>
        )}
      </div>

      {view === 'list' ? (
        <>
          {/* Filters */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Tìm mã KH, tên người nghiện..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg py-2 px-3 outline-none focus:ring-2 focus:ring-blue-500 min-w-[160px]"
            >
              <option value="">Tất cả trạng thái</option>
              {Object.entries(PLAN_STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            {(filterStatus || searchTerm) && (
              <button onClick={() => { setFilterStatus(''); setSearchTerm(''); }} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
                <RefreshCw className="w-3 h-3" /> Xóa lọc
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Mã Kế hoạch</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Người nghiện</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Thời gian</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Trạng thái</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Ngày lập</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPlans.map((plan) => (
                  <tr key={plan.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-bold text-slate-700">{plan.planCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-slate-800">{plan.addictName}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{plan.profileCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-slate-600">{plan.durationMonths} tháng</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${PLAN_STATUS_COLORS[plan.status]}`}>
                        {PLAN_STATUS_LABELS[plan.status].toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-slate-500">{plan.createdAt}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        {plan.status === PlanStatus.CHO_DUYET && (
                          <button 
                            onClick={() => handleApprove(plan.id)}
                            className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded" 
                            title="Phê duyệt"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        <button onClick={() => handleEdit(plan)} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded" title="Sửa">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => onDeletePlan(plan.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded" title="Xóa">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredPlans.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-20 text-center">
                      <div className="flex flex-col items-center text-slate-400">
                        <AlertCircle className="w-12 h-12 opacity-20 mb-3" />
                        <p className="text-sm">Chưa có kế hoạch cai nghiện nào</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-800">Thông tin đối tượng</h3>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hồ sơ liên kết</label>
                  <select 
                    required
                    value={formData.profileId}
                    onChange={(e) => setFormData({...formData, profileId: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="">-- Chọn hồ sơ --</option>
                    {profiles.map(p => (
                      <option key={p.id} value={p.id}>{p.profileCode} - Trần Xuất Nhập</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Thời gian cai nghiện (tháng)</label>
                  <input 
                    type="number" 
                    min={24}
                    value={formData.durationMonths}
                    onChange={(e) => setFormData({...formData, durationMonths: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-blue-600 bg-blue-50"
                  />
                  <p className="text-[10px] text-orange-600 font-medium">Lưu ý: Tối thiểu 24 tháng theo Luật 2025.</p>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cán bộ phụ trách</label>
                  <input 
                    type="text" 
                    value={formData.assignedStaff}
                    onChange={(e) => setFormData({...formData, assignedStaff: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <span className="font-bold text-slate-800 uppercase text-xs">Mục tiêu & Biện pháp cụ thể</span>
                </div>
                
                <div className="p-6 space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mục tiêu chung</label>
                    <textarea 
                      required
                      rows={3}
                      value={formData.goals}
                      onChange={(e) => setFormData({...formData, goals: e.target.value})}
                      placeholder="VD: Cắt cơn hoàn toàn, phục hồi sức khỏe và hành vi nhân cách..."
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Biện pháp Y tế (GĐ 2)</label>
                      <textarea 
                        rows={4}
                        value={formData.medicalMeasures}
                        onChange={(e) => setFormData({...formData, medicalMeasures: e.target.value})}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Giáo dục & Phục hồi hành vi</label>
                      <textarea 
                        rows={4}
                        value={formData.educationalMeasures}
                        onChange={(e) => setFormData({...formData, educationalMeasures: e.target.value})}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lao động trị liệu & Học nghề</label>
                      <textarea 
                        rows={4}
                        value={formData.vocationalMeasures}
                        onChange={(e) => setFormData({...formData, vocationalMeasures: e.target.value})}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Chuẩn bị tái hòa nhập</label>
                      <textarea 
                        rows={4}
                        value={formData.reintegrationMeasures}
                        onChange={(e) => setFormData({...formData, reintegrationMeasures: e.target.value})}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setView('list')}
                  className="px-8 py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Hủy bỏ
                </button>
                <button 
                  type="submit"
                  className="px-8 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-200"
                >
                  {editingPlan ? 'Cập nhật kế hoạch' : 'Lưu & Gửi phê duyệt'}
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default TreatmentPlanning;
