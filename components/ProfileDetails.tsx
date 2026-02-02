
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  Download, 
  Printer, 
  Calendar, 
  User, 
  FileText, 
  Activity, 
  Shield, 
  BookOpen, 
  GraduationCap, 
  Wrench, 
  ClipboardCheck, 
  History,
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  ChevronRight, 
  TrendingUp, 
  AlertCircle,
  Award,
  IdCard,
  MapPin,
  Phone,
  Briefcase,
  Users,
  Info,
  FileBox,
  FileCheck,
  Eye,
  Paperclip,
  StickyNote,
  Hash,
  Gavel,
  HeartPulse,
  ClipboardList,
  Edit3,
  ChevronDown,
  RotateCcw,
  ShieldAlert,
  MessageSquareQuote,
  ShieldCheck,
  MoreVertical,
  FileOutput,
  X,
  Send,
  AlertTriangle
} from 'lucide-react';
import { 
  Profile, 
  Stage, 
  Status, 
  Assessment, 
  TreatmentPlan, 
  MedicalRecord, 
  TreatmentProcess, 
  EducationParticipation, 
  Enrollment, 
  LaborParticipation,
  ProfileType,
  AssessmentRank
} from '../types';
import { 
  PROFILE_TYPE_LABELS, 
  STAGE_LABELS, 
  STATUS_COLORS, 
  STAGE_COLORS,
  ASSESSMENT_RANK_LABELS,
  ASSESSMENT_RANK_COLORS
} from '../constants';

interface ProfileDetailsProps {
  profile: Profile;
  plans: TreatmentPlan[];
  assessments: Assessment[];
  medicalRecords: MedicalRecord[];
  processes: TreatmentProcess[];
  educationParticipations: EducationParticipation[];
  enrollments: Enrollment[];
  laborParticipations: LaborParticipation[];
  onBack: () => void;
  onEdit: (id: string) => void;
  onStatusChange: (id: string, newStage: Stage, newStatus: Status) => void;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ 
  profile, 
  plans, 
  assessments, 
  medicalRecords, 
  processes,
  educationParticipations,
  enrollments,
  laborParticipations,
  onBack,
  onEdit,
  onStatusChange
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'identity' | 'medical' | 'education' | 'vocational' | 'labor' | 'docs'>('overview');
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isStageModalOpen, setIsStageModalOpen] = useState(false);
  
  const actionMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(event.target as Node)) {
        setIsActionMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const profileAssessments = assessments.filter(a => a.profileId === profile.id);
  const currentAssessment = profileAssessments[0]; 

  const calculateAge = (dob: string) => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const documentConfigs = useMemo(() => {
    const type = profile.type;
    const configs: any[] = [];
    if (type === ProfileType.BAT_BUOC) {
      configs.push(
        { id: 'qd_toa_an', title: 'Quyết định của Tòa án nhân dân', isRequired: true, desc: 'Số QĐ, Ngày ký, Tòa án ban hành' },
        { id: 'bb_ban_giao', title: 'Biên bản bàn giao', isRequired: true, desc: 'Số biên bản, Đơn vị bàn giao' },
        { id: 'kq_xet_nghiem', title: 'Kết quả xét nghiệm ma túy', isRequired: true, desc: 'Loại chất, Nồng độ, Ngày XN' },
        { id: 'gks_suc_khoe', title: 'Giấy khám sức khỏe ban đầu', isRequired: true, desc: 'Huyết áp, Cân nặng, Kết quả HIV' },
        { id: 'photo_cccd', title: 'Bản photo CCCD/CMND', isRequired: true, desc: 'Định danh đối tượng' }
      );
    } else if (type === ProfileType.TU_NGUYEN) {
      configs.push(
        { id: 'don_tu_nguyen', title: 'Đơn tự nguyện cai nghiện', isRequired: true, desc: 'Ngày ký đơn' },
        { id: 'cam_ket_gd', title: 'Giấy cam ket hỗ trợ từ gia đình', isRequired: true, desc: 'Số người cam kết' },
        { id: 'hop_dong', title: 'Hợp đồng dịch vụ cai nghiện', isRequired: true, desc: 'Thời hạn, Chi phí' }
      );
    }
    return configs;
  }, [profile.type]);

  const tabs = [
    { id: 'overview', label: 'Lộ trình 5 Giai đoạn', icon: History },
    { id: 'identity', label: 'Thông tin định danh', icon: IdCard },
    { id: 'medical', label: 'Y tế & Điều trị', icon: Activity },
    { id: 'education', label: 'Giáo dục & Tư vấn', icon: BookOpen },
    { id: 'vocational', label: 'Đào tạo nghề', icon: GraduationCap },
    { id: 'labor', label: 'Lao động trị liệu', icon: Wrench },
    { id: 'docs', label: 'Giấy tờ & Hồ sơ', icon: Shield },
  ];

  const InfoRow = ({ label, value, icon: Icon }: { label: string, value?: string, icon?: any }) => (
    <div className="flex flex-col space-y-1">
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
        {Icon && <Icon className="w-2.5 h-2.5" />} {label}
      </span>
      <span className="text-sm font-bold text-slate-700">{value || '---'}</span>
    </div>
  );

  // Modal Renderers
  const renderStatusModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 bg-blue-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6" />
            <h3 className="text-xl font-black uppercase tracking-tight">Cập nhật trạng thái</h3>
          </div>
          <button onClick={() => setIsStatusModalOpen(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trạng thái mục tiêu</label>
            <select 
              defaultValue={profile.status}
              id="status-select"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.values(Status).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lý do thay đổi (Bắt buộc) *</label>
            <textarea 
              rows={3} 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-medium outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Nhập lý do chuyển trạng thái hồ sơ..."
            />
          </div>
          <button 
            onClick={() => {
              const select = document.getElementById('status-select') as HTMLSelectElement;
              onStatusChange(profile.id, profile.currentStage, select.value as Status);
              setIsStatusModalOpen(false);
            }}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:translate-y-0.5"
          >
            Xác nhận cập nhật
          </button>
        </div>
      </div>
    </div>
  );

  const renderStageModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 bg-emerald-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RotateCcw className="w-6 h-6" />
            <h3 className="text-xl font-black uppercase tracking-tight">Chuyển giai đoạn tiếp theo</h3>
          </div>
          <button onClick={() => setIsStageModalOpen(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-8 space-y-6">
          <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-emerald-600" />
            <p className="text-xs text-emerald-800 font-medium leading-relaxed">
              Học viên đang ở <b>Giai đoạn {profile.currentStage}</b>. Để chuyển tiếp, yêu cầu cán bộ hoàn thành đánh giá kết quả tuân thủ của giai đoạn hiện tại.
            </p>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Giai đoạn tiếp nhận</label>
            <select 
              defaultValue={profile.currentStage}
              id="stage-select"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {[1, 2, 3, 4, 5].map(s => <option key={s} value={s}>Giai đoạn {s}: {STAGE_LABELS[s as Stage]}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ghi chú chuyên môn</label>
            <textarea 
              rows={3} 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-medium outline-none focus:ring-2 focus:ring-emerald-500" 
              placeholder="Nhận xét tóm tắt quá trình học tập/điều trị tại giai đoạn cũ..."
            />
          </div>
          <button 
            onClick={() => {
              const select = document.getElementById('stage-select') as HTMLSelectElement;
              onStatusChange(profile.id, parseInt(select.value) as Stage, profile.status);
              setIsStageModalOpen(false);
            }}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-100 transition-all active:translate-y-0.5"
          >
            Phê duyệt chuyển giai đoạn
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 relative">
      
      {isStatusModalOpen && renderStatusModal()}
      {isStageModalOpen && renderStageModal()}

      {/* HEADER SECTION - OPTIMIZED */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-3 bg-white border border-slate-200 hover:bg-slate-50 rounded-2xl text-slate-500 transition-all shadow-sm active:scale-95">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase leading-none">{profile.fullName}</h1>
              <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white scale-75 shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
              <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">{profile.profileCode}</span>
              <ChevronRight className="w-3 h-3" />
              <span className="font-black text-slate-400 uppercase tracking-widest text-[10px]">{PROFILE_TYPE_LABELS[profile.type]}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Action Menu Component (⋮) */}
          <div className="relative" ref={actionMenuRef}>
            <button 
              onClick={() => setIsActionMenuOpen(!isActionMenuOpen)}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95"
            >
              Hành động <MoreVertical className="w-4 h-4" />
            </button>
            {isActionMenuOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white rounded-3xl shadow-2xl border border-slate-100 z-[70] p-2 animate-in fade-in zoom-in-95 duration-200 origin-top-right overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 mb-2 rounded-t-2xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quản trị hồ sơ</p>
                </div>
                <button 
                  onClick={() => { onEdit(profile.id); setIsActionMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all"
                >
                  <Edit3 className="w-4 h-4" /> Chỉnh sửa thông tin
                </button>
                <button 
                  onClick={() => { setIsStatusModalOpen(true); setIsActionMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-700 hover:bg-amber-50 hover:text-amber-600 rounded-xl transition-all"
                >
                  <ShieldCheck className="w-4 h-4" /> Cập nhật trạng thái
                </button>
                <button 
                  onClick={() => { setIsStageModalOpen(true); setIsActionMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-all"
                >
                  <RotateCcw className="w-4 h-4" /> Chuyển giai đoạn (Tiếp)
                </button>
                <div className="h-[1px] bg-slate-100 my-2"></div>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-all">
                  <Printer className="w-4 h-4" /> In hồ sơ (Mẫu 116)
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-all">
                  <FileOutput className="w-4 h-4" /> Xuất báo cáo BCA
                </button>
              </div>
            )}
          </div>

          <div className="h-10 w-[1px] bg-slate-200 mx-2 hidden lg:block"></div>

          {/* Quick Icons */}
          <button className="p-3 bg-white border border-slate-200 text-slate-400 hover:text-blue-600 rounded-2xl hover:bg-blue-50 transition-all shadow-sm" title="In hồ sơ nhanh">
            <Printer className="w-5 h-5" />
          </button>
          <button className="p-3 bg-white border border-slate-200 text-slate-400 hover:text-emerald-600 rounded-2xl hover:bg-emerald-50 transition-all shadow-sm" title="Xuất báo cáo nghiệp vụ">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* QUICK STATUS BADGES UNDER HEADER */}
      <div className="flex flex-wrap gap-4 px-2">
         <button 
          onClick={() => setIsStatusModalOpen(true)}
          className={`px-4 py-2 rounded-full border text-[10px] font-black uppercase tracking-[0.1em] flex items-center gap-2 shadow-sm transition-all hover:scale-105 active:scale-95 ${STATUS_COLORS[profile.status]}`}
         >
           <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
           Trạng thái: {profile.status}
         </button>
         <button 
          onClick={() => setIsStageModalOpen(true)}
          className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-[10px] font-black uppercase tracking-[0.1em] flex items-center gap-2 shadow-sm transition-all hover:scale-105 active:scale-95"
         >
           <RotateCcw className="w-3.5 h-3.5" />
           Giai đoạn {profile.currentStage}: {STAGE_LABELS[profile.currentStage]}
           <ChevronRight className="w-3 h-3 text-blue-300" />
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        {/* LEFT COLUMN: QUICK PROFILE SUMMARY */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
            <div className="relative mb-8">
              <div className="w-44 h-44 rounded-full border-4 border-slate-50 shadow-2xl overflow-hidden ring-8 ring-white">
                <img src={`https://picsum.photos/seed/${profile.addictCccd}/400/400`} alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
            
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight leading-none">{profile.fullName}</h2>
            <p className="text-xs font-mono font-black text-blue-500 mt-3 tracking-[0.2em]">{profile.addictCccd}</p>

            <div className="w-full grid grid-cols-2 gap-8 mt-10 pt-10 border-t border-slate-50">
              <div className="text-left space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Ngày tiếp nhận</p>
                <p className="text-xs font-black text-slate-700">{profile.createdAt}</p>
              </div>
              <div className="text-left space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Thời hạn áp dụng</p>
                <p className="text-xs font-black text-slate-700">{profile.durationMonths || 24} tháng</p>
              </div>
              <div className="text-left space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Xếp loại nghiệp vụ</p>
                {/* Fix: Added defensive check and fallback for label access to prevent toUpperCase error */}
                <span className={`inline-block text-[10px] font-black px-2.5 py-1 rounded border ${ASSESSMENT_RANK_COLORS[currentAssessment?.xep_loai || AssessmentRank.YEU]}`}>
                  {(ASSESSMENT_RANK_LABELS[currentAssessment?.xep_loai || AssessmentRank.YEU] || 'Yếu').toUpperCase()}
                </span>
              </div>
              <div className="text-left space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Khen thưởng / Kỷ luật</p>
                <p className={`text-xs font-black ${profile.violationCount > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                   {profile.violationCount} vi phạm
                </p>
              </div>
            </div>
          </div>

          {/* RECOVERY TREND CARD */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm overflow-hidden group">
             <div className="flex items-center justify-between mb-10">
               <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.2em] flex items-center gap-2">
                 <TrendingUp className="w-4 h-4 text-emerald-500" /> Xu hướng phục hồi
               </h3>
               <span className="text-[11px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">+15%</span>
             </div>
             <div className="h-32 w-full flex items-end gap-2.5 px-2">
               {[40, 55, 45, 60, 75, 70, 85].map((h, i) => (
                 <div key={i} className="flex-1 bg-slate-50 rounded-t-[14px] relative group/bar">
                   <div 
                    className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-[14px] transition-all duration-1000 delay-150 group-hover:bg-blue-600" 
                    style={{ height: `${h}%` }}
                   ></div>
                 </div>
               ))}
             </div>
             <p className="text-[10px] text-slate-400 mt-8 font-black italic text-center uppercase tracking-widest">Chỉ số tuân thủ 07 tuần gần nhất</p>
          </div>
        </div>

        {/* RIGHT COLUMN: MAIN CONTENT TABS */}
        <div className="lg:col-span-8 space-y-6">
          {/* TABS NAVIGATION */}
          <div className="bg-white p-2 rounded-[32px] border border-slate-200 shadow-sm flex flex-wrap gap-1.5">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2.5 transition-all ${
                  activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-100 scale-[1.02]' 
                  : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>

          <div className="min-h-[800px] animate-in fade-in duration-300">
            
            {/* TAB: IDENTITY (PERSONAL & FAMILY) */}
            {activeTab === 'identity' && (
              <div className="space-y-8">
                {/* 1. Thông tin cá nhân */}
                <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-10 py-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-blue-600">
                      <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm"><User className="w-5 h-5" /></div>
                      <span className="font-black uppercase text-xs tracking-widest">1. Hồ sơ định danh cá nhân</span>
                    </div>
                    <span className="text-[10px] font-black text-blue-600 bg-white px-4 py-2 rounded-full border border-blue-100 uppercase tracking-widest shadow-sm">
                      {calculateAge(profile.dob)} Tuổi • {(profile.gender || '').toUpperCase()}
                    </span>
                  </div>
                  <div className="p-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
                      <InfoRow label="Số CCCD định danh" value={profile.addictCccd} icon={IdCard} />
                      <InfoRow label="Họ và tên học viên" value={profile.fullName} />
                      <InfoRow label="Ngày tháng năm sinh" value={profile.dob} icon={Calendar} />
                      <InfoRow label="Quốc tịch" value={profile.nationality} />
                      <InfoRow label="Dân tộc" value={profile.ethnic} />
                      <InfoRow label="Tôn giáo" value={profile.religion} />
                      <InfoRow label="Nhóm máu" value={profile.bloodType} />
                      <InfoRow label="Hôn nhân" value={profile.maritalStatus} />
                      <InfoRow label="Học vấn" value={profile.education} />
                      <InfoRow label="Nghề nghiệp (trước nghiện)" value={profile.job} icon={Briefcase} />
                      <InfoRow label="Nơi cấp CCCD" value={profile.cccdIssuePlace} />
                      <InfoRow label="Ngày cấp CCCD" value={profile.cccdIssueDate} />
                      <InfoRow label="Nơi sinh (Tỉnh/TP)" value={profile.birthPlace} />
                      <InfoRow label="Quê quán" value={profile.nativePlace} />
                      <div className="md:col-span-3 space-y-8 pt-8 mt-4 border-t border-slate-50">
                        <InfoRow label="Nơi thường trú (Hộ khẩu)" value={profile.permanentAddress} icon={MapPin} />
                        <InfoRow label="Nơi tạm trú / Chỗ ở hiện tại" value={profile.temporaryAddress} icon={MapPin} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Thông tin gia đình */}
                <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-10 py-6 bg-slate-50 border-b border-slate-100 flex items-center gap-3 text-emerald-600">
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm"><Users className="w-5 h-5" /></div>
                    <span className="font-black uppercase text-xs tracking-widest">2. Quan hệ gia đình & Người đại diện</span>
                  </div>
                  <div className="p-10">
                    {profile.familyInfo.length > 0 ? (
                      <div className="overflow-hidden border border-slate-100 rounded-[32px]">
                        <table className="w-full text-left">
                          <thead className="bg-slate-50">
                            <tr>
                              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Mối quan hệ</th>
                              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Họ và tên</th>
                              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Năm sinh</th>
                              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Số điện thoại</th>
                              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa chỉ</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {profile.familyInfo.map((f, i) => (
                              <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                                <td className="px-8 py-5 text-xs font-black text-blue-600 uppercase tracking-tighter">{f.relation}</td>
                                <td className="px-6 py-5 text-xs font-black text-slate-800 uppercase">{f.fullName}</td>
                                <td className="px-6 py-5 text-xs font-bold text-slate-600 font-mono">{f.yob}</td>
                                <td className="px-6 py-5 text-xs font-mono font-black text-slate-700 flex items-center gap-2">
                                  <Phone className="w-3.5 h-3.5 text-slate-300" /> {f.phone}
                                </td>
                                <td className="px-8 py-5 text-xs text-slate-500 font-medium leading-relaxed truncate max-w-xs">{f.address}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="py-16 text-center text-slate-300 border-2 border-dashed border-slate-100 rounded-[40px]">
                        <Users className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p className="text-[11px] font-black uppercase tracking-widest">Chưa có thông tin người thân.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Thông tin nghiệp vụ cai nghiện */}
                <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-10 py-6 bg-slate-50 border-b border-slate-100 flex items-center gap-3 text-indigo-600">
                    <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm"><FileBox className="w-5 h-5" /></div>
                    <span className="font-black uppercase text-xs tracking-widest">3. Thông tin nghiệp vụ cai nghiện</span>
                  </div>
                  <div className="p-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                      <InfoRow label="Mã hồ sơ hệ thống" value={profile.profileCode} />
                      <InfoRow label="Phân loại (BCA)" value={profile.profileCategory} />
                      <InfoRow label="Loại hình cai nghiện" value={PROFILE_TYPE_LABELS[profile.type]} />
                      <InfoRow label="Ngày tiếp nhận" value={profile.createdAt} icon={Calendar} />
                      <InfoRow label="Thời hạn chấp hành" value={`${profile.durationMonths} tháng`} icon={Clock} />
                      <InfoRow label="Cán bộ thụ lý" value={profile.creator} />
                      <InfoRow label="Ngày ra dự kiến" value={profile.reintegrationDate || 'Chưa xác định'} icon={Calendar} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: DOCUMENTS & DIGITAL FILES */}
            {activeTab === 'docs' && (
              <div className="space-y-8">
                {/* 1. Giấy tờ số hóa quy định */}
                <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-10 py-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-rose-600">
                      <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm"><FileCheck className="w-5 h-5" /></div>
                      <span className="font-black uppercase text-xs tracking-widest">Danh mục giấy tờ số hóa (Luật PCMT 2021)</span>
                    </div>
                  </div>
                  <div className="p-10 space-y-8">
                    {documentConfigs.map((doc: any) => (
                      <div key={doc.id} className="p-8 bg-white border border-slate-100 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8 hover:shadow-xl transition-all group border-l-4 border-l-transparent hover:border-l-blue-600">
                        <div className="flex items-center gap-6 flex-1">
                          <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center shadow-inner ${
                             doc.id.includes('qd') ? 'bg-blue-50 text-blue-600' : 
                             doc.id.includes('kq') ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
                          }`}>
                            {doc.id.includes('qd') ? <Gavel className="w-7 h-7" /> : 
                             doc.id.includes('kq') ? <Activity className="w-7 h-7" /> : <ClipboardList className="w-7 h-7" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1.5">
                              <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">{doc.title}</h4>
                              {doc.isRequired && <span className="text-[9px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100">BẮT BUỘC</span>}
                            </div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-3">{doc.desc}</p>
                            
                            {/* Indices Indicator */}
                            <div className="flex flex-wrap gap-4 mt-4">
                               <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl">
                                  <Hash className="w-3.5 h-3.5" /> Chỉ số số hóa: 04 ghi nhận
                               </div>
                               <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
                                  <FileCheck className="w-3.5 h-3.5" /> Bản scan: Hợp lệ
                               </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2.5">
                           <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
                             <Eye className="w-4 h-4" /> Xem nhanh
                           </button>
                           <button className="p-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-90">
                             <Download className="w-5 h-5" />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Đính kèm bổ sung & Ghi chú nghiệp vụ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-10 py-6 bg-slate-50 border-b border-slate-100 flex items-center gap-3 text-slate-600">
                      <Paperclip className="w-5 h-5" />
                      <span className="font-black uppercase text-xs tracking-widest">Tệp đính kèm bổ sung</span>
                    </div>
                    <div className="p-8 space-y-4">
                      {profile.attachments.length > 0 ? profile.attachments.map((at, i) => (
                        <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-all flex items-center justify-between group">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all"><FileText className="w-5 h-5" /></div>
                            <div>
                              <p className="text-xs font-black text-slate-800 uppercase tracking-tight truncate max-w-[150px]">{at.name}</p>
                              <p className="text-[9px] text-slate-400 font-bold uppercase">{at.uploadDate}</p>
                            </div>
                          </div>
                          <button className="p-2 text-slate-400 hover:text-blue-600"><Download className="w-4 h-4" /></button>
                        </div>
                      )) : (
                        <p className="text-center py-10 text-[11px] font-black text-slate-300 uppercase tracking-widest italic">Không có tệp đính kèm.</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-10 py-6 bg-slate-50 border-b border-slate-100 flex items-center gap-3 text-amber-600">
                      <StickyNote className="w-5 h-5" />
                      <span className="font-black uppercase text-xs tracking-widest">Ghi chú nghiệp vụ</span>
                    </div>
                    <div className="p-8 space-y-6">
                      {profile.otherNotes.length > 0 ? profile.otherNotes.map((note, i) => (
                        <div key={i} className="relative pl-6 border-l-2 border-slate-100">
                          <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-slate-200"></div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><User className="w-3 h-3" /> {note.author}</span>
                            <span className="text-[9px] font-bold text-slate-400">{note.time}</span>
                          </div>
                          <div className="p-4 bg-slate-50 rounded-2xl text-xs text-slate-600 italic font-medium">"{note.content}"</div>
                        </div>
                      )) : (
                        <p className="text-center py-10 text-[11px] font-black text-slate-300 uppercase tracking-widest italic">Chưa có ghi chú.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: OVERVIEW (5 STAGES) */}
            {activeTab === 'overview' && (
              <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
                <div className="bg-white p-12 rounded-[50px] border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-black text-slate-800 uppercase tracking-[0.2em] mb-16 text-center">Tiến trình 05 giai đoạn (Luật 2025)</h3>
                  <div className="space-y-20 relative">
                    {/* Progress Vertical Line */}
                    <div className="absolute left-7 top-10 bottom-10 w-0.5 bg-slate-100"></div>
                    
                    {[1, 2, 3, 4, 5].map((stageNum) => {
                      const isCompleted = profile.currentStage > stageNum;
                      const isActive = profile.currentStage === stageNum;
                      return (
                        <div key={stageNum} className="relative flex gap-12 group">
                          {/* Marker */}
                          <div className={`shrink-0 w-14 h-14 rounded-[22px] border-4 border-white shadow-2xl flex items-center justify-center z-10 transition-all duration-500 ${
                            isCompleted ? 'bg-blue-500 text-white' : 
                            isActive ? 'bg-blue-600 text-white ring-8 ring-blue-50 scale-110' : 'bg-slate-100 text-slate-300'
                          }`}>
                            {isCompleted ? <CheckCircle2 className="w-7 h-7" /> : <span className="text-lg font-black">{stageNum}</span>}
                          </div>
                          {/* Content */}
                          <div className={`flex-1 p-8 rounded-[32px] border transition-all duration-300 ${
                            isActive ? 'bg-white border-blue-100 shadow-xl' : 'bg-slate-50/50 border-slate-100'
                          }`}>
                            <div className="flex items-center justify-between mb-4">
                              <h4 className={`text-base font-black uppercase tracking-tight ${isActive ? 'text-blue-600' : 'text-slate-800'}`}>
                                Giai đoạn {stageNum}: {STAGE_LABELS[stageNum as Stage]}
                              </h4>
                              {isActive && (
                                <span className="text-[10px] font-black px-4 py-1.5 bg-blue-600 text-white rounded-full animate-pulse tracking-widest uppercase">Đang thực hiện</span>
                              )}
                            </div>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium max-w-2xl">
                              {stageNum === 1 && "Tiếp nhận học viên, phân loại hồ sơ ban đầu và khám sức khỏe sơ bộ theo NĐ 116/2021."}
                              {stageNum === 2 && "Điều trị cắt cơn, giải độc, phục hồi sức khỏe tâm thần và đánh giá mức độ nghiện chuyên biệt."}
                              {stageNum === 3 && "Thực hiện lộ trình giáo dục phục hồi hành vi, tư vấn tâm lý cá nhân và giáo dục pháp luật PCMT."}
                              {stageNum === 4 && "Đào tạo nghề nghiệp thực tế kết hợp lao động trị liệu để chuẩn bị tái hòa nhập cộng đồng."}
                              {stageNum === 5 && "Hỗ trợ các điều kiện cần thiết, kết nối địa phương và chuẩn bị ra cơ sở cho học viên."}
                            </p>
                            {(isCompleted || isActive) && (
                              <div className="mt-6 flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest italic border-t border-slate-50 pt-4">
                                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Bắt đầu: {profile.createdAt}</span>
                                {isCompleted && <span className="flex items-center gap-2 text-emerald-600"><CheckCircle2 className="w-4 h-4" /> Hoàn thành giai đoạn</span>}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Score Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm">
                    <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.2em] mb-12 flex items-center gap-3">
                      <ClipboardCheck className="w-4 h-4 text-blue-600" /> Điểm đánh giá nghiệp vụ định kỳ
                    </h4>
                    <div className="space-y-8">
                      {[
                        { label: 'Sức khỏe (GĐ Y tế)', score: currentAssessment?.diem_suc_khoe || 0, color: '#3b82f6' },
                        { label: 'Hành vi (GĐ Tâm lý)', score: currentAssessment?.diem_han_vi || 0, color: '#10b981' },
                        { label: 'Học tập (GĐ Giáo dục)', score: currentAssessment?.diem_hoc_tap || 0, color: '#8b5cf6' },
                        { label: 'Lao động (GĐ Trị liệu)', score: currentAssessment?.diem_lao_dong || 0, color: '#f59e0b' },
                      ].map((item, i) => (
                        <div key={i} className="space-y-3">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                            <span className="text-slate-500">{item.label}</span>
                            <span style={{ color: item.color }}>{item.score}/100</span>
                          </div>
                          <div className="h-2.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                            <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${item.score}%`, backgroundColor: item.color }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm flex flex-col">
                    <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.2em] mb-8">Báo cáo tóm tắt cán bộ thụ lý</h4>
                    <div className="flex-1 p-8 bg-slate-50 rounded-[32px] border border-slate-100 shadow-inner relative group">
                      <MessageSquareQuote className="absolute top-4 right-4 w-8 h-8 text-slate-200 opacity-50 group-hover:text-blue-200 transition-colors" />
                      <p className="text-xs text-slate-600 italic font-bold leading-relaxed">
                        {currentAssessment?.ghi_chu || "Chưa có nhận xét kết luận từ cán bộ chuyên môn trong đợt đánh giá gần nhất."}
                      </p>
                    </div>
                    <div className="mt-8 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-black text-xs">QN</div>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cán bộ: {profile.creator}</span>
                       </div>
                       <button className="px-6 py-3 bg-slate-800 text-white text-[10px] font-black rounded-2xl uppercase hover:bg-black transition-all tracking-widest shadow-xl shadow-slate-100">In phiếu đánh giá</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* OTHER TABS */}
            {['medical', 'education', 'vocational', 'labor'].includes(activeTab) && (
              <div className="bg-white p-20 rounded-[50px] border border-slate-200 shadow-sm flex flex-col items-center justify-center text-slate-300 animate-in zoom-in-95 duration-500">
                <Activity className="w-24 h-24 opacity-10 mb-8" />
                <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-400">Dữ liệu phân hệ {activeTab.toUpperCase()}</p>
                <p className="text-xs text-slate-400 mt-4 font-bold max-w-sm text-center leading-relaxed">Hệ thống đang truy xuất lịch sử điều trị và quá trình tuân thủ của học viên từ máy chủ BCA.</p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;
