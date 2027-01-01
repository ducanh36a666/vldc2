/* =========================================================
   VLDC2 · Lộ trình 12 buổi + chuẩn bị tài liệu + bảng phân loại 22 PDF
   ========================================================= */
(function () {
  'use strict';
  const r = String.raw;
  const D = window.VLDC2_DATA = window.VLDC2_DATA || {};

  const theory = (id, label) => ({ label: label || 'Mở lý thuyết', tab: 'theory', id });
  const prob = (id, label) => ({ label: label || 'Luyện dạng bài', tab: 'problems', id });
  const exam = (id, label) => ({ label: label || 'Vào đề thi thử', tab: 'exams', examId: id });
  const doc = (id, label) => ({ label: label || 'Tài liệu A4', tab: 'docs', docId: id });
  const pdf = (file, page, label) => ({ label: label || `PDF tr. ${page}`, file, page });

  D.roadmap = {
    sessions: [
      {
        id: 's1', number: 1, title: 'Tổng quan chiến lược + Giao thoa hai nguồn & cường độ vân', duration: '2–2,5 giờ', focus: ['Quang 3đ', 'Khởi động'],
        goal: 'Nắm bản đồ 10 điểm, nhận diện 3 dạng Quang và ăn chắc nền tảng giao thoa Young ngay buổi đầu để tạo đà.',
        tasks: [
          { id: 's1t1', text: 'Đọc kỹ cấu trúc đề 3đ Lý thuyết + 4đ Điện–Từ + 3đ Quang và xem bảng phân loại tài liệu bên dưới.', links: [doc('formula', 'Xem Tờ công thức A4')] },
          { id: 's1t2', text: 'Học lý thuyết 14.1–14.2: hiệu quang trình, điều kiện vân sáng/tối, thí nghiệm Young, khoảng vân i = λR/d.', links: [theory('giao-thoa-hai-nguon', 'Lý thuyết: Giao thoa hai nguồn'), pdf('tuan 11 chuong 13 14.pdf', 42, 'Slide tr. 42–55')] },
          { id: 's1t3', text: 'Học lý thuyết 14.3: độ lệch pha φ = 2πΔr/λ, cường độ I = I₀cos²(φ/2), cách đổi sang y và θ.', links: [theory('cuong-do-giao-thoa', 'Lý thuyết: Cường độ vân'), pdf('tuan 11 chuong 13 14.pdf', 56, 'Slide tr. 56–59')] },
          { id: 's1t4', text: 'Làm dạng 10 (2 nguồn) và dạng 11 (cường độ vân): ít nhất 2 bài mỗi dạng, ghi lại lỗi sai.', links: [prob('giao-thoa-hai-nguon', 'Dạng 10: Giao thoa 2 nguồn'), prob('cuong-do-van', 'Dạng 11: Cường độ vân')] },
          { id: 's1t5', text: 'Tự viết vào sổ tay 4 công thức Quang: i = λR/d; y_m = mλR/d; Δr = d sinθ; I = I₀cos²(πdy/λR).' }
        ]
      },
      {
        id: 's2', number: 2, title: 'Giao thoa bản mỏng + Lý thuyết Quang (13.1, 13.4, 13.7)', duration: '2–2,5 giờ', focus: ['Quang 3đ', 'Hoàn tất Quang'],
        goal: 'Hoàn tất trọn vẹn phần Quang 3 điểm: bản mỏng, đổi pha π, tán sắc và nguyên lý Huygens.',
        tasks: [
          { id: 's2t1', text: 'Học lý thuyết 14.4: đổi pha π khi n₁ < n₂; điều kiện bản mỏng khi có/không có đảo pha tương đối; nêm không khí; lớp phủ chống phản xạ.', links: [theory('giao-thoa-ban-mong', 'Lý thuyết: Bản mỏng'), pdf('tuan 11 chuong 13 14.pdf', 60, 'Slide tr. 60–71')] },
          { id: 's2t2', text: 'Học 3 mục lý thuyết Quang còn lại: bản chất ánh sáng (13.1), tán sắc (13.4), nguyên lý Huygens (13.7).', links: [theory('ban-chat-anh-sang', '13.1 Bản chất ánh sáng'), theory('tan-sac', '13.4 Tán sắc'), theory('huygens', '13.7 Nguyên lý Huygens')] },
          { id: 's2t3', text: 'Xem lại slide tr. 5–9, 23–24, 36–41 và tự vẽ sơ đồ đường đi tia sáng + mặt sóng Huygens.', links: [pdf('tuan 11 chuong 13 14.pdf', 5, 'Slide tr. 5–9'), pdf('tuan 11 chuong 13 14.pdf', 36, 'Slide tr. 36–41')] },
          { id: 's2t4', text: 'Làm dạng 12 (bản mỏng): bài nêm không khí, nêm có bề dày h và lớp phủ MgF₂.', links: [prob('ban-mong', 'Dạng 12: Bản mỏng')] },
          { id: 's2t5', text: 'Tự kiểm tra nhanh 5 câu: vì sao vân trung tâm nêm không khí tối? Phân biệt n₁ < n₂ < n₃ và n₁ < n₂ > n₃.', links: [doc('formula', 'Tờ công thức — mục Quang'), doc('frames', 'Khung trả lời Huygens')] }
        ]
      },
      {
        id: 's3', number: 3, title: 'Tĩnh điện 1 — Điện trường, lực điện, đường sức & lưỡng cực', duration: '2–2,5 giờ', focus: ['Điện 4đ', 'Lý thuyết'],
        goal: 'Tính lực và điện trường bằng chồng chất; nắm 2 chuyên đề lý thuyết đường sức và lưỡng cực.',
        tasks: [
          { id: 's3t1', text: 'Học lý thuyết 1.6 Đường sức điện trường và 1.7 Lưỡng cực điện (vectơ p, mô-men xoắn, thế năng).', links: [theory('duong-suc-dien', '1.6 Đường sức điện'), theory('luong-cuc-dien', '1.7 Lưỡng cực điện'), pdf('tuan 1 chuong 1 2.pdf', 50, 'Slide tr. 50–58')] },
          { id: 's3t2', text: 'Xem lý thuyết nền 1.3–1.5 (điện tích, Coulomb, điện trường, chồng chất) để tra cứu khi làm bài.', links: [pdf('tuan 1 chuong 1 2.pdf', 17, 'Slide tr. 17–49')] },
          { id: 's3t3', text: 'Làm dạng 1: bài 21.20 (chồng chất 1D), bài 21.25 (proton hãm trong điện trường), bài biến thể tìm điểm E = 0.', links: [prob('dien-truong-luc', 'Dạng 1: Điện trường & lực điện')] },
          { id: 's3t4', text: 'Làm lại bài 21.20 và 21.25 bằng tay, không nhìn lời giải; đối chiếu đáp án và ghi lỗi sai vào sổ.', links: [pdf('tuan 1.pdf', 1, 'Bài tập tuần 1 — tr. 1–3')] },
          { id: 's3t5', text: 'Học thuộc khung 4 ý của 2 chuyên đề lý thuyết vừa học (mỗi ý 1 câu ngắn).', links: [doc('frames', 'Khung trả lời 18 câu')] }
        ]
      },
      {
        id: 's4', number: 4, title: 'Tĩnh điện 2 — Định luật Gauss & ứng dụng', duration: '2–2,5 giờ', focus: ['Điện 4đ', 'Trọng tâm'],
        goal: 'Thành thạo quy trình chọn mặt Gauss đối xứng và tính E cho cầu – trụ – tấm phẳng.',
        tasks: [
          { id: 's4t1', text: 'Đọc lý thuyết Gauss: thông lượng điện, định luật Gauss, ứng dụng cho cầu/trụ/tấm phẳng.', links: [pdf('tuan 1 chuong 1 2.pdf', 59, 'Slide tr. 59–96')] },
          { id: 's4t2', text: 'Làm dạng 2: bài 22.4 (thông lượng trụ), 22.14 (cầu dẫn đặc), 22.9 (vỏ cầu mỏng tích điện).', links: [prob('gauss', 'Dạng 2: Gauss & ứng dụng')] },
          { id: 's4t3', text: 'Làm thêm bài tập tuần 1 phần Chương 2 (tr. 4–6): chọn các bài 22.4, 22.9, 22.14, 22.19.', links: [pdf('tuan 1.pdf', 4, 'Bài tập tuần 1 — tr. 4–6')] },
          { id: 's4t4', text: 'Tự vẽ bảng 4 hình đối xứng: cầu / trụ / tấm phẳng / vỏ cầu và ghi E tương ứng.', links: [doc('formula', 'Tờ công thức — mục Gauss')] }
        ]
      },
      {
        id: 's5', number: 5, title: 'Lý thuyết Bề mặt đẳng thế & Điện môi', duration: '2 giờ', focus: ['Lý thuyết', 'Điện môi'],
        goal: 'Nắm chắc 2 chuyên đề lý thuyết hay hỏi (3.4 và 4.4–4.6) và vận dụng K, E = E₀/K, Gauss trong điện môi.',
        tasks: [
          { id: 's5t1', text: 'Học lý thuyết 3.4: định nghĩa mặt đẳng thế, tính chất, E ⊥ mặt đẳng thế, vật dẫn cân bằng, định lý hốc rỗng.', links: [theory('mat-dang-the', '3.4 Mặt đẳng thế'), pdf('tuan 2 chuong 3.pdf', 29, 'Slide tr. 29–32')] },
          { id: 's5t2', text: 'Học lý thuyết 4.4–4.6: hiện tượng phân cực, hằng số điện môi K, E = E₀/K, điện tích liên kết, Gauss trong điện môi.', links: [theory('dien-moi', '4.4–4.6 Điện môi'), pdf('tuan 2 chuong 4.pdf', 20, 'Slide tr. 20–33')] },
          { id: 's5t3', text: 'Giải lại ví dụ 4.10 (tụ có/không điện môi) và ví dụ 4.12 (tụ cầu có điện môi) để kiểm tra hiểu bản chất.', links: [pdf('tuan 2 chuong 4.pdf', 24, 'Ví dụ 4.10 — tr. 24')] },
          { id: 's5t4', text: 'Tự trả lời 4 câu hỏi trong thẻ lý thuyết 3 và 4, sau đó mở đáp án đối chiếu.', links: [theory('mat-dang-the', 'Câu hỏi 3.4'), theory('dien-moi', 'Câu hỏi 4.4–4.6')] }
        ]
      },
      {
        id: 's6', number: 6, title: 'Mạch điện một chiều — Kirchhoff & mạch RC', duration: '2–2,5 giờ', focus: ['Điện 4đ', 'Trọng tâm'],
        goal: 'Giải được mạch 2 vòng bằng Kirchhoff và thành thạo công thức nạp/xả RC.',
        tasks: [
          { id: 's6t1', text: 'Ôn nền Chương 5: U = IR, P = I²R = U²/R, nguồn có điện trở trong U = ε − Ir (chỉ học công thức, không sa đà).', links: [pdf('tuan 3 chuong 5 6.pdf', 17, 'Slide tr. 17–20')] },
          { id: 's6t2', text: 'Học quy tắc Kirchhoff nút và vòng (mục 6.1–6.2), xem ví dụ mạch cầu.', links: [pdf('tuan 3 chuong 5 6.pdf', 31, 'Slide tr. 31–44')] },
          { id: 's6t3', text: 'Học mạch RC (mục 6.4): nạp q = Cε(1 − e^(−t/τ)), xả q = Q₀e^(−t/τ), τ = RC; xem ví dụ 6.12–6.13.', links: [pdf('tuan 3 chuong 5 6.pdf', 49, 'Slide tr. 49–53')] },
          { id: 's6t4', text: 'Làm dạng 3 (Kirchhoff) và dạng 4 (RC): bài 26.39* và 2 bài biến thể.', links: [prob('kirchhoff', 'Dạng 3: Kirchhoff'), prob('rc', 'Dạng 4: Mạch RC')] },
          { id: 's6t5', text: 'Làm chọn lọc bài tập tuần 3 phần Chương 6 (tr. 3–4): 26.18, 26.24, 26.39.', links: [pdf('tuan 3.pdf', 3, 'Bài tập tuần 3 — tr. 3–4')] }
        ]
      },
      {
        id: 's7', number: 7, title: 'Từ trường 1 — Lý thuyết từ trường, từ thông + hạt tích điện & lực từ dây dẫn', duration: '2–2,5 giờ', focus: ['Điện 4đ', 'Lý thuyết'],
        goal: 'Nắm lý thuyết từ trường/từ thông; giải được bài hạt trong từ trường và lực từ lên dây dẫn.',
        tasks: [
          { id: 's7t1', text: 'Học lý thuyết 7.2 Từ trường: F = qv×B, quy tắc bàn tay phải, lực từ trên hạt tích điện.', links: [theory('tu-truong', '7.2 Từ trường'), pdf('tuan 5 chuong 7.pdf', 5, 'Slide tr. 5–8')] },
          { id: 's7t2', text: 'Học lý thuyết 7.3: đường sức từ, từ thông Φ_B = BA cosφ, định luật Gauss cho từ trường.', links: [theory('duong-suc-tu-tu-thong', '7.3 Đường sức từ & từ thông'), pdf('tuan 5 chuong 7.pdf', 9, 'Slide tr. 9–12')] },
          { id: 's7t3', text: 'Học 7.4–7.6: quỹ đạo tròn R = mv/(qB), chu kỳ T, lực từ F = BIL sinθ.', links: [pdf('tuan 5 chuong 7.pdf', 13, 'Slide tr. 13–25')] },
          { id: 's7t4', text: 'Làm dạng 5 (hạt tích điện: 27.15/27.16, 27.19, 27.31) và dạng 6 (lực từ dây dẫn).', links: [prob('hat-trong-tu-truong', 'Dạng 5: Hạt trong từ trường'), prob('luc-tu-day', 'Dạng 6: Lực từ dây dẫn')] },
          { id: 's7t5', text: 'Bài tập tuần 5 tr. 1–4: làm 27.1, 27.15, 27.19, 27.31; ghi chú hình vẽ và chiều lực.', links: [pdf('tuan 5.pdf', 1, 'Bài tập tuần 5 — tr. 1–4')] }
        ]
      },
      {
        id: 's8', number: 8, title: 'Từ trường 2 — Điện tích chuyển động, dây thẳng & vòng dây tròn', duration: '2–2,5 giờ', focus: ['Điện 4đ', 'Tính toán'],
        goal: 'Tính B bằng Biot–Savart/Ampere cho dây thẳng, vòng dây; xử lý chồng chất từ trường.',
        tasks: [
          { id: 's8t1', text: 'Học 8.1 Từ trường của điện tích chuyển động: B = (μ₀/4π)qv sinφ/r², hướng theo v×r̂.', links: [pdf('tuan 5 chuong 8.pdf', 3, 'Slide tr. 3–5')] },
          { id: 's8t2', text: 'Học 8.3–8.5: B dây thẳng = μ₀I/(2πr), lực giữa hai dây song song, B vòng dây tại tâm và trên trục.', links: [pdf('tuan 5 chuong 8.pdf', 9, 'Slide tr. 9–16')] },
          { id: 's8t3', text: 'Làm dạng 7 (điện tích chuyển động), dạng 8 (dây thẳng), dạng 9 (vòng dây tròn).', links: [prob('tu-truong-dien-tich', 'Dạng 7: Điện tích chuyển động'), prob('tu-truong-day-thang', 'Dạng 8: Dây thẳng'), prob('tu-truong-vong-day', 'Dạng 9: Vòng dây tròn')] },
          { id: 's8t4', text: 'Bài tập tuần 5 tr. 5–8: làm 28.3, 28.21, 28.23, 28.34 và bài 28.29 (lực giữa hai dây).', links: [pdf('tuan 5.pdf', 5, 'Bài tập tuần 5 — tr. 5–8')] }
        ]
      },
      {
        id: 's9', number: 9, title: 'Lý thuyết Cảm ứng điện từ — trọn cụm 7 mục Chương 9', duration: '2,5 giờ', focus: ['Lý thuyết', 'Cực trọng tâm'],
        goal: 'Đây là cụm lý thuyết xương sống (7/18 mục): học kỹ khung trả lời từng mục và tự giải thích bằng ví dụ.',
        tasks: [
          { id: 's9t1', text: 'Học 9.1 Thí nghiệm + 9.2 Định luật Faraday: Φ_B, ε = −N dΦ_B/dt, ví dụ vòng dây và thanh trượt.', links: [theory('thi-nghiem-cam-ung', '9.1 Thí nghiệm cảm ứng'), theory('faraday', '9.2 Định luật Faraday'), pdf('tuan 6 chuong 9 10.pdf', 4, 'Slide tr. 4–12')] },
          { id: 's9t2', text: 'Học 9.3 Định luật Lenz + 9.4 Suất điện động cảm ứng (thanh chuyển động ε = BLv).', links: [theory('lenz', '9.3 Định luật Lenz'), theory('sdd-cam-ung', '9.4 Suất điện động cảm ứng'), pdf('tuan 6 chuong 9 10.pdf', 13, 'Slide tr. 13–18')] },
          { id: 's9t3', text: 'Học 9.5 Điện trường cảm ứng (không bảo toàn) + 9.6 Dòng điện xoáy (ứng dụng phanh điện từ, lò cảm ứng).', links: [theory('dien-truong-cam-ung', '9.5 Điện trường cảm ứng'), theory('dong-dien-xoay', '9.6 Dòng điện xoáy'), pdf('tuan 6 chuong 9 10.pdf', 19, 'Slide tr. 19–22')] },
          { id: 's9t4', text: 'Học 9.7 Dòng điện dịch i_D = ε₀dΦ_E/dt và 4 phương trình Maxwell dạng tích phân.', links: [theory('dong-dien-dich-maxwell', '9.7 Dòng điện dịch & Maxwell'), pdf('tuan 6 chuong 9 10.pdf', 23, 'Slide tr. 23–29')] },
          { id: 's9t5', text: 'Tự vấn đáp 7 khung lý thuyết không nhìn tài liệu; mở đáp án đối chiếu và ghi các từ khóa còn thiếu.', links: [doc('frames', 'Khung trả lời 18 câu'), theory('faraday', 'Kiểm tra 9.2')] },
          { id: 's9t6', text: 'Làm nhanh các bài tập tuần 6 tr. 1–3 (Chương 9) nếu còn thời gian.', links: [pdf('tuan 6.pdf', 1, 'Bài tập tuần 6 — tr. 1–3')] }
        ]
      },
      {
        id: 's10', number: 10, title: 'Maxwell & Sóng điện từ phẳng + tổng rà soát 18 mục lý thuyết', duration: '2–2,5 giờ', focus: ['Lý thuyết', 'Maxwell'],
        goal: 'Khép kín 18 mục lý thuyết, đặc biệt 2 mục Chương 12 và mối liên hệ điện–từ–ánh sáng.',
        tasks: [
          { id: 's10t1', text: 'Học 12.1 Phương trình Maxwell và sóng điện từ: 4 phương trình dạng vi phân, dẫn ra phương trình sóng, c = 1/√(ε₀μ₀).', links: [theory('maxwell-song-dien-tu', '12.1 Maxwell & sóng điện từ'), pdf('tuan 9 chuong 12.pdf', 4, 'Slide tr. 4–10')] },
          { id: 's10t2', text: 'Học 12.2 Sóng điện từ phẳng: tính chất ngang E ⊥ B ⊥ k, E = cB, quy tắc bàn tay phải, phân cực.', links: [theory('song-dien-tu-phang', '12.2 Sóng điện từ phẳng'), pdf('tuan 9 chuong 12.pdf', 11, 'Slide tr. 11–27')] },
          { id: 's10t3', text: 'Rà soát 18 mục lý thuyết: đánh dấu mục đã thuộc, mục cần ôn lại; với mục chưa thuộc, viết lại khung 4 ý từ trí nhớ.', links: [doc('frames', 'Khung trả lời 18 câu')] },
          { id: 's10t4', text: 'Học nhanh bảng các chương NGOÀI GIỚI HẠN (Ch.10, 11, 15, 16–17) để không bỡ ngỡ nếu đề có câu mở rộng.', links: [theory('ngoai-gioi-han', 'Các chương ngoài giới hạn')] },
          { id: 's10t5', text: 'Ôn Tờ công thức A4 và làm 10 thẻ Flashcard phần Lý thuyết/Trọng tâm.', links: [doc('formula', 'Tờ công thức A4'), doc('constants', 'Bảng hằng số & quy ước')] }
        ]
      },
      {
        id: 's11', number: 11, title: 'Thi thử Đề 1 & Đề 2 (90 phút/đề) + vá lỗ hổng', duration: '3,5–4 giờ', focus: ['Luyện đề', 'Chấm điểm'],
        goal: 'Làm quen áp lực thời gian, tự chấm theo biểu điểm, xác định chính xác lỗ hổng để sửa.',
        tasks: [
          { id: 's11t1', text: 'Làm Đề 1 (Cơ bản) trong 90 phút, không xem tài liệu; nộp bài rồi tự chấm từng ý theo rubric.', links: [exam('exam1', 'Đề 1 — Cơ bản')] },
          { id: 's11t2', text: 'Chữa kỹ các câu mất điểm Đề 1; ghi vào sổ lỗi sai: lỗi kiến thức / lỗi tính toán / lỗi trình bày.', links: [doc('formula', 'Tờ công thức A4')] },
          { id: 's11t3', text: 'Làm Đề 2 (Chuẩn đề thi thật) trong 90 phút; ưu tiên trình bày rõ từng bước để tự chấm được điểm thành phần.', links: [exam('exam2', 'Đề 2 — Chuẩn đề thi')] },
          { id: 's11t4', text: 'Làm lại các dạng bài mất điểm ở 2 đề: quay lại mục lý thuyết/bài tập tương ứng và làm 1 bài tương tự.', links: [prob('gauss', 'Ôn lại Gauss'), prob('giao-thoa-hai-nguon', 'Ôn lại Giao thoa')] },
          { id: 's11t5', text: 'Dành 20 phút cuối buổi ôn lại 10 thẻ flashcard Trọng tâm đang yếu.', links: [doc('formula', 'Tờ công thức A4')] }
        ]
      },
      {
        id: 's12', number: 12, title: 'Thi thử Đề 3 (phân loại) + tổng ôn công thức & bẫy', duration: '3–3,5 giờ', focus: ['Luyện đề', 'Tổng ôn'],
        goal: 'Kiểm tra mức độ sẵn sàng, rà soát công thức – đơn vị – bẫy và lên kế hoạch ngày thi.',
        tasks: [
          { id: 's12t1', text: 'Làm Đề 3 (Nâng cao – phân loại) trong 90 phút; cố gắng trình bày đủ ý lý thuyết dù bài tập khó.', links: [exam('exam3', 'Đề 3 — Nâng cao')] },
          { id: 's12t2', text: 'Tự chấm Đề 3, so sánh với 2 đề trước; tổng hợp các lỗi sai lặp lại.', links: [exam('exam3', 'Đề 3 — Chấm điểm')] },
          { id: 's12t3', text: 'Đọc lại Tờ công thức A4, Bảng quy ước dấu và Top 12 bẫy (trong Cram Mode) trước khi kết thúc.', links: [doc('formula', 'Tờ công thức A4'), doc('constants', 'Hằng số & quy ước dấu')] },
          { id: 's12t4', text: 'Làm lại toàn bộ thẻ Flashcard “Cần ôn lại”; chuyển các thẻ đã thuộc và ghi chú 5 công thức hay quên nhất.', links: [doc('frames', 'Khung trả lời 18 câu')] },
          { id: 's12t5', text: 'Chuyển sang Cram Mode, chọn gói 24h/48h phù hợp để lên kế hoạch sinh tồn cho những ngày cuối.', links: [doc('formula', 'Tờ công thức A4')] }
        ]
      }
    ],

    preparation: {
      papers: [
        { title: 'Tờ công thức A4', desc: 'In sẵn Tờ công thức 7 nhóm (Tĩnh điện, Điện môi, Mạch, Từ, Cảm ứng–Maxwell, Quang hình, Giao thoa). Dùng để tra cứu nhanh và tự kiểm tra trước khi thi.', docId: 'formula', icon: '∑' },
        { title: 'Sổ tay 18 khung trả lời', desc: 'In "Khung trả lời 18 câu lý thuyết", sau đó tự viết lại từng khung bằng tay ít nhất 1 lần. Mỗi câu chỉ cần 4 ý: định nghĩa → biểu thức → ý nghĩa → ứng dụng.', docId: 'frames', icon: '✎' },
        { title: 'Sổ lỗi sai cá nhân', desc: 'Mỗi lần làm sai, ghi 3 dòng: (1) bài/ý sai, (2) nguyên nhân (quên đổi đơn vị, sai dấu, nhầm công thức), (3) cách sửa. Đọc lại sổ này 2 giờ trước khi thi.', docId: 'constants', icon: '⚠' },
        { title: 'Bảng hằng số & quy ước dấu', desc: 'In Bảng hằng số vật lý – đơn vị SI – 14 quy ước dấu – mẹo Casio. Dán hoặc để cạnh bàn học để không phải mở mạng/tra cứu mỗi lần làm bài.', docId: 'constants', icon: '⚙' }
      ],
      tools: [
        { title: 'Máy tính Casio fx-570/580 VN X', desc: 'Dùng để tính nhanh, giải hệ Kirchhoff, tính e^(−t/τ), ln, sin/cos. Luôn kiểm tra DEG/RAD.' },
        { title: 'Bút 3 màu + bút dạ quang', desc: 'Đen: trình bày; đỏ: công thức xương sống; xanh: bẫy/đơn vị. Chỉ dùng 2–3 màu để không rối.' },
        { title: 'Đồng hồ bấm giờ', desc: 'Mỗi bài luyện tập giới hạn 6–10 phút; mỗi đề thi thử đúng 90 phút. Tập tốc độ là tập điểm.' },
        { title: 'Giấy A4 nháp gấp đôi', desc: 'Gấp 4 phần để trình bày từng câu gọn gàng, giúp tự kiểm tra và tránh chép sai.' }
      ],
      rules: [
        'Mỗi buổi học bắt đầu bằng 5 phút nhắc lại công thức cũ, kết thúc bằng 5 phút tự viết lại công thức mới mà không nhìn tài liệu.',
        'Luôn đọc đề 2 lần và gạch chân dữ kiện: đơn vị, dấu điện tích, chiều dòng, bước sóng trong môi trường nào, “vân bậc mấy”.',
        'Với bài tập: viết công thức gốc trước khi thay số. Mỗi bước biến đổi phải kiểm tra đơn vị; kết quả cuối gạch khung và ghi đơn vị.',
        'Với lý thuyết: trả lời theo khung 4 ý, dùng đúng thuật ngữ vật lý, vẽ hình/đồ thị nếu có. Không cần quá dài nhưng phải đủ ý và mạch lạc.',
        'Không học thuộc lòng bài giải. Sau khi đọc lời giải, gấp lại và tự làm lại từ đầu ít nhất 1 lần.'
      ]
    },

    files: [
      { name: 'tuan 1 chuong 1 2.pdf', kind: 'Lý thuyết', chapters: 'Chương 1–2: Điện tích, điện trường, Gauss', role: 'Học chính mục 1.6–1.7 (tr. 50–58); mục 1.3–1.5 và 2.1–2.5 dùng luyện dạng 1–2.', status: 'Trong giới hạn (chọn mục)', link: { file: 'tuan 1 chuong 1 2.pdf', page: 50 } },
      { name: 'tuan 2 chuong 3.pdf', kind: 'Lý thuyết', chapters: 'Chương 3: Điện thế', role: 'Học mục 3.4 Bề mặt đẳng thế (tr. 29–32); các mục khác tham khảo nền.', status: 'Trong giới hạn (một phần)', link: { file: 'tuan 2 chuong 3.pdf', page: 29 } },
      { name: 'tuan 2 chuong 4.pdf', kind: 'Lý thuyết', chapters: 'Chương 4: Tụ điện và điện môi', role: 'Học mục 4.4–4.6 Điện môi (tr. 20–33).', status: 'Trong giới hạn (một phần)', link: { file: 'tuan 2 chuong 4.pdf', page: 20 } },
      { name: 'tuan 3 chuong 5 6.pdf', kind: 'Lý thuyết', chapters: 'Chương 5–6: Dòng điện, mạch DC', role: 'Chương 5 (tr. 3–30): chỉ nắm công thức Ohm/công suất/nguồn có điện trở trong. Chương 6: học 6.1–6.2 Kirchhoff, 6.4 RC (tr. 31–53).', status: 'Trong giới hạn phần Ch6 + nền Ch5', link: { file: 'tuan 3 chuong 5 6.pdf', page: 31 } },
      { name: 'tuan 5 chuong 7.pdf', kind: 'Lý thuyết', chapters: 'Chương 7: Từ trường và lực từ', role: 'Học 7.2–7.3 (tr. 5–12) cho lý thuyết; 7.4–7.6 (tr. 13–25) cho bài tập.', status: 'Trong giới hạn', link: { file: 'tuan 5 chuong 7.pdf', page: 5 } },
      { name: 'tuan 5 chuong 8.pdf', kind: 'Lý thuyết', chapters: 'Chương 8: Từ trường của dòng điện', role: 'Học 8.1, 8.3–8.5 (tr. 3–16) tương ứng 3 dạng bài tập từ trường.', status: 'Trong giới hạn', link: { file: 'tuan 5 chuong 8.pdf', page: 3 } },
      { name: 'tuan 6 chuong 9 10.pdf', kind: 'Lý thuyết', chapters: 'Chương 9–10: Cảm ứng điện từ, Tự cảm', role: 'Học trọn Chương 9 (tr. 4–29). Chương 10 (tr. 30–59) NGOÀI GIỚI HẠN: chỉ đọc tóm tắt nhanh.', status: 'Ch9 trong giới hạn; Ch10 ngoài', link: { file: 'tuan 6 chuong 9 10.pdf', page: 4 } },
      { name: 'tuan 8 chuong 11.pdf', kind: 'Lý thuyết', chapters: 'Chương 11: Dòng điện xoay chiều', role: 'NGOÀI GIỚI HẠN — không cần học kỹ; xem tóm tắt 3–4 ý để nhận diện.', status: 'Ngoài giới hạn', link: { file: 'tuan 8 chuong 11.pdf', page: 1 } },
      { name: 'tuan 9 chuong 12.pdf', kind: 'Lý thuyết', chapters: 'Chương 12: Sóng điện từ', role: 'Học 12.1–12.2 (tr. 4–27); 12.3–12.5 tham khảo nếu còn thời gian.', status: 'Trong giới hạn', link: { file: 'tuan 9 chuong 12.pdf', page: 4 } },
      { name: 'tuan 11 chuong 13 14.pdf', kind: 'Lý thuyết', chapters: 'Chương 13–14: Quang học, Giao thoa', role: 'Học 13.1, 13.4, 13.7 (tr. 5–9, 23–24, 36–41) và 14.1–14.4 (tr. 42–71). ROI cao nhất.', status: 'Trong giới hạn', link: { file: 'tuan 11 chuong 13 14.pdf', page: 42 } },
      { name: 'tuan 12 chuong 15.pdf', kind: 'Lý thuyết', chapters: 'Chương 15: Nhiễu xạ', role: 'NGOÀI GIỚI HẠN — chỉ đọc tóm tắt nhanh.', status: 'Ngoài giới hạn', link: { file: 'tuan 12 chuong 15.pdf', page: 1 } },
      { name: 'tuan 14 chuong 16 17.pdf', kind: 'Lý thuyết', chapters: 'Chương 16–17: Quang lượng tử', role: 'NGOÀI GIỚI HẠN — chỉ đọc tóm tắt nhanh.', status: 'Ngoài giới hạn', link: { file: 'tuan 14 chuong 16 17.pdf', page: 1 } },
      { name: 'tuan 1.pdf', kind: 'Bài tập', chapters: 'BT Chương 1–2', role: 'Làm chọn lọc dạng 1 (tr. 1–3) và dạng 2 (tr. 4–6).', status: 'Làm chính', link: { file: 'tuan 1.pdf', page: 1 } },
      { name: 'tuan 2.pdf', kind: 'Bài tập', chapters: 'BT Chương 3–4', role: 'Chỉ thi lý thuyết Chương 3–4 → dùng tham khảo khi cần ví dụ minh họa.', status: 'Tham khảo phụ', link: { file: 'tuan 2.pdf', page: 1 } },
      { name: 'tuan 3.pdf', kind: 'Bài tập', chapters: 'BT Chương 5–6', role: 'Chương 5 (tr. 1–2): tham khảo nền. Chương 6 (tr. 3–4): làm dạng 3–4 (Kirchhoff, RC).', status: 'Làm chính phần Ch6', link: { file: 'tuan 3.pdf', page: 3 } },
      { name: 'tuan 5.pdf', kind: 'Bài tập', chapters: 'BT Chương 7–8', role: 'Làm chính dạng 5–9 (tr. 1–8). Lưu ý tr. 4 là hình scan của bài 27.37.', status: 'Làm chính', link: { file: 'tuan 5.pdf', page: 1 } },
      { name: 'tuan 6.pdf', kind: 'Bài tập', chapters: 'BT Chương 9–10', role: 'Chương 9 (tr. 1–3) tham khảo thêm; Chương 10 ngoài giới hạn.', status: 'Tham khảo phụ', link: { file: 'tuan 6.pdf', page: 1 } },
      { name: 'tuan 8.pdf', kind: 'Bài tập', chapters: 'BT Chương 11', role: 'NGOÀI GIỚI HẠN — bỏ qua.', status: 'Ngoài giới hạn', link: { file: 'tuan 8.pdf', page: 1 } },
      { name: 'tuan 9.pdf', kind: 'Bài tập', chapters: 'BT Chương 12', role: 'Tham khảo thêm nếu muốn luyện sóng điện từ.', status: 'Tham khảo phụ', link: { file: 'tuan 9.pdf', page: 1 } },
      { name: 'tuan 11.pdf', kind: 'Bài tập', chapters: 'BT Chương 13–14', role: 'Làm chọn lọc Chương 14 (tr. 2–3): 35.2, 35.7, 35.9, 35.25, 35.26; Chương 13 tham khảo.', status: 'Làm chính phần Ch14', link: { file: 'tuan 11.pdf', page: 2 } },
      { name: 'tuan 12.pdf', kind: 'Bài tập', chapters: 'BT Chương 15', role: 'NGOÀI GIỚI HẠN — bỏ qua.', status: 'Ngoài giới hạn', link: { file: 'tuan 12.pdf', page: 1 } },
      { name: 'tuan 14.pdf', kind: 'Bài tập', chapters: 'BT Chương 16–17', role: 'NGOÀI GIỚI HẠN — bỏ qua.', status: 'Ngoài giới hạn', link: { file: 'tuan 14.pdf', page: 1 } },
      { name: 'bai tap vldc 2.zip', kind: 'Nén', chapters: '10 file bài tập tuần', role: 'Bản nén trùng với các file PDF bài tập đã giải nén. Không cần giải nén lại.', status: 'Trùng lặp — giữ nguyên', link: null },
      { name: 'ly thuyet vldc 2.zip', kind: 'Nén', chapters: '12 file lý thuyết tuần', role: 'Bản nén trùng với các file PDF lý thuyết đã giải nén. Không cần giải nén lại.', status: 'Trùng lặp — giữ nguyên', link: null }
    ]
  };
})();
