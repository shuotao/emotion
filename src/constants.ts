import { LoveStyle, Question, StyleDetail } from './types';

export const QUESTIONS: Question[] = [
  // 犧牲奉獻型
  { id: 1, text: '我願意為了伴侶的快樂，放棄我原本非常重視的計畫。', style: LoveStyle.DEVOTED },
  { id: 2, text: '在感情中，我常覺得只要對方開心，我受點委屈也沒關係。', style: LoveStyle.DEVOTED },
  { id: 3, text: '我傾向於把伴侶的需求放在我自己的需求之前。', style: LoveStyle.DEVOTED },
  
  // 執著佔有型
  { id: 4, text: '當伴侶沒有立刻回覆我的訊息時，我會感到非常焦慮。', style: LoveStyle.POSSESSIVE },
  { id: 5, text: '我希望隨時掌握伴侶的行蹤，這讓我感到比較安心。', style: LoveStyle.POSSESSIVE },
  { id: 6, text: '我對伴侶與異性朋友的互動非常敏感，容易感到嫉妒。', style: LoveStyle.POSSESSIVE },

  // 悲觀保留型
  { id: 7, text: '我認為愛情終究會消失，所以不會讓自己投入太深。', style: LoveStyle.PESSIMISTIC },
  { id: 8, text: '在感情中，我習慣保留一點空間，以防受傷時有後路可退。', style: LoveStyle.PESSIMISTIC },
  { id: 9, text: '我不輕易相信承諾，因為現實往往比承諾殘酷。', style: LoveStyle.PESSIMISTIC },

  // 真情投入型
  { id: 10, text: '我相信透過誠實的溝通，可以解決感情中大部分的困難。', style: LoveStyle.GENUINE },
  { id: 11, text: '我願意與伴侶分享我內心最深處的恐懼與夢想。', style: LoveStyle.GENUINE },
  { id: 12, text: '我追求的是一種心靈契合且能共同成長的關係。', style: LoveStyle.GENUINE },

  // 游移手段型
  { id: 13, text: '我享受在愛情中那種若即若離、互相試探的過程。', style: LoveStyle.GAME_PLAYING },
  { id: 14, text: '如果一段關係變得平淡，我會開始尋找新的新鮮感。', style: LoveStyle.GAME_PLAYING },
  { id: 15, text: '我認為在愛情中使用一些小策略，能讓關係更有趣。', style: LoveStyle.GAME_PLAYING },

  // 肉體感官型
  { id: 16, text: '對我來說，身體的親密接觸是愛情中最重要的部分。', style: LoveStyle.SENSUAL },
  { id: 17, text: '我很容易被外表出眾或有魅力的人吸引。', style: LoveStyle.SENSUAL },
  { id: 18, text: '我更看重當下的激情與歡愉，而不是長遠的規劃。', style: LoveStyle.SENSUAL },

  // 婚姻目的型
  { id: 19, text: '在選擇伴侶時，我會優先考量對方的經濟條件與家庭背景。', style: LoveStyle.PRAGMATIC },
  { id: 20, text: '我認為戀愛的最終目的就是為了建立穩定的婚姻。', style: LoveStyle.PRAGMATIC },
  { id: 21, text: '我會像評估工作一樣，理性地列出伴侶需要符合的條件。', style: LoveStyle.PRAGMATIC },

  // 浪漫表達型
  { id: 22, text: '我非常重視節日的儀式感，這能讓我感受到愛。', style: LoveStyle.ROMANTIC },
  { id: 23, text: '我喜歡大聲說出我的愛，並透過各種驚喜來表達心意。', style: LoveStyle.ROMANTIC },
  { id: 24, text: '我嚮往那種像電影一樣充滿戲劇性與浪漫情節的愛情。', style: LoveStyle.ROMANTIC },
];

export const STYLE_DETAILS: Record<LoveStyle, StyleDetail> = {
  [LoveStyle.DEVOTED]: {
    name: '犧牲奉獻型',
    summary: '愛是無怨無悔的付出，你是伴侶最堅強的後盾。',
    description: '認為愛就是無怨無悔的付出，常把伴侶的快樂看得比自己更重要。',
    pros: ['具備高度責任感', '包容力極強', '忠誠度高'],
    cons: ['容易委曲求全', '忽略自身需求', '易產生受害者心態'],
    advice: '請記住「愛人之前，必須先愛自己」。愛情是互相扶持，而不是單向的燃燒自我。',
    future: {
      title: '未來發展與補強方法',
      items: ['設立界線：練習在感情中溫和而堅定地說「不」。', '自我關注：每週留給自己專屬的「Me Time」。']
    },
    color: 'bg-rose-100 text-rose-700 border-rose-200',
    icon: 'HeartHandshake'
  },
  [LoveStyle.POSSESSIVE]: {
    name: '執著佔有型',
    summary: '全心投入，熱烈如火，但有時讓愛變得沉重。',
    description: '全心投入感情，非常在乎對方的一舉一動，害怕失去。',
    pros: ['對感情極度專一', '給予伴侶熱烈的愛', '情感豐富'],
    cons: ['控制慾強', '容易焦慮不安', '缺乏安全感'],
    advice: '理解「緊握的沙子流失得越快」，真正的安全感來自於對自己的自信。',
    future: {
      title: '未來發展與補強方法',
      items: ['情緒覺察：練習深呼吸與書寫日記，釐清焦慮來源。', '空間營造：鼓勵伴侶有自己的社交圈。']
    },
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    icon: 'Lock'
  },
  [LoveStyle.PESSIMISTIC]: {
    name: '悲觀保留型',
    summary: '理智的觀察者，在愛中習慣留一條後路。',
    description: '對愛情的長久抱持懷疑，不輕易交出真心，習慣留一條後路。',
    pros: ['務實理智', '自我保護能力強', '不易衝動行事'],
    cons: ['防備心過重', '表現冷淡退縮', '難以建立深層親密感'],
    advice: '受過傷不代表不能擁有幸福，試著在適當的時候卸下盔甲。',
    future: {
      title: '未來發展與補強方法',
      items: ['練習脆弱：嘗試從小事開始表達內心的擔憂。', '正向信念：記錄感情中美好的小細節。']
    },
    color: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: 'ShieldAlert'
  },
  [LoveStyle.GENUINE]: {
    name: '真情投入型',
    summary: '追求平等的靈魂伴侶，相信愛能共同成長。',
    description: '相信平等的互信互諒，認為愛情可以克服困難且長久保鮮。',
    pros: ['真誠坦率', '溝通意願高', '願意共同成長'],
    cons: ['過度理想化關係', '遇到落差時失落感大', '有時過於嚴肅'],
    advice: '接受愛情中的「不完美」，伴侶偶爾的退縮是人性的正常面貌。',
    future: {
      title: '未來發展與補強方法',
      items: ['彈性包容：練習接納關係中的「低潮期」。', '幽默化解：學習用輕鬆的方式化解日常摩擦。']
    },
    color: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    icon: 'Users'
  },
  [LoveStyle.GAME_PLAYING]: {
    name: '游移手段型',
    summary: '愛情的魔術師，追求新鮮感與征服的快感。',
    description: '追求愛情的新鮮感與征服感，習慣透過策略或若即若離來獲取感情。',
    pros: ['充滿個人魅力', '擅長營造吸引力', '生活充滿驚喜'],
    cons: ['承諾度較低', '難以維持長期穩定', '容易轉移目標'],
    advice: '誠實面對自己，尋找新鮮感是否是為了逃避深層關係的壓力？',
    future: {
      title: '未來發展與補強方法',
      items: ['直面恐懼：探索對「承諾」的恐懼來源。', '深化關係：發掘平淡中「心靈陪伴」的價值。']
    },
    color: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    icon: 'Gamepad2'
  },
  [LoveStyle.SENSUAL]: {
    name: '肉體感官型',
    summary: '活在當下的享樂者，重視感官與激情的火花。',
    description: '重視感官歡愉、外表吸引力與當下的親密接觸，行事作風自由。',
    pros: ['懂得享受當下', '創造浪漫激情', '不被傳統束縛'],
    cons: ['缺乏深層交流', '關係容易空虛', '缺乏未來規劃'],
    advice: '激情是火花，但承諾與親密感才是讓火爐持續溫暖的木柴。',
    future: {
      title: '未來發展與補強方法',
      items: ['精神對話：安排深度對話時間，分享價值觀。', '延遲享樂：共同設立長期關係目標。']
    },
    color: 'bg-pink-100 text-pink-700 border-pink-200',
    icon: 'Flame'
  },
  [LoveStyle.PRAGMATIC]: {
    name: '婚姻目的型',
    summary: '務實的規劃者，將穩定視為愛情的終極目標。',
    description: '以未來現實考量為重，將結婚或長期穩定視為愛情的終極目標。',
    pros: ['目標明確', '負責任且可靠', '擅長人生規劃'],
    cons: ['過於理性現實', '忽略感情火花', '容易讓伴侶感到壓力'],
    advice: '婚姻需要現實考量，但也別忘了愛情的本質是靈魂的相愛。',
    future: {
      title: '未來發展與補強方法',
      items: ['創造浪漫：定期安排純粹約會，找回悸動。', '放下檢查表：欣賞伴侶預期外的優點。']
    },
    color: 'bg-amber-100 text-amber-700 border-amber-200',
    icon: 'Briefcase'
  },
  [LoveStyle.ROMANTIC]: {
    name: '浪漫表達型',
    summary: '天生的浪漫家，生活就是一場華麗的愛情劇。',
    description: '認為愛必須被大聲說出來，熱衷於驚喜、儀式感與戲劇性。',
    pros: ['充滿情趣', '擅長表達愛意', '讓伴侶感到被重視'],
    cons: ['過度依賴浪漫', '難以面對平淡日常', '容易感到幻滅'],
    advice: '真正的愛情不僅在燭光晚餐裡，也存在於倒垃圾的日常中。',
    future: {
      title: '未來發展與補強方法',
      items: ['發現微小幸福：學會欣賞平凡日子裡的感動。', '共同承擔：主動參與日常家務與瑣事。']
    },
    color: 'bg-violet-100 text-violet-700 border-violet-200',
    icon: 'Sparkles'
  },
};
