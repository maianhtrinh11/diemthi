import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Loader2, AlertCircle, Menu, User, Calendar, Share2, Facebook, Twitter, GraduationCap } from 'lucide-react';
import { MOCK_SCHOOLS, MOCK_STUDENT_RESULTS, PROVINCES } from './mockData';
import { StudentResult } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('lop-10');
  const [sbd, setSbd] = useState('');
  const [province, setProvince] = useState('hn');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StudentResult | null>(null);
  const [error, setError] = useState('');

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
            { id: 'thpt', label: 'Điểm thi THPT' },
            { id: 'diem-chuan', label: 'Điểm chuẩn' },
            { id: 'bien-dong', label: 'Biến động điểm' },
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
                  <h4 className="text-sm font-bold text-white uppercase tracking-tight">ViviAI: Gợi ý nguyện vọng phù hợp</h4>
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
                          <div>
                            <h5 className="font-bold text-slate-800 text-lg">{school.name}</h5>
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
              <h2 className="text-2xl font-bold mb-6 border-l-4 border-primary pl-3">Điểm chuẩn vào lớp 10 năm 2026</h2>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100">STT</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100">Tên trường</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100 text-center">NV1</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100 text-center">NV2</th>
                      <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase border border-slate-100 text-center">So với '25</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_SCHOOLS.map((school, index) => (
                      <tr key={school.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-sm text-slate-500 border border-slate-100">{index + 1}</td>
                        <td className="px-4 py-3 text-sm font-bold text-slate-800 border border-slate-100">{school.name}</td>
                        <td className="px-4 py-3 text-sm font-black text-primary border border-slate-100 text-center">{school.cutoff2026}</td>
                        <td className="px-4 py-3 text-sm text-slate-600 border border-slate-100 text-center">{(school.cutoff2026 + 1.5).toFixed(1)}</td>
                        <td className="px-4 py-3 text-sm border border-slate-100 text-center">
                          {school.cutoff2025 && (
                            <span className={school.cutoff2026 > school.cutoff2025 ? 'text-red-500' : 'text-green-500'}>
                              {school.cutoff2026 > school.cutoff2025 ? '+' : '-'} {Math.abs(school.cutoff2026 - school.cutoff2025).toFixed(2)}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="other"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center space-y-4"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Calendar size={32} />
              </div>
              <h3 className="text-xl font-bold">Dữ liệu đang được cập nhật</h3>
              <p className="text-slate-500 max-w-xs mx-auto">Chuyên mục đang được hoàn thiện, mời bạn quay lại sau khi có kết quả chính thức từ các sở.</p>
              <button 
                onClick={() => setActiveTab('lop-10')}
                className="text-primary font-bold hover:underline"
              >
                Quay lại trang chủ
              </button>
            </motion.div>
          )}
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
    </div>
  );
}
