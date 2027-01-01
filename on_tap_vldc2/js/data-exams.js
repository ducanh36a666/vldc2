/* =========================================================
   VLDC2 · 3 Đề thi thử tự luận 90 phút (3đ Lý thuyết + 4đ Điện–Từ + 3đ Quang)
   ========================================================= */
(function () {
  'use strict';
  const r = String.raw;
  const D = window.VLDC2_DATA = window.VLDC2_DATA || {};

  D.exams = [
    {
      id: 'exam1',
      title: 'Đề 1 — Cơ bản (Nắm chắc 7–8đ)',
      level: 'Cơ bản',
      duration: 90,
      featured: false,
      desc: 'Tập trung các câu lý thuyết cốt lõi nhất (Faraday/Lenz, đẳng thế, Huygens) và các bài tập chuẩn công thức gốc để rèn tốc độ & độ chính xác.',
      sections: [
        {
          title: 'PHẦN I · LÝ THUYẾT (3,0 điểm)',
          points: '3,0đ',
          questions: [
            {
              id: 'e1q1',
              title: 'Câu 1 (1,0đ) — Định luật Faraday & Định luật Lenz',
              text: r`Phát biểu và viết biểu thức định luật Faraday về cảm ứng điện từ (cho cuộn $N$ vòng dây). Giải thích ý nghĩa dấu trừ (−) và phát biểu định luật Lenz.`,
              rubric: [
                { id: 'e1q1r1', text: 'Phát biểu đúng Faraday & viết $\\varepsilon = -N\\,d\\Phi_B/dt$ kèm đơn vị (V, Wb, s).', pts: 0.5 },
                { id: 'e1q1r2', text: 'Phát biểu đúng Lenz: từ trường cảm ứng chống lại SỰ BIẾN THIÊN từ thông ban đầu.', pts: 0.25 },
                { id: 'e1q1r3', text: 'Nêu được ý nghĩa bảo toàn năng lượng (dấu − thể hiện Lenz).', pts: 0.25 }
              ],
              answer: r`Faraday: Suất điện động cảm ứng trong mạch kín tỉ lệ với tốc độ biến thiên từ thông qua mạch: $\varepsilon = -N\dfrac{d\Phi_B}{dt}$ (V). Dấu (−) biểu thị định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra chống lại sự biến thiên của từ thông ban đầu. Khi $\Phi_B$ tăng thì $\vec{B}_c \uparrow\downarrow \vec{B}_0$; khi $\Phi_B$ giảm thì $\vec{B}_c \uparrow\uparrow \vec{B}_0$. Định luật Lenz là hệ quả của bảo toàn năng lượng.`
            },
            {
              id: 'e1q2',
              title: 'Câu 2 (1,0đ) — Bề mặt đẳng thế',
              text: r`Định nghĩa bề mặt đẳng thế. Chứng minh đường sức điện trường luôn vuông góc với mặt đẳng thế và nêu tính chất điện thế của vật dẫn cân bằng tĩnh điện.`,
              rubric: [
                { id: 'e1q2r1', text: 'Định nghĩa đúng $V = \\text{const}$ và công $W_{AB} = q(V_A - V_B) = 0$.', pts: 0.5 },
                { id: 'e1q2r2', text: 'Chứng minh $dV = -\\vec{E}\\cdot d\\vec{l} = 0 \\implies \\vec{E}\\perp d\\vec{l}$.', pts: 0.25 },
                { id: 'e1q2r3', text: 'Kết luận vật dẫn cân bằng là 1 khối đẳng thế ($E_{\\text{trong}}=0$).', pts: 0.25 }
              ],
              answer: r`Mặt đẳng thế là tập hợp các điểm có cùng điện thế $V = \text{const}$. Dịch chuyển điện tích $q$ trên mặt đẳng thế có công $W = q(V_A - V_B) = 0$. Với dịch chuyển nhỏ $d\vec{l}$ nằm trên mặt đẳng thế: $dV = -\vec{E}\cdot d\vec{l} = 0 \implies \vec{E}\perp d\vec{l}$ (đường sức vuông góc mặt đẳng thế và hướng về nơi $V$ giảm). Trong vật dẫn cân bằng tĩnh điện, $\vec{E} = 0$ nên toàn bộ vật dẫn là một khối đẳng thế.`
            },
            {
              id: 'e1q3',
              title: 'Câu 3 (1,0đ) — Nguyên lý Huygens',
              text: r`Phát biểu nguyên lý Huygens. Viết hệ thức rút ra cho định luật khúc xạ ánh sáng (Snell) khi ánh sáng truyền từ môi trường 1 sang môi trường 2.`,
              rubric: [
                { id: 'e1q3r1', text: 'Phát biểu đầy đủ: nguồn sóng cầu thứ cấp + mặt bao ngoài sau $\\Delta t$.', pts: 0.5 },
                { id: 'e1q3r2', text: 'Nêu bán kính $r = v\\Delta t$ và tia sáng vuông góc mặt sóng.', pts: 0.25 },
                { id: 'e1q3r3', text: 'Viết đúng $\\dfrac{\\sin\\theta_1}{\\sin\\theta_2} = \\dfrac{v_1}{v_2} = \\dfrac{n_2}{n_1}$.', pts: 0.25 }
              ],
              answer: r`Mỗi điểm trên một mặt sóng tại thời điểm $t$ được coi là một nguồn phát sóng cầu thứ cấp có cùng tần số và tốc độ truyền với sóng ban đầu. Mặt sóng ở thời điểm $t + \Delta t$ là mặt bao ngoài tiếp xúc tất cả các mặt sóng cầu thứ cấp bán kính $r = v\Delta t$. Áp dụng cho mặt sóng phẳng qua mặt phân cách hai môi trường thu được $\dfrac{\sin\theta_1}{\sin\theta_2} = \dfrac{v_1}{v_2} = \dfrac{n_2}{n_1}$.`
            }
          ]
        },
        {
          title: 'PHẦN II · BÀI TẬP ĐIỆN & TỪ (4,0 điểm)',
          points: '4,0đ',
          questions: [
            {
              id: 'e1q4',
              title: 'Câu 4 (1,5đ) — Định luật Gauss (Quả cầu dẫn đặc)',
              text: r`Một quả cầu kim loại đặc bán kính $R = 0{,}45\text{ m}$ mang điện tích $Q = 0{,}25\text{ nC}$. Áp dụng định luật Gauss tìm $E$ tại $r = 0{,}30\text{ m}$ và $r = 0{,}60\text{ m}$.`,
              rubric: [
                { id: 'e1q4r1', text: 'Chọn mặt cầu Gauss đồng tâm & viết $\\oint \\vec{E}\\cdot d\\vec{A} = Q_{\\text{trong}}/\\varepsilon_0$.', pts: 0.5 },
                { id: 'e1q4r2', text: 'Đúng $E(0{,}30\\text{ m}) = 0$ (giải thích $Q_{\\text{trong}}=0$).', pts: 0.5 },
                { id: 'e1q4r3', text: 'Đúng $E(0{,}60\\text{ m}) = 6{,}24\\text{ N/C}$ (đúng đơn vị).', pts: 0.5 }
              ],
              answer: r`Với $r = 0{,}30\text{ m} < R$: điện tích chỉ nằm trên bề mặt ngoài vật dẫn nên $Q_{\text{trong}} = 0 \implies E = 0$. Với $r = 0{,}60\text{ m} > R$: $E\cdot 4\pi r^2 = Q/\varepsilon_0 \implies E = kQ/r^2 = 8{,}988\times 10^9\cdot 0{,}25\times 10^{-9}/0{,}60^2 = 6{,}24\text{ N/C}$ (hướng ra ngoài).`
            },
            {
              id: 'e1q5',
              title: 'Câu 5 (1,5đ) — Mạch RC nạp điện',
              text: r`Mạch RC gồm $\mathcal{E} = 12\text{ V}$, $R = 2{,}0\text{ k}\Omega$, $C = 50\ \mu\text{F}$ ban đầu chưa tích điện. Tính: (a) $\tau$ và $Q_{\max}$; (b) $q$ và $i$ tại $t = 0{,}050\text{ s}$.`,
              rubric: [
                { id: 'e1q5r1', text: 'Đúng $\\tau = 0{,}10\\text{ s}$ và $Q_{\\max} = 600\\ \\mu\\text{C}$.', pts: 0.5 },
                { id: 'e1q5r2', text: 'Viết đúng công thức nạp & tính $q = 236{,}1\\ \\mu\\text{C}$.', pts: 0.5 },
                { id: 'e1q5r3', text: 'Tính đúng $i = 3{,}64\\text{ mA}$.', pts: 0.5 }
              ],
              answer: r`(a) $\tau = RC = 0{,}10\text{ s}$; $Q_{\max} = C\mathcal{E} = 600\ \mu\text{C}$. (b) $q(0{,}05) = 600(1 - e^{-0{,}5}) \approx 236{,}1\ \mu\text{C}$; $i(0{,}05) = (12/2000)e^{-0{,}5} \approx 3{,}64\text{ mA}$.`
            },
            {
              id: 'e1q6',
              title: 'Câu 6 (1,0đ) — Hạt tích điện trong từ trường',
              text: r`Một electron bay vuông góc vào từ trường đều $B = 0{,}050\text{ T}$ với $v = 1{,}41\times 10^6\text{ m/s}$. Tính bán kính quỹ đạo $R$ và chu kỳ $T$.`,
              rubric: [
                { id: 'e1q6r1', text: 'Viết đúng $R = mv/(|q|B) = 0{,}160\\text{ mm}$.', pts: 0.5 },
                { id: 'e1q6r2', text: 'Viết đúng $T = 2\\pi m/(|q|B) = 0{,}715\\text{ ns}$.', pts: 0.5 }
              ],
              answer: r`$R = \dfrac{m_e v}{eB} = 1{,}60\times 10^{-4}\text{ m} = 0{,}160\text{ mm}$; $T = \dfrac{2\pi m_e}{eB} = 7{,}15\times 10^{-10}\text{ s} = 0{,}715\text{ ns}$.`
            }
          ]
        },
        {
          title: 'PHẦN III · BÀI TẬP QUANG HỌC (3,0 điểm)',
          points: '3,0đ',
          questions: [
            {
              id: 'e1q7',
              title: 'Câu 7 (2,0đ) — Giao thoa khe Young',
              text: r`Hai khe Young cách nhau $d = 0{,}450\text{ mm}$, màn cách $R = 75{,}0\text{ cm}$, bước sóng $\lambda = 600\text{ nm}$. Tính: (a) khoảng vân $i$; (b) vị trí vân sáng bậc 3; (c) vị trí vân tối thứ 3.`,
              rubric: [
                { id: 'e1q7r1', text: 'Tính đúng $i = \\lambda R/d = 1{,}00\\text{ mm}$.', pts: 0.75 },
                { id: 'e1q7r2', text: 'Tính đúng $y_{\\text{sáng},3} = 3{,}00\\text{ mm}$.', pts: 0.5 },
                { id: 'e1q7r3', text: 'Tính đúng $y_{\\text{tối},3} = 2{,}50\\text{ mm}$.', pts: 0.75 }
              ],
              answer: r`(a) $i = \lambda R/d = 1{,}00\text{ mm}$; (b) $y_{\text{sáng},3} = 3i = 3{,}00\text{ mm}$; (c) $y_{\text{tối},3} = 2{,}5i = 2{,}50\text{ mm}$.`
            },
            {
              id: 'e1q8',
              title: 'Câu 8 (1,0đ) — Cường độ trong vân giao thoa',
              text: r`Tại điểm $M$ trong hệ vân trên có hiệu quang trình $\Delta r = \lambda/3$. Tính độ lệch pha $\varphi$ và tỉ số $I_M/I_0$.`,
              rubric: [
                { id: 'e1q8r1', text: 'Đúng $\\varphi = 2\\pi/3\\text{ rad}$.', pts: 0.5 },
                { id: 'e1q8r2', text: 'Đúng $I_M/I_0 = \\cos^2(\\pi/3) = 0{,}25$.', pts: 0.5 }
              ],
              answer: r`$\varphi = \dfrac{2\pi\Delta r}{\lambda} = \dfrac{2\pi}{3}\text{ rad}$; $\dfrac{I_M}{I_0} = \cos^2\left(\dfrac{\varphi}{2}\right) = \cos^2\left(\dfrac{\pi}{3}\right) = 0{,}25$.`
            }
          ]
        }
      ]
    },

    {
      id: 'exam2',
      title: 'Đề 2 — Chuẩn đề thi thật',
      level: 'Chuẩn thi',
      duration: 90,
      featured: true,
      desc: 'Cân bằng hoàn hảo giữa lý thuyết Maxwell/Lưỡng cực/Tán sắc, bài tập Điện–Từ thực chiến (Kirchhoff, dây thẳng & vòng dây) và bản mỏng chống phản xạ.',
      sections: [
        {
          title: 'PHẦN I · LÝ THUYẾT (3,0 điểm)',
          points: '3,0đ',
          questions: [
            {
              id: 'e2q1',
              title: 'Câu 1 (1,0đ) — Dòng điện dịch & 4 phương trình Maxwell',
              text: r`Giải thích vì sao Maxwell phải đưa ra khái niệm dòng điện dịch $i_D$. Viết biểu thức $i_D$ và hệ 4 phương trình Maxwell dạng tích phân trong chân không.`,
              rubric: [
                { id: 'e2q1r1', text: 'Nêu được mâu thuẫn định luật Ampère giữa 2 bản tụ điện khi nạp.', pts: 0.25 },
                { id: 'e2q1r2', text: 'Viết đúng $i_D = \\varepsilon_0\\,d\\Phi_E/dt$.', pts: 0.25 },
                { id: 'e2q1r3', text: 'Viết đúng cả 4 phương trình Maxwell dạng tích phân.', pts: 0.5 }
              ],
              answer: r`Khi nạp tụ, chọn mặt phẳng cắt dây dẫn có $I_C \ne 0$, chọn mặt cong luồn giữa hai bản tụ thì $I_C = 0$ (mâu thuẫn Ampère). Maxwell bổ sung dòng điện dịch $i_D = \varepsilon_0\dfrac{d\Phi_E}{dt}$. Hệ 4 phương trình: (1) $\oint\vec{E}\cdot d\vec{A}=Q/\varepsilon_0$; (2) $\oint\vec{B}\cdot d\vec{A}=0$; (3) $\oint\vec{E}\cdot d\vec{l}=-d\Phi_B/dt$; (4) $\oint\vec{B}\cdot d\vec{l}=\mu_0(I_C+\varepsilon_0\,d\Phi_E/dt)$.`
            },
            {
              id: 'e2q2',
              title: 'Câu 2 (1,0đ) — Lưỡng cực điện',
              text: r`Định nghĩa mô-men lưỡng cực điện $\vec{p}$. Viết biểu thức mô-men xoắn $\vec{\tau}$ và thế năng $U$ của lưỡng cực trong điện trường đều $\vec{E}$, nêu trạng thái cân bằng bền.`,
              rubric: [
                { id: 'e2q2r1', text: 'Đúng $\\vec{p} = q\\vec{d}$ (C·m), hướng từ $-q$ sang $+q$.', pts: 0.25 },
                { id: 'e2q2r2', text: 'Đúng $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$ và $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\varphi$.', pts: 0.5 },
                { id: 'e2q2r3', text: 'Cân bằng bền khi $\\vec{p}\\parallel\\vec{E}$ ($\\varphi = 0^\\circ$, $U_{\\min}=-pE$).', pts: 0.25 }
              ],
              answer: r`Lưỡng cực gồm $+q$ và $-q$ cách nhau $d$; $\vec{p} = q\vec{d}$ hướng từ $-q$ sang $+q$ (đơn vị C·m). Trong $\vec{E}$ đều: tổng lực bằng 0, mô-men xoắn $\vec{\tau} = \vec{p}\times\vec{E}$ ($\tau = pE\sin\varphi$), thế năng $U = -pE\cos\varphi$. Cân bằng bền khi $\varphi = 0^\circ$ ($\vec{p}\parallel\vec{E}$, $U_{\min} = -pE$).`
            },
            {
              id: 'e2q3',
              title: 'Câu 3 (1,0đ) — Tán sắc ánh sáng',
              text: r`Định nghĩa hiện tượng tán sắc ánh sáng. Giải thích vì sao khi chiếu ánh sáng trắng qua lăng kính thủy tinh thì tia tím bị lệch nhiều hơn tia đỏ.`,
              rubric: [
                { id: 'e2q3r1', text: 'Định nghĩa $n = n(\\lambda)$, tốc độ $v = c/n$ phụ thuộc bước sóng.', pts: 0.5 },
                { id: 'e2q3r2', text: 'Nêu $n_{\\text{tím}} > n_{\\text{đỏ}}$ và liên hệ định luật Snell.', pts: 0.5 }
              ],
              answer: r`Tán sắc là hiện tượng chiết suất của môi trường trong suốt phụ thuộc vào bước sóng ánh sáng ($n = n(\lambda)$). Trong thủy tinh: $n_{\text{tím}} > n_{\text{đỏ}}$. Theo định luật Snell, chiết suất lớn hơn làm tia sáng bị khúc xạ lệch về đáy lăng kính mạnh hơn nên tia tím lệch nhiều nhất, tia đỏ lệch ít nhất.`
            }
          ]
        },
        {
          title: 'PHẦN II · BÀI TẬP ĐIỆN & TỪ (4,0 điểm)',
          points: '4,0đ',
          questions: [
            {
              id: 'e2q4',
              title: 'Câu 4 (1,5đ) — Chồng chất điện trường 1D',
              text: r`Cho $q_1 = +4{,}0\text{ nC}$ tại $x = 0$ và $q_2 = -6{,}0\text{ nC}$ tại $x = 0{,}40\text{ m}$. Tính: (a) $\vec{E}$ tại $x = 0{,}20\text{ m}$; (b) vị trí trên $Ox$ nơi $E = 0$.`,
              rubric: [
                { id: 'e2q4r1', text: 'Tính đúng $E_1, E_2$ cùng chiều $+x$ và $E = 2247\\text{ N/C}$.', pts: 0.75 },
                { id: 'e2q4r2', text: 'Đúng phương trình cân bằng và tọa độ $x = -1{,}78\\text{ m}$.', pts: 0.75 }
              ],
              answer: r`(a) $E_1 = 898{,}8\text{ N/C}$, $E_2 = 1348{,}2\text{ N/C}$ cùng chiều $+x \implies E = 2247\text{ N/C}$. (b) Đặt $x = -a$ ($a > 0$): $4/a^2 = 6/(a+0{,}40)^2 \implies a = 1{,}78\text{ m} \implies x = -1{,}78\text{ m}$.`
            },
            {
              id: 'e2q5',
              title: 'Câu 5 (1,5đ) — Quy tắc Kirchhoff 2 vòng',
              text: r`Cho mạch 2 vòng như Dạng 3: $\mathcal{E}_1 = 12\text{ V}$, $R_1 = 4\ \Omega$; $\mathcal{E}_2 = 6\text{ V}$, $R_2 = 2\ \Omega$; nhánh chung $R_3 = 6\ \Omega$. Tìm dòng điện qua cả 3 nhánh.`,
              rubric: [
                { id: 'e2q5r1', text: 'Viết đúng 1 PT nút + 2 PT vòng Kirchhoff.', pts: 0.75 },
                { id: 'e2q5r2', text: 'Giải đúng $I_1 = 1{,}36\\text{ A}$; $I_2 = -0{,}27\\text{ A}$; $I_3 = 1{,}09\\text{ A}$ và nêu chiều thực.', pts: 0.75 }
              ],
              answer: r`$10I_1 + 6I_2 = 12$ và $6I_1 + 8I_2 = 6 \implies I_1 = 1{,}36\text{ A}$, $I_2 = -0{,}27\text{ A}$ (ngược chiều giả định), $I_3 = 1{,}09\text{ A}$.`
            },
            {
              id: 'e2q6',
              title: 'Câu 6 (1,0đ) — Từ trường vòng dây tròn',
              text: r`Cuộn dây tròn $N = 50$ vòng, bán kính $a = 10{,}0\text{ cm}$, dòng $I = 2{,}00\text{ A}$. Tính $B$ tại tâm và trên trục cách tâm $x = 10{,}0\text{ cm}$.`,
              rubric: [
                { id: 'e2q6r1', text: 'Đúng $B_{\\text{tâm}} = 6{,}28\\times 10^{-4}\\text{ T}$.', pts: 0.5 },
                { id: 'e2q6r2', text: 'Đúng $B(x=a) = 2{,}22\\times 10^{-4}\\text{ T}$.', pts: 0.5 }
              ],
              answer: r`$B_{\text{tâm}} = \mu_0 NI/(2a) = 6{,}28\times 10^{-4}\text{ T}$; $B(a) = B_{\text{tâm}}/(2\sqrt{2}) = 2{,}22\times 10^{-4}\text{ T}$.`
            }
          ]
        },
        {
          title: 'PHẦN III · BÀI TẬP QUANG HỌC (3,0 điểm)',
          points: '3,0đ',
          questions: [
            {
              id: 'e2q7',
              title: 'Câu 7 (1,5đ) — Bản mỏng chống phản xạ',
              text: r`Phủ lớp $\text{MgF}_2$ ($n_2 = 1{,}38$) lên kính ($n_3 = 1{,}52$) trong không khí ($n_1 = 1{,}00$). Tính bề dày tối thiểu để triệt tiêu phản xạ ánh sáng $\lambda_0 = 550\text{ nm}$.`,
              rubric: [
                { id: 'e2q7r1', text: 'Xét đúng 2 lần đổi pha $\\pi$ (không đổi pha tương đối).', pts: 0.75 },
                { id: 'e2q7r2', text: 'Viết $2n_2 t = \\frac{1}{2}\\lambda_0$ và tính đúng $t_{\\min} = 99{,}6\\text{ nm}$.', pts: 0.75 }
              ],
              answer: r`Cả 2 mặt đều có $n_{\text{tới}} < n_{\text{phản xạ}}$ ⇒ 2 lần đổi pha (chẵn). Cực tiểu phản xạ: $2n_2 t = (m+\frac{1}{2})\lambda_0$. Với $m = 0$: $t_{\min} = \lambda_0/(4n_2) = 550/(4\times 1{,}38) = 99{,}6\text{ nm}$.`
            },
            {
              id: 'e2q8',
              title: 'Câu 8 (1,5đ) — Giao thoa nêm không khí',
              text: r`Hai bản kính phẳng dài $L = 9{,}00\text{ cm}$ tạo nêm không khí. Chiếu vuông góc $\lambda_0 = 589\text{ nm}$ thấy khoảng cách hai vân tối liên tiếp $\Delta x = 1{,}50\text{ mm}$. Tính góc nêm $\alpha$ và độ dày sợi dây chêm $h$.`,
              rubric: [
                { id: 'e2q8r1', text: 'Tính đúng $\\alpha = \\lambda_0/(2\\Delta x) = 1{,}96\\times 10^{-4}\\text{ rad}$.', pts: 0.75 },
                { id: 'e2q8r2', text: 'Tính đúng $h = \\alpha L = 17{,}7\\ \\mu\\text{m}$.', pts: 0.75 }
              ],
              answer: r`$\alpha = \lambda_0/(2\Delta x) = 1{,}96\times 10^{-4}\text{ rad}$; $h = \alpha L = 17{,}7\ \mu\text{m}$.`
            }
          ]
        }
      ]
    },

    {
      id: 'exam3',
      title: 'Đề 3 — Nâng cao (Phân loại 8,5–10đ)',
      level: 'Phân loại',
      duration: 90,
      featured: false,
      desc: 'Kiểm tra độ sâu toàn diện: điện môi, điện trường cảm ứng, sóng điện từ phẳng, Gauss vỏ cầu đồng tâm, từ trường điện tích chuyển động và cường độ khác biên độ.',
      sections: [
        {
          title: 'PHẦN I · LÝ THUYẾT (3,0 điểm)',
          points: '3,0đ',
          questions: [
            {
              id: 'e3q1',
              title: 'Câu 1 (1,0đ) — Điện môi & Định luật Gauss trong điện môi',
              text: r`Giải thích cơ chế phân cực làm giảm điện trường trong điện môi $K$ lần. So sánh tụ cô lập ($Q = \text{const}$) và tụ nối nguồn ($V = \text{const}$) khi chèn điện môi $K$. Viết định luật Gauss trong điện môi.`,
              rubric: [
                { id: 'e3q1r1', text: 'Giải thích phân cực & điện tích liên kết $\\sigma_i = \\sigma(1 - 1/K)$.', pts: 0.5 },
                { id: 'e3q1r2', text: 'Phân biệt đúng tụ cô lập vs tụ nối nguồn.', pts: 0.25 },
                { id: 'e3q1r3', text: 'Viết đúng $\\oint K\\vec{E}\\cdot d\\vec{A} = Q_{\\text{tự do}}/\\varepsilon_0$.', pts: 0.25 }
              ],
              answer: r`Phân tử điện môi định hướng ngược $\vec{E}_0$ tạo điện tích liên kết $\sigma_i = \sigma(1-1/K)$ làm $E = E_0/K$. Tụ cô lập: $C\uparrow K$, $E, V, U\downarrow K$. Tụ nối nguồn: $C, Q, U\uparrow K$, $E, V$ không đổi. Gauss: $\oint K\vec{E}\cdot d\vec{A} = Q_{\text{tự do trong}}/\varepsilon_0$.`
            },
            {
              id: 'e3q2',
              title: 'Câu 2 (1,0đ) — Điện trường cảm ứng & Dòng điện xoáy',
              text: r`So sánh 3 điểm khác nhau giữa điện trường tĩnh và điện trường cảm ứng. Nêu tác hại và cách khắc phục dòng điện xoáy trong lõi máy biến áp.`,
              rubric: [
                { id: 'e3q2r1', text: 'Đủ 3 ý so sánh: nguồn sinh, đường sức, tính bảo toàn/điện thế.', pts: 0.75 },
                { id: 'e3q2r2', text: 'Nêu hao phí nhiệt và giải pháp ghép lá thép mỏng cách điện.', pts: 0.25 }
              ],
              answer: r`Tĩnh điện: do điện tích đứng yên, đường sức hở, bảo toàn ($\oint\vec{E}\cdot d\vec{l}=0$, có $V$). Cảm ứng: do $dB/dt$, đường sức khép kín, không bảo toàn ($\oint\vec{E}\cdot d\vec{l}=-d\Phi_B/dt$, không có $V$). Dòng xoáy gây tỏa nhiệt hao phí trong lõi thép → ghép từ nhiều lá thép mỏng cách điện.`
            },
            {
              id: 'e3q3',
              title: 'Câu 3 (1,0đ) — Sóng điện từ phẳng & tốc độ ánh sáng',
              text: r`Nêu 3 tính chất đặc trưng của sóng điện từ phẳng trong chân không. Viết công thức tính $c$ theo $\varepsilon_0, \mu_0$. Nếu sóng truyền theo $+x$, $\vec{E}$ hướng $+y$ thì $\vec{B}$ hướng theo chiều nào?`,
              rubric: [
                { id: 'e3q3r1', text: 'Đủ 3 tính chất: sóng ngang, đồng pha, $E = cB$.', pts: 0.5 },
                { id: 'e3q3r2', text: 'Đúng $c = 1/\\sqrt{\\varepsilon_0\\mu_0}$.', pts: 0.25 },
                { id: 'e3q3r3', text: 'Đúng chiều $\\vec{B}$ theo $+z$.', pts: 0.25 }
              ],
              answer: r`Tính chất: (1) Sóng ngang $\vec{E}\perp\vec{B}\perp\vec{v}$; (2) $\vec{E}, \vec{B}$ cùng pha; (3) $E = cB$. Tốc độ: $c = 1/\sqrt{\varepsilon_0\mu_0}$. Vì $\hat{v}\parallel\vec{E}\times\vec{B}$ nên $\hat{j}\times\hat{k}=\hat{i} \implies \vec{B}$ hướng theo $+z$.`
            }
          ]
        },
        {
          title: 'PHẦN II · BÀI TẬP ĐIỆN & TỪ (4,0 điểm)',
          points: '4,0đ',
          questions: [
            {
              id: 'e3q4',
              title: 'Câu 4 (1,5đ) — Gauss hai vỏ cầu đồng tâm',
              text: r`Hai vỏ cầu mỏng đồng tâm bán kính $a = 0{,}10\text{ m}$ ($Q_1 = +4{,}0\text{ nC}$) và $b = 0{,}20\text{ m}$ ($Q_2 = -6{,}0\text{ nC}$). Tìm $\vec{E}$ tại $r = 0{,}05\text{ m}$, $0{,}15\text{ m}$ và $0{,}30\text{ m}$.`,
              rubric: [
                { id: 'e3q4r1', text: 'Đúng $E(0{,}05)=0$.', pts: 0.5 },
                { id: 'e3q4r2', text: 'Đúng $E(0{,}15)=1598\\text{ N/C}$ hướng ra.', pts: 0.5 },
                { id: 'e3q4r3', text: 'Đúng $E(0{,}30)=200\\text{ N/C}$ hướng vào.', pts: 0.5 }
              ],
              answer: r`$r = 0{,}05\text{ m}: E = 0$. $r = 0{,}15\text{ m}: E = kQ_1/r^2 = 1598\text{ N/C}$ (ra ngoài). $r = 0{,}30\text{ m}: Q_{\text{trong}} = -2{,}0\text{ nC} \implies E = 200\text{ N/C}$ (vào tâm).`
            },
            {
              id: 'e3q5',
              title: 'Câu 5 (1,5đ) — Bộ lọc vận tốc & thanh dẫn cân bằng',
              text: r`(a) Bộ lọc vận tốc có $E = 1{,}20\times 10^4\text{ V/m}$, $B = 0{,}040\text{ T}$; tính $v$ bay thẳng. (b) Thanh kim loại dài $50\text{ cm}$, nặng $750\text{ g}$, dòng $10\text{ A}$; tính $B_{\min}$ để lực từ cân bằng trọng lực.`,
              rubric: [
                { id: 'e3q5r1', text: 'Tính đúng $v = E/B = 3{,}00\\times 10^5\\text{ m/s}$.', pts: 0.75 },
                { id: 'e3q5r2', text: 'Tính đúng $B_{\\min} = mg/(IL) = 1{,}47\\text{ T}$.', pts: 0.75 }
              ],
              answer: r`(a) $v = E/B = 3{,}00\times 10^5\text{ m/s}$. (b) $B_{\min} = mg/(IL) = (0{,}750\times 9{,}80)/(10{,}0\times 0{,}500) = 1{,}47\text{ T}$.`
            },
            {
              id: 'e3q6',
              title: 'Câu 6 (1,0đ) — Từ trường của 1 electron chuyển động',
              text: r`Một electron bay theo $+x$ với $v = 0{,}100c$. Tính độ lớn và hướng $\vec{B}$ tại điểm trên trục $+y$ cách nó $2{,}0\text{ cm}$.`,
              rubric: [
                { id: 'e3q6r1', text: 'Đúng độ lớn $B = 1{,}20\\times 10^{-15}\\text{ T}$.', pts: 0.5 },
                { id: 'e3q6r2', text: 'Đúng hướng $-z$ (nhớ đảo chiều vì $q < 0$).', pts: 0.5 }
              ],
              answer: r`$B = 10^{-7}\cdot\dfrac{1{,}602\times 10^{-19}\cdot 3{,}00\times 10^7}{0{,}020^2} = 1{,}20\times 10^{-15}\text{ T}$. Vì $q < 0$, $\vec{B}$ ngược chiều $\vec{v}\times\hat{r}$ ⇒ hướng $-z$.`
            }
          ]
        },
        {
          title: 'PHẦN III · BÀI TẬP QUANG HỌC (3,0 điểm)',
          points: '3,0đ',
          questions: [
            {
              id: 'e3q7',
              title: 'Câu 7 (1,5đ) — Giao thoa khác biên độ',
              text: r`Hai nguồn kết hợp có cường độ riêng lẻ thỏa $I_1 = 4I_2$. Tìm tỉ số $I_{\max}/I_{\min}$ trong hệ vân giao thoa.`,
              rubric: [
                { id: 'e3q7r1', text: 'Suy đúng $A_1/A_2 = \\sqrt{I_1/I_2} = 2$.', pts: 0.75 },
                { id: 'e3q7r2', text: 'Tính đúng $I_{\\max}/I_{\\min} = ((2+1)/(2-1))^2 = 9$.', pts: 0.75 }
              ],
              answer: r`$\dfrac{I_{\max}}{I_{\min}} = \left(\dfrac{A_1+A_2}{A_1-A_2}\right)^2 = \left(\dfrac{2+1}{2-1}\right)^2 = 9$.`
            },
            {
              id: 'e3q8',
              title: 'Câu 8 (1,5đ) — Màng xà phòng phản xạ mạnh nhất',
              text: r`Màng xà phòng ($n_2 = 1{,}33$) nằm trong không khí, chiếu vuông góc $\lambda_0 = 540\text{ nm}$. Tính bề dày tối thiểu để màng sáng nhất.`,
              rubric: [
                { id: 'e3q8r1', text: 'Xét đúng 1 lần đổi pha $\\pi$ (mặt trước).', pts: 0.75 },
                { id: 'e3q8r2', text: 'Viết $2n_2 t = \\frac{1}{2}\\lambda_0$ và tính đúng $t_{\\min} = 101{,}5\\text{ nm}$.', pts: 0.75 }
              ],
              answer: r`Có đúng 1 lần đổi pha $\pi$ ⇒ cực đại: $2n_2 t = (m+\frac{1}{2})\lambda_0$. Với $m = 0$: $t_{\min} = \lambda_0/(4n_2) = 540/(4\times 1{,}33) = 101{,}5\text{ nm}$.`
            }
          ]
        }
      ]
    }
  ];
})();
