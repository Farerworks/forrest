import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './' }))
app.use('/favicon.svg', serveStatic({ root: './', path: '/public/favicon.svg' }))

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Project Forrest — 더 깊고 공정한 토론의 숲</title>
  <meta name="description" content="모든 주제에 대해, 더 깊고 공정하게 토론하라. 찬반 구조, 논거 연결, 토큰 기반 영향력 시스템을 통해 지적 토론 커뮤니티를 경험하세요." />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            forest: {
              50:  '#f0f7f0',
              100: '#dceddc',
              200: '#b9dcb9',
              300: '#8cc48c',
              400: '#5fa65f',
              500: '#2d6a2d',
              600: '#1e5c1e',
              700: '#164d16',
              800: '#0e3d0e',
              900: '#082808',
              950: '#041504',
            },
            amber: {
              400: '#fbbf24',
              500: '#f59e0b',
              600: '#d97706',
            },
            cream: '#f5f0e8',
            offwhite: '#faf8f4',
          },
          fontFamily: {
            serif: ['Playfair Display', 'serif'],
            sans: ['Inter', 'sans-serif'],
          },
          animation: {
            'float': 'float 6s ease-in-out infinite',
            'float-delay': 'float 6s ease-in-out 2s infinite',
            'pulse-slow': 'pulse 4s ease-in-out infinite',
          },
          keyframes: {
            float: {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-10px)' },
            }
          }
        }
      }
    }
  </script>
  <style>
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      background-color: #faf8f4;
      font-family: 'Inter', sans-serif;
      color: #1a2e1a;
      overflow-x: hidden;
    }

    /* ── 커스텀 스크롤바 ── */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #f0f7f0; }
    ::-webkit-scrollbar-thumb { background: #2d6a2d; border-radius: 3px; }

    /* ── 네비게이션 ── */
    .nav-scrolled {
      background: rgba(250,248,244,0.95) !important;
      backdrop-filter: blur(12px);
      box-shadow: 0 1px 20px rgba(14,61,14,0.08);
    }

    /* ── 히어로 섹션 ── */
    .hero-bg {
      background: linear-gradient(160deg, #082808 0%, #0e3d0e 35%, #164d16 60%, #1e5c1e 80%, #082808 100%);
      position: relative;
      overflow: hidden;
    }
    .hero-bg::before {
      content: '';
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse 60% 50% at 10% 80%, rgba(45,106,45,0.4) 0%, transparent 60%),
        radial-gradient(ellipse 40% 60% at 90% 20%, rgba(30,92,30,0.3) 0%, transparent 55%),
        radial-gradient(ellipse 30% 40% at 50% 100%, rgba(8,40,8,0.8) 0%, transparent 50%);
    }
    /* 나무 실루엣 장식 */
    .tree-silhouette {
      position: absolute;
      bottom: 0;
      width: 100%;
      height: 200px;
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 200' preserveAspectRatio='none'%3E%3Cpath fill='%23082808' opacity='0.6' d='M0,200 L0,150 C30,120 50,90 70,110 L70,80 C85,50 100,30 115,60 L115,20 C130,0 145,10 160,40 L160,70 C175,50 185,30 200,55 L200,100 C220,80 235,60 255,85 L255,50 C270,25 285,15 300,45 L300,90 C315,65 330,45 350,70 L350,30 C365,5 380,15 395,50 L395,100 L440,100 L440,60 C455,35 470,20 490,50 L490,85 C505,65 520,45 540,70 L540,120 C560,95 575,75 595,100 L595,130 C615,110 635,90 660,115 L660,80 C675,55 695,40 715,65 L715,100 C730,80 745,60 765,85 L765,130 C785,110 800,85 820,110 L820,70 C835,45 855,30 875,60 L875,100 C890,75 910,55 935,80 L935,120 C950,95 970,75 995,100 L995,140 C1015,120 1035,100 1060,125 L1060,90 C1075,65 1095,50 1115,75 L1115,110 C1130,90 1150,70 1175,95 L1175,130 C1195,110 1215,85 1240,110 L1240,150 C1260,130 1280,110 1305,135 L1305,160 C1325,140 1350,120 1380,145 L1440,145 L1440,200 Z'/%3E%3C/svg%3E") no-repeat bottom center / cover;
    }

    /* ── 섹션 공통 ── */
    section { position: relative; }

    /* ── 그린 글로우 카드 ── */
    .glow-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .glow-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 60px rgba(45,106,45,0.2), 0 0 0 1px rgba(45,106,45,0.15);
    }

    /* ── 비교 테이블 ── */
    .vs-check { color: #2d6a2d; font-weight: 700; }
    .vs-cross { color: #c0392b; }

    /* ── 토론 목업 ── */
    .debate-card {
      background: white;
      border: 1px solid rgba(45,106,45,0.12);
      border-radius: 16px;
      overflow: hidden;
    }
    .argument-pro {
      border-left: 3px solid #2d6a2d;
      background: rgba(45,106,45,0.04);
    }
    .argument-con {
      border-left: 3px solid #d97706;
      background: rgba(217,119,6,0.04);
    }
    .token-badge {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white;
      font-size: 11px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 20px;
    }

    /* ── 플로우 스텝 ── */
    .flow-step {
      position: relative;
    }
    .flow-step:not(:last-child)::after {
      content: '';
      position: absolute;
      top: 40px;
      left: 50%;
      transform: translateX(-50%);
      width: 2px;
      height: calc(100% + 20px);
      background: linear-gradient(to bottom, #2d6a2d, rgba(45,106,45,0.1));
    }

    /* ── 앰버 강조 ── */
    .text-amber-glow {
      color: #f59e0b;
      text-shadow: 0 0 20px rgba(245,158,11,0.3);
    }

    /* ── 나뭇잎 장식 ── */
    .leaf-decoration {
      position: absolute;
      opacity: 0.06;
      pointer-events: none;
    }

    /* ── 카테고리 칩 ── */
    .category-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 16px;
      border-radius: 50px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      border: 1.5px solid transparent;
    }
    .category-chip.active {
      background: #2d6a2d;
      color: white;
    }
    .category-chip:not(.active) {
      background: white;
      border-color: rgba(45,106,45,0.2);
      color: #2d6a2d;
    }
    .category-chip:hover:not(.active) {
      background: #f0f7f0;
      border-color: #2d6a2d;
    }

    /* ── 토픽 카드 ── */
    .topic-card {
      background: white;
      border: 1px solid rgba(45,106,45,0.1);
      border-radius: 14px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .topic-card:hover {
      border-color: #2d6a2d;
      box-shadow: 0 8px 30px rgba(45,106,45,0.12);
      transform: translateY(-2px);
    }

    /* ── 히트 바 ── */
    .heat-bar {
      height: 4px;
      border-radius: 2px;
      background: linear-gradient(to right, #2d6a2d, #f59e0b);
    }

    /* ── CTA 버튼 ── */
    .btn-primary {
      background: linear-gradient(135deg, #2d6a2d, #1e5c1e);
      color: white;
      padding: 14px 36px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 16px;
      letter-spacing: 0.01em;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: none;
      cursor: pointer;
    }
    .btn-primary:hover {
      background: linear-gradient(135deg, #1e5c1e, #164d16);
      box-shadow: 0 12px 35px rgba(22,77,22,0.35);
      transform: translateY(-2px);
    }
    .btn-secondary {
      background: transparent;
      color: white;
      padding: 13px 32px;
      border-radius: 50px;
      font-weight: 500;
      font-size: 15px;
      border: 1.5px solid rgba(255,255,255,0.4);
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }
    .btn-secondary:hover {
      border-color: rgba(255,255,255,0.8);
      background: rgba(255,255,255,0.08);
    }

    /* ── 섹션 구분선 ── */
    .section-divider {
      width: 48px;
      height: 3px;
      background: linear-gradient(to right, #2d6a2d, #f59e0b);
      border-radius: 2px;
      margin: 0 auto 24px;
    }

    /* ── 배경 패턴 ── */
    .forest-pattern {
      background-image: radial-gradient(circle at 1px 1px, rgba(45,106,45,0.06) 1px, transparent 0);
      background-size: 32px 32px;
    }

    /* ── 통계 카운터 ── */
    .stat-number {
      font-family: 'Playfair Display', serif;
      font-size: 3.5rem;
      font-weight: 900;
      line-height: 1;
      color: #1e5c1e;
    }

    /* ── 모바일 메뉴 ── */
    #mobile-menu { display: none; }
    #mobile-menu.open { display: block; }

    /* ── 애니메이션 지연 ── */
    .anim-delay-1 { animation-delay: 0.1s; }
    .anim-delay-2 { animation-delay: 0.2s; }
    .anim-delay-3 { animation-delay: 0.3s; }

    /* ── 인용 장식 ── */
    blockquote::before {
      content: '"';
      font-family: 'Playfair Display', serif;
      font-size: 80px;
      color: rgba(45,106,45,0.15);
      position: absolute;
      top: -20px;
      left: 0;
      line-height: 1;
    }

    /* ── 반응형 ── */
    @media (max-width: 768px) {
      .stat-number { font-size: 2.5rem; }
      .flow-step::after { display: none; }
    }
  </style>
</head>
<body>

<!-- ════════════════════════════════════════
     NAV
════════════════════════════════════════ -->
<nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6">
  <div class="max-w-7xl mx-auto flex items-center justify-between">
    <!-- 로고 -->
    <a href="#" class="flex items-center gap-2 group">
      <div class="w-9 h-9 rounded-full bg-forest-600 flex items-center justify-center group-hover:bg-forest-500 transition-colors">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 2L6 8H8L5 14H9L7 18H13L11 14H15L12 8H14L10 2Z" fill="white" opacity="0.9"/>
        </svg>
      </div>
      <span class="font-serif font-bold text-xl text-white tracking-tight">Project Forrest</span>
    </a>

    <!-- 데스크탑 메뉴 -->
    <div class="hidden md:flex items-center gap-8">
      <a href="#difference" class="text-sm text-white/70 hover:text-white transition-colors font-medium">차별점</a>
      <a href="#preview" class="text-sm text-white/70 hover:text-white transition-colors font-medium">미리보기</a>
      <a href="#topics" class="text-sm text-white/70 hover:text-white transition-colors font-medium">토픽 탐색</a>
      <a href="#flow" class="text-sm text-white/70 hover:text-white transition-colors font-medium">참여 방법</a>
    </div>

    <!-- CTA -->
    <div class="hidden md:flex items-center gap-3">
      <a href="#join" class="text-sm text-white/70 hover:text-white transition-colors font-medium">로그인</a>
      <a href="#join" class="bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-amber-500/30">
        지금 참여하기
      </a>
    </div>

    <!-- 모바일 햄버거 -->
    <button id="menu-btn" class="md:hidden text-white p-2" onclick="document.getElementById('mobile-menu').classList.toggle('open')">
      <i class="fas fa-bars text-xl"></i>
    </button>
  </div>

  <!-- 모바일 메뉴 -->
  <div id="mobile-menu" class="md:hidden mt-3 py-4 px-4 bg-forest-900/95 rounded-2xl border border-white/10">
    <div class="flex flex-col gap-4">
      <a href="#difference" class="text-white/80 hover:text-white font-medium">차별점</a>
      <a href="#preview" class="text-white/80 hover:text-white font-medium">미리보기</a>
      <a href="#topics" class="text-white/80 hover:text-white font-medium">토픽 탐색</a>
      <a href="#flow" class="text-white/80 hover:text-white font-medium">참여 방법</a>
      <a href="#join" class="bg-amber-500 text-white font-semibold px-5 py-2.5 rounded-full text-center">지금 참여하기</a>
    </div>
  </div>
</nav>

<!-- ════════════════════════════════════════
     HERO SECTION
════════════════════════════════════════ -->
<section class="hero-bg min-h-screen flex flex-col justify-center pt-20 pb-32">
  <!-- 나뭇잎 배경 장식 -->
  <div class="leaf-decoration" style="top:10%;right:5%;font-size:300px;color:white;">
    <svg width="320" height="320" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 10 C140 10 180 50 180 100 C180 150 140 180 100 180 C60 180 20 150 20 100 C20 50 60 10 100 10Z" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <path d="M100 10 L100 180 M20 100 L180 100" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
    </svg>
  </div>
  <div class="leaf-decoration" style="bottom:20%;left:-5%;font-size:200px;">
    <svg width="260" height="260" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="100" rx="90" ry="60" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" stroke-width="1" transform="rotate(-30 100 100)"/>
    </svg>
  </div>

  <div class="relative z-10 max-w-7xl mx-auto px-6 text-center">
    <!-- 태그 라인 -->
    <div class="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-2 mb-8">
      <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
      <span class="text-white/70 text-sm font-medium tracking-wide">구조화된 토론 플랫폼 · 베타 오픈</span>
    </div>

    <!-- 헤드라인 -->
    <h1 class="font-serif text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] mb-6">
      모든 주제에 대해,<br />
      <span class="text-amber-glow italic">더 깊고 공정하게</span><br />
      토론하라.
    </h1>

    <!-- 서브카피 -->
    <p class="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
      소음이 아닌 <strong class="text-white/90 font-medium">논거</strong>로. 감정이 아닌 <strong class="text-white/90 font-medium">구조</strong>로.<br />
      Project Forrest는 지적 토론이 숲처럼 성장하는 공간입니다.
    </p>

    <!-- CTA 버튼 -->
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
      <a href="#join" class="btn-primary" id="hero-cta">
        <i class="fas fa-seedling"></i>
        지금 참여하기
      </a>
      <a href="#preview" class="btn-secondary">
        <i class="fas fa-play-circle"></i>
        어떻게 다른지 보기
      </a>
    </div>

    <!-- 통계 -->
    <div class="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
      <div class="text-center">
        <div class="stat-number text-white">2,400<span class="text-amber-400">+</span></div>
        <div class="text-white/50 text-sm mt-1 tracking-wide">누적 토론 스레드</div>
      </div>
      <div class="hidden sm:block w-px h-12 bg-white/15"></div>
      <div class="text-center">
        <div class="stat-number text-white">18,000<span class="text-amber-400">+</span></div>
        <div class="text-white/50 text-sm mt-1 tracking-wide">등록 토론자</div>
      </div>
      <div class="hidden sm:block w-px h-12 bg-white/15"></div>
      <div class="text-center">
        <div class="stat-number text-white">94<span class="text-amber-400 text-3xl">%</span></div>
        <div class="text-white/50 text-sm mt-1 tracking-wide">논거 품질 만족도</div>
      </div>
    </div>
  </div>

  <!-- 나무 실루엣 -->
  <div class="tree-silhouette"></div>
</section>

<!-- ════════════════════════════════════════
     DIFFERENCE SECTION
════════════════════════════════════════ -->
<section id="difference" class="py-24 bg-offwhite forest-pattern">
  <div class="max-w-7xl mx-auto px-6">
    <!-- 섹션 헤더 -->
    <div class="text-center mb-16">
      <div class="section-divider"></div>
      <p class="text-forest-500 text-sm font-semibold tracking-widest uppercase mb-3">Why Forrest</p>
      <h2 class="font-serif text-4xl md:text-5xl font-bold text-forest-900 mb-4">
        왜 기존 커뮤니티로는<br />
        <span class="italic text-forest-600">부족한가</span>
      </h2>
      <p class="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
        댓글창의 논쟁은 진짜 토론이 아닙니다.<br />구조 없는 의견 나열은 지식을 낭비합니다.
      </p>
    </div>

    <!-- 비교 테이블 -->
    <div class="grid lg:grid-cols-3 gap-6 mb-16">
      <!-- 기존 커뮤니티 게시판 -->
      <div class="bg-white rounded-2xl p-6 border border-red-100 opacity-75">
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
            <i class="fas fa-comment-slash text-red-400"></i>
          </div>
          <div>
            <div class="text-xs text-gray-400 font-medium uppercase tracking-wide">기존 방식</div>
            <div class="font-semibold text-gray-700">커뮤니티 게시판</div>
          </div>
        </div>
        <ul class="space-y-3">
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>의견이 시간순으로만 나열됨</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>반박과 지지가 구분되지 않음</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>감정적 댓글이 이성적 논거를 묻음</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>인기순 정렬이 편향을 강화</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>좋은 논거에 대한 보상 없음</span>
          </li>
        </ul>
      </div>

      <!-- SNS 댓글 -->
      <div class="bg-white rounded-2xl p-6 border border-orange-100 opacity-75">
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
            <i class="fas fa-hashtag text-orange-400"></i>
          </div>
          <div>
            <div class="text-xs text-gray-400 font-medium uppercase tracking-wide">기존 방식</div>
            <div class="font-semibold text-gray-700">SNS 댓글</div>
          </div>
        </div>
        <ul class="space-y-3">
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>알고리즘이 분열을 조장</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>140자 제한으로 논거 전개 불가</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>에코 챔버(echo chamber) 강화</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>팔로워 수가 논거 품질보다 우선</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-gray-500">
            <i class="fas fa-times vs-cross mt-0.5 flex-shrink-0"></i>
            <span>맥락 없는 짧은 반응이 담론 지배</span>
          </li>
        </ul>
      </div>

      <!-- Project Forrest -->
      <div class="bg-forest-900 rounded-2xl p-6 border border-forest-700 relative overflow-hidden">
        <div class="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">NEW</div>
        <div class="absolute bottom-0 right-0 opacity-10">
          <svg width="120" height="120" viewBox="0 0 200 200" fill="none">
            <path d="M100 20 L80 70 L90 70 L60 130 L80 130 L50 180 L150 180 L120 130 L140 130 L110 70 L120 70 Z" fill="white"/>
          </svg>
        </div>
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 rounded-full bg-forest-700 flex items-center justify-center">
            <i class="fas fa-tree text-forest-300"></i>
          </div>
          <div>
            <div class="text-xs text-forest-400 font-medium uppercase tracking-wide">새로운 방식</div>
            <div class="font-semibold text-white">Project Forrest</div>
          </div>
        </div>
        <ul class="space-y-3">
          <li class="flex items-start gap-2.5 text-sm text-forest-200">
            <i class="fas fa-check vs-check mt-0.5 flex-shrink-0 text-forest-400"></i>
            <span><strong class="text-white">찬/반 이진 구조</strong>로 포지션 명확히 구분</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-forest-200">
            <i class="fas fa-check vs-check mt-0.5 flex-shrink-0 text-forest-400"></i>
            <span><strong class="text-white">논거 트리</strong>로 반박-재반박 추적 가능</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-forest-200">
            <i class="fas fa-check vs-check mt-0.5 flex-shrink-0 text-forest-400"></i>
            <span><strong class="text-white">토큰 시스템</strong>으로 논거 품질에 보상</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-forest-200">
            <i class="fas fa-check vs-check mt-0.5 flex-shrink-0 text-forest-400"></i>
            <span>팔로워가 아닌 <strong class="text-white">논거 신뢰도</strong>로 영향력 결정</span>
          </li>
          <li class="flex items-start gap-2.5 text-sm text-forest-200">
            <i class="fas fa-check vs-check mt-0.5 flex-shrink-0 text-forest-400"></i>
            <span>토론 요약 AI로 <strong class="text-white">핵심 논점 자동 정리</strong></span>
          </li>
        </ul>
      </div>
    </div>

    <!-- 3대 핵심 기능 -->
    <div class="grid md:grid-cols-3 gap-6">
      <div class="glow-card bg-white rounded-2xl p-7 border border-forest-100">
        <div class="w-12 h-12 rounded-2xl bg-forest-50 flex items-center justify-center mb-5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2d6a2d" stroke-width="2">
            <path d="M12 2L8 8h3l-4 7h4l-3 7h8l-3-7h4l-4-7h3z"/>
          </svg>
        </div>
        <h3 class="font-serif font-bold text-xl text-forest-900 mb-3">찬반 이진 구조</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          모든 토론은 명확한 찬성/반대 포지션에서 시작합니다. 중립적 방관이 아닌, 근거 있는 포지션 선택이 토론의 출발점입니다.
        </p>
      </div>
      <div class="glow-card bg-white rounded-2xl p-7 border border-forest-100">
        <div class="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mb-5">
          <i class="fas fa-project-diagram text-amber-600 text-xl"></i>
        </div>
        <h3 class="font-serif font-bold text-xl text-forest-900 mb-3">논거 연결 트리</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          각 논거는 다른 논거에 연결되어 나무 구조를 형성합니다. 어떤 논거가 어떤 논거를 무너뜨렸는지 한눈에 추적할 수 있습니다.
        </p>
      </div>
      <div class="glow-card bg-white rounded-2xl p-7 border border-forest-100">
        <div class="w-12 h-12 rounded-2xl bg-forest-50 flex items-center justify-center mb-5">
          <i class="fas fa-coins text-forest-600 text-xl"></i>
        </div>
        <h3 class="font-serif font-bold text-xl text-forest-900 mb-3">토큰 기반 영향력</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          팔로워 수 대신 논거 품질로 영향력을 측정합니다. 논리적 설득력이 높을수록 더 많은 Forrest Token을 획득합니다.
        </p>
      </div>
    </div>
  </div>
</section>

<!-- ════════════════════════════════════════
     PLATFORM PREVIEW SECTION
════════════════════════════════════════ -->
<section id="preview" class="py-24" style="background: linear-gradient(180deg, #082808 0%, #0e3d0e 100%);">
  <div class="max-w-7xl mx-auto px-6">
    <div class="text-center mb-16">
      <div class="section-divider" style="background: linear-gradient(to right, #f59e0b, #2d6a2d);"></div>
      <p class="text-forest-400 text-sm font-semibold tracking-widest uppercase mb-3">Platform Preview</p>
      <h2 class="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
        실제 토론이<br />
        <span class="text-amber-400 italic">이렇게 다릅니다</span>
      </h2>
      <p class="text-white/50 text-lg max-w-xl mx-auto">
        구조화된 토론 스레드를 직접 경험해 보세요.
      </p>
    </div>

    <!-- 토론 목업 UI -->
    <div class="max-w-4xl mx-auto">
      <!-- 토론 헤더 -->
      <div class="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4 backdrop-blur-sm">
        <div class="flex items-start justify-between gap-4 mb-4">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <span class="bg-forest-700 text-forest-300 text-xs px-2.5 py-1 rounded-full font-medium">정치·사회</span>
              <span class="text-white/30 text-xs">· 2시간 전 개설</span>
            </div>
            <h3 class="font-serif font-bold text-white text-xl md:text-2xl leading-tight">
              "기본소득 도입은 노동 의욕을 감소시킨다"
            </h3>
          </div>
          <div class="hidden sm:flex flex-col items-end gap-1.5 flex-shrink-0">
            <div class="text-white/50 text-xs">토론 온도</div>
            <div class="flex items-center gap-2">
              <div class="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-forest-400 to-amber-400 rounded-full" style="width:72%"></div>
              </div>
              <span class="text-amber-400 font-bold text-sm">72°</span>
            </div>
          </div>
        </div>
        <!-- 찬반 분포 -->
        <div class="flex items-center gap-3">
          <div class="flex-1 bg-forest-700/40 rounded-full h-2.5 overflow-hidden">
            <div class="h-full bg-forest-400 rounded-full" style="width:58%"></div>
          </div>
          <span class="text-forest-400 text-sm font-semibold">찬성 58%</span>
          <span class="text-white/30 text-sm">|</span>
          <span class="text-amber-400 text-sm font-semibold">반대 42%</span>
          <div class="flex-1 bg-amber-700/30 rounded-full h-2.5 overflow-hidden" style="direction:rtl">
            <div class="h-full bg-amber-400 rounded-full" style="width:42%"></div>
          </div>
        </div>
      </div>

      <!-- 논거 트리 -->
      <div class="space-y-3">
        <!-- 찬성 논거 1 -->
        <div class="bg-white rounded-xl overflow-hidden">
          <div class="argument-pro p-4">
            <div class="flex items-start justify-between gap-3 mb-2">
              <div class="flex items-center gap-2">
                <span class="bg-forest-100 text-forest-700 text-xs font-bold px-2.5 py-1 rounded-full">찬성</span>
                <div class="w-7 h-7 rounded-full bg-forest-100 flex items-center justify-center text-xs font-bold text-forest-700">K</div>
                <span class="text-sm font-medium text-gray-700">kim_debates</span>
                <span class="token-badge"><i class="fas fa-coins mr-1"></i>247 FT</span>
              </div>
              <div class="flex items-center gap-3 text-xs text-gray-400">
                <span><i class="fas fa-thumbs-up mr-1 text-forest-500"></i>142</span>
                <span><i class="fas fa-reply mr-1"></i>23 반박</span>
              </div>
            </div>
            <p class="text-gray-700 text-sm leading-relaxed">
              핀란드 기본소득 실험(2017-2018) 결과에 따르면, 수령자의 고용률은 대조군 대비 <strong>유의미한 차이를 보이지 않았습니다</strong>. 오히려 정신건강 지표와 삶의 만족도가 향상되었으며, 이는 노동 의욕 감소 주장의 근거가 약함을 시사합니다.
            </p>
            <div class="flex items-center gap-3 mt-3 text-xs text-gray-400">
              <a class="hover:text-forest-600 transition-colors cursor-pointer">
                <i class="fas fa-external-link-alt mr-1"></i>출처 첨부
              </a>
              <span>|</span>
              <a class="hover:text-forest-600 transition-colors cursor-pointer">논리적 반박하기</a>
              <span>|</span>
              <a class="hover:text-forest-600 transition-colors cursor-pointer">동의 논거 추가</a>
            </div>
          </div>

          <!-- 반박 논거 (들여쓰기) -->
          <div class="argument-con p-4 ml-8 border-t border-gray-100">
            <div class="flex items-start justify-between gap-3 mb-2">
              <div class="flex items-center gap-2">
                <span class="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">반박</span>
                <div class="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-700">P</div>
                <span class="text-sm font-medium text-gray-700">policy_analyst</span>
                <span class="token-badge"><i class="fas fa-coins mr-1"></i>189 FT</span>
              </div>
              <div class="flex items-center gap-3 text-xs text-gray-400">
                <span><i class="fas fa-thumbs-up mr-1 text-amber-500"></i>87</span>
                <span><i class="fas fa-reply mr-1"></i>11 재반박</span>
              </div>
            </div>
            <p class="text-gray-700 text-sm leading-relaxed">
              핀란드 실험은 표본이 2,000명에 불과하고 2년의 단기 실험입니다. 장기적·대규모 기본소득이 노동시장에 미치는 영향은 별개입니다. <strong>Lavecchia et al.(2020)</strong>의 캐나다 연구는 중위소득 기본소득이 비숙련 노동 공급을 11.5% 감소시킨다는 결과를 제시합니다.
            </p>
            <div class="flex items-center gap-3 mt-3 text-xs text-gray-400">
              <a class="hover:text-amber-600 transition-colors cursor-pointer">
                <i class="fas fa-external-link-alt mr-1"></i>출처 첨부
              </a>
              <span>|</span>
              <a class="hover:text-amber-600 transition-colors cursor-pointer">재반박하기</a>
            </div>
          </div>
        </div>

        <!-- 반대 논거 1 -->
        <div class="bg-white rounded-xl overflow-hidden">
          <div class="argument-con p-4">
            <div class="flex items-start justify-between gap-3 mb-2">
              <div class="flex items-center gap-2">
                <span class="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">반대</span>
                <div class="w-7 h-7 rounded-full bg-forest-800 flex items-center justify-center text-xs font-bold text-white">L</div>
                <span class="text-sm font-medium text-gray-700">labor_econ_2024</span>
                <span class="token-badge"><i class="fas fa-coins mr-1"></i>321 FT</span>
              </div>
              <div class="flex items-center gap-3 text-xs text-gray-400">
                <span><i class="fas fa-thumbs-up mr-1 text-amber-500"></i>198</span>
                <span><i class="fas fa-reply mr-1"></i>31 반박</span>
              </div>
            </div>
            <p class="text-gray-700 text-sm leading-relaxed">
              경제학의 표준 노동공급 모형(Income Effect)에 따르면, 비노동 소득 증가는 노동 공급을 감소시킵니다. 단순히 "의욕"의 문제가 아니라 <strong>기회비용 계산의 결과</strong>입니다. 이는 이념과 무관한 미시경제학적 예측입니다.
            </p>
            <div class="flex items-center gap-3 mt-3 text-xs text-gray-400">
              <a class="hover:text-amber-600 transition-colors cursor-pointer">논리적 반박하기</a>
              <span>|</span>
              <a class="hover:text-amber-600 transition-colors cursor-pointer">동의 논거 추가</a>
            </div>
          </div>
        </div>

        <!-- AI 요약 -->
        <div class="bg-gradient-to-r from-forest-900 to-forest-800 rounded-xl p-4 border border-forest-700">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center">
              <i class="fas fa-robot text-amber-400 text-xs"></i>
            </div>
            <span class="text-forest-300 text-xs font-semibold uppercase tracking-wide">Forrest AI · 논점 요약</span>
          </div>
          <p class="text-white/70 text-sm leading-relaxed">
            현재 토론의 핵심 쟁점은 <span class="text-amber-400">단기 실험 증거의 일반화 가능성</span>과 <span class="text-amber-400">이론적 소득효과 vs. 실증 결과의 우위</span>입니다. 찬성 측은 실증 데이터를, 반대 측은 이론적 프레임워크를 근거로 삼고 있습니다.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ════════════════════════════════════════
     TOPICS SECTION
════════════════════════════════════════ -->
<section id="topics" class="py-24 bg-offwhite">
  <div class="max-w-7xl mx-auto px-6">
    <div class="text-center mb-12">
      <div class="section-divider"></div>
      <p class="text-forest-500 text-sm font-semibold tracking-widest uppercase mb-3">Hot Topics</p>
      <h2 class="font-serif text-4xl md:text-5xl font-bold text-forest-900 mb-4">
        지금 <span class="italic text-forest-600">뜨거운</span> 토론들
      </h2>
      <p class="text-gray-500 text-lg max-w-xl mx-auto">
        다양한 분야의 핵심 주제들이 구조화된 논거로 펼쳐지고 있습니다.
      </p>
    </div>

    <!-- 카테고리 필터 -->
    <div class="flex flex-wrap justify-center gap-2 mb-10" id="category-filters">
      <button class="category-chip active" data-category="all" onclick="filterTopics('all')">
        <i class="fas fa-th-large text-xs"></i> 전체
      </button>
      <button class="category-chip" data-category="politics" onclick="filterTopics('politics')">
        <i class="fas fa-landmark text-xs"></i> 정치
      </button>
      <button class="category-chip" data-category="science" onclick="filterTopics('science')">
        <i class="fas fa-flask text-xs"></i> 과학·기술
      </button>
      <button class="category-chip" data-category="philosophy" onclick="filterTopics('philosophy')">
        <i class="fas fa-brain text-xs"></i> 철학
      </button>
      <button class="category-chip" data-category="society" onclick="filterTopics('society')">
        <i class="fas fa-users text-xs"></i> 사회
      </button>
      <button class="category-chip" data-category="economics" onclick="filterTopics('economics')">
        <i class="fas fa-chart-line text-xs"></i> 경제
      </button>
    </div>

    <!-- 토픽 그리드 -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4" id="topics-grid">
      <!-- 정치 -->
      <div class="topic-card" data-category="politics">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-semibold text-forest-600 bg-forest-50 px-2.5 py-1 rounded-full">
            <i class="fas fa-landmark mr-1"></i>정치
          </span>
          <span class="text-xs text-gray-400"><i class="fas fa-fire text-amber-400 mr-1"></i>3,241 참여</span>
        </div>
        <h4 class="font-serif font-bold text-gray-900 text-base mb-2 leading-snug">
          "선거 연령 16세 하향은 민주주의를 강화한다"
        </h4>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs text-forest-600 font-medium">찬성 61%</span>
          <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-forest-400 to-amber-400 rounded-full" style="width:61%"></div>
          </div>
          <span class="text-xs text-amber-600 font-medium">반대 39%</span>
        </div>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>논거 <strong class="text-gray-600">128개</strong></span>
          <span class="text-amber-500 font-medium">▲ 활발히 진행 중</span>
        </div>
      </div>

      <!-- 과학 -->
      <div class="topic-card" data-category="science">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
            <i class="fas fa-flask mr-1"></i>과학·기술
          </span>
          <span class="text-xs text-gray-400"><i class="fas fa-fire text-amber-400 mr-1"></i>2,890 참여</span>
        </div>
        <h4 class="font-serif font-bold text-gray-900 text-base mb-2 leading-snug">
          "AGI 개발 속도를 국제 규약으로 제한해야 한다"
        </h4>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs text-forest-600 font-medium">찬성 73%</span>
          <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-forest-400 to-amber-400 rounded-full" style="width:73%"></div>
          </div>
          <span class="text-xs text-amber-600 font-medium">반대 27%</span>
        </div>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>논거 <strong class="text-gray-600">215개</strong></span>
          <span class="text-amber-500 font-medium">▲ 최다 논거</span>
        </div>
      </div>

      <!-- 철학 -->
      <div class="topic-card" data-category="philosophy">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-semibold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
            <i class="fas fa-brain mr-1"></i>철학
          </span>
          <span class="text-xs text-gray-400"><i class="fas fa-fire text-amber-400 mr-1"></i>1,654 참여</span>
        </div>
        <h4 class="font-serif font-bold text-gray-900 text-base mb-2 leading-snug">
          "자유의지는 존재하는가: 결정론 vs. 호환론"
        </h4>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs text-forest-600 font-medium">찬성 44%</span>
          <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-forest-400 to-amber-400 rounded-full" style="width:44%"></div>
          </div>
          <span class="text-xs text-amber-600 font-medium">반대 56%</span>
        </div>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>논거 <strong class="text-gray-600">94개</strong></span>
          <span class="text-forest-500 font-medium">균형 토론</span>
        </div>
      </div>

      <!-- 사회 -->
      <div class="topic-card" data-category="society">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">
            <i class="fas fa-users mr-1"></i>사회
          </span>
          <span class="text-xs text-gray-400"><i class="fas fa-fire text-amber-400 mr-1"></i>4,102 참여</span>
        </div>
        <h4 class="font-serif font-bold text-gray-900 text-base mb-2 leading-snug">
          "주 4일 근무제 전면 도입은 생산성을 높인다"
        </h4>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs text-forest-600 font-medium">찬성 68%</span>
          <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-forest-400 to-amber-400 rounded-full" style="width:68%"></div>
          </div>
          <span class="text-xs text-amber-600 font-medium">반대 32%</span>
        </div>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>논거 <strong class="text-gray-600">301개</strong></span>
          <span class="text-amber-500 font-medium">▲ 트렌딩</span>
        </div>
      </div>

      <!-- 경제 -->
      <div class="topic-card" data-category="economics">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
            <i class="fas fa-chart-line mr-1"></i>경제
          </span>
          <span class="text-xs text-gray-400"><i class="fas fa-fire text-amber-400 mr-1"></i>2,213 참여</span>
        </div>
        <h4 class="font-serif font-bold text-gray-900 text-base mb-2 leading-snug">
          "암호화폐는 법정화폐를 대체할 수 있는가"
        </h4>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs text-forest-600 font-medium">찬성 35%</span>
          <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-forest-400 to-amber-400 rounded-full" style="width:35%"></div>
          </div>
          <span class="text-xs text-amber-600 font-medium">반대 65%</span>
        </div>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>논거 <strong class="text-gray-600">177개</strong></span>
          <span class="text-gray-400 font-medium">안정적 진행</span>
        </div>
      </div>

      <!-- 과학 2 -->
      <div class="topic-card" data-category="science">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
            <i class="fas fa-flask mr-1"></i>과학·기술
          </span>
          <span class="text-xs text-gray-400"><i class="fas fa-fire text-amber-400 mr-1"></i>1,987 참여</span>
        </div>
        <h4 class="font-serif font-bold text-gray-900 text-base mb-2 leading-snug">
          "원자력 발전은 탄소중립의 핵심 수단이다"
        </h4>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs text-forest-600 font-medium">찬성 54%</span>
          <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-forest-400 to-amber-400 rounded-full" style="width:54%"></div>
          </div>
          <span class="text-xs text-amber-600 font-medium">반대 46%</span>
        </div>
        <div class="flex items-center justify-between text-xs text-gray-400">
          <span>논거 <strong class="text-gray-600">256개</strong></span>
          <span class="text-forest-500 font-medium">균형 토론</span>
        </div>
      </div>
    </div>

    <div class="text-center mt-10">
      <a href="#join" class="inline-flex items-center gap-2 text-forest-700 font-semibold hover:text-forest-500 transition-colors text-sm border-b border-forest-200 hover:border-forest-500 pb-0.5">
        더 많은 토론 주제 보기
        <i class="fas fa-arrow-right text-xs"></i>
      </a>
    </div>
  </div>
</section>

<!-- ════════════════════════════════════════
     HOW IT WORKS / FLOW SECTION
════════════════════════════════════════ -->
<section id="flow" class="py-24 bg-white">
  <div class="max-w-7xl mx-auto px-6">
    <div class="text-center mb-16">
      <div class="section-divider"></div>
      <p class="text-forest-500 text-sm font-semibold tracking-widest uppercase mb-3">How It Works</p>
      <h2 class="font-serif text-4xl md:text-5xl font-bold text-forest-900 mb-4">
        토론자가 되는<br />
        <span class="italic text-forest-600">4단계 여정</span>
      </h2>
      <p class="text-gray-500 text-lg max-w-xl mx-auto">
        단순한 댓글 달기가 아닌, 지적 성장의 과정입니다.
      </p>
    </div>

    <!-- 플로우 스텝 -->
    <div class="grid md:grid-cols-4 gap-6 relative">
      <!-- 연결선 (데스크탑) -->
      <div class="hidden md:block absolute top-16 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-0.5 bg-gradient-to-r from-forest-200 via-forest-400 to-amber-400 z-0"></div>

      <!-- Step 1 -->
      <div class="flow-step relative z-10 text-center">
        <div class="w-16 h-16 rounded-2xl bg-forest-900 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-forest-900/20">
          <i class="fas fa-search text-forest-300 text-xl"></i>
        </div>
        <div class="bg-amber-400 text-forest-900 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center absolute -top-2 left-1/2 -translate-x-1/2 transform" style="margin-left:32px; margin-top:0px">1</div>
        <h3 class="font-serif font-bold text-forest-900 text-lg mb-2">주제 제안</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          관심 있는 주제를 직접 제안하거나, 이미 열린 토론에 참여하세요. 어떤 분야의 질문이든 환영합니다.
        </p>
        <div class="mt-4 bg-forest-50 rounded-xl p-3 text-left">
          <div class="text-xs text-forest-600 font-medium mb-1">예시 주제</div>
          <div class="text-xs text-gray-600 italic">"소셜미디어 알고리즘은 민주주의에 해롭다"</div>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="flow-step relative z-10 text-center">
        <div class="w-16 h-16 rounded-2xl bg-forest-700 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-forest-700/20">
          <i class="fas fa-balance-scale text-forest-200 text-xl"></i>
        </div>
        <div class="bg-amber-400 text-forest-900 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center absolute -top-2 left-1/2 -translate-x-1/2 transform" style="margin-left:32px;">2</div>
        <h3 class="font-serif font-bold text-forest-900 text-lg mb-2">포지션 선택</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          찬성 또는 반대 포지션을 명확히 선택합니다. 중립은 없습니다. 근거 있는 입장을 먼저 취하세요.
        </p>
        <div class="mt-4 flex gap-2">
          <div class="flex-1 bg-forest-50 border border-forest-200 rounded-xl p-2.5 text-center">
            <i class="fas fa-thumbs-up text-forest-600 text-sm mb-1"></i>
            <div class="text-xs font-bold text-forest-700">찬성</div>
          </div>
          <div class="flex-1 bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-center">
            <i class="fas fa-thumbs-down text-amber-600 text-sm mb-1"></i>
            <div class="text-xs font-bold text-amber-700">반대</div>
          </div>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="flow-step relative z-10 text-center">
        <div class="w-16 h-16 rounded-2xl bg-forest-500 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-forest-500/20">
          <i class="fas fa-pen-nib text-white text-xl"></i>
        </div>
        <div class="bg-amber-400 text-forest-900 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center absolute -top-2 left-1/2 -translate-x-1/2 transform" style="margin-left:32px;">3</div>
        <h3 class="font-serif font-bold text-forest-900 text-lg mb-2">논거 작성</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          감정이 아닌 논리로 논거를 작성하세요. 출처를 첨부하면 신뢰도가 높아집니다.
        </p>
        <div class="mt-4 bg-gray-50 rounded-xl p-3 text-left border border-gray-100">
          <div class="flex items-center gap-1.5 mb-1">
            <i class="fas fa-check-circle text-forest-500 text-xs"></i>
            <span class="text-xs text-gray-500">논리적 구조 체크</span>
          </div>
          <div class="flex items-center gap-1.5 mb-1">
            <i class="fas fa-check-circle text-forest-500 text-xs"></i>
            <span class="text-xs text-gray-500">출처/근거 첨부</span>
          </div>
          <div class="flex items-center gap-1.5">
            <i class="fas fa-check-circle text-forest-500 text-xs"></i>
            <span class="text-xs text-gray-500">반박 포인트 예측</span>
          </div>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="flow-step relative z-10 text-center">
        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-amber-400/30">
          <i class="fas fa-coins text-white text-xl"></i>
        </div>
        <div class="bg-forest-900 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center absolute -top-2 left-1/2 -translate-x-1/2 transform" style="margin-left:32px;">4</div>
        <h3 class="font-serif font-bold text-forest-900 text-lg mb-2">토큰 획득</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          논거 품질에 따라 Forrest Token을 획득합니다. 토큰은 플랫폼 내 영향력과 특권으로 전환됩니다.
        </p>
        <div class="mt-4 bg-amber-50 rounded-xl p-3">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs text-amber-700 font-medium">논거 점수</span>
            <span class="text-xs font-bold text-amber-600">+47 FT</span>
          </div>
          <div class="w-full h-1.5 bg-amber-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" style="width:78%; transition: width 1s ease;"></div>
          </div>
          <div class="text-xs text-amber-600 mt-1.5 text-right font-medium">Lv.4 토론자</div>
        </div>
      </div>
    </div>

    <!-- 토큰 혜택 설명 -->
    <div class="mt-16 bg-gradient-to-r from-forest-50 to-amber-50 rounded-2xl p-8 border border-forest-100">
      <div class="text-center mb-8">
        <h3 class="font-serif font-bold text-2xl text-forest-900 mb-2">Forrest Token으로 무엇을 할 수 있나요?</h3>
        <p class="text-gray-500 text-sm">논거 품질에 비례해 지급되는 플랫폼 내 영향력 화폐</p>
      </div>
      <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-xl p-4 text-center border border-forest-100">
          <i class="fas fa-crown text-amber-500 text-2xl mb-2"></i>
          <div class="font-semibold text-gray-800 text-sm mb-1">토론 주제 제안권</div>
          <div class="text-xs text-gray-400">500 FT 이상</div>
        </div>
        <div class="bg-white rounded-xl p-4 text-center border border-forest-100">
          <i class="fas fa-chart-bar text-forest-600 text-2xl mb-2"></i>
          <div class="font-semibold text-gray-800 text-sm mb-1">토론 통계 접근</div>
          <div class="text-xs text-gray-400">1,000 FT 이상</div>
        </div>
        <div class="bg-white rounded-xl p-4 text-center border border-forest-100">
          <i class="fas fa-shield-alt text-blue-500 text-2xl mb-2"></i>
          <div class="font-semibold text-gray-800 text-sm mb-1">검증 토론자 배지</div>
          <div class="text-xs text-gray-400">2,500 FT 이상</div>
        </div>
        <div class="bg-white rounded-xl p-4 text-center border border-forest-100">
          <i class="fas fa-gavel text-purple-500 text-2xl mb-2"></i>
          <div class="font-semibold text-gray-800 text-sm mb-1">토론 심판 참여</div>
          <div class="text-xs text-gray-400">5,000 FT 이상</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ════════════════════════════════════════
     JOIN / CTA SECTION
════════════════════════════════════════ -->
<section id="join" class="py-24 relative overflow-hidden" style="background: linear-gradient(135deg, #041504 0%, #082808 40%, #0e3d0e 70%, #041504 100%);">
  <!-- 배경 장식 -->
  <div class="absolute inset-0 overflow-hidden pointer-events-none">
    <div class="absolute top-10 left-10 w-72 h-72 rounded-full" style="background: radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%);"></div>
    <div class="absolute bottom-10 right-10 w-96 h-96 rounded-full" style="background: radial-gradient(circle, rgba(45,106,45,0.12) 0%, transparent 70%);"></div>
  </div>

  <div class="relative z-10 max-w-4xl mx-auto px-6 text-center">
    <!-- 아이콘 -->
    <div class="w-20 h-20 rounded-full bg-forest-700/50 flex items-center justify-center mx-auto mb-8 border border-forest-500/30">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 4L14 16H17L11 27H16L10 36H30L24 27H29L23 16H26L20 4Z" fill="#86efac" opacity="0.9"/>
      </svg>
    </div>

    <p class="text-forest-400 text-sm font-semibold tracking-widest uppercase mb-4">Join the Forest</p>
    <h2 class="font-serif text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
      당신의 논거가<br />
      <span class="text-amber-400 italic">숲을 만듭니다.</span>
    </h2>
    <p class="text-white/60 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
      지금 베타 참여 신청을 하시면, 초기 멤버에게만 제공되는<br />
      <strong class="text-white/90">500 Forrest Token</strong>과 <strong class="text-white/90">검증 토론자 배지</strong>를 드립니다.
    </p>

    <!-- 이메일 폼 -->
    <div class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">
      <input
        type="email"
        placeholder="your@email.com"
        class="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 focus:bg-white/15 transition-all"
      />
      <button class="bg-amber-500 hover:bg-amber-400 text-white font-bold px-7 py-3.5 rounded-full text-sm transition-all hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5 whitespace-nowrap">
        베타 신청하기 →
      </button>
    </div>

    <p class="text-white/30 text-xs">
      <i class="fas fa-lock mr-1"></i>
      스팸 없음. 언제든 구독 취소 가능. 개인정보는 어떤 제3자와도 공유되지 않습니다.
    </p>

    <!-- 소셜 프루프 -->
    <div class="flex items-center justify-center gap-2 mt-8">
      <div class="flex -space-x-2">
        <div class="w-8 h-8 rounded-full bg-forest-600 border-2 border-forest-900 flex items-center justify-center text-xs font-bold text-white">K</div>
        <div class="w-8 h-8 rounded-full bg-amber-600 border-2 border-forest-900 flex items-center justify-center text-xs font-bold text-white">L</div>
        <div class="w-8 h-8 rounded-full bg-blue-600 border-2 border-forest-900 flex items-center justify-center text-xs font-bold text-white">P</div>
        <div class="w-8 h-8 rounded-full bg-purple-600 border-2 border-forest-900 flex items-center justify-center text-xs font-bold text-white">J</div>
      </div>
      <p class="text-white/50 text-sm">이미 <strong class="text-white/80">18,000+</strong>명이 대기 중</p>
    </div>
  </div>
</section>

<!-- ════════════════════════════════════════
     FOOTER
════════════════════════════════════════ -->
<footer class="bg-forest-950 text-white/50">
  <!-- 메인 푸터 -->
  <div class="max-w-7xl mx-auto px-6 py-16">
    <div class="grid md:grid-cols-4 gap-10">
      <!-- 브랜드 -->
      <div class="md:col-span-1">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-9 h-9 rounded-full bg-forest-700 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 2L6 8H8L5 14H9L7 18H13L11 14H15L12 8H14L10 2Z" fill="white" opacity="0.9"/>
            </svg>
          </div>
          <span class="font-serif font-bold text-xl text-white">Project Forrest</span>
        </div>
        <p class="text-sm leading-relaxed mb-5">
          소음이 아닌 논거로 세상을 바꾸는<br />구조화된 토론 커뮤니티
        </p>
        <div class="flex gap-3">
          <a href="#" class="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors">
            <i class="fab fa-twitter text-xs"></i>
          </a>
          <a href="#" class="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors">
            <i class="fab fa-linkedin-in text-xs"></i>
          </a>
          <a href="#" class="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors">
            <i class="fab fa-discord text-xs"></i>
          </a>
        </div>
      </div>

      <!-- 서비스 소개 -->
      <div>
        <h4 class="text-white font-semibold text-sm mb-4">서비스</h4>
        <ul class="space-y-2.5 text-sm">
          <li><a href="#" class="hover:text-white transition-colors">플랫폼 소개</a></li>
          <li><a href="#preview" class="hover:text-white transition-colors">토론 미리보기</a></li>
          <li><a href="#topics" class="hover:text-white transition-colors">인기 토픽</a></li>
          <li><a href="#" class="hover:text-white transition-colors">API 문서</a></li>
          <li><a href="#" class="hover:text-white transition-colors">모바일 앱 (예정)</a></li>
        </ul>
      </div>

      <!-- 운영 원칙 -->
      <div>
        <h4 class="text-white font-semibold text-sm mb-4">운영 원칙</h4>
        <ul class="space-y-2.5 text-sm">
          <li><a href="#" class="hover:text-white transition-colors">토론 규칙</a></li>
          <li><a href="#" class="hover:text-white transition-colors">논거 품질 기준</a></li>
          <li><a href="#" class="hover:text-white transition-colors">토큰 정책</a></li>
          <li><a href="#" class="hover:text-white transition-colors">중재 프로세스</a></li>
          <li><a href="#" class="hover:text-white transition-colors">커뮤니티 가이드</a></li>
        </ul>
      </div>

      <!-- 문의 & 법적 -->
      <div>
        <h4 class="text-white font-semibold text-sm mb-4">지원 & 법적 사항</h4>
        <ul class="space-y-2.5 text-sm">
          <li><a href="mailto:hello@projectforrest.io" class="hover:text-white transition-colors">
            <i class="fas fa-envelope mr-1.5 text-xs"></i>hello@projectforrest.io
          </a></li>
          <li><a href="#" class="hover:text-white transition-colors">FAQ</a></li>
          <li><a href="#" class="hover:text-white transition-colors">서비스 이용약관</a></li>
          <li><a href="#" class="hover:text-white transition-colors">개인정보 보호정책</a></li>
          <li><a href="#" class="hover:text-white transition-colors">쿠키 정책</a></li>
        </ul>
      </div>
    </div>
  </div>

  <!-- 하단 바 -->
  <div class="border-t border-white/8">
    <div class="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
      <p>© 2026 Project Forrest. All rights reserved.</p>
      <div class="flex items-center gap-4">
        <a href="#" class="hover:text-white transition-colors">이용약관</a>
        <span>·</span>
        <a href="#" class="hover:text-white transition-colors">개인정보처리방침</a>
        <span>·</span>
        <span class="flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-forest-400 animate-pulse"></span>
          베타 서비스 운영 중
        </span>
      </div>
    </div>
  </div>
</footer>

<!-- ════════════════════════════════════════
     SCRIPTS
════════════════════════════════════════ -->
<script>
  // ── 네비게이션 스크롤 효과 ──
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('nav-scrolled');
      // 텍스트 색상 변경 (흰색 배경 위)
      navbar.querySelectorAll('a:not(.bg-amber-500)').forEach(el => {
        el.style.color = '#1a2e1a';
      });
    } else {
      navbar.classList.remove('nav-scrolled');
      navbar.querySelectorAll('a:not(.bg-amber-500)').forEach(el => {
        el.style.color = '';
      });
    }
  });

  // ── 카테고리 필터 ──
  function filterTopics(category) {
    // 칩 활성화
    document.querySelectorAll('.category-chip').forEach(chip => {
      chip.classList.remove('active');
    });
    document.querySelector('[data-category="' + category + '"]').classList.add('active');

    // 토픽 카드 필터링
    document.querySelectorAll('#topics-grid .topic-card').forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.3s ease';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // ── 스크롤 애니메이션 ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.topic-card, .glow-card, .flow-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // ── 부드러운 앵커 스크롤 ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
      // 모바일 메뉴 닫기
      document.getElementById('mobile-menu').classList.remove('open');
    });
  });

  // ── 통계 카운터 애니메이션 ──
  function animateCounter(el, end, suffix) {
    const duration = 2000;
    const start = 0;
    const range = end - start;
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = Math.floor(progress * range + start);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNums = entry.target.querySelectorAll('.stat-number');
        const data = [
          { value: 2400, suffix: '+' },
          { value: 18000, suffix: '+' },
          { value: 94, suffix: '' }
        ];
        statNums.forEach((el, i) => {
          if (data[i]) {
            // 실제 span 안의 숫자만 변경
            const span = el.querySelector('span');
            const originalSpan = span ? span.outerHTML : '';
            animateCounter({
              get textContent() { return ''; },
              set textContent(v) { el.innerHTML = v + originalSpan; }
            }, data[i].value, data[i].suffix);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroSection = document.querySelector('.hero-bg');
  if (heroSection) statsObserver.observe(heroSection);

  // ── 베타 신청 폼 ──
  const emailInput = document.querySelector('input[type="email"]');
  const submitBtn = document.querySelector('input[type="email"] + button') || document.querySelector('#join button');

  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = emailInput ? emailInput.value : '';
      if (email && email.includes('@')) {
        submitBtn.textContent = '✓ 신청 완료!';
        submitBtn.style.background = 'linear-gradient(135deg, #2d6a2d, #1e5c1e)';
        submitBtn.disabled = true;
        if (emailInput) emailInput.value = '';
        setTimeout(() => {
          submitBtn.textContent = '베타 신청하기 →';
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 3000);
      } else {
        if (emailInput) {
          emailInput.style.borderColor = '#f59e0b';
          emailInput.placeholder = '올바른 이메일을 입력해 주세요';
          setTimeout(() => {
            emailInput.style.borderColor = '';
            emailInput.placeholder = 'your@email.com';
          }, 2000);
        }
      }
    });
  }
</script>

</body>
</html>`)
})

export default app
