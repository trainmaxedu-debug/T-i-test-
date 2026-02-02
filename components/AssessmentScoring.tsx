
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
  Activity,
  User,
  AlertCircle,
  BarChart3,
  Stethoscope,
  Heart,
  BookOpen,
  Wrench
} from 'lucide-react';
import { Assessment, AssessmentType, AssessmentRank, Profile, PlanStatus } from '../types';
import { 
  ASSESSMENT_TYPE_LABELS, 
  ASSESSMENT_RANK_LABELS, 
  ASSESSMENT_RANK_COLORS, 
  DIAGNOSTIC_CRITERIA 
} from '../constants';

interface AssessmentScoringProps {
  assessments: Assessment[];
  profiles: Profile[];
  onAdd: (assessment: any) => void;
  onUpdate: (id: string, updates: any) => void;
  onDelete: (id: string) => void;
}

const AssessmentScoring: React.FC<AssessmentScoringProps> = ({ assessments, profiles, onAdd, onUpdate, onDelete }) => {
  const [view, setView] = useState<'list' | 'form'>('list');
  const [editingAssessment, setEditingAssessment] = useState<Assessment | null>(null);
  const [filterType, setFilterType] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [formData, setFormData] = useState({
    profileId: '',
    loai_danh_gia: AssessmentType.BAN_DAU,
    ngay_danh_gia: new Date().toISOString().split('T')[0],
    nguoi_danh_gia: 'Cán bộ Lê Quang Đức',
    muc_do_nghien_ban_dau: {
      criteria1: false,
      criteria2: false,
      criteria3: false,
      criteria4: false,
      criteria5: false,
      criteria6: false,
    },
    diem_suc_khoe: 50,
    diem_han_vi: 50,
    diem_hoc_tap: 50,
    diem_lao_dong: 50,
    ghi_chu: ''
  });

  const calculateRank = (total: number): AssessmentRank => {
    if (total >= 320) return AssessmentRank.XUAT_SAC;
    if (total >= 280) return AssessmentRank.TOT;
    if (total >= 240) return AssessmentRank.KHA;
    if (total >= 160) return AssessmentRank.TRUNG_BINH;
    if (total >= 80) return AssessmentRank.YEU;
    return AssessmentRank.KEM;
  };

  const filteredAssessments = useMemo(() => {
    return assessments.filter(a => {
      const matchType = !filterType || a.loai_danh_gia === filterType;
      const matchSearch = !searchTerm || 
        a.addictName.toLowerCase().includes(searchTerm.toLowerCase()) || 
        a.profileCode.toLowerCase().includes(searchTerm.toLowerCase());
      return matchType && matchSearch;
    });
  }, [assessments, filterType, searchTerm]);

  const resetForm = () => {
    setFormData({
      profileId: '',
      loai_danh_gia: AssessmentType.BAN_DAU,
      ngay_danh_gia: new Date().toISOString().split('T')[0],
      nguoi_danh_gia: 'Cán bộ Lê Quang Đức',
      muc_do_nghien_ban_dau: {
        criteria1: false, criteria2: false, criteria3: false,
        criteria4: false, criteria5: false, criteria6: false,
      },
      diem_suc_khoe: 50,
      diem_han_vi: 50,
      diem_hoc_tap: 50,
      diem_lao_dong: 50,
      ghi_chu: ''
    });
    setEditingAssessment(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const profile = profiles.find(p => p.id === formData.profileId);
    if (!profile) return alert('Vui lòng chọn hồ sơ người nghiện');

    const total = formData.diem_suc_khoe + formData.diem_han_vi + formData.diem_hoc_tap + formData.diem_lao_dong;
    const rank = calculateRank(total);

    const payload = {
      ...formData,
      addictName: profile.fullName,
      profileCode: profile.profileCode,
      tong_diem: total,
      xep_loai: rank,
      trang_thai: PlanStatus.DA_DUYET
    };

    if (editingAssessment) {
      onUpdate(editingAssessment.id, payload);
    } else {
      onAdd(payload);
    }
    setView('list');
    resetForm();
  };

  const handleEdit = (a: Assessment) => {
    setEditingAssessment(a);
    setFormData({
      profileId: a.profileId,
      loai_danh_gia: a.loai_danh_gia,
      ngay_danh_gia: a.ngay_danh_gia,
      nguoi_danh_gia: a.nguoi_danh_gia,
      // Fix: Cast muc_do_nghien_ban_dau to any to satisfy the inferred state type in formData
      muc_do_nghien_ban_dau: a.muc_do_nghien_ban_dau as any,
      diem_suc_khoe: a.diem_suc_khoe,
      diem_han_vi: a.diem_han_vi,
      diem_hoc_tap: a.diem_hoc_tap,
      diem_lao_dong: a.diem_lao_dong,
      ghi_chu: a.ghi_chu
    });
    setView('form');
  };

  const addictionCriteriaCount = Object.values(formData.muc_do_nghien_ban_dau).filter(v => v).length;

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Đánh giá & Chấm điểm</h1>
          <p className="text-slate-500 text-sm mt-1">Giai đoạn 2: Đánh giá tình trạng nghiện và kết quả tuân thủ</p>
        </div>
        {view === 'list' ? (
          <button 
            onClick={() => { resetForm(); setView('form'); }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> Tạo đánh giá mới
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
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Tìm hồ sơ, tên..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg py-2 px-3 outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]"
            >
              <option value="">Tất cả loại đánh giá</option>
              {Object.entries(ASSESSMENT_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Đối tượng</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Loại đánh giá</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase text-center">Tổng điểm</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Xếp loại</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Ngày đánh giá</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAssessments.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-800">{a.addictName}</span>
                        <span className="text-[10px] font-mono text-slate-400">{a.profileCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-slate-600">{ASSESSMENT_TYPE_LABELS[a.loai_danh_gia]}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-bold text-sm">
                        {a.tong_diem}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${ASSESSMENT_RANK_COLORS[a.xep_loai]}`}>
                        {ASSESSMENT_RANK_LABELS[a.xep_loai].toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-slate-500">{a.ngay_danh_gia}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        <button onClick={() => handleEdit(a)} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => onDelete(a.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><User className="w-5 h-5" /></div>
                  <h3 className="font-bold text-slate-800">Thông tin chung</h3>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hồ sơ người nghiện</label>
                  <select 
                    required value={formData.profileId}
                    onChange={(e) => setFormData({...formData, profileId: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Chọn hồ sơ --</option>
                    {profiles.map(p => <option key={p.id} value={p.id}>{p.profileCode} - {p.fullName}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Loại đánh giá</label>
                  <select 
                    value={formData.loai_danh_gia}
                    onChange={(e) => setFormData({...formData, loai_danh_gia: e.target.value as AssessmentType})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  >
                    {Object.entries(ASSESSMENT_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày thực hiện</label>
                  <input type="date" value={formData.ngay_danh_gia} onChange={(e) => setFormData({...formData, ngay_danh_gia: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
              </div>

              {/* Addiction Criteria Section */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><Stethoscope className="w-5 h-5" /></div>
                  <h3 className="font-bold text-slate-800">Tiêu chuẩn chẩn đoán (6/6)</h3>
                </div>
                <p className="text-[10px] text-slate-500 italic">Theo Thông tư 18/2021/TT-BYT. Đạt từ 3/6 tiêu chuẩn xác định là người nghiện.</p>
                <div className="space-y-3">
                  {DIAGNOSTIC_CRITERIA.map(c => (
                    <label key={c.id} className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                      <input 
                        type="checkbox" 
                        checked={(formData.muc_do_nghien_ban_dau as any)[c.id]} 
                        onChange={(e) => setFormData({
                          ...formData, 
                          muc_do_nghien_ban_dau: { ...formData.muc_do_nghien_ban_dau, [c.id]: e.target.checked }
                        })}
                        className="mt-1 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" 
                      />
                      <span className="text-xs text-slate-700 leading-tight">{c.label}</span>
                    </label>
                  ))}
                </div>
                <div className={`p-3 rounded-lg border flex items-center justify-between ${addictionCriteriaCount >= 3 ? 'bg-red-50 border-red-100 text-red-700' : 'bg-green-50 border-green-100 text-green-700'}`}>
                  <span className="text-xs font-bold uppercase">Kết quả: {addictionCriteriaCount}/6</span>
                  <span className="text-xs font-bold">{addictionCriteriaCount >= 3 ? 'XÁC ĐỊNH NGHIỆN' : 'CHƯA ĐỦ ĐIỀU KIỆN'}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    <span className="font-bold text-slate-800 uppercase text-xs">Chấm điểm các hạng mục (0-100)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Tổng điểm:</span>
                    <span className="text-xl font-black text-blue-600">{formData.diem_suc_khoe + formData.diem_han_vi + formData.diem_hoc_tap + formData.diem_lao_dong}</span>
                  </div>
                </div>
                
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-blue-600"><Heart className="w-4 h-4" /><span className="text-xs font-bold uppercase">Sức khỏe (Y tế)</span></div>
                      <span className="text-sm font-bold text-blue-700">{formData.diem_suc_khoe}</span>
                    </div>
                    <input type="range" min="0" max="100" value={formData.diem_suc_khoe} onChange={(e) => setFormData({...formData, diem_suc_khoe: parseInt(e.target.value)})} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-emerald-600"><Activity className="w-4 h-4" /><span className="text-xs font-bold uppercase">Hành vi & Tuân thủ</span></div>
                      <span className="text-sm font-bold text-emerald-700">{formData.diem_han_vi}</span>
                    </div>
                    <input type="range" min="0" max="100" value={formData.diem_han_vi} onChange={(e) => setFormData({...formData, diem_han_vi: parseInt(e.target.value)})} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-purple-600"><BookOpen className="w-4 h-4" /><span className="text-xs font-bold uppercase">Học tập & Giáo dục</span></div>
                      <span className="text-sm font-bold text-purple-700">{formData.diem_hoc_tap}</span>
                    </div>
                    <input type="range" min="0" max="100" value={formData.diem_hoc_tap} onChange={(e) => setFormData({...formData, diem_hoc_tap: parseInt(e.target.value)})} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-purple-600" />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-orange-600"><Wrench className="w-4 h-4" /><span className="text-xs font-bold uppercase">Lao động trị liệu</span></div>
                      <span className="text-sm font-bold text-orange-700">{formData.diem_lao_dong}</span>
                    </div>
                    <input type="range" min="0" max="100" value={formData.diem_lao_dong} onChange={(e) => setFormData({...formData, diem_lao_dong: parseInt(e.target.value)})} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-600" />
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Xếp loại dự kiến</h4>
                    <span className={`px-4 py-1.5 rounded-full border text-xs font-black shadow-sm ${ASSESSMENT_RANK_COLORS[calculateRank(formData.diem_suc_khoe + formData.diem_han_vi + formData.diem_hoc_tap + formData.diem_lao_dong)]}`}>
                      {ASSESSMENT_RANK_LABELS[calculateRank(formData.diem_suc_khoe + formData.diem_han_vi + formData.diem_hoc_tap + formData.diem_lao_dong)].toUpperCase()}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Ghi chú & Nhận xét chi tiết</label>
                    <textarea 
                      rows={4} value={formData.ghi_chu} onChange={(e) => setFormData({...formData, ghi_chu: e.target.value})}
                      placeholder="Nhập nhận xét về tình hình sức khỏe, tâm lý và thái độ tuân thủ của đối tượng..."
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setView('list')} className="px-8 py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50">Hủy bỏ</button>
                <button type="submit" className="px-8 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-200">
                  {editingAssessment ? 'Cập nhật đánh giá' : 'Lưu kết quả đánh giá'}
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default AssessmentScoring;
