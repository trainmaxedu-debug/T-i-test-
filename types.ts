
export enum ProfileType {
  BAT_BUOC = 'BAT_BUOC',
  TU_NGUYEN = 'TU_NGUYEN',
  TAM_GIU_XET_NGHIEM = 'TAM_GIU_XET_NGHIEM',
  LUU_TRU_TAM_THOI = 'LUU_TRU_TAM_THOI'
}

export enum Gender {
  MALE = 'Nam',
  FEMALE = 'Nữ',
  OTHER = 'Khác'
}

export enum Stage {
  TIEP_NHAN_PHAN_LOAI = 1,
  DIEU_TRI_Y_TE = 2,
  GIAO_DUC_PHUC_HOI = 3,
  LAO_DONG_HOC_NGHE = 4,
  CHUAN_BI_REINTEGRATION = 5
}

export enum Status {
  CHO_DUYET = 'Chờ duyệt',
  DANG_DUYET = 'Đang duyệt',
  DA_DUYET = 'Đã duyệt',
  HOAN_THANH = 'Hoàn thành',
  TU_CHOI = 'Từ chối',
  DRAFT = 'Nháp'
}

export interface UserAccount {
  username: string;
  fullName: string;
  role: string;
  lastLogin: string;
  facility: string;
}

export interface FamilyMember {
  relation: string;
  fullName: string;
  yob: string;
  phone: string;
  address: string;
  cccd?: string;
  note?: string;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadDate: string;
  note?: string;
}

export interface DocumentRecord {
  id: string;
  name: string;
  isRequired: boolean;
  indices: Record<string, any>;
  fileUrl?: string;
  uploadDate?: string;
}

export interface Profile {
  id: string;
  fullName: string;
  addictCccd: string;
  profileCode: string;
  profileCategory: 'MT' | 'MT1' | 'MT2' | 'MT3';
  type: ProfileType;
  currentStage: Stage;
  status: Status;
  creator: string;
  createdAt: string;
  durationMonths?: number;
  reintegrationDate?: string;
  violationCount: number;
  documents: DocumentRecord[];
  familyInfo: FamilyMember[];
  otherNotes: Array<{ content: string; time: string; author: string }>;
  attachments: Attachment[];
  // Full Identity Info
  dob: string;
  gender: Gender;
  birthPlace?: string;
  nativePlace?: string;
  permanentAddress: string;
  temporaryAddress?: string;
  nationality: string;
  ethnic: string;
  religion: string;
  bloodType: string;
  maritalStatus: string;
  education: string;
  job: string;
  cccdIssuePlace?: string;
  cccdIssueDate?: string;
}

export enum ViolationType {
  BO_HOC = 'BO_HOC',
  VI_PHAM_LAO_DONG = 'VI_PHAM_LAO_DONG',
  VI_PHAM_HAN_VI = 'VI_PHAM_HAN_VI',
  SU_DUNG_TRAI_PHEP = 'SU_DUNG_TRAI_PHEP',
  KHAC = 'KHAC'
}

export interface ViolationRecord {
  id: string;
  profileId: string;
  profileCode: string;
  fullName: string;
  type: ViolationType;
  description: string;
  date: string;
  disciplineLevel: string;
}

export enum PlanStatus {
  CHO_DUYET = 'CHO_DUYET',
  DANG_DUYET = 'DANG_DUYET',
  DA_DUYET = 'DA_DUYET',
  HOAN_THANH = 'HOAN_THANH',
  TU_CHOI = 'TU_CHOI',
  DIEU_CHINH = 'DIEU_CHINH'
}

export interface TreatmentPlan {
  id: string;
  planCode: string;
  profileId: string;
  addictName: string;
  profileCode: string;
  type: ProfileType;
  durationMonths: number;
  goals: string;
  medicalMeasures?: string;
  educationalMeasures?: string;
  vocationalMeasures?: string;
  reintegrationMeasures?: string;
  assignedStaff?: string;
  status: PlanStatus;
  createdAt: string;
  approvedAt?: string;
}

export enum AssessmentType {
  BAN_DAU = 'BAN_DAU',
  DINH_KY = 'DINH_KY',
  TUAN_THU = 'TUAN_THU',
  CUOI_KHOA = 'CUOI_KHOA',
  CHUYEN_GIAI_DOAN = 'CHUYEN_GIAI_DOAN'
}

export enum AssessmentRank {
  XUAT_SAC = 'XUAT_SAC',
  TOT = 'TOT',
  KHA = 'KHA',
  TRUNG_BINH = 'TRUNG_BINH',
  YEU = 'YEU',
  KEM = 'KEM'
}

export interface Assessment {
  id: string;
  profileId: string;
  profileCode: string;
  addictName: string;
  loai_danh_gia: AssessmentType;
  ngay_danh_gia: string;
  nguoi_danh_gia: string;
  muc_do_nghien_ban_dau: Record<string, boolean>;
  diem_suc_khoe: number;
  diem_han_vi: number;
  diem_hoc_tap: number;
  diem_lao_dong: number;
  tong_diem: number;
  xep_loai: AssessmentRank;
  ghi_chu: string;
  trang_thai: PlanStatus;
}

export interface MedicalRecord {
  id: string;
  profileId: string;
  profileCode: string;
  addictName: string;
  initialDiagnosis: string;
  medicalHistory?: string;
  vitalSigns: {
    bloodPressure: string;
    temperature: number;
    hivStatus: string;
  };
  doctor: string;
  checkupDate: string;
}

export enum TreatmentType {
  NOI_TRU = 'NOI_TRU',
  NGOAI_TRU = 'NGOAI_TRU',
  CAT_CON = 'CAT_CON',
  GIAI_DOC = 'GIAI_DOC',
  DIEU_TRI_THAY_THE = 'DIEU_TRI_THAY_THE'
}

export enum TreatmentStatus {
  DANG_DIEU_TRI = 'DANG_DIEU_TRI',
  TAM_DUNG = 'TAM_DUNG',
  HOAN_THANH = 'HOAN_THANH',
  TU_CHOI = 'TU_CHOI',
  CHUYEN_VIEN = 'CHUYEN_VIEN'
}

export interface TreatmentProcess {
  id: string;
  recordId: string;
  profileCode: string;
  addictName: string;
  type: TreatmentType;
  startDate: string;
  endDate?: string;
  progress: string;
  status: TreatmentStatus;
}

export interface Medication {
  id: string;
  processId: string;
  addictName: string;
  drugName: string;
  dosage: string;
  sideEffects: string;
  provider: string;
  providedDate: string;
}

export enum TrainingType {
  CHAN_NUOI = 'CHAN_NUOI',
  TRONG_TROT = 'TRONG_TROT',
  GOM = 'GOM',
  MOC = 'MOC',
  XAY_DUNG = 'XAY_DUNG',
  CO_KHI = 'CO_KHI',
  AN_UONG_KHACH_SAN = 'AN_UONG_KHACH_SAN',
  DIEN = 'DIEN',
  SUA_CHUA_O_TO_XE_MAY = 'SUA_CHUA_O_TO_XE_MAY',
  KHAC = 'KHAC'
}

export enum TrainingStatus {
  CHO_DANG_KY = 'CHO_DANG_KY',
  DANG_HOC = 'DANG_HOC',
  HOAN_THANH = 'HOAN_THANH',
  BO_HOC = 'BO_HOC',
  KHEN_THUONG = 'KHEN_THUONG',
  KY_LUAT = 'KY_LUAT'
}

export interface VocationalClass {
  id: string;
  ma_lop: string;
  ten_lop: string;
  loai_nghe: TrainingType;
  nguoi_day: string;
  ngay_bat_dau: string;
  ngay_ket_thuc?: string;
  so_luong_toi_da: number;
  trang_thai: TrainingStatus;
  ghi_chu?: string;
}

export interface Enrollment {
  id: string;
  classId: string;
  className: string;
  profileId: string;
  profileCode: string;
  addictName: string;
  ngay_dang_ky: string;
  diem_so?: number;
  ket_qua?: string;
  trang_thai: TrainingStatus;
  xacNhanHoanThanh?: boolean;
  chung_chi_url?: string;
  chungChiSo?: string;
  chungChiCapNgay?: string;
  chungChiLoai?: 'GIAY_CHUNG_NHAN_HOAN_THANH' | 'CHUNG_CHI_QUOC_GIA';
  chungChiNguoiCap?: string;
}

export enum CounselingType {
  HOC_NOI_QUY = 'HOC_NOI_QUY',
  CHINH_TRI_PHAP_LUAT = 'CHINH_TRI_PHAP_LUAT',
  BO_TUC_VAN_HOA = 'BO_TUC_VAN_HOA',
  KY_NANG_SONG = 'KY_NANG_SONG',
  TU_VAN_CA_NHAN = 'TU_VAN_CA_NHAN',
  TU_VAN_NHOM = 'TU_VAN_NHOM',
  VAN_HOA_THE_THAO = 'VAN_HOA_THE_THAO',
  CHUYEN_DE_KHAC = 'CHUYEN_DE_KHAC'
}

export enum ParticipationStatus {
  CHO_THAM_GIA = 'CHO_THAM_GIA',
  DANG_THAM_GIA = 'DANG_THAM_GIA',
  HOAN_THANH = 'HOAN_THANH',
  BO_HOC = 'BO_HOC',
  KHEN_THUONG = 'KHEN_THUONG',
  KY_LUAT = 'KY_LUAT'
}

export interface EducationProgram {
  id: string;
  maChuongTrinh: string;
  tenChuongTrinh: string;
  loaiHoatDong: CounselingType;
  nguoiToChuc: string;
  ngayBatDau: string;
  ngayKetThuc?: string;
  soLuotToiDa: number;
  moTaNoiDung?: string;
  trangThai: ParticipationStatus;
}

export interface EducationParticipation {
  id: string;
  programId: string;
  programName: string;
  profileId: string;
  profileCode: string;
  addictName: string;
  ngayThamGia: string;
  soBuoiThamGia: number;
  diemDanhGia?: number;
  ketQuaTuVan?: string;
  trangThai: ParticipationStatus;
}

export enum LaborActivityType {
  TRONG_TROT = 'TRONG_TROT',
  CHAN_NUOI = 'CHAN_NUOI',
  THU_CONG = 'THU_CONG',
  VE_SINH_CO_SO = 'VE_SINH_CO_SO',
  SAN_XUAT_NHO = 'SAN_XUAT_NHO',
  KHAC = 'KHAC'
}

export enum LaborStatus {
  CHO_PHE_DUYET = 'CHO_PHE_DUYET',
  DANG_THAM_GIA = 'DANG_THAM_GIA',
  HOAN_THANH = 'HOAN_THANH',
  TAM_DUNG = 'TAM_DUNG',
  KY_LUAT = 'KY_LUAT',
  KHEN_THUONG = 'KHEN_THUONG'
}

export interface LaborActivity {
  id: string;
  ma_hoat_dong: string;
  ten_hoat_dong: string;
  loai_hoat_dong: LaborActivityType;
  nguoi_giam_sat: string;
  ngay_bat_dau: string;
  ngay_ket_thuc?: string;
  thoi_gian_hang_ngay: string;
  dinh_muc_cong_viec: string;
  dia_diem: string;
  trang_thai: LaborStatus;
  ghi_chu?: string;
}

export interface LaborParticipation {
  id: string;
  activityId: string;
  activityName: string;
  profileId: string;
  profileCode: string;
  addictName: string;
  ngay_tham_gia: string;
  thoi_gian_thuc_te: string;
  hoan_than_dinh_muc: boolean;
  diem_danh_gia: number;
  ket_qua?: string;
  tien_cong: number;
  khen_thuong_ky_luat?: string;
  trang_thai: LaborStatus;
}

export enum ScheduleType {
  LAO_DONG_TRI_LIEU = 'LAO_DONG_TRI_LIEU',
  DAO_TAO_NGHE = 'DAO_TAO_NGHE',
  GIAO_DUC_TU_VAN = 'GIAO_DUC_TU_VAN',
  Y_TE_KHAM_CHUA = 'Y_TE_KHAM_CHUA',
  SINH_HOAT_CHUNG = 'SINH_HOAT_CHUNG',
  SU_KIEN_DAC_BIET = 'SU_KIEN_DAC_BIET',
  KHAC = 'KHAC'
}

export enum ScheduleStatus {
  DRAFT = 'DRAFT',
  PHE_DUYET = 'PHE_DUYET',
  HOAN_THANH = 'HOAN_THANH',
  HUY = 'HUY'
}

export interface ScheduleAssignment {
  id: string;
  profileId?: string;
  addictName?: string;
  userId?: string;
  userName?: string;
  da_tham_gia: boolean;
}

export interface Schedule {
  id: string;
  tieu_de: string;
  loai_lich: ScheduleType;
  ngay_bat_dau: string;
  thoi_gian_bat_dau: string;
  thoi_gian_ket_thuc: string;
  mo_ta?: string;
  lap_lai: 'NONE' | 'DAILY' | 'WEEKLY' | 'MONTHLY';
  trang_thai: ScheduleStatus;
  nguoi_tao: string;
  assignments: ScheduleAssignment[];
}

export enum NotificationType {
  PROFILE_UPDATE = 'PROFILE_UPDATE',
  APPROVAL_NEEDED = 'APPROVAL_NEEDED',
  SCHEDULE_REMINDER = 'SCHEDULE_REMINDER',
  HEALTH_ALERT = 'HEALTH_ALERT',
  ALERT = 'ALERT'
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  relatedUrl?: string;
}
