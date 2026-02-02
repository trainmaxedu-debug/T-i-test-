
import { 
  ProfileType, 
  Stage, 
  Status, 
  AssessmentType, 
  AssessmentRank, 
  TreatmentType, 
  TreatmentStatus, 
  TrainingType, 
  TrainingStatus,
  CounselingType,
  ParticipationStatus,
  LaborActivityType,
  LaborStatus,
  ScheduleType,
  ScheduleStatus,
  ViolationType
} from './types';

export const PROFILE_TYPE_LABELS = {
  [ProfileType.BAT_BUOC]: 'Cai nghiện bắt buộc',
  [ProfileType.TU_NGUYEN]: 'Cai nghiện tự nguyện',
  [ProfileType.TAM_GIU_XET_NGHIEM]: 'Tạm giữ xét nghiệm',
  [ProfileType.LUU_TRU_TAM_THOI]: 'Lưu trú tạm thời',
};

export const STAGE_LABELS = {
  [Stage.TIEP_NHAN_PHAN_LOAI]: 'Tiếp nhận, phân loại',
  [Stage.DIEU_TRI_Y_TE]: 'Điều trị cắt cơn, giải độc, y tế',
  [Stage.GIAO_DUC_PHUC_HOI]: 'Giáo dục, tư vấn phục hồi',
  [Stage.LAO_DONG_HOC_NGHE]: 'Lao động trị liệu, học nghề',
  [Stage.CHUAN_BI_REINTEGRATION]: 'Chuẩn bị tái hòa nhập cộng đồng',
};

export const STAGE_COLORS = {
  [Stage.TIEP_NHAN_PHAN_LOAI]: '#3b82f6', // Blue
  [Stage.DIEU_TRI_Y_TE]: '#f43f5e', // Rose
  [Stage.GIAO_DUC_PHUC_HOI]: '#8b5cf6', // Violet
  [Stage.LAO_DONG_HOC_NGHE]: '#f59e0b', // Amber
  [Stage.CHUAN_BI_REINTEGRATION]: '#10b981', // Emerald
};

export const VIOLATION_TYPE_LABELS = {
  [ViolationType.BO_HOC]: 'Bỏ học, vắng mặt không phép',
  [ViolationType.VI_PHAM_LAO_DONG]: 'Vi phạm quy trình lao động',
  // Fix: Changed VI_PHAM_HANH_VI to VI_PHAM_HAN_VI to match enum definition in types.ts
  [ViolationType.VI_PHAM_HAN_VI]: 'Gây gổ, mất đoàn kết',
  [ViolationType.SU_DUNG_TRAI_PHEP]: 'Sử dụng chất cấm trong cơ sở',
  [ViolationType.KHAC]: 'Vi phạm nội quy khác'
};

export const STATUS_COLORS = {
  [Status.CHO_DUYET]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [Status.DANG_DUYET]: 'bg-blue-100 text-blue-800 border-blue-200',
  [Status.DA_DUYET]: 'bg-green-100 text-green-800 border-green-200',
  [Status.HOAN_THANH]: 'bg-purple-100 text-purple-800 border-purple-200',
  [Status.TU_CHOI]: 'bg-red-100 text-red-800 border-red-200',
  [Status.DRAFT]: 'bg-gray-100 text-gray-800 border-gray-200',
};

export const ASSESSMENT_TYPE_LABELS = {
  [AssessmentType.BAN_DAU]: 'Đánh giá ban đầu',
  [AssessmentType.DINH_KY]: 'Đánh giá định kỳ',
  [AssessmentType.TUAN_THU]: 'Tuân thủ hàng ngày',
  [AssessmentType.CUOI_KHOA]: 'Đánh giá cuối khóa',
  [AssessmentType.CHUYEN_GIAI_DOAN]: 'Chuyển giai đoạn'
};

export const ASSESSMENT_RANK_LABELS = {
  [AssessmentRank.XUAT_SAC]: 'Xuất sắc',
  [AssessmentRank.TOT]: 'Tốt',
  [AssessmentRank.KHA]: 'Khá',
  [AssessmentRank.TRUNG_BINH]: 'Trung bình',
  [AssessmentRank.YEU]: 'Yếu',
  [AssessmentRank.KEM]: 'Kém'
};

export const ASSESSMENT_RANK_COLORS = {
  [AssessmentRank.XUAT_SAC]: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  [AssessmentRank.TOT]: 'bg-blue-100 text-blue-800 border-blue-200',
  [AssessmentRank.KHA]: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  [AssessmentRank.TRUNG_BINH]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [AssessmentRank.YEU]: 'bg-orange-100 text-orange-800 border-orange-200',
  [AssessmentRank.KEM]: 'bg-red-100 text-red-800 border-red-200'
};

export const TREATMENT_TYPE_LABELS = {
  [TreatmentType.NOI_TRU]: 'Điều trị nội trú',
  [TreatmentType.NGOAI_TRU]: 'Điều trị ngoại trú',
  [TreatmentType.CAT_CON]: 'Cắt cơn, giải độc',
  [TreatmentType.GIAI_DOC]: 'Giải độc cơ thể',
  [TreatmentType.DIEU_TRI_THAY_THE]: 'Điều trị thay thế (Methadone)'
};

export const TREATMENT_STATUS_LABELS = {
  [TreatmentStatus.DANG_DIEU_TRI]: 'Đang điều trị',
  [TreatmentStatus.TAM_DUNG]: 'Tạm dừng',
  [TreatmentStatus.HOAN_THANH]: 'Hoàn thành',
  [TreatmentStatus.TU_CHOI]: 'Từ chối',
  [TreatmentStatus.CHUYEN_VIEN]: 'Chuyển tuyến'
};

export const TREATMENT_STATUS_COLORS = {
  [TreatmentStatus.DANG_DIEU_TRI]: 'bg-blue-100 text-blue-800 border-blue-200',
  [TreatmentStatus.TAM_DUNG]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [TreatmentStatus.HOAN_THANH]: 'bg-green-100 text-green-800 border-green-200',
  [TreatmentStatus.TU_CHOI]: 'bg-red-100 text-red-800 border-red-200',
  [TreatmentStatus.CHUYEN_VIEN]: 'bg-purple-100 text-purple-800 border-purple-200'
};

export const TRAINING_TYPE_LABELS = {
  [TrainingType.CHAN_NUOI]: 'Chăn nuôi',
  [TrainingType.TRONG_TROT]: 'Trồng trọt',
  [TrainingType.GOM]: 'Gốm sứ',
  [TrainingType.MOC]: 'Nghề mộc',
  [TrainingType.XAY_DUNG]: 'Xây dựng',
  [TrainingType.CO_KHI]: 'Cơ khí',
  [TrainingType.AN_UONG_KHACH_SAN]: 'Nấu ăn / Khách sạn',
  [TrainingType.DIEN]: 'Điện dân dụng',
  [TrainingType.SUA_CHUA_O_TO_XE_MAY]: 'Sửa chữa ô tô/xe máy',
  [TrainingType.KHAC]: 'Nghề khác'
};

export const TRAINING_STATUS_LABELS = {
  [TrainingStatus.CHO_DANG_KY]: 'Chờ đăng ký',
  [TrainingStatus.DANG_HOC]: 'Đang học',
  [TrainingStatus.HOAN_THANH]: 'Hoàn thành',
  [TrainingStatus.BO_HOC]: 'Bỏ học',
  [TrainingStatus.KHEN_THUONG]: 'Khen thưởng',
  [TrainingStatus.KY_LUAT]: 'Kỷ luật'
};

export const TRAINING_STATUS_COLORS = {
  [TrainingStatus.CHO_DANG_KY]: 'bg-slate-100 text-slate-700 border-slate-200',
  [TrainingStatus.DANG_HOC]: 'bg-blue-100 text-blue-700 border-blue-200',
  [TrainingStatus.HOAN_THANH]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [TrainingStatus.BO_HOC]: 'bg-red-100 text-red-700 border-red-200',
  [TrainingStatus.KHEN_THUONG]: 'bg-purple-100 text-purple-700 border-purple-200',
  [TrainingStatus.KY_LUAT]: 'bg-orange-100 text-orange-700 border-orange-200'
};

export const COUNSELING_TYPE_LABELS = {
  [CounselingType.HOC_NOI_QUY]: 'Học tập nội quy',
  [CounselingType.CHINH_TRI_PHAP_LUAT]: 'Chính trị, pháp luật',
  [CounselingType.BO_TUC_VAN_HOA]: 'Bổ túc văn hóa',
  [CounselingType.KY_NANG_SONG]: 'Kỹ năng sống',
  [CounselingType.TU_VAN_CA_NHAN]: 'Tư vấn cá nhân',
  [CounselingType.TU_VAN_NHOM]: 'Tư vấn nhóm',
  [CounselingType.VAN_HOA_THE_THAO]: 'Vanhóa, thể thao',
  [CounselingType.CHUYEN_DE_KHAC]: 'Chuyên đề khác'
};

export const PARTICIPATION_STATUS_LABELS = {
  [ParticipationStatus.CHO_THAM_GIA]: 'Chờ tham gia',
  [ParticipationStatus.DANG_THAM_GIA]: 'Đang tham gia',
  [ParticipationStatus.HOAN_THANH]: 'Hoàn thành',
  [ParticipationStatus.BO_HOC]: 'Bỏ học',
  [ParticipationStatus.KHEN_THUONG]: 'Khen thưởng',
  [ParticipationStatus.KY_LUAT]: 'Kỷ luật'
};

export const PARTICIPATION_STATUS_COLORS = {
  [ParticipationStatus.CHO_THAM_GIA]: 'bg-slate-100 text-slate-700 border-slate-200',
  [ParticipationStatus.DANG_THAM_GIA]: 'bg-blue-100 text-blue-700 border-blue-200',
  [ParticipationStatus.HOAN_THANH]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [ParticipationStatus.BO_HOC]: 'bg-red-100 text-red-700 border-red-200',
  [ParticipationStatus.KHEN_THUONG]: 'bg-purple-100 text-purple-700 border-purple-200',
  [ParticipationStatus.KY_LUAT]: 'bg-orange-100 text-orange-700 border-orange-200'
};

export const LABOR_ACTIVITY_TYPE_LABELS = {
  [LaborActivityType.TRONG_TROT]: 'Trồng trọt',
  [LaborActivityType.CHAN_NUOI]: 'Chăn nuôi',
  [LaborActivityType.THU_CONG]: 'Sản xuất thủ công',
  [LaborActivityType.VE_SINH_CO_SO]: 'Vệ sinh môi trường',
  [LaborActivityType.SAN_XUAT_NHO]: 'Sản xuất nhỏ',
  [LaborActivityType.KHAC]: 'Hoạt động khác'
};

export const LABOR_STATUS_LABELS = {
  [LaborStatus.CHO_PHE_DUYET]: 'Chờ phê duyệt',
  [LaborStatus.DANG_THAM_GIA]: 'Đang tham gia',
  [LaborStatus.HOAN_THANH]: 'Hoàn thành',
  [LaborStatus.TAM_DUNG]: 'Tạm dừng',
  [LaborStatus.KY_LUAT]: 'Kỷ luật',
  [LaborStatus.KHEN_THUONG]: 'Khen thưởng'
};

export const LABOR_STATUS_COLORS = {
  [LaborStatus.CHO_PHE_DUYET]: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  [LaborStatus.DANG_THAM_GIA]: 'bg-blue-100 text-blue-700 border-blue-200',
  [LaborStatus.HOAN_THANH]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [LaborStatus.TAM_DUNG]: 'bg-slate-100 text-slate-600 border-slate-200',
  [LaborStatus.KY_LUAT]: 'bg-red-100 text-red-700 border-red-200',
  [LaborStatus.KHEN_THUONG]: 'bg-purple-100 text-purple-700 border-purple-200'
};

export const SCHEDULE_TYPE_LABELS = {
  [ScheduleType.LAO_DONG_TRI_LIEU]: 'Lao động trị liệu',
  [ScheduleType.DAO_TAO_NGHE]: 'Đào tạo nghề',
  [ScheduleType.GIAO_DUC_TU_VAN]: 'Giáo dục & Tư vấn',
  [ScheduleType.Y_TE_KHAM_CHUA]: 'Y tế & Khám chữa',
  [ScheduleType.SINH_HOAT_CHUNG]: 'Sinh hoạt tập thể',
  [ScheduleType.SU_KIEN_DAC_BIET]: 'Sự kiện đặc biệt',
  [ScheduleType.KHAC]: 'Công tác khác'
};

export const SCHEDULE_STATUS_LABELS = {
  [ScheduleStatus.DRAFT]: 'Bản nháp',
  [ScheduleStatus.PHE_DUYET]: 'Đã phê duyệt',
  [ScheduleStatus.HOAN_THANH]: 'Hoàn thành',
  [ScheduleStatus.HUY]: 'Đã hủy'
};

export const SCHEDULE_TYPE_COLORS = {
  [ScheduleType.LAO_DONG_TRI_LIEU]: 'bg-orange-100 text-orange-700 border-orange-200',
  [ScheduleType.DAO_TAO_NGHE]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  [ScheduleType.GIAO_DUC_TU_VAN]: 'bg-violet-100 text-violet-700 border-violet-200',
  [ScheduleType.Y_TE_KHAM_CHUA]: 'bg-rose-100 text-rose-700 border-rose-200',
  [ScheduleType.SINH_HOAT_CHUNG]: 'bg-blue-100 text-blue-700 border-blue-200',
  [ScheduleType.SU_KIEN_DAC_BIET]: 'bg-amber-100 text-amber-700 border-amber-200',
  [ScheduleType.KHAC]: 'bg-slate-100 text-slate-700 border-slate-200',
};

export const DIAGNOSTIC_CRITERIA = [
  { id: 'criteria1', label: 'Ham muốn mạnh (thèm muốn khó cưỡng)' },
  { id: 'criteria2', label: 'Khó khăn trong việc kiểm soát (bắt đầu, kết thúc, liều lượng)' },
  { id: 'criteria3', label: 'Dung nạp (tăng liều để đạt hiệu quả)' },
  { id: 'criteria4', label: 'Thờơ với các sở thích khác, dành nhiều thời gian tìm/sử dụng' },
  { id: 'criteria5', label: 'Tiếp tục sử dụng dù biết hậu quả hại (sức khỏe, công việc)' },
  { id: 'criteria6', label: 'Hội chứng cai (biểu hiện khi ngừng hoặc giảm liều)' }
];

export const ETHNIC_GROUPS = ['Kinh', 'Tày', 'Thái', 'Mường', 'Khơ Me', 'H\'Mông', 'Nùng', 'Hoa', 'Dao', 'Gia Rai', 'Ê Đê', 'Ba Na', 'Sán Chay', 'Chăm', 'Kơ Ho', 'Xơ Đăng', 'Sán Dìu', 'Hrê', 'Mnông', 'Raglay', 'Xtiêng', 'Bru-Vân Kiều', 'Thổ', 'Giáy', 'Cơ Tu', 'Giẻ Triêng', 'Mạ', 'Khơ Mú', 'Co', 'Tà Ôi', 'Chơ Ro', 'Kháng', 'Xinh Mun', 'Hà Nhì', 'Chu Ru', 'Lào', 'La Chí', 'La Ha', 'Phù Lá', 'La Hủ', 'Lự', 'Lô Lô', 'Chứt', 'Mảng', 'Pà Thẻn', 'Cơ Lao', 'Cống', 'Bố Y', 'Si La', 'Pu Péo', 'Brâu', 'Ơ Đu', 'Rơ Măm'];
export const BLOOD_TYPES = ['A', 'B', 'AB', 'O', 'Chưa xác định'];
export const MARITAL_STATUSES = ['Độc thân', 'Đã kết hôn', 'Ly hôn', 'Góa'];
export const EDUCATION_LEVELS = ['Chưa qua đào tạo', 'Biết chữ', 'Tiểu học (Cấp 1)', 'THCS (Cấp 2)', 'THPT (Cấp 3)', 'Trung cấp', 'Cao đẳng', 'Đại học', 'Sau đại học'];
export const RELIGIONS = ['Không', 'Phật giáo', 'Công giáo', 'Tin lành', 'Cao đài', 'Hòa hảo', 'Hồi giáo', 'Khác'];
export const NATIONALITIES = ['Việt Nam', 'Lào', 'Campuchia', 'Trung Quốc', 'Thái Lan', 'Khác'];
