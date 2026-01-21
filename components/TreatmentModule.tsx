
import React, { useState } from 'react';
import { 
  Activity, 
  Stethoscope, 
  Pill, 
  History, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  FileText,
  User,
  HeartPulse,
  Thermometer,
  Calendar,
  MoreVertical,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { 
  MedicalRecord, 
  TreatmentProcess, 
  Medication, 
  Profile, 
  TreatmentType, 
  TreatmentStatus 
} from '../types';
import { 
  TREATMENT_TYPE_LABELS, 
  TREATMENT_STATUS_LABELS, 
  TREATMENT_STATUS_COLORS 
} from '../constants';

interface TreatmentModuleProps {
  medicalRecords: MedicalRecord[];
  processes: TreatmentProcess[];
  medications: Medication[];
  profiles: Profile[];
  onAddMedicalRecord: (data: any) => void;
  onAddProcess: (data: any) => void;
  onAddMedication: (data: any) => void;
  onDelete: (id: string, type: 'record' | 'process' | 'medication') => void;
}

const TreatmentModule: React.FC<TreatmentModuleProps> = ({ 
  medicalRecords, 
  processes, 
  medications, 
  profiles,
  onAddMedicalRecord,
  onAddProcess,
  onAddMedication,
  onDelete
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'records' | 'process' | 'meds'>('records');
  const [view, setView] = useState<'list' | 'form'>('list');

  // Form states
  const [recordForm, setRecordForm] = useState({
    profileId: '',
    diagnosis: '',
    history: '',
    bp: '120/80',
    temp: 37,
    hiv: 'Âm tính',
    doctor: 'Bs. Nguyễn Văn A'
  });

  const [processForm, setProcessForm] = useState({
    recordId: '',
    type: TreatmentType.CAT_CON,
    startDate: new Date().toISOString().split('T')[0],
    progress: '',
    status: TreatmentStatus.DANG_DIEU_TRI
  });

  const [medsForm, setMedsForm] = useState({
    processId: '',
    drugName: 'Methadone',
    dosage: '20mg/ngày',
    sideEffects: 'Không',
    provider: 'Ds. Lê Quang Đức'
  });

  const renderRecords = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Hồ sơ / Đối tượng</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Chẩn đoán bệnh lý</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Chỉ số sinh tồn</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Ngày khám</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {medicalRecords.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50/50 group transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800">{r.addictName}</span>
                    <span className="text-[10px] font-mono text-slate-400">{r.profileCode}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-xs text-slate-600 line-clamp-1">{r.initialDiagnosis}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                      <HeartPulse className="w-3 h-3" /> {r.vitalSigns.bloodPressure}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">
                      <Thermometer className="w-3 h-3" /> {r.vitalSigns.temperature}°C
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-slate-500">{r.checkupDate}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                    <button className="p-1.5 hover:bg-slate-100 text-slate-500 rounded"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => onDelete(r.id, 'record')} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {medicalRecords.length === 0 && (
              <tr>
                <td colSpan={5} className="py-20 text-center text-slate-400 text-sm italic">Chưa có bệnh án nào</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderProcess = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {processes.map((p) => (
          <div key={p.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative">
            <div className={`absolute top-0 right-0 h-1 w-20 rounded-bl-lg ${TREATMENT_STATUS_COLORS[p.status].split(' ')[0]}`}></div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${TREATMENT_STATUS_COLORS[p.status]}`}>
                  {TREATMENT_STATUS_LABELS[p.status].toUpperCase()}
                </span>
                <h4 className="text-sm font-bold text-slate-800 mt-2">{TREATMENT_TYPE_LABELS[p.type]}</h4>
              </div>
              <button className="p-1 text-slate-400 hover:text-slate-600"><MoreVertical className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                  <User className="w-3 h-3" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{p.addictName}</span>
                  <span className="text-[10px] text-slate-400">{p.profileCode}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-slate-500 font-medium">
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {p.startDate}</div>
                <div className="flex items-center gap-1"><ArrowRight className="w-3 h-3" /> {p.endDate || 'Hiện tại'}</div>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg text-[11px] text-slate-600 italic">
                {p.progress}
              </div>
            </div>
          </div>
        ))}
        <button 
          onClick={() => { setView('form'); setActiveSubTab('process'); }}
          className="bg-white p-5 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50 transition-all gap-2"
        >
          <Plus className="w-6 h-6" />
          <span className="text-xs font-bold uppercase">Thêm đợt điều trị</span>
        </button>
      </div>
    </div>
  );

  const renderMeds = () => (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Ngày cấp</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Đối tượng</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Loại thuốc / Liều lượng</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">Tác dụng phụ</th>
            <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase text-right">Cán bộ cấp</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {medications.map((m) => (
            <tr key={m.id} className="hover:bg-slate-50/50 group transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-600">
                  <Clock className="w-3 h-3" /> {m.providedDate}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm font-semibold text-slate-800">{m.addictName}</span>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-700">{m.drugName}</span>
                  <span className="text-[10px] text-emerald-600 font-bold">{m.dosage}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${m.sideEffects === 'Không' ? 'bg-slate-100 text-slate-500' : 'bg-orange-100 text-orange-700'}`}>
                  {m.sideEffects}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <span className="text-xs font-medium text-slate-500">{m.provider}</span>
              </td>
            </tr>
          ))}
          {medications.length === 0 && (
            <tr>
              <td colSpan={5} className="py-20 text-center text-slate-400 text-sm italic">Chưa có lịch sử cấp thuốc</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeSubTab === 'records') {
      const profile = profiles.find(p => p.id === recordForm.profileId);
      onAddMedicalRecord({
        ...recordForm,
        profileCode: profile?.profileCode,
        addictName: profile?.fullName || 'Chưa xác định',
        vitalSigns: { bloodPressure: recordForm.bp, temperature: recordForm.temp, hivStatus: recordForm.hiv },
        checkupDate: new Date().toISOString().split('T')[0]
      });
    } else if (activeSubTab === 'process') {
      const record = medicalRecords.find(r => r.id === processForm.recordId);
      onAddProcess({
        ...processForm,
        profileCode: record?.profileCode,
        addictName: record?.addictName
      });
    } else {
      const process = processes.find(p => p.id === medsForm.processId);
      onAddMedication({
        ...medsForm,
        addictName: process?.addictName,
        providedDate: new Date().toISOString().split('T')[0]
      });
    }
    setView('list');
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Điều trị cai nghiện</h1>
          <p className="text-slate-500 text-sm mt-1">Giai đoạn 4: Quản lý bệnh án, quá trình điều trị và thuốc thay thế</p>
        </div>
        {view === 'list' && (
          <button 
            onClick={() => setView('form')}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> 
            {activeSubTab === 'records' ? 'Tạo bệnh án mới' : activeSubTab === 'process' ? 'Lập quá trình mới' : 'Cấp thuốc mới'}
          </button>
        )}
      </div>

      {/* Internal Sub-Tabs */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit border border-slate-200">
        <button 
          onClick={() => { setActiveSubTab('records'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeSubTab === 'records' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Stethoscope className="w-4 h-4" /> Bệnh án
        </button>
        <button 
          onClick={() => { setActiveSubTab('process'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeSubTab === 'process' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <History className="w-4 h-4" /> Quá trình điều trị
        </button>
        <button 
          onClick={() => { setActiveSubTab('meds'); setView('list'); }}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeSubTab === 'meds' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Pill className="w-4 h-4" /> Thuốc cung cấp
        </button>
      </div>

      {view === 'list' ? (
        activeSubTab === 'records' ? renderRecords() : activeSubTab === 'process' ? renderProcess() : renderMeds()
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800 uppercase text-xs">
              {activeSubTab === 'records' ? 'Thông tin bệnh án (Circular 18/2021)' : 
               activeSubTab === 'process' ? 'Thông tin đợt điều trị (Decree 116/2021)' : 
               'Thông tin cấp phát thuốc'}
            </h3>
          </div>
          
          <div className="p-6 space-y-6">
            {activeSubTab === 'records' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Chọn hồ sơ liên kết</label>
                  <select 
                    required value={recordForm.profileId} onChange={(e) => setRecordForm({...recordForm, profileId: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Chọn --</option>
                    {profiles.map(p => <option key={p.id} value={p.id}>{p.profileCode} - {p.fullName}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bác sĩ thực hiện</label>
                  <input type="text" value={recordForm.doctor} onChange={(e) => setRecordForm({...recordForm, doctor: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Chẩn đoán ban đầu / Tình trạng nghiện</label>
                  <textarea rows={2} required value={recordForm.diagnosis} onChange={(e) => setRecordForm({...recordForm, diagnosis: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Huyết áp (mmHg)</label>
                  <input type="text" value={recordForm.bp} onChange={(e) => setRecordForm({...recordForm, bp: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nhiệt độ (°C)</label>
                  <input type="number" step="0.1" value={recordForm.temp} onChange={(e) => setRecordForm({...recordForm, temp: parseFloat(e.target.value)})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
              </div>
            )}

            {activeSubTab === 'process' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bệnh án liên kết</label>
                  <select 
                    required value={processForm.recordId} onChange={(e) => setProcessForm({...processForm, recordId: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Chọn --</option>
                    {medicalRecords.map(r => <option key={r.id} value={r.id}>{r.profileCode} - {r.addictName}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Loại hình điều trị</label>
                  <select 
                    value={processForm.type} onChange={(e) => setProcessForm({...processForm, type: e.target.value as TreatmentType})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  >
                    {Object.entries(TREATMENT_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày bắt đầu</label>
                  <input type="date" value={processForm.startDate} onChange={(e) => setProcessForm({...processForm, startDate: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trạng thái</label>
                  <select 
                    value={processForm.status} onChange={(e) => setProcessForm({...processForm, status: e.target.value as TreatmentStatus})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  >
                    {Object.entries(TREATMENT_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tiến độ / Ghi chú điều trị</label>
                  <textarea rows={3} value={processForm.progress} onChange={(e) => setProcessForm({...processForm, progress: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
              </div>
            )}

            {activeSubTab === 'meds' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Đợt điều trị liên kết</label>
                  <select 
                    required value={medsForm.processId} onChange={(e) => setMedsForm({...medsForm, processId: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Chọn --</option>
                    {processes.map(p => <option key={p.id} value={p.id}>{p.addictName} ({TREATMENT_TYPE_LABELS[p.type]})</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cán bộ cấp thuốc</label>
                  <input type="text" value={medsForm.provider} onChange={(e) => setMedsForm({...medsForm, provider: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tên thuốc</label>
                  <select value={medsForm.drugName} onChange={(e) => setMedsForm({...medsForm, drugName: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option>Methadone</option>
                    <option>Buprenorphine</option>
                    <option>Thuốc cắt cơn thảo dược</option>
                    <option>Khác</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Liều lượng (mg/ml)</label>
                  <input type="text" value={medsForm.dosage} onChange={(e) => setMedsForm({...medsForm, dosage: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Theo dõi tác dụng phụ</label>
                  <textarea rows={2} value={medsForm.sideEffects} onChange={(e) => setMedsForm({...medsForm, sideEffects: e.target.value})} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm" />
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <button type="button" onClick={() => setView('list')} className="px-6 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">Hủy bỏ</button>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">Lưu thông tin</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TreatmentModule;
