import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Printer, 
  FileText, 
  Calculator, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Menu, 
  X,
  ArrowLeft,
  PhoneCall,
  Package,
  CreditCard
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F7F4] text-[#0D1F3C] font-cairo overflow-x-hidden" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#F9F7F4]/90 backdrop-blur-md z-50 border-b border-[#0D1F3C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#F5A623] rounded-xl flex items-center justify-center text-[#0D1F3C]">
                <Printer size={24} strokeWidth={2.5} />
              </div>
              <span className="font-jakarta font-bold text-2xl tracking-tight">PrintFlow</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 font-semibold">
              <a href="#features" className="hover:text-[#F5A623] transition-colors">المميزات</a>
              <a href="#how-it-works" className="hover:text-[#F5A623] transition-colors">كيف يعمل؟</a>
              <a href="#pricing" className="hover:text-[#F5A623] transition-colors">الأسعار</a>
              <div className="flex items-center gap-4">
                <a href="#" className="font-jakarta text-sm font-bold text-[#0D1F3C]/70 hover:text-[#0D1F3C] transition-colors">Connexion</a>
                <button className="bg-[#0D1F3C] text-white px-6 py-2.5 rounded-lg hover:bg-[#0D1F3C]/90 transition-all font-bold shadow-lg shadow-[#0D1F3C]/20 flex items-center gap-2">
                  جرب مجاناً
                </button>
              </div>
            </div>

            <button 
              className="md:hidden text-[#0D1F3C]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-[#0D1F3C]/10 px-4 pt-2 pb-6 shadow-xl"
          >
            <div className="flex flex-col gap-4 font-semibold text-lg">
              <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-gray-100">المميزات</a>
              <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-gray-100">كيف يعمل؟</a>
              <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-gray-100">الأسعار</a>
              <a href="#" className="py-2 font-jakarta text-left text-gray-600">Connexion</a>
              <button className="bg-[#0D1F3C] text-white px-6 py-3 rounded-lg font-bold mt-2 w-full">
                جرب مجاناً لمدة 14 يوم
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 halftone-bg -z-10"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-right"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5A623]/10 text-[#F5A623] font-bold text-sm mb-6 border border-[#F5A623]/20">
              <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse"></span>
              البرنامج الأول للمطابع في الجزائر
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-6 text-[#0D1F3C]">
              سيّر مطبعتك بذكاء، <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#F5A623] to-[#f7b74b]">ضاعف أرباحك.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
              تخلص من فوضى الأوراق والإكسيل. <span className="font-jakarta font-bold text-[#0D1F3C]">PrintFlow</span> يجمع لك التسعير (Devis)، الفوترة (Facturation)، ومتابعة الإنتاج في منصة واحدة سهلة الاستخدام.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#F5A623] text-[#0D1F3C] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#f7b74b] transition-all shadow-lg shadow-[#F5A623]/30 flex items-center justify-center gap-2">
                ابدأ تجربتك المجانية
                <ArrowLeft size={20} />
              </button>
              <button className="bg-white text-[#0D1F3C] border-2 border-[#0D1F3C]/10 px-8 py-4 rounded-xl font-bold text-lg hover:border-[#0D1F3C]/30 transition-all flex items-center justify-center gap-2">
                <PhoneCall size={20} />
                احجز عرضاً توضيحياً (Démo)
              </button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-gray-500 font-semibold">
              <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500"/> بدون بطاقة بنكية</div>
              <div className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500"/> دعم فني جزائري</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0D1F3C] to-[#1a365d] rounded-3xl transform rotate-3 scale-105 opacity-10 blur-xl"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Mockup Header */}
              <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="mx-auto bg-white px-4 py-1 rounded-md text-xs font-jakarta text-gray-400 border border-gray-200">app.printflow.dz</div>
              </div>
              {/* Mockup Content */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-xl">لوحة القيادة (Tableau de bord)</h3>
                  <div className="font-jakarta font-bold text-[#F5A623]">DA 450,000.00</div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <div className="text-blue-600 mb-2"><FileText size={20}/></div>
                    <div className="text-sm text-gray-600">طلبيات قيد الإنجاز</div>
                    <div className="font-bold text-xl font-jakarta mt-1">24</div>
                  </div>
                  <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                    <div className="text-amber-600 mb-2"><Calculator size={20}/></div>
                    <div className="text-sm text-gray-600">Devis en attente</div>
                    <div className="font-bold text-xl font-jakarta mt-1">12</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                    <div className="text-green-600 mb-2"><CreditCard size={20}/></div>
                    <div className="text-sm text-gray-600">ديون غير محصلة</div>
                    <div className="font-bold text-xl font-jakarta mt-1">DA 125k</div>
                  </div>
                </div>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center font-jakarta font-bold text-sm text-gray-500">
                          CMD
                        </div>
                        <div>
                          <div className="font-bold text-sm">طباعة كروت شخصية (Cartes Visite)</div>
                          <div className="text-xs text-gray-500 font-jakarta">Client: SARL El Amel</div>
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">En production</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-[#0D1F3C]">كل ما تحتاجه لإدارة مطبعتك</h2>
            <p className="text-lg text-gray-600">صممنا PrintFlow بناءً على احتياجات المطابع الجزائرية الحقيقية، لنوفر لك أدوات عملية تزيد من إنتاجيتك.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Calculator size={32} />,
                title: "تسعير ذكي وسريع (Devis)",
                desc: "احسب تكلفة الورق، الطباعة، والتشطيب (Finition) في ثوانٍ. أرسل Devis احترافي لعميلك بنقرة واحدة."
              },
              {
                icon: <Package size={32} />,
                title: "متابعة الإنتاج (Production)",
                desc: "تتبع حالة كل طلبية: في التصميم، قيد الطباعة، أو جاهزة للتسليم. لا مزيد من الطلبيات الضائعة."
              },
              {
                icon: <FileText size={32} />,
                title: "الفوترة والمالية (Facturation)",
                desc: "إصدار فواتير (Factures, Bons de livraison) متوافقة مع القوانين الجزائرية. متابعة دقيقة للديون والمدفوعات."
              },
              {
                icon: <Users size={32} />,
                title: "إدارة العملاء (CRM)",
                desc: "سجل كامل لكل عميل، طلباته السابقة، وأسعاره الخاصة. ابنِ علاقات أقوى مع زبائنك."
              },
              {
                icon: <TrendingUp size={32} />,
                title: "إحصائيات وتقارير",
                desc: "اعرف أرباحك الحقيقية، أكثر المنتجات مبيعاً، والعملاء الأكثر تعاملاً معك من خلال لوحة قيادة واضحة."
              },
              {
                icon: <Printer size={32} />,
                title: "إدارة المخزون (Stock)",
                desc: "راقب كميات الورق، الحبر، ومواد التشطيب. احصل على تنبيهات قبل نفاذ المخزون."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#F9F7F4] p-8 rounded-2xl border border-[#0D1F3C]/5 hover:border-[#F5A623]/50 transition-colors group"
              >
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-[#F5A623] mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#0D1F3C]">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-[#0D1F3C] text-white relative overflow-hidden">
        <div className="absolute inset-0 diagonal-lines opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">استثمار بسيط، عائد كبير</h2>
            <p className="text-lg text-gray-300">اختر الباقة التي تناسب حجم مطبعتك. بدون التزامات معقدة.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Pack Essentiel */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-2">الباقة الأساسية <span className="font-jakarta text-lg font-normal text-gray-400">(Essentiel)</span></h3>
              <p className="text-gray-400 mb-6">مثالية للمطابع الصغيرة ووكالات الإشهار.</p>
              <div className="mb-8">
                <span className="font-jakarta text-4xl font-bold">4,900</span>
                <span className="text-gray-400 ml-2">دج / شهر</span>
              </div>
              <ul className="space-y-4 mb-8">
                {['إدارة الطلبيات والتسعير', 'إصدار الفواتير (Factures & BL)', 'قاعدة بيانات العملاء', 'مستخدم واحد (1 Utilisateur)'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-[#F5A623]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white/10 hover:bg-white/20 text-white py-4 rounded-xl font-bold transition-colors">
                ابدأ الآن
              </button>
            </div>

            {/* Pack Pro */}
            <div className="bg-white text-[#0D1F3C] p-8 rounded-3xl relative transform md:-translate-y-4 shadow-2xl shadow-black/20">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F5A623] text-[#0D1F3C] px-4 py-1 rounded-full text-sm font-bold">
                الأكثر طلباً
              </div>
              <h3 className="text-2xl font-bold mb-2">باقة المحترفين <span className="font-jakarta text-lg font-normal text-gray-500">(Pro)</span></h3>
              <p className="text-gray-600 mb-6">للمطابع المتوسطة والكبيرة التي تحتاج تحكماً كاملاً.</p>
              <div className="mb-8">
                <span className="font-jakarta text-4xl font-bold">9,900</span>
                <span className="text-gray-500 ml-2">دج / شهر</span>
              </div>
              <ul className="space-y-4 mb-8">
                {['كل ميزات الباقة الأساسية', 'إدارة المخزون المتقدمة', 'إحصائيات وتقارير مفصلة', 'تعدد المستخدمين (حتى 5)', 'دعم فني أولوية'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-[#F5A623]" />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-[#F5A623] hover:bg-[#f7b74b] text-[#0D1F3C] py-4 rounded-xl font-bold transition-colors shadow-lg shadow-[#F5A623]/30">
                ابدأ تجربتك المجانية
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#F5A623] text-[#0D1F3C] text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">مستعد لتطوير مطبعتك؟</h2>
          <p className="text-xl mb-10 font-medium opacity-90">انضم إلى عشرات المطابع الجزائرية التي تعتمد على PrintFlow يومياً.</p>
          <button className="bg-[#0D1F3C] text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-[#1a365d] transition-all shadow-xl flex items-center justify-center gap-3 mx-auto">
            أنشئ حسابك مجاناً
            <ArrowLeft size={24} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0D1F3C] text-white pt-16 pb-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#F5A623] rounded-lg flex items-center justify-center text-[#0D1F3C]">
                  <Printer size={20} strokeWidth={2.5} />
                </div>
                <span className="font-jakarta font-bold text-2xl tracking-tight">PrintFlow</span>
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed">
                الحل الشامل لإدارة المطابع في الجزائر. صُمم بأيادي جزائرية ليلبي احتياجات السوق المحلي.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-[#F5A623] transition-colors">المميزات</a></li>
                <li><a href="#pricing" className="hover:text-[#F5A623] transition-colors">الأسعار</a></li>
                <li><a href="#" className="hover:text-[#F5A623] transition-colors">الأسئلة الشائعة</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">تواصل معنا</h4>
              <ul className="space-y-2 text-gray-400 font-jakarta">
                <li>contact@printflow.dz</li>
                <li dir="ltr" className="text-right">+213 (0) 555 12 34 56</li>
                <li className="font-cairo mt-4">الجزائر العاصمة، الجزائر</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} PrintFlow. جميع الحقوق محفوظة.</p>
            <div className="flex gap-4 font-jakarta">
              <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
              <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
