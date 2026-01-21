
import React from 'react';
import { 
  Users, 
  FileText, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  BarChart3,
  Calendar,
  Activity,
  GraduationCap,
  PieChart as PieChartIcon,
  ArrowUpRight,
  ArrowDownRight,
  Target
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { STAGE_LABELS, STAGE_COLORS } from '../constants';

const monthlyAdmissions = [
  { month: 'T1', batBuoc: 45, tuNguyen: 12 },
  { month: 'T2', batBuoc: 52, tuNguyen: 18 },
  { month: 'T3', batBuoc: 38, tuNguyen: 25 },
  { month: 'T4', batBuoc: 65, tuNguyen: 22 },
  { month: 'T5', batBuoc: 48, tuNguyen: 30 },
  { month: 'T6', batBuoc: 55, tuNguyen: 28 },
];

const stageDistribution = [
  { stage: 'GĐ 1: Tiếp nhận', value: 124, color: STAGE_COLORS[1] },
  { stage: 'GĐ 2: Đánh giá', value: 86, color: STAGE_COLORS[2] },
  { stage: 'GĐ 3: Lập kế hoạch', value: 52, color: STAGE_COLORS[3] },
  { stage: 'GĐ 4: Điều trị', value: 412, color: STAGE_COLORS[4] },
  { stage: 'GĐ 5: Tái hòa nhập', value: 198, color: STAGE_COLORS[5] },
];

const drugTypeStats = [
  { name: 'Ma túy tổng hợp (Meth)', value: 450, color: '#f43f5e' },
  { name: 'Heroin', value: 300, color: '#3b82f6' },
  { name: 'Cần sa', value: 100, color: '#10b981' },
  { name: 'Khác', value: 50, color: '#f59e0b' },
];

const healthTrend = [
  { day: 'Th 2', score: 65 },
  { day: 'Th 3', score: 68 },
  { day: 'Th 4', score: 72 },
  { day: 'Th 5', score: 70 },
  { day: 'Th 6', score: 75 },
  { day: 'Th 7', score: 78 },
  { day: 'CN', score: 82 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Báo cáo tổng quan</h1>
          <p className="text-slate-500 text-sm mt-1">Hệ thống quản lý cai nghiện - Số liệu cập nhật ngày {new Date().toLocaleDateString('vi-VN')}</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white border border-slate-200 p-1.5 rounded-xl shadow-sm flex">
            <button className="px-4 py-1.5 text-xs font-bold text-blue-600 bg-blue-50 rounded-lg">Tháng</button>
            <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700">Quý</button>
            <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700">Năm</button>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
            <Target className="w-4 h-4" /> Xuất báo cáo BCA
          </button>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Tổng số người đang cai', value: '1,248', icon: Users, color: 'blue', trend: '+5.2%', trendUp: true },
          { label: 'Tiếp nhận mới (Tháng)', value: '86', icon: FileText, color: 'purple', trend: '+12.5%', trendUp: true },
          { label: 'Hoàn thành giai đoạn 5', value: '312', icon: CheckCircle2, color: 'emerald', trend: '+8.1%', trendUp: true },
          { label: 'Cảnh báo rủi ro', value: '14', icon: AlertCircle, color: 'rose', trend: '-2.4%', trendUp: false },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-${stat.color}-500 opacity-[0.03] rounded-full group-hover:scale-110 transition-transform`}></div>
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-black ${stat.trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stat.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
            <p className="text-3xl font-black text-slate-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Admission Trends */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><TrendingUp className="w-5 h-5" /></div>
              <h3 className="text-lg font-black text-slate-800">Biến động tiếp nhận</h3>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                <span className="w-2.5 h-2.5 bg-blue-500 rounded-full mr-1.5"></span> Bắt buộc
              </div>
              <div className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full mr-1.5"></span> Tự nguyện
              </div>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyAdmissions} margin={{top: 0, right: 0, left: -20, bottom: 0}}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px'}}
                />
                <Bar dataKey="batBuoc" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={24} />
                <Bar dataKey="tuNguyen" fill="#10b981" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stage Progress (Vertical Stacked Bar / Distribution) */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-violet-100 text-violet-600 rounded-lg"><Activity className="w-5 h-5" /></div>
            <h3 className="text-lg font-black text-slate-800">Phân bổ 5 giai đoạn</h3>
          </div>
          <div className="flex-1 flex flex-col justify-center space-y-6">
            {stageDistribution.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-tight">
                  <span className="text-slate-500">{item.stage}</span>
                  <span className="text-slate-800">{item.value} người</span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${(item.value / 412) * 100}%`, backgroundColor: item.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-slate-50 rounded-2xl">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Giai đoạn trọng điểm</p>
            <p className="text-sm font-black text-slate-800">Giai đoạn 4: Điều trị cai nghiện</p>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Chiếm 47% tổng số học viên hiện tại tại cơ sở.</p>
          </div>
        </div>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Drug Type Composition */}
        <div className="lg:col-span-1 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-rose-100 text-rose-600 rounded-lg"><PieChartIcon className="w-5 h-5" /></div>
            <h3 className="text-lg font-black text-slate-800">Loại ma túy</h3>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={drugTypeStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {drugTypeStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-6">
            {drugTypeStats.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-[11px] font-bold text-slate-600">{item.name}</span>
                </div>
                <span className="text-xs font-black text-slate-800">{Math.round((item.value/900)*100)}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Health/Efficiency Trend */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><Activity className="w-5 h-5" /></div>
              <h3 className="text-lg font-black text-slate-800">Chỉ số sức khỏe trung bình</h3>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-full uppercase tracking-widest">Hiệu quả cao</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthTrend} margin={{top: 10, right: 10, left: -20, bottom: 0}}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Tăng trưởng 15% so với tuần trước nhờ áp dụng liệu trình cắt cơn mới (GĐ 4).
          </div>
        </div>

        {/* Vocational Stats */}
        <div className="lg:col-span-1 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 text-amber-600 rounded-lg"><GraduationCap className="w-5 h-5" /></div>
            <h3 className="text-lg font-black text-slate-800">Đào tạo nghề</h3>
          </div>
          <div className="flex-1 space-y-6">
            <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100">
              <p className="text-[10px] font-bold text-amber-600 uppercase mb-1">Học viên đang đào tạo</p>
              <p className="text-3xl font-black text-slate-800">156</p>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Cơ khí / Sửa chữa', value: 45 },
                { label: 'Nấu ăn / Khách sạn', value: 38 },
                { label: 'Nông nghiệp CNC', value: 52 },
                { label: 'Nghề mộc / Gốm', value: 21 },
              ].map((job, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">{job.label}</span>
                  <span className="text-xs font-black text-slate-800">{job.value}</span>
                </div>
              ))}
            </div>
          </div>
          <button className="mt-8 w-full py-3 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
            Xem báo cáo học tập <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
