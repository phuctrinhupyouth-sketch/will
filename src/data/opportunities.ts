import { colors } from '../theme/colors';

export type CategoryKey = 'intl' | 'school' | 'scholarship';

export interface Opportunity {
  id: string;
  catKey: CategoryKey;
  catLabel: string;
  catBg: string;
  catFg: string;
  title: string;
  org: string;
  days: number;
  match: number;
  trust: string;
  deadlineDate: string;
  blurb: string;
  benefits: string[];
  reqs: string[];
}

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'mext',
    catKey: 'intl',
    catLabel: '🇯🇵 NHẬT BẢN',
    catBg: colors.catIntlBg,
    catFg: colors.catIntlFg,
    title: 'Học bổng Chính phủ Nhật Bản (MEXT)',
    org: 'Đại sứ quán Nhật Bản · Bậc Đại học',
    days: 21,
    match: 94,
    trust: '1 bạn ở Sơn La đã đỗ 2021',
    deadlineDate: '29/07/2026',
    blurb:
      'Học bổng toàn phần của Chính phủ Nhật Bản cho sinh viên quốc tế theo học bậc đại học tại các trường hàng đầu Nhật Bản.',
    benefits: [
      'Miễn 100% học phí',
      'Vé máy bay khứ hồi Việt Nam – Nhật Bản',
      'Sinh hoạt phí ~117.000 JPY/tháng',
      '1 năm học tiếng Nhật dự bị',
    ],
    reqs: [
      'Tốt nghiệp THPT, sinh sau 02/04/2004',
      'Điểm trung bình từ khá trở lên',
      'Chứng chỉ tiếng Anh hoặc tiếng Nhật',
      'Bài luận & thư giới thiệu',
    ],
  },
  {
    id: 'sseayp',
    catKey: 'intl',
    catLabel: '🌏 GIAO LƯU',
    catBg: colors.catExchangeBg,
    catFg: colors.catExchangeFg,
    title: 'Tàu Thanh niên ĐNÁ & Nhật Bản (SSEAYP)',
    org: 'Trung ương Đoàn · 18–30 tuổi',
    days: 8,
    match: 91,
    trust: '2 cựu thành viên đang là Cố vấn',
    deadlineDate: '16/07/2026',
    blurb:
      'Chương trình giao lưu thanh niên trên con tàu đi qua nhiều nước Đông Nam Á và Nhật Bản, kéo dài khoảng 50 ngày.',
    benefits: [
      'Toàn bộ chi phí do Nhà nước tài trợ',
      'Giao lưu tại 5+ quốc gia',
      'Mạng lưới cựu thành viên toàn khu vực',
      'Chứng nhận của Trung ương Đoàn',
    ],
    reqs: [
      'Công dân Việt Nam 18–30 tuổi',
      'Tiếng Anh giao tiếp tốt',
      'Có thành tích hoạt động xã hội',
      'Sức khoẻ tốt',
    ],
  },
  {
    id: 'chuyen-dhsp',
    catKey: 'school',
    catLabel: '🎓 TRƯỜNG CHUYÊN',
    catBg: colors.catSchoolBg,
    catFg: colors.catSchoolFg,
    title: 'Học bổng THPT Chuyên ĐHSP Hà Nội',
    org: 'Trường ĐHSP Hà Nội · Lớp 10',
    days: 30,
    match: 88,
    trust: 'Chị Mai (Mộc Châu) đã đỗ',
    deadlineDate: '07/08/2026',
    blurb:
      'Suất tuyển & hỗ trợ cho học sinh lớp 9 xuất sắc thi đỗ vào Trường THPT Chuyên ĐHSP Hà Nội — một trong những trường chuyên hàng đầu.',
    benefits: ['Miễn / giảm học phí', 'Ưu tiên ký túc xá', 'Môi trường học thuật hàng đầu'],
    reqs: ['Học sinh lớp 9', 'Đạt giải HSG cấp tỉnh là lợi thế', 'Vượt qua kỳ thi tuyển sinh chuyên'],
  },
  {
    id: 'vinuni',
    catKey: 'scholarship',
    catLabel: '💰 HỌC BỔNG',
    catBg: colors.catScholarshipBg,
    catFg: colors.catScholarshipFg,
    title: 'Học bổng VinUni 3,5 tỷ VND',
    org: 'Trường ĐH VinUni · Đại học',
    days: 45,
    match: 90,
    trust: 'Anh Phúc (Sơn La) — toàn phần',
    deadlineDate: '22/08/2026',
    blurb:
      'Học bổng tài năng của Trường Đại học VinUni, trị giá tới 3,5 tỷ đồng cho toàn khoá học đại học.',
    benefits: [
      'Học bổng tới 100% (3,5 tỷ VND)',
      'Cơ hội trao đổi với Cornell & UPenn',
      'Hỗ trợ nghiên cứu & khởi nghiệp',
    ],
    reqs: [
      'Học sinh lớp 12 hoặc đã tốt nghiệp',
      'Thành tích học tập xuất sắc',
      'Chứng chỉ tiếng Anh quốc tế',
      'Vòng phỏng vấn tuyển sinh',
    ],
  },
  {
    id: 'trai-he-khoa-hoc',
    catKey: 'scholarship',
    catLabel: '🔬 TRẠI HÈ',
    catBg: colors.catCampBg,
    catFg: colors.catCampFg,
    title: 'Trại hè Khoa học Quốc gia 2026',
    org: 'Bộ GD&ĐT · Học sinh THPT',
    days: 12,
    match: 82,
    trust: 'Miễn phí toàn bộ chi phí',
    deadlineDate: '19/07/2026',
    blurb:
      'Trại hè khoa học quốc gia dành cho học sinh THPT yêu thích nghiên cứu — hoàn toàn miễn phí.',
    benefits: ['Miễn phí toàn bộ', 'Được hướng dẫn bởi các nhà khoa học', 'Cơ hội vào vòng thi quốc gia'],
    reqs: ['Học sinh THPT', 'Đam mê khoa học', 'Bài đăng ký ý tưởng ngắn'],
  },
];

export function deadlineChipColors(days: number): { bg: string; fg: string } {
  if (days <= 10) return { bg: colors.urgentRedBg, fg: colors.urgentRed };
  if (days <= 20) return { bg: colors.warningAmberBg, fg: colors.warningAmber };
  return { bg: colors.successGreenBg, fg: colors.tealDark };
}

export function matchColor(match: number): string {
  if (match >= 90) return colors.teal;
  if (match >= 85) return colors.blue;
  return colors.warningAmber;
}

export function reminderChipColors(days: number, threshold: number): { bg: string; fg: string } {
  return days <= threshold
    ? { bg: colors.successGreenBg, fg: colors.tealDark }
    : { bg: '#F1ECE4', fg: colors.textMuted2 };
}
