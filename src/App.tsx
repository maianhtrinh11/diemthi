import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Loader2, AlertCircle, Menu, User, Calendar, Share2, Facebook, Twitter, GraduationCap, Sparkles, MessageSquare, BookOpen, Info, Send, HelpCircle, X } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { MOCK_SCHOOLS, MOCK_STUDENT_RESULTS, PROVINCES } from './mockData';
import { StudentResult, School } from './types';

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [activeTab, setActiveTab] = useState('lop-10');
  const [sbd, setSbd] = useState('');
  const [province, setProvince] = useState('hn');
  const [cutoffProvince, setCutoffProvince] = useState('hn');
  const [cutoffSearch, setCutoffSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StudentResult | null>(null);
  const [error, setError] = useState('');

  // Consultation states
  const [consultationQuery, setConsultationQuery] = useState('');
  const [isConsulting, setIsConsulting] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const [selectedWikiSchool, setSelectedWikiSchool] = useState<School | null>(null);

  const handleConsultationSearch = async (query: string = consultationQuery) => {
    if (!query.trim()) return;
    
    const userMessage = { role: 'user' as const, content: query };
    setChatMessages(prev => [...prev, userMessage]);
    setConsultationQuery('');
    setIsConsulting(true);
    
    try {
      // Manual history management since ai.chats.create might replace history completely on each call
      // The SDK says ai.chats.create({ model: "..." })
      
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "Bạn là một chuyên gia tư vấn tuyển sinh THPT tại Việt Nam. Khi cung cấp thông tin so sánh, điểm chuẩn 3 năm gần nhất hoặc danh sách nhiều trường, hãy ƯU TIÊN SỬ DỤNG định dạng BẢNG (table) để trình bày dữ liệu. Trình bày bằng Markdown ngắn gọn, dễ hiểu. Bạn đến từ Vivipedia.",
        },
      });

      // Sending messages sequentially to maintain history in the session object if we were keeping it alive,
      // but here we might want to pass the whole history to the contents if we weren't using the chat object's internal state.
      // However, the skill says chat.sendMessage only accepts { message: string }.
      
      // To simulate multi-turn with the persistent state I have:
      // We can't easily "restore" state to a new chat object with just sendMessage according to the skill's simple example.
      // But typically chat objects maintain state. Since I'm creating a new one, I should probably use generateContent with history.
      
      const history = chatMessages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
          { role: 'user', parts: [{ text: query }] }
        ],
        config: {
          systemInstruction: "Bạn là một chuyên gia tư vấn tuyển sinh THPT tại Việt Nam. Khi cung cấp thông tin so sánh, điểm chuẩn 3 năm gần nhất hoặc danh sách nhiều trường, hãy ƯU TIÊN SỬ DỤNG định dạng BẢNG (table) để trình bày dữ liệu. Trình bày bằng Markdown ngắn gọn, dễ hiểu. Bạn đến từ Vivipedia.",
        }
      });

      const text = response.text || 'Không thể lấy thông tin từ AI vào lúc này.';
      setChatMessages(prev => [...prev, { role: 'assistant', content: text }]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Có lỗi xảy ra khi kết nối với V-AI. Vui lòng thử lại sau.' }]);
    } finally {
      setIsConsulting(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sbd) {
      setError('Bạn chưa nhập số báo danh');
      return;
    }
    setError('');
    setLoading(true);
    setResult(null);

    // Simulate lookup
    setTimeout(() => {
      const found = MOCK_STUDENT_RESULTS[sbd];
      if (found) {
        setResult(found);
      } else {
        setError('Số báo danh không tồn tại hoặc chưa có điểm');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Vivipedia Style Header */}
      <header className="border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Menu size={20} className="text-slate-500 cursor-pointer" />
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-primary tracking-tighter">Vivi</span>
                <span className="text-2xl font-bold text-slate-800 tracking-tighter">pedia</span>
                <span className="ml-2 pl-2 border-l border-slate-300 text-sm font-medium text-slate-500 hidden sm:inline">Tra cứu điểm thi</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500 hidden sm:inline">Thứ sáu, 17/4/2026</span>
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <User size={16} className="text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sub Navigation */}
      <nav className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto flex px-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {[
            { id: 'lop-10', label: 'Điểm thi lớp 10' },
            { id: 'diem-chuan', label: 'Điểm chuẩn lớp 10' },
            { id: 'bien-dong', label: 'Tư vấn tuyển sinh' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'lop-10' ? (
            <motion.div
              key="lop-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Main Search Block */}
              <section className="bg-slate-50 rounded-lg p-6 sm:p-10 border border-slate-200 mb-8">
                <div className="max-w-2xl mx-auto text-center">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2 uppercase tracking-tight">Tra cứu điểm thi lớp 10 năm 2026</h2>
                  <p className="text-sm text-slate-500 mb-8 italic">Phối hợp cùng Sở GD&ĐT cung cấp dữ liệu chính xác nhất</p>

                  <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <Search size={18} />
                      </div>
                      <input
                        type="text"
                        value={sbd}
                        onChange={(e) => setSbd(e.target.value)}
                        placeholder="Nhập số báo danh..."
                        className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-300 rounded focus:border-primary outline-none transition-all shadow-sm"
                      />
                    </div>
                    <div className="sm:w-48 relative">
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded appearance-none focus:border-primary outline-none transition-all shadow-sm pr-10 cursor-pointer"
                      >
                        {PROVINCES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                      <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-primary hover:bg-primary-dark text-white font-bold py-3.5 px-8 rounded transition-colors shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {loading ? <Loader2 className="animate-spin" size={20} /> : 'TÌM KIẾM'}
                    </button>
                  </form>

                  {error && (
                    <div className="mt-4 text-primary text-sm font-medium flex items-center justify-center gap-2">
                      <AlertCircle size={16} />
                      {error}
                    </div>
                  )}
                </div>
              </section>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-2xl mx-auto"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold border-l-4 border-primary pl-3">Kết quả chi tiết</h3>
                    <div className="flex gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                        <Facebook size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-sky-400 transition-colors">
                        <Twitter size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                        <Share2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border text-center border-slate-200 rounded overflow-hidden shadow-sm">
                    <div className="bg-slate-50 border-b border-slate-200 py-4">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Thí sinh</span>
                      <span className="text-xl font-bold text-slate-800">{result.name}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 bg-white">
                      <div className="p-4 border-r border-slate-100">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Số báo danh</span>
                        <span className="text-lg font-mono font-bold">{result.sbd}</span>
                      </div>
                      <div className="p-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Hội đồng thi</span>
                        <span className="text-lg font-bold">{result.area}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50">
                              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-200">Môn thi</th>
                              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-200 text-center">Điểm số</th>
                            </tr>
                          </thead>
                          <tbody>
                            {result.scores.map((s) => (
                              <tr key={s.subject}>
                                <td className="px-4 py-3 text-sm font-medium border border-slate-100">{s.subject}</td>
                                <td className="px-4 py-3 text-sm font-bold border border-slate-100 text-center">{s.value.toFixed(1)}</td>
                              </tr>
                            ))}
                            <tr className="bg-slate-50/50">
                              <td className="px-4 py-4 text-sm font-bold border-t-2 border-primary">TỔNG ĐIỂM XÉT TUYỂN</td>
                              <td className="px-4 py-4 text-2xl font-black text-primary border-t-2 border-primary text-center leading-none">
                                {result.total.toFixed(1)}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-4 border-t border-slate-200">
                      <p className="text-xs text-slate-500 text-left flex items-start gap-2">
                        <AlertCircle size={14} className="shrink-0 mt-0.5" />
                        <span>Lưu ý: Kết quả trên chỉ mang tính chất tham khảo. Kết quả chính thức sẽ được gửi về trường và gia đình theo quy định của Sở GD&ĐT.</span>
                      </p>
                    </div>
                  </div>

              {/* AI Recommendation Box */}
              <div className="mt-8 bg-primary/5 border border-primary/20 rounded-lg overflow-hidden">
                <div className="bg-primary px-4 py-3 flex items-center gap-2">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-primary">
                    <span className="text-xs font-black">AI</span>
                  </div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-tight">V-AI: Gợi ý nguyện vọng phù hợp</h4>
                </div>
                
                <div className="p-4 sm:p-6 space-y-6">
                  {MOCK_SCHOOLS.filter(s => {
                    const lastYear = s.history.find(h => h.year === 2025)?.score || 0;
                    return result.total >= lastYear - 3 && result.total <= lastYear + 5;
                  }).map(school => {
                    const lastYear = school.history.find(h => h.year === 2025)?.score || 0;
                    const diff = result.total - lastYear;
                    
                    let status = { label: 'Cạnh tranh cao', color: 'text-red-600 bg-red-50 border-red-100' };
                    if (diff >= 2) status = { label: 'Rất an toàn', color: 'text-green-600 bg-green-50 border-green-100' };
                    else if (diff >= 0.5) status = { label: 'An toàn', color: 'text-blue-600 bg-blue-50 border-blue-100' };
                    else if (diff >= -0.5) status = { label: 'Vừa sức', color: 'text-orange-600 bg-orange-50 border-orange-100' };

                    return (
                      <div key={school.id} className="bg-white border border-slate-200 rounded-md p-4 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-2">
                            <h5 className="font-bold text-slate-800 text-lg">{school.name}</h5>
                            <button 
                              onClick={() => setSelectedWikiSchool(school)}
                              className="text-slate-400 hover:text-primary transition-colors"
                              title="Xem chi tiết tại Wiki"
                            >
                              <HelpCircle size={16} />
                            </button>
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${status.color}`}>
                              {status.label}
                            </span>
                          </div>
                          <div className="flex gap-4">
                            <div className="text-center px-3 border-r border-slate-100">
                              <p className="text-[10px] font-bold text-slate-400 uppercase">Tỷ lệ chọi</p>
                              <p className="text-sm font-bold text-slate-700">{school.competitionRatio2026}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-[10px] font-bold text-slate-400 uppercase">Chỉ tiêu</p>
                              <p className="text-sm font-bold text-slate-700">{school.quota2026}</p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {school.history.sort((a,b) => b.year - a.year).map(h => (
                            <div key={h.year} className="bg-slate-50 p-2 rounded text-center border border-slate-100">
                              <p className="text-[9px] font-bold text-slate-400 uppercase">{h.year}</p>
                              <p className={`text-sm font-bold ${h.year === 2025 ? 'text-primary' : 'text-slate-600'}`}>{h.score.toFixed(1)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <Sparkles size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 tracking-tight">Cần tư vấn chọn trường?</h4>
                        <p className="text-sm text-slate-500">Tìm kiếm những ngôi trường chất lượng cao ngoài công lập cho con em mình.</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setActiveTab('bien-dong');
                        const q = "Gợi ý một số trường THPT ngoài công lập phù hợp tại Hà Nội";
                        setConsultationQuery(q);
                        handleConsultationSearch(q);
                      }}
                      className="whitespace-nowrap bg-primary text-white hover:bg-primary-dark px-6 py-2.5 rounded-md text-sm font-bold transition-all shadow-md flex items-center gap-2"
                    >
                      Gợi ý trường ngoài công lập
                    </button>
                  </div>

                  <div className="p-4 bg-white/50 rounded-lg border border-dashed border-primary/30 flex items-center gap-3">
                    <div className="shrink-0 text-primary">
                      <GraduationCap size={24} />
                    </div>
                    <p className="text-xs text-slate-600 italic">
                      Dựa trên phân tích xu hướng 3 năm và dữ liệu tỷ lệ chọi 2026, các trường trên có xác suất trúng tuyển cao nhất cho điểm số của bạn.
                    </p>
                  </div>
                </div>
              </div>
                </motion.div>
              )}
            </motion.div>
          ) : activeTab === 'diem-chuan' ? (
            <motion.div
              key="diem-chuan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold border-l-4 border-primary pl-3">Điểm chuẩn vào lớp 10 năm 2026</h2>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={cutoffSearch}
                      onChange={(e) => setCutoffSearch(e.target.value)}
                      placeholder="Tìm tên trường..."
                      className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-md focus:border-primary outline-none transition-all shadow-sm text-sm"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  </div>

                  <div className="relative min-w-[200px]">
                    <select
                      value={cutoffProvince}
                      onChange={(e) => setCutoffProvince(e.target.value)}
                      className="w-full pl-4 pr-10 py-2 bg-white border border-slate-200 rounded-md appearance-none focus:border-primary outline-none transition-all shadow-sm text-sm font-medium cursor-pointer"
                    >
                      {PROVINCES.map((p) => (
                        <option key={p.id} value={p.id}>
                          Tỉnh/Thành: {p.name}
                        </option>
                      ))}
                    </select>
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto bg-white border border-slate-200 rounded shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100">STT</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100">Tên trường</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100 text-center">NV1 (2026)</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100 text-center">So với '25</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_SCHOOLS.filter(s => 
                      s.provinceId === cutoffProvince && 
                      s.name.toLowerCase().includes(cutoffSearch.toLowerCase())
                    ).map((school, index) => {
                      const lastYear = school.history.find(h => h.year === 2025)?.score || 0;
                      return (
                        <tr key={school.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-sm text-slate-500 border border-slate-100">{index + 1}</td>
                          <td className="px-4 py-3 text-sm font-bold text-slate-800 border border-slate-100 italic">
                            <div className="flex items-center gap-2">
                              {school.name}
                              <button 
                                onClick={() => setSelectedWikiSchool(school)}
                                className="text-slate-300 hover:text-primary transition-colors"
                              >
                                <HelpCircle size={14} />
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm font-black text-primary border border-slate-100 text-center">{school.cutoff2026}</td>
                          <td className="px-4 py-3 text-sm border border-slate-100 text-center">
                            {lastYear > 0 && (
                              <span className={school.cutoff2026 > lastYear ? 'text-red-500' : 'text-green-500'}>
                                {school.cutoff2026 > lastYear ? '▲' : '▼'} {Math.abs(school.cutoff2026 - lastYear).toFixed(2)}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : activeTab === 'bien-dong' ? (
            <motion.div
              key="bien-dong"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="bg-gradient-to-r from-primary to-primary-dark rounded-xl p-6 sm:p-10 text-white shadow-lg overflow-hidden relative">
                <div className="absolute top-0 right-0 opacity-10 -translate-y-1/4 translate-x-1/4">
                  <Sparkles size={240} />
                </div>
                
                <div className="relative z-10">
                  <h2 className="text-2xl sm:text-3xl font-black mb-4 uppercase tracking-tight">Đồng hành cùng cha mẹ học sinh</h2>
                  <p className="text-white/80 max-w-xl mb-8 leading-relaxed">
                    V-AI cung cấp thông tin tuyển sinh chính xác, phân tích chuyên sâu và gợi ý trường THPT phù hợp nhất cho con em bạn.
                  </p>

                  <div className="bg-white rounded-lg p-2 shadow-xl flex flex-col sm:flex-row gap-2">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input
                        type="text"
                        value={consultationQuery}
                        onChange={(e) => setConsultationQuery(e.target.value)}
                        placeholder="Nhập tên trường hoặc câu hỏi tư vấn..."
                        className="w-full pl-12 pr-4 py-3 text-slate-800 outline-none focus:ring-0"
                        onKeyDown={(e) => e.key === 'Enter' && handleConsultationSearch()}
                      />
                    </div>
                    <button
                      onClick={() => handleConsultationSearch()}
                      disabled={isConsulting}
                      className="bg-primary text-white font-bold px-8 py-3 rounded-md hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
                    >
                      {isConsulting ? <Loader2 className="animate-spin" size={20} /> : 'AI TƯ VẤN'}
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button 
                      onClick={() => {
                        const q = "Tóm tắt thông tin các trường THPT chuyên tại Hà Nội";
                        setConsultationQuery(q);
                        handleConsultationSearch(q);
                      }}
                      className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm transition-all flex items-center gap-2"
                    >
                      <Info size={12} />
                      Tư vấn thông tin trường THPT
                    </button>
                    <button 
                      onClick={() => {
                        const currentProv = PROVINCES.find(p => p.id === province)?.name || 'Hà Nội';
                        const q = `Danh sách các trường THPT Top tại ${currentProv}`;
                        setConsultationQuery(q);
                        handleConsultationSearch(q);
                      }}
                      className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm transition-all flex items-center gap-2"
                    >
                      <MapPin size={12} />
                      Các trường Top tại {PROVINCES.find(p => p.id === province)?.name || 'Hà Nội'}
                    </button>
                    <button 
                      onClick={() => {
                        const currentProv = PROVINCES.find(p => p.id === province)?.name || 'Hà Nội';
                        const q = `Các trường THPT ngoài công lập tốt tại ${currentProv}`;
                        setConsultationQuery(q);
                        handleConsultationSearch(q);
                      }}
                      className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-full backdrop-blur-sm transition-all flex items-center gap-2"
                    >
                      <Info size={12} />
                      Các trường cấp 3 ngoài công lập
                    </button>
                  </div>
                </div>
              </div>

              {chatMessages.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden flex flex-col min-h-[500px]"
                >
                  <div className="bg-primary px-6 py-4 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3 text-white">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        <span className="font-bold block text-sm">V-AI Trợ lý Tuyển sinh</span>
                        <span className="text-[10px] text-white/70">Đang trực tuyến • Sẵn sàng hỗ trợ</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setChatMessages([])}
                      className="text-white/60 hover:text-white text-xs font-medium"
                    >
                      Làm mới
                    </button>
                  </div>

                  <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 max-h-[600px] bg-slate-50/30">
                    {chatMessages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                      >
                        {msg.role === 'assistant' && (
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1">
                            <Sparkles size={16} />
                          </div>
                        )}
                        <div className={`max-w-[85%] sm:max-w-[75%] px-4 py-3 rounded-2xl shadow-sm ${
                          msg.role === 'user' 
                          ? 'bg-primary text-white rounded-tr-none' 
                          : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                        }`}>
                          {msg.role === 'assistant' ? (
                            <div className="prose prose-slate prose-sm max-w-none prose-p:leading-relaxed prose-headings:text-slate-900 prose-headings:font-bold prose-headings:mt-3 prose-headings:mb-1 prose-a:text-primary prose-strong:text-slate-900 prose-ul:my-2 prose-li:my-0.5 prose-table:my-4 prose-table:w-full prose-table:border-collapse prose-th:border prose-th:border-slate-200 prose-th:bg-slate-50 prose-th:p-2 prose-th:text-left prose-td:border prose-td:border-slate-200 prose-td:p-2">
                              <Markdown remarkPlugins={[remarkGfm]}>{msg.content}</Markdown>
                            </div>
                          ) : (
                            <p className="text-sm font-medium">{msg.content}</p>
                          )}
                        </div>
                        {msg.role === 'user' && (
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 mt-1">
                            <User size={16} />
                          </div>
                        )}
                      </motion.div>
                    ))}
                    {isConsulting && (
                      <div className="flex justify-start">
                        <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                          <Loader2 size={16} className="animate-spin text-primary" />
                          <span className="text-xs text-slate-400 font-medium italic">V-AI đang suy nghĩ...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-4 border-t border-slate-100 bg-white">
                    <div className="relative flex items-center gap-2">
                      <input
                        type="text"
                        value={consultationQuery}
                        onChange={(e) => setConsultationQuery(e.target.value)}
                        placeholder="Đặt câu hỏi tiếp theo cho V-AI..."
                        className="flex-1 bg-slate-100 border-none rounded-full px-5 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        onKeyDown={(e) => e.key === 'Enter' && handleConsultationSearch()}
                      />
                      <button
                        onClick={() => handleConsultationSearch()}
                        disabled={isConsulting || !consultationQuery.trim()}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          consultationQuery.trim() && !isConsulting 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Send size={18} />
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400 text-center mt-3">
                      Được cung cấp bởi V-AI • Gợi ý có thể thay đổi dựa trên tình hình thực tế
                    </p>
                  </div>
                </motion.div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm space-y-3">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                    <MessageSquare size={20} />
                  </div>
                  <h4 className="font-bold text-slate-800">Cộng đồng cha mẹ trên Duhat</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Tham gia thảo luận cùng 50,000+ phụ huynh đang có con thi vào lớp 10.</p>
                  <button className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    Tham gia ngay <span>→</span>
                  </button>
                </div>
                <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm space-y-3">
                  <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
                    <BookOpen size={20} />
                  </div>
                  <h4 className="font-bold text-slate-800">Cẩm nang tuyển sinh</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Tổng hợp kinh nghiệm chọn trường, ôn tập và thủ tục đăng ký nguyện vọng.</p>
                  <button className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    Xem chi tiết tại Vivipedia <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Footer style mock */}
        <footer className="mt-20 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <span className="text-lg font-black text-primary tracking-tighter">Vivi</span>
              <span className="text-lg font-bold text-slate-800 tracking-tighter">pedia</span>
              <p className="mt-4 text-xs text-slate-500 leading-relaxed max-w-lg">
                © Copyright 2026 Vivipedia.net. All rights reserved. Chịu trách nhiệm nội dung: Nguyễn Văn A. Giấy phép số 1234/GP-TTĐT do Sở Thông tin và Truyền thông Hà Nội cấp ngày 17/4/2026.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold text-slate-800">Liên hệ</span>
              <span className="text-xs text-slate-500">Tòa soạn: info@vivipedia.net</span>
              <span className="text-xs text-slate-500">Quảng cáo: 024.123.4567</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Wiki Modal */}
      <AnimatePresence>
        {selectedWikiSchool && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-3 text-primary">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 leading-none">{selectedWikiSchool.name}</h3>
                    <span className="text-[10px] text-slate-400 font-medium">Vivipedia: Cẩm nang tuyển sinh 2026</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedWikiSchool(null)}
                  className="w-8 h-8 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full flex items-center justify-center transition-all"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 sm:p-10">
                <div className="wiki-content prose prose-slate prose-sm max-w-none prose-headings:text-slate-900 prose-p:leading-relaxed prose-a:text-primary">
                  {selectedWikiSchool.description ? (
                    <Markdown remarkPlugins={[remarkGfm]}>{selectedWikiSchool.description}</Markdown>
                  ) : (
                    <div className="text-center py-12">
                      <Info className="mx-auto text-slate-200 mb-4" size={48} />
                      <h4 className="text-lg font-bold text-slate-800 mb-2">{selectedWikiSchool.name}</h4>
                      <p className="text-slate-500 mb-6 italic">Hiện tại chưa có thông tin Wiki chi tiết cho ngôi trường này. V-AI đang cập nhật dữ liệu từ Vivipedia.</p>
                      
                      <div className="bg-slate-50 rounded-lg p-4 text-left border border-slate-100">
                        <p className="font-bold text-xs text-slate-400 uppercase mb-3">Thông tin tổng quát</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase">Điểm 2026 (Dự kiến)</p>
                            <p className="font-bold text-primary">{selectedWikiSchool.cutoff2026}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase">Chỉ tiêu</p>
                            <p className="font-bold text-slate-700">{selectedWikiSchool.quota2026}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-4">
                <p className="text-[10px] text-slate-400 italic">© 2026 Vivipedia • Dữ liệu tin cậy cho cộng đồng</p>
                <button 
                  onClick={() => {
                    setActiveTab('bien-dong');
                    setConsultationQuery(`Cho tôi biết thêm thông tin về trường ${selectedWikiSchool.name}`);
                    handleConsultationSearch(`Cho tôi biết thêm thông tin về trường ${selectedWikiSchool.name}`);
                    setSelectedWikiSchool(null);
                  }}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                >
                  Hỏi V-AI thêm <Sparkles size={12} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
