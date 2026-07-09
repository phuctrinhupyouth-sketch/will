import React, { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  /** True once persisted state has been loaded from disk (or determined absent). */
  hydrated: boolean;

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
    match: /(xin chào|chào owl|hello|hi owl)/i,
    replies: [
      'Chào bạn! Rất vui vì bạn ghé qua nói chuyện với mình. Bạn đang tìm học bổng, muốn hỏi về trường chuyên, du học, hay chỉ đơn giản là đang mông lung chưa biết bắt đầu từ đâu? Cứ kể mình nghe nhé, mình sẽ cùng bạn tìm hướng đi.',
    ],
  },
  {
    match: /(cảm ơn|thank)/i,
    replies: [
      'Không có gì đâu, mình luôn ở đây mà. Nếu sau này có thắc mắc gì mới, cứ quay lại hỏi mình bất cứ lúc nào nhé. Chúc bạn tự tin tiến từng bước một!',
    ],
  },
  {
    match: /(trung bình|không giỏi|kém|dốt|tự ti|sợ|lo lắng|áp lực)/i,
    replies: [
      'Học lực trung bình không có nghĩa là hết cửa đâu bạn ơi. Rất nhiều học bổng, như học bổng vượt khó hay các chương trình trao đổi, nhìn vào câu chuyện và nỗ lực của bạn nhiều hơn là điểm số tuyệt đối. Bạn cứ bắt đầu bằng cách liệt kê 2-3 điều bạn tự hào nhất về bản thân, rồi mình cùng biến nó thành một bài luận thật thà và ấn tượng nhé. Nếu muốn nghe thêm động lực thật, bạn thử nhắn cho một anh chị cố vấn ở tab Mạng lưới xem, họ cũng từng nghĩ y như bạn đó.',
      'Ai cũng từng lo mình chưa đủ giỏi cả, kể cả những anh chị đã đỗ học bổng lớn trong tab Mạng lưới — bạn đọc câu chuyện của họ sẽ thấy nhiều người xuất phát y như bạn bây giờ. Áp lực là bình thường, nhưng đừng để nó cản bạn thử. Mình gợi ý bạn chọn một cơ hội nhỏ, vừa sức trước, để có trải nghiệm nộp hồ sơ rồi tự tin hơn cho những lần sau.',
    ],
  },
  {
    match: /(bài luận|essay|viết)/i,
    replies: [
      'Bài luận nên bắt đầu từ một câu chuyện thật, nhỏ thôi cũng được — một khoảnh khắc bạn thay đổi cách nghĩ, hoặc vượt qua một khó khăn cụ thể. Đừng cố liệt kê hết thành tích, ban giám khảo muốn hiểu con người bạn hơn là một bản CV. Bạn thử viết nháp 1 đoạn mở đầu bằng một cảnh cụ thể, rồi mình đọc và góp ý thêm nhé. Một vài anh chị cố vấn trong tab Mạng lưới cũng rất giỏi khoản này, đừng ngại nhắn họ.',
    ],
  },
  {
    match: /(chuẩn bị|hồ sơ|cần gì|bắt đầu|giấy tờ)/i,
    replies: [
      'Để chuẩn bị hồ sơ du học, bạn có thể chia nhỏ thành vài việc: xác định 1-2 chương trình phù hợp nhất, xin bảng điểm và giấy tờ tuỳ thân, viết bài luận, và xin thư giới thiệu từ thầy cô sớm vì bước này thường mất thời gian. Không cần làm hết trong một ngày đâu, mỗi tuần hoàn thành một việc nhỏ là được rồi. Bạn xem thử lộ trình ở tab Khám phá, mình đã gợi ý sẵn từng bước cho bạn đó.',
    ],
  },
  {
    match: /(học bổng)/i,
    replies: [
      'Học bổng ở Việt Nam khá đa dạng: có loại toàn phần (miễn học phí + sinh hoạt phí, như MEXT của Nhật), có loại chỉ hỗ trợ một phần học phí. Bạn nên ưu tiên xem điều kiện đầu vào (điểm, tuổi, ngoại ngữ) và hạn nộp trước, để không bỏ lỡ. Bạn thử vào tab Khám phá xem AI đã lọc sẵn vài suất phù hợp với hồ sơ của bạn chưa nhé.',
    ],
  },
  {
    match: /(tiếng anh|ngoại ngữ|ielts|toefl)/i,
    replies: [
      'Trình độ tiếng Anh chưa tốt cũng không sao, nhiều chương trình có năm dự bị ngôn ngữ hoặc chấp nhận chứng chỉ ở mức cơ bản. Quan trọng là bạn cứ luyện đều mỗi ngày một chút — nghe podcast, xem phim có phụ đề, hoặc luyện nói với bạn bè. Bạn có thể cập nhật trình độ hiện tại trong hồ sơ để AI gợi ý đúng chương trình phù hợp hơn.',
    ],
  },
  {
    match: /(học phí|tiền|chi phí|tài chính|nghèo|khó khăn)/i,
    replies: [
      'Nếu gia đình chưa có điều kiện, bạn nên ưu tiên tìm các học bổng toàn phần hoặc học bổng có hỗ trợ sinh hoạt phí — rất nhiều chương trình được thiết kế riêng cho học sinh có hoàn cảnh khó khăn. Đừng ngại chia sẻ hoàn cảnh thật của mình trong bài luận, đó thường là điểm cộng chứ không phải điểm trừ. Bạn cũng có thể hỏi trực tiếp một anh chị cố vấn đã từng đi học bổng toàn phần ở tab Mạng lưới.',
    ],
  },
  {
    match: /(trường chuyên)/i,
    replies: [
      'Thi vào trường chuyên thường cần ôn kỹ môn chuyên từ sớm, cộng thêm hồ sơ học tập tốt ở bậc THCS. Bạn nên hỏi thầy cô ở trường về lịch thi tuyển sinh của trường chuyên bạn nhắm tới, vì mỗi trường một khác. Trong tab Mạng lưới cũng có vài anh chị đã đỗ trường chuyên từ các tỉnh, đọc hành trình của họ sẽ giúp bạn có động lực hơn đó.',
    ],
  },
  {
    match: /(du học|nước ngoài|nhật bản|hàn quốc|mext|sseayp)/i,
    replies: [
      'Du học nghe có vẻ xa vời, nhưng thật ra chỉ là một chuỗi các bước nhỏ: chọn nước/ngành phù hợp, chuẩn bị ngôn ngữ, xin học bổng, và hoàn thiện hồ sơ đúng hạn. Bạn không cần biết hết mọi thứ ngay từ đầu, cứ chọn một chương trình cụ thể ở tab Khám phá rồi mình cùng bạn bóc tách từng yêu cầu một. Rất nhiều anh chị trong tab Mạng lưới cũng xuất phát từ vùng cao như bạn và đã đi du học thành công.',
    ],
  },
  {
    match: /(mentor|cố vấn|người đi trước|kết nối)/i,
    replies: [
      'Cách nhanh nhất để bớt mông lung là nói chuyện với người đã từng trải qua con đường bạn đang đi. Bạn vào tab Mạng lưới, lọc theo tỉnh của bạn hoặc lĩnh vực bạn quan tâm, rồi nhắn tin xin làm mentee của một anh chị cố vấn xem — họ rất sẵn lòng chia sẻ kinh nghiệm thật đó.',
    ],
  },
  {
    match: /(hạn nộp|deadline|nhắc|zalo)/i,
    replies: [
      'Đừng lo về việc quên hạn nộp — LearnBridge sẽ tự động nhắc bạn qua Zalo vào các mốc 30, 14 và 3 ngày trước mỗi hạn. Bạn chỉ cần vào tab Nhắc hạn để xem toàn bộ các mốc thời gian đang tới của mình. Nếu thấy còn ít ngày mà hồ sơ chưa xong, cứ ưu tiên phần quan trọng nhất trước nhé.',
    ],
  },
];

const DEFAULT_REPLIES = [
  'Cảm ơn bạn đã chia sẻ. Mình nghĩ bước đầu tiên là cứ chọn một cơ hội bạn thấy hứng thú nhất ở tab Khám phá, rồi đọc kỹ phần điều kiện — thường sẽ dễ hơn bạn tưởng. Bạn không cần phải giỏi nhất, chỉ cần bắt đầu thôi. Nếu muốn nói chuyện với người thật đã từng trải qua chuyện này, tab Mạng lưới có rất nhiều anh chị sẵn sàng lắng nghe đó.',
  'Mình hiểu cảm giác mông lung này lắm. Bạn thử trả lời 3 câu hỏi nhỏ nhé: bạn thích lĩnh vực gì, bạn muốn học ở đâu, và bạn có thể dành bao nhiêu thời gian mỗi tuần để chuẩn bị. Từ đó mình có thể gợi ý hướng đi cụ thể hơn cho bạn. Đừng lo, từng bước nhỏ một, ai cũng bắt đầu từ số 0 cả.',
  'Đó là một câu hỏi hay đó. Mình chưa chắc mình hiểu đúng ý bạn, nhưng nếu bạn đang tìm hướng đi cho việc học, bạn có thể xem thử các cơ hội đã được AI lọc sẵn ở tab Khám phá, hoặc thử hỏi cụ thể hơn về học bổng, hồ sơ, tiếng Anh hay trường chuyên để mình tư vấn kỹ hơn nhé.',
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

const STORAGE_KEY = 'learnbridge:v1';

interface PersistedShape {
  onboarded: boolean;
  obStep: number;
  profile: Profile;
  roadmap: RoadmapStep[];
  chatMessages: ChatMessage[];
  menteeState: Record<string, { sent: boolean; message: string }>;
  mentorForm: MentorForm;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hydrated, setHydrated] = useState(false);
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

  // Hydrate persisted state once on launch.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as Partial<PersistedShape>;
          if (typeof saved.onboarded === 'boolean') setOnboarded(saved.onboarded);
          if (typeof saved.obStep === 'number') setObStep(saved.obStep);
          if (saved.profile) setProfile({ ...emptyProfile, ...saved.profile });
          if (saved.roadmap) setRoadmap(saved.roadmap);
          if (saved.chatMessages) setChatMessages(saved.chatMessages);
          if (saved.menteeState) setMenteeState(saved.menteeState);
          if (saved.mentorForm) setMentorFormState(saved.mentorForm);
        }
      } catch {
        // Corrupt or unavailable storage — fall back to defaults.
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  // Persist on every relevant change, once initial hydration has settled
  // (otherwise this would overwrite storage with defaults during load).
  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedShape = { onboarded, obStep, profile, roadmap, chatMessages, menteeState, mentorForm };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {});
  }, [hydrated, onboarded, obStep, profile, roadmap, chatMessages, menteeState, mentorForm]);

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
      hydrated,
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
      hydrated, onboarded, obStep, profile, setProfileField, toggleInterest, roadmap, toggleRoadmapStep,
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
