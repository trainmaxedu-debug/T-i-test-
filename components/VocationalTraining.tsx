
import React, { useState, useMemo } from 'react';
import { 
  GraduationCap, 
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
  FileCheck,
  Download,
  ExternalLink,
  Printer,
  ImageIcon
} from 'lucide-react';
import { VocationalClass, Enrollment, TrainingType, TrainingStatus, Profile } from '../types';
import { TRAINING_TYPE_LABELS, TRAINING_STATUS_LABELS, TRAINING_STATUS_COLORS } from '../constants';

interface VocationalTrainingProps {
  classes: VocationalClass[];
  enrollments: Enrollment[];
  profiles: Profile[];
  onAddClass: (data: any) => void;
  onUpdateClass: (id: string, updates: any) => void;
  onDeleteClass: (id: string) => void;
  onAddEnrollment: (data: any) => void;
  onUpdateEnrollment: (id: string, updates: any) => void;
  onDeleteEnrollment: (id: string) => void;
}

// Sub-component: Certificate View Modal
const CertificateModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  enrollment: Enrollment;
  profile: Profile | undefined;
}> = ({ isOpen, onClose, enrollment, profile }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = enrollment.chung_chi_url || '#';
    link.download = `ChungChi_${enrollment.addictName}_${enrollment.chungChiSo || 'HS'}.pdf`;
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">Chi tiết chứng chỉ đào tạo</h3>
              <p className="text-xs text-slate-500 font-medium">Xác nhận hoàn thành chương trình giáo dục nghề nghiệp</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full text-slate-400 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Certificate Info */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <UserCheck className="w-3 h-3" /> Thông tin học viên
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Họ và tên</span>
                    <span className="text-sm font-black text-slate-800">{enrollment.addictName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Số CCCD</span>
                    <span className="text-sm font-mono font-bold text-slate-700">{profile?.addictCccd || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Mã hồ sơ</span>
                    <span className="text-sm font-mono font-bold text-slate-700">{enrollment.profileCode}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <BookOpen className="w-3 h-3" /> Kết quả đào tạo
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Lớp học / Nghề</span>
                    <span className="text-sm font-black text-slate-800">{enrollment.className}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Kết quả chung</span>
                    <span className="text-sm font-bold text-emerald-600 italic">"{enrollment.ket_qua || 'Hoàn thành tốt'}"</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Điểm tổng kết</span>
                    <span className="text-sm font-black text-blue-600">{enrollment.diem_so || 'N/A'}/10</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <FileText className="w-3 h-3" /> Thông tin pháp lý
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Số chứng chỉ</span>
                    <span className="text-sm font-mono font-black text-slate-800">{enrollment.chungChiSo}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Ngày cấp</span>
                    <span className="text-sm font-bold text-slate-700">{enrollment.chungChiCapNgay ? new Date(enrollment.chungChiCapNgay).toLocaleDateString('vi-VN') : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-50 pb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase">Loại văn bằng</span>
                    <span className="text-[10px] font-black px-2 py-1 bg-purple-50 text-purple-700 rounded-lg border border-purple-100">
                      {enrollment.chungChiLoai === 'CHUNG_CHI_QUOC_GIA' ? 'CHỨNG CHỈ QUỐC GIA' : 'GIẤY CHỨNG NHẬN CƠ SỞ'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-slate-500 font-bold uppercase">Người ký / Cấp</span>
                    <span className="text-sm font-bold text-slate-700">{enrollment.chungChiNguoiCap || 'Giám đốc cơ sở'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Certificate Preview */}
            <div className="flex flex-col">
              <div className="flex-1 bg-slate-100 rounded-3xl border-2 border-dashed border-slate-200 overflow-hidden flex flex-col items-center justify-center min-h-[400px] relative group">
                {enrollment.chung_chi_url ? (
                  enrollment.chung_chi_url.endsWith('.pdf') ? (
                    <iframe 
                      src={enrollment.chung_chi_url} 
                      className="w-full h-full" 
                      title="Bản scan chứng chỉ"
                    />
                  ) : (
                    <img 
                      src={enrollment.chung_chi_url} 
                      alt="Scan chứng chỉ" 
                      className="max-w-full max-h-full object-contain p-4" 
                    />
                  )
                ) : (
                  <div className="text-center p-8 text-slate-400">
                    <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p className="text-sm font-medium">Bản scan chưa được tải lên</p>
                    <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-[10px] font-bold rounded-xl uppercase">Tải lên ngay</button>
                  </div>
                )}
                {enrollment.chung_chi_url && (
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <button onClick={handlePrint} className="p-3 bg-white/90 backdrop-blur shadow-lg rounded-2xl text-slate-700 hover:text-blue-600 transition-all">
                      <Printer className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
              <p className="mt-4 text-[10px] text-slate-400 italic text-center">
                Chứng chỉ được cấp theo Quyết định 1565/QĐ-BCA và có giá trị trong việc đánh giá tái hòa nhập cộng đồng.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-8 py-6 bg-white border-t border-slate-100 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Hệ thống CMS xác thực
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="px-8 py-3 bg-white border border-slate-200 text-slate-600 text-sm font-bold rounded-2xl hover:bg-slate-50 transition-all">
              Đóng lại
            </button>
            <button onClick={handleDownload} className="px-8 py-3 bg-blue-600 text-white text-sm font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center gap-2 transition-all">
              <Download className="w-4 h-4" /> Tải về PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const VocationalTraining: React.FC<VocationalTrainingProps> = ({ 
  classes, 
  enrollments, 
  profiles,
  onAddClass,
  onUpdateClass,
  onDeleteClass,
  onAddEnrollment,
  onUpdateEnrollment,
  onDeleteEnrollment
}) => {
  const [activeTab, setActiveTab] = useState<'classes' | 'students'>('classes');
  const [view, setView] = useState<'list' | 'form' | 'certify'>('list');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [searchTerm] = useState('');
  
  // State for Viewing Certificate
  const [viewingCert, setViewingCert] = useState<{isOpen: boolean, enrollment: Enrollment | null}>({
    isOpen: false,
    enrollment: null
  });

  // Form states for Class
  const [classForm, setClassForm] = useState({
    ten_lop: '',
    loai_nghe: TrainingType.CO_KHI,
    nguoi_day: '',
    ngay_bat_dau: new Date().toISOString().split('T')[0],
    ngay_ket_thuc: '',
    so_luong_toi_da: 20,
    trang_thai: TrainingStatus.CHO_DANG_KY,
    ghi_chu: ''
  });

  // Form states for Enrollment
  const [enrollmentForm, setEnrollmentForm] = useState({
    classId: '',
    profileId: '',
    diem_so: 0,
    ket_qua: '',
    trang_thai: TrainingStatus.DANG_HOC
  });

  // Form states for Certification Issuance
  const [certForm, setCertForm] = useState({
    chungChiSo: '',
    chungChiCapNgay: new Date().toISOString().split('T')[0],
    chungChiLoai: 'GIAY_CHUNG_NHAN_HOAN_THANH' as any,
    chungChiNguoiCap: '',
    chungChiUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' 
  });

  const filteredClasses = useMemo(() => 
    classes.filter(c => c.ten_lop.toLowerCase().includes(searchTerm.toLowerCase()) || c.ma_lop.toLowerCase().includes(searchTerm.toLowerCase())),
    [classes, searchTerm]
  );

  const filteredEnrollments = useMemo(() => 
    enrollments.filter(e => e.addictName.toLowerCase().includes(searchTerm.toLowerCase()) || e.profileCode.toLowerCase().includes(searchTerm.toLowerCase())),
    [enrollments, searchTerm]
  );

  const handleClassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onUpdateClass(editingItem.id, classForm);
    } else {
      onAddClass(classForm);
    }
    setView('list');
    setEditingItem(null);
  };

  const handleEnrollmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onUpdateEnrollment(editingItem.id, enrollmentForm);
    } else {
      const profile = profiles.find(p => p.id === enrollmentForm.profileId);
      const selectedClass = classes.find(c => c.id === enrollmentForm.classId);
      onAddEnrollment({
        ...enrollmentForm,
        className: selectedClass?.ten_lop,
        profileCode: profile?.profileCode,
        addictName: profile?.fullName || 'Chưa xác định',
        ngay_dang_ky: new Date().toISOString().split('T')[0]
      });
    }
    setView('list');
    setEditingItem(null);
  };

  const handleCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateEnrollment(editingItem.id, {
      ...certForm,
      xacNhanHoanThanh: true,
      trang_thai: TrainingStatus.HOAN_THANH
    });
    setView('list');
    setEditingItem(null);
  };

  const openCertificateView = (enrollment: Enrollment) => {
    setViewingCert({ isOpen: true, enrollment });
  };

  const renderClassesList = () => (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Mã / Tên lớp</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Nghề đào tạo</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Sĩ số</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Trạng thái</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Thời gian</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {filteredClasses.map((c) => {
            const currentEnrolled = enrollments.filter(e => e.classId === c.id).length;
            return (
              <tr key={c.id} className="hover:bg-slate-50/50 group transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800">{c.ten_lop}</span>
                    <span className="text-[10px] font-mono text-slate-400">{c.ma_lop}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium text-slate-600">{TRAINING_TYPE_LABELS[c.loai_nghe]}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-5 h-5 rounded-full bg-slate-200 border border-white"></div>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-600">{currentEnrolled}/{c.so_luong_toi_da}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${TRAINING_STATUS_COLORS[c.trang_thai]}`}>
                    {TRAINING_STATUS_LABELS[c.trang_thai].toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar className="w-3 h-3" /> {c.ngay_bat_dau}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                    {/* Fix: provide complete object for setClassForm as VocationalClass has optional properties */}
                    <button onClick={() => { 
                      setEditingItem(c); 
                      setClassForm({
                        ten_lop: c.ten_lop,
                        loai_nghe: c.loai_nghe,
                        nguoi_day: c.nguoi_day,
                        ngay_bat_dau: c.ngay_bat_dau,
                        ngay_ket_thuc: c.ngay_ket_thuc || '',
                        so_luong_toi_da: c.so_luong_toi_da,
                        trang_thai: c.trang_thai,
                        ghi_chu: c.ghi_chu || ''
                      }); 
                      setView('form'); 
                    }} className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => onDeleteClass(c.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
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
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Lớp học</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Điểm số</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Trạng thái</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Chứng chỉ</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {filteredEnrollments.map((e) => (
            <tr key={e.id} className="hover:bg-slate-50/50 group transition-colors">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800">{e.addictName}</span>
                  <span className="text-[10px] font-mono text-slate-400">{e.profileCode}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="text-xs font-medium text-slate-600">{e.className}</span>
              </td>
              <td className="px-6 py-4 text-center">
                <div className="inline-block px-2 py-1 bg-blue-50 rounded text-blue-700 font-bold text-xs border border-blue-100">
                  {e.diem_so || '--'}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${TRAINING_STATUS_COLORS[e.trang_thai]}`}>
                  {TRAINING_STATUS_LABELS[e.trang_thai].toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4">
                {e.xacNhanHoanThanh ? (
                  <button 
                    onClick={() => openCertificateView(e)}
                    className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-800 transition-colors group/btn"
                  >
                    <FileCheck className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    <span className="text-[10px] font-black uppercase underline decoration-emerald-200">Xem / Tải về</span>
                  </button>
                ) : e.trang_thai === TrainingStatus.HOAN_THANH ? (
                  <button 
                    onClick={() => { setEditingItem(e); setView('certify'); }}
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <Award className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase underline">Cấp ngay</span>
                  </button>
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium italic">Chưa đủ ĐK</span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button onClick={() => { setEditingItem(e); setEnrollmentForm(e as any); setView('form'); }} className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded"><UserCheck className="w-4 h-4" /></button>
                  <button onClick={() => onDeleteEnrollment(e.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          ))}
          {filteredEnrollments.length === 0 && (
            <tr><td colSpan={6} className="py-20 text-center text-slate-400 text-sm italic">Chưa có học viên nào được ghi danh</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderCertForm = () => (
    <form onSubmit={handleCertSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in zoom-in-95 duration-200">
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
        <Award className="w-5 h-5 text-blue-600" />
        <h3 className="font-bold text-slate-800 uppercase text-xs">Cấp chứng chỉ đào tạo nghề nghiệp</h3>
      </div>
      
      <div className="p-6">
        <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-blue-600 uppercase">Học viên hoàn thành</p>
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">{editingItem?.addictName}</h4>
            <p className="text-xs text-slate-500 font-medium">{editingItem?.className} - Điểm tổng kết: <span className="font-black text-blue-600">{editingItem?.diem_so}</span></p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Trạng thái hồ sơ</p>
            <span className="text-[10px] font-black px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full border border-emerald-200">ĐỦ ĐIỀU KIỆN CẤP</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Số chứng chỉ / Văn bằng <span className="text-red-500">*</span></label>
            <input 
              required type="text" 
              value={certForm.chungChiSo} 
              onChange={(e) => setCertForm({...certForm, chungChiSo: e.target.value})} 
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-800" 
              placeholder="VD: CC-2025-001/MT" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày cấp <span className="text-red-500">*</span></label>
            <input 
              required type="date" 
              value={certForm.chungChiCapNgay} 
              onChange={(e) => setCertForm({...certForm, chungChiCapNgay: e.target.value})} 
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Loại chứng nhận</label>
            <select 
              value={certForm.chungChiLoai} 
              onChange={(e) => setCertForm({...certForm, chungChiLoai: e.target.value as any})} 
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
            >
              <option value="GIAY_CHUNG_NHAN_HOAN_THANH">Giấy chứng nhận hoàn thành khóa học</option>
              <option value="CHUNG_CHI_QUOC_GIA">Chứng chỉ nghề quốc gia (liên kết GDNN)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Người ký / Đơn vị cấp</label>
            <input 
              type="text" 
              value={certForm.chungChiNguoiCap} 
              onChange={(e) => setCertForm({...certForm, chungChiNguoiCap: e.target.value})} 
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" 
              placeholder="Giám đốc cơ sở / Trường nghề..."
            />
          </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
        <button type="button" onClick={() => setView('list')} className="px-6 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">Hủy bỏ</button>
        <button type="submit" className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all flex items-center gap-2">
          <FileCheck className="w-4 h-4" /> Phê duyệt & Cấp chứng chỉ
        </button>
      </div>
    </form>
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Đào tạo nghề & Hướng nghiệp</h1>
          <p className="text-slate-500 text-sm mt-1">Giai đoạn 4: Trang bị kỹ năng nghề nghiệp và cấp chứng chỉ hoàn thành</p>
        </div>
        {view === 'list' && (
          <button 
            onClick={() => { setEditingItem(null); setView('form'); }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> 
            {activeTab === 'classes' ? 'Tạo lớp đào tạo' : 'Đăng ký học nghề'}
          </button>
        )}
      </div>

      {view === 'list' && (
        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit border border-slate-200">
          <button 
            onClick={() => { setActiveTab('classes'); setView('list'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'classes' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <BookOpen className="w-4 h-4" /> Danh sách lớp học
          </button>
          <button 
            onClick={() => { setActiveTab('students'); setView('list'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeTab === 'students' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Users className="w-4 h-4" /> Quản lý học viên
          </button>
        </div>
      )}

      {view === 'list' ? (
        <>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder={activeTab === 'classes' ? "Tìm theo tên lớp, mã lớp..." : "Tìm tên học viên, CCCD..."} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          {activeTab === 'classes' ? renderClassesList() : renderStudentsList()}
        </>
      ) : view === 'certify' ? (
        renderCertForm()
      ) : (
        <form onSubmit={activeTab === 'classes' ? handleClassSubmit : handleEnrollmentSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase text-xs">
              {activeTab === 'classes' ? (editingItem ? 'Cập nhật thông tin lớp' : 'Khởi tạo lớp đào tạo mới') : (editingItem ? 'Đánh giá kết quả học tập' : 'Đăng ký học nghề cho đối tượng')}
            </h3>
          </div>
          
          <div className="p-6 space-y-6">
            {activeTab === 'classes' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tên lớp đào tạo <span className="text-red-500">*</span></label>
                  <input required type="text" value={classForm.ten_lop} onChange={(e) => setClassForm({...classForm, ten_lop: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="VD: Sửa chữa xe máy khóa 1/2026" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nghề đào tạo</label>
                  <select value={classForm.loai_nghe} onChange={(e) => setClassForm({...classForm, loai_nghe: e.target.value as TrainingType})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    {Object.entries(TRAINING_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Giảng viên / Người phụ trách</label>
                  <input type="text" value={classForm.nguoi_day} onChange={(e) => setClassForm({...classForm, nguoi_day: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sĩ số tối đa</label>
                  <input type="number" value={classForm.so_luong_toi_da} onChange={(e) => setClassForm({...classForm, so_luong_toi_da: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày bắt đầu</label>
                  <input type="date" value={classForm.ngay_bat_dau} onChange={(e) => setClassForm({...classForm, ngay_bat_dau: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trạng thái lớp</label>
                  <select value={classForm.trang_thai} onChange={(e) => setClassForm({...classForm, trang_thai: e.target.value as TrainingStatus})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    {Object.entries(TRAINING_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lớp đào tạo <span className="text-red-500">*</span></label>
                  <select required value={enrollmentForm.classId} onChange={(e) => setEnrollmentForm({...enrollmentForm, classId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option value="">-- Chọn lớp học --</option>
                    {classes.map(c => <option key={c.id} value={c.id}>{c.ma_lop} - {c.ten_lop}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Học viên (Hồ sơ) <span className="text-red-500">*</span></label>
                  <select required value={enrollmentForm.profileId} onChange={(e) => setEnrollmentForm({...enrollmentForm, profileId: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option value="">-- Chọn đối tượng --</option>
                    {profiles.map(p => <option key={p.id} value={p.id}>{p.profileCode} - {p.fullName}</option>)}
                  </select>
                </div>
                
                {editingItem && (
                  <>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Điểm số (0-10)</label>
                      <input type="number" min="0" max="10" step="0.5" value={enrollmentForm.diem_so} onChange={(e) => setEnrollmentForm({...enrollmentForm, diem_so: parseFloat(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-blue-600" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Xếp loại / Trạng thái</label>
                      <select value={enrollmentForm.trang_thai} onChange={(e) => setEnrollmentForm({...enrollmentForm, trang_thai: e.target.value as TrainingStatus})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                        {Object.entries(TRAINING_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                      </select>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nhận xét kết quả đào tạo</label>
                      <textarea rows={3} value={enrollmentForm.ket_qua} onChange={(e) => setEnrollmentForm({...enrollmentForm, ket_qua: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Nhập nhận xét về thái độ và kỹ năng thực hành..." />
                    </div>
                  </>
                )}
              </div>
            )}
            
            {!editingItem && activeTab === 'students' && (
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 shrink-0" />
                <div className="text-xs text-blue-800">
                  <p className="font-bold uppercase mb-1">Quy định đào tạo nghề (QĐ 1565/QĐ-BCA)</p>
                  <ul className="list-disc ml-4 space-y-1">
                    <li>Đối tượng phải còn ít nhất 03 tháng thời hạn chấp hành quyết định cai nghiện.</li>
                    <li>Sức khỏe đảm bảo theo kết luận của bộ phận y tế cơ sở.</li>
                    <li>Ưu tiên các nghề phù hợp với nhu cầu lao động tại địa phương nơi cư trú.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <button type="button" onClick={() => setView('list')} className="px-6 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">Hủy bỏ</button>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
              {editingItem ? 'Cập nhật thông tin' : 'Lưu & Khởi tạo'}
            </button>
          </div>
        </form>
      )}

      {/* Certificate Modal */}
      {viewingCert.enrollment && (
        <CertificateModal 
          isOpen={viewingCert.isOpen} 
          onClose={() => setViewingCert({ isOpen: false, enrollment: null })} 
          enrollment={viewingCert.enrollment} 
          profile={profiles.find(p => p.id === viewingCert.enrollment?.profileId)}
        />
      )}
    </div>
  );
};

export default VocationalTraining;
