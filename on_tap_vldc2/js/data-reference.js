/* =========================================================
   VLDC2 · Dữ liệu tham chiếu: hằng số, tờ công thức, đơn vị, quy ước dấu, mẹo Casio
   ========================================================= */
(function () {
  'use strict';
  const r = String.raw;
  const D = window.VLDC2_DATA = window.VLDC2_DATA || {};

  D.reference = {
    constants: [
      { symbol: 'c', value: '2,998 × 10⁸', unit: 'm/s', name: 'Tốc độ ánh sáng trong chân không' },
      { symbol: 'ε₀', value: '8,854 × 10⁻¹²', unit: 'F/m = C²/(N·m²)', name: 'Hằng số điện môi chân không' },
      { symbol: 'μ₀', value: '4π × 10⁻⁷ ≈ 1,257 × 10⁻⁶', unit: 'T·m/A = H/m', name: 'Độ từ thẩm chân không' },
      { symbol: 'k = 1/(4πε₀)', value: '8,988 × 10⁹ ≈ 9,0 × 10⁹', unit: 'N·m²/C²', name: 'Hằng số Coulomb' },
      { symbol: 'e', value: '1,602 × 10⁻¹⁹', unit: 'C', name: 'Điện tích nguyên tố' },
      { symbol: 'mₑ', value: '9,109 × 10⁻³¹', unit: 'kg', name: 'Khối lượng electron' },
      { symbol: 'mₚ', value: '1,673 × 10⁻²⁷', unit: 'kg', name: 'Khối lượng proton' },
      { symbol: 'mₙ', value: '1,675 × 10⁻²⁷', unit: 'kg', name: 'Khối lượng neutron' },
      { symbol: 'u', value: '1,6605 × 10⁻²⁷', unit: 'kg', name: 'Đơn vị khối lượng nguyên tử' },
      { symbol: 'N_A', value: '6,022 × 10²³', unit: 'mol⁻¹', name: 'Số Avogadro' },
      { symbol: 'g', value: '9,80', unit: 'm/s²', name: 'Gia tốc trọng trường (gần đúng)' },
      { symbol: 'μ_B', value: '9,274 × 10⁻²⁴', unit: 'J/T', name: 'Magneton Bohr (tham khảo)' }
    ],

    units: [
      { quantity: 'Điện tích Q, q', unit: 'Coulomb (C)', note: '1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C; 1 pC = 10⁻¹² C' },
      { quantity: 'Điện trường E', unit: 'N/C = V/m', note: 'Điện trường đều: E = U/d' },
      { quantity: 'Thông lượng điện Φ_E', unit: 'N·m²/C = V·m', note: 'Φ_E = ∮E·dA' },
      { quantity: 'Điện thế V, hiệu điện thế U', unit: 'Volt (V) = J/C', note: 'U_AB = V_A − V_B' },
      { quantity: 'Điện dung C', unit: 'Farad (F)', note: '1 μF = 10⁻⁶ F; 1 pF = 10⁻¹² F' },
      { quantity: 'Dòng điện I', unit: 'Ampere (A) = C/s', note: '1 mA = 10⁻³ A; 1 μA = 10⁻⁶ A' },
      { quantity: 'Mật độ dòng J', unit: 'A/m²', note: 'J = I/A = nqv_d' },
      { quantity: 'Điện trở R', unit: 'Ohm (Ω) = V/A', note: 'R = ρL/A' },
      { quantity: 'Điện trở suất ρ', unit: 'Ω·m', note: 'Phân biệt với mật độ điện tích ρ' },
      { quantity: 'Công suất P', unit: 'Watt (W) = J/s', note: 'P = UI = I²R = U²/R' },
      { quantity: 'Từ trường B', unit: 'Tesla (T) = N/(A·m)', note: '1 T = 10⁴ G (Gauss)' },
      { quantity: 'Từ thông Φ_B', unit: 'Weber (Wb) = T·m²', note: '1 Wb = 1 V·s' },
      { quantity: 'Suất điện động ε', unit: 'Volt (V)', note: 'ε = −dΦ_B/dt (một vòng)' },
      { quantity: 'Độ tự cảm L (ngoài giới hạn)', unit: 'Henry (H) = Wb/A', note: 'Chỉ cần nhận diện khái niệm' },
      { quantity: 'Tần số f, tần số góc ω', unit: 'Hz; rad/s', note: 'ω = 2πf; c = λf' },
      { quantity: 'Bước sóng λ', unit: 'mét (m)', note: '1 nm = 10⁻⁹ m; 1 μm = 10⁻⁶ m' },
      { quantity: 'Chiết suất n', unit: 'không có đơn vị', note: 'n = c/v ≥ 1; trong môi trường λ_n = λ₀/n' }
    ],

    signRules: [
      { title: 'Dấu điện tích', rule: 'q > 0: lực cùng chiều E; q < 0: lực ngược chiều E. Vectơ cường độ điện trường luôn hướng ra xa điện tích dương và hướng vào điện tích âm.' },
      { title: 'Pháp tuyến và thông lượng', rule: 'Với mặt kín, chọn pháp tuyến hướng ra ngoài. Thông lượng ra khỏi mặt kín dương; vào trong âm. Φ = E·A·cosφ với φ là góc giữa E và pháp tuyến n (không phải góc với mặt phẳng).' },
      { title: 'Định luật Gauss', rule: '∮E·dA = Q_bên_trong/ε₀: chỉ tính điện tích nằm bên trong mặt Gauss. Với điện môi dùng ∮K·E·dA = Q_tự_do/ε₀ (chỉ điện tích tự do).' },
      { title: 'Điện thế và chiều E', rule: 'E = −∇V: E luôn hướng từ nơi điện thế cao đến nơi điện thế thấp. Trong vật dẫn cân bằng tĩnh điện: E = 0, cả vật dẫn là một mặt đẳng thế.' },
      { title: 'Kirchhoff & chiều dòng', rule: 'Tự chọn chiều dòng cho mỗi nhánh. Kết quả I < 0 nghĩa là chiều thực ngược chiều đã chọn, không phải sai. Đi qua nguồn từ (−) sang (+): +ε; đi qua điện trở cùng chiều dòng: −IR.' },
      { title: 'Lực từ và bàn tay phải', rule: 'F = q·v × B (với q > 0); q < 0 đảo chiều F. Bàn tay phải: ngón cái theo vận tốc v (hoặc chiều dòng I), các ngón tay theo B (hoặc gập từ I sang B), lòng bàn tay/ngón cái chỉ chiều F. Dùng quy tắc này cho dây dẫn: F = I·L × B.' },
      { title: 'Từ trường dòng điện', rule: 'Dây thẳng: nắm bàn tay phải sao cho ngón cái theo chiều dòng I, các ngón tay khum chỉ chiều đường sức B (các vòng tròn quanh dây). Vòng dây: ngón cái theo chiều B trên trục, các ngón khum theo chiều dòng.' },
      { title: 'Lenz', rule: 'Dòng cảm ứng tạo từ trường chống lại sự biến thiên từ thông: Φ tăng → B_cảm ứng ngược chiều B_ngoài; Φ giảm → cùng chiều. Có thể dùng quy tắc bàn tay phải cho vectơ diện tích: ε = −dΦ_B/dt; dấu trừ đã bao gồm chiều Lenz.' },
      { title: 'Đổi pha khi phản xạ', rule: 'Tia phản xạ bị đảo pha π (thêm λ/2) khi đi từ môi trường chiết suất nhỏ sang lớn (n₁ < n₂); không đảo pha khi n₁ > n₂. Khi xét giao thoa bản mỏng, phải so sánh hai tia phản xạ ở hai mặt.' },
      { title: 'Bản mỏng (gần vuông góc)', rule: 'Nếu hai tia có cùng số lần đảo pha (0 hoặc 2 lần, thường gặp khi n₁ < n₂ < n₃ hoặc n₁ > n₂ > n₃): sáng 2n₂t = mλ₀, tối 2n₂t = (m + ½)λ₀. Nếu đúng một lần đảo pha (n₁ < n₂ > n₃ hoặc n₁ > n₂ < n₃): sáng 2n₂t = (m + ½)λ₀, tối 2n₂t = mλ₀. Luôn viết λ₀ (bước sóng trong chân không) ở vế phải.' },
      { title: 'Vân giao thoa – cách đếm m', rule: 'Vân sáng trung tâm ứng với m = 0, Δr = 0. Vân sáng bậc m có Δr = mλ (m = 1, 2, …). Vân tối thứ k (k = 1, 2, …) ứng với Δr = (k − ½)λ, tức m = k − 1 trong công thức (m + ½)λ. Khoảng vân i = λR/d là khoảng cách giữa hai vân sáng (hoặc hai vân tối) liên tiếp.' },
      { title: 'Chiết suất – bước sóng', rule: 'Tần số f không đổi khi ánh sáng truyền qua môi trường; v = c/n; λ_n = λ₀/n. Khi đi qua mặt phân cách chỉ bước sóng và tốc độ đổi, màu (tần số) giữ nguyên.' },
      { title: 'Góc và đơn vị', rule: 'Luôn kiểm tra máy tính ở DEG hay RAD. Với sin, cos, tan của góc hình học dùng DEG; với pha φ = 2πΔr/λ hoặc ωt dùng RAD. Đổi: 1 rad = 180°/π; 1° = π/180 rad.' },
      { title: 'Dấu trong mạch RC', rule: 'Nạp: q = Cε(1 − e^(−t/τ)), i = (ε/R)e^(−t/τ) > 0 (dòng vào bản dương). Xả: q = Q₀e^(−t/τ), i = −(Q₀/τ)e^(−t/τ) (dấu âm chỉ chiều ngược với lúc nạp). Độ lớn dòng xả = q/(RC).' }
    ],

    calculatorTips: [
      { title: 'Chuẩn bị máy Casio (fx-570/580 VN X)', items: [
        'Kiểm tra đơn vị góc: SHIFT → SETUP → Deg/Rad. Bài giao thoa tính pha phải dùng Rad; bài hình học thường dùng Deg.',
        'Dùng phím CONST (hằng số vật lý) hoặc nhập tay: c = 3×10⁸; k = 9×10⁹; ε₀ = 8,854×10⁻¹²; μ₀ = 4π×10⁻⁷; e = 1,602×10⁻¹⁹; mₑ = 9,109×10⁻³¹; mₚ = 1,673×10⁻²⁷.',
        'Số mũ âm: dùng phím ×10ˣ (không phải phím trừ thường). Ví dụ 5 nC × 6 nC = 5×10⁻⁹ × 6×10⁻⁹ = 3×10⁻¹⁷.',
        'Đổi đơn vị trước khi bấm: cm → m (×10⁻²); mm → m (×10⁻³); μm → m (×10⁻⁶); nm → m (×10⁻⁹); μC → C (×10⁻⁶); nC → C (×10⁻⁹); mT → T (×10⁻³); cm² → m² (×10⁻⁴).',
        'Giải hệ 2–3 phương trình Kirchhoff: MODE → EQN → hệ 2/3 ẩn; nhập hệ số đã kể dấu. Nhớ kiểm tra lại bằng cách thế nghiệm vào cả 3 vòng.',
        'Tính e^(−t/τ): dùng SHIFT + ln (eˣ) hoặc nhập e^(−t÷τ). Với log: t = τ·ln(Q₀/q) dùng phím ln.',
        'Không làm tròn ở bước trung gian: dùng Ans/STO hoặc biểu thức liên tục; chỉ làm tròn 2–3 chữ số có nghĩa ở đáp số cuối và giữ đơn vị.',
        'Kiểm tra bậc độ lớn: E trong lớp điện môi ~10⁶ V/m; B quanh dây ~10⁻⁵ T; bước sóng ánh sáng ~10⁻⁷ m; khoảng vân ~10⁻³ m. Kết quả lệch 10³ lần thường do quên đổi nm/cm/mm.',
        'Với sin góc nhỏ: sinθ ≈ tanθ ≈ θ (rad) chỉ dùng khi θ ≲ 5–10°; với bài Young R ≫ d, công thức y = mλR/d là xấp xỉ góc nhỏ đã được chấp nhận.'
      ]}
    ],

    formulaCategories: [
      {
        id: 'electrostatics',
        title: '1. Tĩnh điện — Điện trường, lực, lưỡng cực, Gauss',
        formulas: [
          { tex: r`\(F = k\dfrac{|q_1q_2|}{r^2} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{|q_1q_2|}{r^2}\)`, note: 'Lực Coulomb; cùng dấu đẩy, trái dấu hút.' },
          { tex: r`\(\vec{E} = \dfrac{\vec{F}}{q_0};\quad E_{\text{điểm}} = k\dfrac{|q|}{r^2}\)`, note: 'Vectơ E hướng ra xa q > 0, hướng vào q < 0.' },
          { tex: r`\(\vec{p} = q\vec{d};\quad \vec{\tau} = \vec{p}\times\vec{E};\quad U = -\vec{p}\cdot\vec{E} = -pE\cos\varphi\)`, note: 'd hướng từ −q đến +q; τ = pE sinφ; ổn định khi p ∥ E.' },
          { tex: r`\(\Phi_E = \displaystyle\int \vec{E}\cdot d\vec{A};\qquad \oint_{\text{kín}} \vec{E}\cdot d\vec{A} = \dfrac{Q_{\text{trong}}}{\varepsilon_0}\)`, note: 'Định luật Gauss; Q_trong là tổng đại số điện tích bên trong mặt kín.' },
          { tex: r`\(E_{\text{dây thẳng}} = \dfrac{\lambda}{2\pi\varepsilon_0 r};\quad E_{\text{tấm phẳng}} = \dfrac{\sigma}{2\varepsilon_0};\quad E_{\text{sát mặt dẫn}} = \dfrac{\sigma}{\varepsilon_0}\)`, note: 'λ: C/m; σ: C/m²; r: khoảng cách tới trục dây/tấm.' },
          { tex: r`\(E_{\text{cầu dẫn, ngoài}} = k\dfrac{Q}{r^2}\ (r>R);\quad E_{\text{trong}} = 0\ (r<R)\)`, note: 'Vỏ cầu dẫn/shell: giống điện tích điểm đặt tại tâm khi ở ngoài.' },
          { tex: r`\(C = \dfrac{Q}{V};\quad C_{\text{phẳng}} = \dfrac{\varepsilon_0 A}{d};\quad U = \dfrac{1}{2}CV^2 = \dfrac{Q^2}{2C} = \dfrac{1}{2}QV;\quad u = \dfrac{1}{2}\varepsilon_0 E^2\)`, note: 'Fara (F); mật độ năng lượng điện trường u (J/m³).' }
        ]
      },
      {
        id: 'dielectrics',
        title: '2. Vật dẫn & điện môi',
        formulas: [
          { tex: r`\(\text{Vật dẫn cân bằng: } E_{\text{trong}} = 0;\quad V = \text{const};\quad \vec{E}\perp\text{bề mặt}\)`, note: 'Toàn bộ vật dẫn là một mặt đẳng thế; điện tích chỉ nằm ở bề mặt ngoài.' },
          { tex: r`\(K = \dfrac{C}{C_0} = \dfrac{\varepsilon}{\varepsilon_0};\qquad \varepsilon = K\varepsilon_0;\qquad E = \dfrac{E_0}{K}\)`, note: 'K không đơn vị, K ≥ 1; với tụ cô lập Q không đổi: V = V₀/K.' },
          { tex: r`\(\oint K\vec{E}\cdot d\vec{A} = \dfrac{Q_{\text{tự do trong}}}{\varepsilon_0};\qquad C = KC_0\)`, note: 'Gauss trong điện môi chỉ đếm điện tích tự do; điện tích liên kết đã nằm trong K.' },
          { tex: r`\(\sigma_i = \sigma\left(1 - \dfrac{1}{K}\right);\quad U = \dfrac{1}{2}K\varepsilon_0 E^2\)`, note: 'σ_i: mật độ điện tích liên kết (cảm ứng) trên bề mặt điện môi.' }
        ]
      },
      {
        id: 'circuits',
        title: '3. Dòng điện, Kirchhoff & mạch RC',
        formulas: [
          { tex: r`\(I = \dfrac{dQ}{dt};\quad J = \dfrac{I}{A} = nqv_d;\quad R = \rho\dfrac{L}{A};\quad \rho = \rho_0[1+\alpha(T-T_0)]\)`, note: 'A: tiết diện (m²); n: mật độ hạt tải (m⁻³).' },
          { tex: r`\(P = UI = I^2R = \dfrac{U^2}{R};\qquad U_{\text{nguồn}} = \varepsilon - Ir;\qquad \varepsilon = I(R+r)\)`, note: 'Nguồn phát: U = ε − Ir; nguồn đang được nạp: U = ε + Ir.' },
          { tex: r`\(\sum I_{\text{vào}} = \sum I_{\text{ra}};\qquad \sum_{\text{vòng kín}} \Delta V = 0\)`, note: 'Quy tắc Kirchhoff: nút và vòng. Tự chọn chiều dòng, giữ nhất quán khi viết phương trình.' },
          { tex: r`\(\text{Nạp: } q(t) = C\varepsilon(1-e^{-t/\tau});\quad i(t) = \dfrac{\varepsilon}{R}e^{-t/\tau};\quad \tau = RC\)`, note: 't = 0: q = 0, i = ε/R; t → ∞: q = Cε, i = 0.' },
          { tex: r`\(\text{Xả: } q(t) = Q_0e^{-t/\tau};\quad i(t) = -\dfrac{Q_0}{RC}e^{-t/\tau};\quad t = \tau\ln\dfrac{Q_0}{q}\)`, note: 'Sau t = τ: q còn 36,8%; sau 5τ: còn < 1%.' },
          { tex: r`\(\text{Công suất nguồn: } P_{\text{tổng}} = \varepsilon I;\quad P_{\text{hao trong}} = I^2r;\quad P_{\text{mạch ngoài}} = \varepsilon I - I^2r\)`, note: 'Khi mạch kín R = 0 (ngắn mạch): I = ε/r.' }
        ]
      },
      {
        id: 'magnetism',
        title: '4. Từ trường & lực từ',
        formulas: [
          { tex: r`\(\vec{F} = q\vec{v}\times\vec{B};\qquad F = |q|vB\sin\varphi\)`, note: 'Lực Lorentz vuông góc v và B; không sinh công, tốc độ không đổi.' },
          { tex: r`\(B_{\text{điện tích chuyển động}} = \dfrac{\mu_0}{4\pi}\dfrac{|q|v\sin\varphi}{r^2};\qquad \vec{B} = \dfrac{\mu_0}{4\pi}\dfrac{q\vec{v}\times\hat{r}}{r^2}\)`, note: 'φ là góc giữa v và vectơ nối từ điện tích đến điểm khảo sát.' },
          { tex: r`\(B_{\text{dây thẳng}} = \dfrac{\mu_0 I}{2\pi r};\qquad \dfrac{F}{L} = \dfrac{\mu_0 I_1I_2}{2\pi d}\)`, note: 'Hai dòng cùng chiều hút nhau, ngược chiều đẩy nhau.' },
          { tex: r`\(B_{\text{tâm vòng}} = \dfrac{\mu_0 NI}{2R};\qquad B_{\text{trục vòng}} = \dfrac{\mu_0 NIa^2}{2(x^2+a^2)^{3/2}}\)`, note: 'N: số vòng; a: bán kính; x: khoảng cách từ tâm dọc theo trục.' },
          { tex: r`\(\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{trong}};\qquad \oint \vec{B}\cdot d\vec{A} = 0;\qquad \Phi_B = \int\vec{B}\cdot d\vec{A} = BA\cos\varphi\)`, note: 'Định luật Ampère và Gauss từ trường (không có đơn cực từ).' },
          { tex: r`\(\vec{F} = I\vec{L}\times\vec{B};\qquad F = BIL\sin\theta;\qquad \vec{\tau} = \vec{\mu}\times\vec{B},\ \mu = NIA\)`, note: 'Lực từ lên đoạn dây dài L; L cùng chiều dòng điện.' },
          { tex: r`\(R_{\text{tròn}} = \dfrac{mv}{|q|B};\qquad T = \dfrac{2\pi m}{|q|B};\qquad f_c = \dfrac{|q|B}{2\pi m};\qquad v_{\text{chọn}} = \dfrac{E}{B}\)`, note: 'v ⊥ B → quỹ đạo tròn; bộ lọc vận tốc: điện lực cân bằng lực từ.' }
        ]
      },
      {
        id: 'induction-maxwell',
        title: '5. Cảm ứng điện từ & phương trình Maxwell',
        formulas: [
          { tex: r`\(\Phi_B = \int \vec{B}\cdot d\vec{A};\qquad \varepsilon = -N\dfrac{d\Phi_B}{dt}\)`, note: 'Faraday: N vòng dây; dấu − là chiều Lenz (chống biến thiên).' },
          { tex: r`\(\varepsilon_{\text{chuyển động}} = BLv\quad (v\perp B,\ L\perp B);\qquad \mathcal{E} = \oint(\vec{v}\times\vec{B})\cdot d\vec{l}\)`, note: 'Motional EMF: thanh dẫn chuyển động trong từ trường đều.' },
          { tex: r`\(\oint \vec{E}\cdot d\vec{l} = -\dfrac{d\Phi_B}{dt}\ne 0;\qquad E_{\text{cảm ứng}} = \dfrac{1}{2\pi r}\left|\dfrac{d\Phi_B}{dt}\right|\)`, note: 'Điện trường cảm ứng không bảo toàn; chiều theo Lenz. Công thức E cho vòng tròn bán kính r đồng trục.' },
          { tex: r`\(i_D = \varepsilon_0\dfrac{d\Phi_E}{dt};\qquad \vec{j}_D = \varepsilon_0\dfrac{d\vec{E}}{dt};\qquad \oint\vec{B}\cdot d\vec{l} = \mu_0\left(I_C + \varepsilon_0\dfrac{d\Phi_E}{dt}\right)\)`, note: 'Dòng điện dịch: điện trường biến thiên cũng sinh từ trường.' },
          { tex: r`\(\begin{aligned}\oint\vec{E}\cdot d\vec{A} &= \frac{Q}{\varepsilon_0}\\ \oint\vec{B}\cdot d\vec{A} &= 0\\ \oint\vec{E}\cdot d\vec{l} &= -\frac{d\Phi_B}{dt}\\ \oint\vec{B}\cdot d\vec{l} &= \mu_0 I_C + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}\end{aligned}\)`, note: 'Bốn phương trình Maxwell dạng tích phân (chân không, có nguồn).' },
          { tex: r`\(c = \dfrac{1}{\sqrt{\varepsilon_0\mu_0}} \approx 3{,}00\times10^8\ \text{m/s};\qquad E = cB;\qquad c = \lambda f\)`, note: 'Sóng điện từ: E ⊥ B ⊥ phương truyền; E × B cùng chiều truyền sóng.' },
          { tex: r`\(\nabla^2\vec{E} = \mu_0\varepsilon_0\dfrac{\partial^2\vec{E}}{\partial t^2};\qquad \nabla^2\vec{B} = \mu_0\varepsilon_0\dfrac{\partial^2\vec{B}}{\partial t^2}\)`, note: 'Dạng vi phân phương trình sóng trong chân không, suy từ 4 phương trình Maxwell.' }
        ]
      },
      {
        id: 'optics-geometric',
        title: '6. Quang hình, tán sắc & phân cực (nền tảng)',
        formulas: [
          { tex: r`\(n = \dfrac{c}{v};\qquad v = \dfrac{c}{n};\qquad \lambda_n = \dfrac{\lambda_0}{n};\qquad f = \text{không đổi}\)`, note: 'Chiết suất lớn → ánh sáng đi chậm hơn; màu do tần số quyết định.' },
          { tex: r`\(n_1\sin\theta_1 = n_2\sin\theta_2;\qquad \sin\theta_c = \dfrac{n_2}{n_1}\ (n_1>n_2)\)`, note: 'Định luật Snell; phản xạ toàn phần chỉ xảy ra khi đi từ môi trường chiết quang hơn sang kém hơn.' },
          { tex: r`\(\tan\theta_B = \dfrac{n_2}{n_1};\qquad \theta_B + \theta_t = 90^\circ\)`, note: 'Góc Brewster: tia phản xạ phân cực hoàn toàn.' },
          { tex: r`\(I_1 = \dfrac{I_0}{2}\ \text{(ánh sáng không phân cực qua kính 1)};\qquad I_2 = I_1\cos^2\theta\)`, note: 'Định luật Malus cho hai kính phân cực; θ là góc giữa hai trục truyền.' }
        ]
      },
      {
        id: 'interference',
        title: '7. Giao thoa ánh sáng & bản mỏng',
        formulas: [
          { tex: r`\(\Delta r = r_2 - r_1;\quad \begin{cases}\Delta r = m\lambda & \text{cực đại (sáng)}\\ \Delta r = \left(m+\tfrac12\right)\lambda & \text{cực tiểu (tối)}\end{cases}\)`, note: 'Hai nguồn cùng pha. Nếu hai nguồn ngược pha, hai điều kiện đổi chỗ cho nhau.' },
          { tex: r`\(d\sin\theta = m\lambda\ \text{(sáng)};\quad d\sin\theta = \left(m+\tfrac12\right)\lambda\ \text{(tối)}\)`, note: 'Khe Young; m = 0 là vân trung tâm; m = ±1, ±2, …' },
          { tex: r`\(y_m = \dfrac{m\lambda R}{d};\qquad i = \dfrac{\lambda R}{d};\qquad I(y) = I_0\cos^2\left(\dfrac{\pi d y}{\lambda R}\right)\)`, note: 'Góc nhỏ, màn xa; i là khoảng vân (khoảng cách hai vân sáng liên tiếp).' },
          { tex: r`\(\varphi = \dfrac{2\pi}{\lambda}\Delta r;\qquad I = I_0\cos^2\dfrac{\varphi}{2};\qquad I_{\max} = (E_1+E_2)^2 \propto (A_1+A_2)^2\)`, note: 'Hai sóng cùng biên độ: I_max = 4I_1; I_min = 0; I_max/I_min = ((A1+A2)/(A1−A2))².' },
          { tex: r`\(\lambda_n = \dfrac{\lambda_0}{n};\qquad \text{hiệu lộ trong màng (gần vuông góc)} = 2nt\)`, note: 'Bước sóng trong màng nhỏ hơn trong chân không n lần.' },
          { tex: r`\(\text{Không đảo pha tương đối: }\begin{cases}2nt=m\lambda_0 & \text{sáng}\\ 2nt=(m+\tfrac12)\lambda_0 & \text{tối}\end{cases}\)`, note: 'Cả hai tia cùng đảo pha hoặc cùng không đảo pha.' },
          { tex: r`\(\text{Đúng một lần đảo pha }\pi:\begin{cases}2nt=(m+\tfrac12)\lambda_0 & \text{sáng}\\ 2nt=m\lambda_0 & \text{tối}\end{cases}\)`, note: 'Thường gặp: màng trên đế có n₁ < n₂ < n₃ (phủ chống phản xạ) hoặc nêm không khí giữa hai bản kính.' },
          { tex: r`\(\text{Nêm không khí: }\Delta x = \dfrac{\lambda_0}{2\alpha};\qquad t = \alpha x;\qquad N_{\text{vân/cm}} = \dfrac{1}{\Delta x\,(\text{cm})}\)`, note: 'α: góc nêm nhỏ (rad); Δx: khoảng cách hai vân cùng loại liên tiếp.' }
        ]
      }
    ],

    outOfScopeFormulas: [
      { tex: r`\(\text{Ch.10: } L = \dfrac{N\Phi_B}{I};\quad \varepsilon = -L\dfrac{dI}{dt};\quad U_B = \dfrac12 LI^2\)`, note: 'Độ tự cảm và năng lượng từ trường (ngoài giới hạn — chỉ nhận diện).' },
      { tex: r`\(\text{Ch.11: } Z_C = \dfrac{1}{\omega C};\ Z_L = \omega L;\ Z = \sqrt{R^2+(Z_L-Z_C)^2};\ \tan\varphi = \dfrac{Z_L-Z_C}{R};\ I_{\text{rms}} = \dfrac{U_{\text{rms}}}{Z}\)`, note: 'Mạch xoay chiều RLC (ngoài giới hạn).' },
      { tex: r`\(\text{Ch.15: } a\sin\theta = m\lambda\ \text{(cực tiểu nhiễu xạ khe)};\quad d\sin\theta = m\lambda\ \text{(cách tử)}\)`, note: 'Nhiễu xạ và cách tử (ngoài giới hạn).' },
      { tex: r`\(\text{Ch.16–17: } E = hf = \dfrac{hc}{\lambda};\quad K_{\max} = hf - A;\quad \lambda = \dfrac{h}{p} = \dfrac{h}{mv};\quad E_n = -\dfrac{13{,}6}{n^2}\ \text{eV}\)`, note: 'Photon, hiệu ứng quang điện, de Broglie, Bohr (ngoài giới hạn).' }
    ]
  };
})();
