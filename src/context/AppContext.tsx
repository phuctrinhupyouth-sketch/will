import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

export interface Profile {
  name: string;
  province: string;
  age: string;
  grade: string;
  gradeOther: string;
  school: string;
  interests: string[];
  otherInterest: string;
  english: string;
  englishOther: string;
  finance: string;
  financeReason: string;
}

const emptyProfile: Profile = {
  name: '',
  province: '',
  age: '',
  grade: '',
  gradeOther: '',
  school: '',
  interests: [],
  otherInterest: '',
  english: '',
  englishOther: '',
  finance: '',
  financeReason: '',
};

export interface RoadmapStep {
  id: string;
  label: string;
  done: boolean;
}

const defaultRoadmap: RoadmapStep[] = [
  { id: 'goal', label: 'Chọn học bổng mục tiêu', done: true },
  { id: 'essay', label: 'Viết bài luận cá nhân', done: false },
  { id: 'ref', label: 'Xin thư giới thiệu từ thầy cô', done: false },
  { id: 'submit', label: 'Hoàn thiện & nộp hồ sơ', done: false },
];

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface MentorForm {
  submitted: boolean;
  name: string;
}

interface AppContextValue {
  onboarded: boolean;
  setOnboarded: (v: boolean) => void;
  obStep: number;
  setObStep: (n: number) => void;

  profile: Profile;
  setProfileField: <K extends keyof Profile>(key: K, value: Profile[K]) => void;
  toggleInterest: (key: string) => void;

  streak: number;

  roadmap: RoadmapStep[];
  toggleRoadmapStep: (id: string) => void;
  roadmapGoal: string;

  homeFilter: 'all' | 'scholarship' | 'intl' | 'school';
  setHomeFilter: (f: 'all' | 'scholarship' | 'intl' | 'school') => void;

  chatMessages: ChatMessage[];
  chatLoading: boolean;
  sendChat: (text: string) => void;
  seedChatIfEmpty: () => void;

  mapFilter: string;
  setMapFilter: (f: string) => void;
  mapProvince: string | null;
  setMapProvince: (p: string | null) => void;

  menteeState: Record<string, { sent: boolean; message: string }>;
  setMenteeMessage: (personId: string, msg: string) => void;
  sendMentee: (personId: string) => void;

  mentorForm: MentorForm;
  submitMentorForm: (name: string) => void;
  resetMentorForm: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const SUGGESTED_REPLIES: { match: RegExp; replies: string[] }[] = [
  {
    match: /(trung bình|không giỏi|kém|dốt|tự ti)/i,
    replies: [
      'Học lực trung bình không có nghĩa là hết cửa đâu bạn ơi. Rất nhiều học bổng, như học bổng vượt khó hay các chương trình trao đổi, nhìn vào câu chuyện và nỗ lực của bạn nhiều hơn là điểm số tuyệt đối. Bạn cứ bắt đầu bằng cách liệt kê 2-3 điều bạn tự hào nhất về bản thân, rồi mình cùng biến nó thành một bài luận thật thà và ấn tượng nhé. Nếu muốn nghe thêm động lực thật, bạn thử nhắn cho một anh chị cố vấn ở tab Mạng lưới xem, họ cũng từng nghĩ y như bạn đó.',
    ],
  },
  {
    match: /(bài luận|essay|viết)/i,
    replies: [
      'Bài luận nên bắt đầu từ một câu chuyện thật, nhỏ thôi cũng được — một khoảnh khắc bạn thay đổi cách nghĩ, hoặc vượt qua một khó khăn cụ thể. Đừng cố liệt kê hết thành tích, ban giám khảo muốn hiểu con người bạn hơn là một bản CV. Bạn thử viết nháp 1 đoạn mở đầu bằng một cảnh cụ thể, rồi mình đọc và góp ý thêm nhé. Một vài anh chị cố vấn trong tab Mạng lưới cũng rất giỏi khoản này, đừng ngại nhắn họ.',
    ],
  },
  {
    match: /(chuẩn bị|hồ sơ|cần gì|bắt đầu)/i,
    replies: [
      'Để chuẩn bị hồ sơ du học, bạn có thể chia nhỏ thành vài việc: xác định 1-2 chương trình phù hợp nhất, xin bảng điểm và giấy tờ tuỳ thân, viết bài luận, và xin thư giới thiệu từ thầy cô sớm vì bước này thường mất thời gian. Không cần làm hết trong một ngày đâu, mỗi tuần hoàn thành một việc nhỏ là được rồi. Bạn xem thử lộ trình ở tab Khám phá, mình đã gợi ý sẵn từng bước cho bạn đó.',
    ],
  },
];

const DEFAULT_REPLIES = [
  'Cảm ơn bạn đã chia sẻ. Mình nghĩ bước đầu tiên là cứ chọn một cơ hội bạn thấy hứng thú nhất ở tab Khám phá, rồi đọc kỹ phần điều kiện — thường sẽ dễ hơn bạn tưởng. Bạn không cần phải giỏi nhất, chỉ cần bắt đầu thôi. Nếu muốn nói chuyện với người thật đã từng trải qua chuyện này, tab Mạng lưới có rất nhiều anh chị sẵn sàng lắng nghe đó.',
  'Mình hiểu cảm giác mông lung này lắm. Bạn thử trả lời 3 câu hỏi nhỏ nhé: bạn thích lĩnh vực gì, bạn muốn học ở đâu, và bạn có thể dành bao nhiêu thời gian mỗi tuần để chuẩn bị. Từ đó mình có thể gợi ý hướng đi cụ thể hơn cho bạn. Đừng lo, từng bước nhỏ một, ai cũng bắt đầu từ số 0 cả.',
];

function generateOwlReply(userText: string): string {
  for (const rule of SUGGESTED_REPLIES) {
    if (rule.match.test(userText)) {
      return rule.replies[Math.floor(Math.random() * rule.replies.length)];
    }
  }
  return DEFAULT_REPLIES[Math.floor(Math.random() * DEFAULT_REPLIES.length)];
}

const GREETING =
  'Chào bạn, mình là Owl — cố vấn AI của LearnBridge 🦉 Bạn đang cảm thấy hơi mông lung, hay lo mình chưa đủ giỏi? Đừng ngại nhé — cứ hỏi mình bất cứ điều gì về học bổng, hồ sơ hay chuyện học, mình ở đây cùng bạn.';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [onboarded, setOnboarded] = useState(false);
  const [obStep, setObStep] = useState(0);
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [roadmap, setRoadmap] = useState<RoadmapStep[]>(defaultRoadmap);
  const [homeFilter, setHomeFilter] = useState<'all' | 'scholarship' | 'intl' | 'school'>('all');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [mapFilter, setMapFilter] = useState('all');
  const [mapProvince, setMapProvince] = useState<string | null>(null);
  const [menteeState, setMenteeState] = useState<Record<string, { sent: boolean; message: string }>>({});
  const [mentorForm, setMentorFormState] = useState<MentorForm>({ submitted: false, name: '' });

  const setProfileField = useCallback(<K extends keyof Profile>(key: K, value: Profile[K]) => {
    setProfile((p) => ({ ...p, [key]: value }));
  }, []);

  const toggleInterest = useCallback((key: string) => {
    setProfile((p) => {
      const has = p.interests.includes(key);
      return { ...p, interests: has ? p.interests.filter((x) => x !== key) : [...p.interests, key] };
    });
  }, []);

  const toggleRoadmapStep = useCallback((id: string) => {
    setRoadmap((rm) => rm.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));
  }, []);

  const seedChatIfEmpty = useCallback(() => {
    setChatMessages((msgs) => (msgs.length ? msgs : [{ role: 'assistant', content: GREETING }]));
  }, []);

  const sendChat = useCallback((text: string) => {
    const q = text.trim();
    if (!q) return;
    setChatMessages((msgs) => [...msgs, { role: 'user', content: q }]);
    setChatLoading(true);
    // NOTE: production should proxy this through a backend that calls the LLM
    // (see design handoff README, "AI Chat — API integration detail").
    // This client-side simulated reply stands in for that backend call.
    setTimeout(() => {
      const reply = generateOwlReply(q);
      setChatMessages((msgs) => [...msgs, { role: 'assistant', content: reply }]);
      setChatLoading(false);
    }, 900 + Math.random() * 500);
  }, []);

  const setMenteeMessage = useCallback((personId: string, msg: string) => {
    setMenteeState((s) => ({ ...s, [personId]: { sent: s[personId]?.sent ?? false, message: msg } }));
  }, []);

  const sendMentee = useCallback((personId: string) => {
    setMenteeState((s) => ({ ...s, [personId]: { sent: true, message: s[personId]?.message ?? '' } }));
  }, []);

  const submitMentorForm = useCallback((name: string) => {
    const last = name.trim().split(/\s+/).slice(-1)[0] || name.trim();
    setMentorFormState({ submitted: true, name: last });
  }, []);

  const resetMentorForm = useCallback(() => {
    setMentorFormState({ submitted: false, name: '' });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      onboarded,
      setOnboarded,
      obStep,
      setObStep,
      profile,
      setProfileField,
      toggleInterest,
      streak: 3,
      roadmap,
      toggleRoadmapStep,
      roadmapGoal: 'Học bổng MEXT · Nhật Bản',
      homeFilter,
      setHomeFilter,
      chatMessages,
      chatLoading,
      sendChat,
      seedChatIfEmpty,
      mapFilter,
      setMapFilter,
      mapProvince,
      setMapProvince,
      menteeState,
      setMenteeMessage,
      sendMentee,
      mentorForm,
      submitMentorForm,
      resetMentorForm,
    }),
    [
      onboarded, obStep, profile, setProfileField, toggleInterest, roadmap, toggleRoadmapStep,
      homeFilter, chatMessages, chatLoading, sendChat, seedChatIfEmpty, mapFilter, mapProvince,
      menteeState, setMenteeMessage, sendMentee, mentorForm, submitMentorForm, resetMentorForm,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
