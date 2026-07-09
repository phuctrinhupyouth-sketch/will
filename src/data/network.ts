import { colors } from '../theme/colors';

export type PersonRole = 'alumni' | 'mentor' | 'student';
export type PersonType = 'scholarship' | 'school' | 'study';
export type FieldKey = 'edu' | 'eng' | 'med' | 'biz';

export interface Person {
  id: string;
  initial: string;
  color: string;
  name: string;
  province: string;
  dest: string;
  field: string;
  fieldKey: FieldKey;
  type: PersonType;
  role: PersonRole;
  mentor: boolean;
  year: string;
  quote: string;
  avatar: string;
  journey: { icon: string; label: string }[];
  /** Position on the network graph canvas, percentage coordinates. */
  node: { left: number; top: number };
}

export const PEOPLE: Person[] = [
  {
    id: 'mai', initial: 'M', color: colors.teal, name: 'Nguyễn Thị Mai',
    province: 'Sơn La', dest: 'Chuyên ĐHSP Hà Nội', field: 'Sư phạm Toán', fieldKey: 'edu',
    type: 'school', role: 'alumni', mentor: true, year: '2021', avatar: '👩🏻‍🏫',
    quote: 'Mình từng nghĩ trường chuyên chỉ dành cho học sinh thành phố. Hoá ra không phải.',
    journey: [
      { icon: '🏡', label: 'Bản Áng, Mộc Châu — Sơn La' },
      { icon: '📚', label: 'Ôn thi cùng cố vấn LearnBridge' },
      { icon: '🎓', label: 'Đỗ Chuyên ĐHSP Hà Nội, 2021' },
      { icon: '🤝', label: 'Giờ quay lại làm cố vấn' },
    ],
    node: { left: 28, top: 23 },
  },
  {
    id: 'thanh', initial: 'T', color: colors.blue, name: 'Lò Văn Thành',
    province: 'Sơn La', dest: 'MEXT · Tokyo', field: 'Kỹ thuật cơ khí', fieldKey: 'eng',
    type: 'study', role: 'alumni', mentor: true, year: '2022', avatar: '👨🏻‍🔧',
    quote: 'Không ai trong bản mình từng đi du học. Giờ mình đang học ở Nhật.',
    journey: [
      { icon: '🏡', label: 'Sông Mã — Sơn La' },
      { icon: '🌐', label: 'Tự học tiếng Nhật 2 năm' },
      { icon: '✈️', label: 'Học bổng MEXT toàn phần, 2022' },
      { icon: '🏫', label: 'ĐH Tokyo, ngành cơ khí' },
    ],
    node: { left: 50, top: 10 },
  },
  {
    id: 'sua', initial: 'S', color: '#E8481F', name: 'Vàng Thị Sua',
    province: 'Điện Biên', dest: 'Y Hà Nội (học bổng)', field: 'Y đa khoa', fieldKey: 'med',
    type: 'scholarship', role: 'alumni', mentor: false, year: '2023', avatar: '👩🏻‍⚕️',
    quote: 'Mình muốn về làm bác sĩ ở chính bản làng của mình.',
    journey: [
      { icon: '🏡', label: 'Tủa Chùa — Điện Biên' },
      { icon: '💉', label: 'Học bổng vượt khó ngành Y' },
      { icon: '🎓', label: 'ĐH Y Hà Nội, 2023' },
    ],
    node: { left: 13, top: 33 },
  },
  {
    id: 'duc', initial: 'Đ', color: colors.purple, name: 'Nguyễn Minh Đức',
    province: 'Nghệ An', dest: 'NUS Singapore', field: 'Kinh tế', fieldKey: 'biz',
    type: 'study', role: 'mentor', mentor: true, year: '2020', avatar: '👨🏻‍💼',
    quote: 'Từ trường huyện tới NUS. Cái mình thiếu hồi đó chỉ là một người chỉ đường.',
    journey: [
      { icon: '🏡', label: 'Đô Lương — Nghệ An' },
      { icon: '🏆', label: 'Giải Toán cấp tỉnh' },
      { icon: '✈️', label: 'Học bổng ASEAN, NUS' },
      { icon: '🤝', label: 'Cố vấn 12 bạn trên app' },
    ],
    node: { left: 72, top: 21 },
  },
  {
    id: 'vy', initial: 'V', color: '#F0A93C', name: 'Trần Thảo Vy',
    province: 'TP. Hồ Chí Minh', dest: 'Fulbright University', field: 'Chính sách công', fieldKey: 'biz',
    type: 'scholarship', role: 'mentor', mentor: true, year: '2021', avatar: '👩🏻‍💼',
    quote: 'Học bổng không chỉ dành cho người giỏi nhất — mà cho người kể được câu chuyện của mình.',
    journey: [
      { icon: '🏡', label: 'Quận 8 — TP.HCM' },
      { icon: '✍️', label: 'Viết luận cùng mentor' },
      { icon: '🎓', label: 'Fulbright toàn phần' },
      { icon: '🤝', label: 'Đang cố vấn viết luận' },
    ],
    node: { left: 81, top: 47 },
  },
  {
    id: 'pa', initial: 'P', color: colors.blue, name: 'Hồ Văn Pả',
    province: 'Quảng Trị', dest: 'Đang apply · Bách Khoa ĐN', field: 'Kỹ thuật điện', fieldKey: 'eng',
    type: 'school', role: 'student', mentor: false, year: '2025', avatar: '🧑🏻‍🎓',
    quote: 'Mình là người đầu tiên trong nhà học hết lớp 12. Đang cố thêm một bước nữa.',
    journey: [
      { icon: '🏡', label: 'Hướng Hoá — Quảng Trị' },
      { icon: '📝', label: 'Đang ôn thi ĐH Bách Khoa Đà Nẵng' },
      { icon: '⏳', label: 'Nộp hồ sơ tháng 6/2026' },
    ],
    node: { left: 89, top: 29 },
  },
  {
    id: 'cha', initial: 'C', color: colors.teal, name: 'Sùng Mí Cha',
    province: 'Hà Giang', dest: 'Đang apply · học bổng ASEAN', field: 'Công nghệ thông tin', fieldKey: 'eng',
    type: 'study', role: 'student', mentor: false, year: '2025', avatar: '👨🏻‍💻',
    quote: 'Sóng điện thoại ở bản yếu, nhưng ước mơ thì không.',
    journey: [
      { icon: '🏡', label: 'Đồng Văn — Hà Giang' },
      { icon: '💻', label: 'Tự học lập trình' },
      { icon: '⏳', label: 'Đang chuẩn bị hồ sơ ASEAN' },
    ],
    node: { left: 87, top: 66 },
  },
  {
    id: 'nam', initial: 'N', color: '#E8481F', name: 'Lê Hoàng Nam',
    province: 'Cần Thơ', dest: 'Y Dược TP.HCM (học bổng)', field: 'Dược học', fieldKey: 'med',
    type: 'scholarship', role: 'alumni', mentor: true, year: '2022', avatar: '👨🏻‍⚕️',
    quote: 'Con nhà làm ruộng vẫn có thể mặc áo blouse.',
    journey: [
      { icon: '🏡', label: 'Thới Lai — Cần Thơ' },
      { icon: '💊', label: 'Học bổng ngành Dược' },
      { icon: '🎓', label: 'ĐH Y Dược TP.HCM' },
      { icon: '🤝', label: 'Cố vấn khối ngành sức khoẻ' },
    ],
    node: { left: 70, top: 79 },
  },
  {
    id: 'ha', initial: 'H', color: colors.purple, name: 'Phạm Thu Hà',
    province: 'Thanh Hóa', dest: 'RMIT (học bổng)', field: 'Truyền thông', fieldKey: 'biz',
    type: 'scholarship', role: 'alumni', mentor: true, year: '2021', avatar: '👩🏻‍💻',
    quote: 'Chuyên Lam Sơn dạy mình học. LearnBridge dạy mình dám nộp đơn.',
    journey: [
      { icon: '🏡', label: 'TP. Thanh Hoá' },
      { icon: '🎓', label: 'Chuyên Lam Sơn' },
      { icon: '🏙️', label: 'Học bổng RMIT' },
      { icon: '🤝', label: 'Cố vấn học bổng trong nước' },
    ],
    node: { left: 27, top: 79 },
  },
  {
    id: 'nhi', initial: 'H', color: '#F0A93C', name: "K'Sor H'Nhi",
    province: 'Gia Lai', dest: 'Sư phạm Huế', field: 'Sư phạm Tiểu học', fieldKey: 'edu',
    type: 'school', role: 'alumni', mentor: false, year: '2023', avatar: '👩🏻‍🏫',
    quote: 'Mình học sư phạm để về dạy chính những đứa trẻ như mình ngày xưa.',
    journey: [
      { icon: '🏡', label: 'Chư Sê — Gia Lai' },
      { icon: '📚', label: 'Học bổng dân tộc thiểu số' },
      { icon: '🎓', label: 'ĐH Sư phạm Huế' },
    ],
    node: { left: 50, top: 91 },
  },
  {
    id: 'long', initial: 'L', color: colors.blue, name: 'Đặng Văn Long',
    province: 'Lào Cai', dest: 'Học bổng Hàn Quốc', field: 'Kỹ thuật ô tô', fieldKey: 'eng',
    type: 'study', role: 'mentor', mentor: true, year: '2019', avatar: '👨🏻‍🔧',
    quote: 'Mình đi trước, nên mình biết chỗ nào dễ vấp. Để mình đỡ em một tay.',
    journey: [
      { icon: '🏡', label: 'Sa Pa — Lào Cai' },
      { icon: '✈️', label: 'Học bổng GKS, Hàn Quốc' },
      { icon: '🏭', label: 'Kỹ sư tại Hyundai' },
      { icon: '🤝', label: 'Cố vấn du học Hàn' },
    ],
    node: { left: 19, top: 52 },
  },
  {
    id: 'linh', initial: 'L', color: colors.teal, name: 'Nguyễn Thị Linh',
    province: 'Cà Mau', dest: 'Đang apply · trường chuyên', field: 'Chuyên Văn', fieldKey: 'edu',
    type: 'school', role: 'student', mentor: false, year: '2026', avatar: '👩🏻‍🎓',
    quote: 'Nhà mình ở cuối bản đồ đất nước. Nhưng mình muốn đi thật xa.',
    journey: [
      { icon: '🏡', label: 'Ngọc Hiển — Cà Mau' },
      { icon: '✍️', label: 'Ôn thi chuyên Văn' },
      { icon: '⏳', label: 'Thi tuyển tháng 5/2026' },
    ],
    node: { left: 12, top: 68 },
  },
];

export const ROLE_META: Record<PersonRole, { label: string; bg: string; fg: string; icon: string }> = {
  alumni: { label: 'Alumni', bg: colors.purpleBgTint, fg: colors.purple, icon: '💫' },
  mentor: { label: 'Cố vấn', bg: colors.successGreenBg, fg: colors.tealDark, icon: '🤝' },
  student: { label: 'Đang apply', bg: '#FFF1E9', fg: colors.orangeDark, icon: '🌱' },
};

export const NETWORK_EDGES: [string, string][] = [
  ['em', 'mai'], ['em', 'duc'], ['em', 'vy'], ['em', 'nam'], ['em', 'ha'], ['em', 'long'], ['em', 'pa'], ['em', 'cha'],
  ['mai', 'thanh'], ['mai', 'sua'], ['long', 'sua'], ['long', 'linh'], ['ha', 'linh'], ['ha', 'nhi'],
  ['duc', 'pa'], ['duc', 'thanh'], ['vy', 'pa'], ['vy', 'cha'], ['nam', 'cha'], ['nam', 'nhi'],
];

export function normalizeProvince(p: string): string {
  return (p || '').replace(/^TP\.\s*/, '').trim();
}

export type NetworkFilterKey =
  | 'all' | 'mine' | 'scholarship' | 'school' | 'study' | 'med' | 'eng' | 'biz' | 'edu';

export const NETWORK_FILTER_CHIPS: { key: NetworkFilterKey; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'mine', label: '📍 Cùng tỉnh em' },
  { key: 'scholarship', label: '💰 Học bổng' },
  { key: 'school', label: '🎓 Trường chuyên' },
  { key: 'study', label: '✈️ Du học' },
  { key: 'med', label: 'Y – Dược' },
  { key: 'eng', label: 'Kỹ thuật' },
  { key: 'biz', label: 'Kinh tế' },
  { key: 'edu', label: 'Sư phạm' },
];

export function personMatchesFilter(p: Person, filter: NetworkFilterKey, myProvince: string): boolean {
  if (filter === 'all') return true;
  if (filter === 'mine') return !!myProvince && normalizeProvince(p.province) === normalizeProvince(myProvince);
  if (filter === 'scholarship' || filter === 'school' || filter === 'study') return p.type === filter;
  return p.fieldKey === filter;
}
