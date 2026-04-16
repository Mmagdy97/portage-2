/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Dumbbell, 
  MessageCircle, 
  User, 
  Bell, 
  Search, 
  ChevronRight, 
  CheckCircle2, 
  Calendar, 
  Play, 
  Download,
  MoreVertical,
  Phone,
  PlusCircle,
  Send,
  Lightbulb,
  TrendingUp,
  Award,
  FileText,
  Heart,
  Lock,
  Mail,
  ArrowLeft,
  Settings,
  Baby,
  Moon,
  Sun,
  Activity as ActivityIcon
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { CONVERSATIONS, MESSAGES, EXERCISES, PROGRESS_METRICS, RECENT_ACTIVITIES } from './constants';
import { Message, Exercise } from './types';

// Components
const Header = ({ isDarkMode, toggleDarkMode }: { isDarkMode: boolean, toggleDarkMode: () => void }) => (
  <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 bg-surface-container/80 backdrop-blur-xl border-b border-outline-variant">
    <div className="flex items-center justify-between px-6 h-16">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-lg">
          <Baby size={18} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-on-surface-variant font-bold leading-none">مرحباً بك</span>
          <span className="text-sm font-extrabold text-on-surface leading-tight font-headline">والدة أحمد 👋</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-full hover:bg-surface-container-high transition-colors border border-outline-variant text-on-surface-variant"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors relative border border-outline-variant">
          <Bell size={20} className="text-on-surface-variant" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      </div>
    </div>
  </header>
);

const WelcomeScreen = ({ onNext }: { onNext: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="flex flex-col h-full items-center justify-center p-8 text-center space-y-12"
  >
    <div className="relative">
      <div className="w-64 h-64 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
        <div className="w-48 h-48 bg-primary/20 rounded-full flex items-center justify-center">
          <Baby size={80} className="text-primary animate-float" />
        </div>
      </div>
      <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg">
        <Heart size={20} className="text-white fill-current" />
      </div>
    </div>
    
    <div className="space-y-4">
      <h1 className="text-4xl font-extrabold font-headline leading-tight">بورتيج الملاذ الآمن</h1>
      <p className="text-on-surface-variant font-medium leading-relaxed">
        رحلة نمو طفلك تبدأ من هنا. تواصل، تابع، وامنح طفلك العناية التي يستحقها بكل حب واهتمام.
      </p>
    </div>

    <button 
      onClick={onNext}
      className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
    >
      ابدأ الآن
      <ArrowLeft size={22} className="rotate-180" />
    </button>
  </motion.div>
);

const LoginScreen = ({ onLogin, onBack }: { onLogin: () => void, onBack: () => void }) => (
  <motion.div 
    initial={{ x: 300, opacity: 0 }} 
    animate={{ x: 0, opacity: 1 }} 
    exit={{ x: -300, opacity: 0 }}
    className="flex flex-col h-full p-8"
  >
    <button onClick={onBack} className="p-2 w-fit rounded-full bg-surface-container-high text-on-surface-variant mb-12">
      <ArrowLeft size={24} />
    </button>
    
    <div className="space-y-2 mb-12">
      <h2 className="text-3xl font-extrabold font-headline">تسجيل الدخول</h2>
      <p className="text-on-surface-variant font-medium">أهلاً بك مجدداً في بورتيج</p>
    </div>

    <div className="space-y-6 flex-1">
      <div className="space-y-2">
        <label className="text-xs font-bold text-on-surface-variant flex items-center gap-2">
          <Mail size={14} /> البريد الإلكتروني
        </label>
        <input 
          type="email" 
          placeholder="example@mail.com"
          className="w-full p-4 bg-surface-container rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-on-surface-variant/40"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-on-surface-variant flex items-center gap-2">
          <Lock size={14} /> كلمة المرور
        </label>
        <input 
          type="password" 
          placeholder="••••••••"
          className="w-full p-4 bg-surface-container rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-on-surface-variant/40"
        />
        <div className="text-left">
          <button className="text-[10px] font-bold text-primary">نسيت كلمة المرور؟</button>
        </div>
      </div>

      <button 
        onClick={onLogin}
        className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 mt-4 active:scale-[0.98] transition-all"
      >
        تسجيل الدخول
      </button>

      <div className="flex items-center gap-4 py-4">
        <div className="flex-1 h-px bg-outline-variant"></div>
        <span className="text-[10px] font-bold text-on-surface-variant">أو</span>
        <div className="flex-1 h-px bg-outline-variant"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="p-4 bg-surface-container rounded-xl border border-outline-variant flex items-center justify-center gap-2 text-xs font-bold hover:bg-surface-container-high transition-colors">
          Google
        </button>
        <button className="p-4 bg-surface-container rounded-xl border border-outline-variant flex items-center justify-center gap-2 text-xs font-bold hover:bg-surface-container-high transition-colors">
          Apple
        </button>
      </div>
    </div>

    <div className="text-center pt-8">
      <p className="text-xs font-medium text-on-surface-variant">
        ليس لديك حساب؟ <button className="text-primary font-bold">إنشاء حساب جديد</button>
      </p>
    </div>
  </motion.div>
);

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authStep, setAuthStep] = useState<'welcome' | 'login'>('welcome');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const tabs = [
    { id: 'dashboard', label: 'الرئيسية', icon: ActivityIcon },
    { id: 'progress', label: 'التقدم', icon: BarChart3 },
    { id: 'exercises', label: 'التمارين', icon: Dumbbell },
    { id: 'chat', label: 'الرسائل', icon: MessageCircle },
    { id: 'profile', label: 'الملف', icon: User },
  ];

  return (
    <div className={`min-h-screen flex flex-col items-center transition-colors duration-500 ${isDarkMode ? 'dark bg-slate-950' : 'bg-slate-200/50'}`}>
      <div className="w-full max-w-[480px] min-h-screen bg-surface text-on-surface relative shadow-2xl pb-24 border-x border-outline-variant overflow-hidden">
        <AnimatePresence mode="wait">
          {!isLoggedIn ? (
            <div key="auth-container" className="pt-10 h-full flex flex-col">
              {authStep === 'welcome' ? (
                <WelcomeScreen onNext={() => setAuthStep('login')} />
              ) : (
                <LoginScreen onLogin={() => setIsLoggedIn(true)} onBack={() => setAuthStep('welcome')} />
              )}
            </div>
          ) : (
            <div key="app-content" className="h-full flex flex-col">
              <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
              <main className="pt-20 px-4 flex-1 overflow-y-auto no-scrollbar pb-10">
                <AnimatePresence mode="wait">
                  {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="grid grid-cols-2 gap-4"
              >
                {/* Progress Summary - Spans 2 cols */}
                <div className="col-span-2 bg-surface-container rounded-lg p-6 flex flex-col border border-outline-variant shadow-sm">
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-base font-bold">ملخص التقدم</h3>
                    <TrendingUp size={16} className="text-primary" />
                  </div>
                  <div className="space-y-4">
                    {PROGRESS_METRICS.slice(0, 3).map((m) => (
                      <div key={m.category} className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-on-surface-variant">{m.category}</span>
                          <span className="text-primary">{m.value}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${m.value}%` }}
                            className="h-full bg-primary rounded-full transition-all duration-1000"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Important Stats - 1 col */}
                <div className="col-span-1 bg-secondary rounded-lg p-5 text-white shadow-md flex flex-col justify-between aspect-square">
                  <ActivityIcon size={20} className="opacity-80" />
                  <div>
                    <div className="text-3xl font-extrabold font-headline">٢٤</div>
                    <div className="text-[10px] font-medium opacity-90 leading-tight">جلسة كاملة هذا الشهر</div>
                  </div>
                </div>

                {/* Next Appointment - 1 col */}
                <div className="col-span-1 bg-surface-container rounded-lg p-5 border border-outline-variant shadow-sm flex flex-col justify-between aspect-square">
                  <Calendar size={20} className="text-primary" />
                  <div>
                    <p className="font-bold text-sm leading-tight text-primary">غداً، 10:00 ص</p>
                    <p className="text-[10px] text-on-surface-variant font-medium mt-1 truncate">د. سارة (أخصائي)</p>
                  </div>
                </div>

                {/* Recent Chat - Spans 2 cols */}
                <div className="col-span-2 bg-surface-container rounded-lg p-5 flex flex-col border border-outline-variant shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                       <MessageCircle size={18} className="text-secondary" />
                       <h3 className="text-sm font-bold">آخر الرسائل</h3>
                    </div>
                    <button className="text-[10px] font-bold text-primary">فتح المحادثات</button>
                  </div>
                  <div className="space-y-3">
                    {CONVERSATIONS.slice(0, 1).map((conv) => (
                      <div key={conv.id} className="flex items-center gap-3 p-2 rounded-xl bg-surface-container-low border border-outline-variant">
                        <img src={conv.avatar} className="w-8 h-8 rounded-full border border-white" />
                        <div className="flex-1 overflow-hidden">
                          <p className="text-[11px] font-bold truncate">{conv.name}</p>
                          <p className="text-[10px] text-on-surface-variant truncate">{conv.lastMessage}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Exercises - Spans 2 cols */}
                <div className="col-span-2 bg-surface-container rounded-lg p-5 border border-outline-variant shadow-sm">
                  <h3 className="text-sm font-bold mb-4">تمارين اليوم المقترحة</h3>
                  <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
                    {EXERCISES.slice(0, 3).map((ex) => (
                      <div key={ex.id} className="flex-shrink-0 w-32 bg-surface-container-low border border-outline-variant rounded-xl p-3 flex flex-col gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <Dumbbell size={16} />
                        </div>
                        <p className="text-[10px] font-bold leading-tight line-clamp-2 h-7">{ex.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Reports Widget - 1 col */}
                <div className="col-span-1 bg-accent/10 border border-accent/20 rounded-lg p-4 flex flex-col justify-center gap-2 aspect-square">
                   <div className="bg-accent text-white p-1.5 rounded-lg self-start">
                     <FileText size={16} />
                   </div>
                   <div className="text-[11px] font-bold">التقارير</div>
                   <div className="text-[9px] text-on-surface-variant font-medium">أحدث التقارير جاهزة للعرض</div>
                </div>

                {/* Team Widget - 1 col */}
                <div className="col-span-1 bg-surface-container rounded-lg p-4 border border-outline-variant shadow-sm aspect-square flex flex-col justify-center gap-3">
                   <div className="flex -space-x-2 space-x-reverse justify-center">
                     {CONVERSATIONS.slice(0, 3).map((c) => (
                       <img key={c.id} src={c.avatar} className="w-7 h-7 rounded-full border-2 border-surface object-cover" />
                     ))}
                   </div>
                   <div className="text-center">
                     <div className="text-[11px] font-bold">فريقك</div>
                     <div className="text-[9px] text-green-600 font-bold mt-0.5">٢ متاح حالياً</div>
                   </div>
                </div>
              </motion.div>
            )}

          {activeTab === 'progress' && (
            <motion.div 
              key="progress"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="bg-surface-container rounded-lg p-5 border border-outline-variant shadow-sm">
                <h3 className="text-base font-bold mb-4">نمو مهارات أحمد</h3>
                <div className="h-48 w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart 
                      data={[
                        { name: 'اسبوع ١', val: 40 },
                        { name: 'اسبوع ٢', val: 35 },
                        { name: 'اسبوع ٣', val: 55 },
                        { name: 'اسبوع ٤', val: 75 },
                        { name: 'اسبوع ٥', val: 60 },
                        { name: 'اسبوع ٦', val: 85 },
                      ]}
                      margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--color-on-surface-variant)', fontSize: 10}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--color-on-surface-variant)', fontSize: 10}} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid var(--color-outline-variant)', borderRadius: '12px', fontSize: '10px' }}
                      />
                      <Area type="monotone" dataKey="val" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-surface-container rounded-lg p-5 border border-outline-variant shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <img src="https://picsum.photos/seed/doctor1/200/200" className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h3 className="text-sm font-bold">د. خالد</h3>
                      <p className="text-[10px] text-secondary font-bold">المدير الطبي</p>
                    </div>
                  </div>
                  <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant italic">
                    <p className="text-xs leading-relaxed text-on-surface">
                      "البيانات الأخيرة واعدة. زيادة 12% في الانتباه. أوصي بالاستمرار."
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-primary-container/20 border border-primary/20 rounded-lg p-5 flex flex-col justify-between aspect-square shadow-sm">
                    <TrendingUp className="text-primary size-6" />
                    <div>
                      <p className="text-2xl font-headline font-extrabold text-primary">+٢٤٪</p>
                      <p className="text-[10px] text-on-surface-variant font-bold">التفاعل الاجتماعي</p>
                    </div>
                  </div>
                  <div className="bg-secondary-container/20 border border-secondary/20 rounded-lg p-5 flex flex-col justify-between aspect-square shadow-sm">
                    <Award className="text-secondary size-6" />
                    <div>
                      <p className="text-2xl font-headline font-extrabold text-secondary">المستوى ٤</p>
                      <p className="text-[10px] text-on-surface-variant font-bold">فئة التطور</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'exercises' && (
            <motion.div 
              key="exercises"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <section className="space-y-1">
                <h1 className="text-2xl font-extrabold font-headline">مكتبة التمارين</h1>
                <p className="text-xs text-on-surface-variant leading-relaxed">أنشطة لدعم رحلة طفلك التنموية في المنزل.</p>
              </section>

              {!selectedExercise ? (
                <>
                  <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 no-scrollbar">
                    {['الكل', 'حسي', 'نطق', 'حركي'].map((cat, i) => (
                      <button 
                        key={cat}
                        className={`flex-shrink-0 px-4 py-2 rounded-full font-bold text-xs transition-all border ${i === 0 ? 'bg-primary text-white border-primary' : 'bg-surface-container text-on-surface border-outline-variant'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {EXERCISES.map((ex) => (
                      ex.imageUrl ? (
                        <div 
                          key={ex.id} 
                          onClick={() => setSelectedExercise(ex)}
                          className="relative group cursor-pointer bg-surface-container rounded-lg overflow-hidden border border-outline-variant shadow-sm"
                        >
                          <div className="h-32 relative overflow-hidden">
                            <img className="w-full h-full object-cover shadow-inner" src={ex.imageUrl} />
                            <div className="absolute top-3 left-3 bg-tertiary text-white px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider">متميز</div>
                          </div>
                          <div className="p-4">
                            <h2 className="text-base font-bold font-headline">{ex.title}</h2>
                            <p className="text-[10px] text-on-surface-variant font-medium mt-1">موصى به من قبل {ex.recommendedBy}</p>
                          </div>
                        </div>
                      ) : (
                        <div 
                          key={ex.id}
                          onClick={() => setSelectedExercise(ex)}
                          className="bg-surface-container rounded-lg p-4 flex flex-col justify-between border border-outline-variant shadow-sm h-32"
                        >
                          <div className="w-8 h-8 rounded-lg bg-primary-container text-primary flex items-center justify-center">
                            <Dumbbell size={18} />
                          </div>
                          <div>
                            <h3 className="font-bold text-sm text-on-surface leading-tight truncate">{ex.title}</h3>
                            <div className="flex justify-between items-center mt-2">
                               <span className="text-[9px] font-bold text-primary uppercase">{ex.duration}</span>
                               <ChevronRight size={14} className="rotate-180 text-on-surface-variant" />
                            </div>
                          </div>
                        </div>
                      )
                    ))}
                  </div>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-surface-container rounded-lg p-6 space-y-6 border border-outline-variant shadow-lg"
                >
                  <button onClick={() => setSelectedExercise(null)} className="text-primary text-xs font-bold flex items-center gap-1">
                    <ChevronRight size={16} /> العودة
                  </button>
                  <h2 className="text-xl font-bold font-headline">{selectedExercise.title}</h2>
                  <div className="space-y-4">
                    {selectedExercise.steps?.map((step, i) => (
                      <div key={i} className="flex gap-4 items-start">
                        <div className="size-6 rounded-full bg-primary text-white flex-shrink-0 flex items-center justify-center font-bold text-[10px]">{i+1}</div>
                        <p className="text-xs text-on-surface-variant leading-relaxed pt-0.5">{step}</p>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-3 bg-primary text-white rounded-full font-bold text-sm shadow-lg shadow-primary/20">ابدأ النشاط</button>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'chat' && (
            <motion.div 
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4"
            >
              <div className="flex-1 flex flex-col bg-surface-container rounded-lg overflow-hidden border border-outline-variant shadow-sm min-h-[500px]">
                <div className="p-3 border-b border-outline-variant bg-surface-container/60 backdrop-blur-md flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={CONVERSATIONS[0].avatar} className="w-8 h-8 rounded-full object-cover border border-outline-variant" />
                    <div>
                      <h4 className="text-sm font-bold text-on-surface leading-tight">{CONVERSATIONS[0].name}</h4>
                      <span className="flex items-center gap-1 text-[8px] text-green-600 font-bold uppercase">
                        <span className="w-1 h-1 rounded-full bg-green-600"></span> متصل
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button className="p-2 rounded-full hover:bg-surface-container-high text-primary"><Phone size={16}/></button>
                    <button className="p-2 rounded-full hover:bg-surface-container-high text-primary"><MoreVertical size={16}/></button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-container-low/30 h-[380px]">
                  {MESSAGES.map((msg) => (
                    <div key={msg.id} className={`flex gap-2 max-w-[90%] ${msg.sender === 'user' ? 'flex-row-reverse mr-auto' : 'ml-auto'}`}>
                      <div className="flex flex-col gap-1">
                        <div className={`p-3 rounded-2xl shadow-sm text-xs leading-relaxed ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-white border border-outline-variant text-on-surface rounded-bl-none'}`}>
                          {msg.text}
                          {msg.attachment && (
                            <div className="mt-3 p-2 bg-surface-container-high rounded-xl flex items-center gap-3 border border-outline-variant">
                              <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
                                <FileText size={16} />
                              </div>
                              <div className="flex-1 text-[9px]">
                                <p className="font-bold text-on-surface">{msg.attachment.name}</p>
                                <p className="text-on-surface-variant">{msg.attachment.size}</p>
                              </div>
                              <Download size={14} className="text-on-surface-variant" />
                            </div>
                          )}
                        </div>
                        <span className={`text-[8px] text-on-surface-variant font-bold px-1 ${msg.sender === 'user' ? 'text-left' : 'text-right'}`}>{msg.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-surface-container border-t border-outline-variant">
                  <div className="flex items-center gap-2 bg-surface-container-high rounded-full p-1.5 pr-3 border border-outline-variant shadow-inner">
                    <button className="p-1.5 text-on-surface-variant"><PlusCircle size={20}/></button>
                    <input 
                      className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/60 py-1.5 text-xs" 
                      placeholder="اكتب رسالتك..." 
                    />
                    <button className="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-white shadow-md">
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

                  {activeTab === 'profile' && (
                    <motion.div 
                      key="profile"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-8 text-center py-12"
                    >
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl mx-auto">
                        <img src="https://picsum.photos/seed/mom/200/200" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold font-headline text-on-surface">والدة أحمد</h2>
                        <p className="text-on-surface-variant font-medium mt-1">عضو منذ يناير ٢٠٢٤</p>
                      </div>

                      <div className="max-w-md mx-auto grid grid-cols-1 gap-4 text-right">
                        {['إعدادات الحساب', 'ملف طفلك', 'التوثيقات الطبية', 'الإشعارات', 'تغيير اللغة'].map((item) => (
                          <button key={item} className="p-5 bg-surface-container rounded-xl flex justify-between items-center border border-outline-variant hover:bg-surface-container-high transition-all shadow-sm group">
                            <ChevronRight size={20} className="rotate-180 text-on-surface-variant group-hover:text-primary transition-colors" />
                            <span className="font-bold text-on-surface">{item}</span>
                          </button>
                        ))}
                        <button 
                          onClick={() => setIsLoggedIn(false)}
                          className="p-5 text-red-600 font-bold mt-4 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          تسجيل الخروج
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </main>

              <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 bg-surface-container/90 backdrop-blur-xl rounded-t-[1.5rem] shadow-2xl border-t border-outline-variant">
                <div className="flex justify-around items-center px-4 py-3 pb-6">
                  {tabs.map((tab) => (
                    <button 
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setSelectedExercise(null);
                      }}
                      className={`flex flex-col items-center justify-center py-2 px-4 transition-all duration-300 relative ${activeTab === tab.id ? 'text-primary' : 'text-on-surface-variant'}`}
                    >
                      {activeTab === tab.id && (
                        <motion.div 
                          layoutId="activeTab" 
                          className="absolute -top-1 w-12 h-12 bg-primary/10 rounded-full"
                        />
                      )}
                      <tab.icon size={22} className="relative z-10" />
                      <span className={`text-[10px] uppercase tracking-wider mt-1 relative z-10 font-bold transition-all ${activeTab === tab.id ? 'opacity-100' : 'opacity-70'}`}>
                        {tab.label}
                      </span>
                    </button>
                  ))}
                </div>
              </nav>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
