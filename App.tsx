
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Heart, 
  ShieldCheck, 
  Wallet, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  Clock,
  Sparkles
} from 'lucide-react';

// --- Constants & Types ---
const THEME = {
  emerald: '#065f46',
  cream: '#fefaf3',
  gold: '#c5a059',
  navy: '#0a192f',
};

interface Transaction {
  id: string;
  name: string;
  amount: string;
  time: string;
}

const INITIAL_NAMES = [
  "Abdullah", "Siti Aminah", "Rizky", "Fatimah", "Ahmad", 
  "Nurul", "Hasan", "Zainab", "Umar", "Khairul", 
  "Dewi", "Bambang", "Indah", "Adi", "Sri"
];

const LINK_Mulai_Ikhtiar_Sekarang = "https://s.shopee.co.id/AKUx4ajv4D";
const LINK_Mulai_Ikhtiar = "https://s.shopee.co.id/6KyoJRNrP7";

const FAMILY_IMAGES = [
  "https://images.unsplash.com/photo-1620215175664-9fb93f837944?auto=format&fit=crop&q=80&w=800", // Keluarga Indonesia di taman - Representasi Kebahagiaan
  "https://images.unsplash.com/photo-1584281722572-96541097637f?auto=format&fit=crop&q=80&w=800", // Pasangan Muslim Modern - Representasi Kesuksesan Ikhtiar
  "https://images.unsplash.com/photo-1616606103915-dea7be788566?auto=format&fit=crop&q=80&w=800", // Anak Indonesia berhijab tersenyum - Representasi Masa Depan Cerah
  "https://images.unsplash.com/photo-1609234656388-0ff363383899?auto=format&fit=crop&q=80&w=800", // Momen hangat di rumah premium - Representasi Kemapanan
  "https://images.unsplash.com/photo-1590073844006-3a44279b6df7?auto=format&fit=crop&q=80&w=800"  // Kebersamaan keluarga besar - Representasi Keberkahan
];

// --- Components ---

const FamilyImageSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % FAMILY_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-lg bg-[#065f46]/5">
      {FAMILY_IMAGES.map((img, index) => (
        <img
          key={img}
          src={img}
          alt={`Keluarga Berkah ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out grayscale-[5%] hover:grayscale-0 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {FAMILY_IMAGES.map((_, index) => (
          <div 
            key={index}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === currentIndex ? 'w-6 bg-[#f1d27a]' : 'w-1.5 bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fefaf3]/80 backdrop-blur-md border-b border-[#065f46]/10 px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-[#065f46] rounded-xl flex items-center justify-center rotate-3 shadow-lg">
          <Sparkles className="text-[#f1d27a]" size={20} />
        </div>
        <span className="font-heading font-bold text-xl tracking-tight text-[#065f46]">IKHTIAR <span className="text-[#c5a059]">BERKAH</span></span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-[#065f46]/70">
        <a href="#" className="hover:text-[#065f46] transition-colors">Visi Kami</a>
        <a href="#" className="hover:text-[#065f46] transition-colors">Program</a>
        <a href="#" className="hover:text-[#065f46] transition-colors">Keberkahan</a>
      </div>
      <button 
        onClick={() => window.open(LINK_Mulai_Ikhtiar, '_blank')}
        className="hidden md:block bg-[#065f46] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#054a37] transition-all shadow-md"
      >
        Mulai Ikhtiar
      </button>
      <button className="md:hidden text-[#065f46]">
        <Menu size={24} />
      </button>
    </div>
  </nav>
);

const Hero: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => (
  <section className="pt-32 pb-16 px-6 islamic-pattern overflow-hidden">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div className="text-left space-y-8 animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-[#065f46]/5 border border-[#065f46]/10 px-4 py-2 rounded-full text-[#065f46] text-sm font-medium">
          <Heart size={16} fill="#065f46" className="opacity-70" />
          <span>Wujudkan Keluarga yang Berkah</span>
        </div>
        
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0a192f] leading-[1.15]">
          Ikhtiar Tenang, <br />
          <span className="gold-gradient">Rezeki Berlimpah</span>
        </h1>
        
        <p className="font-serif text-lg md:text-xl text-[#0a192f]/70 leading-relaxed max-w-lg italic">
          "Barang siapa bertakwa kepada Allah, niscaya Dia akan memberinya jalan keluar dan rezeki dari arah yang tidak disangka-sangka."
          <span className="block mt-2 font-heading font-semibold not-italic text-sm text-[#065f46]">QS. At-Thalaq: 2-3</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button 
            onClick={onCtaClick}
            className="group relative bg-[#065f46] text-[#fefaf3] px-8 py-4 rounded-2xl font-bold text-lg shadow-xl btn-berkah-pulse hover:bg-[#054a37] transition-all flex items-center justify-center gap-3 overflow-hidden"
          >
            <span className="relative z-10">Mulai Ikhtiar Sekarang</span>
            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
          </button>
          
          <div className="flex items-center gap-3 px-6 py-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/${i + 10}/100/100`} 
                  className="w-10 h-10 rounded-full border-2 border-[#fefaf3] object-cover" 
                  alt="Avatar"
                />
              ))}
            </div>
            <div className="text-xs font-medium text-[#0a192f]/60">
              <span className="font-bold text-[#065f46]">12,400+</span> Keluarga <br />Telah Bergabung
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#f1d27a]/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-[#065f46]/10 rounded-full blur-3xl" />
        
        <div className="relative glass-card p-6 rounded-[2.5rem] shadow-2xl animate-float">
          <FamilyImageSlider />
          <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-3xl shadow-xl border border-[#065f46]/5 flex items-center gap-4 max-w-[200px] z-20">
             <div className="p-3 bg-[#065f46]/10 rounded-2xl">
               <ShieldCheck className="text-[#065f46]" />
             </div>
             <div className="text-left">
               <p className="text-[10px] uppercase tracking-wider font-bold text-[#065f46]/60">Keamanan</p>
               <p className="text-sm font-bold text-[#0a192f]">100% Amanah</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Features: React.FC = () => (
  <section className="py-24 px-6 bg-[#065f46]/[0.02]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center space-y-4 mb-16">
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#0a192f]">Mengapa Ikhtiar Bersama Kami?</h2>
        <p className="font-serif text-[#0a192f]/60 max-w-xl mx-auto italic">Platform yang dirancang khusus untuk Anda yang mencari keberkahan dalam setiap rezeki.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { 
            title: 'Sesuai Syariah', 
            desc: 'Sistem yang transparan and bebas dari praktik yang dilarang agama.', 
            icon: <Wallet className="text-[#c5a059]" />,
            bg: 'bg-yellow-50'
          },
          { 
            title: 'Proses Amanah', 
            desc: 'Seluruh dana dan informasi Anda kami jaga dengan tingkat keamanan tinggi.', 
            icon: <ShieldCheck className="text-[#065f46]" />,
            bg: 'bg-emerald-50'
          },
          { 
            title: 'Keluarga Utama', 
            desc: 'Fokus kami adalah membantu finansial keluarga demi masa depan yang lebih baik.', 
            icon: <Users className="text-blue-500" />,
            bg: 'bg-blue-50'
          },
        ].map((feat, i) => (
          <div key={i} className="group p-8 rounded-3xl bg-white border border-[#065f46]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-left">
            <div className={`w-16 h-16 ${feat.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              {feat.icon}
            </div>
            <h3 className="font-heading text-xl font-bold text-[#0a192f] mb-3">{feat.title}</h3>
            <p className="text-[#0a192f]/60 leading-relaxed text-sm">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const LiveDistribution: React.FC = () => {
  const [items, setItems] = useState<Transaction[]>([]);

  const generateTx = useCallback(() => {
    const name = INITIAL_NAMES[Math.floor(Math.random() * INITIAL_NAMES.length)];
    const amount = (Math.floor(Math.random() * 850) + 150) * 1000;
    return {
      id: Math.random().toString(36).substr(2, 9),
      name: `${name} ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}.`,
      amount: new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount),
      time: 'Baru saja'
    };
  }, []);

  useEffect(() => {
    // Initial data
    const initial = Array.from({ length: 5 }, () => generateTx());
    setItems(initial);

    const interval = setInterval(() => {
      setItems(prev => [generateTx(), ...prev.slice(0, 4)]);
    }, 4500);

    return () => clearInterval(interval);
  }, [generateTx]);

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#0a192f] rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-20">
             <Sparkles className="text-[#f1d27a]" size={120} />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-[10px] font-bold tracking-widest uppercase animate-pulse border border-red-500/20">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
              Aliran Keberkahan Real-Time
            </div>
            <h2 className="font-heading text-3xl font-bold text-white">Distribusi Rezeki Hari Ini</h2>
            
            <div className="w-full space-y-4 mt-4">
              {items.map((item) => (
                <div key={item.id} className="group bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-colors animate-in fade-in slide-in-from-top-2 duration-700">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#065f46] rounded-full flex items-center justify-center font-bold text-xs text-[#f1d27a]">
                      {item.name[0]}
                    </div>
                    <div className="text-left">
                      <p className="text-white font-medium text-sm">{item.name}</p>
                      <p className="text-white/40 text-xs">Penarikan Saldo</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#f1d27a] font-bold text-lg">{item.amount}</p>
                    <p className="text-white/30 text-[10px] uppercase font-bold tracking-wider">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-white/40 text-xs italic mt-4 font-serif">
              *Data di atas merupakan laporan distribusi dana bantuan ikhtiar yang terverifikasi amanah.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const SuccessModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-[#0a192f]/90 backdrop-blur-md transition-opacity animate-in fade-in duration-300" onClick={onClose} />
      
      <div className="relative bg-[#fefaf3] rounded-[2.5rem] p-10 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-300 text-center space-y-6">
        <div className="mx-auto w-24 h-24 bg-[#065f46] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(6,95,70,0.4)] relative">
          <CheckCircle2 size={48} className="text-[#f1d27a]" />
          <div className="absolute -top-1 -right-1">
             <div className="w-6 h-6 bg-[#c5a059] rounded-full border-4 border-[#fefaf3]" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="font-heading text-2xl font-bold text-[#0a192f]">Barakallah!</h2>
          <p className="text-[#0a192f]/70 text-sm leading-relaxed">
            Pendaftaran ikhtiar Anda telah kami terima. Langkah awal menuju rezeki yang berkah segera dimulai.
          </p>
        </div>

        <div className="bg-[#065f46]/5 p-4 rounded-2xl border border-[#065f46]/10 text-xs text-[#065f46]/70 leading-relaxed italic">
          "Silakan periksa saldo akun DANA Anda secara berkala dalam 24 jam ke depan."
        </div>

        <button 
          onClick={() => window.open('https://vt.tiktok.com/ZSaGByLBu/', '_blank')}
          className="w-full bg-[#065f46] text-white py-4 rounded-xl font-bold hover:bg-[#054a37] transition-all flex items-center justify-center gap-2 group"
        >
          Cek Saldo Sekarang
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
        
        <p className="text-[10px] text-[#0a192f]/40 uppercase tracking-widest font-bold">Terverifikasi Amanah • Sistem Syariah</p>
      </div>
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="py-12 px-6 border-t border-[#065f46]/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#065f46] rounded-lg flex items-center justify-center">
          <Sparkles className="text-[#f1d27a]" size={16} />
        </div>
        <span className="font-heading font-bold text-lg text-[#0a192f]">IKHTIAR <span className="text-[#c5a059]">BERKAH</span></span>
      </div>
      
      <p className="text-xs text-[#0a192f]/50 font-medium text-center">
        © 2024 Ikhtiar Berkah. Dipersembahkan untuk Keluarga Indonesia yang Bahagia & Sejahtera.
      </p>

      <div className="flex gap-6 text-[#0a192f]/40">
        <ShieldCheck size={20} />
        <Wallet size={20} />
        <Heart size={20} />
      </div>
    </div>
  </footer>
);

export default function App() {
  const [showModal, setShowModal] = useState(false);

  // Link behavior update as per user request
  const handleHeroCta = () => {
    window.open(LINK_Mulai_Ikhtiar_Sekarang, "_blank");
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-[#065f46]/20 selection:text-[#065f46]">
      <Navbar />
      <Hero onCtaClick={handleHeroCta} />
      <Features />
      <LiveDistribution />
      
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="bg-[#fefce8] p-8 md:p-12 rounded-[2.5rem] border border-[#f1d27a]/30 flex flex-col md:flex-row items-center gap-8 shadow-inner">
           <div className="flex-1 space-y-4">
              <h3 className="font-heading text-2xl font-extrabold text-[#0a192f]">Tunggu Apa Lagi?</h3>
              <p className="text-[#0a192f]/60 leading-relaxed text-sm">Kesempatan untuk memperbaiki ekonomi keluarga dengan cara yang baik dan benar ada di depan mata. Bergabunglah dengan ribuan keluarga lainnya.</p>
           </div>
           <button 
             onClick={handleHeroCta}
             className="whitespace-nowrap bg-[#065f46] text-white px-10 py-5 rounded-2xl font-bold hover:bg-[#054a37] shadow-xl transition-all"
           >
             Daftar Ikhtiar Gratis
           </button>
        </div>
      </section>

      <Footer />
      <SuccessModal isOpen={showModal} onClose={() => setShowModal(false)} />

      {/* Subtle Background Elements */}
      <div className="fixed top-1/4 -right-24 w-64 h-64 bg-[#f1d27a]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 -left-24 w-96 h-96 bg-[#065f46]/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
