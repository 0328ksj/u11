"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Sidebar from "../components/Sidebar";
import ProductTable from "../components/ProductTable";

const ITEMS_PER_PAGE = 30;

export default function MainPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [totalItems, setTotalItems] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchType, setSearchType] = useState("all");
    const [selectedCategory, setSelectedCategory] = useState("전체");

    // [추가] 상태 관리
    const [currency, setCurrency] = useState("KRW"); // 화폐
    const [onlyPriced, setOnlyPriced] = useState(false); // 가격 필터

    const categories = [
        "전체", "00. 부식", "10. 위스키와 담배", "11. 선원후생, 오락용품", "15. 천 및 린네르류",
        "17. 주방 용품", "19. 의복류", "21. 로프류", "23. 하역 장비", "25. 페인트",
        "27. 도장 기구", "31. 안전보호장비", "33. 안전 장비", "35. 호스, 커플링",
        "37. 항해 기구", "39. 의약품", "45. 석유 제품", "47. 문구류", "49. 일반 철물",
        "51. 브러쉬, 매트", "53. 세면 위생기구", "55. 세제, 화학제품", "59. 전동, 공기공구",
        "61. 일반 작업공구", "63. 절삭 공구", "65. 계측 공구", "67. 철, 비철",
        "69. 볼트, 너트", "71. 파이프", "73. 배관 자재", "75. 밸브류", "77. 베어링",
        "79. 전기제품", "81. 패킹 및 조인트", "85. 용접 기기", "87. 기계 부품", "99. 어구, 속구"
    ];

    useEffect(() => {
        async function fetchProducts() {
            let query = supabase.from("products").select("*", { count: "exact" });

            // 1. 카테고리
            if (selectedCategory !== "전체") {
                query = query.ilike("code", `${selectedCategory.substring(0, 2)}%`);
            }

            // 2. 검색어
            if (searchTerm) {
                if (searchType === "code") query = query.ilike("code", `%${searchTerm}%`);
                else if (searchType === "name") query = query.ilike("name", `%${searchTerm}%`);
                else query = query.or(`code.ilike.%${searchTerm}%,name.ilike.%${searchTerm}%`);
            }

            // 3. [추가] 가격 있는 내용만 필터
            if (onlyPriced) {
                query = query.gt("price", 0);
            }

            // 4. 페이지네이션 범위
            const from = (currentPage - 1) * ITEMS_PER_PAGE;
            const to = from + ITEMS_PER_PAGE - 1;

            // 5. [수정] 정렬: 코드순(code) -> 물품종류/이름순(name)
            const { data, count } = await query.order("name", { ascending: true }).range(from, to);

            if (data) setProducts(data);
            if (count !== null) setTotalItems(count);
        }
        fetchProducts();
    }, [currentPage, selectedCategory, searchTerm, searchType, onlyPriced]); // onlyPriced 의존성 추가

    const handleCategorySelect = (cat: string) => {
        setSelectedCategory(cat);
        setCurrentPage(1);
    };

    const handleSearchChange = (val: string) => {
        setSearchTerm(val);
        setCurrentPage(1);
    };

    return (
        <div className="flex h-screen bg-[#F0F2F5] overflow-hidden">
            <Sidebar
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
                totalCount={totalItems}
                // Props 전달
                currency={currency}
                onCurrencyChange={setCurrency}
            />

            <ProductTable
                products={products}
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
                categoryTitle={selectedCategory}
                searchType={searchType}
                onSearchTypeChange={setSearchType}
                currentPage={currentPage}
                totalPages={Math.ceil(totalItems / ITEMS_PER_PAGE)}
                onPageChange={setCurrentPage}
                totalCount={totalItems}
                // Props 전달
                currency={currency}
                onlyPriced={onlyPriced}
                onOnlyPricedChange={setOnlyPriced}
            />
        </div>
    );
}