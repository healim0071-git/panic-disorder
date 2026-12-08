---
title: "공황장애 한방 치료 칼럼 및 임상 사례 분석 65편 | 해아림한의원"
seo:
  title: "공황장애 치료 칼럼, 임상 사례 분석, 자율신경 회복 가이드 | 해아림한의원"
description: "16여 년 임상 노하우를 바탕으로 한방신경정신과 전문 의료진이 집필한 공황장애 원인, 증상별 대처법, 호흡 및 자율신경 회복 치료사례 칼럼 65편을 제공합니다."
keywords: "공황장애칼럼, 공황장애치료사례, 공황장애한의원, 자율신경실조증, 공황발작대처, 예기불안극복, 해아림한의원칼럼"
url: "/columns"
type: landing
sections:
  - block: markdown
    content:
      title: ""
      text: |

        <div class="mb-3 md:mb-6 text-center md:text-left">
        <span class="inline-block px-3 py-1 bg-[#eaf3f4] text-[#1c6e78] font-bold text-xs rounded-full uppercase tracking-wider mb-2">Medical Columns &amp; Cases</span>
        <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0d3a42] leading-tight mb-2 md:mb-3">
        해아림 공황장애 치료 칼럼
        </h1>
        <p class="text-[#555555] text-sm md:text-lg leading-relaxed max-w-none lg:whitespace-nowrap break-keep">
        전국 16개 네트워크 해아림한의원 의료진이 전하는 16년 임상 노하우와 근거 기반의 심도 깊은 의학 칼럼 및 치료 사례를 공유합니다.
        </p>
        </div>

        
        <!-- 5-Tab Community Navigation Bar -->
        <div class="community-tabs-container">
        <ul class="community-tabs-list" id="communityTabList">
        <li>
        <a href="/faq" class="community-tab-btn " style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">
        FAQ 공황장애 치료 정보
        </a>
        </li>
        <li>
        <a href="/reviews" class="community-tab-btn " style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">
        공황장애 치료후기 <span class="lock-tag" aria-label="회원전용">🔒</span>
        </a>
        </li>
        <li>
        <a href="/youtube" class="community-tab-btn " style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">
        공황장애 유튜브
        </a>
        </li>
        <li>
        <a href="/columns" class="community-tab-btn active" style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">
        공황장애 치료 칼럼
        </a>
        </li>
        <li>
        <a href="https://www.healim.com/5-6" target="_blank" rel="noopener noreferrer" class="community-tab-btn" style="text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">
        한약과 비용고시 ↗
        </a>
        </li>
        </ul>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        치료 칼럼 전용 본문
        ══════════════════════════════════════════════════════════════ -->
        <div id="tab-pane-columns" class="tab-pane-content">
        <div id="columns-section" class="scroll-mt-28"></div>
        <div class="board-control-bar" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 0.75rem;">
        <div id="autoColumnStatusBadge" class="flex items-center gap-2 text-xs text-[#0d3a42] bg-[#f0f7f8] border border-[#badfe3] px-3.5 py-2 rounded-lg" style="display: none;">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span><strong>공황장애 치료칼럼 자동 발행</strong>: 주 2~3회 (오전 08:00~11:00 랜덤)</span>
        <span class="text-[#888888] mx-1">|</span>
        <span id="autoColumnNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>
        <button type="button" id="btnTriggerColumnPublish" onclick="triggerAutoColumnPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="스케줄 대기 없이 지금 즉시 1편 자동 발행">⚡ 즉시 1편 발행</button>
        <button type="button" id="btnOpenCustomTitleColumnModal" onclick="openCustomTitleColumnModal()" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="제목을 직접 입력하여 맞춤 임상 칼럼 생성 및 발행">✍️ 제목설정발행</button>
        </div>
        <div class="board-actions" style="margin-left: auto;">
        <button type="button" class="btn-write-post" id="btnWriteColumn" onclick="openWriteModal('columns')" style="display: none;">
        <span>✍️ 칼럼 작성</span>
        </button>
        </div>
        </div>

        <!-- Column Table List -->
        <div class="healim-table-container mb-10">
        <table class="healim-table healim-column-table">
        <thead>
        <tr>
        <th class="col-th-num" style="width: 7%; text-align: center;">번호</th>
        <th class="col-th-title">제목</th>
        <th class="col-desktop-only" style="width: 17%; text-align: center;">작성자</th>
        <th class="col-desktop-only" style="width: 13%; text-align: center;">등록일</th>
        <th class="col-desktop-only" style="width: 8%; text-align: center;">조회</th>
        <th class="col-desktop-only" style="width: 130px; text-align: center; display: none;" id="colManageTh">관리</th>
        </tr>
        </thead>
        <tbody id="columnListContainer">
        <!-- Dynamic Column items rendered by JS -->
        </tbody>
        </table>
        </div>
        <div class="healim-pagination-wrapper mb-10" id="columnsPaginationContainer"></div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        해아림 도서 및 하단 배너
        ══════════════════════════════════════════════════════════════ -->
        <div class="healim-book-section mt-12">
        <div class="max-w-xs mx-auto mb-5">
        <img src="/images/book_panic_disorder.jpg" alt="해아림한의원 네트워크 원장단 저서 - 걱정마 공황장애" class="rounded-xl shadow-lg mx-auto" style="max-height: 280px; object-fit: contain;" loading="lazy" decoding="async">
        </div>
        <p class="healim-book-label">해아림한의원 네트워크 원장단 저서</p>
        <h3 class="healim-book-title">불안장애·공황장애 극복지침서</h3>
        <p class="text-sm text-[#555555] max-w-md mx-auto mb-4 leading-relaxed">
        원인 모를 신체화 증상과 예기불안, 공황 발작을 이겨내고 온전한 일상을 되찾기 위한 실전 치유 가이드
        </p>
        <div class="text-center">
        <div class="healim-book-badge">걱정마 공황장애</div>
        </div>
        </div>

        <div class="text-center my-10">
        <a href="#branches" class="btn-healim" style="padding: 0.85rem 2.25rem; font-size: 1.05rem;">가까운 16개 지점 찾기 &gt;</a>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        UNIVERSAL WRITE MODAL (healim-tic 1:1 Spec)
        ══════════════════════════════════════════════════════════════ -->



        <div class="sr-only" aria-label="해아림한의원 공황장애 치료칼럼 65편 전체 목록" style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;">
        <h2>공황장애 치료 칼럼 및 임상 사례 분석 아카이브</h2>

        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 커피를 반 잔만 마셔도 가슴이 덜컥 내려앉고 손이 떨리는데 커피 때문인가요?</h3>
        <p itemprop="description">카페인 민감성과 아데노신 수용체 차단이 자율신경계 과흥분에 미치는 메커니즘과 관리법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.12.08</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 신경안정제를 먹은 지 반년째인데, 약을 줄이거나 끊으면 다시 심해질까 봐 두려워요.</h3>
        <p itemprop="description">항불안제 장기 복용에 따른 내성과 반동 불안을 극복하고 한방 치료를 병용해 안전하게 줄이는 법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.12.06</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 목덜미와 등이 돌처럼 굳고 숨이 깊게 안 쉬어지는데 단순 근육통일까요?</h3>
        <p itemprop="description">만성 흉곽 근막 긴장과 횡격막 경직으로 인한 호흡 제한 및 신체화 공황 증상의 감별.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.12.04</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">긴장하면 배가 살살 아프고 설사하며 공황이 오던 장-뇌 신경증 치료사례</h3>
        <p itemprop="description">과민성장증후군과 스트레스성 복통, 배변 절박감 뒤에 찾아오는 급성 공황발작의 통합 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.12.01</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">생리 전만 되면 심장이 뛰고 감정이 롤러코스터를 타던 호르몬성 불안 증상 치료</h3>
        <p itemprop="description">생리 전 호르몬 급락과 GABA 수용체 감도 저하로 인한 생리전증후군(PMS) 동반 공황 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.29</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">귀에서 삐 소리가 나고 먹먹하면서 불안이 치솟던 이명 동반 공황 치료사례</h3>
        <p itemprop="description">내이 미세혈류 순환 저하와 청신경 과민으로 인한 이명, 이충만감, 공황발작 복합 증상의 치험례.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.25</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">자다가 갑자기 심장이 쿵쾅거려 응급실로 실려 가던 야간 공황 증상 집중 치료사례</h3>
        <p itemprop="description">수면 중 갑작스러운 질식감과 심계항진으로 깨어나는 야간 공황 증상의 신경학적 원인과 회복 사례.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.23</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 찬 바람 부는 가을 환절기만 되면 가슴이 두근거리고 불안이 심해지는 이유는 무엇인가요?</h3>
        <p itemprop="description">일교차와 일조량 변화가 자율신경계 및 세로토닌 대사에 미치는 영향과 계절성 공황 극복법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.22</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">신경안정제 감약 중 반동 불안과 어지럼증을 이겨낸 자생력 회복 치료사례</h3>
        <p itemprop="description">항불안제 장기 복용 후 감량 과정에서 나타나는 금단 증상 및 반동성 불안 극복 가이드.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.17</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 지하철이나 버스를 타면 문이 닫히는 순간 도망치고 싶은 충동이 드는데 어떻게 해야 하나요?</h3>
        <p itemprop="description">대중교통 이용 시 출입문 폐쇄와 함께 덮쳐오는 광장공포증과 탈출 충동의 체계적 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.15</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 자다가 숨이 턱 막혀서 헐떡이며 깨어납니다. 밤마다 왜 이러는 걸까요?</h3>
        <p itemprop="description">수면 중 돌발적인 질식감과 심장 발작으로 깨어나는 수면 공황(Sleep Panic)의 원인과 대처법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.10</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">엘리베이터가 멈출까 봐 계단만 오르내리던 폐소 공포 극복 치료사례</h3>
        <p itemprop="description">밀폐된 공간에서 숨이 차오르고 탈출 충동을 느끼는 폐소 및 광장공포 동반 공황의 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.09</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 자리에 앉았다가 일어설 때 머리가 핑 돌고 가슴이 벌렁거리는데 왜 그런가요?</h3>
        <p itemprop="description">기립성 빈맥 증후군(POTS)과 어지럼증, 심계항진이 동반되는 자율신경 부조화의 원인과 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.06</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 치과 의자에 눕거나 미용실 천을 덮으면 가슴이 답답하고 숨이 안 쉬어지는데 왜 이러죠?</h3>
        <p itemprop="description">신체 움직임이 제한되는 상황에서 발생하는 상황성 폐소 공포와 감각 차단 공황 대처법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.11.01</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">밥만 먹으면 체하고 가슴이 답답해 심장내과를 전전하던 신경성 위장 증상 사례</h3>
        <p itemprop="description">식사 후 급격한 흉부 압박감과 호흡곤란을 유발하는 장-뇌 축(Gut-Brain Axis) 불균형의 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.29</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 긴장하면 혈압이 160~180까지 치솟는데, 혈압약 대신 신경 치료를 받아야 하나요?</h3>
        <p itemprop="description">급성 불안 시 혈압이 급상승하는 신경성 가성 고혈압과 공황 증상의 감별 및 안전한 치료법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.27</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 일이나 공부에 몰두하다 번아웃이 왔는데, 갑자기 숨이 턱 막히는 건 왜 그럴까요?</h3>
        <p itemprop="description">만성 피로와 번아웃 증후군 뒤에 찾아오는 자율신경 탈진성 공황 증상의 분석.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.24</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">목 어깨 뭉침과 함께 머리가 붕 뜨고 어지럽던 경추 긴장성 공황 치료사례</h3>
        <p itemprop="description">거북목과 경추부 근막 긴장으로 인한 뇌혈류 저하와 비현실감, 어지럼증 동반 공황의 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.19</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">Q. 가슴이 쿵쾅거리고 숨이 가쁜데, 응급실 심장 검사는 왜 항상 정상으로 나올까요?</h3>
        <p itemprop="description">심장내과 검사상 이상이 없으나 참을 수 없는 심계항진과 질식감을 느끼는 자율신경 오작동의 해답.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.16</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">과호흡으로 손발이 저리고 마비감이 전신으로 퍼지던 40대 자영업자 약물 테이퍼링 반동불안 치료사례</h3>
        <p itemprop="description">신경안정제 복용량을 줄이는 과정에서 찾아온 급성 과호흡과 전신 마비감, 호흡중추 과민도와 자율신경 균형을 바로잡는 한방 치료법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.14</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">극심한 가슴 두근거림과 심장마비 공포로 응급실을 찾던 20대 대학생 급성 과호흡증후군 치료사례</h3>
        <p itemprop="description">심장내과 검사상 이상 없는 신경성 심계항진과 질식감, 편도체 공포회로를 안정시키고 심폐 기능을 다스리는 통합 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.13</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">신경안정제 복용량을 줄이자마자 극심한 반동 공황과 무기력에 빠지던 30대 IT개발자 신경성 위장병 동반 공황 치료사례</h3>
        <p itemprop="description">장뇌축(Gut-Brain Axis) 불균형과 소화기 긴장이 맞물린 반동 공황, 위장관 미주신경 기능 회복과 뇌 자율신경 조절 치법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.13</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">일어설 때 핑 돌고 가슴이 벌렁거리던 20대 기립성 빈맥 및 공황장애 치료사례</h3>
        <p itemprop="description">자세 변화 시 혈류 보상 실패로 일어나는 기립성 어지럼증과 심계항진, 자율신경 혈관 긴장도 회복을 위한 1:1 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.09</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">터널 진입 시 핸들을 꽉 쥐고 온몸이 굳어 운전을 포기했던 40대 주부 광장공포증 극복 치료사례</h3>
        <p itemprop="description">밀폐된 공간과 탈출 불가 상황에서 치솟는 광장공포증과 시각적 터널 시야, 뇌 편도체 탈감작 훈련과 신경계 안정 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.05</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">공황장애 치료 후 완전히 회복할 수 있나요? - 재발 방지를 돕는 자율신경 안정 요법</h3>
        <p itemprop="description">급성기 증상이 가라앉은 후 자율신경계 본래의 조절력과 스트레스 회복탄력성을 공고히 하는 장기 관리 치법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.05</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">숨이 가빠지면서 손발이 마비되고 뒤틀릴 때: 급성 과호흡을 바로잡는 4-6 호흡법</h3>
        <p itemprop="description">혈중 이산화탄소 농도 급락으로 뇌혈관이 수축하여 나타나는 감각 이상과 구순 복식호흡의 신경생리학적 효과.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.03</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">가슴 두근거림과 함께 목덜미가 뻣뻣하고 두통이 와요: 뇌척수 순환을 돕는 두개천골요법</h3>
        <p itemprop="description">후두하근 긴장을 이완시켜 뇌척수액 순환을 정상화하고 미주신경 억제력을 북돋우는 수기 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.10.01</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">혼자 마트나 백화점 가기가 무섭고 피하게 돼요: 일상 반경을 넓히는 행동 훈련 가이드</h3>
        <p itemprop="description">회피 행동을 줄이고 뇌신경 가소성을 활용해 일상 활동 반경을 넓혀가는 체계적 탈감작 훈련 원칙.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.29</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">날씨가 갑자기 추워지면 가슴이 조이고 두근거려요: 환절기 자율신경 불균형 예방 관리</h3>
        <p itemprop="description">기온 급락에 따른 혈관 수축과 체온 조절 중추의 과부하가 자율신경계 균형을 흔드는 계절성 악화 예방법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.27</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">미용실 샴푸대나 치과에서 목을 뒤로 젖히면 어지럽고 불안해요: 경추 혈류 장애와 대처법</h3>
        <p itemprop="description">목을 뒤로 젖힐 때 추골동맥 압박과 경추 신경 자극이 빚어내는 공간 감각 이상과 급성 공포 반응.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.25</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">새벽에 숨이 턱 막히고 죽을 것 같아 벌떡 일어났어요: 야간 공황발작의 원인과 수면 관리</h3>
        <p itemprop="description">깊은 수면 단계에서 무의식적으로 찾아오는 야간 공황발작의 뇌간 메커니즘과 숙면 환경 조성법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.23</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">중요한 시험이나 면접 때 손이 떨리고 머리가 하얘져요: 긴장성 공황과 심신 안정법</h3>
        <p itemprop="description">시험, 면접, 프레젠테이션 직전 전두엽 인지 기능이 마비되는 수행 불안의 원인과 교감신경 이완법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.21</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">비행기 문이 닫히면 숨이 막히고 뛰어내리고 싶어요: 기내 공황발작 안전 탑승 가이드</h3>
        <p itemprop="description">비행기 문이 닫히고 이륙하는 순간 3만 피트 상공에서 탈출할 수 없다는 공포, 기내 복도 걷기와 지압점을 활용한 안전 탑승 가이드.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.18</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">밥 먹고 나면 가슴이 답답하고 심장이 쿵쾅거려요: 식후 급성 공황과 위장-신경 반사</h3>
        <p itemprop="description">식사 후 명치 체기와 위장 팽만감이 횡격막을 압박하여 유발되는 식후 급성 공황과 자율신경 조절법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.16</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">자다가 갑자기 심장이 쿵쾅거리고 숨이 막히는 이유: 밤에 찾아오는 야간 공황발작 대처법</h3>
        <p itemprop="description">취침 중 갑작스러운 심계항진과 질식감으로 깨어나는 야간 공황발작의 신경생리학적 원인과 예방 가이드.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.15</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">목과 어깨가 굳고 어지러우며 숨쉬기 힘들 때: 거북목과 자율신경계 뇌혈류 장애 극복법</h3>
        <p itemprop="description">목·어깨 굳음과 거북목이 뇌혈류와 자율신경에 미치는 영향 분석 및 척추 경추 신경 이완 치법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.09.10</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">밥만 먹으면 체하고 가슴이 답답하며 심장이 뛰어요: 신경성 위장장애와 위장형 공황 치료</h3>
        <p itemprop="description">식사 후 명치 체기와 복부 팽만감이 횡격막을 압박해 유발하는 위장형 공황장애의 한방 치료 원리.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.08.21</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">엘리베이터나 좁은 공간에서 숨이 턱 막힐 때: 폐소공포와 급성 공황을 가라앉히는 3분 호흡법</h3>
        <p itemprop="description">엘리베이터나 환기 부족 밀폐 공간에서 급증하는 폐소공포와 3분 구순 복식호흡 실전 대처법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.06.14</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">공황장애 약을 먹고 오히려 더 불안해졌어요: 초기 불안 반동 현상과 한방 병용 관리법</h3>
        <p itemprop="description">항우울제(SSRI) 초기 복용 시 나타나는 일시적 불안 반동 현상과 한방 안신약 병용 관리 전략.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.04.08</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">귀에서 삐 소리가 나고 먹먹하면서 불안해져요: 이명과 공황장애의 신경학적 원인과 치료</h3>
        <p itemprop="description">귀울림(이명)과 귀 먹먹함, 불안 발작의 미주신경 및 뇌신경 불균형 연결고리와 한방 복합 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.02.17</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">운전 중 터널이나 다리를 건널 때 숨이 막히고 식은땀이 나요: 터널 공황 극복 훈련법</h3>
        <p itemprop="description">고속도로, 터널, 긴 다리 통과 시 시각 인지 착시와 공간 공포가 촉발하는 터널 공황 극복 훈련.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2026.01.07</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">생리 전만 되면 이유 없이 심장이 뛰고 불안감이 심해져요: 여성 호르몬성 공황 치료</h3>
        <p itemprop="description">가임기 여성의 생리 전 호르몬 급락이 뇌 편도체에 미치는 영향과 여성 호르몬성 공황 치법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2025.11.28</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">긴장하면 배가 아프고 설사하며 공황 증상이 와요: 과민성대장증후군과 장-뇌 신경 치료</h3>
        <p itemprop="description">과민성대장증후군(IBS)과 장-뇌 축(Gut-Brain Axis) 염증이 편도체 공포 회로를 자극하는 기전과 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2025.09.15</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">갑자기 손발이 저리고 마비가 오며 쓰러질 것 같아요: 과호흡으로 인한 저림 증상 대처법</h3>
        <p itemprop="description">급성 공황발작 시 과호흡으로 인한 혈액 알칼리증과 사지 저림, 안면 마비감의 안전한 호흡 대처법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2025.06.03</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">만성 피로와 스트레스 후 갑자기 찾아온 공황장애: 번아웃과 자율신경 회복법</h3>
        <p itemprop="description">번아웃 증후군과 만성 부신 피로가 자율신경계 저항력을 무너뜨려 공황을 부르는 3단계 회복법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2025.05.06</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">갑자기 혈압이 180까지 치솟고 뇌졸중 올까 봐 무서워요: 신경성 가성 고혈압과 공황 대처법</h3>
        <p itemprop="description">공황발작 시 혈압이 170~190까지 치솟는 가성 고혈압과 뇌혈관 안전 팩트체크 및 교감신경 이완법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2025.02.19</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">치과나 미용실에서 뒤로 누울 때 어지럽고 숨이 막히는 이유: 경추 혈류 장애와 공황 감별</h3>
        <p itemprop="description">미용실 샴푸대나 치과 의자에서 목을 뒤로 젖힐 때 추골동맥 압박으로 오는 어지럼과 공황 감별.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2024.11.07</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">일어설 때 핑 돌고 심장이 벌렁거리는데 공황장애일까요? - 기립성 어지럼증과 자율신경 치료</h3>
        <p itemprop="description">일어설 때 핑 돌고 심장이 120회 이상 뛰는 기립성 빈맥(POTS)과 공황발작의 감별 및 자율신경 한약.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2024.09.02</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">자다가 숨이 막혀 헐떡이며 깨어나는 이유: 수면 중 산소 부족과 야간 공황 교정법</h3>
        <p itemprop="description">수면무호흡증과 구강 호흡이 야간 뇌 산소포화도를 떨어뜨려 질식 공황으로 깨어나는 원인과 교정법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2024.08.14</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">혼자 외출하기 두렵고 사람 많은 곳을 피하게 돼요: 광장공포증을 극복하는 단계별 훈련</h3>
        <p itemprop="description">불안하다고 피하면 안전지대가 줄어듭니다. 공포 상황을 10단계로 나누어 극복하는 단계적 노출 훈련.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2024.05.22</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">가을·겨울 환절기만 되면 가슴이 답답하고 불안이 심해져요: 계절성 공황장애 예방법</h3>
        <p itemprop="description">가을·겨울철 일조량 감소와 세로토닌 합성 저하가 부르는 계절성 공황 악화 예방과 광치료 요법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2024.02.05</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">어깨와 등이 뻐근하고 숨이 깊게 안 쉬어져요: 흉곽 긴장으로 인한 숨막힘 교정법</h3>
        <p itemprop="description">목과 어깨 근육의 만성 단축이 흉곽 호흡을 제한하여 산소 부족 착각을 일으키는 메커니즘과 교정.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2023.12.31</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">공황장애 약을 줄이고 싶은데 끊으면 재발할까 봐 두려워요: 안전한 약물 감량과 한방 치료</h3>
        <p itemprop="description">신경안정제 감약 시 나타나는 일시적 반동 불안과 질환의 재발을 정확히 감별하여 안전하게 줄이는 법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2023.10.19</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">디카페인 커피나 초콜릿만 먹어도 심장이 뛰어요: 카페인 민감성과 자율신경 안정법</h3>
        <p itemprop="description">디카페인 커피의 미량 카페인과 초콜릿의 테오브로민이 심장 민감 환자에게 미치는 영향과 식이 수칙.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2023.06.28</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">공황장애 검사는 어디서 받나요? - 뇌파와 자율신경 검사로 알아보는 객관적 상태</h3>
        <p itemprop="description">정량화 뇌파(QEEG)와 심박변이도(HRV) 검사를 통해 뇌파 안정도와 자율신경 균형도를 측정하는 원리.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2023.04.29</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">발표나 면접 직전 머리가 하얘지고 심장이 터질 것 같아요: 무대 공포와 수행 불안 극복법</h3>
        <p itemprop="description">중요한 시험이나 발표 직전 머리가 하얘지는 급성 수행 불안(블랙아웃)의 전두엽 기능 저하와 차단법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2023.02.09</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">머리가 무겁고 조여드는 두통과 함께 오는 불안감: 두개천골요법과 미주신경 이완 치료</h3>
        <p itemprop="description">후두하근 긴장을 섬세하게 풀어 뇌척수액 순환을 정상화하고 미주신경 브레이크를 켜는 두개천골요법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2022.08.26</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">목에 가래가 걸린 듯 답답하고 침 삼키기 힘들어요: 목 이물감(매핵기)과 신경성 조임 치료</h3>
        <p itemprop="description">목에 가래나 솜뭉치가 걸린 듯 삼켜지지 않는 매핵기(梅核氣)의 신경성 인후 기전과 반하후박탕 처방.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2021.12.23</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">작은 몸의 변화에도 또 큰 병일까 봐 무서워요: 건강염려증과 신체화 불안 다스리는 법</h3>
        <p itemprop="description">발작이 사라진 후에도 사소한 신체 반응에 불안해하는 질병불안장애(건강염려증)의 인지 교정 훈련.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2021.04.21</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">술 마신 다음 날 아침 심장이 뛰고 식은땀이 나며 불안해요: 숙취성 공황과 자율신경 회복</h3>
        <p itemprop="description">술 마신 다음 날 알코올 대사산물 아세트알데하이드가 유발하는 숙취성 공황의 원인과 간 해독 치법.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2020.08.18</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">코감기약을 먹고 갑자기 심장이 벌렁거리고 잠이 안 와요: 약물 유발성 불안과 주의사항</h3>
        <p itemprop="description">코감기약이나 다이어트약에 들어있는 교감신경 흥분 성분이 공황 환자의 심장을 뛰게 만드는 위험 경고.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2019.12.16</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">입이 바짝 마르고 혀가 화끈거리며 불안해요: 구강건조증과 자율신경실조증의 신체 증상</h3>
        <p itemprop="description">입이 바짝 마르고 혀가 화끈거리는 구강건조증과 자율신경계 부조화가 공황과 만나는 지점과 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2019.04.13</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">운동할 때 심장이 빨리 뛰면 공황발작 올까 봐 겁나요: 안전한 운동 가이드와 인지 교정</h3>
        <p itemprop="description">운동할 때 숨이 차고 땀이 나는 정상 반응을 공황발작으로 오인하는 뇌의 인지 착각 교정 훈련.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2018.08.10</time>
        </article>


        <article itemscope itemtype="https://schema.org/BlogPosting">
        <h3 itemprop="headline">공황장애 치료 한의원 추천과 치료 잘하는 곳 선택법: 대구·서울·부산 등 맞춤 한방 치료</h3>
        <p itemprop="description">공황장애 치료 한의원 선택 기준과 대구, 서울, 부산 등 전국 16개 지점 해아림한의원의 맞춤 한방 치료.</p>
        <span itemprop="author">해아림한의원</span>
        <time itemprop="datePublished">2017.12.07</time>
        </article>

        </div>

        <div class="healim-modal-backdrop" id="writeModalBackdrop">
        <div class="healim-modal-dialog healim-write-dialog">
        <!-- Top Bar: Left < (Back), Center Dynamic Title, Right 작성 Submit Button -->
        <div class="healim-write-header">
        <button type="button" class="healim-write-back-btn" onclick="closeWriteModal()" title="뒤로가기">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        </button>
        <h3 class="healim-write-title" id="writeModalTitle">FAQ</h3>
        <button type="submit" form="writePostForm" class="healim-write-submit-btn">작성</button>
        </div>

        <form id="writePostForm" onsubmit="handlePostSubmit(event)" class="healim-write-form">
        <input type="hidden" id="postBoardType" value="faq" />
        <input type="hidden" id="postEditId" value="" />

        <!-- Category Pills Row (Hidden for all boards) -->
        <div id="categoryFormGroup" class="healim-write-cat-row" style="display: none;">
        <span class="cat-label">분류:</span>
        <div id="categoryPillsWrapper" class="cat-pills-wrapper">
        <!-- Dynamically populated pills -->
        </div>
        <input type="hidden" id="postCategory" value="" />
        </div>

        <!-- Row 1: Split 2 columns: 작성자 이름 | 비밀번호 -->
        <div class="healim-write-row-split">
        <div class="healim-write-col">
        <input type="text" id="postAuthor" value="해아림한의원" placeholder="해아림한의원" required />
        </div>
        <div class="healim-write-col">
        <input type="password" id="postPassword" placeholder="비밀번호" oninput="checkAdminPassword(this.value)" />
        </div>
        </div>

        <!-- Row 2: Full-width 제목 -->
        <div class="healim-write-row-title">
        <input type="text" id="postTitle" placeholder="제목" required />
        </div>

        <!-- Youtube Video URL (Only for Youtube board) -->
        <div id="youtubeUrlGroup" class="healim-write-youtube-group" style="display: none;">
        <label for="postYoutubeUrl">유튜브 영상 URL 또는 영상 ID</label>
        <input type="text" id="postYoutubeUrl" class="modal-input" placeholder="예: https://www.youtube.com/watch?v=51rIQ1T5dIU" />
        </div>

        <!-- Row 3: Left [대표 이미지 설정] & Chip | Right [🔒] Secret Post Toggle -->
        <div id="imageUploadGroup" class="healim-write-row-meta">
        <div class="healim-write-meta-left">
        <input type="file" id="postImageInput" accept="image/*" style="display: none;" onchange="handleImageSelect(event)" />
        <input type="file" id="postInlineImageInput" accept="image/*" multiple style="display: none;" onchange="handleInlineImageSelect(event)" />
        <button type="button" class="btn-set-featured-img" onclick="document.getElementById('postImageInput').click()" title="대표 이미지 파일 첨부">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <span>대표 이미지 설정</span>
        </button>
        <div id="selectedImageChip" class="selected-img-chip" style="display: none;">
        <span id="selectedImageName">선택된 사진 없음</span>
        <button type="button" id="btnRemoveImage" onclick="removeSelectedImage()" title="삭제">&times;</button>
        </div>
        </div>
        <div id="secretFormGroup" class="healim-write-meta-right">
        <input type="checkbox" id="postIsSecret" style="display: none;" onchange="updateSecretLockState()" />
        <button type="button" id="btnToggleSecret" onclick="toggleSecretPost()" title="비밀글 설정 (클릭하여 켜기/끄기)">
        <svg id="secretLockIcon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        </button>
        </div>
        </div>

        <!-- Attached Representative Image Preview Container -->
        <div id="imagePreviewContainer" style="display: none; padding: 10px 20px; background: #f8fafb; border-bottom: 1px solid #edf2f4;">
        <div class="healim-preview-card">
        <img id="imagePreview" src="" alt="대표 이미지 미리보기" />
        <button type="button" class="btn-remove-preview" onclick="removeSelectedImage()" title="사진 제거">&times;</button>
        <span class="preview-badge">대표 이미지</span>
        </div>
        </div>

        <!-- Row 4: healim-tic Rich Text Editor Icon Toolbar -->
        <div class="healim-toolbar-row">
        <button type="button" class="healim-tool-btn" title="본문 사진 첨부 (커서 위치에 삽입)" onmousedown="event.preventDefault()" onclick="triggerInlineImageUpload()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="영상 링크" onmousedown="event.preventDefault()" onclick="insertEditorFormat('video')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="링크 삽입" onmousedown="event.preventDefault()" onclick="insertEditorFormat('link')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="자료/문서 서식" onmousedown="event.preventDefault()" onclick="insertEditorFormat('doc')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        </button>
        <span class="healim-tool-sep">|</span>
        <button type="button" class="healim-tool-btn" title="글자 크기 / 제목" onmousedown="event.preventDefault()" onclick="insertEditorFormat('heading')">
        <span style="display:inline-flex;align-items:center;gap:1px;font-size:13px;font-weight:700;font-family:sans-serif;">T<span style="font-size:10px;">T</span><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        <button type="button" class="healim-tool-btn" title="굵게 (Bold)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('bold')">
        <strong style="font-size: 13.5px; font-weight: 800;">B</strong>
        </button>
        <button type="button" class="healim-tool-btn" title="기울임 (Italic)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('italic')">
        <em style="font-size: 13.5px; font-family: serif; font-weight: bold;">I</em>
        </button>
        <button type="button" class="healim-tool-btn" title="밑줄 (Underline)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('underline')">
        <u style="font-size: 13.5px; font-weight: 600;">U</u>
        </button>
        <button type="button" class="healim-tool-btn" title="취소선 (Strike)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('strike')">
        <s style="font-size: 13.5px; font-weight: 600;">S</s>
        </button>
        <button type="button" class="healim-tool-btn" title="가운데 정렬" onmousedown="event.preventDefault()" onclick="insertEditorFormat('align')">
        <span style="display:inline-flex;align-items:center;gap:1px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="19" y1="18" x2="5" y2="18"/></svg><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        <button type="button" class="healim-tool-btn" title="글자색" onmousedown="event.preventDefault()" onclick="insertEditorFormat('color')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="서식 지우기" onmousedown="event.preventDefault()" onclick="insertEditorFormat('clear')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2l4 4"/><path d="M14.5 5.5l4 4"/><path d="M2.5 17.5l9.5-9.5 4 4-9.5 9.5H2.5v-4z"/></svg>
        </button>
        <span class="healim-tool-sep">|</span>
        <button type="button" class="healim-tool-btn" title="인용구" onmousedown="event.preventDefault()" onclick="insertEditorFormat('quote')">
        <span style="font-size: 15px; font-weight: bold; line-height: 1;">❝</span>
        </button>
        <button type="button" class="healim-tool-btn" title="구분선" onmousedown="event.preventDefault()" onclick="insertEditorFormat('hr')">
        <span style="font-size: 14px; font-weight: bold; line-height: 1;">―</span>
        </button>
        <button type="button" class="healim-tool-btn" title="글머리 기호 목록" onmousedown="event.preventDefault()" onclick="insertEditorFormat('ul')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="2" fill="currentColor"/><circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="4" cy="18" r="2" fill="currentColor"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="번호 목록" onmousedown="event.preventDefault()" onclick="insertEditorFormat('ol')">
        <span style="display:inline-flex;align-items:center;gap:1px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        </div>

        <!-- Row 5: Content Area with Rich Visual WYSIWYG Editor -->
        <div class="healim-write-row-content">
        <div id="postContentEditor" class="healim-content-editor" contenteditable="true" data-placeholder="내용을 입력해주세요. (사진 아이콘 클릭 또는 사진 복사 붙여넣기(Ctrl+V)로 본문에 사진을 넣을 수 있습니다)"></div>
        <textarea id="postContent" style="display: none !important;" tabindex="-1" aria-hidden="true" disabled></textarea>
        </div>

        <!-- Admin-only Custom Date & Views Override (healim0071 / Super Admin) -->
        <div id="adminCustomOptionsGroup" class="healim-admin-override-box" style="display: none;">
        <div class="override-title">
        <span>👑 최고관리자 권한: 작성일자 및 조회수 임의 지정</span>
        </div>
        <div class="override-inputs">
        <div>
        <label for="postCustomDate">작성일자 지정 (선택)</label>
        <input type="text" id="postCustomDate" class="modal-input" placeholder="예: 2026.08.15 (미입력시 오늘)" />
        </div>
        <div>
        <label for="postCustomViews">초기 조회수 설정 (선택)</label>
        <input type="number" id="postCustomViews" class="modal-input" placeholder="예: 1250 (미입력시 1)" />
        </div>
        </div>
        </div>
        </form>
        </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        UNIVERSAL DETAIL VIEW MODAL
        ══════════════════════════════════════════════════════════════ -->
        <!-- CUSTOM TITLE COLUMN MODAL (제목설정 맞춤 치료칼럼 즉시발행 모달) -->
        <div class="healim-modal-backdrop" id="customColumnModalBackdrop" style="z-index: 100050;">
        <div class="healim-modal-dialog" style="max-width: 740px; width: 95%; max-height: 92vh; display: flex; flex-direction: column;">
        <!-- Header -->
        <div class="healim-modal-header" style="padding-bottom: 0.85rem; border-bottom: 1px solid #e2e8ea; display: flex; align-items: center; justify-content: space-between;">
        <div class="flex items-center gap-2">
        <span class="px-2 py-0.5 text-xs font-bold bg-[#1c6e78] text-white rounded">치료칼럼</span>
        <h3 class="text-base font-bold text-[#0d3a42] m-0">✍️ 제목설정 맞춤 치료칼럼 즉시발행</h3>
        </div>
        <button type="button" class="btn-modal-close text-xl text-gray-500 hover:text-gray-800 cursor-pointer p-1" onclick="closeCustomTitleColumnModal()">&times;</button>
        </div>

        <!-- Body (Scrollable) -->
        <div style="overflow-y: auto; padding: 1rem 0; flex: 1;">
        <div class="p-3 bg-[#f0f7f8] border border-[#badfe3] rounded-lg text-xs text-[#0d3a42] leading-relaxed mb-4">
        💡 <strong>발행 안내</strong>: 발행하고자 하는 칼럼의 제목(환자 호소 증상, 연령, 질환 등)을 입력하고 바로 아래의 <strong>[제목작성 즉시발행]</strong> 버튼을 누르면, 세팅된 임상 기준(정부 통계치, 1:1 환자 맞춤 탕약 처방, 자율신경 기전, 필수 3대 링크 등)에 맞춘 고품질 본문이 자동 생성됩니다. 생성된 본문은 직접 수정이 가능하며, 하단의 <strong>[확인 (포스팅)]</strong>을 누르면 치료칼럼에 즉시 발행됩니다.
        </div>

        <!-- 1. 제목 입력란 -->
        <div class="mb-3">
        <label for="customColTitleInput" class="block text-xs font-bold text-[#0d3a42] mb-1.5 flex items-center justify-between">
        <span>칼럼 제목 <span class="text-rose-500">*</span></span>
        <span class="text-[11px] text-gray-500 font-normal">예: 운전 중 터널 진입 공포와 식은땀으로 갓길에 차를 세우던 터널 공황 치료사례</span>
        </label>
        <input type="text" id="customColTitleInput" class="w-full px-3.5 py-2.5 text-sm border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] focus:ring-1 focus:ring-[#1c6e78] bg-white font-semibold text-[#222222]" placeholder="발행할 칼럼의 제목을 구체적으로 입력하세요.." />
        </div>

        <!-- 2. 바로 아래 붙어있는 제목작성 즉시발행 버튼 -->
        <div class="mb-4">
        <button type="button" id="btnGenerateCustomColContent" onclick="generateCustomColumnContentByTitle()" class="w-full py-2.5 px-4 bg-gradient-to-r from-[#1c6e78] to-[#0d3a42] hover:from-[#0d3a42] hover:to-[#1c6e78] text-white text-sm font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer">
        <span>⚡ 제목작성 즉시발행 (제목 맞춤형 본문 자동 생성)</span>
        </button>
        </div>

        <!-- 3. 핵심 요약 (선택) -->
        <div class="mb-3">
        <label for="customColSummaryInput" class="block text-xs font-bold text-[#0d3a42] mb-1">핵심 요약 (목록 노출용)</label>
        <input type="text" id="customColSummaryInput" class="w-full px-3 py-2 text-xs border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] bg-white text-[#444444]" placeholder="본문 생성 시 자동 추출되며 필요시 직접 수정할 수 있습니다." />
        </div>

        <!-- 4. 본문 내용 에디터 (수정 가능한 상태) -->
        <div class="mb-3">
        <label for="customColContentInput" class="block text-xs font-bold text-[#0d3a42] mb-1 flex items-center justify-between">
        <span>칼럼 본문 내용 (자유롭게 검토 및 수정 가능) <span class="text-rose-500">*</span></span>
        <span id="customColCharCount" class="text-[11px] text-gray-500 font-normal">0자</span>
        </label>
        <textarea id="customColContentInput" rows="13" class="w-full px-3.5 py-2.5 text-xs border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] bg-[#fbfdfd] leading-relaxed text-[#333333] font-sans" oninput="var cc = document.getElementById('customColCharCount'); if (cc) cc.textContent = this.value.length + '자';" placeholder="상단에 제목을 입력한 후 [제목작성 즉시발행] 버튼을 누르면 이곳에 맞춤 칼럼 본문이 자동 생성되어 수정 가능한 상태로 표시됩니다.."></textarea>
        </div>

        <input type="hidden" id="customColImageInput" value="" />
        </div>

        <!-- Footer: 아래에 있는 확인 버튼 -->
        <div class="modal-footer pt-3 border-t border-[#edf2f4] flex items-center justify-between">
        <span class="text-xs text-gray-500">작성자: <strong>해아림한의원</strong> | 카테고리: <strong>칼럼</strong></span>
        <div class="flex items-center gap-2">
        <button type="button" onclick="closeCustomTitleColumnModal()" class="px-4 py-2 text-xs font-medium text-[#666666] bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer">취소</button>
        <button type="button" id="btnConfirmPublishCustomColumn" onclick="publishCustomColumnPost()" class="px-5 py-2 text-xs font-bold text-white bg-[#0d3a42] hover:bg-[#1c6e78] rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer">
        <span>✅ 확인 (치료칼럼에 즉시 포스팅)</span>
        </button>
        </div>
        </div>
        </div>
        </div>

        <div class="healim-modal-backdrop" id="detailModalBackdrop">
        <div class="healim-modal-dialog">
        <div class="healim-modal-header">
        <div class="flex items-center gap-2">
        <span class="post-badge" id="detailModalCategory">분류</span>
        <h3 class="healim-modal-title" id="detailModalTitle" style="margin: 0; font-size: 1.15rem;">제목</h3>
        </div>
        <button type="button" class="btn-modal-close" onclick="closeDetailModal()">&times;</button>
        </div>
        <div class="flex items-center justify-between text-xs text-[#888888] pb-3 border-b border-[#edf2f4] mb-4">
        <div>
        작성자: <strong class="text-[#0d3a42]" id="detailModalAuthor">원장단</strong>
        <span class="mx-2">|</span>
        등록일: <span id="detailModalDate">2026.09.06</span>
        </div>
        <div>
        조회수: <span id="detailModalViews">1</span>
        </div>
        </div>
        <div id="detailModalYoutubeArea" class="mb-4" style="display: none;"></div>
        <div id="detailModalImageArea" class="mb-4" style="display: none;">
        <img id="detailModalImage" src="" alt="첨부 사진" class="w-full max-h-[380px] object-contain rounded-xl border border-[#badfe3] bg-[#f8fafb]" onerror="this.parentElement.style.display='none';" />
        </div>
        <div id="detailModalContent" class="text-sm text-[#333333] leading-relaxed py-2 min-h-[120px]">
        내용이 여기에 표시됩니다.
        </div>
        <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center;">
        <div class="flex items-center gap-2">
        <button type="button" id="btnDetailModalEdit" style="display:none; background:#1c6e78; color:white; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:600; border:none; cursor:pointer;" onclick="handleEditCurrentPost()">✏️ 수정</button>
        <button type="button" id="btnDetailModalDelete" style="display:none; background:#dc2626; color:white; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:600; border:none; cursor:pointer;" onclick="handleDeleteCurrentPost()">🗑️ 최고관리자 권한 삭제</button>
        </div>
        <div>
        <button type="button" class="btn-modal-cancel" onclick="closeDetailModal()">닫기</button>
        </div>
        </div>
        </div>
        </div>



        <!-- ══════════════════════════════════════════════════════════════
        COMMUNITY JAVASCRIPT LOGIC
        ══════════════════════════════════════════════════════════════ -->
        <script defer src="/js/auto_faq_engine.js?v=20261206_noimg"></script>
        <script defer src="/js/auto_column_engine.js?v=20261206_noimg"></script>
        <script defer src="/js/auto_review_engine.js?v=20261206_noimg"></script>
        <script defer src="/js/healim_cloud_db.js?v=20261206_noimg"></script>
        <script>window.DEFAULT_COMMUNITY_TAB = 'columns';</script>
        
        <script>
        // Instant Zero-Delay URL Sanitizer (Ensures NEVER has #hash)
        (function() {
          if (window.location.hash) {
            try {
              history.replaceState(null, null, window.location.pathname.replace(/\/+$/, '') + window.location.search);
            } catch(e) {}
          }
        })();
        </script>
        <script defer src="/js/healim_community_engine_v4.js?v=20261206_noimg"></script>
---
