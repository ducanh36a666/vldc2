/* =========================================================
   VLDC2 · 8 sơ đồ SVG tĩnh đơn giản (không phụ thuộc ảnh ngoài)
   ========================================================= */
(function () {
  'use strict';
  window.VLDC2_DIAGRAMS = {
    dipole: `
      <svg viewBox="0 0 640 300" role="img" aria-label="Sơ đồ lưỡng cực điện: điện tích âm và dương, vectơ mô-men lưỡng cực hướng từ âm sang dương">
        <defs>
          <marker id="arr-dipole" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-amber"/></marker>
        </defs>
        <rect x="195" y="118" width="250" height="64" rx="32" fill="none" class="s-dash s-muted"/>
        <circle cx="230" cy="150" r="25" class="f-soft s-primary"/>
        <text x="230" y="157" text-anchor="middle" font-weight="700" font-size="20">−q</text>
        <circle cx="410" cy="150" r="25" class="f-amber"/>
        <text x="410" y="157" text-anchor="middle" font-weight="700" font-size="20">+q</text>
        <line x1="255" y1="150" x2="375" y2="150" class="s-amber" marker-end="url(#arr-dipole)"/>
        <text x="315" y="137" text-anchor="middle" font-weight="700">p = q·d</text>
        <text x="230" y="203" text-anchor="middle" class="small">điện tích −q</text>
        <text x="410" y="203" text-anchor="middle" class="small">điện tích +q</text>
        <line x1="315" y1="75" x2="520" y2="75" class="s-primary" marker-end="url(#arr-dipole)"/>
        <text x="415" y="62" text-anchor="middle" font-weight="700">E (điện trường đều)</text>
        <path d="M315 108 A 46 46 0 0 1 352 94" fill="none" class="s-primary" marker-end="url(#arr-dipole)"/>
        <text x="318" y="88" class="small">φ</text>
        <text x="320" y="252" text-anchor="middle" class="small">τ = p × E (mô-men xoắn); U = −p·E (thế năng); p hướng từ −q sang +q</text>
      </svg>`,

    equipotential: `
      <svg viewBox="0 0 640 300" role="img" aria-label="Sơ đồ các đường sức điện hướng tâm và các mặt đẳng thế đồng tâm vuông góc với đường sức">
        <defs>
          <marker id="arr-equi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-primary"/></marker>
        </defs>
        <circle cx="300" cy="150" r="26" class="f-amber"/>
        <text x="300" y="157" text-anchor="middle" font-weight="700" font-size="19">+Q</text>
        <g fill="none" class="s-primary">
          <line x1="327" y1="150" x2="505" y2="150" marker-end="url(#arr-equi)"/>
          <line x1="319" y1="131" x2="450" y2="62" marker-end="url(#arr-equi)"/>
          <line x1="281" y1="131" x2="150" y2="62" marker-end="url(#arr-equi)"/>
          <line x1="274" y1="150" x2="95" y2="150" marker-end="url(#arr-equi)"/>
          <line x1="281" y1="169" x2="150" y2="238" marker-end="url(#arr-equi)"/>
          <line x1="319" y1="169" x2="450" y2="238" marker-end="url(#arr-equi)"/>
          <line x1="300" y1="177" x2="300" y2="270" marker-end="url(#arr-equi)"/>
        </g>
        <g fill="none" class="s-accent s-dash">
          <circle cx="300" cy="150" r="65"/>
          <circle cx="300" cy="150" r="110"/>
          <circle cx="300" cy="150" r="150" opacity=".55"/>
        </g>
        <text x="300" y="80" text-anchor="middle" font-weight="700" class="f-accent">V = const</text>
        <text x="523" y="142" font-weight="700">E</text>
        <text x="530" y="160" class="small">⊥ mặt đẳng thế</text>
        <text x="300" y="289" text-anchor="middle" class="small">Mặt đẳng thế càng sít → E càng lớn; E hướng từ điện thế cao → thấp</text>
      </svg>`,

    gauss: `
      <svg viewBox="0 0 720 300" role="img" aria-label="Ba mặt Gauss kinh điển: mặt cầu, mặt trụ và hộp chữ nhật cho tấm phẳng">
        <defs>
          <marker id="arr-gauss" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-primary"/></marker>
        </defs>
        <g>
          <circle cx="120" cy="145" r="56" fill="none" class="s-primary s-dash"/>
          <circle cx="120" cy="145" r="15" class="f-amber"/>
          <text x="120" y="150" text-anchor="middle" font-size="11" font-weight="700">+Q</text>
          <g fill="none" class="s-primary">
            <line x1="120" y1="130" x2="120" y2="72" marker-end="url(#arr-gauss)"/>
            <line x1="135" y1="145" x2="193" y2="145" marker-end="url(#arr-gauss)"/>
            <line x1="120" y1="160" x2="120" y2="218" marker-end="url(#arr-gauss)"/>
            <line x1="105" y1="145" x2="47" y2="145" marker-end="url(#arr-gauss)"/>
          </g>
          <text x="120" y="245" text-anchor="middle" font-weight="700">Mặt cầu</text>
          <text x="120" y="263" text-anchor="middle" text-anchor="middle" class="small">E·4πr² = Q/ε₀</text>
        </g>
        <g transform="translate(240 0)">
          <line x1="120" y1="45" x2="120" y2="245" class="s-amber"/>
          <rect x="55" y="88" width="130" height="114" rx="8" fill="none" class="s-primary s-dash"/>
          <ellipse cx="120" cy="88" rx="65" ry="14" fill="none" class="s-primary s-dash"/>
          <ellipse cx="120" cy="202" rx="65" ry="14" fill="none" class="s-primary s-dash"/>
          <g fill="none" class="s-primary">
            <line x1="155" y1="145" x2="207" y2="145" marker-end="url(#arr-gauss)"/>
            <line x1="185" y1="118" x2="232" y2="100" marker-end="url(#arr-gauss)"/>
            <line x1="85" y1="145" x2="33" y2="145" marker-end="url(#arr-gauss)"/>
          </g>
          <text x="120" y="245" text-anchor="middle" font-weight="700">Mặt trụ</text>
          <text x="120" y="263" text-anchor="middle" class="small">E·2πrL = λL/ε₀</text>
        </g>
        <g transform="translate(480 0)">
          <rect x="35" y="132" width="170" height="14" rx="3" class="f-primary" opacity=".28"/>
          <line x1="35" y1="139" x2="205" y2="139" class="s-primary"/>
          <rect x="62" y="84" width="116" height="110" fill="none" class="s-primary s-dash"/>
          <g fill="none" class="s-primary">
            <line x1="120" y1="139" x2="120" y2="58" marker-end="url(#arr-gauss)"/>
            <line x1="120" y1="139" x2="120" y2="220" marker-end="url(#arr-gauss)"/>
          </g>
          <text x="120" y="245" text-anchor="middle" font-weight="700">Hộp (tấm phẳng)</text>
          <text x="120" y="263" text-anchor="middle" class="small">2EA = σA/ε₀ → E = σ/2ε₀</text>
        </g>
        <text x="360" y="22" text-anchor="middle" font-weight="700" class="f-accent">Chọn mặt Gauss cùng đối xứng để E = const và E ⊥ mặt (hoặc E ∥ mặt → Φ = 0)</text>
      </svg>`,

    rc: `
      <svg viewBox="0 0 640 300" role="img" aria-label="Mạch RC nối tiếp và đồ thị điện tích nạp, xả theo thời gian">
        <defs>
          <marker id="arr-rc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-amber"/></marker>
        </defs>
        <g transform="translate(20 28)">
          <rect x="32" y="35" width="180" height="145" rx="10" fill="none" class="s-muted"/>
          <line x1="32" y1="70" x2="32" y2="145" class="s-muted" stroke-dasharray="0"/>
          <line x1="20" y1="95" x2="44" y2="95" class="s-muted"/><line x1="26" y1="108" x2="38" y2="108" class="s-muted"/>
          <text x="10" y="100" class="small" text-anchor="end">ε</text>
          <rect x="82" y="26" width="70" height="18" rx="3" class="f-soft s-primary"/>
          <text x="117" y="18" text-anchor="middle" class="small">R</text>
          <line x1="152" y1="35" x2="190" y2="35" class="s-muted"/>
          <line x1="190" y1="35" x2="190" y2="68" class="s-muted"/>
          <line x1="172" y1="68" x2="208" y2="68" class="s-primary"/><line x1="172" y1="82" x2="208" y2="82" class="s-primary"/>
          <text x="220" y="80" class="small">C</text>
          <line x1="190" y1="82" x2="190" y2="150" class="s-muted"/>
          <line x1="190" y1="150" x2="32" y2="150" class="s-muted"/>
          <path d="M75 35 h18" class="s-amber" marker-end="url(#arr-rc)"/>
          <text x="86" y="58" text-anchor="middle" class="small">i(t)</text>
          <text x="115" y="185" text-anchor="middle" font-weight="700">Mạch RC nối tiếp</text>
          <text x="115" y="203" text-anchor="middle" class="small">τ = RC; q(∞) = Cε</text>
        </g>
        <g transform="translate(330 35)">
          <line x1="0" y1="140" x2="270" y2="140" class="s-axis"/>
          <line x1="0" y1="140" x2="0" y2="10" class="s-axis"/>
          <text x="276" y="144" class="small">t</text>
          <text x="4" y="14" class="small">q</text>
          <line x1="0" y1="35" x2="270" y2="35" class="s-dash s-muted"/>
          <text x="270" y="29" text-anchor="end" class="small">Q_f = Cε</text>
          <path d="M0 140 C 35 52, 75 35, 130 35 C 185 35, 230 35, 270 35" fill="none" class="s-primary"/>
          <path d="M0 35 C 50 35, 80 140, 150 140" fill="none" class="s-accent s-dash"/>
          <line x1="65" y1="140" x2="65" y2="62" class="s-dash s-amber"/>
          <text x="68" y="154" class="small">τ = RC</text>
          <circle cx="65" cy="62" r="3" class="f-amber"/>
          <text x="115" y="178" text-anchor="middle" font-weight="700" class="f-primary">Nạp: q = Cε(1 − e^(−t/RC))</text>
          <text x="115" y="196" text-anchor="middle" class="f-accent">Xả: q = Q₀ e^(−t/RC)</text>
          <text x="115" y="215" text-anchor="middle" class="small">Sau t = τ: nạp đạt 63,2% Q_f; xả còn 36,8% Q₀</text>
        </g>
      </svg>`,

    rightHand: `
      <svg viewBox="0 0 680 300" role="img" aria-label="Quy tắc bàn tay phải cho lực Lorentz, lực từ lên dây dẫn và chiều từ trường của dòng điện thẳng, vòng tròn">
        <defs>
          <marker id="arr-rh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-primary"/></marker>
          <marker id="arr-rh2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-amber"/></marker>
          <marker id="arr-rh3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-accent"/></marker>
        </defs>
        <g transform="translate(25 25)">
          <circle cx="120" cy="140" r="5" class="f-primary"/>
          <text x="120" y="164" text-anchor="middle" class="small">q chuyển động</text>
          <line x1="125" y1="140" x2="215" y2="140" class="s-primary" marker-end="url(#arr-rh)"/>
          <text x="222" y="145" font-weight="700">v</text>
          <line x1="120" y1="135" x2="120" y2="55" class="s-amber" marker-end="url(#arr-rh2)"/>
          <text x="120" y="48" text-anchor="middle" font-weight="700">B</text>
          <circle cx="120" cy="140" r="4" fill="none" class="s-accent"/>
          <circle cx="120" cy="140" r="1.5" class="f-accent"/>
          <text x="92" y="130" text-anchor="end" class="small">B ra khỏi mặt phẳng</text>
          <line x1="115" y1="140" x2="45" y2="140" class="s-accent" marker-end="url(#arr-rh3)"/>
          <text x="36" y="145" text-anchor="end" font-weight="700">F</text>
          <text x="120" y="200" text-anchor="middle" class="small">F = q·v × B (q &gt; 0)</text>
          <text x="120" y="218" text-anchor="middle" class="small">v ⊥ B: quỹ đạo tròn R = mv/(|q|B)</text>
        </g>
        <g transform="translate(270 25)">
          <line x1="20" y1="150" x2="160" y2="62" class="s-muted" stroke-width="3"/>
          <text x="14" y="170" class="small">dòng I</text>
          <line x1="86" y1="111" x2="86" y2="35" class="s-amber" marker-end="url(#arr-rh2)"/>
          <text x="86" y="28" text-anchor="middle" font-weight="700">B</text>
          <line x1="90" y1="108" x2="158" y2="108" class="s-accent" marker-end="url(#arr-rh3)"/>
          <text x="165" y="113" font-weight="700">F</text>
          <text x="90" y="186" text-anchor="middle" class="small">F = I·L × B</text>
          <text x="90" y="203" text-anchor="middle" class="small">Bàn tay phải: I → B → F</text>
        </g>
        <g transform="translate(475 25)">
          <line x1="80" y1="25" x2="80" y2="150" class="s-muted"/>
          <line x1="65" y1="38" x2="95" y2="38" class="s-primary" marker-end="url(#arr-rh)"/>
          <text x="104" y="45" class="small">I (dây thẳng)</text>
          <ellipse cx="80" cy="88" rx="52" ry="17" fill="none" class="s-primary s-dash"/>
          <path d="M100 71 A 52 17 0 0 1 115 88" fill="none" class="s-primary" marker-end="url(#arr-rh)"/>
          <text x="80" y="122" text-anchor="middle" class="small">B = μ₀I/(2πr)</text>
          <circle cx="80" cy="188" r="34" fill="none" class="s-primary"/>
          <line x1="44" y1="188" x2="116" y2="188" class="s-dash s-muted"/>
          <path d="M80 154 A 34 34 0 0 1 80 222" fill="none" class="s-amber" marker-end="url(#arr-rh2)"/>
          <circle cx="80" cy="188" r="3" class="f-amber"/>
          <text x="80" y="247" text-anchor="middle" class="small">B_tâm = μ₀NI/(2R)</text>
        </g>
      </svg>`,

    lenz: `
      <svg viewBox="0 0 640 300" role="img" aria-label="Định luật Lenz: nam châm tiến lại gần cuộn dây, từ trường cảm ứng chống lại sự tăng của từ thông">
        <defs>
          <marker id="arr-lenz" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-amber"/></marker>
          <marker id="arr-lenz2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-primary"/></marker>
        </defs>
        <rect x="50" y="115" width="95" height="60" rx="8" class="f-danger"/>
        <text x="52" y="140" font-weight="700" font-size="17" fill="#fff">N</text>
        <text x="115" y="175" font-weight="700" font-size="17" fill="#fff">S</text>
        <line x1="150" y1="145" x2="215" y2="145" class="s-amber" marker-end="url(#arr-lenz)"/>
        <text x="182" y="130" text-anchor="middle" class="small">v (tiến lại gần)</text>
        <g fill="none" class="s-primary">
          <ellipse cx="315" cy="145" rx="22" ry="58"/>
          <ellipse cx="350" cy="145" rx="22" ry="58"/>
          <ellipse cx="385" cy="145" rx="22" ry="58"/>
        </g>
        <g fill="none" class="s-amber">
          <path d="M302 88 A 56 56 0 0 1 325 89" marker-end="url(#arr-lenz)"/>
          <path d="M374 201 A 56 56 0 0 1 351 200" marker-end="url(#arr-lenz)"/>
        </g>
        <line x1="410" y1="145" x2="500" y2="145" class="s-primary" marker-end="url(#arr-lenz2)"/>
        <text x="455" y="132" text-anchor="middle" class="small">Φ tăng (nam châm lại gần)</text>
        <line x1="455" y1="145" x2="545" y2="145" class="s-amber" marker-end="url(#arr-lenz)"/>
        <text x="500" y="172" text-anchor="middle" class="small" font-weight="700">B_cảm ứng ngược chiều B_ngoài</text>
        <text x="320" y="250" text-anchor="middle" class="small">Dòng cảm ứng sinh từ trường chống lại sự biến thiên từ thông → hệ quả bảo toàn năng lượng</text>
        <text x="320" y="272" text-anchor="middle" class="small">F = −dΦ_B/dt (chiều dấu xác định bằng quy ước vectơ diện tích + quy tắc bàn tay phải)</text>
      </svg>`,

    young: `
      <svg viewBox="0 0 680 300" role="img" aria-label="Thí nghiệm hai khe Young: hai khe S1, S2, màn cách khoảng R, vị trí vân y, hiệu quang trình d sin theta và đồ thị cường độ">
        <defs>
          <marker id="arr-young" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-amber"/></marker>
        </defs>
        <rect x="35" y="45" width="10" height="210" rx="3" class="f-primary"/>
        <rect x="155" y="45" width="10" height="210" rx="3" class="f-primary"/>
        <rect x="153" y="116" width="14" height="8" class="f-surface"/>
        <rect x="153" y="176" width="14" height="8" class="f-surface"/>
        <text x="160" y="112" text-anchor="middle" class="small">S₁</text>
        <text x="160" y="202" text-anchor="middle" class="small">S₂</text>
        <line x1="155" y1="150" x2="520" y2="150" class="s-dash s-muted"/>
        <rect x="520" y="35" width="10" height="230" rx="3" class="f-soft s-primary"/>
        <text x="525" y="300" text-anchor="middle" class="small">Màn</text>
        <line x1="160" y1="150" x2="520" y2="150" class="s-muted"/>
        <text x="335" y="168" text-anchor="middle" class="small">R</text>
        <line x1="160" y1="120" x2="520" y2="105" class="s-primary"/>
        <line x1="160" y1="180" x2="520" y2="105" class="s-amber"/>
        <text x="535" y="100" class="small">P(y)</text>
        <text x="520" y="60" class="small" text-anchor="end">trung tâm O</text>
        <line x1="498" y1="150" x2="498" y2="105" class="s-accent"/>
        <text x="492" y="130" text-anchor="end" class="small">y</text>
        <line x1="520" y1="100" x2="520" y2="65" class="s-muted" stroke-dasharray="4 4"/>
        <text x="526" y="84" class="small">d sinθ ≈ Δr</text>
        <text x="170" y="78" class="small">d</text>
        <line x1="150" y1="120" x2="150" y2="180" class="s-muted"/>
        <text x="145" y="152" text-anchor="end" class="small">d</text>
        <line x1="340" y1="250" x2="650" y2="250" class="s-axis"/>
        <line x1="340" y1="250" x2="340" y2="210" class="s-axis"/>
        <path d="M340 250 Q 395 210 450 250 Q 505 290 560 250 Q 615 210 650 232" fill="none" class="s-primary"/>
        <line x1="395" y1="250" x2="395" y2="222" class="s-muted" stroke-dasharray="3 3"/>
        <line x1="450" y1="250" x2="450" y2="210" class="s-muted" stroke-dasharray="3 3"/>
        <text x="450" y="288" text-anchor="middle" class="small">I(y) = I₀ cos²(πdy/λR)</text>
        <text x="450" y="302" text-anchor="middle" class="small">Vân sáng: d sinθ = mλ; vân tối: (m + ½)λ; khoảng vân i = λR/d</text>
      </svg>`,

    thinFilm: `
      <svg viewBox="0 0 640 310" role="img" aria-label="Giao thoa bản mỏng: tia phản xạ mặt trên và mặt dưới, hoặc đảo pha pi khi Reflected từ môi trường chiết suất nhỏ hơn">
        <defs>
          <marker id="arr-film" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" class="f-amber"/></marker>
        </defs>
        <rect x="40" y="45" width="560" height="80" fill="#dbeafe" opacity=".55"/>
        <rect x="40" y="125" width="560" height="72" fill="#fde68a" opacity=".65"/>
        <rect x="40" y="197" width="560" height="68" fill="#e2e8f0" opacity=".8"/>
        <text x="52" y="78" class="small">Môi trường 1: n₁ (thường là không khí, n₁ = 1)</text>
        <text x="52" y="164" class="small" font-weight="700">Màng mỏng: n₂; bề dày t; bước sóng trong màng λ_n = λ₀/n₂</text>
        <text x="52" y="232" class="small">Môi trường 3 / đế: n₃</text>
        <line x1="300" y1="35" x2="300" y2="125" class="s-amber" marker-end="url(#arr-film)"/>
        <text x="310" y="62" class="small">tia tới (gần vuông góc)</text>
        <line x1="300" y1="125" x2="210" y2="62" class="s-primary" marker-end="url(#arr-film)"/>
        <text x="150" y="70" class="small">tia 1: phản xạ mặt trên</text>
        <line x1="300" y1="125" x2="300" y2="197" class="s-amber" marker-end="url(#arr-film)"/>
        <line x1="300" y1="197" x2="210" y2="250" class="s-primary" marker-end="url(#arr-film)"/>
        <line x1="300" y1="197" x2="390" y2="62" class="s-primary" marker-end="url(#arr-film)"/>
        <text x="406" y="88" class="small">tia 2: phản xạ mặt dưới</text>
        <text x="320" y="165" class="small">quang lộ thêm ≈ 2t</text>
        <rect x="430" y="232" width="166" height="62" rx="10" class="f-surface s-amber"/>
        <text x="513" y="254" text-anchor="middle" class="small" font-weight="700">Đảo pha π khi n₁ &lt; n₂</text>
        <text x="513" y="272" text-anchor="middle" class="small">(chiết suất tăng)</text>
        <text x="320" y="298" text-anchor="middle" class="small">Phản xạ: hiệu lộ 2n₂t (gần vuông góc). Nếu đúng một lần đảo pha: sáng 2n₂t = (m + ½)λ₀; tối 2n₂t = mλ₀</text>
      </svg>`
  };
})();
