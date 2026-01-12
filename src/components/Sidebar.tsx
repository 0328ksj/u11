"use client";

interface SidebarProps {
    categories: string[];
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
    totalCount: number;
    // [추가] 화폐 단위 제어
    currency: string;
    onCurrencyChange: (currency: string) => void;
}

export default function Sidebar({
                                    categories, selectedCategory, onSelectCategory, totalCount,
                                    currency, onCurrencyChange
                                }: SidebarProps) {
    return (
        <aside className="w-[250px] bg-[#F8F9FA] border-r border-[#E0E0E0] flex-shrink-0 sticky top-0 h-screen md:flex flex-col font-sans text-[#333]">

            {/* 1. 상단 로고 */}
            <div className="h-16 bg-white border-b border-[#E0E0E0] flex items-center px-5 shrink-0">
                <div className="font-extrabold text-lg text-slate-800 flex items-center gap-2 tracking-tight">
                    <span className="text-amber-500 text-xl">■</span> 역광
                </div>
            </div>

            {/* 2. 국가/화폐 선택 (기능 활성화) */}
            <div className="bg-white p-4 border-b border-[#E0E0E0] shrink-0">
                <p className="text-[11px] font-bold text-gray-400 mb-2 uppercase tracking-wider">Currency</p>
                <div className="flex flex-col gap-2 text-xs font-bold text-gray-700">
                    <label className={`flex items-center gap-2 cursor-pointer p-2 rounded-lg transition-all ${currency === 'KRW' ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200' : 'hover:bg-gray-50'}`}>
                        <input
                            type="radio"
                            name="nation"
                            checked={currency === 'KRW'}
                            onChange={() => onCurrencyChange('KRW')}
                            className="accent-blue-600"
                        />
                        대한민국 ( ￦ )
                    </label>
                    <label className={`flex items-center gap-2 cursor-pointer p-2 rounded-lg transition-all ${currency === 'USD' ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200' : 'hover:bg-gray-50'}`}>
                        <input
                            type="radio"
                            name="nation"
                            checked={currency === 'USD'}
                            onChange={() => onCurrencyChange('USD')}
                            className="accent-blue-600"
                        />
                        U S ( $ )
                    </label>
                    <label className={`flex items-center gap-2 cursor-pointer p-2 rounded-lg transition-all ${currency === 'JPY' ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200' : 'hover:bg-gray-50'}`}>
                        <input
                            type="radio"
                            name="nation"
                            checked={currency === 'JPY'}
                            onChange={() => onCurrencyChange('JPY')}
                            className="accent-blue-600"
                        />
                        Japan ( ¥ )
                    </label>
                </div>
            </div>

            {/* 3. 카테고리 헤더 */}
            <div className="bg-[#F1F3F5] px-4 py-2 border-b border-[#E0E0E0] shrink-0">
                <span className="text-xs font-bold text-slate-600">▼ 제품 카테고리</span>
            </div>

            {/* 4. 카테고리 리스트 */}
            <nav className="flex-1 overflow-y-auto bg-white p-2">
                <ul className="space-y-0.5">
                    {categories.map((cat) => (
                        <li key={cat}>
                            <button
                                onClick={() => onSelectCategory(cat)}
                                className={`w-full text-left px-3 py-2 text-[13px] rounded-md transition-all leading-tight ${
                                    selectedCategory === cat
                                        ? "bg-amber-50 text-amber-900 font-bold shadow-sm" // 선택시 트렌디한 앰버톤
                                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900" // 기본
                                }`}
                            >
                                {cat}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* 하단 통계 */}
            <div className="p-3 bg-[#F8F9FA] border-t border-[#E0E0E0] text-right shrink-0">
                <p className="text-[11px] text-gray-500 font-medium">Total: <span className="text-slate-900 font-bold">{totalCount.toLocaleString()}</span> items</p>
            </div>
        </aside>
    );
}