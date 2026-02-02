
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, Search, User, Users, FileBox, Upload, Plus, X, 
  ChevronDown, ChevronUp, FileCheck, Paperclip, StickyNote, Trash2, 
  AlertCircle, ShieldCheck, Download, Calendar, History, Info,
  Gavel, FileText, Activity, HeartPulse, ClipboardList, MapPin,
  Clock, Hash
} from 'lucide-react';
import { ProfileType, Gender, Status } from '../types';
import { 
  PROFILE_TYPE_LABELS, BLOOD_TYPES, MARITAL_STATUSES, 
  EDUCATION_LEVELS, RELIGIONS, NATIONALITIES, ETHNIC_GROUPS 
} from '../constants';

interface ProfileFormProps {
  onCancel: () => void;
  onSubmit: (data: any) => void;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ onCancel, onSubmit }) => {
  const [isSearching, setIsSearching] = useState(false);
  const [lookupCccd, setLookupCccd] = useState('');
  
  const [formData, setFormData] = useState<any>({
    personal: {
      cccd: '', fullName: '', dob: '', gender: Gender.MALE,
      birthPlace: '', nativePlace: '', permanentAddress: '', temporaryAddress: '',
      nationality: 'Việt Nam', ethnic: 'Kinh', religion: 'Không', bloodType: 'Chưa xác định',
      maritalStatus: 'Độc thân', education: 'THCS (Cấp 2)', job: 'Tự do',
      cccdIssuePlace: '', cccdIssueDate: '',
    },
    family: [],
    profile: {
      category: 'MT',
      type: ProfileType.BAT_BUOC,
      receptionDate: new Date().toISOString().split('T')[0],
      duration: 24,
      profileCode: '' // Để trống để cán bộ tự nhập
    },
    documents: {},
    other: {
      notes: [{ content: '', time: new Date().toLocaleString('vi-VN'), author: 'Cán bộ trực tiếp' }],
      attachments: []
    }
  });

  // Logic tính tuổi
  const age = useMemo(() => {
    if (!formData.personal.dob) return 0;
    const birthDate = new Date(formData.personal.dob);
    const today = new Date();
    let ageVal = today.getFullYear() - birthDate.getFullYear();
    if (today.getMonth() < birthDate.getMonth() || (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())) {
      ageVal--;
    }
    return ageVal;
  }, [formData.personal.dob]);

  const updateField = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleLookup = () => {
    if (lookupCccd.length < 9) return alert('CCCD không hợp lệ');
    setIsSearching(true);
    setTimeout(() => {
      if (lookupCccd === '024118923456') {
        setFormData(prev => ({
          ...prev,
          personal: {
            ...prev.personal,
            cccd: '024118923456',
            fullName: 'TRẦN XUẤT NHẬP',
            dob: '1992-04-12',
            permanentAddress: 'Xuân Cẩm, Hiệp Hòa, Bắc Giang',
            ethnic: 'Kinh',
            nationality: 'Việt Nam',
          }
        }));
      } else {
        alert('Không tìm thấy dữ liệu trên hệ thống. Vui lòng nhập thủ công.');
      }
      setIsSearching(false);
    }, 800);
  };

  // Cấu hình danh mục giấy tờ theo loại hồ sơ (Conditional Rendering)
  const documentConfigs = useMemo(() => {
    const type = formData.profile.type;
    const configs: any[] = [];

    if (type === ProfileType.BAT_BUOC) {
      configs.push(
        { id: 'qd_toa_an', title: 'Quyết định của Tòa án nhân dân', isRequired: true, desc: 'Theo Điều 28 Luật PCMT 2021', indices: ['Số quyết định', 'Ngày ban hành', 'Tòa án ban hành', 'Thời gian áp dụng (tháng)'] },
        { id: 'bb_ban_giao', title: 'Biên bản bàn giao', isRequired: true, desc: 'Từ Công an hoặc UBND cấp xã', indices: ['Số biên bản', 'Ngày bàn giao', 'Đơn vị bàn giao'] },
        { id: 'kq_xet_nghiem', title: 'Kết quả xét nghiệm ma túy', isRequired: true, desc: 'Xác nhận tình trạng nghiện (NĐ 109)', indices: ['Loại chất ma túy', 'Kết quả (Dương/Âm)', 'Nồng độ (ng/ml)', 'Ngày xét nghiệm'] },
        { id: 'gks_suc_khoe', title: 'Giấy khám sức khỏe ban đầu', isRequired: true, desc: 'Khám tổng quát khi tiếp nhận', indices: ['Huyết áp', 'Cân nặng (kg)', 'Kết quả HIV', 'Ngày khám'] },
        { id: 'photo_cccd', title: 'Bản photo CCCD/CMND', isRequired: true, desc: 'Giấy tờ định danh đối tượng', indices: [] }
      );
    } else if (type === ProfileType.TU_NGUYEN) {
      configs.push(
        { id: 'don_tu_nguyen', title: 'Đơn tự nguyện cai nghiện', isRequired: true, desc: 'Mẫu 22 Phụ lục II NĐ 116', indices: ['Ngày ký đơn'] },
        { id: 'cam_ket_gd', title: 'Giấy cam kết hỗ trợ từ gia đình', isRequired: true, desc: 'Cam kết trách nhiệm người thân', indices: ['Số người cam kết hỗ trợ'] },
        { id: 'kq_xet_nghiem', title: 'Kết quả xét nghiệm ma túy', isRequired: true, desc: 'Chứng minh tình trạng nghiện', indices: ['Loại chất ma túy', 'Nồng độ', 'Ngày xét nghiệm'] },
        { id: 'hop_dong', title: 'Hợp đồng dịch vụ cai nghiện', isRequired: true, desc: 'Ký kết với cơ sở cai nghiện', indices: ['Thời gian hợp đồng (tháng)', 'Chi phí (VNĐ)'] }
      );
    } else if (type === ProfileType.TAM_GIU_XET_NGHIEM) {
      configs.push(
        { id: 'giay_de_nghi', title: 'Giấy đề nghị xác định tình trạng nghiện', isRequired: true, desc: 'Từ Công an/UBND (NĐ 109/2021)', indices: ['Số giấy đề nghị', 'Ngày đề nghị', 'Đơn vị đề nghị'] },
        { id: 'bb_tam_giu', title: 'Biên bản tạm giữ hành chính', isRequired: true, desc: 'Theo Luật Xử lý VPHC', indices: ['Số biên bản', 'Thời gian giữ (giờ/ngày)'] },
        { id: 'kq_test_nhanh', title: 'Kết quả xét nghiệm ma túy nhanh', isRequired: true, desc: 'Xác định sơ bộ chất ma túy', indices: ['Loại chất', 'Kết quả', 'Nồng độ', 'Ngày xét nghiệm'] }
      );
    } else if (type === ProfileType.LUU_TRU_TAM_THOI) {
      configs.push(
        { id: 'gt_tam_tru', title: 'Giấy giới thiệu tạm trú', isRequired: true, desc: 'UBND/Công an giới thiệu (NĐ 116/2021)', indices: ['Số giấy giới thiệu', 'Ngày giới thiệu', 'Đơn vị giới thiệu', 'Lý do lưu trú tạm thời'] },
        { id: 'bb_chap_nhan', title: 'Biên bản chấp nhận lưu trú', isRequired: true, desc: 'Xác nhận tiếp nhận của cơ sở', indices: ['Số biên bản', 'Ngày chấp nhận', 'Thời gian dự kiến (ngày)', 'Điều kiện lưu trú'] },
        { id: 'kq_suc_khoe_tam', title: 'Kết quả kiểm tra sức khỏe tạm thời', isRequired: true, desc: 'Ghi nhận hiện trạng y tế ban đầu', indices: ['Cân nặng (kg)', 'Nhịp tim (lần/phút)', 'Huyết áp', 'Ngày kiểm tra', 'Ghi chú sức khỏe'] },
        { id: 'photo_cccd', title: 'Bản photo CCCD/CMND', isRequired: true, desc: 'Lưu trữ định danh hành chính', indices: [] }
      );
    }

    return configs;
  }, [formData.profile.type]);

  return (
    <div className="max-w-[1440px] mx-auto space-y-6 pb-20 animate-in fade-in duration-500">
      {/* Sticky Top Header */}
      <div className="flex items-center justify-between bg-white p-5 rounded-3xl border border-slate-200 sticky top-0 z-50 shadow-xl shadow-slate-100/50">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl text-slate-500 transition-all active:scale-95">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Hồ sơ tiếp nhận mới</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-0.5">CMS ADDICTION MANAGEMENT SYSTEM V3.0 • LAW 2025 COMPLIANT</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-6 py-3 border border-slate-200 rounded-2xl text-xs font-black text-slate-500 hover:bg-slate-50 transition-all uppercase tracking-widest">Hủy bỏ</button>
          <button onClick={() => onSubmit(formData)} className="px-10 py-3 bg-blue-600 text-white rounded-2xl text-xs font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all uppercase tracking-widest active:translate-y-1">Lưu hồ sơ mới</button>
        </div>
      </div>

      <div className="space-y-8">
        
        {/* SECTION 1: THÔNG TIN CÁ NHÂN */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-8 py-5 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl"><User className="w-5 h-5" /></div>
              <span className="font-black text-slate-800 uppercase text-xs tracking-wide">1. Thông tin cá nhân & Định danh</span>
            </div>
            {age > 0 && (
              <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${age < 18 ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                <Activity className="w-3 h-3" /> {age} Tuổi {age < 18 && "• Đối tượng cần người đại diện"}
              </div>
            )}
          </div>
          
          <div className="p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-3 space-y-6">
                <div className="aspect-[3/4] bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50/50 cursor-pointer transition-all group relative overflow-hidden">
                  <Upload className="w-12 h-12 mb-3 opacity-20 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-black uppercase text-center px-8 leading-relaxed tracking-tighter">Tải ảnh chân dung<br/>(4x6 PDF/JPG/PNG)</span>
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>

                <div className="p-6 bg-blue-50/50 rounded-3xl border border-blue-100/50 space-y-4 shadow-inner">
                  <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2"><Search className="w-3 h-3" /> Tra cứu quốc gia</h5>
                  <div className="flex gap-2">
                    <input 
                      type="text" placeholder="Số CCCD..." value={lookupCccd} onChange={e => setLookupCccd(e.target.value)}
                      className="flex-1 px-4 py-3 bg-white border border-blue-200 rounded-2xl text-xs font-black focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
                    />
                    <button onClick={handleLookup} disabled={isSearching} className="p-3.5 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 shadow-md">
                      {isSearching ? <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full"></div> : <Search className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
                {[
                  { label: 'Số CCCD (12 chữ số) *', field: 'cccd', type: 'text', maxLength: 12 },
                  { label: 'Họ và tên đầy đủ *', field: 'fullName', type: 'text', extra: 'uppercase' },
                  { label: 'Ngày tháng năm sinh *', field: 'dob', type: 'date' },
                  { label: 'Giới tính *', field: 'gender', type: 'select', options: Object.values(Gender) },
                  { label: 'Nơi sinh', field: 'birthPlace', type: 'text' },
                  { label: 'Quê quán', field: 'nativePlace', type: 'text' },
                  { label: 'Quốc tịch *', field: 'nationality', type: 'select', options: NATIONALITIES },
                  { label: 'Dân tộc', field: 'ethnic', type: 'select', options: ETHNIC_GROUPS },
                  { label: 'Tôn giáo', field: 'religion', type: 'select', options: RELIGIONS },
                  { label: 'Nhóm máu', field: 'bloodType', type: 'select', options: BLOOD_TYPES },
                  { label: 'Tình trạng hôn nhân', field: 'maritalStatus', type: 'select', options: MARITAL_STATUSES },
                  { label: 'Trình độ học vấn', field: 'education', type: 'select', options: EDUCATION_LEVELS },
                  { label: 'Nơi cấp CCCD', field: 'cccdIssuePlace', type: 'text' },
                  { label: 'Ngày cấp CCCD', field: 'cccdIssueDate', type: 'date' },
                  { label: 'Nghề nghiệp hiện tại', field: 'job', type: 'text' },
                ].map((item) => (
                  <div key={item.field} className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</label>
                    {item.type === 'select' ? (
                      <select 
                        value={formData.personal[item.field]} 
                        onChange={(e) => updateField('personal', item.field, e.target.value)}
                        className="w-full px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
                      >
                        {item.options?.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input 
                        type={item.type} 
                        maxLength={item.maxLength}
                        value={formData.personal[item.field]} 
                        onChange={(e) => updateField('personal', item.field, item.extra === 'uppercase' ? e.target.value.toUpperCase() : e.target.value)}
                        className={`w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all ${item.extra === 'uppercase' ? 'uppercase font-black' : ''}`}
                      />
                    )}
                  </div>
                ))}
                <div className="md:col-span-3 space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nơi thường trú (Theo hộ khẩu) *</label>
                  <textarea rows={2} value={formData.personal.permanentAddress} onChange={(e) => updateField('personal', 'permanentAddress', e.target.value)} className="w-full px-6 py-4 border border-slate-200 rounded-3xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500 shadow-inner" placeholder="Nhập địa chỉ đầy đủ..." />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: THÔNG TIN GIA ĐÌNH (TABLE PLUS) */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-8 py-5 bg-emerald-50/50 border-b border-emerald-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-100 text-emerald-600 rounded-xl"><Users className="w-5 h-5" /></div>
              <div className="flex flex-col">
                <span className="font-black text-slate-800 uppercase text-xs tracking-wide">2. Thông tin gia đình & Người đại diện pháp luật</span>
                {age < 18 && <span className="text-[9px] font-black text-rose-500 uppercase tracking-tighter italic">Bắt buộc phải có thông tin người đại diện cho học viên dưới 18 tuổi</span>}
              </div>
            </div>
            <button onClick={() => setFormData(p => ({...p, family: [...p.family, {relation: 'Bố', fullName: '', yob: '', phone: '', address: '', cccd: ''}]}))} className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-md active:scale-95">
              <Plus className="w-3.5 h-3.5" /> Thêm người thân
            </button>
          </div>
          <div className="p-8">
            <div className="overflow-x-auto rounded-3xl border border-slate-100">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Mối quan hệ</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Họ và tên</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Năm sinh</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Số điện thoại</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa chỉ thường trú</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Số CCCD</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {formData.family.map((member: any, idx: number) => (
                    <tr key={idx} className="group hover:bg-slate-50/30 transition-colors">
                      <td className="px-4 py-3">
                        <select className="px-3 py-2 bg-transparent border-transparent hover:border-slate-200 border rounded-lg text-xs font-bold outline-none focus:bg-white focus:ring-1 focus:ring-emerald-500">
                          <option>Bố</option><option>Mẹ</option><option>Vợ/Chồng</option><option>Người đại diện</option><option>Khác</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <input type="text" className="w-full px-3 py-2 border-transparent hover:border-slate-200 border rounded-lg text-xs font-black outline-none focus:bg-white" placeholder="Nhập tên..." />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input type="number" className="w-20 px-1 py-2 border-transparent hover:border-slate-200 border rounded-lg text-xs font-black text-center outline-none focus:bg-white" placeholder="19xx" />
                      </td>
                      <td className="px-4 py-3">
                        <input type="text" className="w-full px-3 py-2 border-transparent hover:border-slate-200 border rounded-lg text-xs font-bold outline-none focus:bg-white" placeholder="09xxx..." />
                      </td>
                      <td className="px-4 py-3">
                        <input type="text" className="w-full px-3 py-2 border-transparent hover:border-slate-200 border rounded-lg text-xs font-medium outline-none focus:bg-white" placeholder="Quận/Huyện, Tỉnh/TP..." />
                      </td>
                      <td className="px-4 py-3">
                        <input type="text" className="w-full px-3 py-2 border-transparent hover:border-slate-200 border rounded-lg text-xs font-mono font-bold outline-none focus:bg-white" placeholder="12 chữ số..." />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => setFormData(p => ({...p, family: p.family.filter((_:any, i:number) => i !== idx)}))} className="p-2 text-rose-300 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-all active:scale-90"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                  {formData.family.length === 0 && (
                    <tr><td colSpan={7} className="py-12 text-center text-[11px] text-slate-300 font-black uppercase tracking-widest italic">Chưa có thông tin người thân. Vui lòng thêm mới nếu cần thiết.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* SECTION 3: THÔNG TIN HỒ SƠ CAI NGHIỆN */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-8 py-5 bg-indigo-50/50 border-b border-indigo-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl"><FileBox className="w-5 h-5" /></div>
              <span className="font-black text-slate-800 uppercase text-xs tracking-wide">3. Thông tin nghiệp vụ & Tiếp nhận</span>
            </div>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-5 gap-8">
             <div className="space-y-1.5 md:col-span-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">Mã hồ sơ (Cán bộ nhập) *</label>
               <input 
                type="text" 
                value={formData.profile.profileCode} 
                onChange={e => updateField('profile', 'profileCode', e.target.value.toUpperCase())}
                className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-mono font-black text-blue-600 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none" 
                placeholder="VD: 02MT/2025/..."
               />
             </div>
             <div className="space-y-1.5 md:col-span-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">Phân loại BCA *</label>
               <select value={formData.profile.category} onChange={e => updateField('profile', 'category', e.target.value)} className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-black text-blue-700 bg-blue-50/50 outline-none">
                 <option value="MT">MT (Thông thường)</option>
                 <option value="MT1">MT1 (Tái nghiện lần 1)</option>
                 <option value="MT2">MT2 (Tái nghiện ≥ 2 lần)</option>
                 <option value="MT3">MT3 (Trọng điểm/Phức tạp)</option>
               </select>
             </div>
             <div className="space-y-1.5 md:col-span-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">Loại hình hồ sơ *</label>
               <select value={formData.profile.type} onChange={e => updateField('profile', 'type', e.target.value)} className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-black bg-white outline-none focus:ring-2 focus:ring-blue-500">
                 {Object.entries(PROFILE_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
               </select>
             </div>
             <div className="space-y-1.5 md:col-span-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">Ngày tiếp nhận *</label>
               <input type="date" value={formData.profile.receptionDate} onChange={e => updateField('profile', 'receptionDate', e.target.value)} className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-bold" />
             </div>
             <div className="space-y-1.5 md:col-span-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">Thời hạn (Tháng) *</label>
               <div className="relative">
                 <input type="number" min={1} value={formData.profile.duration} onChange={e => updateField('profile', 'duration', e.target.value)} className="w-full px-5 py-3 border border-slate-200 rounded-2xl text-sm font-black text-slate-800" />
                 <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 uppercase">Tháng</span>
               </div>
               {formData.profile.type === ProfileType.BAT_BUOC && <p className="text-[8px] text-rose-600 font-bold uppercase mt-1 italic tracking-tighter leading-tight">Luật 2025: Tối thiểu 24 tháng (Lần đầu)</p>}
             </div>
          </div>
        </div>

        {/* SECTION 4: GIẤY TỜ SỐ HÓA (CONDITIONAL RENDERING) */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-8 py-5 bg-rose-50/50 border-b border-rose-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-rose-100 text-rose-600 rounded-xl"><FileCheck className="w-5 h-5" /></div>
              <span className="font-black text-slate-800 uppercase text-xs tracking-wide">4. Giấy tờ số hóa & Chỉ số pháp lý (Nghị định 116/2021)</span>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-rose-500"><div className="w-2 h-2 bg-rose-500 rounded-full"></div> Bắt buộc</div>
              <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-slate-400"><div className="w-2 h-2 bg-slate-300 rounded-full"></div> Tham khảo</div>
            </div>
          </div>
          
          <div className="p-8 space-y-10">
            {documentConfigs.map((doc: any) => (
              <div key={doc.id} className="p-7 bg-slate-50/50 rounded-[32px] border border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start hover:shadow-lg transition-all duration-300 group">
                {/* Title and Metadata */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${doc.isRequired ? 'bg-rose-500 shadow-sm shadow-rose-200' : 'bg-slate-300'}`}></div>
                    <h4 className={`text-sm font-black uppercase tracking-tight ${doc.isRequired ? 'text-rose-600' : 'text-slate-500'}`}>{doc.title}</h4>
                  </div>
                  <p className="text-[10px] text-slate-400 font-black uppercase leading-relaxed tracking-tighter mb-4">{doc.desc}</p>
                  
                  {/* Category Visual Indicators */}
                  <div className="flex flex-wrap gap-2">
                    {doc.id.includes('qd') && <div className="p-2 bg-blue-100 text-blue-600 rounded-xl"><Gavel className="w-4 h-4" /></div>}
                    {doc.id.includes('kq') && <div className="p-2 bg-rose-100 text-rose-600 rounded-xl"><Activity className="w-4 h-4" /></div>}
                    {doc.id.includes('suc_khoe') && <div className="p-2 bg-purple-100 text-purple-600 rounded-xl"><HeartPulse className="w-4 h-4" /></div>}
                    {doc.id.includes('bb') && <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl"><ClipboardList className="w-4 h-4" /></div>}
                  </div>
                </div>

                {/* Field Indices Column */}
                <div className="lg:col-span-6">
                  {doc.indices.length > 0 ? (
                    <div className="grid grid-cols-2 gap-5">
                      {doc.indices.map((idx: string) => {
                        const isDate = idx.includes('Ngày');
                        const isLong = idx.includes('Lý do') || idx.includes('Điều kiện') || idx.includes('Ghi chú');
                        return (
                          <div key={idx} className={`space-y-1.5 ${isLong ? 'col-span-2' : ''}`}>
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{idx}</label>
                            {isLong ? (
                              <textarea rows={2} className="w-full px-4 py-2 bg-white border border-slate-200 rounded-2xl text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm" placeholder={`Nhập ${idx.toLowerCase()}...`} />
                            ) : (
                              <input 
                                type={isDate ? 'date' : 'text'} 
                                className="w-full px-4 py-2 bg-white border border-slate-200 rounded-2xl text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm" 
                                placeholder={`Nhập ${idx.toLowerCase()}...`} 
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-300 py-6 border-2 border-dashed border-slate-100 rounded-3xl">
                      <FileText className="w-6 h-6 mb-2 opacity-20" />
                      <span className="text-[10px] font-bold uppercase tracking-widest italic">Tài liệu không yêu cầu nhập chỉ số</span>
                    </div>
                  )}
                </div>

                {/* Upload Action Column */}
                <div className="lg:col-span-3 flex flex-col gap-3">
                   <label className={`w-full aspect-video rounded-[24px] border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer group shadow-sm bg-white hover:bg-blue-50 ${doc.isRequired ? 'border-rose-200' : 'border-slate-200'}`}>
                      <div className={`p-3 rounded-full mb-2 transition-transform group-hover:scale-110 ${doc.isRequired ? 'bg-rose-50 text-rose-500' : 'bg-slate-50 text-slate-400'}`}>
                        <Upload className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-tighter">Tải lên bản scan</span>
                      <input type="file" className="hidden" />
                   </label>
                   <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                     <span className="text-[9px] font-black text-slate-400 uppercase">Định dạng:</span>
                     <span className="text-[9px] font-black text-slate-600 uppercase">PDF, JPG, PNG</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5: THÔNG TIN KHÁC */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-8 py-5 bg-amber-50/50 border-b border-amber-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-100 text-amber-600 rounded-xl"><StickyNote className="w-5 h-5" /></div>
              <span className="font-black text-slate-800 uppercase text-xs tracking-wide">5. Ghi chú nghiệp vụ & Đính kèm bổ sung</span>
            </div>
            <button onClick={() => setFormData(p => ({...p, other: {...p.other, notes: [...p.other.notes, {content: '', time: new Date().toLocaleString('vi-VN'), author: 'Cán bộ hiện tại'}]}}))} className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest flex items-center gap-1">
              <Plus className="w-3 h-3" /> Thêm dòng ghi chú
            </button>
          </div>
          
          <div className="p-8 space-y-10">
            <div className="space-y-4">
              {formData.other.notes.map((note: any, idx: number) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="shrink-0 w-10 h-10 rounded-2xl bg-slate-100 flex flex-col items-center justify-center text-slate-400">
                    <Hash className="w-4 h-4" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
                        <span className="text-slate-800">{note.author}</span>
                        <span className="text-slate-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {note.time}</span>
                      </div>
                      {idx > 0 && (
                        <button onClick={() => setFormData(p => ({...p, other: {...p.other, notes: p.other.notes.filter((_:any, i:number) => i !== idx)}}))} className="text-rose-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-all">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <textarea 
                      value={note.content} 
                      onChange={e => {
                        const newNotes = [...formData.other.notes];
                        newNotes[idx].content = e.target.value;
                        setFormData({...formData, other: {...formData.other, notes: newNotes}});
                      }}
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[28px] text-sm font-medium focus:ring-2 focus:ring-amber-500 outline-none transition-all shadow-inner" 
                      placeholder="Nhập ghi chú tâm lý, hành vi, tóm tắt hiện trường..."
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-10 border-t border-slate-100">
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Paperclip className="w-4 h-4" /> Tài liệu đính kèm bổ sung (Video/Ảnh hiện trường/Hồ sơ cũ)
               </h4>
               <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-5">
                  <label className="aspect-square bg-slate-50 border-2 border-dashed border-slate-200 rounded-[32px] flex flex-col items-center justify-center text-slate-400 hover:bg-blue-50 hover:border-blue-300 transition-all cursor-pointer group">
                    <Plus className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[9px] font-black uppercase">Tải tệp</span>
                    <input type="file" multiple className="hidden" />
                  </label>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Padding for Layout */}
      <div className="h-10"></div>
    </div>
  );
};

export default ProfileForm;
