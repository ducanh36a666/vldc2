/* =========================================================
   VLDC2 · Từ điển thuật ngữ Anh–Việt & Bộ Flashcards tương tác
   ========================================================= */
(function () {
  'use strict';
  const r = String.raw;
  const D = window.VLDC2_DATA = window.VLDC2_DATA || {};

  D.glossary = {
    terms: [
      { vi: 'Điện trường', en: 'Electric field', sym: 'E', unit: 'N/C = V/m', cat: 'Điện', def: 'Trường lực xung quanh điện tích, tác dụng lực F = qE lên điện tích khác đặt trong nó.' },
      { vi: 'Đường sức điện trường', en: 'Electric field line', sym: '—', unit: '—', cat: 'Điện', def: 'Đường cong có tiếp tuyến trùng hướng vectơ E; đi từ + sang −, không cắt nhau.' },
      { vi: 'Lưỡng cực điện', en: 'Electric dipole', sym: 'p = qd', unit: 'C·m', cat: 'Điện', def: 'Cặp điện tích +q và −q cách nhau d; vectơ mô-men p hướng từ −q sang +q.' },
      { vi: 'Thông lượng điện', en: 'Electric flux', sym: 'Φ_E', unit: 'N·m²/C', cat: 'Điện', def: 'Tích phân mặt của E xuyên qua diện tích A: Φ_E = ∫E·dA.' },
      { vi: 'Định luật Gauss (điện)', en: "Gauss's law", sym: '∮E·dA = Q/ε₀', unit: '—', cat: 'Điện', def: 'Thông lượng điện qua mặt kín tỉ lệ với tổng đại số điện tích bên trong mặt kín.' },
      { vi: 'Mật độ điện tích dài', en: 'Linear charge density', sym: 'λ', unit: 'C/m', cat: 'Điện', def: 'Điện tích trên một đơn vị chiều dài dây dẫn.' },
      { vi: 'Mật độ điện tích mặt', en: 'Surface charge density', sym: 'σ', unit: 'C/m²', cat: 'Điện', def: 'Điện tích trên một đơn vị diện tích bề mặt.' },
      { vi: 'Mật độ điện tích khối', en: 'Volume charge density', sym: 'ρ', unit: 'C/m³', cat: 'Điện', def: 'Điện tích trên một đơn vị thể tích (tránh nhầm với điện trở suất ρ).' },
      { vi: 'Điện thế', en: 'Electric potential', sym: 'V', unit: 'Volt (V)', cat: 'Điện', def: 'Thế năng điện trên một đơn vị điện tích thử dương: V = U/q.' },
      { vi: 'Bề mặt đẳng thế', en: 'Equipotential surface', sym: 'V = const', unit: 'V', cat: 'Điện', def: 'Tập hợp mọi điểm có cùng điện thế; luôn vuông góc với đường sức điện.' },
      { vi: 'Gradient điện thế', en: 'Potential gradient', sym: '∇V', unit: 'V/m', cat: 'Điện', def: 'Vectơ chỉ chiều tăng nhanh nhất của V; điện trường E = −∇V hướng ngược lại.' },
      { vi: 'Điện dung', en: 'Capacitance', sym: 'C = Q/V', unit: 'Farad (F)', cat: 'Điện', def: 'Đại lượng đặc trưng cho khả năng tích trữ điện tích của tụ điện.' },
      { vi: 'Điện môi', en: 'Dielectric', sym: 'K = ε/ε₀', unit: 'không đơn vị', cat: 'Điện', def: 'Chất cách điện bị phân cực trong điện trường ngoài, làm giảm E đi K lần và tăng C lên K lần.' },
      { vi: 'Điện tích liên kết', en: 'Bound / induced charge', sym: 'σ_i, q_i', unit: 'C/m², C', cat: 'Điện', def: 'Điện tích xuất hiện trên bề mặt điện môi khi bị phân cực.' },
      { vi: 'Điện tích tự do', en: 'Free charge', sym: 'Q_free', unit: 'C', cat: 'Điện', def: 'Điện tích thực có thể di chuyển trên bản tụ/vật dẫn; xuất hiện ở vế phải định luật Gauss trong điện môi.' },
      { vi: 'Suất điện động (EMF)', en: 'Electromotive force', sym: 'ε / E', unit: 'Volt (V)', cat: 'Mạch', def: 'Công của lực lạ dịch chuyển 1 đơn vị điện tích dương vòng quanh mạch kín.' },
      { vi: 'Điện trở suất', en: 'Resistivity', sym: 'ρ', unit: 'Ω·m', cat: 'Mạch', def: 'Đại lượng đặc trưng cho mức độ cản trở dòng điện của vật liệu: R = ρL/A.' },
      { vi: 'Quy tắc nút (Kirchhoff 1)', en: 'Junction rule (KCL)', sym: '∑I_vào = ∑I_ra', unit: 'A', cat: 'Mạch', def: 'Hệ quả của bảo toàn điện tích: tổng dòng đi vào nút bằng tổng dòng đi ra.' },
      { vi: 'Quy tắc vòng (Kirchhoff 2)', en: 'Loop rule (KVL)', sym: '∑ΔV = 0', unit: 'V', cat: 'Mạch', def: 'Hệ quả của bảo toàn năng lượng: tổng đại số độ biến thiên điện thế quanh vòng kín bằng 0.' },
      { vi: 'Mạch RC', en: 'RC circuit', sym: 'τ = RC', unit: 'giây (s)', cat: 'Mạch', def: 'Mạch gồm điện trở R và tụ điện C mắc nối tiếp, nạp/xả theo hàm mũ.' },
      { vi: 'Hằng số thời gian', en: 'Time constant', sym: 'τ = RC', unit: 's', cat: 'Mạch', def: 'Thời gian để q xả còn 36,8% (1/e) hoặc nạp đạt 63,2% giá trị cực đại.' },
      { vi: 'Cảm ứng từ / Từ trường', en: 'Magnetic field', sym: 'B', unit: 'Tesla (T)', cat: 'Từ', def: 'Vectơ đặc trưng từ trường; 1 T = 1 N/(A·m) = 10⁴ Gauss.' },
      { vi: 'Lực Lorentz (lực từ)', en: 'Magnetic / Lorentz force', sym: 'F = qv×B', unit: 'N', cat: 'Từ', def: 'Lực vuông góc cả v và B, không sinh công, uốn cong quỹ đạo hạt tích điện.' },
      { vi: 'Đường sức từ', en: 'Magnetic field line', sym: '—', unit: '—', cat: 'Từ', def: 'Đường cong luôn khép kín quanh nguồn từ; không tồn tại đơn cực từ.' },
      { vi: 'Từ thông', en: 'Magnetic flux', sym: 'Φ_B', unit: 'Weber (Wb)', cat: 'Từ', def: 'Thông lượng của từ trường qua diện tích A: Φ_B = BA cosφ (1 Wb = 1 T·m²).' },
      { vi: 'Bộ lọc vận tốc', en: 'Velocity selector', sym: 'v = E/B', unit: 'm/s', cat: 'Từ', def: 'Vùng E ⊥ B vuông góc cho các hạt có vận tốc đúng bằng E/B đi thẳng không lệch.' },
      { vi: 'Định luật Biot–Savart', en: 'Biot–Savart law', sym: 'dB = (μ₀/4π)I dl×r̂/r²', unit: 'T', cat: 'Từ', def: 'Công thức vi phân tính từ trường do một phần tử dòng điện gây ra.' },
      { vi: 'Định luật Ampère', en: "Ampère's law", sym: '∮B·dl = μ₀I_trong', unit: '—', cat: 'Từ', def: 'Lưu số của B quanh vòng kín tỉ lệ với dòng điện xuyên qua vòng.' },
      { vi: 'Cảm ứng điện từ', en: 'Electromagnetic induction', sym: 'ε = −dΦ_B/dt', unit: 'V', cat: 'Cảm ứng & Maxwell', def: 'Sự xuất hiện suất điện động/dòng điện khi từ thông qua mạch biến thiên.' },
      { vi: 'Định luật Faraday', en: "Faraday's law", sym: 'ε = −N dΦ_B/dt', unit: 'V', cat: 'Cảm ứng & Maxwell', def: 'Độ lớn suất điện động cảm ứng tỉ lệ tốc độ biến thiên từ thông.' },
      { vi: 'Định luật Lenz', en: "Lenz's law", sym: 'dấu (−)', unit: '—', cat: 'Cảm ứng & Maxwell', def: 'Từ trường cảm ứng chống lại sự biến thiên của từ thông ban đầu sinh ra nó.' },
      { vi: 'Suất điện động chuyển động', en: 'Motional EMF', sym: 'ε = BLv', unit: 'V', cat: 'Cảm ứng & Maxwell', def: 'Suất điện động sinh trên thanh dẫn chuyển động cắt đường sức từ.' },
      { vi: 'Điện trường cảm ứng', en: 'Induced electric field', sym: '∮E·dl = −dΦ_B/dt', unit: 'V/m', cat: 'Cảm ứng & Maxwell', def: 'Điện trường không bảo toàn (đường sức khép kín) sinh bởi từ trường biến thiên.' },
      { vi: 'Dòng điện xoáy (Foucault)', en: 'Eddy current', sym: '—', unit: 'A', cat: 'Cảm ứng & Maxwell', def: 'Dòng điện cảm ứng khép kín chạy trong lòng khối vật dẫn lớn.' },
      { vi: 'Dòng điện dịch', en: 'Displacement current', sym: 'i_D = ε₀ dΦ_E/dt', unit: 'A', cat: 'Cảm ứng & Maxwell', def: 'Số hạng do Maxwell bổ sung gắn với điện trường biến thiên theo thời gian.' },
      { vi: 'Phương trình Maxwell', en: "Maxwell's equations", sym: '4 PT', unit: '—', cat: 'Cảm ứng & Maxwell', def: 'Hệ 4 phương trình nền tảng thống nhất toàn bộ hiện tượng điện và từ cổ điển.' },
      { vi: 'Sóng điện từ phẳng', en: 'Plane EM wave', sym: 'E = cB', unit: '—', cat: 'Cảm ứng & Maxwell', def: 'Sóng ngang gồm E và B vuông góc nhau, cùng pha, vuông góc phương truyền.' },
      { vi: 'Vectơ Poynting', en: 'Poynting vector', sym: 'S = (E×B)/μ₀', unit: 'W/m²', cat: 'Cảm ứng & Maxwell', def: 'Chỉ hướng truyền năng lượng và mật độ công suất tức thời của sóng điện từ.' },
      { vi: 'Chiết suất', en: 'Index of refraction', sym: 'n = c/v', unit: 'không đơn vị', cat: 'Quang', def: 'Tỉ số giữa tốc độ ánh sáng trong chân không và trong môi trường (n ≥ 1).' },
      { vi: 'Tán sắc ánh sáng', en: 'Dispersion', sym: 'n = n(λ)', unit: '—', cat: 'Quang', def: 'Hiện tượng chiết suất thay đổi theo bước sóng, làm ánh sáng trắng tách màu qua lăng kính.' },
      { vi: 'Nguyên lý Huygens', en: "Huygens' principle", sym: 'r = vΔt', unit: '—', cat: 'Quang', def: 'Mọi điểm trên mặt sóng là nguồn sóng cầu thứ cấp; mặt sóng mới là mặt bao ngoài.' },
      { vi: 'Nguồn kết hợp', en: 'Coherent sources', sym: 'Δφ = const', unit: '—', cat: 'Quang', def: 'Hai nguồn sóng cùng tần số và có độ lệch pha ban đầu không đổi.' },
      { vi: 'Hiệu quang trình', en: 'Path difference', sym: 'Δr = r₂ − r₁', unit: 'm', cat: 'Quang', def: 'Chênh lệch quãng đường quang học giữa hai sóng khi gặp nhau tại một điểm.' },
      { vi: 'Khoảng vân', en: 'Fringe spacing', sym: 'i = λR/d', unit: 'm (mm)', cat: 'Quang', def: 'Khoảng cách giữa hai vân sáng (hoặc hai vân tối) liên tiếp trên màn Young.' },
      { vi: 'Giao thoa bản mỏng', en: 'Thin-film interference', sym: '2nt', unit: 'm (nm)', cat: 'Quang', def: 'Giao thoa hai tia phản xạ ở mặt trên và mặt dưới một lớp màng rất mỏng.' },
      { vi: 'Đổi pha khi phản xạ', en: 'Phase shift on reflection', sym: 'π (λ/2)', unit: 'rad', cat: 'Quang', def: 'Tia phản xạ bị lật pha π khi truyền từ môi trường chiết suất nhỏ sang lớn (n₁ < n₂).' },
      { vi: 'Nêm không khí', en: 'Air wedge', sym: 'Δx = λ₀/(2α)', unit: 'm (mm)', cat: 'Quang', def: 'Lớp không khí hình nêm góc nhỏ α giữa hai tấm kính phẳng tạo các vân thẳng song song.' },
      { vi: 'Đơn vị electron-volt', en: 'Electron-volt', sym: '1 eV', unit: '1,602×10⁻¹⁹ J', cat: 'Quang', def: 'Năng lượng hạt điện tích e thu được khi tăng tốc qua hiệu điện thế 1 V.' }
    ],

    flashcards: [
      /* Bộ 1: Lý thuyết 18 mục */
      { id: 'fc1', deck: 'theory', cram: false, front: 'Tính chất quan trọng nhất của đường sức điện trường tĩnh?', back: 'Đi từ (+) sang (−) (hoặc ∞), tiếp tuyến trùng hướng $\\vec{E}$, mật độ tỉ lệ độ lớn $E$, không cắt nhau và không khép kín.' },
      { id: 'fc2', deck: 'theory', cram: true, front: 'Chiều của vectơ mô-men lưỡng cực điện $\\vec{p}$?', back: 'Hướng từ điện tích âm ($-q$) sang điện tích dương ($+q$); $\\vec{p} = q\\vec{d}$ (C·m).' },
      { id: 'fc3', deck: 'theory', cram: true, front: 'Góc giữa đường sức điện trường $\\vec{E}$ và bề mặt đẳng thế?', back: 'Luôn vuông góc ($90^\\circ$). $\\vec{E}$ hướng từ nơi điện thế cao sang nơi điện thế thấp.' },
      { id: 'fc4', deck: 'theory', cram: true, front: 'Chèn tấm điện môi $K$ vào tụ cô lập ($Q = \\text{const}$) thì $C, E, V, U$ thay đổi thế nào?', back: '$C$ tăng $K$ lần; $E$, $V$ và năng lượng $U$ đều giảm $K$ lần.' },
      { id: 'fc5', deck: 'theory', cram: false, front: 'Tại sao lực từ $\\vec{F} = q\\vec{v}\\times\\vec{B}$ không làm thay đổi tốc độ của hạt?', back: 'Vì $\\vec{F} \\perp \\vec{v}$ nên công suất $P = \\vec{F}\\cdot\\vec{v} = 0$ (động năng không đổi).' },
      { id: 'fc6', deck: 'theory', cram: true, front: 'Ý nghĩa vật lý của phương trình $\\oint \\vec{B}\\cdot d\\vec{A} = 0$?', back: 'Đường sức từ luôn khép kín — trong tự nhiên không tồn tại đơn cực từ.' },
      { id: 'fc7', deck: 'theory', cram: true, front: 'Điều kiện để xuất hiện dòng điện cảm ứng trong mạch kín?', back: 'Từ thông $\\Phi_B = BA\\cos\\varphi$ qua mạch phải BIẾN THIÊN theo thời gian ($d\\Phi_B/dt \\ne 0$).' },
      { id: 'fc8', deck: 'theory', cram: true, front: 'Phát biểu & biểu thức định luật Faraday?', back: 'Suất điện động cảm ứng tỉ lệ tốc độ biến thiên từ thông: $\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$.' },
      { id: 'fc9', deck: 'theory', cram: true, front: 'Phát biểu định luật Lenz (tránh bẫy diễn đạt!)', back: 'Từ trường cảm ứng $\\vec{B}_c$ chống lại SỰ BIẾN THIÊN của từ thông ngoài $\\Phi_B$ (tăng thì ngược chiều, giảm thì cùng chiều).' },
      { id: 'fc10', deck: 'theory', cram: true, front: 'Công thức suất điện động cảm ứng trên thanh dẫn chuyển động cắt từ trường?', back: '$\\varepsilon = BLv$ (khi $\\vec{v}, \\vec{L}, \\vec{B}$ đôi một vuông góc).' },
      { id: 'fc11', deck: 'theory', cram: true, front: 'Điểm khác nhau cốt lõi giữa điện trường tĩnh và điện trường cảm ứng?', back: 'Tĩnh điện: bảo toàn ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$), đường sức hở. Cảm ứng: không bảo toàn ($\\oint \\vec{E}\\cdot d\\vec{l} = -d\\Phi_B/dt$), đường sức khép kín.' },
      { id: 'fc12', deck: 'theory', cram: false, front: 'Tại sao lõi thép máy biến áp ghép từ nhiều lá mỏng cách điện?', back: 'Để cắt nhỏ vòng dòng điện xoáy (Foucault), tăng điện trở và giảm hao phí tỏa nhiệt.' },
      { id: 'fc13', deck: 'theory', cram: true, front: 'Biểu thức dòng điện dịch của Maxwell?', back: '$i_D = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$; mật độ $\\vec{j}_D = \\varepsilon_0\\dfrac{d\\vec{E}}{dt}$. Không gây tỏa nhiệt Joule.' },
      { id: 'fc14', deck: 'theory', cram: true, front: 'Quan hệ giữa tốc độ ánh sáng $c$ với $\\varepsilon_0, \\mu_0$?', back: '$c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3{,}00\\times 10^8\\text{ m/s}$.' },
      { id: 'fc15', deck: 'theory', cram: true, front: '3 tính chất đặc trưng nhất của sóng điện từ phẳng?', back: '(1) Sóng ngang ($\\vec{E}\\perp\\vec{B}\\perp\\vec{v}$, chiều theo $\\vec{E}\\times\\vec{B}$). (2) $\\vec{E}, \\vec{B}$ cùng pha. (3) $E = cB$.' },
      { id: 'fc16', deck: 'theory', cram: false, front: 'Khi ánh sáng từ không khí đi vào thủy tinh, đại lượng nào không đổi?', back: 'Tần số $f$ (và màu sắc) không đổi. $v$ và $\\lambda$ đều giảm $n$ lần.' },
      { id: 'fc17', deck: 'theory', cram: false, front: 'Hiện tượng tán sắc xảy ra do nguyên nhân vật lý nào?', back: 'Do chiết suất $n$ của môi trường phụ thuộc vào bước sóng: $n_{\\text{tím}} > n_{\\text{đỏ}}$.' },
      { id: 'fc18', deck: 'theory', cram: true, front: 'Phát biểu nguyên lý Huygens?', back: 'Mọi điểm trên mặt sóng là nguồn phát sóng cầu thứ cấp; mặt sóng mới sau $\\Delta t$ là mặt bao ngoài các sóng cầu bán kính $v\\Delta t$.' },

      /* Bộ 2: Công thức cốt lõi */
      { id: 'fc19', deck: 'formula', cram: true, front: 'Định luật Gauss (điện) trong chân không và trong điện môi?', back: 'Chân không: $\\oint \\vec{E}\\cdot d\\vec{A} = Q_{\\text{trong}}/\\varepsilon_0$. Điện môi: $\\oint K\\vec{E}\\cdot d\\vec{A} = Q_{\\text{tự do}}/\\varepsilon_0$.' },
      { id: 'fc20', deck: 'formula', cram: true, front: 'Công thức $E$ của dây thẳng dài vô hạn và tấm phẳng vô hạn?', back: 'Dây: $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}$. Tấm cách điện: $E = \\dfrac{\\sigma}{2\\varepsilon_0}$. Sát mặt dẫn: $E = \\dfrac{\\sigma}{\\varepsilon_0}$.' },
      { id: 'fc21', deck: 'formula', cram: true, front: 'Công thức nạp điện và xả điện mạch RC?', back: 'Nạp: $q = C\\varepsilon(1 - e^{-t/\\tau})$, $i = \\frac{\\varepsilon}{R}e^{-t/\\tau}$. Xả: $q = Q_0e^{-t/\\tau}$, $t = \\tau\\ln(Q_0/q)$, $\\tau = RC$.' },
      { id: 'fc22', deck: 'formula', cram: true, front: 'Bán kính quỹ đạo và chu kỳ hạt tích điện bay vuông góc từ trường $\\vec{B}$?', back: '$R = \\dfrac{mv}{|q|B}$; $T = \\dfrac{2\\pi m}{|q|B}$ (không phụ thuộc $v$!).' },
      { id: 'fc23', deck: 'formula', cram: true, front: 'Công thức bộ lọc vận tốc (điện từ vuông góc)?', back: '$qE = qvB \\implies v = \\dfrac{E}{B}$.' },
      { id: 'fc24', deck: 'formula', cram: true, front: 'Lực từ tác dụng lên đoạn dây dẫn thẳng dài $L$ mang dòng $I$?', back: '$\\vec{F} = I\\vec{L}\\times\\vec{B}$; độ lớn $F = BIL\\sin\\theta$.' },
      { id: 'fc25', deck: 'formula', cram: true, front: 'Từ trường của 1 điện tích điểm $q$ chuyển động với vận tốc $v$?', back: '$B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{|q|v\\sin\\varphi}{r^2}$, hướng theo $q\\vec{v}\\times\\hat{r}$.' },
      { id: 'fc26', deck: 'formula', cram: true, front: 'Từ trường của dây dẫn thẳng dài vô hạn & lực giữa 2 dây song song?', back: '$B = \\dfrac{\\mu_0 I}{2\\pi r}$; $\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ (cùng chiều hút, ngược chiều đẩy).' },
      { id: 'fc27', deck: 'formula', cram: true, front: 'Từ trường tại tâm và trên trục vòng dây tròn bán kính $a$ ($N$ vòng)?', back: 'Tâm: $B = \\dfrac{\\mu_0 NI}{2a}$. Trục: $B = \\dfrac{\\mu_0 NI a^2}{2(x^2 + a^2)^{3/2}}$.' },
      { id: 'fc28', deck: 'formula', cram: true, front: 'Công thức khoảng vân Young và vị trí vân sáng/tối?', back: '$i = \\dfrac{\\lambda R}{d}$; Sáng: $y_m = m\\dfrac{\\lambda R}{d}$; Tối: $y_m = (m+\\frac{1}{2})\\dfrac{\\lambda R}{d}$.' },
      { id: 'fc29', deck: 'formula', cram: true, front: 'Công thức cường độ vân giao thoa 2 nguồn cùng biên độ?', back: '$I = I_0\\cos^2\\left(\\dfrac{\\varphi}{2}\\right)$ với $\\varphi = \\dfrac{2\\pi\\Delta r}{\\lambda} = \\dfrac{2\\pi dy}{\\lambda R}$. Nhớ bật **RAD**!' },
      { id: 'fc30', deck: 'formula', cram: true, front: 'Điều kiện bản mỏng khi có ĐÚNG 1 LẦN đổi pha $\\pi$?', back: 'Sáng: $2nt = (m+\\frac{1}{2})\\lambda_0$. Tối: $2nt = m\\lambda_0$. (Ngược lại nếu 0 hoặc 2 lần đổi pha).' },
      { id: 'fc31', deck: 'formula', cram: false, front: 'Mô-men xoắn & thế năng lưỡng cực điện trong điện trường đều?', back: '$\\tau = pE\\sin\\varphi$; $U = -pE\\cos\\varphi$ ($\\varphi = 0^\\circ$ bền nhất).' },
      { id: 'fc32', deck: 'formula', cram: false, front: 'Công thức năng lượng tụ điện & mật độ năng lượng điện trường?', back: '$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$; $u_E = \\frac{1}{2}K\\varepsilon_0 E^2$.' },
      { id: 'fc33', deck: 'formula', cram: false, front: 'Công thức tỉ số $I_{\\max}/I_{\\min}$ khi 2 nguồn khác biên độ?', back: '$\\dfrac{I_{\\max}}{I_{\\min}} = \\left(\\dfrac{A_1+A_2}{A_1-A_2}\\right)^2 = \\left(\\dfrac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2$.' },
      { id: 'fc34', deck: 'formula', cram: true, front: 'Khoảng cách giữa 2 vân liên tiếp của nêm không khí góc nhỏ $\\alpha$?', back: '$\\Delta x = \\dfrac{\\lambda_0}{2\\alpha}$; bề dày $t = \\alpha x$. Vân tại mép tiếp xúc là vân tối.' },

      /* Bộ 3: Giá trị hằng số & quy ước nhanh (Cram) */
      { id: 'fc35', deck: 'cram', cram: true, front: 'Giá trị $k = 1/(4\\pi\\varepsilon_0)$ và $\\mu_0/(4\\pi)$?', back: '$k \\approx 8{,}988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$; $\\mu_0/(4\\pi) = 10^{-7}\\text{ T}\\cdot\\text{m/A}$.' },
      { id: 'fc36', deck: 'cram', cram: true, front: 'Giá trị điện tích $e$, khối lượng $m_e$ và $m_p$?', back: '$e = 1{,}602\\times 10^{-19}\\text{ C}$; $m_e = 9{,}11\\times 10^{-31}\\text{ kg}$; $m_p = 1{,}67\\times 10^{-27}\\text{ kg}$.' },
      { id: 'fc37', deck: 'cram', cram: true, front: 'Khi nào phản xạ bị đổi pha $\\pi$ ($\\lambda_0/2$)?', back: 'Khi ánh sáng đi từ môi trường chiết suất NHỎ gặp mặt phân cách chiết suất LỚN ($n_1 < n_2$).' },
      { id: 'fc38', deck: 'cram', cram: true, front: 'Quy ước dấu khi đi vòng Kirchhoff?', back: 'Qua nguồn từ $(-)$ sang $(+)$: $+\\mathcal{E}$. Qua điện trở cùng chiều dòng giả định: $-IR$ (ngược chiều: $+IR$).' },
      { id: 'fc39', deck: 'cram', cram: true, front: 'Khi nào bấm máy tính DEG, khi nào bấm RAD?', back: 'Góc hình học ($\\theta = 30^\\circ, 60^\\circ$): **DEG**. Pha giao thoa ($\\varphi = 2\\pi\\Delta r/\\lambda$) hoặc góc nêm $\\alpha$: **RAD**.' },
      { id: 'fc40', deck: 'cram', cram: true, front: 'Kiểm tra bậc độ lớn nhanh cho $E$, $B$, $\\lambda$, $i$?', back: '$\\lambda \\sim 10^{-7}\\text{ m}$ (400–700 nm); $i \\sim 10^{-3}\\text{ m}$ (mm); $B_{\\text{dây}} \\sim 10^{-5}\\text{ T}$; $t_{\\text{màng}} \\sim 100\\text{ nm}$.' }
    ]
  };
})();
