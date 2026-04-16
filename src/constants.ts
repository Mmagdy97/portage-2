/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Conversation, Message, Exercise, ProgressMetric, Activity } from './types';

export const CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'د. سارة تشن',
    role: 'أخصائية علاج وظيفي أولى',
    avatar: 'https://picsum.photos/seed/doctor1/200/200',
    lastMessage: 'تمت المشاركة: تحديث_طبي.pdf',
    time: 'الآن',
    online: true,
  },
  {
    id: '2',
    name: 'مارك ستيفنز',
    role: 'أخصائي نطق',
    avatar: 'https://picsum.photos/seed/doc2/200/200',
    lastMessage: 'أتطلع لجلسة الثلاثاء القادم!',
    time: 'منذ ساعتين',
  },
  {
    id: '3',
    name: 'فريق الدعم',
    role: 'المساعدة الفنية',
    avatar: 'https://picsum.photos/seed/support/200/200',
    lastMessage: 'تم تأكيد موعدك بنجاح.',
    time: 'أمس',
  },
];

export const MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'therapist',
    text: 'أهلاً بكِ، أحمد أبلى بلاءً حسناً اليوم خلال جلستنا. لقد تحسن تركيزه في مهام التكامل الحسي بشكل ملحوظ عن الأسبوع الماضي.',
    timestamp: '٠٩:١٥ صباحاً',
  },
  {
    id: '2',
    sender: 'user',
    text: 'هل ننتقل للمرحلة التالية؟ لقد لاحظنا أنه كان أهدأ بكثير في المنزل بالأمس أيضاً. هل ركزتم أكثر على التمارين اللمسية اليوم؟',
    timestamp: '٠٩:٢٢ صباحاً',
  },
  {
    id: '3',
    sender: 'therapist',
    text: 'نعم، قضينا حوالي ٢٠ دقيقة في الاستكشاف اللمسي. لقد جمعت الملاحظات وحدثت خطته. يرجى الاطلاع على التحديث الطبي المرفق للحصول على التفاصيل الكاملة والخطوات القادمة.',
    timestamp: '٠٩:٤٥ صباحاً',
    attachment: {
      name: 'تحديث طبي - أحمد.pdf',
      type: 'PDF',
      size: '١.٢ ميجابايت',
    },
  },
];

export const EXERCISES: Exercise[] = [
  {
    id: '1',
    title: 'فرز الألوان',
    category: 'sensory',
    recommendedBy: 'د. سارة',
    duration: '١٥ دقيقة',
    imageUrl: 'https://picsum.photos/seed/blocks/800/400',
    steps: [
      'اجمع ٣ أوعية ملونة وأشياء يومية مطابقة مثل الألعاب أو الفاكهة.',
      'قم بنمذجة السلوك بوضع شيء أحمر واحد في الوعاء الأحمر مع ذكر اسم اللون.',
      'شجع طفلك على العثور على "المكان المطابق" للقطع المتبقية.',
    ],
  },
  {
    id: '2',
    title: 'علاج النطق',
    category: 'speech',
    recommendedBy: 'د. سارة',
    duration: '١٠ دقائق',
  },
  {
    id: '3',
    title: 'تقليد الأشياء',
    category: 'cognitive',
    recommendedBy: 'د. سارة',
    duration: '٢٠ دقيقة',
  },
  {
    id: '4',
    title: 'حركية دقيقة',
    category: 'motor',
    recommendedBy: 'د. سارة',
    duration: '١٢ دقيقة',
  },
];

export const PROGRESS_METRICS: ProgressMetric[] = [
  { category: 'اجتماعي', value: 75 },
  { category: 'حركي', value: 60 },
  { category: 'لغوي', value: 85 },
];

export const RECENT_ACTIVITIES: Activity[] = [
  {
    id: '1',
    type: 'exercise',
    title: 'تم إكمال التمرين',
    description: 'تم الانتهاء من وحدة التآزر البصري الحركي قبل ساعتين',
    time: '٢س',
  },
  {
    id: '2',
    type: 'message',
    title: 'رسالة جديدة',
    description: 'أرسلت د. سارة ملاحظة متابعة حول تطور أحمد',
    time: '٣س',
  },
];
