# IMCOZY — Official Artistic Site

IMCOZY(`@imcozy_official`) 공식 아티스틱 브랜드 홈페이지입니다.
빌드 도구 없이 동작하는 **정적 사이트**(HTML/CSS/JS + 로컬 폰트·이미지)이며, GEO(AI 검색 최적화) 세트를 포함합니다.

---

## 1. 구성

```
imcozy_official_site/
├── index.html          # 단일 페이지 (Hero / Orbiters / Universe / About+FAQ / Contact)
├── robots.txt          # Googlebot·GPTBot·OAI-SearchBot·PerplexityBot·ClaudeBot·Google-Extended 허용
├── sitemap.xml         # 메인 URL 사이트맵 (도메인 치환 필요)
├── llms.txt            # LLM 크롤러용 구조화 요약 (정체성·디스코그래피·링크·FAQ·인용 가이드)
├── README.md
└── assets/
    ├── style.css
    ├── main.js
    ├── favicon.svg
    ├── fonts/          # Pretendard(400~800), Instrument Serif(정/이탤릭), Myeongjo Display(한글 서브셋)
    └── img/            # M/V 실제 프레임에서 추출한 스틸 + og.jpg
```

## 2. 로컬에서 보기

```bash
cd imcozy_official_site
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080
```

`index.html`을 파일로 직접 열어도 대부분 동작하지만, 폰트·경로 확인은 로컬 서버를 권장합니다.

## 3. 배포 (GitHub Pages · 현재 라이브)

- **라이브 주소**: https://8e2e2e0e-code.github.io/imcozy-official
- **저장소**: `8e2e2e0e-code/imcozy-official` (public, `main` 브랜치 루트 → GitHub Pages)
- **업데이트 방법**: 수정한 파일을 `main` 브랜치에 커밋·푸시하면 GitHub Pages가 1~2분 내 자동 재배포합니다. 이전 커밋은 언제든 되돌릴 수 있습니다.
- **커스텀 도메인으로 옮길 때**: 4개 파일의 주소를 일괄 치환 후 다시 드롭.

```bash
sed -i '' 's|https://8e2e2e0e-code.github.io/imcozy-official|https://새도메인|g' index.html robots.txt sitemap.xml llms.txt
```

배포 후 확인: `/robots.txt`, `/sitemap.xml`, `/llms.txt` 200 응답 → Google Search Console·네이버 서치어드바이저에 사이트맵 제출 → 리치 결과 테스트(JSON-LD).

## 4. GEO(생성형 엔진 최적화) 세트

| 항목 | 위치 | 내용 |
|---|---|---|
| Organization 스키마 | `index.html` JSON-LD | 이름(IMCOZY/임코지), 설명, 이메일, sameAs(YouTube·Instagram·Threads·X·TikTok·Spotify·YouTube Music) |
| MusicGroup 스키마 | 〃 | 오르비터스(3인조 AI 걸그룹), 장르, 데뷔 시점, 음원 링크(오르비터스 명의) |
| VideoObject ×11 | 〃 | 오르비터스 M/V 3편 + IMCOZY 오리지널 M/V 《Error》 + AI 드라마 이오 편·티아 편·디오네 편 + 〈꽃미남 파라다이스〉 티저·1화·2화·3화 |
| TVSeries | 〃 | 〈꽃미남 파라다이스〉 — 장르·화수(3화)·공개 시작일·시리즈 SNS(재생목록·인스타·페이스북) |
| FAQPage ×5 | 〃 | 본문 Q&A와 **동일한 문장**으로 작성됨 (04 Contact 공식 채널 5개: YouTube·Instagram·Threads·X·TikTok) |
| robots.txt | 루트 | 주요 AI 크롤러 명시 허용 + Sitemap |
| llms.txt | 루트 | 한 문장 정의, 디스코그래피 표, 스토리 유니버스(세 여신 3부작 · 화원국 역하렘), IMCOZY/오르비터스 음원 분리, 공식 링크, 인용 표기 |
| 시맨틱 마크업 | `index.html` | h1(IMCOZY) → h2(섹션) → h3(작품/질문) 구조, alt 텍스트 |

## 5. 콘텐츠 업데이트 체크리스트

새 뮤직비디오·드라마가 나오면 아래를 함께 갱신하면 AI 검색 인용 정확도가 유지됩니다.

- [ ] `index.html` Orbiters 카드 / Universe 행 추가
- [ ] JSON-LD `VideoObject` 추가 (name·description·uploadDate·duration·thumbnailUrl·embedUrl)
- [ ] `llms.txt` 디스코그래피 표 / 스토리 목록 갱신 (기준일 함께 수정)
- [ ] 〈꽃미남 파라다이스〉 새 화 공개 시 `llms.txt` 에피소드 표·`TVSeries` `numberOfEpisodes`·`index.html` 04 카드 소개문(`story-desc`) 함께 갱신 (사이트 본문은 다른 작품처럼 카드 한 장만 유지)
- [ ] `sitemap.xml` `lastmod` 갱신
- [ ] `assets/img/og.jpg` 교체 시 `og:image` 경로 유지(1200×630)

## 6. 디자인 노트

- 컬러: 옵시디언 `#070709`, 아이보리 `#f2ece2`, 샴페인 골드 `#d8b892`
- 타이포: Instrument Serif(영문 디스플레이) + Myeongjo Display(한글 서브셋) + Pretendard(본문)
- 효과: 필름 그레인, 오로라 글로우, 마우스 패럴랙스, 스크롤 리빌, 호버 시 M/V 프리뷰
- 접근성: `prefers-reduced-motion` 대응, 키보드 포커스 링, 아코디언 `aria-expanded`, 스킵 링크
- 반응형: 1440 / 1024 / 820 / 520 / 390 검증 (가로 스크롤 0)

## 7. 경계 (본캐·부캐 분리)

본명·직장·개인 연락처·사적 SNS 계정 등 사적 정보는 **포함하지 않았습니다.**
표기되는 정보는 IMCOZY 브랜드 정보(`@imcozy_official`, `ppuruuruu@naver.com`, Creator Partner: Newtake·CREUS·Gentri AI·Flick·Morphic·Pollo AI·Dreamina AI·ZCRE, 오르비터스 전용 인스타그램 `@orbiters_official`, 〈꽃미남 파라다이스〉의 `@kkotminam_paradise`·페이스북 페이지)와 공개 콘텐츠 링크뿐입니다.
