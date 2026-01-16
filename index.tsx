import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Target, Eye, Award, TrendingUp, Users, 
  Lightbulb, ShieldCheck, Handshake, MessageSquare, 
  ChevronRight, Briefcase, GraduationCap,
  Home, Info, Phone, LogIn, Save, Edit, Trash2, Plus, LogOut, Settings, Layout, Image as ImageIcon, Eye as ViewIcon, Monitor, Smartphone, CheckCircle2, X, Type, Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Constants & Types ---
const STORAGE_KEY = 'ilal_cms_v5';

const INITIAL_DATA = {
  logos: {
    main: "إلال التنمية",
    sub: "ILAL AL-TANMIYAH"
  },
  hero: {
    title: "إلال التنمية | 2026",
    subtitle: "تجربة ناضجة في التطوير المؤسسي، الاستثمار الاجتماعي، وصناعة الأثر المستدام.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1600"
  },
  about: {
    title: "بنينا الخبرة لنبني المستقبل",
    intro: "تتمتع \"إلال التنمية\" بخبرة تراكمية تزيد عن 10 سنوات في مجالات التسويق وإدارة المشاريع، حيث نعمل بشغف لتحويل التطلعات إلى نتائج ملموسة.",
    namingStory: "\"إلال\" يرمز للجبل الذي يتكون بمرور الزمن، شاهقاً ليوفر رؤية أوضح وأبعد. تماماً كجبل إلال، نُبنى بالخبرات لنقدم لشركائنا منظوراً استراتيجياً يتجاوز الأفق.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000"
  },
  visionMission: {
    vision: "أن تكون شركة إلال التنمية نموذجًا وطنيًا رائدًا في التطوير المؤسسي، الاستثمار الاجتماعي، وصناعة الأثر المستدام عبر حلول عملية، مبتكرة، وقابلة للتوسع.",
    mission: "تمكين الجهات والمؤسسات من تحقيق أثر فعال ومستدام، من خلال حلول تطويرية، تشغيلية، تدريبية، وتقنية تُبنى على فهم عميق للاحتياج."
  },
  objectives: [
    "صناعة أثر تنموي قابل للقياس والاستدامة",
    "رفع جاهزية المنظمات المؤسسية والتشغيلية",
    "تمكين القيادات والفرق من أدوات التنفيذ الفعال",
    "تطوير نماذج استدامة مالية مبتكرة"
  ],
  values: [
    { name: "الابتكار", desc: "حلول غير تقليدية قابلة للتطبيق" },
    { name: "الأثر", desc: "ما لا يُقاس لا يُعد إنجازًا" },
    { name: "الاحترافية", desc: "جودة تنفيذ تتجاوز التوقوات" }
  ],
  pathways: [
    {
      title: "التسويق والاتصال المؤسسي",
      desc: "بناء الهوية ونشر الرسالة بفعالية.",
      items: ["الهوية المؤسسية (Branding)", "إطلاق وإدارة الحملات التسويقية"]
    },
    {
      title: "إدارة المشاريع",
      desc: "تحويل الأفكار إلى واقع تشغيلي محكم.",
      items: ["تصميم المبادرات والمشاريع", "التشغيل والإشراف الميداني"]
    }
  ]
};

// --- API Service ---
const api = {
  getContent: () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return INITIAL_DATA;
      
      const parsed = JSON.parse(saved);
      
      // Deep merge with INITIAL_DATA to ensure no missing keys (Fixes the undefined title error)
      return {
        ...INITIAL_DATA,
        ...parsed,
        logos: { ...INITIAL_DATA.logos, ...(parsed.logos || {}) },
        hero: { ...INITIAL_DATA.hero, ...(parsed.hero || {}) },
        about: { ...INITIAL_DATA.about, ...(parsed.about || {}) },
        visionMission: { ...INITIAL_DATA.visionMission, ...(parsed.visionMission || {}) },
        objectives: Array.isArray(parsed.objectives) ? parsed.objectives : INITIAL_DATA.objectives,
        values: Array.isArray(parsed.values) ? parsed.values : INITIAL_DATA.values,
        pathways: Array.isArray(parsed.pathways) ? parsed.pathways : INITIAL_DATA.pathways,
      };
    } catch (e) {
      console.error("Failed to parse storage:", e);
      return INITIAL_DATA;
    }
  },
  saveContent: (content) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      return true;
    } catch (e) {
      return false;
    }
  }
};

const handleSmoothScroll = (e, id) => {
  if (e && e.preventDefault) e.preventDefault();
  const element = document.getElementById(id);
  if (element) {
    const offset = 80;
    window.scrollTo({ top: element.offsetTop - offset, behavior: 'smooth' });
  }
};

// --- Frontend Sections ---

const Navbar = ({ data, onShowAdmin }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logos = data?.logos || INITIAL_DATA.logos;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 md:transition-all ${scrolled ? 'glass-header shadow-md py-2' : 'bg-primary/90 backdrop-blur-sm py-4 md:bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex flex-col items-start leading-none cursor-pointer" onClick={(e) => handleSmoothScroll(e, 'home')}>
            <span className={`font-extrabold text-2xl tracking-tighter transition-colors ${scrolled ? 'text-primary' : 'text-white'}`}>{logos.main}</span>
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">{logos.sub}</span>
          </div>
          <div className="hidden md:flex items-center space-x-reverse space-x-8">
            {['home', 'about', 'pathways', 'contact'].map(id => (
              <a key={id} href={`#${id}`} onClick={(e) => handleSmoothScroll(e, id)} className={`text-sm font-bold transition-colors ${scrolled ? 'text-gray-700 hover:text-accent' : 'text-white hover:text-accent'}`}>
                {id === 'home' ? 'الرئيسية' : id === 'about' ? 'عن الشركة' : id === 'pathways' ? 'خدماتنا' : 'اتصل بنا'}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden sm:block bg-accent hover:bg-[#008f80] text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-lg">ابدأ الآن</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ data }) => {
  const hero = data?.hero || INITIAL_DATA.hero;
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0">
        <img src={hero.image} alt="Background" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-primary"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight">{hero.title}</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed font-light">"{hero.subtitle}"</motion.p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#about" onClick={(e) => handleSmoothScroll(e, 'about')} className="bg-accent hover:bg-[#008f80] text-white px-10 py-4 rounded-lg font-bold transition-all shadow-xl flex items-center justify-center gap-2">اكتشف تجربتنا <ChevronRight size={20} className="rotate-180" /></a>
          <a href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')} className="border-2 border-white/30 hover:bg-white/10 text-white px-10 py-4 rounded-lg font-bold transition-all">تواصل معنا</a>
        </div>
      </div>
    </section>
  );
};

const About = ({ data }) => {
  const about = data || INITIAL_DATA.about;
  return (
    <section id="about" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <span className="text-accent font-bold tracking-widest mb-4 block text-lg uppercase">من نحن</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6 leading-tight">{about.title}</h2>
          <p className="text-darkGray text-lg mb-8 leading-relaxed font-medium">{about.intro}</p>
          <div className="bg-lightGray p-8 rounded-2xl border-r-4 border-accent shadow-sm">
            <h3 className="text-xl font-bold text-primary mb-3">قصة التسمية</h3>
            <p className="text-darkGray italic font-medium">"{about.namingStory}"</p>
          </div>
        </div>
        <div className="relative order-1 lg:order-2">
          <img src={about.image} alt="About Us" className="rounded-3xl shadow-2xl object-cover aspect-video lg:aspect-square" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-2xl flex items-center justify-center shadow-xl text-white text-center">
            <div><span className="text-3xl font-extrabold">10+</span><p className="text-[10px] font-bold">سنوات خبرة</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- CMS Admin Panel ---

const AdminDashboard = ({ data, onSave, onLogout }) => {
  const [activeTab, setActiveTab] = useState('logos');
  const [localData, setLocalData] = useState(data);
  const [isSaving, setIsSaving] = useState(false);

  const tabs = [
    { id: 'logos', name: 'الهوية والشعار', icon: <Type size={18} /> },
    { id: 'hero', name: 'قسم الترحيب', icon: <Layout size={18} /> },
    { id: 'about', name: 'النبذة والتعريف', icon: <Info size={18} /> },
    { id: 'vision', name: 'الرؤية والرسالة', icon: <Eye size={18} /> },
    { id: 'objectives', name: 'الأهداف الاستراتيجية', icon: <TrendingUp size={18} /> },
    { id: 'values', name: 'القيم الجوهرية', icon: <Award size={18} /> },
    { id: 'pathways', name: 'المسارات والخدمات', icon: <Briefcase size={18} /> }
  ];

  const handleUpdate = (section, field, value) => {
    setLocalData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const addItem = (section, template) => {
    setLocalData(prev => ({
      ...prev,
      [section]: [...prev[section], template]
    }));
  };

  const removeItem = (section, index) => {
    setLocalData(prev => {
      const newList = [...prev[section]];
      newList.splice(index, 1);
      return { ...prev, [section]: newList };
    });
  };

  const save = () => {
    setIsSaving(true);
    setTimeout(() => {
      onSave(localData);
      setIsSaving(false);
      alert('تم حفظ كافة التعديلات بنجاح!');
    }, 600);
  };

  const CMSInput = ({ label, value, onChange, type = "text", rows = 1 }) => (
    <div className="w-full">
      <label className="text-xs font-bold text-gray-500 block mb-2 uppercase tracking-wide">{label}</label>
      {type === "textarea" ? (
        <textarea
          rows={rows}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 bg-white text-primary font-bold focus:border-accent outline-none transition-all placeholder:text-gray-300 shadow-sm"
        />
      ) : (
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 bg-white text-primary font-bold focus:border-accent outline-none transition-all placeholder:text-gray-300 shadow-sm"
        />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col md:flex-row">
      <aside className="w-full md:w-72 bg-primary text-white flex flex-col shadow-2xl z-40">
        <div className="p-8 border-b border-white/10 bg-black/5">
          <h2 className="text-xl font-extrabold tracking-tighter">إلال للنظم الإدارية</h2>
          <p className="text-[10px] text-accent font-bold uppercase tracking-widest mt-1">CMS Control Console</p>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-bold text-sm ${activeTab === tab.id ? 'bg-accent text-white shadow-xl scale-[1.02]' : 'hover:bg-white/5 opacity-60 hover:opacity-100'}`}>
              {tab.icon} {tab.name}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-white/10">
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/10 hover:bg-red-500 text-white font-bold text-xs transition-all border border-red-500/20">
            <LogOut size={14} /> تسجيل خروج الإدارة
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen">
        <header className="bg-white border-b px-10 py-6 flex justify-between items-center shrink-0 shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-primary flex items-center gap-2">
              تعديل <span className="text-accent underline decoration-accent/30">{tabs.find(t => t.id === activeTab).name}</span>
            </h1>
            <p className="text-xs text-gray-400 font-bold mt-1">تعديل المحتوى المباشر الذي يظهر للعملاء والشركاء</p>
          </div>
          <button onClick={save} disabled={isSaving} className="bg-accent hover:bg-[#008f80] disabled:bg-gray-300 text-white px-10 py-3.5 rounded-xl font-black shadow-lg transition-all flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0">
            {isSaving ? 'جاري الحفظ...' : <><Save size={20}/> حفظ ونشر التعديلات</>}
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-10 bg-[#F9FAFB]">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-8 pb-32">
            
            {activeTab === 'logos' && (
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-8">
                <div className="flex items-center gap-3 mb-2 border-b pb-4">
                  <div className="p-2 bg-accent/10 rounded-lg text-accent"><Type size={24}/></div>
                  <h3 className="font-black text-primary text-xl">تحكم الهوية (Logo)</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CMSInput label="اسم الشركة الرئيسي" value={localData.logos.main} onChange={(val) => setLocalData({...localData, logos: {...localData.logos, main: val}})} />
                  <CMSInput label="اسم الشركة الفرعي (انجليزي)" value={localData.logos.sub} onChange={(val) => setLocalData({...localData, logos: {...localData.logos, sub: val}})} />
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <p className="text-[10px] text-gray-400 font-bold mb-2">معاينة مباشرة للشعار:</p>
                  <div className="flex flex-col items-start leading-none p-4 bg-primary rounded-lg">
                    <span className="text-white font-extrabold text-2xl">{localData.logos.main}</span>
                    <span className="text-accent text-[8px] font-bold tracking-widest">{localData.logos.sub}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'hero' && (
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-6">
                <h3 className="font-black text-primary text-xl border-b pb-4">محتوى الواجهة الرئيسية</h3>
                <CMSInput label="العنوان الرئيسي العريض" value={localData.hero.title} onChange={(val) => handleUpdate('hero', 'title', val)} />
                <CMSInput label="الوصف التعريفي" type="textarea" rows={3} value={localData.hero.subtitle} onChange={(val) => handleUpdate('hero', 'subtitle', val)} />
                <CMSInput label="رابط صورة الخلفية (URL)" value={localData.hero.image} onChange={(val) => handleUpdate('hero', 'image', val)} />
              </div>
            )}

            {activeTab === 'about' && (
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-6">
                <h3 className="font-black text-primary text-xl border-b pb-4">تحرير النبذة (من نحن)</h3>
                <CMSInput label="عنوان قسم النبذة" value={localData.about.title} onChange={(val) => handleUpdate('about', 'title', val)} />
                <CMSInput label="النص التعريفي (المقدمة)" type="textarea" rows={4} value={localData.about.intro} onChange={(val) => handleUpdate('about', 'intro', val)} />
                <CMSInput label="قصة التسمية" type="textarea" rows={3} value={localData.about.namingStory} onChange={(val) => handleUpdate('about', 'namingStory', val)} />
                <CMSInput label="رابط الصورة الجانبية" value={localData.about.image} onChange={(val) => handleUpdate('about', 'image', val)} />
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-8">
                <h3 className="font-black text-primary text-xl border-b pb-4">الرؤية والرسالة</h3>
                <CMSInput label="رؤية الشركة" type="textarea" rows={4} value={localData.visionMission.vision} onChange={(val) => handleUpdate('visionMission', 'vision', val)} />
                <CMSInput label="رسالة الشركة" type="textarea" rows={4} value={localData.visionMission.mission} onChange={(val) => handleUpdate('visionMission', 'mission', val)} />
              </div>
            )}

            {activeTab === 'objectives' && (
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <h3 className="font-black text-primary text-xl">الأهداف الاستراتيجية</h3>
                  <button onClick={() => addItem('objectives', "هدف تنموي جديد...")} className="bg-primary text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2"><Plus size={16}/> إضافة هدف</button>
                </div>
                <div className="space-y-3">
                  {localData.objectives.map((obj, i) => (
                    <div key={i} className="flex gap-2">
                      <CMSInput label={`الهدف ${i+1}`} value={obj} onChange={(val) => {
                        const newList = [...localData.objectives];
                        newList[i] = val;
                        setLocalData({...localData, objectives: newList});
                      }} />
                      <button onClick={() => removeItem('objectives', i)} className="mt-7 text-red-400 hover:bg-red-50 p-3 rounded-xl transition-colors"><Trash2 size={20}/></button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'pathways' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="font-black text-primary text-xl">إدارة الخدمات والمسارات</h3>
                  <button onClick={() => addItem('pathways', {title: "مسار جديد", desc: "وصف المسار الجديد", items: ["ميزة أولى"]})} className="bg-accent text-white px-8 py-3 rounded-xl text-sm font-black shadow-lg">إضافة مسار جديد</button>
                </div>
                {localData.pathways.map((p, i) => (
                  <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative">
                    <button onClick={() => removeItem('pathways', i)} className="absolute top-6 left-6 text-red-400 hover:bg-red-50 p-2 rounded-lg"><Trash2 size={20}/></button>
                    <div className="space-y-4">
                      <CMSInput label="اسم المسار" value={p.title} onChange={(val) => {
                        const newList = [...localData.pathways];
                        newList[i].title = val;
                        setLocalData({...localData, pathways: newList});
                      }} />
                      <CMSInput label="وصف المسار" type="textarea" rows={2} value={p.desc} onChange={(val) => {
                        const newList = [...localData.pathways];
                        newList[i].desc = val;
                        setLocalData({...localData, pathways: newList});
                      }} />
                      <div className="border-t pt-4">
                        <label className="text-[10px] font-black text-gray-400 uppercase mb-3 block">النقاط والمميزات:</label>
                        <div className="space-y-2">
                          {p.items.map((item, ii) => (
                            <div key={ii} className="flex gap-2">
                              <input value={item} onChange={(e) => {
                                const newList = [...localData.pathways];
                                newList[i].items[ii] = e.target.value;
                                setLocalData({...localData, pathways: newList});
                              }} className="flex-1 px-4 py-2 border-2 border-gray-50 rounded-xl bg-gray-50 text-primary font-bold focus:border-accent outline-none" />
                              <button onClick={() => {
                                const newList = [...localData.pathways];
                                newList[i].items.splice(ii, 1);
                                setLocalData({...localData, pathways: newList});
                              }} className="text-red-300 hover:text-red-500"><X size={16}/></button>
                            </div>
                          ))}
                          <button onClick={() => {
                            const newList = [...localData.pathways];
                            newList[i].items.push("ميزة إضافية...");
                            setLocalData({...localData, pathways: newList});
                          }} className="text-xs text-accent font-bold mt-2 flex items-center gap-1 hover:underline"><Plus size={14}/> إضافة نقطة مميزة</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

const App = () => {
  const [data, setData] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    setData(api.getContent());

    // Add keyboard shortcut for admin access
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setShowLogin(true);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleSave = (newData) => {
    api.saveContent(newData);
    setData(newData);
  };

  if (!data) return <div className="h-screen flex items-center justify-center bg-white"><div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div></div>;

  const logos = data?.logos || INITIAL_DATA.logos;

  if (isAdmin) {
    return <AdminDashboard data={data} onSave={handleSave} onLogout={() => setIsAdmin(false)} />;
  }

  return (
    <div className="min-h-screen bg-white selection:bg-accent/30 selection:text-white">
      {showLogin && (
        <div className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-sm text-center">
            <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center text-accent mx-auto mb-6"><Settings size={40}/></div>
            <h2 className="text-2xl font-black text-primary mb-2">بوابة التحكم</h2>
            <p className="text-xs text-gray-400 mb-8 font-bold">أدخل كلمة المرور لتعديل محتوى الموقع</p>
            <input 
              type="password" 
              autoFocus
              placeholder="••••••••" 
              className="w-full px-6 py-4 border-2 border-gray-100 rounded-2xl mb-4 text-center font-bold outline-none focus:border-accent transition-all text-xl" 
              onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.value === 'admin123' && (setIsAdmin(true), setShowLogin(false))}
            />
            <button onClick={() => setShowLogin(false)} className="text-gray-400 text-sm font-bold hover:text-red-500 transition-colors">إغلاق النافذة</button>
          </motion.div>
        </div>
      )}

      <Navbar data={data} onShowAdmin={() => setShowLogin(true)} />
      
      <main className="md:pb-0 pb-16">
        <Hero data={data} />
        <About data={data.about} />
        
        <section id="vision" className="py-24 bg-lightGray scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div whileHover={{ y: -5 }} className="bg-white p-12 rounded-[2.5rem] shadow-xl border-t-8 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary"><Eye size={36} /></div>
              <h3 className="text-2xl font-black text-primary mb-6">رؤيتنا</h3>
              <p className="text-darkGray leading-relaxed text-lg font-medium">"{data.visionMission?.vision || ""}"</p>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="bg-white p-12 rounded-[2.5rem] shadow-xl border-t-8 border-accent">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 text-accent"><Target size={36} /></div>
              <h3 className="text-2xl font-black text-primary mb-6">رسالتنا</h3>
              <p className="text-darkGray leading-relaxed text-lg font-medium">"{data.visionMission?.mission || ""}"</p>
            </motion.div>
          </div>
        </section>

        <section id="objectives" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center mb-16">
            <h2 className="text-4xl font-black text-primary mb-4">أهدافنا الاستراتيجية</h2>
            <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(data.objectives || []).map((obj, i) => (
              <div key={i} className="p-8 bg-lightGray rounded-3xl border border-gray-50 hover:shadow-2xl hover:bg-white transition-all group">
                <TrendingUp className="text-accent mb-4 group-hover:scale-110 transition-transform" size={32} />
                <p className="font-black text-primary leading-tight text-lg">{obj}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-24 bg-primary text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 text-center mb-16 relative z-10">
            <h2 className="text-4xl font-black mb-4">قيمنا الجوهرية</h2>
            <p className="text-gray-300 font-bold">الأسس الراسخة التي نؤمن بها ونعمل بمقتضاها</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {(data.values || []).map((v, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="w-16 h-16 shrink-0 bg-white/10 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-lg"><Award size={32}/></div>
                <div>
                  <h4 className="text-xl font-black mb-2 text-accent">{v.name}</h4>
                  <p className="text-gray-300 font-medium leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="pathways" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center mb-16">
            <h2 className="text-4xl font-black text-primary mb-4">خدماتنا ومساراتنا</h2>
            <p className="text-darkGray font-bold">حلول متكاملة تُبنى على فهم عميق للاحتياج الفعلي</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {(data.pathways || []).map((p, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[3rem] shadow-xl border-b-[12px] border-accent flex flex-col hover:shadow-2xl transition-all border border-gray-50">
                <div className="text-primary mb-8 flex justify-between items-center">
                  <Briefcase size={60}/>
                  <span className="text-[10px] font-black uppercase text-gray-300 tracking-[0.3em]">Pathway {idx+1}</span>
                </div>
                <h3 className="text-3xl font-black text-primary mb-4">{p.title}</h3>
                <p className="text-darkGray mb-8 font-medium leading-relaxed text-lg">{p.desc}</p>
                <ul className="space-y-4 mt-auto">
                  {(p.items || []).map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-darkGray font-bold text-base"><CheckCircle2 size={20} className="text-accent shrink-0" />{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-primary border-t border-white/20 z-50 shadow-lg">
        <div className="grid grid-cols-4 h-16">
          {[
            { id: 'home', label: 'الرئيسية', icon: Home },
            { id: 'about', label: 'عن الشركة', icon: Info },
            { id: 'pathways', label: 'خدماتنا', icon: Briefcase },
            { id: 'contact', label: 'اتصل بنا', icon: Phone }
          ].map(item => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleSmoothScroll(e, item.id)}
                className="flex flex-col items-center justify-center gap-1 text-white/80 hover:text-accent transition-colors"
              >
                <Icon size={20} />
                <span className="text-xs font-medium">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>

      <footer id="contact" className="bg-lightGray pt-24 pb-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-right">
          <div>
            <div className="flex flex-col items-start leading-none mb-6">
               <span className="font-black text-4xl text-primary">{logos.main}</span>
               <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em] mt-1">{logos.sub}</span>
            </div>
            <p className="text-darkGray font-medium max-w-sm leading-relaxed">تجربة ناضجة في التطوير المؤسسي، الاستثمار الاجتماعي، وصناعة الأثر المستدام.</p>
          </div>
          <div className="flex flex-col items-center">
            <h4 className="font-black text-primary mb-6 text-xl">تواصل معنا</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:info@ilal-tanmiyah.sa" className="text-accent font-black hover:underline text-lg">info@ilal-tanmiyah.sa</a>
            </div>
          </div>
          <div className="flex flex-col justify-end items-center md:items-end">
            <p className="text-gray-400 text-xs font-black">© جميع الحقوق محفوظة لشركة {logos.main} - 2026</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
