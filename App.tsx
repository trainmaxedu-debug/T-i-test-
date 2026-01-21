
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProfileList from './components/ProfileList';
import ProfileForm from './components/ProfileForm';
import TreatmentPlanning from './components/TreatmentPlanning';
import AssessmentScoring from './components/AssessmentScoring';
import TreatmentModule from './components/TreatmentModule';
import VocationalTraining from './components/VocationalTraining';
import EducationModule from './components/EducationModule';
import LaborModule from './components/LaborModule';
import ProfileDetails from './components/ProfileDetails';
import ScheduleModule from './components/ScheduleModule';
import { 
  Profile, 
  ProfileType, 
  Stage, 
  Status, 
  Gender, 
  TreatmentPlan, 
  PlanStatus,
  Assessment,
  AssessmentType,
  AssessmentRank,
  MedicalRecord,
  TreatmentProcess,
  Medication,
  TreatmentType,
  TreatmentStatus,
  VocationalClass,
  Enrollment,
  TrainingType,
  TrainingStatus,
  EducationProgram,
  EducationParticipation,
  CounselingType,
  ParticipationStatus,
  LaborActivity,
  LaborParticipation,
  LaborActivityType,
  LaborStatus,
  Schedule,
  ScheduleType,
  ScheduleStatus,
  AppNotification,
  NotificationType,
  DocumentRecord
} from './types';
import { Users } from 'lucide-react';

// Initial Mock Data
const MOCK_PROFILES: Profile[] = [
  {
    id: '1',
    fullName: 'Trần Xuất Nhập',
    addictCccd: '024199003267',
    profileCode: '02MT0824/091BB',
    type: ProfileType.BAT_BUOC,
    currentStage: Stage.DANH_GIA,
    status: Status.DANG_DUYET,
    creator: 'Lê Quang Đức',
    createdAt: '2024-08-12',
    durationMonths: 24,
    documents: [],
    familyInfo: []
  },
  {
    id: '2',
    fullName: 'Nguyễn Văn B',
    addictCccd: '037203001889',
    profileCode: '01MT1124/102TN',
    type: ProfileType.TU_NGUYEN,
    currentStage: Stage.PHUC_HOI,
    status: Status.DA_DUYET,
    creator: 'Nguyễn Văn A',
    createdAt: '2024-11-20',
    durationMonths: 12,
    documents: [],
    familyInfo: []
  }
];

const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    title: 'Phê duyệt kế hoạch',
    message: 'Kế hoạch cai nghiện hồ sơ 02MT0824/091BB đang chờ bạn phê duyệt.',
    type: NotificationType.APPROVAL_NEEDED,
    isRead: false,
    createdAt: '10:30',
    relatedUrl: '/profiles/1/detail'
  },
  {
    id: 'n2',
    title: 'Cảnh báo sức khỏe',
    message: 'Học viên Trần Xuất Nhập có chỉ số huyết áp bất thường trong lần khám sáng nay.',
    type: NotificationType.HEALTH_ALERT,
    isRead: false,
    createdAt: '08:45',
    relatedUrl: '/profiles/1/detail'
  },
  {
    id: 'n3',
    title: 'Nhắc lịch công tác',
    message: 'Buổi tư vấn nhóm "Kỹ năng sống" sẽ bắt đầu sau 30 phút nữa.',
    type: NotificationType.SCHEDULE_REMINDER,
    isRead: true,
    createdAt: 'Hôm qua',
    relatedUrl: '/schedule'
  },
  {
    id: 'n4',
    title: 'Hồ sơ mới',
    message: 'Cán bộ Nguyễn Văn A vừa tiếp nhận 01 hồ sơ tự nguyện mới.',
    type: NotificationType.PROFILE_UPDATE,
    isRead: true,
    createdAt: 'Hôm qua',
    relatedUrl: '/profiles'
  }
];

const MOCK_SCHEDULES: Schedule[] = [
  {
    id: 's1',
    tieu_de: 'Lao động trồng rau sạch - Tổ 1',
    mo_ta: 'Tổ chức trồng rau xanh tại khu sản xuất phía Bắc. Yêu cầu học viên có sức khỏe tốt.',
    loai_lich: ScheduleType.LAO_DONG_TRI_LIEU,
    ngay_bat_dau: new Date().toISOString().split('T')[0],
    thoi_gian_bat_dau: '07:30',
    thoi_gian_ket_thuc: '11:30',
    lap_lai: 'DAILY',
    nguoi_tao: 'Cán bộ Phạm Văn D',
    trang_thai: ScheduleStatus.PHE_DUYET,
    assignments: [
      { id: 'ass1', scheduleId: 's1', profileId: '1', addictName: 'Trần Xuất Nhập', da_tham_gia: true }
    ]
  },
  {
    id: 's2',
    tieu_de: 'Tư vấn nhóm: Kỹ năng quản lý cảm xúc',
    mo_ta: 'Sinh hoạt nhóm tại phòng giáo dục. Tập trung vào đối tượng mới tiếp nhận.',
    loai_lich: ScheduleType.GIAO_DUC_TU_VAN,
    ngay_bat_dau: new Date().toISOString().split('T')[0],
    thoi_gian_bat_dau: '14:00',
    thoi_gian_ket_thuc: '16:00',
    lap_lai: 'NONE',
    nguoi_tao: 'Lê Quang Đức',
    trang_thai: ScheduleStatus.PHE_DUYET,
    assignments: []
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profiles, setProfiles] = useState<Profile[]>(MOCK_PROFILES);
  const [notifications, setNotifications] = useState<AppNotification[]>(MOCK_NOTIFICATIONS);
  const [plans, setPlans] = useState<TreatmentPlan[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [processes, setProcesses] = useState<TreatmentProcess[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [vocationalClasses, setVocationalClasses] = useState<VocationalClass[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [educationPrograms, setEducationPrograms] = useState<EducationProgram[]>([]);
  const [educationParticipations, setEducationParticipations] = useState<EducationParticipation[]>([]);
  const [laborActivities, setLaborActivities] = useState<LaborActivity[]>([]);
  const [laborParticipations, setLaborParticipations] = useState<LaborParticipation[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>(MOCK_SCHEDULES);
  
  const [view, setView] = useState<'list' | 'form' | 'details'>('list');
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

  // Simulate receiving a new notification after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const newNotif: AppNotification = {
        id: `n${Date.now()}`,
        title: 'Cập nhật hệ thống',
        message: 'Quyết định 1565/QĐ-BCA 2025 vừa được cập nhật vào quy trình.',
        type: NotificationType.EVENT,
        isRead: false,
        createdAt: 'Vừa xong',
      };
      setNotifications(prev => [newNotif, ...prev]);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleSubmitProfile = (data: any) => {
    // Map documents from form object to array
    const mappedDocs: DocumentRecord[] = Object.keys(data.documents).map((key, idx) => ({
      id: `doc-${idx}-${Date.now()}`,
      name: key, // In production this would be the actual name from the document config
      type: 'PDF', 
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'verified',
      indices: data.documents[key].fields
    }));

    const newProfile: Profile = {
      id: Date.now().toString(),
      fullName: data.personal.fullName || 'Chưa xác định',
      addictCccd: data.personal.cccd || '000000000000',
      profileCode: `HS-${data.profile.type}-${new Date().getFullYear()}/${profiles.length + 101}`,
      type: data.profile.type,
      currentStage: Stage.TIEP_NHAN,
      status: data.profile.status || Status.CHO_DUYET,
      creator: 'Lê Quang Đức',
      createdAt: new Date().toISOString().split('T')[0],
      durationMonths: parseInt(data.profile.duration) || 12,
      documents: mappedDocs,
      familyInfo: data.family || []
    };
    
    setProfiles([newProfile, ...profiles]);

    // Send notification for new profile
    const notif: AppNotification = {
      id: `n${Date.now()}`,
      title: 'Hồ sơ mới',
      message: `Cán bộ vừa tiếp nhận hồ sơ ${newProfile.profileCode} của đối tượng ${newProfile.fullName}.`,
      type: NotificationType.PROFILE_UPDATE,
      isRead: false,
      createdAt: 'Vừa xong',
      relatedUrl: `/profiles`
    };
    setNotifications(prev => [notif, ...prev]);

    setView('list');
    setActiveTab('profiles');
  };

  const handleStatusChange = (id: string, newStage: Stage, newStatus: Status) => {
    setProfiles(prev => prev.map(p => 
      p.id === id ? { ...p, currentStage: newStage, status: newStatus } : p
    ));
  };

  const handleDeleteProfile = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa hồ sơ này?')) {
      setProfiles(profiles.filter(p => p.id !== id));
    }
  };

  const renderContent = () => {
    if (activeTab === 'dashboard') return <Dashboard />;
    
    if (activeTab === 'schedule') {
      return (
        <ScheduleModule 
          schedules={schedules}
          profiles={profiles}
          onAddSchedule={(d: any) => setSchedules([{id: `s${Date.now()}`, ...d}, ...schedules])}
          onUpdateSchedule={(id: string, u: any) => setSchedules(schedules.map(s => s.id === id ? {...s, ...u} : s))}
          onDeleteSchedule={(id: string) => setSchedules(schedules.filter(s => s.id !== id))}
          onUpdateAssignment={(sid: string, pid: string, val: boolean) => {}}
        />
      );
    }

    if (activeTab === 'profiles') {
      if (view === 'list') {
        return (
          <ProfileList 
            profiles={profiles} 
            onView={(id) => { setSelectedProfileId(id); setView('details'); }}
            onEdit={(id) => { setSelectedProfileId(id); setView('form'); }}
            onDelete={handleDeleteProfile}
            onStatusChange={handleStatusChange}
            onCreate={() => { setView('form'); }}
          />
        );
      }
      if (view === 'form') {
        return <ProfileForm onCancel={() => setView('list')} onSubmit={handleSubmitProfile} />;
      }
      if (view === 'details' && selectedProfileId) {
        const profile = profiles.find(p => p.id === selectedProfileId);
        if (!profile) return null;
        return (
          <ProfileDetails 
            profile={profile}
            plans={plans}
            assessments={assessments}
            medicalRecords={medicalRecords}
            processes={processes}
            educationParticipations={educationParticipations}
            enrollments={enrollments}
            laborParticipations={laborParticipations}
            onBack={() => setView('list')}
          />
        );
      }
    }

    if (activeTab === 'reception') {
      return <ProfileForm onCancel={() => { setActiveTab('dashboard'); }} onSubmit={handleSubmitProfile} />;
    }

    if (activeTab === 'assessment') {
      return (
        <AssessmentScoring 
          assessments={assessments}
          profiles={profiles}
          onAdd={(d:any) => setAssessments([{id: Date.now().toString(), ...d}, ...assessments])}
          onUpdate={(id:string, u:any) => setAssessments(assessments.map(a => a.id === id ? {...a, ...u} : a))}
          onDelete={(id:string) => setAssessments(assessments.filter(a => a.id !== id))}
        />
      );
    }

    if (activeTab === 'planning') {
      return (
        <TreatmentPlanning 
          plans={plans} 
          profiles={profiles} 
          onAddPlan={(d:any) => setPlans([{id: Date.now().toString(), ...d}, ...plans])}
          onUpdatePlan={(id:string, u:any) => setPlans(plans.map(p => p.id === id ? {...p, ...u} : p))}
          onDeletePlan={(id:string) => setPlans(plans.filter(p => p.id !== id))}
        />
      );
    }

    if (activeTab === 'treatment') {
      return (
        <TreatmentModule 
          medicalRecords={medicalRecords}
          processes={processes}
          medications={medications}
          profiles={profiles}
          onAddMedicalRecord={(d:any) => setMedicalRecords([{id: Date.now().toString(), ...d}, ...medicalRecords])}
          onAddProcess={(d:any) => setProcesses([{id: Date.now().toString(), ...d}, ...processes])}
          onAddMedication={(d:any) => setMedications([{id: Date.now().toString(), ...d}, ...medications])}
          onDelete={(id:string, t:any) => {}}
        />
      );
    }

    if (activeTab === 'vocational') {
      return (
        <VocationalTraining 
          classes={vocationalClasses}
          enrollments={enrollments}
          profiles={profiles}
          onAddClass={(d:any) => setVocationalClasses([{id: Date.now().toString(), ...d}, ...vocationalClasses])}
          onUpdateClass={(id:string, u:any) => setVocationalClasses(vocationalClasses.map(c => c.id === id ? {...c, ...u} : c))}
          onDeleteClass={(id:string) => setVocationalClasses(vocationalClasses.filter(c => c.id !== id))}
          onAddEnrollment={(d:any) => setEnrollments([{id: Date.now().toString(), ...d}, ...enrollments])}
          onUpdateEnrollment={(id:string, u:any) => setEnrollments(enrollments.map(e => e.id === id ? {...e, ...u} : e))}
          onDeleteEnrollment={(id:string) => setEnrollments(enrollments.filter(e => e.id !== id))}
        />
      );
    }

    if (activeTab === 'education') {
      return (
        <EducationModule 
          programs={educationPrograms}
          participations={educationParticipations}
          profiles={profiles}
          onAddProgram={(d:any) => setEducationPrograms([{id: Date.now().toString(), ...d}, ...educationPrograms])}
          onUpdateProgram={(id:string, u:any) => setEducationPrograms(educationPrograms.map(p => p.id === id ? {...p, ...u} : p))}
          onDeleteProgram={(id:string) => setEducationPrograms(educationPrograms.filter(p => p.id !== id))}
          onAddParticipation={(d:any) => setEducationParticipations([{id: Date.now().toString(), ...d}, ...educationParticipations])}
          onUpdateParticipation={(id:string, u:any) => setEducationParticipations(educationParticipations.map(p => p.id === id ? {...p, ...u} : p))}
          onDeleteParticipation={(id:string) => setEducationParticipations(educationParticipations.filter(p => p.id !== id))}
        />
      );
    }

    if (activeTab === 'labor') {
      return (
        <LaborModule 
          activities={laborActivities}
          participations={laborParticipations}
          profiles={profiles}
          onAddActivity={(d:any) => setLaborActivities([{id: Date.now().toString(), ...d}, ...laborActivities])}
          onUpdateActivity={(id:string, u:any) => setLaborActivities(laborActivities.map(a => a.id === id ? {...a, ...u} : a))}
          onDeleteActivity={(id:string) => setLaborActivities(laborActivities.filter(a => a.id !== id))}
          onAddParticipation={(d:any) => setLaborParticipations([{id: Date.now().toString(), ...d}, ...laborParticipations])}
          onUpdateParticipation={(id:string, u:any) => setLaborParticipations(laborParticipations.map(p => p.id === id ? {...p, ...u} : p))}
          onDeleteParticipation={(id:string) => setLaborParticipations(laborParticipations.filter(p => p.id !== id))}
        />
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
          <Users className="w-8 h-8" />
        </div>
        <div className="text-center">
          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wide">Phân hệ đang hoàn thiện</h2>
          <p className="text-sm">Vui lòng quay lại sau cho chức năng {activeTab.toUpperCase()}</p>
        </div>
      </div>
    );
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      notifications={notifications}
      onMarkAsRead={handleMarkAsRead}
      onMarkAllRead={handleMarkAllRead}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
