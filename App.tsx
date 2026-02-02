
import React, { useState, useEffect } from 'react';
import { Settings, Users } from 'lucide-react';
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
import AlertModule from './components/AlertModule';
import LoginForm from './components/LoginForm';
import { 
  Profile, 
  Gender,
  ProfileType, 
  Stage, 
  Status, 
  TreatmentPlan, 
  PlanStatus,
  Assessment,
  MedicalRecord,
  TreatmentProcess,
  Medication,
  VocationalClass,
  Enrollment,
  EducationProgram,
  EducationParticipation,
  LaborActivity,
  LaborParticipation,
  Schedule,
  ScheduleStatus,
  AppNotification,
  NotificationType,
  ViolationRecord,
  ViolationType,
  UserAccount,
  DocumentRecord
} from './types';

// Mock User Database
const ACCOUNTS: Record<string, { pass: string; fullName: string; role: string; facility: string }> = {
  'cscn1': { pass: '123', fullName: 'Cán bộ Nguyễn Văn An', role: 'Quản trị hồ sơ', facility: 'Cơ sở Cai nghiện số 1' },
  'cscn2': { pass: '456', fullName: 'Cán bộ Lê Thu Thủy', role: 'Chuyên viên Y tế', facility: 'Cơ sở Cai nghiện số 2' }
};

// Initial Mock Data with full Identity Info
const MOCK_PROFILES: Profile[] = [
  {
    id: '1',
    fullName: 'TRẦN XUẤT NHẬP',
    addictCccd: '024199003267',
    profileCode: 'HS-MT-DT-2024/091',
    profileCategory: 'MT',
    type: ProfileType.BAT_BUOC,
    currentStage: Stage.DIEU_TRI_Y_TE,
    status: Status.DANG_DUYET,
    creator: 'Lê Quang Đức',
    createdAt: '2024-08-12',
    durationMonths: 24,
    violationCount: 4,
    reintegrationDate: '2025-04-15',
    documents: [],
    familyInfo: [
      { relation: 'Bố', fullName: 'Trần Văn A', yob: '1965', phone: '0912345678', address: 'Bắc Giang', cccd: '024065001234' }
    ],
    otherNotes: [{ content: 'Cần theo dõi sát hành vi khi lao động tập thể.', author: 'Lê Quang Đức', time: '2024-08-12 10:00' }],
    attachments: [],
    dob: '1990-05-20',
    gender: Gender.MALE,
    nationality: 'Việt Nam',
    ethnic: 'Kinh',
    religion: 'Không',
    bloodType: 'O',
    maritalStatus: 'Độc thân',
    education: 'THCS (Cấp 2)',
    job: 'Tự do',
    permanentAddress: 'Xuân Cẩm, Hiệp Hòa, Bắc Giang'
  },
  {
    id: '2',
    fullName: 'NGUYỄN VĂN B',
    addictCccd: '037203001889',
    profileCode: 'HS-MT2-TN-2024/102',
    profileCategory: 'MT2',
    type: ProfileType.TU_NGUYEN,
    currentStage: Stage.CHUAN_BI_REINTEGRATION,
    status: Status.DA_DUYET,
    creator: 'Nguyễn Văn A',
    createdAt: '2024-11-20',
    durationMonths: 12,
    violationCount: 0,
    reintegrationDate: '2025-05-10',
    documents: [],
    familyInfo: [],
    otherNotes: [],
    attachments: [],
    dob: '1985-11-12',
    gender: Gender.MALE,
    nationality: 'Việt Nam',
    ethnic: 'Kinh',
    religion: 'Phật giáo',
    bloodType: 'A',
    maritalStatus: 'Đã kết hôn',
    education: 'THPT (Cấp 3)',
    job: 'Công nhân',
    permanentAddress: 'Thanh Xuân, Hà Nội'
  }
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profiles, setProfiles] = useState<Profile[]>(MOCK_PROFILES);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [violations, setViolations] = useState<ViolationRecord[]>([]);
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
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  
  const [view, setView] = useState<'list' | 'form' | 'details'>('list');
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

  const handleLogin = (u: string, p: string) => {
    const acc = ACCOUNTS[u];
    if (acc && acc.pass === p) {
      setIsLoggedIn(true);
      setCurrentUser({
        username: u,
        fullName: acc.fullName,
        role: acc.role,
        facility: acc.facility,
        lastLogin: new Date().toLocaleString('vi-VN')
      });
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const handleSubmitProfile = (data: any) => {
    const newProfile: Profile = {
      id: Date.now().toString(),
      fullName: (data.personal.fullName || 'Chưa xác định').toUpperCase(),
      addictCccd: data.personal.cccd || '000000000000',
      profileCode: data.profile.profileCode,
      profileCategory: data.profile.category || 'MT',
      type: data.profile.type,
      currentStage: Stage.TIEP_NHAN_PHAN_LOAI,
      status: Status.CHO_DUYET,
      creator: currentUser?.fullName || 'Hệ thống',
      createdAt: new Date().toISOString().split('T')[0],
      durationMonths: parseInt(data.profile.duration) || 24,
      violationCount: 0,
      documents: [],
      familyInfo: data.family || [],
      otherNotes: data.other.notes.filter((n: any) => n.content.trim() !== ''),
      attachments: data.other.attachments || [],
      dob: data.personal.dob || '',
      gender: data.personal.gender || Gender.MALE,
      birthPlace: data.personal.birthPlace,
      nativePlace: data.personal.nativePlace,
      nationality: data.personal.nationality || 'Việt Nam',
      ethnic: data.personal.ethnic || 'Kinh',
      religion: data.personal.religion || 'Không',
      bloodType: data.personal.bloodType || 'Chưa xác định',
      maritalStatus: data.personal.maritalStatus || 'Độc thân',
      education: data.personal.education || 'THCS (Cấp 2)',
      job: data.personal.job || 'Tự do',
      cccdIssuePlace: data.personal.cccdIssuePlace,
      cccdIssueDate: data.personal.cccdIssueDate,
      permanentAddress: data.personal.permanentAddress || '',
      temporaryAddress: data.personal.temporaryAddress
    };
    
    setProfiles([newProfile, ...profiles]);
    setView('list');
    setActiveTab('profiles');
  };

  const handleStatusChange = (id: string, newStage: Stage, newStatus: Status) => {
    setProfiles(prev => prev.map(p => 
      p.id === id ? { ...p, currentStage: newStage, status: newStatus } : p
    ));
    // Push notification if status or stage changed
    const updatedProfile = profiles.find(p => p.id === id);
    if (updatedProfile) {
      console.debug(`Profile ${id} updated to Stage ${newStage}, Status ${newStatus}`);
    }
  };

  if (!isLoggedIn || !currentUser) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (activeTab === 'dashboard') return <Dashboard />;
    if (activeTab === 'alerts') return <AlertModule profiles={profiles} violations={violations} />;
    
    if (activeTab === 'schedule') {
      return (
        <ScheduleModule 
          schedules={schedules} profiles={profiles}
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
            onDelete={(id) => setProfiles(profiles.filter(p => p.id !== id))}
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
            profile={profile} plans={plans} assessments={assessments} medicalRecords={medicalRecords}
            processes={processes} educationParticipations={educationParticipations}
            enrollments={enrollments} laborParticipations={laborParticipations}
            onBack={() => setView('list')}
            onEdit={(id) => { setView('form'); }}
            onStatusChange={handleStatusChange}
          />
        );
      }
    }

    if (activeTab === 'reception') {
      return <ProfileForm onCancel={() => { setActiveTab('dashboard'); }} onSubmit={handleSubmitProfile} />;
    }

    if (activeTab === 'planning') {
      return (
        <TreatmentPlanning 
          plans={plans} profiles={profiles}
          onAddPlan={(d: any) => setPlans([{id: Date.now().toString(), ...d}, ...plans])}
          onUpdatePlan={(id: string, u: any) => setPlans(plans.map(p => p.id === id ? {...p, ...u} : p))}
          onDeletePlan={(id: string) => setPlans(plans.filter(p => p.id !== id))}
        />
      );
    }

    if (activeTab === 'assessment') {
      return (
        <AssessmentScoring 
          assessments={assessments} profiles={profiles}
          onAdd={(d: any) => setAssessments([{id: Date.now().toString(), ...d}, ...assessments])}
          onUpdate={(id: string, u: any) => setAssessments(assessments.map(a => a.id === id ? {...a, ...u} : a))}
          onDelete={(id: string) => setAssessments(assessments.filter(a => a.id !== id))}
        />
      );
    }

    if (activeTab === 'treatment') {
      return (
        <TreatmentModule 
          medicalRecords={medicalRecords} processes={processes} medications={medications} profiles={profiles}
          onAddMedicalRecord={(d: any) => setMedicalRecords([{id: Date.now().toString(), ...d}, ...medicalRecords])}
          onAddProcess={(d: any) => setProcesses([{id: Date.now().toString(), ...d}, ...processes])}
          onAddMedication={(d: any) => setMedications([{id: Date.now().toString(), ...d}, ...medications])}
          onDelete={(id: string, t: any) => {}}
        />
      );
    }

    if (activeTab === 'education') {
      return (
        <EducationModule 
          programs={educationPrograms} participations={educationParticipations} profiles={profiles}
          onAddProgram={(d: any) => setEducationPrograms([{id: Date.now().toString(), ...d}, ...educationPrograms])}
          onUpdateProgram={(id: string, u: any) => setEducationPrograms(educationPrograms.map(p => p.id === id ? {...p, ...u} : p))}
          onDeleteProgram={(id: string) => setEducationPrograms(educationPrograms.filter(p => p.id !== id))}
          onAddParticipation={(d: any) => setEducationParticipations([{id: Date.now().toString(), ...d}, ...educationParticipations])}
          onUpdateParticipation={(id: string, u: any) => setEducationParticipations(educationParticipations.map(p => p.id === id ? {...p, ...u} : p))}
          onDeleteParticipation={(id: string) => setEducationParticipations(educationParticipations.filter(p => p.id !== id))}
        />
      );
    }

    if (activeTab === 'vocational') {
      return (
        <VocationalTraining 
          classes={vocationalClasses} enrollments={enrollments} profiles={profiles}
          onAddClass={(d: any) => setVocationalClasses([{id: Date.now().toString(), ...d}, ...vocationalClasses])}
          onUpdateClass={(id: string, u: any) => setVocationalClasses(vocationalClasses.map(c => c.id === id ? {...c, ...u} : c))}
          onDeleteClass={(id: string) => setVocationalClasses(vocationalClasses.filter(c => c.id !== id))}
          onAddEnrollment={(d: any) => setEnrollments([{id: Date.now().toString(), ...d}, ...enrollments])}
          onUpdateEnrollment={(id: string, u: any) => setEnrollments(enrollments.map(e => e.id === id ? {...e, ...u} : e))}
          onDeleteEnrollment={(id: string) => setEnrollments(enrollments.filter(e => e.id !== id))}
        />
      );
    }

    if (activeTab === 'labor') {
      return (
        <LaborModule 
          activities={laborActivities} participations={laborParticipations} profiles={profiles}
          onAddActivity={(d: any) => setLaborActivities([{id: Date.now().toString(), ...d}, ...laborActivities])}
          onUpdateActivity={(id: string, u: any) => setLaborActivities(laborActivities.map(a => a.id === id ? {...a, ...u} : a))}
          onDeleteActivity={(id: string) => setLaborActivities(laborActivities.filter(a => a.id !== id))}
          onAddParticipation={(d: any) => setLaborParticipations([{id: Date.now().toString(), ...d}, ...laborParticipations])}
          onUpdateParticipation={(id: string, u: any) => setLaborParticipations(laborParticipations.map(p => p.id === id ? {...p, ...u} : p))}
          onDeleteParticipation={(id: string) => setLaborParticipations(laborParticipations.filter(p => p.id !== id))}
        />
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
          <Settings className="w-8 h-8" />
        </div>
        <div className="text-center">
          <h2 className="text-lg font-black text-slate-800 uppercase tracking-wide">Cấu hình hệ thống</h2>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Vui lòng truy cập các danh mục quản lý bên tay trái</p>
        </div>
      </div>
    );
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      notifications={notifications}
      onMarkAsRead={(id) => {}}
      onMarkAllRead={() => {}}
      user={currentUser}
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
