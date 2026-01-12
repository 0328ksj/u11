import random
from supabase import create_client, Client

# ==========================================
# 1. Supabase 설정 (여기에 본인 키를 넣으세요)
# ==========================================
SUPABASE_URL = "https://tiamapbcjysmwhxntyuu.supabase.co"
SUPABASE_KEY = "sb_publishable_40Poz6wwmXY6rabvhoq7UQ_lPOiyeAU"

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# ==========================================
# 2. 카테고리 및 키워드 정의
# ==========================================
categories = [
    "00. 부식", "10. 위스키와 담배", "11. 선원후생, 오락용품", "15. 천 및 린네르류",
    "17. 주방 용품", "19. 의복류", "21. 로프류", "23. 하역 장비", "25. 페인트",
    "27. 도장 기구", "31. 안전보호장비", "33. 안전 장비", "35. 호스, 커플링",
    "37. 항해 기구", "39. 의약품", "45. 석유 제품", "47. 문구류", "49. 일반 철물",
    "51. 브러쉬, 매트", "53. 세면 위생기구", "55. 세제, 화학제품", "59. 전동, 공기공구",
    "61. 일반 작업공구", "63. 절삭 공구", "65. 계측 공구", "67. 철, 비철",
    "69. 볼트, 너트", "71. 파이프", "73. 배관 자재", "75. 밸브류", "77. 베어링",
    "79. 전기제품", "81. 패킹 및 조인트", "85. 용접 기기", "87. 기계 부품", "99. 어구, 속구"
]

# 그럴듯한 이름을 만들기 위한 카테고리별 키워드
keywords = {
    "00": ["BEEF", "PORK", "RICE", "VEGETABLE", "FRUIT", "MILK", "CHEESE", "FISH", "CHICKEN", "SAUCE"],
    "17": ["PLATE", "BOWL", "KNIFE", "SPOON", "FORK", "POT", "PAN", "GLASS", "MUG", "TRAY"],
    "23": ["SHACKLE", "HOOK", "WIRE ROPE", "CHAIN", "BLOCK", "SLING", "TURNBUCKLE", "CLIP"],
    "33": ["LIFE JACKET", "FIRE EXTINGUISHER", "HELMET", "GLOVES", "GOGGLES", "MASK", "SUIT"],
    "47": ["PEN", "PAPER", "NOTEBOOK", "FILE", "BINDER", "TAPE", "STAPLER", "CALCULATOR"],
    "61": ["WRENCH", "HAMMER", "SCREWDRIVER", "PLIERS", "CUTTER", "SAW", "DRILL BIT"],
    "75": ["VALVE", "GLOBE VALVE", "GATE VALVE", "BUTTERFLY VALVE", "CHECK VALVE", "BALL VALVE"],
    "79": ["LAMP", "BULB", "CABLE", "SWITCH", "SOCKET", "PLUG", "FUSE", "BATTERY"],
    "default": ["MARINE PART", "SPARE PART", "GENERAL ITEM", "ACCESSORY", "ASSEMBLY", "UNIT"]
}

units = ["PCS", "SET", "KG", "MTR", "LTR", "BOX", "DOZ", "CAN"]

# ==========================================
# 3. 데이터 생성 및 업로드 함수
# ==========================================
def generate_and_insert():
    data_list = []

    print("🚀 데이터 생성을 시작합니다...")

    for cat in categories:
        prefix = cat.split(".")[0] # "00", "17" 등 추출

        # 카테고리당 100개씩 생성 (총 3,600개)
        for i in range(100):
            # 1. 코드 생성 (앞자리 + 랜덤 4자리) -> 예: 170492
            code = f"{prefix}{random.randint(1000, 9999)}"

            # 2. 이름 생성
            cat_keywords = keywords.get(prefix, keywords["default"])
            base_name = random.choice(cat_keywords)
            suffix = random.choice(["TYPE A", "TYPE B", "SMALL", "LARGE", "HEAVY DUTY", "SS304", "JIS", "DIN"])
            name = f"{base_name}, {suffix}, {random.randint(10, 500)}MM"

            # 3. 가격 (가끔 0원으로 설정하여 필터 테스트용)
            price = 0 if random.random() < 0.1 else random.randint(1000, 500000)
            price = (price // 100) * 100 # 100원 단위 절사

            item = {
                "code": code,
                "name": name,
                "unit": random.choice(units),
                "price": price
            }
            data_list.append(item)

    print(f"📦 총 {len(data_list)}개의 데이터가 준비되었습니다.")
    print("📡 Supabase에 업로드 중... (시간이 조금 걸립니다)")

    # 1000개씩 끊어서 업로드 (배치 처리)
    batch_size = 1000
    for i in range(0, len(data_list), batch_size):
        batch = data_list[i:i + batch_size]
        try:
            supabase.table("products").upsert(batch).execute()
            print(f"✅ {i + len(batch)} / {len(data_list)} 업로드 완료")
        except Exception as e:
            print(f"❌ 오류 발생: {e}")

    print("🎉 모든 데이터 입력이 완료되었습니다!")

if __name__ == "__main__":
    generate_and_insert()