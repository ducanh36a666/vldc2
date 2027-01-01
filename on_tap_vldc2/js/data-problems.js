/* =========================================================
   VLDC2 · Ngân hàng 12 dạng bài tập trọng tâm (9 Điện–Từ + 3 Quang)
   Mọi đáp số đã được kiểm tra bằng Python trước khi đưa vào.
   ========================================================= */
(function () {
  'use strict';
  const r = String.raw;
  const D = window.VLDC2_DATA = window.VLDC2_DATA || {};

  D.problems = {
    types: [
      /* 1 */
      {
        id: 'dien-truong-luc',
        num: 1,
        section: 'Điện (4đ)',
        group: 'dien',
        title: 'Điện trường & lực điện trường',
        pdf: { file: 'tuan 1.pdf', page: 1, label: 'BT tuần 1 — tr. 1–3' },
        theoryPdf: { file: 'tuan 1 chuong 1 2.pdf', page: 17, label: 'Slide 1.3–1.5 (tr. 17–49)' },
        method: [
          'Nhận diện dạng: tìm lực/điện trường tổng hợp của hệ điện tích điểm hoặc chuyển động hạt mang điện trong điện trường đều.',
          'Viết công thức gốc: $F = k\\frac{|q_1q_2|}{r^2}$, $E = k\\frac{|q|}{r^2}$, $\\vec{F} = q\\vec{E}$, $\\vec{a} = \\frac{q\\vec{E}}{m}$.',
          'Vẽ vectơ $\\vec{E}_i$ (ra xa $q > 0$, vào $q < 0$), chọn trục tọa độ và cộng đại số/chiếu từng thành phần $E_x, E_y$.',
          'Thay số SI ($\\text{nC} = 10^{-9}\\text{ C}$, $\\text{cm} = 10^{-2}\\text{ m}$), ghi rõ cả độ lớn lẫn chiều/góc.'
        ],
        traps: 'Quên đổi dấu lực khi hạt là electron ($q < 0$); cộng thẳng độ lớn hai vectơ không cùng phương; nhầm vị trí $E = 0$ (hai điện tích trái dấu thì điểm $E = 0$ nằm NGOÀI đoạn nối, gần điện tích nhỏ hơn).',
        problems: [
          {
            id: 'p1_1',
            source: 'tuan 1.pdf · mẫu 21.20**',
            difficulty: 'Cơ bản',
            title: 'Chồng chất điện trường 1D & tìm điểm E = 0',
            statement: r`Hai điện tích điểm đặt trên trục $Ox$: $q_1 = +4{,}0\text{ nC}$ tại $x = 0$ và $q_2 = -6{,}0\text{ nC}$ tại $x = 0{,}40\text{ m}$. Tính: (a) cường độ điện trường tổng hợp tại trung điểm $x = 0{,}20\text{ m}$; (b) tọa độ điểm trên trục $Ox$ nơi điện trường bằng $0$.`,
            hints: [
              r`Tại $x = 0{,}20\text{ m}$, $q_1 > 0$ đẩy ra xa (hướng $+x$) và $q_2 < 0$ hút vào (cũng hướng $+x$) → cộng hai độ lớn.`,
              r`Điểm $E = 0$ phải nằm bên ngoài đoạn $[0;\ 0{,}40]$ và gần điện tích có độ lớn nhỏ hơn ($q_1$), tức $x = -a < 0$.`
            ],
            steps: [
              r`a) Độ lớn từng thành phần tại $x = 0{,}20\text{ m}$ ($r_1 = r_2 = 0{,}20\text{ m}$):<br>$E_1 = k\dfrac{|q_1|}{r_1^2} = 8{,}988\times 10^9\cdot\dfrac{4{,}0\times 10^{-9}}{0{,}20^2} = 898{,}8\text{ N/C}$ (hướng $+x$).`,
              r`$E_2 = k\dfrac{|q_2|}{r_2^2} = 8{,}988\times 10^9\cdot\dfrac{6{,}0\times 10^{-9}}{0{,}20^2} = 1348{,}2\text{ N/C}$ (hướng $+x$).`,
              r`Vì $\vec{E}_1$ và $\vec{E}_2$ cùng chiều $+x$: $E = E_1 + E_2 = 2247\text{ N/C}$ (hướng $+x$).`,
              r`b) Gọi điểm $E = 0$ tại $x = -a$ ($a > 0$): $E_1 = E_2 \iff \dfrac{4}{a^2} = \dfrac{6}{(a + 0{,}40)^2} \implies \dfrac{a+0{,}40}{a} = \sqrt{1{,}5} \approx 1{,}2247$.`,
              r`Giải ra: $a = \dfrac{0{,}40}{0{,}2247} \approx 1{,}78\text{ m} \implies x = -1{,}78\text{ m}$.`
            ],
            answer: r`(a) $\vec{E} = 2247\text{ N/C}$ theo chiều $+x$; (b) $x = -1{,}78\text{ m}$.`
          },
          {
            id: 'p1_2',
            source: 'tuan 1.pdf · mẫu 21.25**',
            difficulty: 'Chuẩn thi',
            title: 'Proton bị hãm dừng trong điện trường đều',
            statement: r`Một proton ($m_p = 1{,}673\times 10^{-27}\text{ kg}$, $q = +1{,}602\times 10^{-19}\text{ C}$) bay theo chiều $+x$ với vận tốc ban đầu $v_0 = 1{,}50\times 10^6\text{ m/s}$ vào vùng điện trường đều và dừng lại sau khi đi được quãng đường $\Delta x = 5{,}0\text{ cm}$. Tìm độ lớn, hướng của $\vec{E}$ và thời gian đến khi dừng.`,
            hints: [
              r`Dùng công thức động học không phụ thuộc thời gian: $v^2 - v_0^2 = 2a\Delta x$ với $v = 0$.`,
              r`Proton mang điện dương nên lực điện (và gia tốc $\vec{a}$) cùng chiều với $\vec{E}$.`
            ],
            steps: [
              r`Gia tốc của proton: $a = \dfrac{0 - v_0^2}{2\Delta x} = \dfrac{-(1{,}50\times 10^6)^2}{2\times 0{,}050} = -2{,}25\times 10^{13}\text{ m/s}^2$.`,
              r`Theo định luật II Newton: $E = \dfrac{m_p|a|}{e} = \dfrac{1{,}673\times 10^{-27}\times 2{,}25\times 10^{13}}{1{,}602\times 10^{-19}} \approx 2{,}35\times 10^5\text{ N/C}$.`,
              r`Vì $q > 0$ và hạt chậm dần ($a < 0$), vectơ $\vec{E}$ hướng ngược chiều chuyển động ($-x$).`,
              r`Thời gian đến khi dừng: $t = \dfrac{v_0}{|a|} = \dfrac{1{,}50\times 10^6}{2{,}25\times 10^{13}} \approx 6{,}67\times 10^{-8}\text{ s} = 66{,}7\text{ ns}$.`
            ],
            answer: r`$E = 2{,}35\times 10^5\text{ N/C}$ (hướng $-x$); $t = 66{,}7\text{ ns}$.`
          }
        ]
      },

      /* 2 */
      {
        id: 'gauss',
        num: 2,
        section: 'Điện (4đ)',
        group: 'dien',
        title: 'Định luật Gauss & ứng dụng',
        pdf: { file: 'tuan 1.pdf', page: 4, label: 'BT tuần 1 — tr. 4–6' },
        theoryPdf: { file: 'tuan 1 chuong 1 2.pdf', page: 59, label: 'Slide 2.1–2.5 (tr. 59–96)' },
        method: [
          'Nhận diện đối xứng: cầu (quả cầu/vỏ cầu), trụ (dây dài/ống trụ), hay phẳng (tấm lớn vô hạn).',
          'Chọn mặt Gauss kín đi qua điểm cần tính sao cho $\\vec{E}$ có độ lớn không đổi và vuông góc hoặc song song với từng phần mặt.',
          'Tính vế trái $\\oint \\vec{E}\\cdot d\\vec{A}$ (mặt cầu: $E\\cdot 4\\pi r^2$; mặt trụ: $E\\cdot 2\\pi rL$; hộp phẳng: $2EA$).',
          'Tính $Q_{\\text{trong}}$ (chỉ điện tích nằm bên trong mặt Gauss) và giải $E = \\dots$ theo định luật Gauss.'
        ],
        traps: 'Tính sai $Q_{\\text{trong}}$ khi đề cho vỏ cầu đồng tâm hoặc mật độ điện tích khối $\\rho$; quên $E = 0$ bên trong vật dẫn cân bằng tĩnh điện; nhầm $E_{\\text{tấm cách điện}} = \\sigma/(2\\varepsilon_0)$ với $E_{\\text{sát mặt dẫn}} = \\sigma/\\varepsilon_0$.',
        problems: [
          {
            id: 'p2_1',
            source: 'tuan 1.pdf · 22.14**',
            difficulty: 'Cơ bản',
            title: 'Quả cầu kim loại đặc tích điện',
            statement: r`Một quả cầu kim loại đặc bán kính $R = 0{,}45\text{ m}$ mang điện tích $Q = 0{,}25\text{ nC}$. Tìm độ lớn điện trường tại: (a) $r = 0{,}60\text{ m}$ (ngoài cầu); (b) ngay sát bề mặt cầu ($r = 0{,}45\text{ m}$); (c) bên trong cầu ($r = 0{,}35\text{ m}$).`,
            hints: [
              r`Quả cầu dẫn cân bằng tĩnh điện: toàn bộ điện tích $Q$ nằm trên bề mặt ngoài.`,
              r`Với $r \ge R$ dùng mặt cầu Gauss bán kính $r$; với $r < R$ thì $Q_{\text{trong}} = 0$.`
            ],
            steps: [
              r`a) Chọn mặt cầu Gauss bán kính $r = 0{,}60\text{ m} > R$: $E\cdot 4\pi r^2 = \dfrac{Q}{\varepsilon_0} \implies E = k\dfrac{Q}{r^2}$.`,
              r`$E(0{,}60\text{ m}) = 8{,}988\times 10^9\cdot\dfrac{0{,}25\times 10^{-9}}{0{,}60^2} \approx 6{,}24\text{ N/C}$ (hướng ra ngoài).`,
              r`b) Ngay sát bề mặt ($r = R = 0{,}45\text{ m}$): $E = 8{,}988\times 10^9\cdot\dfrac{0{,}25\times 10^{-9}}{0{,}45^2} \approx 11{,}10\text{ N/C}$.`,
              r`c) Bên trong vật dẫn ($r = 0{,}35\text{ m} < R$): $Q_{\text{trong}} = 0 \implies E = 0$.`
            ],
            answer: r`(a) $6{,}24\text{ N/C}$; (b) $11{,}10\text{ N/C}$; (c) $0$.`
          },
          {
            id: 'p2_2',
            source: 'tuan 1.pdf · 22.19** (biến thể chuẩn thi)',
            difficulty: 'Chuẩn thi',
            title: 'Hai vỏ cầu đồng tâm mang điện tích trái dấu',
            statement: r`Hai vỏ cầu mỏng đồng tâm bán kính $a = 0{,}10\text{ m}$ mang điện tích $Q_1 = +4{,}0\text{ nC}$ và $b = 0{,}20\text{ m}$ mang điện tích $Q_2 = -6{,}0\text{ nC}$. Áp dụng định luật Gauss tìm $\vec{E}$ tại: (a) $r = 0{,}05\text{ m}$; (b) $r = 0{,}15\text{ m}$; (c) $r = 0{,}30\text{ m}$.`,
            hints: [
              r`Mặt Gauss là mặt cầu bán kính $r$ đồng tâm với hai vỏ.`,
              r`Với $r = 0{,}30\text{ m}$, $Q_{\text{trong}} = Q_1 + Q_2$ (lấy dấu đại số!).`
            ],
            steps: [
              r`a) $r = 0{,}05\text{ m} < a$: mặt Gauss không bao điện tích nào ($Q_{\text{trong}} = 0$) $\implies E = 0$.`,
              r`b) $a < r = 0{,}15\text{ m} < b$: $Q_{\text{trong}} = Q_1 = +4{,}0\text{ nC} \implies E = k\dfrac{Q_1}{r^2} = 8{,}988\times 10^9\cdot\dfrac{4{,}0\times 10^{-9}}{0{,}15^2} \approx 1598\text{ N/C}$ (hướng ra ngoài).`,
              r`c) $r = 0{,}30\text{ m} > b$: $Q_{\text{trong}} = Q_1 + Q_2 = +4{,}0 - 6{,}0 = -2{,}0\text{ nC}$.`,
              r`$E = k\dfrac{|Q_1+Q_2|}{r^2} = 8{,}988\times 10^9\cdot\dfrac{2{,}0\times 10^{-9}}{0{,}30^2} \approx 200\text{ N/C}$ (hướng vào tâm vì $Q_{\text{trong}} < 0$).`
            ],
            answer: r`(a) $0$; (b) $1598\text{ N/C}$ (ra ngoài); (c) $200\text{ N/C}$ (vào trong).`
          },
          {
            id: 'p2_3',
            source: 'tuan 1.pdf · 22.4* (biến thể)',
            difficulty: 'Cơ bản',
            title: 'Dây dẫn thẳng dài vô hạn tích điện đều',
            statement: r`Một dây thẳng dài vô hạn tích điện đều với mật độ điện tích dài $\lambda = 3{,}0\ \mu\text{C/m}$. Dùng định luật Gauss tính cường độ điện trường tại điểm cách dây $r = 12\text{ cm}$.`,
            hints: [
              r`Chọn mặt Gauss là mặt trụ đồng trục bán kính $r$, chiều dài $L$.`,
              r`Hai đáy trụ có $\vec{E} \parallel$ đáy ($\vec{E}\perp\vec{n}$) nên thông lượng qua hai đáy bằng $0$.`
            ],
            steps: [
              r`Thông lượng qua mặt trụ kín: $\Phi_E = E\cdot 2\pi rL$.`,
              r`Điện tích bên trong: $Q_{\text{trong}} = \lambda L$.`,
              r`Gauss: $E\cdot 2\pi rL = \dfrac{\lambda L}{\varepsilon_0} \implies E = \dfrac{\lambda}{2\pi\varepsilon_0 r}$.`,
              r`Thay số: $E = \dfrac{3{,}0\times 10^{-6}}{2\pi\cdot 8{,}854\times 10^{-12}\cdot 0{,}12} \approx 4{,}49\times 10^5\text{ N/C}$ (vuông góc dây, hướng ra ngoài).`
            ],
            answer: r`$E \approx 4{,}49\times 10^5\text{ N/C}$ (vuông góc dây, hướng ra xa dây).`
          }
        ]
      },

      /* 3 */
      {
        id: 'kirchhoff',
        num: 3,
        section: 'Điện (4đ)',
        group: 'dien',
        title: 'Quy tắc Kirchhoff',
        pdf: { file: 'tuan 3.pdf', page: 3, label: 'BT tuần 3 — tr. 3–4' },
        theoryPdf: { file: 'tuan 3 chuong 5 6.pdf', page: 38, label: 'Slide 6.2 (tr. 38–44)' },
        method: [
          'Đặt ẩn dòng điện $I_1, I_2, I_3$ cho từng nhánh và vẽ mũi tên chiều giả định lên sơ đồ mạch.',
          'Viết phương trình nút (KCL): $\\sum I_{\\text{vào}} = \\sum I_{\\text{ra}}$ (mạch $N$ nút → viết $N-1$ PT độc lập).',
          'Chọn chiều duyệt cho từng vòng kín, viết PT vòng (KVL): qua nguồn $(-)\to(+)$ ghi $+\\mathcal{E}$; qua điện trở cùng chiều dòng ghi $-IR$.',
          'Giải hệ bằng Casio (`MODE → EQN`). Nếu ra $I < 0$, giữ nguyên dấu khi tính hiệu điện thế, chỉ kết luận chiều thực ngược lại.'
        ],
        traps: 'Viết nhầm dấu $+IR$/$-IR$ khi đi ngược chiều dòng giả định; quên điện trở trong $r$ của nguồn; hoảng loạn khi ra nghiệm âm.',
        problems: [
          {
            id: 'p3_1',
            source: 'tuan 3.pdf · mẫu 26.24 (mạch 2 vòng chuẩn thi)',
            difficulty: 'Chuẩn thi',
            title: 'Giải mạch điện DC hai vòng kín',
            statement: r`Cho mạch 2 vòng có nhánh chung ở giữa chứa $R_3 = 6{,}0\ \Omega$. Nhánh trái có nguồn $\mathcal{E}_1 = 12\text{ V}$ nối tiếp $R_1 = 4{,}0\ \Omega$ (cực dương hướng lên trên). Nhánh phải có nguồn $\mathcal{E}_2 = 6{,}0\text{ V}$ nối tiếp $R_2 = 2{,}0\ \Omega$ (cực dương hướng lên trên). Tính dòng điện qua cả 3 điện trở.`,
            hints: [
              r`Chọn $I_1$ đi lên qua $\mathcal{E}_1$, $I_2$ đi lên qua $\mathcal{E}_2$, và $I_3$ đi xuống qua $R_3$. Tại nút trên: $I_3 = I_1 + I_2$.`,
              r`Viết KVL cho vòng trái (cùng chiều kim đồng hồ) và vòng phải (ngược chiều kim đồng hồ).`
            ],
            steps: [
              r`Quy tắc nút tại nút trên: $I_3 = I_1 + I_2$.`,
              r`Vòng trái: $\mathcal{E}_1 - I_1R_1 - I_3R_3 = 0 \implies 12 - 4I_1 - 6(I_1+I_2) = 0 \implies 10I_1 + 6I_2 = 12$.`,
              r`Vòng phải: $\mathcal{E}_2 - I_2R_2 - I_3R_3 = 0 \implies 6 - 2I_2 - 6(I_1+I_2) = 0 \implies 6I_1 + 8I_2 = 6$.`,
              r`Giải hệ (Casio EQN): $\det = 10\cdot 8 - 6\cdot 6 = 44$.<br>$I_1 = \dfrac{12\cdot 8 - 6\cdot 6}{44} = \dfrac{60}{44} \approx 1{,}364\text{ A}$.`,
              r`$I_2 = \dfrac{10\cdot 6 - 6\cdot 12}{44} = \dfrac{-12}{44} \approx -0{,}273\text{ A}$ (dòng thực đi XUỐNG qua $\mathcal{E}_2$, tức nguồn 2 đang bị nạp!).`,
              r`$I_3 = I_1 + I_2 = \dfrac{48}{44} \approx 1{,}091\text{ A}$ (đi xuống qua $R_3$).`
            ],
            answer: r`$I_1 = 1{,}36\text{ A}$; $I_2 = 0{,}27\text{ A}$ (ngược chiều giả định — nguồn $\mathcal{E}_2$ đang nạp); $I_3 = 1{,}09\text{ A}$.`
          }
        ]
      },

      /* 4 */
      {
        id: 'rc',
        num: 4,
        section: 'Điện (4đ)',
        group: 'dien',
        title: 'Mạch RC (nạp & xả điện)',
        pdf: { file: 'tuan 3.pdf', page: 4, label: 'BT tuần 3 — 26.39* (tr. 4)' },
        theoryPdf: { file: 'tuan 3 chuong 5 6.pdf', page: 49, label: 'Slide 6.4 (tr. 49–53)' },
        method: [
          'Phân biệt ngay đề đang hỏi quá trình **NẠP** ($q$ tăng từ $0$ lên $C\\mathcal{E}$) hay **XẢ** ($q$ giảm từ $Q_0$ về $0$).',
          'Tính hằng số thời gian $\\tau = RC$ (kiểm tra đơn vị $\\Omega\\cdot\\text{F} = \\text{s}$).',
          'Áp dụng đúng hàm mũ: Nạp $q = C\\mathcal{E}(1 - e^{-t/\\tau})$, $i = \\frac{\\mathcal{E}}{R}e^{-t/\\tau}$; Xả $q = Q_0e^{-t/\\tau}$, $t = \\tau\\ln(Q_0/q)$.',
          'Nhắc lại giá trị đặc biệt: tại $t = 0$ tụ coi như ngắn mạch ($U_C = 0$ khi nạp); tại $t \\to \\infty$ tụ coi như hở mạch ($i = 0$).'
        ],
        traps: 'Quên đổi $\\mu\\text{F} = 10^{-6}\\text{ F}$, $\\text{k}\\Omega = 10^3\\ \\Omega$; nhầm hàm $(1-e^{-t/\\tau})$ của nạp sang xả; lấy $\\log_{10}$ thay vì $\\ln$.',
        problems: [
          {
            id: 'p4_1',
            source: 'Slide 6.4 · VD 6.12–6.13 (biến thể)',
            difficulty: 'Cơ bản',
            title: 'Quá trình nạp điện cho tụ điện',
            statement: r`Mạch RC nối tiếp gồm nguồn $\mathcal{E} = 12\text{ V}$, điện trở $R = 2{,}0\text{ k}\Omega$ và tụ điện $C = 50\ \mu\text{F}$ ban đầu chưa tích điện. Tính: (a) hằng số thời gian $\tau$ và điện tích cực đại $Q_{\max}$; (b) điện tích $q$ và dòng điện $i$ tại $t = 0{,}050\text{ s}$; (c) thời gian để tụ nạp đạt $50\%$ điện tích cực đại.`,
            hints: [
              r`Đổi $R = 2000\ \Omega$, $C = 50\times 10^{-6}\text{ F}$.`,
              r`Tại $50\%$: $1 - e^{-t/\tau} = 0{,}5 \implies e^{-t/\tau} = 0{,}5 \implies t = \tau\ln 2$.`
            ],
            steps: [
              r`a) $\tau = RC = 2000\times 50\times 10^{-6} = 0{,}10\text{ s}$.<br>$Q_{\max} = C\mathcal{E} = 50\times 10^{-6}\times 12 = 600\ \mu\text{C}$.`,
              r`b) Tại $t = 0{,}050\text{ s}$ ($t/\tau = 0{,}5$):<br>$q = 600(1 - e^{-0{,}5}) \approx 600(1 - 0{,}6065) = 236{,}1\ \mu\text{C}$.`,
              r`$i = \dfrac{\mathcal{E}}{R}e^{-t/\tau} = \dfrac{12}{2000}e^{-0{,}5} = 6{,}0\times 10^{-3}\times 0{,}6065 \approx 3{,}64\text{ mA}$.`,
              r`c) $t_{50\%} = \tau\ln 2 = 0{,}10\times 0{,}6931 \approx 0{,}0693\text{ s} = 69{,}3\text{ ms}$.`
            ],
            answer: r`(a) $\tau = 0{,}10\text{ s}$, $Q_{\max} = 600\ \mu\text{C}$; (b) $q = 236{,}1\ \mu\text{C}$, $i = 3{,}64\text{ mA}$; (c) $69{,}3\text{ ms}$.`
          },
          {
            id: 'p4_2',
            source: 'tuan 3.pdf · 26.39* (biến thể)',
            difficulty: 'Chuẩn thi',
            title: 'Quá trình xả điện qua điện trở',
            statement: r`Một tụ điện $C = 20\ \mu\text{F}$ được nạp đến hiệu điện thế $V_0 = 12\text{ V}$ rồi nối xả qua điện trở $R = 5{,}0\text{ k}\Omega$. Tìm: (a) điện tích trên tụ sau $t = 0{,}10\text{ s}$; (b) thời gian để điện tích trên tụ giảm còn $20\%$ giá trị ban đầu.`,
            hints: [
              r`Tính $\tau = RC$ và $Q_0 = CV_0$.`,
              r`Xả điện: $q(t)/Q_0 = e^{-t/\tau} = 0{,}20 \implies t = \tau\ln(1/0{,}20) = \tau\ln 5$.`
            ],
            steps: [
              r`$\tau = RC = 5000\times 20\times 10^{-6} = 0{,}10\text{ s}$; $Q_0 = CV_0 = 20\times 10^{-6}\times 12 = 240\ \mu\text{C}$.`,
              r`a) Tại $t = 0{,}10\text{ s} = \tau$: $q = Q_0 e^{-1} = 240\times 0{,}3679 \approx 88{,}3\ \mu\text{C}$.`,
              r`b) $e^{-t/\tau} = 0{,}20 \implies t = \tau\ln 5 = 0{,}10\times 1{,}6094 \approx 0{,}161\text{ s}$.`
            ],
            answer: r`(a) $q = 88{,}3\ \mu\text{C}$; (b) $t = 0{,}161\text{ s}$.`
          }
        ]
      },

      /* 5 */
      {
        id: 'hat-trong-tu-truong',
        num: 5,
        section: 'Từ (4đ)',
        group: 'dien',
        title: 'Chuyển động hạt tích điện trong từ trường',
        pdf: { file: 'tuan 5.pdf', page: 2, label: 'BT tuần 5 — tr. 1–3' },
        theoryPdf: { file: 'tuan 5 chuong 7.pdf', page: 13, label: 'Slide 7.4–7.5 (tr. 13–21)' },
        method: [
          'Nếu $\\vec{v}\\perp\\vec{B}$: lực Lorentz đóng vai trò lực hướng tâm $\\frac{mv^2}{R} = |q|vB$.',
          'Áp dụng: $R = \\frac{mv}{|q|B}$, chu kỳ $T = \\frac{2\\pi m}{|q|B}$ (không phụ thuộc $v$!).',
          'Nếu hạt được tăng tốc từ nghỉ qua hiệu điện thế $U$ trước khi vào $\\vec{B}$: dùng $\\frac{1}{2}mv^2 = |q|U \\implies v = \\sqrt{\\frac{2|q|U}{m}}$.',
          'Nếu có cả $\\vec{E}\\perp\\vec{B}$ (bộ lọc vận tốc): hạt bay thẳng khi $qE = qvB \\implies v = E/B$.'
        ],
        traps: 'Quên dùng trị tuyệt đối $|q|$ khi tính bán kính $R$ cho electron; quên đổi khối lượng $m_e$ vs $m_p$; nhầm bán kính quỹ đạo với đường kính ($D = 2R$).',
        problems: [
          {
            id: 'p5_1',
            source: 'tuan 5.pdf · mẫu 27.15**',
            difficulty: 'Cơ bản',
            title: 'Quỹ đạo tròn & chu kỳ của electron trong từ trường đều',
            statement: r`Một electron ($m_e = 9{,}109\times 10^{-31}\text{ kg}$, $|q| = 1{,}602\times 10^{-19}\text{ C}$) bay vuông góc vào từ trường đều $B = 0{,}050\text{ T}$ với tốc độ $v = 1{,}41\times 10^6\text{ m/s}$. Tính bán kính quỹ đạo $R$ và chu kỳ quay $T$.`,
            hints: [r`Áp dụng trực tiếp $R = mv/(|q|B)$ và $T = 2\pi m/(|q|B)$.`],
            steps: [
              r`$R = \dfrac{m_e v}{|q|B} = \dfrac{9{,}109\times 10^{-31}\times 1{,}41\times 10^6}{1{,}602\times 10^{-19}\times 0{,}050} \approx 1{,}60\times 10^{-4}\text{ m} = 0{,}160\text{ mm}$.`,
              r`$T = \dfrac{2\pi m_e}{|q|B} = \dfrac{2\pi\times 9{,}109\times 10^{-31}}{1{,}602\times 10^{-19}\times 0{,}050} \approx 7{,}15\times 10^{-10}\text{ s} = 0{,}715\text{ ns}$.`
            ],
            answer: r`$R = 0{,}160\text{ mm}$; $T = 0{,}715\text{ ns}$.`
          },
          {
            id: 'p5_2',
            source: 'tuan 5.pdf · mẫu 27.28* / 27.31*',
            difficulty: 'Chuẩn thi',
            title: 'Proton tăng tốc qua U rồi vào từ trường + Bộ lọc vận tốc',
            statement: r`(a) Một proton được tăng tốc từ nghỉ qua hiệu điện thế $U = 1000\text{ V}$ rồi bay vuông góc vào từ trường đều $B = 0{,}10\text{ T}$. Tìm vận tốc $v$ và bán kính quỹ đạo $R$. (b) Một bộ lọc vận tốc có $E = 1{,}20\times 10^4\text{ V/m}$ vuông góc $B' = 0{,}040\text{ T}$; tính tốc độ hạt bay thẳng.`,
            hints: [r`Động năng: $\frac{1}{2}m_p v^2 = eU$.`, r`Bộ lọc vận tốc: $qE = qvB' \implies v = E/B'$.`],
            steps: [
              r`a) $v = \sqrt{\dfrac{2eU}{m_p}} = \sqrt{\dfrac{2\times 1{,}602\times 10^{-19}\times 1000}{1{,}673\times 10^{-27}}} \approx 4{,}38\times 10^5\text{ m/s}$.`,
              r`$R = \dfrac{m_p v}{eB} = \dfrac{1{,}673\times 10^{-27}\times 4{,}376\times 10^5}{1{,}602\times 10^{-19}\times 0{,}10} \approx 0{,}0457\text{ m} = 4{,}57\text{ cm}$.`,
              r`b) Tốc độ chọn: $v_{\text{chọn}} = \dfrac{E}{B'} = \dfrac{1{,}20\times 10^4}{0{,}040} = 3{,}00\times 10^5\text{ m/s}$.`
            ],
            answer: r`(a) $v = 4{,}38\times 10^5\text{ m/s}$, $R = 4{,}57\text{ cm}$; (b) $v_{\text{chọn}} = 3{,}00\times 10^5\text{ m/s}$.`
          }
        ]
      },

      /* 6 */
      {
        id: 'luc-tu-day',
        num: 6,
        section: 'Từ (4đ)',
        group: 'dien',
        title: 'Lực từ lên dây dẫn mang dòng điện',
        pdf: { file: 'tuan 5.pdf', page: 3, label: 'BT tuần 5 — 27.37* (tr. 3–4)' },
        theoryPdf: { file: 'tuan 5 chuong 7.pdf', page: 22, label: 'Slide 7.6 (tr. 22–25)' },
        method: [
          'Viết công thức lực từ lên đoạn dây thẳng dài $L$: $\\vec{F} = I\\vec{L}\\times\\vec{B}$, độ lớn $F = BIL\\sin\\theta$.',
          'Nếu dây cân bằng trọng lực (điều kiện lơ lửng/giảm áp lực lên ray): $F_{\\text{từ}} = mg \\implies BIL\\sin\\theta = mg$.',
          'Xác định chiều $\\vec{F}$ bằng quy tắc bàn tay phải (từ $I\\vec{L}$ sang $\\vec{B}$). $B$ nhỏ nhất khi $\\sin\\theta = 1$ ($\\vec{B}\\perp\\vec{L}$).'
        ],
        traps: 'Quên đổi gram → kg ($750\\text{ g} = 0{,}750\\text{ kg}$), cm → m; lấy $\\cos\\theta$ thay vì $\\sin\\theta$ (góc $\\theta$ là góc giữa dây $\\vec{L}$ và $\\vec{B}$).',
        problems: [
          {
            id: 'p6_1',
            source: 'tuan 5.pdf · mẫu 27.37*',
            difficulty: 'Chuẩn thi',
            title: 'Từ trường nhỏ nhất để nâng thanh kim loại cân bằng',
            statement: r`Một thanh kim loại mảnh dài $L = 50{,}0\text{ cm}$, khối lượng $m = 750\text{ g}$, nằm ngang mang dòng điện $I = 10{,}0\text{ A}$. Tính độ lớn nhỏ nhất của từ trường đều $B_{\min}$ cần thiết để lực từ cân bằng hoàn toàn trọng lực ($g = 9{,}80\text{ m/s}^2$).`,
            hints: [r`$B$ nhỏ nhất khi $\vec{B}\perp\vec{L}$ ($\sin\theta = 1$) và nằm ngang vuông góc thanh để lực từ hướng thẳng đứng lên trên.`],
            steps: [
              r`Đổi đơn vị: $L = 0{,}500\text{ m}$, $m = 0{,}750\text{ kg}$.`,
              r`Điều kiện cân bằng: $F_{\text{từ}} = mg \iff B_{\min}IL = mg$.`,
              r`$B_{\min} = \dfrac{mg}{IL} = \dfrac{0{,}750\times 9{,}80}{10{,}0\times 0{,}500} = 1{,}47\text{ T}$.`
            ],
            answer: r`$B_{\min} = 1{,}47\text{ T}$ (nằm ngang, vuông góc thanh).`
          },
          {
            id: 'p6_2',
            source: 'Biến thể chuẩn thi',
            difficulty: 'Cơ bản',
            title: 'Đoạn dây nghiêng góc 30° trong từ trường đều',
            statement: r`Một đoạn dây thẳng dài $L = 25\text{ cm}$ mang dòng điện $I = 4{,}0\text{ A}$ đặt hợp góc $\theta = 30^\circ$ với từ trường đều $B = 0{,}60\text{ T}$. Tính lực từ tác dụng lên đoạn dây.`,
            hints: [r`Dùng $F = BIL\sin\theta$, kiểm tra máy tính ở **DEG**!`],
            steps: [
              r`$F = BIL\sin 30^\circ = 0{,}60\times 4{,}0\times 0{,}25\times 0{,}50 = 0{,}30\text{ N}$.`
            ],
            answer: r`$F = 0{,}30\text{ N}$ (vuông góc mặt phẳng chứa $\vec{L}$ và $\vec{B}$).`
          }
        ]
      },

      /* 7 */
      {
        id: 'tu-truong-dien-tich',
        num: 7,
        section: 'Từ (4đ)',
        group: 'dien',
        title: 'Từ trường của 1 điện tích chuyển động',
        pdf: { file: 'tuan 5.pdf', page: 5, label: 'BT tuần 5 — tr. 5–6' },
        theoryPdf: { file: 'tuan 5 chuong 8.pdf', page: 3, label: 'Slide 8.1 (tr. 3–5)' },
        method: [
          'Viết công thức Biot–Savart cho điện tích điểm chuyển động: $\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{q\\vec{v}\\times\\hat{r}}{r^2}$.',
          'Độ lớn: $B = 10^{-7}\\cdot\\frac{|q|v\\sin\\varphi}{r^2}$ ($\\varphi$ là góc giữa $\\vec{v}$ và vectơ $\\hat{r}$ từ $q$ đến điểm xét).',
          'Xác định chiều bằng bàn tay phải cho $\\vec{v}\\times\\hat{r}$; nếu $q < 0$ (electron) nhớ **đảo ngược chiều**.'
        ],
        traps: 'Quên đảo chiều khi $q < 0$ (rất hay ra electron!); quên bình phương $r^2$ ở mẫu số; nhầm $\\mu_0/(4\\pi) = 10^{-7}$ với $\\mu_0 = 4\\pi\\times 10^{-7}$.',
        problems: [
          {
            id: 'p7_1',
            source: 'tuan 5.pdf · mẫu 28.3*',
            difficulty: 'Cơ bản',
            title: 'Từ trường do một electron đang chuyển động gây ra',
            statement: r`Một electron chuyển động theo chiều $+x$ với tốc độ $v = 0{,}100c$ ($c = 3{,}00\times 10^8\text{ m/s}$). Tính độ lớn và hướng của từ trường $\vec{B}$ do electron tạo ra tại điểm $P$ nằm trên trục $+y$ cách electron $r = 2{,}0\text{ cm}$.`,
            hints: [r`$\vec{v}$ theo $+x$, $\hat{r}$ theo $+y$ ⇒ $\varphi = 90^\circ$ và $\vec{v}\times\hat{r}$ theo $+z$.`, r`Vì electron có $q < 0$, chiều $\vec{B}$ NGƯỢC lại chiều $\vec{v}\times\hat{r}$!`],
            steps: [
              r`Đổi đơn vị: $v = 3{,}00\times 10^7\text{ m/s}$, $r = 0{,}020\text{ m}$, $\sin 90^\circ = 1$.`,
              r`$B = \dfrac{\mu_0}{4\pi}\dfrac{|q|v\sin\varphi}{r^2} = 10^{-7}\cdot\dfrac{1{,}602\times 10^{-19}\times 3{,}00\times 10^7}{(0{,}020)^2} \approx 1{,}20\times 10^{-15}\text{ T}$.`,
              r`Hướng: $\vec{v}\times\hat{r} = \hat{i}\times\hat{j} = +\hat{k}$ (theo $+z$). Do $q = -e < 0$, vectơ $\vec{B}$ hướng theo $-z$ (đi vào trong mặt giấy).`
            ],
            answer: r`$B = 1{,}20\times 10^{-15}\text{ T}$, hướng theo $-z$ (vào mặt giấy).`
          }
        ]
      },

      /* 8 */
      {
        id: 'tu-truong-day-thang',
        num: 8,
        section: 'Từ (4đ)',
        group: 'dien',
        title: 'Từ trường của 1 dây dẫn thẳng mang dòng điện',
        pdf: { file: 'tuan 5.pdf', page: 6, label: 'BT tuần 5 — tr. 6–8' },
        theoryPdf: { file: 'tuan 5 chuong 8.pdf', page: 9, label: 'Slide 8.3–8.4 (tr. 9–13)' },
        method: [
          'Dây thẳng dài vô hạn: $B = \\frac{\\mu_0 I}{2\\pi r} = 2\\times 10^{-7}\\frac{I}{r}$.',
          'Xác định chiều $\\vec{B}$ bằng quy tắc nắm bàn tay phải (ngón cái theo $I$, 4 ngón khum chỉ chiều đường sức tròn quanh dây).',
          'Nếu có 2 dây song song: dùng nguyên lý chồng chất $\\vec{B} = \\vec{B}_1 + \\vec{B}_2$. Lực trên 1 đơn vị chiều dài: $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$ (cùng chiều hút, ngược chiều đẩy).'
        ],
        traps: 'Nhầm công thức dây thẳng $\\frac{\\mu_0 I}{2\\pi r}$ với vòng dây $\\frac{\\mu_0 I}{2R}$ (thiếu hoặc thừa $\\pi$!); quên xét chiều (vào ⊗ / ra ⊙) khi cộng 2 từ trường.',
        problems: [
          {
            id: 'p8_1',
            source: 'tuan 5.pdf · mẫu 28.21** / 28.23*',
            difficulty: 'Cơ bản',
            title: 'Từ trường dây thẳng & lực tương tác hai dây song song',
            statement: r`(a) Một dây dẫn thẳng dài mang dòng điện $I = 8{,}00\text{ A}$. Tính độ lớn từ trường tại điểm cách dây $r = 5{,}00\text{ cm}$. (b) Hai dây thẳng dài song song cách nhau $d = 10{,}0\text{ cm}$ mang dòng điện cùng chiều $I_1 = I_2 = 4{,}00\text{ A}$. Tính lực trên mỗi mét chiều dài mỗi dây và cho biết chúng hút hay đẩy.`,
            hints: [r`Dùng $\frac{\mu_0}{2\pi} = 2\times 10^{-7}\text{ T}\cdot\text{m/A}$ cho tính nhanh!`],
            steps: [
              r`a) $B = \dfrac{\mu_0 I}{2\pi r} = 2\times 10^{-7}\cdot\dfrac{8{,}00}{0{,}0500} = 3{,}20\times 10^{-5}\text{ T} = 32{,}0\ \mu\text{T}$.`,
              r`b) $\dfrac{F}{L} = \dfrac{\mu_0 I_1 I_2}{2\pi d} = 2\times 10^{-7}\cdot\dfrac{4{,}00\times 4{,}00}{0{,}100} = 3{,}20\times 10^{-5}\text{ N/m}$.`,
              r`Vì hai dòng điện cùng chiều nên hai dây **hút nhau**.`
            ],
            answer: r`(a) $B = 3{,}20\times 10^{-5}\text{ T}$; (b) $F/L = 3{,}20\times 10^{-5}\text{ N/m}$ (hút nhau).`
          }
        ]
      },

      /* 9 */
      {
        id: 'tu-truong-vong-day',
        num: 9,
        section: 'Từ (4đ)',
        group: 'dien',
        title: 'Từ trường của 1 vòng dây tròn mang dòng điện',
        pdf: { file: 'tuan 5.pdf', page: 7, label: 'BT tuần 5 — 28.34* (tr. 7)' },
        theoryPdf: { file: 'tuan 5 chuong 8.pdf', page: 14, label: 'Slide 8.5 (tr. 14–16)' },
        method: [
          'Tại tâm vòng dây ($N$ vòng, bán kính $a$): $B_{\\text{tâm}} = \\frac{\\mu_0 NI}{2a}$. (Nếu là nửa vòng tròn thì nhân $\\frac{1}{2}$!).',
          'Tại điểm nằm trên trục vòng dây cách tâm một đoạn $x$: $B(x) = \\frac{\\mu_0 NI a^2}{2(x^2 + a^2)^{3/2}}$.',
          'Quy tắc nắm bàn tay phải: 4 ngón khum theo chiều dòng điện $I$, ngón cái chỉ chiều vectơ $\\vec{B}$ dọc theo trục vòng dây.'
        ],
        traps: 'Quên nhân số vòng $N$; quên số mũ $3/2$ trong $(x^2+a^2)^{3/2}$; nhầm $\\mu_0 NI/(2a)$ với có $\\pi$ ở mẫu.',
        problems: [
          {
            id: 'p9_1',
            source: 'Slide 8.5 · chuẩn thi',
            difficulty: 'Chuẩn thi',
            title: 'Từ trường tại tâm và trên trục cuộn dây tròn',
            statement: r`Một cuộn dây tròn phẳng gồm $N = 50$ vòng, bán kính $a = 10{,}0\text{ cm}$, mang dòng điện $I = 2{,}00\text{ A}$. Tính độ lớn cảm ứng từ $\vec{B}$ tại: (a) tâm vòng dây; (b) điểm trên trục cách tâm $x = 10{,}0\text{ cm}$.`,
            hints: [r`Tại tâm dùng $x = 0$. Tại $x = a$, $(a^2+a^2)^{3/2} = (2a^2)^{3/2} = 2\sqrt{2}\,a^3$, tức $B(a) = B_{\text{tâm}}/(2\sqrt{2})$.`],
            steps: [
              r`a) Tại tâm: $B_{\text{tâm}} = \dfrac{\mu_0 NI}{2a} = \dfrac{4\pi\times 10^{-7}\times 50\times 2{,}00}{2\times 0{,}100} \approx 6{,}28\times 10^{-4}\text{ T} = 0{,}628\text{ mT}$.`,
              r`b) Tại $x = a = 0{,}100\text{ m}$: $B(x) = \dfrac{\mu_0 NI a^2}{2(x^2+a^2)^{3/2}} = \dfrac{B_{\text{tâm}}}{2\sqrt{2}} \approx \dfrac{6{,}283\times 10^{-4}}{2{,}8284} \approx 2{,}22\times 10^{-4}\text{ T}$.`
            ],
            answer: r`(a) $B_{\text{tâm}} = 6{,}28\times 10^{-4}\text{ T}$; (b) $B(10\text{ cm}) = 2{,}22\times 10^{-4}\text{ T}$.`
          }
        ]
      },

      /* 10 — QUANG */
      {
        id: 'giao-thoa-hai-nguon',
        num: 10,
        section: 'Quang (3đ)',
        group: 'quang',
        title: 'Giao thoa 2 nguồn ánh sáng (khe Young)',
        pdf: { file: 'tuan 11.pdf', page: 2, label: 'BT tuần 11 — tr. 2–3' },
        theoryPdf: { file: 'tuan 11 chuong 13 14.pdf', page: 42, label: 'Slide 14.1–14.2 (tr. 42–55)' },
        method: [
          'Nhận diện dạng: thí nghiệm khe Young ($d, R, \\lambda$) tìm khoảng vân, vị trí vân sáng/tối, bước sóng, hoặc góc lệch $\\theta$.',
          'Đổi hết về mét ($\\text{nm} = 10^{-9}\\text{ m}$, $\\text{mm} = 10^{-3}\\text{ m}$, $\\text{cm} = 10^{-2}\\text{ m}$).',
          'Xấp xỉ góc nhỏ ($R \\gg d$): $i = \\frac{\\lambda R}{d}$; vân sáng bậc $m$: $y_m = m\\cdot i$; vân tối thứ $k$: $y_k = (k - \\frac{1}{2})i$.',
          'Nếu góc lớn (không thỏa $R \\gg d$): dùng công thức chính xác $d\\sin\\theta = m\\lambda$ (sáng) hoặc $(m+\\frac{1}{2})\\lambda$ (tối).'
        ],
        traps: 'Nhầm vân tối thứ $k$ với $m = k$ (đúng ra vân tối thứ 1 ứng $m = 0$, $y = 0{,}5i$; vân tối thứ 3 ứng $y = 2{,}5i$!); quên đổi đơn vị mm/nm.',
        problems: [
          {
            id: 'p10_1',
            source: 'tuan 11.pdf · mẫu 35.9 (biến thể)',
            difficulty: 'Cơ bản',
            title: 'Tính khoảng vân, vị trí vân sáng & vân tối khe Young',
            statement: r`Hai khe Young cách nhau $d = 0{,}450\text{ mm}$, đặt cách màn quan sát $R = 75{,}0\text{ cm}$. Chiếu ánh sáng đơn sắc có bước sóng $\lambda = 600\text{ nm}$. Tính: (a) khoảng vân $i$; (b) khoảng cách từ vân sáng trung tâm đến vân sáng bậc 3; (c) vị trí vân tối thứ 3.`,
            hints: [r`Vân sáng bậc 3: $m = 3 \implies y = 3i$.`, r`Vân tối thứ 3: $k = 3 \implies y = (3 - 0{,}5)i = 2{,}5i$.`],
            steps: [
              r`Đổi đơn vị: $\lambda = 600\times 10^{-9}\text{ m}$, $R = 0{,}750\text{ m}$, $d = 0{,}450\times 10^{-3}\text{ m}$.`,
              r`a) Khoảng vân: $i = \dfrac{\lambda R}{d} = \dfrac{600\times 10^{-9}\times 0{,}750}{0{,}450\times 10^{-3}} = 1{,}00\times 10^{-3}\text{ m} = 1{,}00\text{ mm}$.`,
              r`b) Vân sáng bậc 3: $y_{\text{sáng},3} = 3i = 3{,}00\text{ mm}$.`,
              r`c) Vân tối thứ 3: $y_{\text{tối},3} = (3 - \frac{1}{2})i = 2{,}50\text{ mm}$.`
            ],
            answer: r`(a) $i = 1{,}00\text{ mm}$; (b) $y_{\text{sáng},3} = 3{,}00\text{ mm}$; (c) $y_{\text{tối},3} = 2{,}50\text{ mm}$.`
          }
        ]
      },

      /* 11 — QUANG */
      {
        id: 'cuong-do-van',
        num: 11,
        section: 'Quang (3đ)',
        group: 'quang',
        title: 'Cường độ trong các vân giao thoa',
        pdf: { file: 'tuan 11 chuong 13 14.pdf', page: 56, label: 'Slide 14.3 (tr. 56–59)' },
        theoryPdf: { file: 'tuan 11 chuong 13 14.pdf', page: 56, label: 'Slide 14.3 (tr. 56–59)' },
        method: [
          'Nếu 2 nguồn cùng biên độ: tính độ lệch pha $\\varphi = \\frac{2\\pi\\Delta r}{\\lambda} = \\frac{2\\pi dy}{\\lambda R}$, rồi thay vào $I = I_0\\cos^2(\\frac{\\varphi}{2})$.',
          'Nếu bài cho ngược lại (tìm vị trí $y$ có $I = \\alpha I_0$): giải $\\cos(\\varphi/2) = \\pm\\sqrt{\\alpha}$ (ở chế độ **RAD**).',
          'Nếu 2 nguồn KHÁC biên độ ($I_1 \\ne I_2$): dùng $I_{\\max} = (\\sqrt{I_1}+\\sqrt{I_2})^2$, $I_{\\min} = (\\sqrt{I_1}-\\sqrt{I_2})^2$.'
        ],
        traps: 'Quên chuyển máy tính sang **RAD** khi tính $\\cos^2(\\varphi/2)$ với $\\varphi$ chứa $\\pi$; nhầm $\\cos^2(\\varphi/2)$ thành $\\cos^2(\\varphi)$ (thiếu chia 2!).',
        problems: [
          {
            id: 'p11_1',
            source: 'Slide 14.3 · chuẩn thi',
            difficulty: 'Cơ bản',
            title: 'Tỉ số cường độ sáng tại điểm có hiệu quang trình λ/3',
            statement: r`Trong thí nghiệm giao thoa 2 nguồn kết hợp cùng biên độ có cường độ cực đại $I_0$, tại điểm $M$ hiệu quang trình là $\Delta r = \lambda/3$. Tính độ lệch pha $\varphi$ và tỉ số $I_M/I_0$.`,
            hints: [r`$\varphi = 2\pi\Delta r/\lambda = 2\pi/3$, do đó $\varphi/2 = \pi/3$.`],
            steps: [
              r`Độ lệch pha: $\varphi = \dfrac{2\pi}{\lambda}\cdot\dfrac{\lambda}{3} = \dfrac{2\pi}{3}\text{ rad}$.`,
              r`Cường độ tại $M$: $\dfrac{I_M}{I_0} = \cos^2\left(\dfrac{\varphi}{2}\right) = \cos^2\left(\dfrac{\pi}{3}\right) = (0{,}5)^2 = 0{,}250$.`
            ],
            answer: r`$\varphi = 2\pi/3\text{ rad}$ ($120^\circ$); $I_M = 0{,}25\,I_0$.`
          },
          {
            id: 'p11_2',
            source: 'Biến thể nâng cao',
            difficulty: 'Phân loại',
            title: 'Tỉ số I_max / I_min khi hai nguồn khác cường độ',
            statement: r`Hai nguồn kết hợp có cường độ riêng lẻ thỏa $I_1 = 4I_2$. Tìm tỉ số $I_{\max}/I_{\min}$ trong hệ vân giao thoa.`,
            hints: [r`Biên độ tỉ lệ căn bậc hai cường độ: $A_1/A_2 = \sqrt{I_1/I_2} = 2$.`],
            steps: [
              r`Ta có $\dfrac{A_1}{A_2} = \sqrt{\dfrac{I_1}{I_2}} = \sqrt{4} = 2$.`,
              r`$\dfrac{I_{\max}}{I_{\min}} = \left(\dfrac{A_1 + A_2}{A_1 - A_2}\right)^2 = \left(\dfrac{2 + 1}{2 - 1}\right)^2 = 9$.`
            ],
            answer: r`$I_{\max}/I_{\min} = 9$.`
          }
        ]
      },

      /* 12 — QUANG */
      {
        id: 'ban-mong',
        num: 12,
        section: 'Quang (3đ)',
        group: 'quang',
        title: 'Giao thoa bản mỏng & Nêm không khí',
        pdf: { file: 'tuan 11.pdf', page: 3, label: 'BT tuần 11 — 35.25, 35.26, 35.29' },
        theoryPdf: { file: 'tuan 11 chuong 13 14.pdf', page: 60, label: 'Slide 14.4 (tr. 60–71)' },
        method: [
          'Bước 1 — Ghi thứ tự 3 chiết suất $n_1$ (tới) → $n_2$ (màng) → $n_3$ (nền).',
          'Bước 2 — Đếm số lần đổi pha $\\pi$ khi phản xạ (mỗi lần đi từ nhỏ sang lớn tính 1 lần): **lẻ (1 lần)** → sáng $2n_2t = (m+\\frac{1}{2})\\lambda_0$, tối $2n_2t = m\\lambda_0$; **chẵn (0 hoặc 2 lần)** → đảo ngược lại!',
          'Bước 3 — Bề dày tối thiểu khác 0: chọn $m = 0$ (với $(m+\\frac{1}{2})\\lambda_0$) hoặc $m = 1$ (với $m\\lambda_0$).',
          'Với nêm không khí ($n_2 = 1$, góc nhỏ $\\alpha$): $\\Delta x = \\frac{\\lambda_0}{2\\alpha}$, bề dày $t = \\alpha x$.'
        ],
        traps: 'BẪY SỐ 1 CỦA MÔN: quên đếm đổi pha $\\pi$ ở cả HAI mặt phản xạ! BẪY SỐ 2: thay nhầm $\\lambda_n$ vào vế phải thay vì $\\lambda_0$ chân không.',
        problems: [
          {
            id: 'p12_1',
            source: 'Slide 14.4 · chuẩn thi chống phản xạ',
            difficulty: 'Chuẩn thi',
            title: 'Lớp phủ chống phản xạ MgF₂ trên kính',
            statement: r`Người ta phủ một lớp mỏng $\text{MgF}_2$ ($n_2 = 1{,}38$) lên mặt kính ($n_3 = 1{,}52$) trong không khí ($n_1 = 1{,}00$). Tính bề dày tối thiểu $t_{\min}$ của lớp phủ để triệt tiêu ánh sáng phản xạ có bước sóng $\lambda_0 = 550\text{ nm}$ (chiếu gần vuông góc).`,
            hints: [r`So sánh: $n_1 = 1{,}00 < n_2 = 1{,}38$ (đổi pha $\pi$ lần 1) VÀ $n_2 = 1{,}38 < n_3 = 1{,}52$ (đổi pha $\pi$ lần 2) ⇒ 2 lần (CHẴN)!`],
            steps: [
              r`Tổng số lần đổi pha: $2$ lần (chẵn) ⇒ không đổi pha tương đối.`,
              r`Điều kiện triệt tiêu (cực tiểu / tối): $2n_2 t = (m + \frac{1}{2})\lambda_0$.`,
              r`Bề dày tối thiểu ứng với $m = 0$: $t_{\min} = \dfrac{\lambda_0}{4n_2} = \dfrac{550\text{ nm}}{4\times 1{,}38} \approx 99{,}6\text{ nm}$.`
            ],
            answer: r`$t_{\min} = 99{,}6\text{ nm}$.`
          },
          {
            id: 'p12_2',
            source: 'tuan 11.pdf · mẫu 35.25 / 35.26',
            difficulty: 'Chuẩn thi',
            title: 'Giao thoa nêm không khí giữa hai tấm kính',
            statement: r`Hai tấm kính phẳng dài $L = 9{,}00\text{ cm}$ tiếp xúc nhau ở một cạnh, cạnh kia được chêm bằng một sợi dây mảnh tạo nêm không khí. Khi chiếu vuông góc ánh sáng $\lambda_0 = 589\text{ nm}$, khoảng cách giữa hai vân tối liên tiếp là $\Delta x = 1{,}50\text{ mm}$. Tính góc nêm $\alpha$ (rad) và đường kính sợi dây $h$.`,
            hints: [r`$\Delta x = \lambda_0/(2\alpha) \implies \alpha = \lambda_0/(2\Delta x)$, sau đó $h = \alpha L$ (với $\alpha$ nhỏ tính bằng rad).`],
            steps: [
              r`Góc nêm: $\alpha = \dfrac{\lambda_0}{2\Delta x} = \dfrac{589\times 10^{-9}}{2\times 1{,}50\times 10^{-3}} \approx 1{,}96\times 10^{-4}\text{ rad}$.`,
              r`Đường kính sợi dây chêm ở cuối tấm kính: $h = \alpha L = 1{,}963\times 10^{-4}\times 0{,}0900 \approx 1{,}77\times 10^{-5}\text{ m} = 17{,}7\ \mu\text{m}$.`
            ],
            answer: r`$\alpha = 1{,}96\times 10^{-4}\text{ rad}$; $h = 17{,}7\ \mu\text{m}$.`
          },
          {
            id: 'p12_3',
            source: 'Slide 14.4 · màng xà phòng',
            difficulty: 'Cơ bản',
            title: 'Màng xà phòng trong không khí',
            statement: r`Một màng xà phòng ($n_2 = 1{,}33$) nằm trong không khí ($n_1 = n_3 = 1{,}00$) được chiếu vuông góc bằng ánh sáng $\lambda_0 = 540\text{ nm}$. Tính bề dày tối thiểu của màng để nó phản xạ mạnh nhất (vân sáng).`,
            hints: [r`Mặt trước: $1{,}00 < 1{,}33$ (đổi pha $\pi$). Mặt sau: $1{,}33 > 1{,}00$ (không đổi pha). Tổng = 1 lần (LẺ).`],
            steps: [
              r`Có đúng 1 lần đổi pha $\pi$ ⇒ điều kiện cực đại (sáng): $2n_2 t = (m + \frac{1}{2})\lambda_0$.`,
              r`Với $m = 0$: $t_{\min} = \dfrac{\lambda_0}{4n_2} = \dfrac{540}{4\times 1{,}33} \approx 101{,}5\text{ nm}$.`
            ],
            answer: r`$t_{\min} = 101{,}5\text{ nm}$.`
          }
        ]
      }
    ]
  };
})();
