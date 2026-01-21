
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Search, 
  User, 
  Users, 
  FileBox, 
  Upload, 
  Plus, 
  X, 
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  FileCheck
} from 'lucide-react';
import { Addict, ProfileType, Gender, Status } from '../types';
import { 
  ETHNIC_GROUPS, 
  PROFILE_TYPE_LABELS, 
  BLOOD_TYPES, 
  MARITAL_STATUSES, 
  EDUCATION_LEVELS, 
  RELIGIONS, 
  NATIONALITIES 
} from '../constants';

interface ProfileFormProps {
  onCancel: () => void;
  onSubmit: (data: any) => void;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ onCancel, onSubmit }) => {
  const [isSearching, setIsSearching] = useState(false);
  const [formData, setFormData] = useState<any>({
    personal: {
      cccd: '',
      fullName: '',
      dob: '',
      gender: Gender.MALE,
      birthPlace: '',
      nativePlace: '',
      birthRegistrationPlace: '',
      permanentAddress: '',
      temporaryAddress: '',
      nationality: 'Việt Nam',
      ethnic: 'Kinh',
      religion: 'Không',
      bloodType: 'Chưa xác định',
      maritalStatus: 'Độc thân',
      education: 'THCS (Cấp 2)',
      job: 'Tự do',
      cccdIssuePlace: '',
      cccdIssueDate: '',
    },
    family: [],
    profile: {
      type: ProfileType.BAT_BUOC,
      date: new Date().toISOString().split('T')[0],
      duration: 12,
      status: Status.CHO_DUYET
    },
    documents: {} 
  });

  const [expandedSections, setExpandedSections] = useState({
    personal: true,
    family: true,
    profile: true,
    docs: true
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handlePersonalChange = (field: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  const handleDocFieldChange = (docKey: string, fieldKey: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docKey]: {
          ...prev.documents[docKey],
          fields: {
            ...(prev.documents[docKey]?.fields || {}),
            [fieldKey]: value
          }
        }
      }
    }));
  };

  const handleLookup = () => {
    const cccd = formData.personal.cccd;
    if (!cccd || cccd.length < 9) {
      alert('Vui lòng nhập số CCCD để tra cứu');
      return;
    }
    
    setIsSearching(true);
    // Simulate API lookup with a delay
    setTimeout(() => {
      if (cccd === '02411892345') {
        setFormData((prev: any) => ({
          ...prev,
          personal: {
            ...prev.personal,
            fullName: 'Trần Xuất Nhập',
            dob: '1992-04-12',
            gender: Gender.MALE,
            birthPlace: 'Bắc Giang',
            nativePlace: 'Hiệp Hòa, Bắc Giang',
            birthRegistrationPlace: 'UBND Xã Xuân Cẩm',
            permanentAddress: 'Xuân Cẩm, Hiệp Hòa, Bắc Giang',
            temporaryAddress: '123 Cầu Giấy, Hà Nội',
            job: 'Kinh doanh tự do',
            cccdIssuePlace: 'Cục Cảnh sát QLHC về TTXH',
            cccdIssueDate: '2021-05-15',
            ethnic: 'Kinh',
            religion: 'Không',
            nationality: 'Việt Nam',
            bloodType: 'A',
            maritalStatus: 'Đã kết hôn',
            education: 'Đại học'
          }
        }));
      } else {
        alert('Không tìm thấy thông tin cho số CCCD này. Bạn có thể nhập thủ công.');
      }
      setIsSearching(false);
    }, 800);
  };

  const addFamilyMember = () => {
    setFormData((prev: any) => ({
      ...prev,
      family: [...prev.family, { relation: 'Bố', fullName: '', gender: Gender.MALE, cccd: '' }]
    }));
  };

  const removeFamilyMember = (index: number) => {
    setFormData((prev: any) => ({
      ...prev,
      family: prev.family.filter((_: any, i: number) => i !== index)
    }));
  };

  const getDocConfig = (type: ProfileType) => {
    const commonIDDoc = {
      key: 'id_photo',
      name: 'Bản photo giấy tờ tùy thân',
      desc: 'Bắt buộc: CCCD/CMND/hộ chiếu (Nghị định 116/2021)',
      required: true,
      fields: [
        { key: 'type', label: 'Loại GTTT', type: 'select', options: ['CCCD', 'CMND', 'Hộ chiếu'] },
        { key: 'number', label: 'Số GTTT', type: 'text' },
        { key: 'issueDate', label: 'Ngày cấp', type: 'date' },
        { key: 'issuePlace', label: 'Nơi cấp', type: 'text' }
      ]
    };

    const commonTestDoc = {
      key: 'test_result',
      name: 'Kết quả xét nghiệm ma túy',
      desc: 'Bắt buộc: Xác nhận tình trạng nghiện (Nghị định 109/2021)',
      required: true,
      fields: [
        { key: 'drugType', label: 'Loại chất', type: 'select', options: ['Heroin', 'Methamphetamine', 'Cần sa', 'Khác'] },
        { key: 'result', label: 'Kết quả', type: 'select', options: ['Dương tính', 'Âm tính'] },
        { key: 'concentration', label: 'Nồng độ (ng/ml)', type: 'number' },
        { key: 'date', label: 'Ngày xét nghiệm', type: 'date' },
        { key: 'facility', label: 'Cơ sở xét nghiệm', type: 'text' }
      ]
    };

    switch (type) {
      case ProfileType.BAT_BUOC:
        return [
          {
            key: 'qd_tand',
            name: 'Quyết định của Tòa án nhân dân',
            desc: 'Bắt buộc: QĐ áp dụng biện pháp (Luật PCMT 2021 & NĐ 116/2021)',
            required: true,
            fields: [
              { key: 'number', label: 'Số quyết định', type: 'text' },
              { key: 'date', label: 'Ngày ban hành', type: 'date' },
              { key: 'court', label: 'Tòa án ban hành', type: 'select', options: ['TAND Cấp huyện', 'TAND Cấp tỉnh'] },
              { key: 'duration', label: 'Thời gian áp dụng (tháng)', type: 'number' }
            ]
          },
          {
            key: 'bb_bg',
            name: 'Biên bản bàn giao',
            desc: 'Bắt buộc: Biên bản bàn giao từ CA/UBND (NĐ 116/2021)',
            required: true,
            fields: [
              { key: 'number', label: 'Số biên bản', type: 'text' },
              { key: 'date', label: 'Ngày bàn giao', type: 'date' },
              { key: 'unit', label: 'Đơn vị bàn giao', type: 'text' },
              { key: 'reason', label: 'Lý do bàn giao', type: 'textarea' }
            ]
          },
          commonTestDoc,
          {
            key: 'health_check',
            name: 'Giấy khám sức khỏe ban đầu',
            desc: 'Bắt buộc: Khám tổng quát khi tiếp nhận (TT 29/2022)',
            required: true,
            fields: [
              { key: 'weight', label: 'Cân nặng (kg)', type: 'number' },
              { key: 'bloodPressure', label: 'Huyết áp', type: 'text' },
              { key: 'hiv', label: 'HIV', type: 'select', options: ['Âm tính', 'Dương tính'] },
              { key: 'date', label: 'Ngày khám', type: 'date' },
              { key: 'doctor', label: 'Bác sĩ ký', type: 'text' }
            ]
          },
          commonIDDoc,
          {
            key: 'prev_cert',
            name: 'Giấy chứng nhận hoàn thành cai nghiện trước',
            desc: 'Tùy chọn: Nếu có lịch sử tái nghiện (NĐ 116/2021)',
            required: false,
            fields: [
              { key: 'number', label: 'Số chứng nhận', type: 'text' },
              { key: 'date', label: 'Ngày hoàn thành', type: 'date' },
              { key: 'facility', label: 'Cơ sở trước', type: 'text' }
            ]
          }
        ];
      case ProfileType.TU_NGUYEN:
        return [
          {
            key: 'reg_form',
            name: 'Đơn đăng ký cai nghiện tự nguyện',
            desc: 'Bắt buộc: Mẫu số 22 NĐ 116/2021',
            required: true,
            fields: [
              { key: 'number', label: 'Số đơn (auto)', type: 'text' },
              { key: 'date', label: 'Ngày ký', type: 'date' },
              { key: 'signer', label: 'Người ký', type: 'text' },
              { key: 'reason', label: 'Lý do tự nguyện', type: 'textarea' }
            ]
          },
          {
            key: 'family_commit',
            name: 'Giấy cam kết hỗ trợ từ gia đình',
            desc: 'Bắt buộc: Điều 34 NĐ 116/2021',
            required: true,
            fields: [
              { key: 'supporterCount', label: 'Số người hỗ trợ', type: 'number' },
              { key: 'name', label: 'Tên người cam kết', type: 'text' },
              { key: 'relation', label: 'Mối quan hệ', type: 'select', options: ['Bố', 'Mẹ', 'Vợ/Chồng', 'Con', 'Anh/Chị/Em', 'Khác'] },
              { key: 'date', label: 'Ngày cam kết', type: 'date' }
            ]
          },
          commonTestDoc,
          {
            key: 'service_contract',
            name: 'Hợp đồng dịch vụ cai nghiện',
            desc: 'Bắt buộc: Điều 36 NĐ 116/2021',
            required: true,
            fields: [
              { key: 'number', label: 'Số hợp đồng', type: 'text' },
              { key: 'duration', label: 'Thời gian cai (tháng)', type: 'number' },
              { key: 'cost', label: 'Chi phí (VND)', type: 'number' },
              { key: 'date', label: 'Ngày ký', type: 'date' },
              { key: 'provider', label: 'Bên cung cấp (Cơ sở)', type: 'text' }
            ]
          },
          commonIDDoc,
          {
            key: 'prev_cert',
            name: 'Giấy xác nhận hoàn thành cai nghiện trước',
            desc: 'Tùy chọn: Nếu có lịch sử (TT 29/2022)',
            required: false,
            fields: [
              { key: 'number', label: 'Số xác nhận', type: 'text' },
              { key: 'date', label: 'Ngày hoàn thành', type: 'date' },
              { key: 'facility', label: 'Cơ sở trước', type: 'text' }
            ]
          }
        ];
      case ProfileType.TAM_GIU_XET_NGHIEM:
        return [
          {
            key: 'req_form',
            name: 'Giấy đề nghị xác định tình trạng nghiện',
            desc: 'Bắt buộc: Từ CA/UBND (NĐ 109/2021)',
            required: true,
            fields: [
              { key: 'number', label: 'Số giấy đề nghị', type: 'text' },
              { key: 'date', label: 'Ngày đề nghị', type: 'date' },
              { key: 'unit', label: 'Đơn vị đề nghị', type: 'text' },
              { key: 'reason', label: 'Lý do đề nghị', type: 'textarea' }
            ]
          },
          {
            key: 'detention_record',
            name: 'Biên bản tạm giữ',
            desc: 'Bắt buộc: NĐ 116/2021 sửa đổi 2025',
            required: true,
            fields: [
              { key: 'number', label: 'Số biên bản', type: 'text' },
              { key: 'date', label: 'Ngày tạm giữ', type: 'date' },
              { key: 'time', label: 'Thời gian giữ (ngày/giờ)', type: 'number' },
              { key: 'reason', label: 'Lý do tạm giữ', type: 'textarea' }
            ]
          },
          commonTestDoc,
          commonIDDoc
        ];
      case ProfileType.LUU_TRU_TAM_THOI:
        return [
          {
            key: 'intro_letter',
            name: 'Giấy giới thiệu tạm trú',
            desc: 'Bắt buộc: Từ CA/UBND (NĐ 116/2021)',
            required: true,
            fields: [
              { key: 'number', label: 'Số giấy', type: 'text' },
              { key: 'date', label: 'Ngày giới thiệu', type: 'date' },
              { key: 'unit', label: 'Đơn vị giới thiệu', type: 'text' },
              { key: 'reason', label: 'Lý do lưu trú', type: 'textarea' }
            ]
          },
          {
            key: 'accept_record',
            name: 'Biên bản chấp nhận tạm trú',
            desc: 'Bắt buộc: NĐ 116/2021',
            required: true,
            fields: [
              { key: 'number', label: 'Số biên bản', type: 'text' },
              { key: 'date', label: 'Ngày chấp nhận', type: 'date' },
              { key: 'duration', label: 'Thời gian lưu trú (ngày)', type: 'number' },
              { key: 'condition', label: 'Điều kiện lưu trú', type: 'textarea' }
            ]
          },
          {
            key: 'initial_health',
            name: 'Kết quả kiểm tra sức khỏe tạm',
            desc: 'Bắt buộc: Đảm bảo an toàn (TT 29/2022)',
            required: true,
            fields: [
              { key: 'heartRate', label: 'Nhịp tim', type: 'number' },
              { key: 'weight', label: 'Cân nặng', type: 'number' },
              { key: 'date', label: 'Ngày kiểm tra', type: 'date' },
              { key: 'doctor', label: 'Bác sĩ', type: 'text' }
            ]
          },
          commonIDDoc,
          {
            ...commonTestDoc,
            name: 'Kết quả xét nghiệm ma túy (nếu cần)',
            required: false
          }
        ];
      default:
        return [commonIDDoc];
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Tạo mới hồ sơ người nghiện</h1>
            <p className="text-xs text-slate-500">Hồ sơ số hóa theo quy định pháp luật hiện hành</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-6 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Hủy</button>
          <button className="px-6 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-900 shadow-sm">Lưu nháp</button>
          <button onClick={() => onSubmit(formData)} className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm">Tạo hồ sơ</button>
        </div>
      </div>

      <div className="space-y-6 pb-20">
        {/* Section 1: Thông tin cá nhân */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <button onClick={() => toggleSection('personal')} className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-100">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-slate-800 uppercase tracking-wide text-sm">1. Thông tin cá nhân</span>
            </div>
            {expandedSections.personal ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
          </button>
          {expandedSections.personal && (
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Avatar Column */}
                <div className="lg:col-span-3">
                  <div className="aspect-square bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50 cursor-pointer transition-all group overflow-hidden relative">
                    <Upload className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase text-center px-4">Tải ảnh đại diện</span>
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <h5 className="text-[10px] font-bold text-blue-800 uppercase mb-2">Tra cứu nhanh</h5>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={formData.personal.cccd}
                        onChange={(e) => handlePersonalChange('cccd', e.target.value)}
                        placeholder="Số CCCD..." 
                        className="flex-1 px-2 py-1.5 border border-blue-200 rounded text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <button 
                        onClick={handleLookup}
                        disabled={isSearching}
                        className="p-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                      >
                        {isSearching ? <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent animate-spin rounded-full"></div> : <Search className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Fields Column */}
                <div className="lg:col-span-9">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
                    {/* Row 1 */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Số CCCD <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        maxLength={12}
                        value={formData.personal.cccd}
                        onChange={(e) => handlePersonalChange('cccd', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none font-medium" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Họ và tên <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        value={formData.personal.fullName}
                        onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none font-semibold text-slate-800" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày sinh <span className="text-red-500">*</span></label>
                      <input 
                        type="date" 
                        value={formData.personal.dob}
                        onChange={(e) => handlePersonalChange('dob', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>

                    {/* Row 2 */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Giới tính <span className="text-red-500">*</span></label>
                      <select 
                        value={formData.personal.gender}
                        onChange={(e) => handlePersonalChange('gender', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      >
                        {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nơi sinh</label>
                      <input 
                        type="text" 
                        value={formData.personal.birthPlace}
                        onChange={(e) => handlePersonalChange('birthPlace', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quê quán</label>
                      <input 
                        type="text" 
                        value={formData.personal.nativePlace}
                        onChange={(e) => handlePersonalChange('nativePlace', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>

                    {/* Row 3 */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nơi đăng ký khai sinh</label>
                      <input 
                        type="text" 
                        value={formData.personal.birthRegistrationPlace}
                        onChange={(e) => handlePersonalChange('birthRegistrationPlace', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quốc tịch <span className="text-red-500">*</span></label>
                      <select 
                        value={formData.personal.nationality}
                        onChange={(e) => handlePersonalChange('nationality', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      >
                        {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dân tộc</label>
                      <select 
                        value={formData.personal.ethnic}
                        onChange={(e) => handlePersonalChange('ethnic', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      >
                        {ETHNIC_GROUPS.map(e => <option key={e} value={e}>{e}</option>)}
                      </select>
                    </div>

                    {/* Row 4 */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tôn giáo</label>
                      <select 
                        value={formData.personal.religion}
                        onChange={(e) => handlePersonalChange('religion', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      >
                        {RELIGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nhóm máu</label>
                      <select 
                        value={formData.personal.bloodType}
                        onChange={(e) => handlePersonalChange('bloodType', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      >
                        {BLOOD_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tình trạng hôn nhân</label>
                      <select 
                        value={formData.personal.maritalStatus}
                        onChange={(e) => handlePersonalChange('maritalStatus', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      >
                        {MARITAL_STATUSES.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                    </div>

                    {/* Row 5 */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trình độ học vấn</label>
                      <select 
                        value={formData.personal.education}
                        onChange={(e) => handlePersonalChange('education', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      >
                        {EDUCATION_LEVELS.map(ed => <option key={ed} value={ed}>{ed}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nghề nghiệp</label>
                      <input 
                        type="text" 
                        value={formData.personal.job}
                        onChange={(e) => handlePersonalChange('job', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nơi cấp CCCD</label>
                      <input 
                        type="text" 
                        value={formData.personal.cccdIssuePlace}
                        onChange={(e) => handlePersonalChange('cccdIssuePlace', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>

                    {/* Row 6 */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày cấp CCCD</label>
                      <input 
                        type="date" 
                        value={formData.personal.cccdIssueDate}
                        onChange={(e) => handlePersonalChange('cccdIssueDate', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>
                    <div className="md:col-span-2"></div>

                    {/* Addresses */}
                    <div className="md:col-span-3 space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Địa chỉ thường trú <span className="text-red-500">*</span></label>
                      <textarea 
                        rows={2}
                        value={formData.personal.permanentAddress}
                        onChange={(e) => handlePersonalChange('permanentAddress', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>
                    <div className="md:col-span-3 space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Địa chỉ tạm trú</label>
                      <textarea 
                        rows={2}
                        value={formData.personal.temporaryAddress}
                        onChange={(e) => handlePersonalChange('temporaryAddress', e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Thông tin gia đình */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <button onClick={() => toggleSection('family')} className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-100">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-slate-800 uppercase tracking-wide text-sm">2. Thông tin gia đình</span>
            </div>
            {expandedSections.family ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
          </button>
          {expandedSections.family && (
            <div className="p-6">
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase">Mối quan hệ</th>
                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase">Họ và tên</th>
                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase">Giới tính</th>
                        <th className="pb-3 text-[10px] font-bold text-slate-400 uppercase">Số CCCD</th>
                        <th className="pb-3 text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {formData.family.map((member: any, idx: number) => (
                        <tr key={idx}>
                          <td className="py-3 pr-4">
                            <select className="w-full border-slate-200 rounded px-2 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-500">
                              <option>Bố</option>
                              <option>Mẹ</option>
                              <option>Vợ/Chồng</option>
                              <option>Anh/Chị/Em</option>
                              <option>Con</option>
                              <option>Khác</option>
                            </select>
                          </td>
                          <td className="py-3 pr-4">
                            <input type="text" className="w-full border-slate-200 rounded px-2 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-500" />
                          </td>
                          <td className="py-3 pr-4">
                            <select className="w-full border-slate-200 rounded px-2 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-500">
                              <option>Nam</option>
                              <option>Nữ</option>
                            </select>
                          </td>
                          <td className="py-3 pr-4">
                            <input type="text" className="w-full border-slate-200 rounded px-2 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-500" />
                          </td>
                          <td className="py-3 text-right">
                            <button onClick={() => removeFamilyMember(idx)} className="p-1.5 text-red-500 hover:bg-red-50 rounded">
                              <X className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {formData.family.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-slate-400 text-xs italic">Chưa có thông tin gia đình</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <button 
                  onClick={addFamilyMember}
                  className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <Plus className="w-3 h-3" /> Thêm người thân
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Thông tin hồ sơ */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <button onClick={() => toggleSection('profile')} className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors border-b border-slate-100">
            <div className="flex items-center gap-3">
              <FileBox className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-slate-800 uppercase tracking-wide text-sm">2. Thông tin hồ sơ</span>
            </div>
            {expandedSections.profile ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
          </button>
          {expandedSections.profile && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Loại hồ sơ <span className="text-red-500">*</span></label>
                <select 
                  value={formData.profile.type} 
                  onChange={(e) => setFormData((p: any) => ({ ...p, profile: { ...p.profile, type: e.target.value as ProfileType }}))} 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-blue-700 bg-blue-50 outline-none"
                >
                  {Object.entries(PROFILE_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Ngày tiếp nhận</label>
                <input type="date" value={formData.profile.date} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50" readOnly />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Mã hồ sơ tự động</label>
                <input type="text" readOnly value={`HS-${formData.profile.type}-${new Date().getFullYear()}/001`} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-400 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Thời hạn (tháng)</label>
                <input 
                  type="number" 
                  value={formData.profile.duration} 
                  onChange={(e) => setFormData((p: any) => ({ ...p, profile: { ...p.profile, duration: e.target.value }}))} 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500" 
                />
              </div>
            </div>
          )}
        </div>

        {/* Section 4: Giấy tờ số hóa */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-20">
          <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <FileCheck className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-slate-800 uppercase tracking-wide text-sm">3. Giấy tờ số hóa & hồ sơ đi kèm</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-400">
                <div className="w-2 h-2 rounded-full bg-red-500"></div> Bắt buộc
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-400">
                <div className="w-2 h-2 rounded-full bg-slate-300"></div> Tham khảo
              </div>
            </div>
          </div>
          
          <div className="p-0">
            {getDocConfig(formData.profile.type).map((doc) => (
              <div key={doc.key} className="p-6 border-b border-slate-100 last:border-0 hover:bg-slate-50/30 transition-colors">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-3">
                    <div className="flex items-start gap-2">
                      <div className={`mt-1 h-1.5 w-1.5 rounded-full shrink-0 ${doc.required ? 'bg-red-500' : 'bg-slate-300'}`}></div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800 leading-tight">{doc.name}</h4>
                        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{doc.desc}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-6">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                      {doc.fields.map((field) => (
                        <div key={field.key} className={`${field.type === 'textarea' ? 'col-span-2' : ''} space-y-1`}>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{field.label}</label>
                          {field.type === 'select' ? (
                            <select 
                              onChange={(e) => handleDocFieldChange(doc.key, field.key, e.target.value)}
                              className="w-full px-3 py-1.5 border border-slate-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                            >
                              <option value="">Chọn...</option>
                              {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                          ) : field.type === 'textarea' ? (
                            <textarea 
                              rows={2}
                              placeholder={`Nhập ${field.label.toLowerCase()}...`}
                              onChange={(e) => handleDocFieldChange(doc.key, field.key, e.target.value)}
                              className="w-full px-3 py-1.5 border border-slate-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                            />
                          ) : (
                            <input 
                              type={field.type} 
                              placeholder={`Nhập ${field.label.toLowerCase()}...`}
                              onChange={(e) => handleDocFieldChange(doc.key, field.key, e.target.value)}
                              className="w-full px-3 py-1.5 border border-slate-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 outline-none" 
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex flex-col items-end justify-center">
                    <label className="w-full h-14 rounded-lg border-2 border-dashed border-slate-200 flex flex-col items-center justify-center hover:bg-blue-50 hover:border-blue-400 cursor-pointer transition-all group relative">
                      <input type="file" className="hidden" />
                      <div className="flex items-center gap-2 text-slate-400 group-hover:text-blue-600">
                        <Upload className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-tight">Tải file lên (PDF/JPG)</span>
                      </div>
                      <div className="absolute bottom-1 right-2 text-[8px] text-slate-300 font-medium">Max 5MB</div>
                    </label>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 italic">Chưa có tệp scan nào</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileForm;
