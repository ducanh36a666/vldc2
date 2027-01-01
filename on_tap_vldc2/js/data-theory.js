/* =========================================================
   VLDC2 · Lý thuyết 18 mục trọng tâm + 3 mục hỗ trợ Ch.14 + Các chương ngoài giới hạn
   ========================================================= */
(function () {
  'use strict';
  const r = String.raw;
  const D = window.VLDC2_DATA = window.VLDC2_DATA || {};

  D.theory = {
    topics: [
      {
        id: 'duong-suc-dien',
        num: 1,
        section: '1.6',
        chapter: 'Chương 1',
        group: 'Tĩnh điện',
        title: 'Đường sức điện trường',
        enTitle: 'Electric Field Lines',
        priority: 'mid',
        priorityLabel: 'Trung bình',
        pdf: { file: 'tuan 1 chuong 1 2.pdf', page: 50, range: 'tr. 50–51' },
        diagram: null,
        summary: 'Đường cong tưởng tượng giúp hình dung hướng và độ lớn tương đối của vectơ điện trường trong không gian.',
        easy: 'Hãy tưởng tượng đặt một điện tích thử dương nhỏ tại bất kỳ điểm nào: hướng mà nó bị đẩy đi chính là hướng tiếp tuyến của đường sức. Nơi nào đường vẽ càng dày (sít) thì điện trường càng mạnh.',
        frame: [
          'Định nghĩa: Đường sức điện trường là đường cong tưởng tượng sao cho tiếp tuyến tại mỗi điểm trùng với hướng của vectơ cường độ điện trường $\\vec{E}$ tại điểm đó.',
          'Chiều & nơi xuất phát/kết thúc: Đường sức bắt đầu từ điện tích dương (hoặc vô cực) và kết thúc ở điện tích âm (hoặc vô cực); không bao giờ tự khép kín đối với trường tĩnh điện.',
          'Ý nghĩa mật độ: Nơi các đường sức dày (sít nhau) có cường độ điện trường lớn; nơi thưa có cường độ điện trường nhỏ. Trong điện trường đều, các đường sức song song và cách đều nhau.',
          'Tính chất không cắt nhau: Hai đường sức không bao giờ cắt nhau vì tại mỗi điểm trong không gian, vectơ $\\vec{E}$ chỉ có một hướng xác định duy nhất.'
        ],
        formulas: [
          { tex: r`\(\vec{E} = \dfrac{\vec{F}}{q_0}\)`, note: 'Vectơ điện trường cùng chiều lực tác dụng lên điện tích thử dương q₀.' },
          { tex: r`\(\text{Số đường sức} \propto |q|\)`, note: 'Điện tích càng lớn thì số đường sức xuất phát/kết thúc càng nhiều.' }
        ],
        qa: [
          { q: 'Tại sao các đường sức điện trường không bao giờ cắt nhau?', a: 'Vì nếu hai đường sức cắt nhau tại một điểm P, tại P sẽ có hai tiếp tuyến khác nhau ứng với hai hướng của vectơ E — mâu thuẫn với tính duy nhất của cường độ điện trường tại mỗi điểm.' },
          { q: 'Nêu sự khác nhau cơ bản giữa đường sức điện trường tĩnh và đường sức từ trường.', a: 'Đường sức tĩnh điện hở (đi từ + sang −), còn đường sức từ luôn khép kín (không có đơn cực từ, đi ra cực N và vào cực S ở bên ngoài nam châm).' }
        ]
      },
      {
        id: 'luong-cuc-dien',
        num: 2,
        section: '1.7',
        chapter: 'Chương 1',
        group: 'Tĩnh điện',
        title: 'Lưỡng cực điện',
        enTitle: 'Electric Dipole',
        priority: 'high',
        priorityLabel: 'Cao',
        pdf: { file: 'tuan 1 chuong 1 2.pdf', page: 52, range: 'tr. 52–58' },
        diagram: 'dipole',
        summary: 'Hệ gồm hai điện tích bằng nhau về độ lớn, trái dấu (+q và −q), đặt cách nhau một khoảng d không đổi.',
        easy: 'Giống như một phân tử nước (đầu H hơi dương, đầu O hơi âm). Khi đặt vào điện trường đều, hai đầu bị kéo ngược chiều nhau nên tổng lực bằng 0, nhưng nó bị xoay cho đến khi thẳng hàng theo điện trường.',
        frame: [
          'Định nghĩa & mô-men lưỡng cực: Lưỡng cực điện gồm hai điện tích $+q$ và $-q$ cách nhau khoảng $d$. Vectơ mô-men lưỡng cực điện được định nghĩa $\\vec{p} = q\\vec{d}$, có độ lớn $p = qd$ (đơn vị C·m), hướng từ $-q$ sang $+q$.',
          'Lực & mô-men xoắn trong điện trường đều: Tổng lực điện tác dụng lên lưỡng cực bằng $0$ ($\\vec{F}_+ + \\vec{F}_- = \\vec{0}$), nhưng xuất hiện mô-men xoắn $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$ với độ lớn $\\tau = pE\\sin\\varphi$ có xu hướng xoay $\\vec{p}$ về cùng chiều $\\vec{E}$.',
          'Thế năng của lưỡng cực: $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\varphi$. Trạng thái cân bằng bền khi $\\varphi = 0^\\circ$ ($\\vec{p}\\parallel\\vec{E}$, $U_{\\min} = -pE$); cân bằng không bền khi $\\varphi = 180^\\circ$ ($U_{\\max} = +pE$).',
          'Ứng dụng: Giải thích sự định hướng của các phân tử phân cực (như H₂O) trong điện trường ngoài và cơ chế hoạt động của lò vi sóng, hiện tượng phân cực điện môi.'
        ],
        formulas: [
          { tex: r`\(\vec{p} = q\vec{d};\quad p = qd\ (\text{C}\cdot\text{m})\)`, note: 'd hướng từ điện tích âm (−q) đến điện tích dương (+q).' },
          { tex: r`\(\vec{\tau} = \vec{p}\times\vec{E};\quad \tau = pE\sin\varphi\)`, note: 'φ là góc giữa p và E; lực tổng hợp trong E đều bằng 0.' },
          { tex: r`\(U = -\vec{p}\cdot\vec{E} = -pE\cos\varphi\)`, note: 'Công của điện trường khi xoay từ φ₁ sang φ₂: W = U₁ − U₂.' }
        ],
        qa: [
          { q: 'Tại sao tổng lực tác dụng lên lưỡng cực trong điện trường đều bằng 0 nhưng nó vẫn quay?', a: 'Vì hai lực F₊ = +qE và F₋ = −qE cùng độ lớn, ngược chiều nhưng không cùng giá (tạo thành một ngẫu lực) nên sinh mô-men xoắn τ = pE sinφ ≠ 0.' },
          { q: 'Khi nào thế năng của lưỡng cực điện cực tiểu và cực đại?', a: 'Cực tiểu (cân bằng bền) khi p cùng chiều E (φ = 0°, U = −pE). Cực đại (cân bằng kém bền) khi p ngược chiều E (φ = 180°, U = +pE).' }
        ]
      },
      {
        id: 'mat-dang-the',
        num: 3,
        section: '3.4',
        chapter: 'Chương 3',
        group: 'Tĩnh điện',
        title: 'Bề mặt đẳng thế',
        enTitle: 'Equipotential Surfaces',
        priority: 'high',
        priorityLabel: 'Cao',
        pdf: { file: 'tuan 2 chuong 3.pdf', page: 29, range: 'tr. 29–32' },
        diagram: 'equipotential',
        summary: 'Tập hợp tất cả các điểm trong không gian có cùng một giá trị điện thế V.',
        easy: 'Tưởng tượng đường đồng mức trên bản đồ địa hình: đi dọc theo đường đồng mức thì độ cao không đổi nên không tốn công trọng lực. Mặt đẳng thế cũng vậy: dịch chuyển điện tích dọc theo nó thì điện trường không sinh công.',
        frame: [
          'Định nghĩa: Bề mặt đẳng thế là mặt ba chiều (hoặc đường đẳng thế trong mặt phẳng) gồm tất cả các điểm có cùng điện thế $V = \\text{const}$.',
          'Công dịch chuyển: Khi di chuyển một điện tích $q$ giữa hai điểm bất kỳ trên cùng một mặt đẳng thế, công của lực điện bằng $0$ vì $W_{AB} = q(V_A - V_B) = 0$.',
          'Quan hệ với điện trường: Đường sức điện trường luôn vuông góc với mặt đẳng thế tại mọi điểm ($\\vec{E}\\perp$ mặt đẳng thế) và hướng theo chiều điện thế giảm ($\\vec{E} = -\\nabla V$). Nơi các mặt đẳng thế vẽ sát nhau thì $E$ lớn.',
          'Tính chất trên vật dẫn cân bằng tĩnh điện: Vì $\\vec{E} = 0$ bên trong vật dẫn cân bằng, mọi điểm trong và trên bề mặt vật dẫn đều có cùng điện thế — toàn bộ vật dẫn là một khối đẳng thế.'
        ],
        formulas: [
          { tex: r`\(W_{AB} = q(V_A - V_B) = 0\ \text{khi } V_A = V_B\)`, note: 'Không tốn công khi dịch chuyển trên mặt đẳng thế.' },
          { tex: r`\(\vec{E} = -\nabla V;\quad E = -\dfrac{dV}{ds}\)`, note: 'E luôn hướng từ vùng V cao sang vùng V thấp.' }
        ],
        qa: [
          { q: 'Chứng minh đường sức điện trường phải vuông góc với mặt đẳng thế.', a: 'Xét dịch chuyển nhỏ dl nằm trên mặt đẳng thế: dV = −E·dl = 0. Vì E ≠ 0 và dl ≠ 0 nên cosφ = 0 ⇒ E ⊥ dl, tức đường sức vuông góc với mặt đẳng thế.' },
          { q: 'Hai mặt đẳng thế ứng với hai giá trị điện thế khác nhau có cắt nhau không?', a: 'Không. Nếu cắt nhau thì tại giao điểm điện thế đồng thời nhận hai giá trị khác nhau — vô lý.' }
        ]
      },
      {
        id: 'dien-moi',
        num: 4,
        section: '4.4–4.6',
        chapter: 'Chương 4',
        group: 'Tĩnh điện',
        title: 'Điện môi',
        enTitle: 'Dielectrics & Gauss Law in Dielectrics',
        priority: 'high',
        priorityLabel: 'Cao',
        pdf: { file: 'tuan 2 chuong 4.pdf', page: 20, range: 'tr. 20–33' },
        diagram: null,
        summary: 'Vật liệu cách điện bị phân cực trong điện trường ngoài, làm giảm điện trường tổng hợp K lần và tăng điện dung tụ điện K lần.',
        easy: 'Khi nhét tấm nhựa/giấy (điện môi) vào giữa hai bản tụ, các phân tử bên trong tự xoay nhẹ thành các nam châm điện tí hon ngược chiều điện trường ngoài, nên điện trường thực bên trong yếu đi K lần → tụ chứa được nhiều điện tích hơn với cùng hiệu điện thế.',
        frame: [
          'Khái niệm & hằng số điện môi: Điện môi là chất không dẫn điện (cách điện). Khi đặt điện môi đồng chất vào giữa hai bản tụ, điện dung tăng lên $K$ lần: $C = KC_0$, với $K = \\varepsilon/\\varepsilon_0 \\ge 1$ là hằng số điện môi.',
          'Hiện tượng phân cực & điện tích liên kết: Dưới tác dụng của điện trường ngoài $\\vec{E}_0$, các phân tử điện môi bị phân cực (lưỡng cực điện định hướng). Trên hai mặt điện môi xuất hiện điện tích liên kết (cảm ứng) mật độ $\\sigma_i = \\sigma(1 - 1/K)$ trái dấu với bản tụ gần nó.',
          'Điện trường & mật độ năng lượng trong điện môi: Điện trường của điện tích liên kết ngược chiều $\\vec{E}_0$ nên điện trường tổng hợp giảm $K$ lần: $E = E_0/K$. Mật độ năng lượng điện trường: $u = \\frac{1}{2}K\\varepsilon_0 E^2 = \\frac{1}{2}\\varepsilon E^2$.',
          'Định luật Gauss trong điện môi: $\\oint K\\vec{E}\\cdot d\\vec{A} = \\dfrac{Q_{\\text{tự do bên trong}}}{\\varepsilon_0}$, trong đó vế phải chỉ tính điện tích tự do (ảnh hưởng của điện tích liên kết đã được gói gọn trong hệ số $K$).'
        ],
        formulas: [
          { tex: r`\(K = \dfrac{C}{C_0} = \dfrac{E_0}{E} = \dfrac{V_0}{V}\ (Q=\text{const})\)`, note: 'Nếu tụ nối nguồn (V = const) thì Q = KQ₀ và C = KC₀.' },
          { tex: r`\(\sigma_i = \sigma\left(1 - \dfrac{1}{K}\right);\quad \varepsilon = K\varepsilon_0\)`, note: 'Điện tích liên kết trên bề mặt điện môi.' },
          { tex: r`\(\oint K\vec{E}\cdot d\vec{A} = \dfrac{Q_{\text{tự do trong}}}{\varepsilon_0}\)`, note: 'Định luật Gauss tổng quát trong môi trường điện môi.' }
        ],
        qa: [
          { q: 'Phân biệt trường hợp tụ điện cô lập và tụ điện vẫn nối nguồn khi chèn tấm điện môi K.', a: 'Tụ cô lập (Q = const): C tăng K lần, E và V giảm K lần, năng lượng U giảm K lần. Tụ nối nguồn (V = const): C tăng K lần, Q tăng K lần, E giữ nguyên, năng lượng U tăng K lần.' },
          { q: 'Tại sao định luật Gauss trong điện môi chỉ chứa Q tự do?', a: 'Vì điện tích liên kết sinh ra do phân cực tỉ lệ thuận với điện trường nên đã được đưa sang vế trái thông qua hằng số điện môi K.' }
        ]
      },
      {
        id: 'tu-truong',
        num: 5,
        section: '7.2',
        chapter: 'Chương 7',
        group: 'Từ trường',
        title: 'Từ trường',
        enTitle: 'Magnetic Field',
        priority: 'mid',
        priorityLabel: 'Trung bình',
        pdf: { file: 'tuan 5 chuong 7.pdf', page: 5, range: 'tr. 5–8' },
        diagram: 'rightHand',
        summary: 'Trường lực tồn tại xung quanh nam châm và điện tích chuyển động, tác dụng lực Lorentz lên điện tích chuyển động khác.',
        easy: 'Khác với điện trường tác dụng lực lên mọi điện tích (kể cả đứng yên), từ trường chỉ “quan tâm” đến điện tích ĐANG CHUYỂN ĐỘNG và luôn đẩy theo phương vuông góc với hướng bay.',
        frame: [
          'Nguồn gốc & định nghĩa: Từ trường sinh ra bởi nam châm vĩnh cửu, dòng điện và điện tích chuyển động. Đặc trưng tại mỗi điểm bởi vectơ cảm ứng từ $\\vec{B}$ (đơn vị SI: Tesla, $1\\text{ T} = 1\\text{ N/(A}\\cdot\\text{m)} = 10^4\\text{ G}$).',
          'Biểu thức lực từ (Lorentz): Hạt mang điện $q$ chuyển động với vận tốc $\\vec{v}$ trong từ trường $\\vec{B}$ chịu lực $\\vec{F} = q\\vec{v}\\times\\vec{B}$, độ lớn $F = |q|vB\\sin\\varphi$ ($\\varphi$ là góc giữa $\\vec{v}$ và $\\vec{B}$).',
          'Đặc điểm quan trọng: $\\vec{F}$ luôn vuông góc với cả $\\vec{v}$ và $\\vec{B}$. Do đó lực từ KHÔNG sinh công, không làm thay đổi độ lớn vận tốc (động năng) của hạt mà chỉ làm đổi hướng chuyển động.',
          'Quy tắc xác định chiều: Dùng quy tắc bàn tay phải cho tích có hướng $\\vec{v}\\times\\vec{B}$ (với $q > 0$); nếu $q < 0$ thì chiều $\\vec{F}$ ngược lại.'
        ],
        formulas: [
          { tex: r`\(\vec{F} = q\vec{v}\times\vec{B};\qquad F = |q|vB\sin\varphi\)`, note: 'F = 0 khi v = 0 hoặc v ∥ B (φ = 0°, 180°).' },
          { tex: r`\(B = \dfrac{F_{\max}}{|q|v};\qquad 1\text{ T} = 10^4\text{ G}\)`, note: 'Đơn vị Tesla (T) và Gauss (G).' }
        ],
        qa: [
          { q: 'Tại sao lực từ không bao giờ làm thay đổi tốc độ của hạt mang điện?', a: 'Vì F = qv × B luôn vuông góc với vận tốc v, nên công suất tức thời P = F·v = 0 ⇒ động năng K = ½mv² không đổi, chỉ hướng chuyển động thay đổi.' }
        ]
      },
      {
        id: 'duong-suc-tu-tu-thong',
        num: 6,
        section: '7.3',
        chapter: 'Chương 7',
        group: 'Từ trường',
        title: 'Đường sức từ & Từ thông',
        enTitle: 'Magnetic Field Lines & Magnetic Flux',
        priority: 'high',
        priorityLabel: 'Cao',
        pdf: { file: 'tuan 5 chuong 7.pdf', page: 9, range: 'tr. 9–12' },
        diagram: null,
        summary: 'Đường sức từ luôn khép kín (không có đơn cực từ); từ thông Φ_B đo số lượng đường sức từ xuyên qua một diện tích.',
        easy: 'Từ thông giống như lượng nước mưa rơi xuyên qua một khung lưới: khung đặt vuông góc với hướng mưa thì hứng nhiều nhất (cos0° = 1), đặt song song với hướng mưa thì hứng bằng 0 (cos90° = 0).',
        frame: [
          'Đường sức từ: Là đường cong tưởng tượng có tiếp tuyến tại mỗi điểm trùng hướng vectơ $\\vec{B}$; mật độ đường sức tỉ lệ với độ lớn $B$. Đường sức từ KHÔNG bao giờ cắt nhau và LUÔN là các đường cong khép kín (ngoài nam châm đi từ N sang S, bên trong từ S sang N).',
          'Định nghĩa từ thông: Từ thông qua diện tích $A$ là $\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A}$. Nếu từ trường đều xuyên qua mặt phẳng diện tích $A$: $\\Phi_B = BA\\cos\\varphi$, với $\\varphi$ là góc giữa $\\vec{B}$ và pháp tuyến $\\vec{n}$ của mặt.',
          'Đơn vị: Weber (Wb), $1\\text{ Wb} = 1\\text{ T}\\cdot\\text{m}^2 = 1\\text{ V}\\cdot\\text{s}$.',
          'Định luật Gauss cho từ trường: Với mọi mặt kín bất kỳ, tổng từ thông luôn bằng không: $\\oint \\vec{B}\\cdot d\\vec{A} = 0$. Ý nghĩa: trong tự nhiên không tồn tại đơn cực từ (cực N/S luôn đi kèm nhau).'
        ],
        formulas: [
          { tex: r`\(\Phi_B = \displaystyle\int \vec{B}\cdot d\vec{A} = BA\cos\varphi\)`, note: 'φ là góc giữa B và vectơ pháp tuyến n (không phải mặt phẳng!).' },
          { tex: r`\(\oint_{\text{kín}} \vec{B}\cdot d\vec{A} = 0\)`, note: 'Phương trình Maxwell thứ 2: không tồn tại đơn cực từ.' }
        ],
        qa: [
          { q: 'Phân biệt góc φ trong công thức Φ_B = BA cosφ với góc α giữa B và mặt phẳng khung dây.', a: 'φ là góc giữa B và pháp tuyến n, nên φ = 90° − α. Nếu đề cho góc giữa B và mặt phẳng khung là 30° thì φ = 60° (cos60° = 0,5).' }
        ]
      },
      {
        id: 'thi-nghiem-cam-ung',
        num: 7,
        section: '9.1',
        chapter: 'Chương 9',
        group: 'Cảm ứng & Maxwell',
        title: 'Thí nghiệm cảm ứng điện từ',
        enTitle: 'Induction Experiments',
        priority: 'veryhigh',
        priorityLabel: 'Cực trọng tâm',
        pdf: { file: 'tuan 6 chuong 9 10.pdf', page: 4, range: 'tr. 4–5' },
        diagram: null,
        summary: 'Mọi sự thay đổi từ thông qua mạch kín đều làm xuất hiện dòng điện cảm ứng trong mạch.',
        easy: 'Chỉ cần nam châm và cuộn dây “không đứng yên tương đối” với nhau (hoặc dòng ở cuộn bên cạnh thay đổi), kim điện kế sẽ lệch ngay — không cần bất kỳ cục pin nào nối vào cuộn dây.',
        frame: [
          'Mô tả 3 thí nghiệm cơ bản (Faraday, 1831): (1) Di chuyển nam châm lại gần hoặc ra xa cuộn dây kín nối với điện kế → kim lệch; khi nam châm đứng yên → kim về 0. (2) Đóng/mở khóa K hoặc thay đổi dòng điện ở cuộn dây 1 đặt gần cuộn dây 2 → cuộn 2 xuất hiện dòng tức thời. (3) Thay đổi diện tích hoặc quay khung dây trong từ trường đều → xuất hiện dòng cảm ứng.',
          'Kết luận chung: Hiện tượng cảm ứng điện từ chỉ xuất hiện khi có sự BIẾN THIÊN từ thông $\\Phi_B$ gửi qua mạch kín.',
          'Nguyên nhân sinh biến thiên từ thông: Từ $\\Phi_B = BA\\cos\\varphi$, có 3 cách làm thay đổi từ thông: thay đổi độ lớn $B$, thay đổi diện tích $A$, hoặc thay đổi góc $\\varphi$ (quay khung dây).',
          'Độ lớn dòng cảm ứng phụ thuộc vào tốc độ biến thiên từ thông (thao tác nhanh → kim lệch mạnh) và điện trở của mạch.'
        ],
        formulas: [
          { tex: r`\(\Phi_B = BA\cos\varphi \implies \Delta\Phi_B \ne 0 \Rightarrow I_{\text{cảm ứng}} \ne 0\)`, note: 'Thay đổi B, A hoặc góc φ đều sinh dòng điện cảm ứng.' }
        ],
        qa: [
          { q: 'Nếu đặt một khung dây kín đứng yên trong một từ trường rất mạnh nhưng không đổi thì có dòng điện cảm ứng không?', a: 'Không. Điều kiện sinh dòng điện cảm ứng là từ thông PHẢI biến thiên theo thời gian (dΦ_B/dt ≠ 0), không phải từ trường lớn hay nhỏ.' }
        ]
      },
      {
        id: 'faraday',
        num: 8,
        section: '9.2',
        chapter: 'Chương 9',
        group: 'Cảm ứng & Maxwell',
        title: 'Định luật Faraday',
        enTitle: "Faraday's Law of Induction",
        priority: 'veryhigh',
        priorityLabel: 'Cực trọng tâm',
        pdf: { file: 'tuan 6 chuong 9 10.pdf', page: 6, range: 'tr. 6–12' },
        diagram: null,
        summary: 'Độ lớn suất điện động cảm ứng tỉ lệ thuận với tốc độ biến thiên từ thông gửi qua mạch kín.',
        easy: 'Từ thông đổi càng nhanh (kéo nam châm càng nhanh hoặc cuộn càng nhiều vòng) thì “hiệu điện thế tự sinh” (suất điện động cảm ứng) càng lớn.',
        frame: [
          'Phát biểu: Suất điện động cảm ứng xuất hiện trong một mạch kín tỉ lệ với tốc độ biến thiên theo thời gian của từ thông gửi qua mạch đó.',
          'Biểu thức toán học: Với khung dây gồm 1 vòng: $\\varepsilon = -\\dfrac{d\\Phi_B}{dt}$. Với cuộn dây gồm $N$ vòng giống nhau: $\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}$.',
          'Ý nghĩa dấu trừ (−): Biểu thị chiều của suất điện động/dòng điện cảm ứng tuân theo định luật Lenz (chống lại nguyên nhân sinh ra nó).',
          'Hệ quả & ứng dụng: Dòng điện cảm ứng trong mạch điện trở $R$: $I = |\\varepsilon|/R$. Ứng dụng trong máy phát điện xoay chiều, micro điện động, cảm biến tốc độ, sạc không dây.'
        ],
        formulas: [
          { tex: r`\(\varepsilon = -N\dfrac{d\Phi_B}{dt};\qquad |\varepsilon_{\text{tb}}| = N\left|\dfrac{\Delta\Phi_B}{\Delta t}\right|\)`, note: 'Đơn vị ε: Volt (V) = Wb/s.' },
          { tex: r`\(\oint \vec{E}\cdot d\vec{l} = -\dfrac{d\Phi_B}{dt}\)`, note: 'Dạng tích phân (phương trình Maxwell thứ 3).' }
        ],
        qa: [
          { q: 'Nêu sự khác biệt giữa suất điện động cảm ứng và từ thông.', a: 'Từ thông Φ_B (Wb) cho biết tổng số đường sức từ đi qua diện tích; suất điện động cảm ứng ε (V) phụ thuộc vào TỐC ĐỘ THAY ĐỔI của Φ_B theo thời gian.' }
        ]
      },
      {
        id: 'lenz',
        num: 9,
        section: '9.3',
        chapter: 'Chương 9',
        group: 'Cảm ứng & Maxwell',
        title: 'Định luật Lenz',
        enTitle: "Lenz's Law",
        priority: 'veryhigh',
        priorityLabel: 'Cực trọng tâm',
        pdf: { file: 'tuan 6 chuong 9 10.pdf', page: 13, range: 'tr. 13–15' },
        diagram: 'lenz',
        summary: 'Dòng điện cảm ứng luôn có chiều sao cho từ trường do nó sinh ra chống lại sự biến thiên của từ thông ban đầu.',
        easy: 'Cuộn dây rất “bảo thủ”: từ thông đang TĂNG thì nó tạo từ trường ngược lại để kìm hãm; từ thông đang GIẢM thì nó tạo từ trường cùng chiều để níu kéo.',
        frame: [
          'Phát biểu: Chiều của suất điện động hoặc dòng điện cảm ứng luôn sao cho từ trường cảm ứng $\\vec{B}_c$ do nó sinh ra có xu hướng chống lại sự biến thiên của từ thông ngoài $\\Phi_B$ đã sinh ra nó.',
          'Quy trình 3 bước xác định chiều dòng cảm ứng: (1) Xác định chiều từ trường ngoài $\\vec{B}_0$. (2) Xác định $\\Phi_B$ đang tăng hay giảm: nếu tăng thì $\\vec{B}_c$ ngược chiều $\\vec{B}_0$; nếu giảm thì $\\vec{B}_c$ cùng chiều $\\vec{B}_0$. (3) Dùng quy tắc nắm bàn tay phải từ $\\vec{B}_c$ suy ra chiều $I_c$.',
          'Ý nghĩa vật lý: Định luật Lenz là hệ quả trực tiếp của định luật bảo toàn năng lượng — muốn duy trì dòng cảm ứng phải thực hiện công cơ học thắng lực cản từ trường.',
          'Lưu ý tránh nhầm: $\\vec{B}_c$ chống lại SỰ THAY ĐỔI của $\\Phi_B$, KHÔNG nhất thiết ngược chiều với $\\vec{B}_0$.'
        ],
        formulas: [
          { tex: r`\(\begin{cases}\Phi_B \text{ tăng} &\Rightarrow \vec{B}_c \uparrow\downarrow \vec{B}_0\\ \Phi_B \text{ giảm} &\Rightarrow \vec{B}_c \uparrow\uparrow \vec{B}_0\end{cases}\)`, note: 'Chống lại biến thiên từ thông, không chống lại chính B₀.' }
        ],
        qa: [
          { q: 'Tại sao định luật Lenz phù hợp với định luật bảo toàn năng lượng?', a: 'Nếu dòng cảm ứng hỗ trợ sự biến thiên từ thông (chẳng hạn hút nam châm ngày càng nhanh khi đẩy nhẹ), ta sẽ tạo ra cả động năng lẫn nhiệt năng mà không tốn công — trái với bảo toàn năng lượng.' }
        ]
      },
      {
        id: 'sdd-cam-ung',
        num: 10,
        section: '9.4',
        chapter: 'Chương 9',
        group: 'Cảm ứng & Maxwell',
        title: 'Suất điện động cảm ứng (chuyển động)',
        enTitle: 'Motional Electromotive Force',
        priority: 'veryhigh',
        priorityLabel: 'Cực trọng tâm',
        pdf: { file: 'tuan 6 chuong 9 10.pdf', page: 16, range: 'tr. 16–18' },
        diagram: null,
        summary: 'Khi một thanh dẫn chuyển động cắt các đường sức từ, lực Lorentz tách các điện tích về hai đầu thanh tạo nên suất điện động ε = BLv.',
        easy: 'Các electron tự do trong thanh kim loại đang chuyển động cùng thanh qua từ trường, nên chúng bị lực Lorentz đẩy dồn về một đầu thanh giống như một cục pin đang hoạt động.',
        frame: [
          'Cơ chế hình thành: Khi thanh dẫn dài $L$ chuyển động với vận tốc $\\vec{v}$ trong từ trường $\\vec{B}$, lực từ $\\vec{F}_B = q\\vec{v}\\times\\vec{B}$ tách các electron về một đầu thanh, tạo điện trường tĩnh cân bằng bên trong thanh khi hở mạch.',
          'Biểu thức tổng quát & trường hợp đặc biệt: $\\varepsilon = \\oint (\\vec{v}\\times\\vec{B})\\cdot d\\vec{l}$. Khi thanh thẳng dài $L$ chuyển động vuông góc với thanh và với $\\vec{B}$: $\\varepsilon = BLv$.',
          'Khi nối thanh trượt lên ray kim loại tạo mạch kín (tổng trở $R$): Dòng điện cảm ứng $I = \\dfrac{BLv}{R}$, chịu lực từ cản chuyển động $F = BIL = \\dfrac{B^2L^2v}{R}$.',
          'Kiểm chứng bảo toàn năng lượng: Công suất cơ học để kéo thanh đều $P_{\\text{cơ}} = Fv = \\dfrac{B^2L^2v^2}{R}$ đúng bằng công suất tỏa nhiệt $P_{\\text{nhiệt}} = I^2R$.'
        ],
        formulas: [
          { tex: r`\(\varepsilon = BLv\quad (\vec{v}\perp\vec{B},\ \vec{L}\perp\vec{B},\ \vec{v}\perp\vec{L})\)`, note: 'Suất điện động cảm ứng trên thanh dẫn chuyển động.' },
          { tex: r`\(I = \dfrac{BLv}{R};\qquad P_{\text{nhiệt}} = I^2R = F_{\text{kéo}}v\)`, note: 'Năng lượng cơ học chuyển hóa thành điện năng và nhiệt.' }
        ],
        qa: [
          { q: 'Thanh kim loại chuyển động song song với vectơ cảm ứng từ B thì có xuất hiện suất điện động cảm ứng không?', a: 'Không. Vì v ∥ B nên tích có hướng v × B = 0, lực Lorentz bằng 0 và thanh không cắt đường sức từ.' }
        ]
      },
      {
        id: 'dien-truong-cam-ung',
        num: 11,
        section: '9.5',
        chapter: 'Chương 9',
        group: 'Cảm ứng & Maxwell',
        title: 'Điện trường cảm ứng (điện trường xoáy)',
        enTitle: 'Induced Electric Field',
        priority: 'high',
        priorityLabel: 'Cao',
        pdf: { file: 'tuan 6 chuong 9 10.pdf', page: 19, range: 'tr. 19–21' },
        diagram: null,
        summary: 'Từ trường biến thiên theo thời gian sinh ra một điện trường có đường sức khép kín và tính chất không bảo toàn.',
        easy: 'Khác với điện trường do điện tích đứng yên (có cực + và −, đường sức hở), điện trường cảm ứng không cần bất kỳ điện tích nào — nó tự cuộn thành vòng tròn kín xung quanh vùng có từ trường đang thay đổi.',
        frame: [
          'Bản chất: Khi một mạch đứng yên nằm trong vùng từ trường biến thiên, xuất hiện suất điện động cảm ứng chứng tỏ có một điện trường cảm ứng $\\vec{E}$ sinh ra ngay cả trong chân không (không cần vật dẫn).',
          'Biểu thức (Faraday tổng quát): $\\oint \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d\\Phi_B}{dt} \\ne 0$. Với vòng tròn bán kính $r$ đồng trục với vùng từ trường đều biến thiên (trong phạm vi $r \\le R$): $E = \\dfrac{r}{2}\\left|\\dfrac{dB}{dt}\\right|$.',
          'So sánh với điện trường tĩnh: Điện trường tĩnh là trường bảo toàn ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$, có thế năng/điện thế, đường sức hở). Điện trường cảm ứng là trường KHÔNG bảo toàn (điện trường xoáy, $\\oint \\vec{E}\\cdot d\\vec{l} \\ne 0$, không định nghĩa được điện thế, đường sức khép kín).',
          'Ứng dụng: Là nền tảng để dẫn ra phương trình sóng điện từ và nguyên lý máy gia tốc betatron.'
        ],
        formulas: [
          { tex: r`\(\oint \vec{E}\cdot d\vec{l} = -\dfrac{d\Phi_B}{dt}\)`, note: 'Công của điện trường cảm ứng trên vòng kín khác 0.' },
          { tex: r`\(E(r) = \dfrac{1}{2\pi r}\left|\dfrac{d\Phi_B}{dt}\right|\)`, note: 'Áp dụng cho đường tròn đối xứng bán kính r.' }
        ],
        qa: [
          { q: 'Nêu 3 điểm khác nhau giữa điện trường tĩnh điện và điện trường cảm ứng.', a: '(1) Nguồn sinh: điện tích đứng yên vs từ trường biến thiên. (2) Đường sức: hở (từ + sang −) vs khép kín. (3) Tính chất: bảo toàn (∮E·dl = 0, có điện thế V) vs không bảo toàn (∮E·dl ≠ 0, không có điện thế).' }
        ]
      },
      {
        id: 'dong-dien-xoay',
        num: 12,
        section: '9.6',
        chapter: 'Chương 9',
        group: 'Cảm ứng & Maxwell',
        title: 'Dòng điện xoáy (Foucault)',
        enTitle: 'Eddy Currents',
        priority: 'mid',
        priorityLabel: 'Trung bình',
        pdf: { file: 'tuan 6 chuong 9 10.pdf', page: 22, range: 'tr. 22' },
        diagram: null,
        summary: 'Dòng điện cảm ứng chạy thành các vòng khép kín bên trong khối vật dẫn lớn khi từ thông qua nó biến thiên.',
        easy: 'Thay vì chảy trong một sợi dây mảnh, khi một tấm kim loại đặc nằm trong từ trường thay đổi, dòng điện cảm ứng tự xoáy tròn ngay trong lòng tấm kim loại giống như xoáy nước.',
        frame: [
          'Định nghĩa: Dòng điện xoáy (dòng Foucault) là dòng điện cảm ứng khép kín xuất hiện bên trong khối vật dẫn khi khối đó chuyển động trong từ trường hoặc đặt trong từ trường biến thiên theo thời gian.',
          'Tác dụng vật lý: (1) Tác dụng nhiệt mạnh theo định luật Joule–Lenz ($P = I^2R$). (2) Tác dụng từ chống lại chuyển động/biến thiên từ thông theo định luật Lenz (tạo lực hãm điện từ).',
          'Ứng dụng có lợi: Bếp từ (nấu nóng đáy nồi kim loại), lò nung cảm ứng nấu chảy kim loại, phanh điện từ trên tàu cao tốc, máy dò kim loại.',
          'Tác hại & cách khắc phục: Gây hao phí nhiệt trong lõi thép máy biến áp, động cơ điện. Khắc phục bằng cách ghép lõi thép từ nhiều lá thép mỏng cách điện với nhau (làm tăng điện trở cản đường đi của dòng xoáy).'
        ],
        formulas: [
          { tex: r`\(P_{\text{hao phí}} \propto I_{\text{xoáy}}^2 R \implies \text{ghép lá thép mỏng cách điện}\)`, note: 'Cắt nhỏ tiết diện vòng xoáy để tăng điện trở và giảm tổn hao nhiệt.' }
        ],
        qa: [
          { q: 'Tại sao lõi sắt của máy biến áp không được đúc đặc mà phải ghép từ nhiều lá thép mỏng cách điện?', a: 'Để hạn chế dòng điện xoáy (Foucault) chạy thành vòng lớn trong lõi thép, qua đó giảm mạnh hao phí điện năng tỏa nhiệt và tránh làm nóng hỏng máy.' }
        ]
      },
      {
        id: 'dong-dien-dich-maxwell',
        num: 13,
        section: '9.7',
        chapter: 'Chương 9',
        group: 'Cảm ứng & Maxwell',
        title: 'Dòng điện dịch & Phương trình Maxwell',
        enTitle: 'Displacement Current & Maxwell Equations',
        priority: 'veryhigh',
        priorityLabel: 'Cực trọng tâm',
        pdf: { file: 'tuan 6 chuong 9 10.pdf', page: 23, range: 'tr. 23–29' },
        diagram: null,
        summary: 'Maxwell bổ sung dòng điện dịch do điện trường biến thiên vào định luật Ampère, hoàn thiện 4 phương trình cơ bản của điện từ học.',
        easy: 'Giữa hai bản tụ đang nạp điện không hề có electron bay qua, nhưng từ trường vẫn tồn tại như thể có dòng điện đi xuyên qua khe hở đó! Maxwell gọi sự biến thiên của thông lượng điện giữa hai bản là “dòng điện dịch”.',
        frame: [
          'Sự chưa hoàn chỉnh của định luật Ampère: Khi nạp tụ điện, chọn mặt phẳng cắt ngang dây dẫn thì có dòng dẫn $I_C$; chọn mặt cong lọt vào khe giữa hai bản tụ thì $I_C = 0$ → mâu thuẫn.',
          'Khái niệm dòng điện dịch (Maxwell): Điện trường biến thiên giữa hai bản tụ tương đương với một dòng điện dịch $i_D = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}$ (mật độ $\\vec{j}_D = \\varepsilon_0\\dfrac{d\\vec{E}}{dt}$). Giữa hai bản tụ, $i_D = I_C$ nên dòng điện toàn phần $I_C + i_D$ luôn liên tục.',
          'Định luật Ampère–Maxwell: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_C + \\varepsilon_0\\dfrac{d\\Phi_E}{dt}\\right)$. Ý nghĩa: Từ trường có thể sinh ra bởi dòng điện dẫn HOẶC bởi điện trường biến thiên.',
          'Hệ 4 phương trình Maxwell dạng tích phân: (1) Gauss điện, (2) Gauss từ, (3) Faraday, (4) Ampère–Maxwell — thống nhất toàn bộ hiện tượng điện và từ cổ điển.'
        ],
        formulas: [
          { tex: r`\(i_D = \varepsilon_0\dfrac{d\Phi_E}{dt};\qquad \vec{j}_D = \varepsilon_0\dfrac{d\vec{E}}{dt}\)`, note: 'Dòng điện dịch không phải chuyển động của hạt mang điện thực.' },
          { tex: r`\(\begin{aligned}\oint\vec{E}\cdot d\vec{A} &= \frac{Q}{\varepsilon_0}\\ \oint\vec{B}\cdot d\vec{A} &= 0\\ \oint\vec{E}\cdot d\vec{l} &= -\frac{d\Phi_B}{dt}\\ \oint\vec{B}\cdot d\vec{l} &= \mu_0 I_C + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}\end{aligned}\)`, note: 'Hệ 4 phương trình Maxwell dạng tích phân (chân không).' }
        ],
        qa: [
          { q: 'Dòng điện dịch khác dòng điện dẫn ở điểm nào?', a: 'Dòng điện dẫn do sự chuyển động có hướng của các hạt mang điện (electron, ion) và gây tỏa nhiệt Joule. Dòng điện dịch gắn với điện trường biến thiên (∂E/∂t), tồn tại ngay cả trong chân không và không gây tỏa nhiệt Joule.' }
        ]
      },
      {
        id: 'maxwell-song-dien-tu',
        num: 14,
        section: '12.1',
        chapter: 'Chương 12',
        group: 'Cảm ứng & Maxwell',
        title: 'Phương trình Maxwell & Sóng điện từ',
        enTitle: 'Maxwell Equations & Electromagnetic Waves',
        priority: 'veryhigh',
        priorityLabel: 'Cực trọng tâm',
        pdf: { file: 'tuan 9 chuong 12.pdf', page: 4, range: 'tr. 4–10' },
        diagram: null,
        summary: 'Từ sự ghép cặp giữa phương trình Faraday và Ampère–Maxwell trong chân không suy ra sự tồn tại của sóng điện từ tự lan truyền với tốc độ ánh sáng c.',
        easy: 'Điện trường biến thiên sinh từ trường biến thiên; từ trường biến thiên lại sinh điện trường biến thiên. Cứ thế hai trường “nuôi nhau” lao đi trong không gian chân không — đó chính là sóng điện từ (và ánh sáng!).',
        frame: [
          'Điều kiện trong chân không (không nguồn): $Q = 0$ và $I_C = 0$. Hai phương trình xoáy trở nên hoàn toàn đối xứng: $\\oint\\vec{E}\\cdot d\\vec{l} = -\\dfrac{d\\Phi_B}{dt}$ và $\\oint\\vec{B}\\cdot d\\vec{l} = \\mu_0\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$.',
          'Cơ chế lan truyền: Một điện trường biến thiên theo thời gian tạo ra một từ trường biến thiên; từ trường biến thiên này lại sinh ra một điện trường biến thiên ở lân cận → tạo thành nhiễu loạn điện từ tự duy trì truyền đi trong không gian mà không cần môi trường vật chất.',
          'Phương trình sóng điện từ: Từ hệ Maxwell suy ra $\\dfrac{\\partial^2 E}{\\partial x^2} = \\mu_0\\varepsilon_0\\dfrac{\\partial^2 E}{\\partial t^2}$ (tương tự cho $B$). So với phương trình sóng tổng quát có tốc độ $c$: $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3{,}00\\times 10^8\\text{ m/s}$.',
          'Ý nghĩa lịch sử: Chứng minh ánh sáng là một loại sóng điện từ, thống nhất Điện học, Từ học và Quang học.'
        ],
        formulas: [
          { tex: r`\(\dfrac{\partial^2 E}{\partial x^2} = \varepsilon_0\mu_0\dfrac{\partial^2 E}{\partial t^2};\qquad c = \dfrac{1}{\sqrt{\varepsilon_0\mu_0}}\)`, note: 'Trong môi trường điện môi/từ: v = 1/√(εμ) = c/√(K·K_m).' }
        ],
        qa: [
          { q: 'Tại sao sóng điện từ truyền được trong chân không còn sóng âm thì không?', a: 'Sóng âm là dao động cơ học cần phần tử vật chất truyền lực. Sóng điện từ là sự chuyển hóa liên tục qua lại giữa điện trường biến thiên và từ trường biến thiên nên tự lan truyền được trong chân không.' }
        ]
      },
      {
        id: 'song-dien-tu-phang',
        num: 15,
        section: '12.2',
        chapter: 'Chương 12',
        group: 'Cảm ứng & Maxwell',
        title: 'Sóng điện từ phẳng & Tốc độ ánh sáng',
        enTitle: 'Plane EM Waves & Speed of Light',
        priority: 'high',
        priorityLabel: 'Cao',
        pdf: { file: 'tuan 9 chuong 12.pdf', page: 11, range: 'tr. 11–27' },
        diagram: null,
        summary: 'Sóng điện từ phẳng là sóng ngang trong đó E, B và phương truyền lập thành tam diện thuận, dao động cùng pha và thỏa E = cB.',
        easy: 'Hình dung sóng truyền theo trục x (ngón giữa), điện trường E dao động thẳng đứng trục y, từ trường B dao động nằm ngang trục z. Hai anh bạn E và B luôn đạt đỉnh cùng lúc (cùng pha) và vuông góc nhau.',
        frame: [
          'Khái niệm sóng phẳng: Sóng điện từ phẳng truyền theo một phương (vd. trục $x$) sao cho tại mỗi thời điểm, $\\vec{E}$ và $\\vec{B}$ đều đồng nhất trên mọi mặt phẳng vuông góc với phương truyền (mặt sóng phẳng).',
          'Tính chất sóng ngang & tam diện thuận: $\\vec{E} \\perp \\vec{k}$, $\\vec{B} \\perp \\vec{k}$ và $\\vec{E} \\perp \\vec{B}$. Hướng truyền sóng trùng với hướng của tích có hướng $\\vec{E} \\times \\vec{B}$ (vectơ Poynting $\\vec{S} = \\frac{1}{\\mu_0}\\vec{E}\\times\\vec{B}$).',
          'Mối liên hệ biên độ & pha: $\\vec{E}$ và $\\vec{B}$ luôn dao động CÙNG PHA theo thời gian và không gian, độ lớn liên hệ bởi $E = cB$ (trong chân không) hoặc $E = vB$ (trong môi trường).',
          'Tốc độ truyền sóng: $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} = \\lambda f \\approx 2{,}998\\times 10^8\\text{ m/s}$. Trong môi trường có hằng số điện môi $K$ và độ từ thẩm tương đối $K_m$: $v = \\dfrac{c}{\\sqrt{KK_m}}$.'
        ],
        formulas: [
          { tex: r`\(\vec{E}\perp\vec{B}\perp\vec{v};\quad \hat{v} \parallel \vec{E}\times\vec{B};\quad E = cB\)`, note: 'Sóng ngang, E và B luôn cùng pha.' },
          { tex: r`\(c = \dfrac{1}{\sqrt{\varepsilon_0\mu_0}} = \lambda f;\qquad v = \dfrac{c}{n} = \dfrac{1}{\sqrt{\varepsilon\mu}}\)`, note: 'Mối liên hệ giữa bước sóng λ, tần số f và tốc độ truyền.' }
        ],
        qa: [
          { q: 'Nếu tại một thời điểm sóng điện từ truyền theo +x và vectơ E hướng theo +y thì vectơ B hướng theo chiều nào?', a: 'Theo quy tắc tam diện thuận: E × B hướng theo +x. Với E theo +y, ta phải có B hướng theo +z (vì ĵ × k̂ = î).' }
        ]
      },
      {
        id: 'ban-chat-anh-sang',
        num: 16,
        section: '13.1',
        chapter: 'Chương 13',
        group: 'Quang học',
        title: 'Bản chất của ánh sáng',
        enTitle: 'The Nature of Light',
        priority: 'mid',
        priorityLabel: 'Trung bình',
        pdf: { file: 'tuan 11 chuong 13 14.pdf', page: 5, range: 'tr. 5–9' },
        diagram: null,
        summary: 'Ánh sáng có lưỡng tính sóng–hạt: thể hiện tính sóng trong giao thoa/nhiễu xạ và tính hạt trong tương tác năng lượng với vật chất.',
        easy: 'Ánh sáng giống như một “diễn viên hai vai”: khi bay trong không gian nó cư xử như làn sóng (giao thoa được), nhưng khi đập vào kim loại hay mắt người nó truyền năng lượng từng gói nhỏ (photon) như hạt.',
        frame: [
          'Lịch sử ngắn gọn: Thế kỷ XVII có mô hình hạt (Newton) và mô hình sóng (Huygens). Thế kỷ XIX, thí nghiệm giao thoa (Young) và lý thuyết Maxwell khẳng định ánh sáng là sóng điện từ. Đầu thế kỷ XX, hiệu ứng quang điện (Einstein) chứng tỏ ánh sáng còn có tính chất hạt.',
          'Tính chất sóng: Thể hiện rõ qua các hiện tượng giao thoa, nhiễu xạ, phân cực, tán sắc. Ánh sáng khả kiến có bước sóng trong chân không khoảng $380\\text{–}760\\text{ nm}$ (tím → đỏ).',
          'Tính chất hạt: Năng lượng ánh sáng được truyền đi theo từng lượng tử (photon) mang năng lượng $\\varepsilon = hf = hc/\\lambda$.',
          'Kết luận hiện đại: Ánh sáng có LƯỠNG TÍNH SÓNG–HẠT (wave–particle duality). Khi truyền đi nó biểu hiện tính sóng; khi phát xạ và hấp thụ năng lượng nó biểu hiện tính hạt.'
        ],
        formulas: [
          { tex: r`\(c = \lambda_0 f;\qquad v = \dfrac{c}{n};\qquad \lambda_n = \dfrac{\lambda_0}{n}\)`, note: 'Khi đổi môi trường, tần số f không đổi; chỉ v và λ thay đổi.' }
        ],
        qa: [
          { q: 'Khi ánh sáng đơn sắc truyền từ không khí vào thủy tinh, đại lượng nào không đổi, đại lượng nào thay đổi?', a: 'Tần số f (và màu sắc ánh sáng) không đổi. Tốc độ v = c/n và bước sóng λ_n = λ₀/n đều giảm n lần.' }
        ]
      },
      {
        id: 'tan-sac',
        num: 17,
        section: '13.4',
        chapter: 'Chương 13',
        group: 'Quang học',
        title: 'Tán sắc ánh sáng',
        enTitle: 'Dispersion',
        priority: 'mid',
        priorityLabel: 'Trung bình',
        pdf: { file: 'tuan 11 chuong 13 14.pdf', page: 23, range: 'tr. 23–24' },
        diagram: null,
        summary: 'Sự phụ thuộc của chiết suất môi trường (và tốc độ truyền ánh sáng) vào bước sóng/tần số, làm chùm sáng trắng bị tách thành dải màu.',
        easy: 'Khi ánh sáng trắng đi qua lăng kính, tia tím bị bẻ cong (lệch) mạnh hơn tia đỏ vì thủy tinh có chiết suất lớn hơn đối với ánh sáng tím → chùm trắng xòe ra như cầu vồng.',
        frame: [
          'Định nghĩa: Tán sắc là hiện tượng chiết suất $n$ của một môi trường trong suốt phụ thuộc vào bước sóng (hoặc tần số) ánh sáng, khiến tốc độ truyền $v = c/n$ khác nhau đối với các ánh sáng đơn sắc khác nhau.',
          'Quy luật tán sắc thông thường (thủy tinh, nước): Bước sóng càng ngắn (tần số càng lớn) thì chiết suất $n$ càng lớn: $n_{\\text{tím}} > n_{\\text{lục}} > n_{\\text{đỏ}}$.',
          'Hệ quả qua lăng kính: Khi chiếu ánh sáng trắng qua lăng kính, theo định luật Snell $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$, tia tím lệch nhiều nhất và tia đỏ lệch ít nhất → thu được quang phổ liên tục (đỏ → tím).',
          'Ứng dụng & tự nhiên: Giải thích hiện tượng cầu vồng (khúc xạ + phản xạ trong giọt nước mưa), máy quang phổ lăng kính, hiện tượng sắc sai ở thấu kính quang học.'
        ],
        formulas: [
          { tex: r`\(n = n(\lambda);\qquad n_{\text{tím}} > n_{\text{đỏ}} \implies D_{\text{tím}} > D_{\text{đỏ}}\)`, note: 'Ánh sáng tím bị khúc xạ lệch về đáy lăng kính mạnh nhất.' }
        ],
        qa: [
          { q: 'Trong chân không có xảy ra hiện tượng tán sắc ánh sáng không?', a: 'Không. Trong chân không, mọi ánh sáng đơn sắc đều truyền cùng tốc độ c (chiết suất n = 1 không phụ thuộc bước sóng).' }
        ]
      },
      {
        id: 'huygens',
        num: 18,
        section: '13.7',
        chapter: 'Chương 13',
        group: 'Quang học',
        title: 'Nguyên lý Huygens',
        enTitle: "Huygens' Principle",
        priority: 'high',
        priorityLabel: 'Cao',
        pdf: { file: 'tuan 11 chuong 13 14.pdf', page: 36, range: 'tr. 36–41' },
        diagram: null,
        summary: 'Mỗi điểm trên một mặt sóng có thể coi là một nguồn phát sóng cầu thứ cấp; mặt sóng mới là mặt bao ngoài của các sóng cầu đó.',
        easy: 'Thả một hòn đá xuống hồ tạo gợn tròn (mặt sóng). Hãy tưởng tượng mỗi giọt nước trên gợn tròn đó lại tự rung lên phát ra gợn tròn tí hon mới — đường bao bên ngoài tất cả các gợn tí hon ấy chính là mặt sóng ở giây tiếp theo.',
        frame: [
          'Phát biểu nguyên lý: Mọi điểm trên một mặt sóng ở thời điểm $t$ có thể được xem như là một nguồn phát sóng cầu thứ cấp có cùng tốc độ truyền và cùng tần số với sóng ban đầu. Mặt sóng ở thời điểm $t + \\Delta t$ là mặt bao (envelope) tiếp xúc với tất cả các mặt sóng cầu thứ cấp bán kính $r = v\\Delta t$.',
          'Ý nghĩa hình học: Từ mặt sóng phẳng suy ra sóng phẳng truyền thẳng; từ mặt sóng cầu suy ra sóng cầu mở rộng. Các tia sáng luôn vuông góc với mặt sóng.',
          'Giải thích định luật phản xạ: Xét mặt sóng phẳng tới mặt gương phẳng góc $\\theta_1$, sóng thứ cấp phản xạ tạo mặt sóng mới cho $\\theta_r = \\theta_1$.',
          'Giải thích định luật khúc xạ (Snell): Khi đi từ môi trường 1 (tốc độ $v_1$) sang môi trường 2 (tốc độ $v_2$), trong cùng thời gian $\\Delta t$ mặt sóng thứ cấp đi được quãng đường $v_1\\Delta t$ và $v_2\\Delta t$, suy ra $\\dfrac{\\sin\\theta_1}{\\sin\\theta_2} = \\dfrac{v_1}{v_2} = \\dfrac{n_2}{n_1}$.'
        ],
        formulas: [
          { tex: r`\(r_{\text{thứ cấp}} = v\Delta t;\qquad \dfrac{\sin\theta_1}{\sin\theta_2} = \dfrac{v_1}{v_2} = \dfrac{n_2}{n_1}\)`, note: 'Suy trực tiếp định luật Snell từ nguyên lý Huygens.' }
        ],
        qa: [
          { q: 'Nguyên lý Huygens giúp giải thích những hiện tượng sóng nào?', a: 'Giải thích trực quan sự truyền thẳng, phản xạ, khúc xạ ánh sáng và là cơ sở (kết hợp Fresnel) để giải thích hiện tượng nhiễu xạ sóng.' }
        ]
      },
      /* ---- 3 mục hỗ trợ Chương 14 (phục vụ bài tập 3đ Quang) ---- */
      {
        id: 'giao-thoa-hai-nguon',
        num: 19,
        section: '14.1–14.2',
        chapter: 'Chương 14',
        group: 'Quang học (Bài tập)',
        title: 'Giao thoa hai nguồn kết hợp (khe Young)',
        enTitle: 'Two-Source Interference',
        priority: 'veryhigh',
        priorityLabel: 'Hỗ trợ 3đ Quang',
        pdf: { file: 'tuan 11 chuong 13 14.pdf', page: 42, range: 'tr. 42–55' },
        diagram: 'young',
        summary: 'Nền tảng lý thuyết trực tiếp cho Dạng 10 — nguồn kết hợp, hiệu quang trình, điều kiện cực đại/cực tiểu và khoảng vân Young.',
        easy: 'Hai khe S₁, S₂ đóng vai trò như hai vòi sóng giống hệt nhau. Tại điểm nào trên màn mà sóng từ 2 khe tới “đồng nhịp” (lệch nguyên bước sóng) thì cộng hưởng sáng rực; “lệch nửa nhịp” thì triệt tiêu tối om.',
        frame: [
          'Điều kiện nguồn kết hợp: Hai nguồn phát sóng cùng tần số và có hiệu pha ban đầu không đổi theo thời gian.',
          'Hiệu đường đi (quang trình): Với khe Young cách nhau $d$, màn cách $R \\gg d$: $\\Delta r = r_2 - r_1 = d\\sin\\theta \\approx \\dfrac{dy}{R}$.',
          'Điều kiện vân sáng/tối (2 nguồn cùng pha): Vân sáng khi $\\Delta r = m\\lambda$ ($m = 0, \\pm 1, \\pm 2, \\dots$); vân tối khi $\\Delta r = (m + \\frac{1}{2})\\lambda$.',
          'Vị trí vân & khoảng vân: $y_m = m\\dfrac{\\lambda R}{d}$; khoảng cách giữa hai vân sáng (hoặc tối) liên tiếp là khoảng vân $i = \\dfrac{\\lambda R}{d}$.'
        ],
        formulas: [
          { tex: r`\(d\sin\theta = m\lambda\ (\text{sáng});\quad d\sin\theta = \left(m+\tfrac12\right)\lambda\ (\text{tối})\)`, note: 'Điều kiện tổng quát khi chưa xấp xỉ góc nhỏ.' },
          { tex: r`\(y_m = \dfrac{m\lambda R}{d};\qquad i = \dfrac{\lambda R}{d}\)`, note: 'Xấp xỉ góc nhỏ (sinθ ≈ tanθ = y/R).' }
        ],
        qa: [
          { q: 'Nếu tăng khoảng cách giữa hai khe d lên gấp đôi thì khoảng vân i trên màn thay đổi thế nào?', a: 'Vì i = λR/d tỉ lệ nghịch với d nên khoảng vân i giảm đi một nửa (các vân xít lại gần nhau hơn).' }
        ]
      },
      {
        id: 'cuong-do-giao-thoa',
        num: 20,
        section: '14.3',
        chapter: 'Chương 14',
        group: 'Quang học (Bài tập)',
        title: 'Cường độ trong các vân giao thoa',
        enTitle: 'Intensity in Interference Patterns',
        priority: 'veryhigh',
        priorityLabel: 'Hỗ trợ 3đ Quang',
        pdf: { file: 'tuan 11 chuong 13 14.pdf', page: 56, range: 'tr. 56–59' },
        diagram: 'young',
        summary: 'Nền tảng lý thuyết cho Dạng 11 — liên hệ cường độ sáng I với độ lệch pha φ giữa hai sóng kết hợp.',
        easy: 'Không chỉ biết chỗ nào sáng nhất (I₀) và tối nhất (0), công thức cos²(φ/2) cho ta biết độ sáng chính xác tại MỌI điểm bất kỳ nằm giữa một vân sáng và một vân tối.',
        frame: [
          'Độ lệch pha từ hiệu quang trình: $\\varphi = \\dfrac{2\\pi}{\\lambda}\\Delta r = \\dfrac{2\\pi d\\sin\\theta}{\\lambda} \\approx \\dfrac{2\\pi dy}{\\lambda R}$.',
          'Cường độ 2 sóng cùng biên độ ($I_1 = I_2$): $I = I_0\\cos^2\\left(\\dfrac{\\varphi}{2}\\right)$ với $I_0 = I_{\\max} = 4I_1$.',
          'Cường độ 2 sóng khác biên độ: $I = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\varphi$; do đó $I_{\\max} = (\\sqrt{I_1}+\\sqrt{I_2})^2$, $I_{\\min} = (\\sqrt{I_1}-\\sqrt{I_2})^2$.',
          'Độ tương phản / kiểm tra đơn vị: Luôn đặt máy tính ở chế độ **RAD** khi tính $\\cos^2(\\varphi/2)$ với $\\varphi$ chứa $\\pi$.'
        ],
        formulas: [
          { tex: r`\(I = I_0\cos^2\left(\dfrac{\varphi}{2}\right) = I_0\cos^2\left(\dfrac{\pi d y}{\lambda R}\right)\)`, note: 'Hai nguồn kết hợp cùng biên độ (I₀ = 4I₁).' },
          { tex: r`\(\dfrac{I_{\max}}{I_{\min}} = \left(\dfrac{A_1 + A_2}{A_1 - A_2}\right)^2 = \left(\dfrac{\sqrt{I_1}+\sqrt{I_2}}{\sqrt{I_1}-\sqrt{I_2}}\right)^2\)`, note: 'Dùng khi đề cho hai nguồn không cùng biên độ/cường độ.' }
        ],
        qa: [
          { q: 'Tại vị trí vân sáng, năng lượng từ hai nguồn có tự nhiên tăng lên gấp 4 không?', a: 'Năng lượng tổng cộng được bảo toàn (bằng 2I₁ trên trung bình toàn màn): nó chỉ bị tái phân bố lại — dồn vào vân sáng (4I₁) và rút khỏi vân tối (0).' }
        ]
      },
      {
        id: 'giao-thoa-ban-mong',
        num: 21,
        section: '14.4',
        chapter: 'Chương 14',
        group: 'Quang học (Bài tập)',
        title: 'Giao thoa trong bản mỏng',
        enTitle: 'Interference in Thin Films',
        priority: 'veryhigh',
        priorityLabel: 'Hỗ trợ 3đ Quang',
        pdf: { file: 'tuan 11 chuong 13 14.pdf', page: 60, range: 'tr. 60–71' },
        diagram: 'thinFilm',
        summary: 'Nền tảng lý thuyết cho Dạng 12 — màng xà phòng, lớp phủ chống phản xạ MgF₂, và nêm không khí giữa hai bản kính.',
        easy: 'Một tia sáng chiếu vào màng mỏng tách thành 2 tia phản xạ: tia trên phản xạ ở mặt trước, tia dưới chui vào trong màng (chạy quãng đường 2nt) rồi phản xạ ở mặt sau. Chú ý duy nhất: tia nào phản xạ ở mặt “cứng hơn” (n nhỏ → n lớn) sẽ bị lật pha nửa bước sóng!',
        frame: [
          'Hiệu quang trình (chiếu gần vuông góc): Tia 2 đi trong bản mỏng chiết suất $n_2$, bề dày $t$ nhiều hơn tia 1 một quãng đường hình học $2t$, tương ứng hiệu quang trình $2n_2t$.',
          'Quy tắc đổi pha khi phản xạ: Sóng phản xạ bị đổi pha $\\pi$ (tương đương lệch thêm $\\lambda_0/2$) khi đi từ môi trường chiết suất nhỏ sang lớn ($n_{\\text{tới}} < n_{\\text{phản xạ}}$); KHÔNG đổi pha khi $n_{\\text{tới}} > n_{\\text{phản xạ}}$.',
          'Hai trường hợp công thức (với $\\lambda_0$ trong chân không): (a) **Không đổi pha tương đối** (0 hoặc 2 lần đổi pha): sáng $2n_2t = m\\lambda_0$, tối $2n_2t = (m+\\frac{1}{2})\\lambda_0$. (b) **Đúng 1 lần đổi pha** (vd: không khí – xà phòng – không khí, hoặc không khí – MgF₂ – kính): sáng $2n_2t = (m+\\frac{1}{2})\\lambda_0$, tối $2n_2t = m\\lambda_0$.',
          'Nêm không khí ($n = 1$ giữa hai bản kính): Có 1 lần đổi pha tại mặt dưới nêm → vân tối tại $2t = m\\lambda_0$ (vân tại mép tiếp xúc $t = 0$ là vân TỐI). Khoảng cách hai vân liên tiếp: $\\Delta x = \\dfrac{\\lambda_0}{2\\alpha}$.'
        ],
        formulas: [
          { tex: r`\(\text{1 lần đổi pha } \pi:\ \begin{cases}2nt = (m+\tfrac12)\lambda_0 & \text{sáng}\\ 2nt = m\lambda_0 & \text{tối}\end{cases}\)`, note: 'Màng xà phòng, nêm không khí, lớp phủ MgF₂ trên kính.' },
          { tex: r`\(\text{0 hoặc 2 lần đổi pha } \pi:\ \begin{cases}2nt = m\lambda_0 & \text{sáng}\\ 2nt = (m+\tfrac12)\lambda_0 & \text{tối}\end{cases}\)`, note: 'Ví dụ: không khí (1) – dầu (1,2) – kính (1,5) với n₁ < n₂ < n₃? Chú ý kiểm tra từng mặt!' }
        ],
        qa: [
          { q: 'Lớp phủ chống phản xạ MgF₂ (n = 1,38) trên kính (n = 1,52) có bề dày tối thiểu bao nhiêu để triệt tiêu phản xạ ánh sáng λ₀?', a: 'Cả hai mặt đều có n_tới < n_phản xạ (1 < 1,38 và 1,38 < 1,52) ⇒ 2 lần đổi pha ⇒ không đổi pha tương đối. Cực tiểu (tối): 2nt = ½λ₀ ⇒ t_min = λ₀/(4n).' }
        ]
      }
    ],

    outOfScope: [
      {
        id: 'ch5-bg',
        chapter: 'Chương 5 (Nền tảng hỗ trợ)',
        file: 'tuan 3 chuong 5 6.pdf',
        page: 3,
        badge: 'Dùng làm nền',
        summary: 'Dòng điện, điện trở và suất điện động — không thi trực tiếp lý thuyết/bài tập riêng, nhưng CẦN nhớ công thức cơ bản để giải Kirchhoff và mạch RC.',
        points: [
          'Cường độ dòng điện $I = dQ/dt$, mật độ dòng $J = I/A = nqv_d$.',
          'Điện trở dây dẫn $R = \\rho L/A$; định luật Ohm $U = IR$.',
          'Hiệu điện thế hai cực nguồn đang phát: $U = \\mathcal{E} - Ir$ (nếu đang nạp: $U = \\mathcal{E} + Ir$).',
          'Công suất điện: $P = UI = I^2R = U^2/R$.'
        ]
      },
      {
        id: 'ch10-out',
        chapter: 'Chương 10 — Độ tự cảm',
        file: 'tuan 6 chuong 9 10.pdf',
        page: 30,
        badge: 'NGOÀI GIỚI HẠN',
        summary: 'Hỗ cảm, tự cảm, cuộn cảm, năng lượng từ trường và mạch R-L / L-C.',
        points: [
          'Hỗ cảm $M$ và tự cảm $L = N\\Phi_B/I$ (đơn vị Henry, H).',
          'Suất điện động tự cảm: $\\varepsilon = -L\\,dI/dt$.',
          'Năng lượng từ trường trong cuộn cảm: $U_B = \\frac{1}{2}LI^2$; mật độ năng lượng $u_B = B^2/(2\\mu_0)$.'
        ]
      },
      {
        id: 'ch11-out',
        chapter: 'Chương 11 — Dòng điện xoay chiều (AC)',
        file: 'tuan 8 chuong 11.pdf',
        page: 1,
        badge: 'NGOÀI GIỚI HẠN',
        summary: 'Giản đồ pha, điện kháng $Z_L, Z_C$, mạch RLC nối tiếp, công suất tiêu thụ, cộng hưởng và máy biến áp.',
        points: [
          'Cảm kháng $Z_L = \\omega L$, dung kháng $Z_C = 1/(\\omega C)$, tổng trở $Z = \\sqrt{R^2 + (Z_L - Z_C)^2}$.',
          'Cộng hưởng khi $Z_L = Z_C \\iff \\omega_0 = 1/\\sqrt{LC}$ (dòng hiệu dụng cực đại).',
          'Công suất trung bình $P = U_{\\text{rms}}I_{\\text{rms}}\\cos\\varphi$; máy biến áp $U_2/U_1 = N_2/N_1$.'
        ]
      },
      {
        id: 'ch15-out',
        chapter: 'Chương 15 — Nhiễu xạ & Cách tử',
        file: 'tuan 12 chuong 15.pdf',
        page: 1,
        badge: 'NGOÀI GIỚI HẠN',
        summary: 'Nhiễu xạ qua 1 khe hẹp, nhiều khe, cách tử nhiễu xạ, tia X Bragg và giới hạn phân giải lỗ tròn.',
        points: [
          'Cực tiểu nhiễu xạ qua 1 khe bề rộng $a$: $a\\sin\\theta = m\\lambda$ ($m = \\pm 1, \\pm 2, \\dots$).',
          'Cực đại cách tử chu kỳ $d$: $d\\sin\\theta = m\\lambda$ (màu sắc tách rõ hơn so với 2 khe).',
          'Định luật Bragg cho tia X: $2d\\sin\\theta = m\\lambda$.'
        ]
      },
      {
        id: 'ch16-17-out',
        chapter: 'Chương 16 & 17 — Quang lượng tử & Vật lý nguyên tử',
        file: 'tuan 14 chuong 16 17.pdf',
        page: 1,
        badge: 'NGOÀI GIỚI HẠN',
        summary: 'Photon, hiệu ứng quang điện, tán xạ Compton, sóng de Broglie, mô hình nguyên tử Bohr và Laser.',
        points: [
          'Năng lượng photon: $E = hf = hc/\\lambda$. Quang điện: $K_{\\max} = hf - A$.',
          'Bước sóng de Broglie của hạt có động lượng $p = mv$: $\\lambda = h/p = h/(mv)$.',
          'Mức năng lượng hiđrô (Bohr): $E_n = -13{,}6/n^2\\text{ eV}$ ($n = 1, 2, 3, \\dots$).'
        ]
      }
    ]
  };
})();
