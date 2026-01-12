"use client";

interface ProductTableProps {
    products: any[];
    searchTerm: string;
    onSearchChange: (term: string) => void;
    categoryTitle: string;
    searchType: string;
    onSearchTypeChange: (type: string) => void;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    totalCount: number;
    // [추가] 화폐 및 필터
    currency: string;
    onlyPriced: boolean;
    onOnlyPricedChange: (checked: boolean) => void;
}

export default function ProductTable({
                                         products, searchTerm, onSearchChange, categoryTitle, searchType, onSearchTypeChange,
                                         currentPage, totalPages, onPageChange, totalCount,
                                         currency, onlyPriced, onOnlyPricedChange
                                     }: ProductTableProps) {

    const pageGroup = Math.ceil(currentPage / 10);
    const startPage = (pageGroup - 1) * 10 + 1;
    const endPage = Math.min(startPage + 9, totalPages);
    const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

    // 환율 계산기 (단순 예시 비율)
    const formatPrice = (price: number) => {
        if (price <= 0) return "-";
        if (currency === 'KRW') return `￦ ${price.toLocaleString()}`;
        if (currency === 'USD') return `$ ${(price / 1450).toFixed(2)}`; // 1달러 = 1450원 가정
        if (currency === 'JPY') return `¥ ${(price / 9.5).toFixed(0)}`;  // 100엔 = 950원 가정
    };

    return (
        <div className="flex-1 min-w-0 bg-[#F1F3F5] p-5 h-screen overflow-y-auto flex flex-col font-sans">
            <div className="max-w-[1100px] mx-auto w-full flex flex-col h-full bg-white shadow-xl rounded-xl border border-[#E0E0E0] overflow-hidden">

                {/* 1. 상단 검색 영역 (Modern Amber Style) */}
                <div className="bg-white p-5 border-b border-[#E0E0E0]">
                    {/* 타이틀 바 */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-6 bg-amber-400 rounded-full"></div>
                            <span className="text-slate-800 text-sm font-extrabold tracking-tight uppercase">Price List :: {categoryTitle}</span>
                        </div>
                    </div>

                    {/* 검색 박스 */}
                    <div className="bg-amber-50/50 border border-amber-200 p-5 rounded-xl flex flex-col items-center gap-4 transition-all hover:border-amber-300 hover:shadow-sm">
                        <div className="flex items-center gap-2 w-full max-w-2xl">
                            <div className="bg-amber-400 text-amber-950 text-xs font-bold px-3 py-2.5 rounded-lg shadow-sm whitespace-nowrap">
                                SEARCH
                            </div>
                            <select
                                value={searchType}
                                onChange={(e) => onSearchTypeChange(e.target.value)}
                                className="bg-white border border-amber-200 text-xs font-bold text-slate-600 py-2.5 px-3 w-32 rounded-lg outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                            >
                                <option value="all">전체 (All)</option>
                                <option value="name">품명 (Name)</option>
                                <option value="code">코드 (Code)</option>
                            </select>
                            <input
                                type="text"
                                value={searchTerm}
                                placeholder="검색어를 입력하세요..."
                                className="flex-1 bg-white border border-amber-200 py-2.5 px-4 text-sm font-medium rounded-lg outline-none focus:ring-2 focus:ring-amber-400 transition-all shadow-sm placeholder:text-amber-300"
                                onChange={(e) => onSearchChange(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && onSearchChange(searchTerm)}
                            />
                            <button className="bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-lg shadow-md hover:bg-slate-700 transition-all active:scale-95">
                                검색하기
                            </button>
                        </div>

                        {/* 필터 옵션 */}
                        <div className="w-full flex justify-end gap-4 text-xs text-slate-500 font-medium pt-1">
                            <label className="flex items-center gap-2 cursor-pointer hover:text-slate-800 transition-colors">
                                {/* [추가] 가격 필터 체크박스 */}
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${onlyPriced ? 'bg-amber-500 border-amber-500' : 'bg-white border-slate-300'}`}>
                                    <input
                                        type="checkbox"
                                        className="hidden"
                                        checked={onlyPriced}
                                        onChange={(e) => onOnlyPricedChange(e.target.checked)}
                                    />
                                    {onlyPriced && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                </div>
                                가격 정보 있는 항목만 보기
                            </label>
                        </div>
                    </div>
                </div>

                {/* 2. 데이터 테이블 (Img 제거, 현대적 격자) */}
                <div className="flex-1 overflow-auto bg-white relative">
                    <div className="bg-[#F8F9FA] border-b border-[#E0E0E0] px-4 py-2 flex justify-between items-center text-[11px] text-slate-500 font-bold uppercase tracking-wider sticky top-0 z-20">
                        <span>Items found: <span className="text-amber-600">{totalCount}</span></span>
                        <span>Page {currentPage} of {totalPages}</span>
                    </div>

                    <table className="w-full border-collapse text-[13px] text-slate-700">
                        <thead className="sticky top-[33px] z-10 shadow-sm">
                        <tr className="bg-white text-slate-500 border-b border-[#E0E0E0]">
                            {/* Img 컬럼 삭제됨 */}
                            <th className="border-r border-[#F1F3F5] py-3 px-2 w-28 font-bold bg-[#F8F9FA]">CODE</th>
                            <th className="border-r border-[#F1F3F5] py-3 px-4 text-left font-bold bg-[#F8F9FA]">PRODUCT DESCRIPTION</th>
                            <th className="border-r border-[#F1F3F5] py-3 px-2 w-24 font-bold bg-[#F8F9FA]">REMARK</th>
                            <th className="border-r border-[#F1F3F5] py-3 px-2 w-20 font-bold bg-[#F8F9FA]">UNIT</th>
                            <th className="py-3 px-4 w-32 font-bold text-right bg-[#F8F9FA]">PRICE ({currency})</th>
                        </tr>
                        </thead>
                        <tbody>
                        {products.map((item, idx) => (
                            <tr key={item.id} className={`group border-b border-[#F1F3F5] transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'} hover:bg-amber-50`}>
                                {/* 코드 */}
                                <td className="border-r border-[#F1F3F5] py-2.5 text-center font-bold text-blue-600 font-mono group-hover:text-blue-700">
                                    {item.code}
                                </td>
                                {/* 품명 */}
                                <td className="border-r border-[#F1F3F5] py-2.5 px-4 font-medium text-slate-800 group-hover:text-black">
                                    {item.name}
                                </td>
                                {/* 비고 */}
                                <td className="border-r border-[#F1F3F5] py-2.5 text-center text-slate-400 text-xs">
                                    -
                                </td>
                                {/* 단위 */}
                                <td className="border-r border-[#F1F3F5] py-2.5 text-center text-slate-500 font-bold text-xs bg-slate-50/50">
                                    {item.unit}
                                </td>
                                {/* 가격 */}
                                <td className="py-2.5 px-4 text-right font-mono font-bold text-slate-900 group-hover:text-amber-700">
                                    {formatPrice(item.price)}
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr><td colSpan={5} className="py-32 text-center text-slate-400 font-medium">검색 결과가 없습니다.</td></tr>
                        )}
                        </tbody>
                    </table>
                </div>

                {/* 3. 하단 페이지네이션 (깔끔한 버튼) */}
                <div className="p-4 bg-white border-t border-[#E0E0E0] flex justify-center items-center gap-1.5">
                    <button onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="px-3 py-1.5 border border-slate-200 rounded-md text-xs font-bold text-slate-500 hover:bg-slate-50 disabled:opacity-30 transition-all">Prev</button>

                    {pages.map(pageNum => (
                        <button
                            key={pageNum}
                            onClick={() => onPageChange(pageNum)}
                            className={`w-8 h-8 rounded-md text-xs font-bold flex items-center justify-center transition-all ${
                                currentPage === pageNum
                                    ? "bg-slate-800 text-white shadow-md scale-105"
                                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                            }`}
                        >
                            {pageNum}
                        </button>
                    ))}

                    <button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className="px-3 py-1.5 border border-slate-200 rounded-md text-xs font-bold text-slate-500 hover:bg-slate-50 disabled:opacity-30 transition-all">Next</button>
                </div>

            </div>
        </div>
    );
}