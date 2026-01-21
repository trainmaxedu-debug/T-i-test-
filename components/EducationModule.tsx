
import React, { useState, useMemo } from 'react';
import { 
  HeartHandshake, 
  Plus, 
  Search, 
  BookOpen, 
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
  BarChart3,
  Activity
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  EducationProgram, 
  EducationParticipation, 
  CounselingType, 
  ParticipationStatus, 
  Profile 
} from '../types';
import { 
  COUNSELING_TYPE_LABELS, 
  PARTICIPATION_STATUS_LABELS, 
  PARTICIPATION_STATUS_COLORS 
} from '../constants';

interface EducationModuleProps {
  programs: EducationProgram[];
  participations: EducationParticipation[];
  profiles: Profile[];
  onAddProgram: (data: any) => void;
  onUpdateProgram: (id: string, updates: any) => void;
  onDeleteProgram: (id: string) => void;
  onAddParticipation: (data: any) => void;
  onUpdateParticipation: (id: string, updates: any) => void;
  onDeleteParticipation: (id: string) => void;
}

const EducationModule: React.FC<EducationModuleProps> = ({ 
  programs, 
  participations, 
  profiles,
  onAddProgram,
  onUpdateProgram,
  onDeleteProgram,
  onAddParticipation,
  onUpdateParticipation,
  onDeleteParticipation
}) => {
  const [activeTab, setActiveTab] = useState<'programs' | 'students' | 'report'>('programs');
  const [view, setView] = useState<'list' | 'form'>('list');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form states for Program
  const [programForm, setProgramForm] = useState({
    tenChuongTrinh: '',
    loaiHoatDong: CounselingType.KY_NANG_SONG,
    nguoiToChuc: '',
    ngayBatDau: new Date().toISOString().split('T')[0],
    ngayKetThuc: '',
    soLuotToiDa: 50,
    moTaNoiDung: '',
    trangThai: ParticipationStatus.CHO_THAM_GIA
  });

  // Form states for Participation
  const [participationForm, setParticipationForm] = useState({
    programId: '',
    profileId: '',
    soBuoiThamGia: 0,
    diemDanhGia: 0,
    ketQuaTuVan: '',
    trangThai: ParticipationStatus.DANG_THAM_GIA
  });

  const filteredPrograms = useMemo(() => 
    programs.filter(p => p.tenChuongTrinh.toLowerCase().includes(searchTerm.toLowerCase()) || p.maChuongTrinh.toLowerCase().includes(searchTerm.toLowerCase())),
    [programs, searchTerm]
  );

  const filteredParticipations = useMemo(() => 
    participations.filter(p => p.addictName.toLowerCase().includes(searchTerm.toLowerCase()) || p.profileCode.toLowerCase().includes(searchTerm.toLowerCase())),
    [participations, searchTerm]
  );

  const reportStats = useMemo(() => {
    const total = participations.length;
    if (total === 0) return { avgScore: 0, totalHours: 0, completed: 0 };
    const sumScore = participations.reduce((acc, curr) => acc + (curr.diemDanhGia || 0), 0);
    const completedCount = participations.filter(p => p.trangThai === ParticipationStatus.HOAN_THANH).length;
    return {
      avgScore: (sumScore / total).toFixed(1),
      totalHours: participations.reduce((acc, curr) => acc + curr.soBuoiThamGia, 0),
      completed: completedCount
    };
  }, [participations]);

  const chartData = useMemo(() => {
    const data: Record<string, number> = {};
    Object.keys(COUNSELING_TYPE_LABELS).forEach(key => {
      data[key] = participations.filter(p => {
        const prog = programs.find(pr => pr.id === p.programId);
        return prog?.loaiHoatDong === key;
      }).length;
    });
    return Object.entries(data).map(([key, value]) => ({
      name: (COUNSELING_TYPE_LABELS as any)[key],
      value
    }));
  }, [participations, programs]);

  const handleProgramSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onUpdateProgram(editingItem.id, programForm);
    } else {
      onAddProgram(programForm);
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
      const program = programs.find(p => p.id === participationForm.programId);
      onAddParticipation({
        ...participationForm,
        programName: program?.tenChuongTrinh,
        profileCode: profile?.profileCode,
        addictName: 'Trần Xuất Nhập', // Mock
        ngayThamGia: new Date().toISOString().split('T')[0]
      });
    }
    setView('list');
    setEditingItem(null);
  };

  const renderProgramsList = () => (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Mã / Tên chương trình</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Loại hoạt động</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tổ chức</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Sĩ số / Tối đa</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Trạng thái</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {filteredPrograms.map((p) => {
            const currentEnrolled = participations.filter(part => part.programId === p.id).length;
            return (
              <tr key={p.id} className="hover:bg-slate-50/50 group transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800">{p.tenChuongTrinh}</span>
                    <span className="text-[10px] font-mono text-slate-400">{p.maChuongTrinh}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium text-slate-600">{(COUNSELING_TYPE_LABELS as any)[p.loaiHoatDong]}</span>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500">{p.nguoiToChuc}</td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold text-slate-600">{currentEnrolled}/{p.soLuotToiDa}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${PARTICIPATION_STATUS_COLORS[p.trangThai]}`}>
                    {(PARTICIPATION_STATUS_LABELS as any)[p.trangThai].toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                    <button onClick={() => { setEditingItem(p); setProgramForm(p as any); setView('form'); }} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => onDeleteProgram(p.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderStudentsList = () => (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Học viên / Hồ sơ</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Chương trình</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Số buổi</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Điểm số</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Trạng thái</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {filteredParticipations.map((part) => (
            <tr key={part.id} className="hover:bg-slate-50/50 group transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800">{part.addictName}</span>
                  <span className="text-[10px] font-mono text-slate-400">{part.profileCode}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-xs font-medium text-slate-600">{part.programName}</td>
              <td className="px-6 py-4 text-center text-xs font-bold text-slate-500">{part.soBuoiThamGia}</td>
              <td className="px-6 py-4 text-center">
                <div className="inline-block px-2 py-1 bg-blue-50 rounded text-blue-700 font-bold text-xs border border-blue-100">
                  {part.diemDanhGia || '--'}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${PARTICIPATION_STATUS_COLORS[part.trangThai]}`}>
                  {(PARTICIPATION_STATUS_LABELS as any)[part.trangThai].toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button onClick={() => { setEditingItem(part); setParticipationForm(part as any); setView('form'); }} className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded"><UserCheck className="w-4 h-4" /></button>
                  <button onClick={() => onDeleteParticipation(part.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderReport = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><TrendingUp className="w-8 h-8" /></div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Điểm đánh giá TB</p>
            <p className="text-3xl font-black text-slate-800">{reportStats.avgScore}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl"><Users className="w-8 h-8" /></div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Hoàn thành khóa</p>
            <p className="text-3xl font-black text-slate-800">{reportStats.completed}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-violet-50 text-violet-600 rounded-2xl"><BookOpen className="w-8 h-8" /></div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Tổng lượt buổi học</p>
            <p className="text-3xl font-black text-slate-800">{reportStats.totalHours}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-slate-100 text-slate-600 rounded-lg"><BarChart3 className="w-5 h-5" /></div>
          <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight text-sm">Phân bổ học viên theo loại hoạt động</h3>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 50, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10, fontWeight: 700}} width={150} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
              <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Giáo dục & Tư vấn phục hồi</h1>
          <p className="text-slate-500 text-sm mt-1">Phục hồi hành vi, nhân cách và trang bị kiến thức tái hòa nhập</p>
        </div>
        {view === 'list' && activeTab !== 'report' && (
          <button 
            onClick={() => { setEditingItem(null); setView('form'); }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> 
            {activeTab === 'programs' ? 'Tạo chương trình mới' : 'Ghi danh học viên'}
          </button>
        )}
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit border border-slate-200">
        <button 
          onClick={() => { setActiveTab('programs'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'programs' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <History className="w-4 h-4" /> Chương trình giáo dục
        </button>
        <button 
          onClick={() => { setActiveTab('students'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'students' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Users className="w-4 h-4" /> Học viên & Tư vấn
        </button>
        <button 
          onClick={() => { setActiveTab('report'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'report' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <TrendingUp className="w-4 h-4" /> Báo cáo hiệu quả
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
                  placeholder={activeTab === 'programs' ? "Tìm mã, tên chương trình..." : "Tìm tên học viên, hồ sơ..."} 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            {activeTab === 'programs' ? renderProgramsList() : renderStudentsList()}
          </>
        )
      ) : (
        <form onSubmit={activeTab === 'programs' ? handleProgramSubmit : handleParticipationSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase text-xs">
              {activeTab === 'programs' ? (editingItem ? 'Cập nhật chương trình' : 'Tạo chương trình giáo dục mới') : (editingItem ? 'Cập nhật kết quả tư vấn' : 'Ghi danh tham gia hoạt động')}
            </h3>
          </div>
          
          <div className="p-6 space-y-6">
            {activeTab === 'programs' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tên chương trình / Chuyên đề <span className="text-red-500">*</span></label>
                  <input required type="text" value={programForm.tenChuongTrinh} onChange={(e) => setProgramForm({...programForm, tenChuongTrinh: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="VD: Kỹ năng quản lý cảm xúc K1" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Loại hoạt động</label>
                  <select value={programForm.loaiHoatDong} onChange={(e) => setProgramForm({...programForm, loaiHoatDong: e.target.value as CounselingType})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    {Object.entries(COUNSELING_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Người / Đơn vị tổ chức</label>
                  <input type="text" value={programForm.nguoiToChuc} onChange={(e) => setProgramForm({...programForm, nguoiToChuc: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="VD: Phòng Tư vấn - GD" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Số lượng tối đa</label>
                  <input type="number" value={programForm.soLuotToiDa} onChange={(e) => setProgramForm({...programForm, soLuotToiDa: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày bắt đầu</label>
                  <input type="date" value={programForm.ngayBatDau} onChange={(e) => setProgramForm({...programForm, ngayBatDau: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trạng thái</label>
                  <select value={programForm.trangThai} onChange={(e) => setProgramForm({...programForm, trangThai: e.target.value as ParticipationStatus})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    {Object.entries(PARTICIPATION_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mô tả nội dung</label>
                  <textarea rows={3} value={programForm.moTaNoiDung} onChange={(e) => setProgramForm({...programForm, moTaNoiDung: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Tóm tắt nội dung giáo dục..." />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Chương trình đào tạo <span className="text-red-500">*</span></label>
                  <select required value={participationForm.programId} onChange={(e) => setParticipationForm({...participationForm, programId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option value="">-- Chọn chương trình --</option>
                    {programs.map(p => <option key={p.id} value={p.id}>{p.maChuongTrinh} - {p.tenChuongTrinh}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Học viên (Hồ sơ) <span className="text-red-500">*</span></label>
                  <select required value={participationForm.profileId} onChange={(e) => setParticipationForm({...participationForm, profileId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option value="">-- Chọn đối tượng --</option>
                    {profiles.map(p => <option key={p.id} value={p.id}>{p.profileCode} - Trần Xuất Nhập</option>)}
                  </select>
                </div>
                
                {editingItem && (
                  <>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Số buổi tham gia</label>
                      <input type="number" value={participationForm.soBuoiThamGia} onChange={(e) => setParticipationForm({...participationForm, soBuoiThamGia: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Điểm đánh giá / Tiếp thu</label>
                      <input type="number" step="0.5" value={participationForm.diemDanhGia} onChange={(e) => setParticipationForm({...participationForm, diemDanhGia: parseFloat(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-blue-600" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trạng thái hoàn thành</label>
                      <select value={participationForm.trangThai} onChange={(e) => setParticipationForm({...participationForm, trangThai: e.target.value as ParticipationStatus})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                        {Object.entries(PARTICIPATION_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                      </select>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Kết quả tư vấn / Nhận xét</label>
                      <textarea rows={3} value={participationForm.ketQuaTuVan} onChange={(e) => setParticipationForm({...participationForm, ketQuaTuVan: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Ghi nhận sự thay đổi tâm lý, thái độ..." />
                    </div>
                  </>
                )}
              </div>
            )}
            
            {!editingItem && activeTab === 'students' && (
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="text-xs text-emerald-800">
                  <p className="font-bold uppercase mb-1">Cá nhân hóa lộ trình phục hồi</p>
                  <p>Hệ thống gợi ý hoạt động dựa trên điểm Đánh giá hành vi (GĐ 2). Đối tượng có điểm dưới 40/100 nên được ưu tiên Tư vấn cá nhân và Kỹ năng sống.</p>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <button type="button" onClick={() => setView('list')} className="px-6 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">Hủy bỏ</button>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
              {editingItem ? 'Lưu cập nhật' : 'Xác nhận ghi danh'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default EducationModule;
