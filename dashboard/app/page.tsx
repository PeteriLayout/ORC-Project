"use client";

import React, { useState, useEffect } from 'react';
import {
    FileText,
    Upload,
    AlertCircle,
    Clock,
    BarChart3,
    Settings,
    ChevronRight,
    Maximize2,
    Check,
    RotateCcw,
    Send,
    MessageSquare,
    FileSearch,
    Type,
    Plus,
    ZoomIn,
    ZoomOut,
    Search,
    CheckCircle2
} from 'lucide-react';
import { getExtractionResults, approveDocument, uploadDocument, exportDocument } from '@/lib/api';
import { ExtractionResult } from '@/lib/types';

// --- Icon Sidebar (Left Side) ---
const LeftSidebar = ({ onUpload }: { onUpload: () => void }) => {
    const menuItems = [
        { icon: <FileText size={20} />, label: 'Tài liệu', active: true },
        { icon: <Search size={20} />, label: 'Tìm kiếm' },
        { icon: <Clock size={20} />, label: 'Lịch sử' },
        { icon: <BarChart3 size={20} />, label: 'Thống kê' },
        { icon: <Settings size={20} />, label: 'Cài đặt' },
    ];

    return (
        <div className="w-16 border-r border-zinc-200 flex flex-col items-center py-6 gap-8 bg-white shrink-0">
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-bold text-lg rounded mb-4 shadow-sm">▲</div>

            <div className="flex flex-col gap-6">
                {menuItems.map((item, i) => (
                    <div key={i} className="group relative flex items-center justify-center">
                        <button
                            className={`p-2 rounded-lg transition-all duration-200 ${item.active
                                ? 'text-black bg-zinc-100 shadow-sm'
                                : 'text-zinc-400 hover:text-black hover:bg-zinc-50'
                                }`}
                        >
                            {item.icon}
                        </button>
                        <div className="absolute left-14 scale-0 group-hover:scale-100 transition-all origin-left bg-zinc-900 text-white text-[10px] py-1 px-3 rounded-md whitespace-nowrap shadow-xl pointer-events-none z-50">
                            {item.label}
                            <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-zinc-900 rotate-45" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-auto flex flex-col gap-6 items-center">
                <div className="group relative">
                    <div className="w-8 h-8 rounded-full bg-zinc-200 cursor-pointer border border-zinc-300 active:scale-95 transition-transform" />
                    <div className="absolute left-14 scale-0 group-hover:scale-100 transition-all origin-left bg-zinc-900 text-white text-[10px] py-1 px-3 rounded-md whitespace-nowrap shadow-xl z-50">
                        Tài khoản
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Chat Window Component ---
const DocumentChat = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Tôi đã phân tích tài liệu này. Anh có cần hỏi thêm điều khoản nào không?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        const newMessages = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'assistant', content: 'Dựa trên văn bản, điều khoản liên quan được quy định tại mục 4.2 của hợp đồng (Điều khoản tài chính).' }]);
        }, 1000);
        setInput('');
    };

    return (
        <div className="flex flex-col h-[280px] border-t border-zinc-200 bg-white">
            <div className="px-4 py-2 border-b border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <MessageSquare size={14} className="text-blue-600" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Trợ lý AI (RAG)</span>
                </div>
                <span className="text-[9px] text-zinc-300 font-mono italic">Context: 7729-VIB-2024.pdf</span>
            </div>

            <div className="flex-1 overflow-auto p-4 space-y-3 scrollbar-hide">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] px-3 py-2 rounded-lg text-xs leading-relaxed ${msg.role === 'user'
                            ? 'bg-zinc-900 text-white shadow-sm'
                            : 'bg-zinc-100 text-zinc-600 border border-zinc-200'
                            }`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-3 border-t border-zinc-100">
                <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-md px-3 py-1.5 focus-within:border-zinc-400 transition-colors">
                    <input
                        className="flex-1 bg-transparent text-xs outline-none text-zinc-900"
                        placeholder="Hỏi về phí, điều khoản phạt trễ hạn..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button onClick={handleSend} className="text-zinc-400 hover:text-black">
                        <Send size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Main Dashboard ---
export default function Dashboard() {
    const [data, setData] = useState<ExtractionResult | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showExportOptions, setShowExportOptions] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [zoomLevel, setZoomLevel] = useState(1);

    useEffect(() => {
        fetchResults('7729-VIB-2024');
    }, []);

    const fetchResults = (docId: string) => {
        setLoading(true);
        setTimeout(() => {
            const demoData: ExtractionResult = {
                id: docId,
                doc_type: 'CONTRACT',
                confidence_score: 0.98,
                status: 'VERIFYING',
                entities: {
                    "Số hợp đồng": "7729/VIB-2024",
                    "Ngày hiệu lực": "01/03/2024",
                    "Bên cho thuê": "Ngân hàng TMCP Quốc tế Việt Nam (VIB)",
                    "Bên thuê": "Ông Nguyễn Văn Phương",
                    "Giá trị tài sản": "1.500.000.000 VND",
                    "Phí thanh toán trễ": "1.5%/tháng",
                    "Thời gian ân hạn": "05 ngày",
                    "Trọng tài xử lý": "Trung tâm Trọng tài Quốc tế Việt Nam"
                }
            };
            setData(demoData);
            setLoading(false);
        }, 800);
    };

    const handleFileUpload = () => {
        document.getElementById('file-upload')?.click();
    };

    const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.1, 2));
    const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.1, 0.5));

    if (loading || isUploading) {
        return (
            <div className="h-screen bg-white text-black flex flex-col items-center justify-center gap-4">
                <div className="w-10 h-10 border-2 border-zinc-200 border-t-black rounded-full animate-spin" />
                <p className="text-zinc-400 font-mono text-[10px] uppercase tracking-widest">{isUploading ? 'ĐANG TẢI LÊN...' : 'ĐANG PHÂN TÍCH AI...'}</p>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-zinc-50 text-zinc-900 selection:bg-blue-100 overflow-hidden font-sans">
            <input type="file" id="file-upload" className="hidden" accept=".pdf,.jpg,.jpeg,.png" />

            <LeftSidebar onUpload={handleFileUpload} />

            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header - Vietnamese */}
                <header className="h-14 border-b border-zinc-200 flex items-center justify-between px-6 bg-white shrink-0 z-10 shadow-sm">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleFileUpload}
                            className="flex items-center gap-2 bg-black text-white text-[11px] font-bold px-4 py-1.5 rounded-md hover:bg-zinc-800 transition-all shadow-sm active:scale-95"
                        >
                            <Plus size={14} />
                            TẢI TÀI LIỆU MỚI
                        </button>
                        <div className="h-4 w-[1px] bg-zinc-200 mx-2" />
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">Đang xử lý</span>
                            <span className="text-xs font-semibold text-zinc-900">{data?.id}.pdf</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-600 border border-amber-100 uppercase tracking-widest ml-2">
                            {data?.status === 'VERIFYING' ? 'CẦN ĐỐI SOÁT' : data?.status}
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <button
                                onClick={() => setShowExportOptions(!showExportOptions)}
                                className="text-[11px] font-bold px-3 py-1.5 rounded-md border border-zinc-200 text-zinc-600 hover:bg-zinc-50 transition-all flex items-center gap-1 uppercase"
                            >
                                XUẤT DỮ LIỆU
                                <ChevronRight size={12} className={`transition-transform ${showExportOptions ? 'rotate-90' : ''}`} />
                            </button>
                            {showExportOptions && (
                                <div className="absolute top-10 right-0 w-32 bg-white border border-zinc-200 rounded-md shadow-lg py-1 z-50 ring-1 ring-black/5 animate-in fade-in zoom-in-95">
                                    {['json', 'csv', 'xlsx'].map((fmt) => (
                                        <button key={fmt} className="w-full text-left px-4 py-2 text-[10px] text-zinc-500 hover:bg-zinc-50 transition-colors uppercase font-mono">{fmt}</button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <button className="text-[11px] font-bold px-5 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-sm active:scale-95 uppercase">
                            DUYỆT DỮ LIỆU
                        </button>
                    </div>
                </header>

                {/* Triple-View Workspace */}
                <div className="flex-1 flex overflow-hidden">

                    {/* Cột 1: Vùng Bản Gốc AI - Zoom Feature */}
                    <div className="flex-[4] border-r border-zinc-200 bg-zinc-200/30 p-4 overflow-hidden flex flex-col items-center">
                        <div className="w-full flex items-center justify-between mb-3 px-2 shrink-0">
                            <div className="flex items-center gap-2">
                                <FileSearch size={14} className="text-zinc-400" />
                                <h3 className="text-[10px] uppercase font-bold tracking-[0.1em] text-zinc-400">Bản Gốc Pháp Lý</h3>
                            </div>
                            <div className="flex items-center gap-2 bg-white p-1 rounded-md border border-zinc-200 shadow-sm">
                                <button onClick={handleZoomOut} className="p-1 hover:bg-zinc-50 text-zinc-500 rounded"><ZoomOut size={14} /></button>
                                <span className="text-[10px] font-mono text-zinc-400 min-w-[40px] text-center">{Math.round(zoomLevel * 100)}%</span>
                                <button onClick={handleZoomIn} className="p-1 hover:bg-zinc-50 text-zinc-500 rounded"><ZoomIn size={14} /></button>
                                <div className="w-[1px] h-3 bg-zinc-200 mx-1" />
                                <button className="p-1 hover:bg-zinc-50 text-zinc-500 rounded"><Maximize2 size={14} /></button>
                            </div>
                        </div>

                        <div className="flex-1 w-full overflow-auto flex justify-center p-4 scrollbar-hide bg-zinc-200/50 rounded-lg inner-shadow">
                            <div
                                className="aspect-[1/1.41] h-fit bg-white shadow-[0_15px_40px_rgba(0,0,0,0.1)] rounded-sm p-10 text-black origin-top transition-transform duration-200"
                                style={{ transform: `scale(${zoomLevel})` }}
                            >
                                <div className="border-b-2 border-black pb-4 mb-4">
                                    <h2 className="text-xl font-bold uppercase tracking-tight">HỢP ĐỒNG CHO THUÊ TÀI SẢN</h2>
                                    <p className="text-[10px] font-mono text-zinc-400 tracking-tighter mt-1">SỐ HIỆU: 7729/VIB-2024</p>
                                </div>
                                <div className="space-y-5 text-[10.5px] leading-relaxed text-zinc-800">
                                    <p><strong>BÊN CHO THUÊ (Lessor):</strong> Ngân hàng TMCP Quốc tế Việt Nam (VIB). Địa chỉ: Tầng 1, Tòa nhà Sail Tower, Quận 1, TP. HCM.</p>
                                    <p><strong>BÊN THUÊ (Lessee):</strong> Ông Nguyễn Văn Phương. Số CCCD: 079xxxxxxxxx. Địa chỉ thường trú: TP. Thủ Đức, TP. HCM.</p>
                                    <p><strong>ĐIỀU 1. GIÁ TRỊ TÀI SẢN CHO THUÊ:</strong> Số tiền là 1.500.000.000 VND (Bằng chữ: Một tỷ năm trăm triệu đồng chẵn).</p>
                                    <div className="bg-amber-50 p-3 border-l-4 border-amber-400 text-zinc-700 rounded-r shadow-sm">
                                        <strong>ĐIỀU 4. TRÁCH NHIỆM TÀI CHÍNH:</strong>
                                        <p className="mt-1">4.2. Mọi khoản thanh toán chậm trễ so với quy định tại Hợp đồng này sẽ bị tính phí phạt là 1,5%/tháng trên tổng dư nợ còn lại tại thời điểm phát sinh.</p>
                                    </div>
                                    <div className="mt-12 flex justify-between px-4 italic text-zinc-400">
                                        <div className="text-center pt-8 border-t border-zinc-100 min-w-[120px]">Chữ ký Bên A</div>
                                        <div className="text-center pt-8 border-t border-zinc-100 min-w-[120px]">Chữ ký Bên B</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cột 2: Digital Text + AI (Markdown Style From Screenshot) */}
                    <div className="flex-[3.5] border-r border-zinc-200 flex flex-col bg-white overflow-hidden">
                        <div className="flex-1 overflow-auto p-6 scrollbar-hide">
                            <div className="flex items-center gap-2 mb-6">
                                <Type size={14} className="text-blue-500" />
                                <h3 className="text-[10px] uppercase font-bold tracking-[0.1em] text-zinc-400">Văn Bản Số Hóa (Markdown)</h3>
                            </div>

                            {/* Styled Markdown View based on User Screenshot */}
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <h2 className="text-blue-600 font-bold text-lg flex items-center gap-2">## 1. Tổng quan dự án</h2>
                                    <p className="text-zinc-600 text-xs leading-relaxed">
                                        Hệ thống xử lý tài liệu thông minh (Unstructured Document Intelligence) là giải pháp sử dụng công nghệ OCR tiên tiến và Trí tuệ nhân tạo đa phương thức (Multimodal AI) để tự động hóa việc bóc tách dữ liệu tử các loại giấy tờ không có cấu trúc như Hợp đồng, Đăng ký kinh doanh, Sổ đỏ...
                                    </p>
                                </div>

                                <div className="w-full h-[1px] bg-zinc-100" />

                                <div className="space-y-4">
                                    <h2 className="text-blue-600 font-bold text-lg flex items-center gap-2">## 2. Kiến trúc Trải nghiệm (Triple-View)</h2>
                                    <p className="text-zinc-600 text-xs leading-relaxed">
                                        Dự án áp dụng mô hình trải nghiệm 3 vùng linh hoạt để tối ưu hóa việc xử lý tài liệu không cấu trúc:
                                    </p>

                                    <ul className="space-y-3 mt-4">
                                        <li className="flex gap-2 text-xs leading-relaxed text-zinc-700">
                                            <span className="text-blue-500 font-bold shrink-0">1.</span>
                                            <span><strong className="text-black">Thanh Menu Tối Giản (Phải):</strong> Hệ thống icon hỗ trợ điều hướng nhanh (Upload, Lịch sử, Cài đặt) với tooltip khi hover.</span>
                                        </li>
                                        <li className="flex gap-2 text-xs leading-relaxed text-zinc-700">
                                            <span className="text-blue-500 font-bold shrink-0">2.</span>
                                            <span><strong className="text-black">Vùng 1 (Legal Original):</strong> Hiển thị bản gốc (PDF/Ảnh) để đối soát pháp lý và chữ ký/con dấu.</span>
                                        </li>
                                        <li className="flex gap-2 text-xs leading-relaxed text-zinc-700">
                                            <span className="text-blue-500 font-bold shrink-0">3.</span>
                                            <span><strong className="text-black">Vùng 2 (Xem trước thông minh):</strong> Hiển thị nội dung văn bản đã được số hóa dưới định dạng Markdown sạch.</span>
                                        </li>
                                        <li className="flex gap-2 text-xs leading-relaxed text-zinc-700">
                                            <span className="text-blue-500 font-bold shrink-0">4.</span>
                                            <span><strong className="text-black">Vùng 3 (Bóc tách thuộc tính động):</strong> Bảng thuộc tính tự động mở rộng theo dữ liệu thực tế mà AI tìm thấy.</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="mt-8 p-4 bg-zinc-50 border border-zinc-100 rounded-lg">
                                    <p className="text-[10px] text-zinc-400 font-bold uppercase mb-2">Thông tin xử lý</p>
                                    <div className="grid grid-cols-2 gap-4 text-[11px]">
                                        <div>
                                            <span className="text-zinc-400">Model:</span>
                                            <span className="ml-2 font-mono text-zinc-900">Gemini-1.5-Pro</span>
                                        </div>
                                        <div>
                                            <span className="text-zinc-400">Token:</span>
                                            <span className="ml-2 font-mono text-zinc-900">1,248</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Assistant Area */}
                        <DocumentChat />
                    </div>

                    {/* Cột 3: Dynamic Data - Mock Data matched to demo file */}
                    <div className="flex-[2.5] bg-white px-6 py-6 overflow-auto bg-zinc-50/20">
                        <div className="flex items-center justify-between mb-8 shrink-0">
                            <div className="flex flex-col">
                                <h3 className="text-[11px] uppercase font-bold tracking-[0.1em] text-zinc-800">Bảng bóc tách thuộc tính</h3>
                                <span className="text-[9px] text-zinc-400 font-medium">Tìm thấy 08 thực thể quan trọng</span>
                            </div>
                            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 border border-emerald-100 shadow-sm">
                                <Check size={12} className="text-emerald-600" />
                                <span className="text-[10px] font-bold text-emerald-600">98% tin cậy</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {data && Object.entries(data.entities).map(([key, val], i) => (
                                <div key={i} className="group px-4 py-3 bg-white border border-zinc-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all duration-300 flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tight group-hover:text-blue-500 transition-colors">{key}</span>
                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <RotateCcw size={12} className="text-zinc-300 hover:text-zinc-600 cursor-pointer" />
                                            <div className="w-[1px] h-3 bg-zinc-100" />
                                            <Check size={12} className="text-emerald-500" />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 w-full">
                                        <input
                                            className="flex-1 bg-transparent text-[12px] font-bold text-zinc-900 outline-none border-b border-transparent focus:border-zinc-200"
                                            value={val}
                                            onChange={() => { }}
                                        />
                                        {key.includes('trễ') && <AlertCircle size={14} className="text-amber-500 fill-amber-50" />}
                                    </div>
                                </div>
                            ))}

                            <button className="w-full py-3 my-4 text-[10px] font-bold text-zinc-400 hover:text-zinc-900 border-2 border-dashed border-zinc-200 rounded-xl transition-all flex items-center justify-center gap-2 bg-white/50 hover:bg-white active:scale-95 shadow-sm">
                                <Plus size={16} />
                                THÊM TRƯỜNG DỮ LIỆU
                            </button>
                        </div>

                        <div className="mt-12 p-5 bg-black rounded-2xl shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-900/50 rounded-full -mr-16 -mt-16 blur-3xl" />
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Nhật ký xử lý AI</h4>
                                    <div className="flex gap-1">
                                        <div className="w-1 h-1 rounded-full bg-blue-500" />
                                        <div className="w-1 h-1 rounded-full bg-blue-500/50" />
                                        <div className="w-1 h-1 rounded-full bg-blue-500/20" />
                                    </div>
                                </div>
                                <div className="font-mono text-[9px] text-zinc-400 space-y-2 leading-relaxed">
                                    <p className="flex gap-3"><span className="text-zinc-600">14:20:01</span> <span className="text-blue-400">INPUT:</span> Received 7729-VIB-2024.pdf</p>
                                    <p className="flex gap-3"><span className="text-zinc-600">14:20:03</span> <span className="text-blue-400">OCR:</span> Layout analysis (2 regions detected)...</p>
                                    <p className="flex gap-3"><span className="text-zinc-600">14:20:05</span> <span className="text-blue-400">LLM:</span> Semantic mapping to Vietnamese complete.</p>
                                    <p className="flex gap-3"><span className="text-emerald-500">14:20:06</span> <span className="text-emerald-400">STATUS:</span> Verification ready.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
