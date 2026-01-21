
import React, { useState } from 'react';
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
  Award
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
  LaborParticipation 
} from '../types';
import { 
  PROFILE_TYPE_LABELS, 
  STAGE_LABELS, 
  STATUS_COLORS, 
  STAGE_COLORS,
  ASSESSMENT_RANK_LABELS,
  ASSESSMENT_RANK_COLORS,
  COUNSELING_TYPE_LABELS,
  TRAINING_STATUS_LABELS,
  TRAINING_STATUS_COLORS,
  LABOR_ACTIVITY_TYPE_LABELS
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
  onBack 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'medical' | 'education' | 'vocational' | 'labor' | 'docs'>('overview');

  const profileAssessments = assessments.filter(a => a.profileId === profile.id);
  const profilePlans = plans.filter(p => p.profileId === profile.id);
  const profileMedRecords = medicalRecords.filter(m => m.profileId === profile.id);
  const profileEd = educationParticipations.filter(e => e.profileId === profile.id);
  const profileVoc = enrollments.filter(v => v.profileId === profile.id);
  const profileLabor = laborParticipations.filter(l => l.profileId === profile.id);

  const currentAssessment = profileAssessments[0]; // Latest

  const tabs = [
    { id: 'overview', label: 'Lộ trình 5 Giai đoạn', icon: History },
    { id: 'medical', label: 'Y tế & Điều trị', icon: Activity },
    { id: 'education', label: 'Giáo dục & Tư vấn', icon: BookOpen },
    { id: 'vocational', label: 'Đào tạo nghề', icon: GraduationCap },
    { id: 'labor', label: 'Lao động trị liệu', icon: Wrench },
    { id: 'docs', label: 'Hồ sơ pháp lý', icon: Shield },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white rounded-xl text-slate-500 border border-transparent hover:border-slate-200 transition-all">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">Chi tiết hồ sơ cai nghiện</h1>
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
              <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">{profile.profileCode}</span>
              <ChevronRight className="w-3 h-3" />
              <span>Đối tượng: {profile.fullName}</span>
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-50 shadow-sm transition-all">
            <Printer className="w-4 h-4" /> In hồ sơ
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
            <Download className="w-4 h-4" /> Xuất báo cáo BCA
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Quick Profile Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-full border-4 border-slate-50 shadow-inner overflow-hidden">
                <img src={`https://picsum.photos/seed/${profile.addictCccd}/200/200`} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 p-2 bg-blue-600 text-white rounded-full border-4 border-white shadow-md">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            
            <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">{profile.fullName}</h2>
            <p className="text-xs font-mono font-bold text-slate-400 mt-1 tracking-widest">{profile.addictCccd}</p>
            
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="text-[10px] font-black px-3 py-1 bg-slate-100 text-slate-600 rounded-full border border-slate-200 uppercase tracking-wider">
                {PROFILE_TYPE_LABELS[profile.type]}
              </span>
              <span className={`text-[10px] font-black px-3 py-1 rounded-full border uppercase tracking-wider ${STATUS_COLORS[profile.status]}`}>
                {profile.status}
              </span>
            </div>

            <div className="w-full grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-50">
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Ngày tiếp nhận</p>
                <p className="text-xs font-black text-slate-700 mt-1">{profile.createdAt}</p>
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Thời hạn</p>
                <p className="text-xs font-black text-slate-700 mt-1">{profile.durationMonths || 24} tháng</p>
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Xếp loại hiện tại</p>
                <span className={`inline-block mt-1 text-[10px] font-black px-2 py-0.5 rounded border ${ASSESSMENT_RANK_COLORS[currentAssessment?.xep_loai || 'YEU']}`}>
                  {ASSESSMENT_RANK_LABELS[currentAssessment?.xep_loai || 'YEU'].toUpperCase()}
                </span>
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Tổng điểm</p>
                <p className="text-xs font-black text-blue-600 mt-1">{currentAssessment?.tong_diem || 0}/400</p>
              </div>
            </div>
          </div>

          {/* Quick Stats: Behavioral Trend */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm overflow-hidden relative group">
             <div className="flex items-center justify-between mb-6">
               <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
                 <TrendingUp className="w-4 h-4 text-emerald-500" /> Xu hướng phục hồi
               </h3>
               <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">+15%</span>
             </div>
             <div className="h-20 w-full flex items-end gap-1.5 px-2">
               {[40, 55, 45, 60, 75, 70, 85].map((h, i) => (
                 <div key={i} className="flex-1 bg-slate-50 rounded-t-lg relative group/bar">
                   <div 
                    className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-lg transition-all duration-700 delay-150 group-hover:bg-blue-600" 
                    style={{ height: `${h}%` }}
                   ></div>
                 </div>
               ))}
             </div>
             <p className="text-[10px] text-slate-400 mt-4 italic">Biểu đồ thể hiện sự cải thiện trong điểm tuân thủ hành vi hàng tuần.</p>
          </div>
        </div>

        {/* Right Column: Detailed Tabs */}
        <div className="lg:col-span-8 space-y-6">
          {/* Navigation Tabs */}
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[500px]">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* 5 Stages Timeline */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-8">Lịch sử tiến trình cai nghiện</h3>
                  <div className="space-y-12">
                    {[1, 2, 3, 4, 5].map((stageNum) => {
                      const isCompleted = profile.currentStage > stageNum;
                      const isActive = profile.currentStage === stageNum;
                      return (
                        <div key={stageNum} className="relative flex gap-6">
                          {/* Timeline Line */}
                          {stageNum < 5 && (
                            <div className={`absolute left-5 top-10 w-0.5 h-12 ${isCompleted ? 'bg-blue-500' : 'bg-slate-100'}`}></div>
                          )}
                          
                          {/* Stage Marker */}
                          <div className={`shrink-0 w-10 h-10 rounded-2xl border-4 border-white shadow-md flex items-center justify-center z-10 ${
                            isCompleted ? 'bg-blue-500 text-white' : 
                            isActive ? 'bg-blue-600 text-white ring-4 ring-blue-50' : 'bg-slate-100 text-slate-400'
                          }`}>
                            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm font-black">{stageNum}</span>}
                          </div>

                          {/* Stage Content */}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className={`text-sm font-black uppercase tracking-tight ${isActive ? 'text-blue-600' : 'text-slate-800'}`}>
                                Giai đoạn {stageNum}: {STAGE_LABELS[stageNum as Stage]}
                              </h4>
                              {isActive && (
                                <span className="text-[10px] font-black px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full animate-pulse border border-blue-200">ĐANG THỰC HIỆN</span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed max-w-lg">
                              {stageNum === 1 && "Tiếp nhận đối tượng, khám sức khỏe sơ bộ và lập hồ sơ pháp lý ban đầu."}
                              {stageNum === 2 && "Đánh giá mức độ nghiện, tình trạng sức khỏe tâm thần và xác lập kế hoạch điều trị."}
                              {stageNum === 3 && "Thực hiện lộ trình cai nghiện, phục hồi chức năng và giáo dục nhân cách."}
                              {stageNum === 4 && "Đào tạo nghề nghiệp, lao động trị liệu để chuẩn bị kỹ năng sống."}
                              {stageNum === 5 && "Hỗ trợ các điều kiện cần thiết để tái hòa nhập cộng đồng và phòng chống tái nghiện."}
                            </p>
                            {(isCompleted || isActive) && (
                              <div className="mt-3 flex items-center gap-4 text-[10px] font-bold text-slate-400 italic">
                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Bắt đầu: {profile.createdAt}</span>
                                {isCompleted && <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Hoàn thành</span>}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Evaluation Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-6 flex items-center gap-2">
                      <ClipboardCheck className="w-4 h-4 text-blue-600" /> Chi tiết chấm điểm (Lần cuối)
                    </h4>
                    <div className="space-y-4">
                      {[
                        { label: 'Sức khỏe (GĐ Y tế)', score: currentAssessment?.diem_suc_khoe || 0, color: 'blue' },
                        { label: 'Hành vi (GĐ Tâm lý)', score: currentAssessment?.diem_han_vi || 0, color: 'emerald' },
                        { label: 'Học tập (GĐ Giáo dục)', score: currentAssessment?.diem_hoc_tap || 0, color: 'purple' },
                        { label: 'Lao động (GĐ Trị liệu)', score: currentAssessment?.diem_lao_dong || 0, color: 'orange' },
                      ].map((item, i) => (
                        <div key={i} className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-bold uppercase">
                            <span className="text-slate-500">{item.label}</span>
                            <span className={`text-${item.color}-600`}>{item.score}/100</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full bg-${item.color}-500 rounded-full`} style={{ width: `${item.score}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-6">Ghi chú cán bộ</h4>
                    <div className="flex-1 p-4 bg-slate-50 rounded-2xl text-xs text-slate-600 italic leading-relaxed">
                      {currentAssessment?.ghi_chu || "Chưa có nhận xét chi tiết từ cán bộ phụ trách."}
                    </div>
                    <button className="mt-4 w-full py-2.5 bg-slate-800 text-white text-[10px] font-bold rounded-xl uppercase hover:bg-slate-900 transition-all">Thêm nhận xét mới</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'medical' && (
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Hồ sơ bệnh án & Điều trị</h3>
                    <button className="px-4 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-xl border border-blue-100 hover:bg-blue-100 transition-all">+ Thêm bệnh án</button>
                  </div>
                  
                  {profileMedRecords.length > 0 ? (
                    <div className="space-y-8">
                      {profileMedRecords.map(mr => (
                        <div key={mr.id} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                              <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Chẩn đoán ban đầu</p>
                                <p className="text-sm font-bold text-slate-800">{mr.initialDiagnosis}</p>
                              </div>
                              <div className="flex gap-8">
                                <div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Huyết áp</p>
                                  <p className="text-sm font-black text-blue-600">{mr.vitalSigns.bloodPressure}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Nhiệt độ</p>
                                  <p className="text-sm font-black text-orange-600">{mr.vitalSigns.temperature}°C</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">HIV</p>
                                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded border border-emerald-200">{mr.vitalSigns.hivStatus}</span>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Bác sĩ phụ trách</p>
                                  <p className="text-sm font-bold text-slate-700">{mr.doctor}</p>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400">{mr.checkupDate}</span>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Tiền sử bệnh lý</p>
                                <p className="text-xs text-slate-500 italic">{mr.medicalHistory || 'Không ghi nhận tiền sử bất thường.'}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl">
                      <AlertCircle className="w-12 h-12 opacity-20 mb-4" />
                      <p className="text-sm font-medium">Chưa có bản ghi y tế cho đối tượng này</p>
                    </div>
                  )}
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                   <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight mb-6">Lịch sử cấp thuốc thay thế (Methadone/Buprenorphine)</h3>
                   <div className="overflow-hidden border border-slate-100 rounded-2xl">
                     <table className="w-full text-left">
                       <thead className="bg-slate-50">
                         <tr>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Ngày cấp</th>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Loại thuốc</th>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Liều lượng</th>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Cán bộ thực hiện</th>
                         </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-50">
                         {[1, 2, 3].map(i => (
                           <tr key={i} className="hover:bg-slate-50/50">
                             <td className="px-6 py-4 text-xs font-bold text-slate-600">{(10-i)}/12/2024</td>
                             <td className="px-6 py-4 text-xs font-black text-blue-600">Methadone</td>
                             <td className="px-6 py-4 text-xs font-bold text-slate-700">15mg/ngày</td>
                             <td className="px-6 py-4 text-xs text-slate-500">Ds. Nguyễn Thị C</td>
                           </tr>
                         ))}
                       </tbody>
                     </table>
                   </div>
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-8">Giáo dục & Tư vấn phục hồi hành vi</h3>
                {profileEd.length > 0 ? (
                  <div className="space-y-6">
                    {profileEd.map(ed => (
                      <div key={ed.id} className="p-6 bg-white border border-slate-200 rounded-2xl hover:border-blue-200 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-violet-50 text-violet-600 rounded-xl group-hover:bg-violet-600 group-hover:text-white transition-all">
                              <BookOpen className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">{ed.programName}</h4>
                              <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Ngày tham gia: {ed.ngayThamGia}</p>
                            </div>
                          </div>
                          <span className="text-xl font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-xl border border-blue-100">{ed.diemDanhGia}/10</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Số buổi đã học</p>
                            <p className="text-sm font-black text-slate-700">{ed.soBuoiThamGia} buổi</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Kết quả tư vấn</p>
                            <p className="text-xs text-slate-600 italic line-clamp-2">"{ed.ketQuaTuVan}"</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-20 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl">
                    <BookOpen className="w-12 h-12 opacity-20 mb-4" />
                    <p className="text-sm font-medium">Chưa tham gia chương trình giáo dục nào</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'vocational' && (
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-8">Đào tạo nghề & Hướng nghiệp</h3>
                {profileVoc.length > 0 ? (
                  <div className="space-y-6">
                    {profileVoc.map(voc => (
                      <div key={voc.id} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-200">
                        <div className="flex justify-between items-center mb-6">
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                              <GraduationCap className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">{voc.className}</h4>
                              <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Mã lớp: {voc.classId}</p>
                            </div>
                          </div>
                          <span className={`text-[10px] font-black px-3 py-1 rounded-full border tracking-widest ${TRAINING_STATUS_COLORS[voc.trang_thai]}`}>
                            {TRAINING_STATUS_LABELS[voc.trang_thai].toUpperCase()}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-6 mb-6">
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Điểm kết thúc</p>
                            <p className="text-lg font-black text-blue-600">{voc.diem_so || '--'}</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Đánh giá giảng viên</p>
                            <p className="text-xs text-slate-600 italic leading-relaxed">"{voc.ket_qua || 'Đang theo học, có tinh thần cầu tiến và ý thức thực hành tốt.'}"</p>
                          </div>
                        </div>

                        {voc.xacNhanHoanThanh && (
                          <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                <Award className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-[10px] font-black text-purple-600 uppercase">Chứng chỉ đã cấp</p>
                                <p className="text-xs font-bold text-slate-800">Số: {voc.chungChiSo}</p>
                              </div>
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all">
                              <ExternalLink className="w-4 h-4" /> Xem chi tiết & Tải về
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-20 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl">
                    <GraduationCap className="w-12 h-12 opacity-20 mb-4" />
                    <p className="text-sm font-medium">Chưa đăng ký học nghề nào</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'labor' && (
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-8">Lao động trị liệu & Chấm công</h3>
                {profileLabor.length > 0 ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6 mb-8">
                       <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                         <p className="text-[10px] font-black text-emerald-600 uppercase mb-1">Tổng tiền công lũy kế</p>
                         <p className="text-2xl font-black text-slate-800">{profileLabor.reduce((a,c) => a+c.tien_cong, 0).toLocaleString()}đ</p>
                       </div>
                       <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                         <p className="text-[10px] font-black text-blue-600 uppercase mb-1">Tổng buổi tham gia</p>
                         <p className="text-2xl font-black text-slate-800">{profileLabor.length} lượt</p>
                       </div>
                    </div>
                    <div className="overflow-hidden border border-slate-100 rounded-2xl">
                      <table className="w-full text-left">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Ngày</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Hoạt động</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase text-center">Điểm</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase text-right">Tiền công</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {profileLabor.map(lab => (
                            <tr key={lab.id} className="hover:bg-slate-50/50">
                              <td className="px-6 py-4 text-xs font-bold text-slate-600">{lab.ngay_tham_gia}</td>
                              <td className="px-6 py-4">
                                <div className="flex flex-col">
                                  <span className="text-xs font-black text-slate-800">{lab.activityName}</span>
                                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Thời gian: {lab.thoi_gian_thuc_te}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-center">
                                <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-100">{lab.diem_danh_gia}</span>
                              </td>
                              <td className="px-6 py-4 text-right text-xs font-black text-emerald-600">
                                {lab.tien_cong.toLocaleString()}đ
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl">
                    <Wrench className="w-12 h-12 opacity-20 mb-4" />
                    <p className="text-sm font-medium">Chưa có lịch sử lao động trị liệu</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'docs' && (
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Hồ sơ pháp lý & Giấy tờ số hóa</h3>
                  <button className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl hover:bg-slate-900 transition-all">+ Tải lên tệp mới</button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profile.documents.map((doc, i) => (
                    <div key={doc.id} className="p-4 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-all flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">{doc.name}</h4>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{doc.type} • {doc.uploadDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-all"><Download className="w-4 h-4" /></button>
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-all"><ExternalLink className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                  {profile.documents.length === 0 && (
                    <div className="col-span-2 py-10 text-center text-slate-400 italic text-xs">
                      Chưa có tài liệu số hóa cho hồ sơ này
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;
