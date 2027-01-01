/* =========================================================
   VLDC2 · Không gian Ôn Trọng Tâm / Cấp Bách (Cram Mode)
   ========================================================= */
(function () {
  'use strict';
  const r = String.raw;
  const D = window.VLDC2_DATA = window.VLDC2_DATA || {};

  D.cram = {
    plans: [
      {
        id: 'p24',
        title: 'Gói 24 Giờ — Cứu nguy khẩn cấp',
        target: 'Mục tiêu: 6,5 – 7,5 điểm',
        desc: 'Đánh thẳng vào các phần ngắn, công thức ít biến thể và chiếm điểm lớn nhất trên mỗi giờ học.',
        blocks: [
          { time: 'Giờ 1–6', title: 'Ăn trọn 3đ Quang học (ROI cao nhất)', detail: 'Học 14.2 (Young), 14.3 (Cường độ $I = I_0\\cos^2(\\varphi/2)$), 14.4 (Bản mỏng đổi pha $\\pi$ + nêm không khí). Làm 1 bài mỗi dạng.' },
          { time: 'Giờ 7–12', title: 'Khung mẫu 10 câu Lý thuyết xác suất cao nhất', detail: 'Tập trung cụm Chương 9 (Faraday, Lenz, Suất điện động chuyển động, Điện trường cảm ứng, Dòng điện dịch & 4 PT Maxwell) + Sóng điện từ + Lưỡng cực + Đẳng thế + Huygens.' },
          { time: 'Giờ 13–21', title: '5 dạng Điện–Từ dễ ăn điểm nhất (mục tiêu 2,5–3,5đ/4đ)', detail: '1) Gauss đối xứng cầu/trụ · 2) Hạt trong từ trường ($R = mv/qB$) · 3) $B$ dây thẳng & vòng dây tròn · 4) Kirchhoff 2 vòng · 5) Mạch RC nạp/xả.' },
          { time: 'Giờ 22–24', title: 'Làm nhanh Đề 1 + rà soát 12 bẫy', detail: 'Bấm giờ 90 phút Đề 1, tự chấm theo biểu điểm, đọc lại danh sách 12 bẫy chết người và ngủ ít nhất 5–6 tiếng.' }
        ]
      },
      {
        id: 'p48',
        title: 'Gói 48 Giờ — Tăng tốc chắc điểm',
        target: 'Mục tiêu: 7,5 – 8,5 điểm',
        desc: 'Bao phủ đủ 100% giới hạn thi, luyện thành thạo cả 12 dạng bài tập cơ bản và 2 đề thi thử.',
        blocks: [
          { time: 'Ngày 1 (Sáng)', title: 'Trọn bộ 3đ Quang + Lý thuyết Quang', detail: 'Hoàn tất dạng 10–12 + 3 câu lý thuyết 13.1, 13.4, 13.7.' },
          { time: 'Ngày 1 (Chiều–Tối)', title: '18 khung Lý thuyết tự luận', detail: 'Tự viết tay ra nháp mỗi câu 4 ý: định nghĩa → công thức → ý nghĩa → ứng dụng. Ưu tiên Chương 9 & 12.' },
          { time: 'Ngày 2 (Sáng–Chiều)', title: 'Toàn bộ 9 dạng Điện–Từ', detail: 'Mỗi dạng làm 1–2 bài mẫu chuẩn từ file tuần; bấm máy tính Casio kiểm tra đơn vị & dấu.' },
          { time: 'Ngày 2 (Tối)', title: 'Thi thử Đề 1 & Đề 2 + vá lỗ hổng', detail: 'Tự chấm nghiêm túc, ghi lại 5 lỗi sai dễ mắc nhất để đọc sáng hôm sau.' }
        ]
      },
      {
        id: 'p72',
        title: 'Gói 72 Giờ — Toàn diện & Phân loại',
        target: 'Mục tiêu: 8,5 – 9,5+ điểm',
        desc: 'Ôn đủ sâu để xử lý cả câu hỏi phân loại (vỏ cầu đồng tâm, nêm không khí, cường độ khác biên độ, điện môi).',
        blocks: [
          { time: 'Ngày 1', title: 'Quang học + Tĩnh điện (Gauss, Điện trường, Điện môi)', detail: 'Làm kỹ cả bài nâng cao trong `tuan 1.pdf` và `tuan 11.pdf`.' },
          { time: 'Ngày 2', title: 'Mạch điện (Kirchhoff, RC) + Từ trường + Trọn cụm Chương 9 & 12', detail: 'Ôn sâu tích hợp: từ thông → Faraday/Lenz → Maxwell → tốc độ ánh sáng.' },
          { time: 'Ngày 3', title: '3 Đề thi thử + Flashcards Cram Mode', detail: 'Chấm điểm cả 3 đề, lọc toàn bộ thẻ Flashcard chưa thuộc cho đến khi về 0.' }
        ]
      }
    ],

    topTheory: [
      { title: 'Định luật Faraday (9.2)', points: ['Phát biểu: $\\varepsilon$ tỉ lệ tốc độ biến thiên từ thông.', 'Biểu thức: $\\varepsilon = -N\\,d\\Phi_B/dt$ (đơn vị V).', 'Dấu (−) thể hiện chiều Lenz.'] },
      { title: 'Định luật Lenz (9.3)', points: ['Từ trường cảm ứng $\\vec{B}_c$ chống lại SỰ BIẾN THIÊN của $\\Phi_B$.', '$\\Phi_B$ tăng → $\\vec{B}_c$ ngược $\\vec{B}_0$; giảm → cùng $\\vec{B}_0$.', 'Hệ quả của định luật bảo toàn năng lượng.'] },
      { title: 'Dòng điện dịch & Maxwell (9.7)', points: ['Khắc phục mâu thuẫn Ampère giữa hai bản tụ.', '$i_D = \\varepsilon_0\\,d\\Phi_E/dt$; $\\oint\\vec{B}\\cdot d\\vec{l} = \\mu_0(I_C + i_D)$.', 'Viết đủ 4 phương trình Maxwell dạng tích phân.'] },
      { title: 'Sóng điện từ & tốc độ ánh sáng (12.1–12.2)', points: ['Sóng ngang: $\\vec{E}\\perp\\vec{B}\\perp\\vec{v}$, chiều $\\vec{E}\\times\\vec{B}$.', '$\\vec{E}$ và $\\vec{B}$ cùng pha, $E = cB$.', '$c = 1/\\sqrt{\\varepsilon_0\\mu_0} \\approx 3\\times 10^8\\text{ m/s}$.'] },
      { title: 'Điện trường cảm ứng (9.5)', points: ['Sinh bởi từ trường biến thiên.', '$\\oint\\vec{E}\\cdot d\\vec{l} = -d\\Phi_B/dt \\ne 0$.', 'Đường sức khép kín, không bảo toàn, không có điện thế $V$.'] },
      { title: 'Bề mặt đẳng thế (3.4)', points: ['Tập hợp điểm cùng $V$; công dịch chuyển $W = 0$.', 'Đường sức $\\vec{E}\\perp$ mặt đẳng thế, hướng về $V$ giảm.', 'Vật dẫn cân bằng là 1 khối đẳng thế ($E_{\\text{trong}}=0$).'] },
      { title: 'Lưỡng cực điện (1.7)', points: ['$\\vec{p} = q\\vec{d}$ hướng từ $-q$ sang $+q$.', 'Trong $E$ đều: $\\vec{F}=0$, $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$.', '$U = -pE\\cos\\varphi$ (bền nhất khi $\\varphi = 0^\\circ$).'] },
      { title: 'Nguyên lý Huygens (13.7)', points: ['Mỗi điểm trên mặt sóng là nguồn sóng cầu thứ cấp.', 'Mặt sóng mới sau $\\Delta t$ là mặt bao bán kính $v\\Delta t$.', 'Chứng minh được phản xạ và Snell $\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2}$.'] }
    ],

    coreFormulas: [
      { label: 'Quang · Khe Young', tex: r`\(i = \dfrac{\lambda R}{d};\quad y_{\text{sáng}} = mi;\quad y_{\text{tối}} = \left(m+\tfrac12\right)i\)` },
      { label: 'Quang · Cường độ', tex: r`\(I = I_0\cos^2\left(\dfrac{\varphi}{2}\right);\quad \varphi = \dfrac{2\pi\Delta r}{\lambda}\)` },
      { label: 'Quang · Bản mỏng', tex: r`\(1\text{ đổi pha}:\ 2nt = \begin{cases}(m+\tfrac12)\lambda_0 & \text{sáng}\\ m\lambda_0 & \text{tối}\end{cases}\)` },
      { label: 'Quang · Nêm KK', tex: r`\(\Delta x = \dfrac{\lambda_0}{2\alpha};\quad t = \alpha x\)` },
      { label: 'Điện · Gauss', tex: r`\(E_{\text{cầu}} = k\dfrac{Q}{r^2};\ E_{\text{dây}} = \dfrac{\lambda}{2\pi\varepsilon_0 r};\ E_{\text{tấm}} = \dfrac{\sigma}{2\varepsilon_0}\)` },
      { label: 'Mạch · RC', tex: r`\(\tau = RC;\ \text{Nạp: } C\varepsilon(1-e^{-t/\tau});\ \text{Xả: } Q_0e^{-t/\tau}\)` },
      { label: 'Từ · Hạt & Dây', tex: r`\(R = \dfrac{mv}{|q|B};\quad v = \dfrac{E}{B};\quad F = BIL\sin\theta\)` },
      { label: 'Từ · Nguồn B', tex: r`\(B_{\text{dây}} = \dfrac{\mu_0 I}{2\pi r};\quad B_{\text{tâm vòng}} = \dfrac{\mu_0 NI}{2a}\)` }
    ],

    traps: [
      { num: 1, title: 'Quên đổi pha π trong bản mỏng', fix: 'Luôn kiểm tra cả 2 mặt phản xạ: n₁ < n₂ thì +λ₀/2. Đếm tổng số lần đổi pha: 1 lần (lẻ) → sáng là (m+½)λ₀; 0 hoặc 2 lần (chẵn) → sáng là mλ₀.' },
      { num: 2, title: 'Dùng λ trong màng ở vế phải bản mỏng', fix: 'Công thức chuẩn đã nhân sẵn n ở vế trái (2nt) nên vế phải BẮT BUỘC dùng λ₀ trong chân không!' },
      { num: 3, title: 'Để máy tính ở DEG khi tính cos²(φ/2)', fix: 'Khi φ chứa π (rad), phải bật RAD! Nếu tính sinθ với góc độ (30°, 60°), phải bật DEG.' },
      { num: 4, title: 'Nhầm bậc vân tối thứ k với giá trị m', fix: 'Vân tối thứ 1 ứng m = 0 (Δr = ½λ). Vân tối thứ k ứng Δr = (k − ½)λ (m = k − 1).' },
      { num: 5, title: 'Lấy góc với mặt phẳng thay vì pháp tuyến', fix: 'Trong Φ_E = EA cosφ và Φ_B = BA cosφ, góc φ LUÔN hợp với vectơ pháp tuyến n (φ = 90° − α).' },
      { num: 6, title: 'Quên dấu trừ với electron / điện tích âm', fix: 'Với q < 0: lực điện ngược chiều E, lực từ F = qv × B đảo chiều so với quy tắc bàn tay phải.' },
      { num: 7, title: 'Nhầm điện tích bên trong mặt Gauss', fix: 'Chỉ cộng đại số điện tích NẰM BÊN TRONG mặt Gauss. Với vật dẫn cân bằng, E bên trong luôn bằng 0.' },
      { num: 8, title: 'Hoảng sợ khi giải Kirchhoff ra I < 0', fix: 'I âm không hề sai! Nó chỉ báo chiều dòng thực tế ngược lại chiều mũi tên bạn giả định ban đầu. Ghi kết luận độ lớn và chiều thực.' },
      { num: 9, title: 'Nhầm công thức nạp và xả mạch RC', fix: 'Nạp tăng dần từ 0 lên Cε nên có (1 − e^(−t/τ)). Xả giảm dần về 0 nên chỉ có e^(−t/τ).' },
      { num: 10, title: 'Quên đổi đơn vị cm, mm, nm, μC, nC, mT', fix: 'Trước khi bấm máy, quy tất cả về SI chuẩn: m, C, T, s, Ω, F. Đặc biệt: 1 nm = 10⁻⁹ m, 1 μF = 10⁻⁶ F.' },
      { num: 11, title: 'Nhầm bán kính vòng dây a với khoảng cách x', fix: 'Tại tâm vòng: x = 0 → B = μ₀NI/(2a). Trên trục: mẫu số là (x² + a²)^(3/2), không quên số mũ 3/2!' },
      { num: 12, title: 'Trả lời Lenz là “ngược chiều B₀”', fix: 'SAI! Đúng phải là: chống lại SỰ BIẾN THIÊN của từ thông. Khi B₀ giảm thì B_c CÙNG chiều B₀.' }
    ],

    checklist: [
      { id: 'c1', text: 'Kiểm tra máy tính Casio: pin đủ, chuyển sẵn chế độ DEG/RAD biết cách đổi nhanh.' },
      { id: 'c2', text: 'Nhẩm lại 4 phương trình Maxwell dạng tích phân & c = 1/√(ε₀μ₀).' },
      { id: 'c3', text: 'Nhẩm lại 3 công thức Gauss (cầu, dây thẳng, tấm phẳng) và hằng số k, ε₀, μ₀.' },
      { id: 'c4', text: 'Nhẩm lại bảng đổi pha bản mỏng (1 lần vs 0/2 lần) + khoảng vân Young i = λR/d.' },
      { id: 'c5', text: 'Nhẩm lại công thức mạch RC (τ = RC, nạp 1−e^(−t/τ), xả e^(−t/τ)).' },
      { id: 'c6', text: 'Nhẩm lại 4 công thức từ trường: R = mv/(qB), F = BIL sinθ, B_dây = μ₀I/(2πr), B_vòng = μ₀NI/(2a).' },
      { id: 'c7', text: 'Xem lại 3 lỗi sai cá nhân từng mắc nhiều nhất trong sổ lỗi sai.' },
      { id: 'c8', text: 'Phân bổ thời gian trong phòng thi: 25′ Lý thuyết (3đ) → 25′ Quang (3đ) → 35′ Điện–Từ (4đ) → 5′ soát đơn vị & đóng khung đáp số.' }
    ]
  };
})();
