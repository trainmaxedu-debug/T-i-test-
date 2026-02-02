
import React, { useState, useMemo } from 'react';
import { 
  AlertTriangle, 
  Users, 
  TrendingUp, 
  ArrowRight, 
  Clock, 
  Search, 
  Filter, 
  Calendar,
  ChevronRight,
  ShieldAlert,
  GraduationCap,
  Briefcase,
  AlertCircle,
  FileText
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  Cell
} from 'recharts';
import { Profile, ViolationRecord, ViolationType, Status } from '../types';
import { VIOLATION_TYPE_LABELS, STATUS_COLORS } from '../constants';

interface AlertModuleProps {
  profiles: Profile[];
  violations: ViolationRecord[];
}

const AlertModule: React.FC<AlertModuleProps> = ({ profiles, violations }) => {
  const [activeTab, setActiveTab] = useState<'reintegration' | 'violations'>('reintegration');
  const [daysThreshold, setDaysThreshold] = useState<number>(30);
  const [minViolationCount, setMinViolationCount] = useState<number>(3);

  // Data for Reintegration Alert
  const reintegrationAlerts = useMemo(() => {
    return profiles
      .filter(p => p.reintegrationDate)
      .map(p => {
        const today = new Date();
        const reintegration = new Date(p.reintegrationDate!);
        const diffTime = reintegration.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return { ...p, remainingDays: diffDays };
      })
      .filter(p => p.remainingDays >= 0 && p.remainingDays <= daysThreshold)
      .sort((a, b) => a.remainingDays - b.remainingDays);
  }, [profiles, daysThreshold]);

  // Chart Data for Reintegration (Month-wise count)
  const reintegrationChartData = useMemo(() => {
    const data: Record<string, number> = {};
    profiles.filter(p => p.reintegrationDate).forEach(p => {
      const month = new Date(p.reintegrationDate!).toLocaleString('vi-VN', { month: 'short' });
      data[month] = (data[month] || 0) + 1;
    });
    return Object.entries(data).map(([thang, so_nguoi]) => ({ thang, so_nguoi }));
  }, [profiles]);

  // Data for Violation Alert
  const frequentViolators = useMemo(() => {
    return profiles.filter(p => p.violationCount >= minViolationCount);
  }, [profiles, minViolationCount]);

  // Chart Data for Violation Types
  const violationTypeChartData = useMemo(() => {
    const data: Record<string, number> = {};
    violations.forEach(v => {
      data[v.type] = (data[v.type] || 0) + 1;
    });
    return Object.entries(data).map(([type, so_lan]) => ({ 
      type: (VIOLATION_TYPE_LABELS as any)[type], 
      so_lan 
    }));
  }, [violations]);

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-rose-600" /> Hệ thống Cảnh báo rủi ro
          </h1>
          <p className="text-slate-500 text-sm mt-1">Phát hiện và cảnh báo sớm các trường hợp cần can thiệp nghiệp vụ đặc biệt</p>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex gap-2 p-1.5 bg-white rounded-2xl w-fit border border-slate-200 shadow-sm">
        <button 
          onClick={() => setActiveTab('reintegration')}
          className={`px-6 py-3 rounded-xl text-sm font-black flex items-center gap-2 transition-all ${activeTab === 'reintegration' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Clock className="w-4 h-4" /> Sắp tái hòa nhập ({reintegrationAlerts.length})
        </button>
        <button 
          onClick={() => setActiveTab('violations')}
          className={`px-6 py-3 rounded-xl text-sm font-black flex items-center gap-2 transition-all ${activeTab === 'violations' ? 'bg-rose-600 text-white shadow-lg shadow-rose-100' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <AlertTriangle className="w-4 h-4" /> Vi phạm thường xuyên ({frequentViolators.length})
        </button>
      </div>

      {activeTab === 'reintegration' ? (
        <div className="space-y-8">
          {/* Controls & Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Ngưỡng thời gian cảnh báo</label>
              <div className="flex items-center gap-3">
                <input 
                  type="number" 
                  value={daysThreshold} 
                  onChange={(e) => setDaysThreshold(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-black text-blue-600" 
                />
                <span className="text-xs font-bold text-slate-500">ngày</span>
              </div>
              <p className="text-[10px] text-slate-400 italic">Hệ thống sẽ lọc ra các hồ sơ ở GĐ 5 có thời gian còn lại ít hơn {daysThreshold} ngày.</p>
            </div>

            {[
              { label: 'Tổng số sắp ra trại', value: reintegrationAlerts.length, icon: Users, color: 'blue' },
              { label: 'Hoàn thành hỗ trợ nghề', value: reintegrationAlerts.filter(p => p.violationCount === 0).length, icon: GraduationCap, color: 'emerald' },
              { label: 'Chưa có nơi tiếp nhận', value: reintegrationAlerts.filter(p => p.violationCount > 0).length, icon: Briefcase, color: 'amber' },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className={`p-4 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-2xl font-black text-slate-800">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Table */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Danh sách theo dõi tái hòa nhập</h3>
                <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Xuất file báo cáo</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/30">
                    <tr>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Đối tượng</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Ngày ra dự kiến</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Còn lại</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {reintegrationAlerts.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50/50 group transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-black text-slate-800">{p.fullName}</span>
                            <span className="text-[10px] font-mono text-slate-400">{p.profileCode}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-slate-600">{p.reintegrationDate}</td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-black px-2 py-1 rounded-lg border ${p.remainingDays <= 7 ? 'bg-rose-50 text-rose-700 border-rose-100 animate-pulse' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>
                            {p.remainingDays} NGÀY
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 hover:bg-white rounded-xl text-slate-400 hover:text-blue-600 transition-all border border-transparent hover:border-slate-200">
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><TrendingUp className="w-5 h-5" /></div>
                <h3 className="text-lg font-black text-slate-800">Lộ trình ra cơ sở</h3>
              </div>
              <div className="flex-1 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={reintegrationChartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="thang" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                    <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                    <Line type="monotone" dataKey="so_nguoi" stroke="#3b82f6" strokeWidth={4} dot={{r: 6, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-6 text-[10px] text-slate-400 leading-relaxed font-medium italic">Biểu đồ dự báo số lượng học viên sẽ hoàn thành chương trình cai nghiện trong các tháng tới.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Controls & Metrics for Violations */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Ngưỡng số lần vi phạm</label>
              <div className="flex items-center gap-3">
                <input 
                  type="number" 
                  value={minViolationCount} 
                  onChange={(e) => setMinViolationCount(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm font-black text-rose-600" 
                />
                <span className="text-xs font-bold text-slate-500">lần</span>
              </div>
              <p className="text-[10px] text-slate-400 italic">Cảnh báo những đối tượng có từ {minViolationCount} lần vi phạm/kỷ luật trở lên.</p>
            </div>

            {[
              { label: 'Tổng hồ sơ rủi ro cao', value: frequentViolators.length, icon: AlertTriangle, color: 'rose' },
              { label: 'Tổng lỗi vi phạm GĐ 3, 4', value: violations.length, icon: FileText, color: 'purple' },
              { label: 'Mức kỷ luật nặng', value: violations.filter(v => v.disciplineLevel.includes('Cảnh cáo')).length, icon: ShieldAlert, color: 'amber' },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className={`p-4 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-2xl font-black text-slate-800">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Violation List */}
             <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Danh sách vi phạm thường xuyên</h3>
                <div className="flex items-center gap-2 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                  <AlertCircle className="w-3 h-3 text-rose-600" />
                  <span className="text-[10px] font-black text-rose-600 uppercase">Cần can thiệp tâm lý</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/30">
                    <tr>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Đối tượng</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase text-center">Số lần vi phạm</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Trạng thái hồ sơ</th>
                      <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase text-right">Chi tiết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {frequentViolators.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50/50 group transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-black text-slate-800">{p.fullName}</span>
                            <span className="text-[10px] font-mono text-slate-400">{p.profileCode}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-rose-600 text-white text-xs font-black shadow-lg shadow-rose-100">
                            {p.violationCount}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                           <span className={`text-[10px] font-black px-3 py-1 rounded-full border uppercase ${STATUS_COLORS[p.status]}`}>
                             {p.status}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 hover:bg-white rounded-xl text-slate-400 hover:text-rose-600 transition-all border border-transparent hover:border-slate-200">
                            <Search className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chart Violation Distribution */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-rose-100 text-rose-600 rounded-lg"><TrendingUp className="w-5 h-5" /></div>
                <h3 className="text-lg font-black text-slate-800">Cơ cấu loại vi phạm</h3>
              </div>
              <div className="flex-1 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={violationTypeChartData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="type" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10, fontWeight: 700}} width={120} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                    <Bar dataKey="so_lan" radius={[0, 4, 4, 0]} barSize={20}>
                      {violationTypeChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#f43f5e' : '#f59e0b'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <p className="text-[10px] text-rose-800 font-medium leading-relaxed">
                  Lưu ý: "Sử dụng trái phép" là vi phạm nghiêm trọng nhất. Cần lập tức phối hợp bộ phận y tế và an ninh để xử lý theo QĐ 1567/QĐ-BCA.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertModule;
