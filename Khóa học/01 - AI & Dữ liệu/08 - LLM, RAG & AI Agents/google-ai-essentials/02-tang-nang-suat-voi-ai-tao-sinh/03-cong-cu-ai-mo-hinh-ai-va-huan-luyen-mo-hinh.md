---
id: "gai-ess--07"
title: "Công cụ AI và mô hình AI: quy trình huấn luyện một mô hình"
description: "Phân biệt công cụ AI với mô hình bên trong và giải thích sáu bước huấn luyện, đánh giá, triển khai và cải tiến mô hình."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "mo-hinh-ai", "hoc-may"]
objectives:
  - "Giải thích sự khác nhau giữa công cụ AI và mô hình AI bằng ví dụ ô tô."
  - "Liệt kê và mô tả sáu bước trong quy trình phát triển một mô hình AI."
  - "Phân biệt tập huấn luyện với tập kiểm tra và nêu vai trò của việc đánh giá."
  - "Vận dụng quy trình để phác thảo cách phát triển một mô hình cho nhiệm vụ công việc."
prerequisites:
  - "Khám phá AI tạo sinh: bốn loại trình tạo và ba cách tiếp cận AI"
assessment: true
---

# Công cụ AI và mô hình AI: quy trình huấn luyện một mô hình
> [!SUMMARY] Tóm tắt nhanh
> Công cụ AI là phần mềm; mô hình bên trong được huấn luyện để nhận diện mẫu và làm nhiệm vụ. Hiểu quy trình giúp bạn biết cách phát triển mô hình.

## 1. Tổng quan

Phần mềm có AI là công cụ; năng lực đến từ mô hình bên trong. Bài này giới thiệu quy trình phát triển mô hình trước khi bạn thực hành prompt.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa công cụ AI và mô hình AI bằng ví dụ ô tô.
- [ ] Liệt kê và mô tả sáu bước trong quy trình phát triển một mô hình AI.
- [ ] Phân biệt tập huấn luyện với tập kiểm tra và nêu vai trò của việc đánh giá.
- [ ] Vận dụng quy trình để phác thảo cách phát triển một mô hình cho nhiệm vụ công việc.

## 3. Kiến thức cần chuẩn bị

Xem lại [Khám phá AI tạo sinh: bốn loại trình tạo và ba cách tiếp cận AI](./02-bon-loai-trinh-tao-va-ba-cach-tiep-can-ai.md). AI hỗ trợ hoặc tự động hóa.

## 4. Thử đoán trước

1. Trong phép so sánh ô tô, phần nào tương tự động cơ?
2. Vì sao cần dữ liệu riêng để kiểm tra?
3. Nếu đánh giá chưa tốt, nên dừng hay điều chỉnh?

## 5. Kiến thức cốt lõi

### 5.1. Công cụ AI và mô hình AI

**Mô hình AI** (AI model) là chương trình máy tính được huấn luyện trên dữ liệu để nhận diện mẫu và làm nhiệm vụ. **Công cụ AI** (AI tool) là phần mềm dùng AI để tự động hóa hoặc hỗ trợ người dùng. Công cụ cho phép tương tác; mô hình xử lý đầu vào.

| Khía cạnh | Công cụ AI | Mô hình AI |
|---|---|---|
| Có thể hình dung như | Chiếc xe | Động cơ xe |
| Vai trò | Giao diện thân thiện như vô lăng, bảng điều khiển | Xử lý đầu vào, cấp năng lực cho công cụ |
| Ví dụ | Phần mềm hỗ trợ chỉnh sửa ảnh bằng AI | Mô hình phân tích và xử lý hình ảnh |

Dù dùng công cụ độc lập, tính năng tích hợp hay giải pháp tùy chỉnh, phía sau đều có mô hình AI.

### 5.2. Sáu bước phát triển mô hình

**Huấn luyện mô hình** (model training) là quá trình lặp để chuẩn bị dữ liệu, điều chỉnh mô hình và kiểm tra hiệu suất. Ví dụ là mô hình dự báo mưa.

1. **Xác định vấn đề:** Làm rõ nhiệm vụ và cân nhắc khả năng, giới hạn của AI.
2. **Thu thập dữ liệu:** Theo tài liệu khóa học của Google, ví dụ dùng 50 năm dữ liệu ngày có và không có mưa; đây không phải yêu cầu chung.
3. **Chuẩn bị dữ liệu:** Gắn nhãn nhiệt độ ngoài trời, độ ẩm, áp suất; chia thành **tập huấn luyện** (training set) để dạy và **tập kiểm tra** (test set) để đánh giá.
4. **Huấn luyện:** Áp dụng **thuật toán học máy** (machine learning, ML) để nhận diện mẫu, chẳng hạn nhiệt độ cao + áp suất thấp + độ ẩm cao có thể gợi ý mưa.
5. **Đánh giá:** Dùng tập kiểm tra, tìm dữ liệu thiếu hoặc thiên lệch. Nếu có lỗi, quay lại điều chỉnh và đánh giá lại.
6. **Triển khai:** Khi đạt tiêu chí, tích hợp mô hình vào công cụ AI; điều đó không có nghĩa mô hình hết sai sót.

```mermaid
flowchart LR
    A["Xác định vấn đề"] --> B["Thu thập dữ liệu"]
    B --> C["Chuẩn bị và chia dữ liệu"]
    C --> D["Huấn luyện mô hình"]
    D --> E["Đánh giá bằng tập kiểm tra"]
    E --> F["Triển khai vào công cụ AI"]
    E --> C
```

### 5.3. Sau triển khai vẫn cần cải tiến

Sau triển khai, nhóm tiếp tục giám sát hiệu suất, thu thập phản hồi và cải tiến khi mô hình gặp tình huống mới hoặc chưa như kỳ vọng.

## 6. Giải thích chi tiết

Phân biệt công cụ với mô hình giúp tìm đúng hướng khi kết quả chưa phù hợp: vấn đề có thể nằm ở giao diện, dữ liệu hoặc huấn luyện.

Hai tập có mục đích khác nhau. Dùng cùng dữ liệu để dạy và đánh giá không cho biết mô hình xử lý trường hợp mới ra sao; tập kiểm tra cần phù hợp nhiệm vụ.

> [!TIP] Mẹo
> Hãy hỏi: đâu là công cụ, mô hình hỗ trợ nhiệm vụ gì, kết quả được đánh giá ra sao?

Thiên lệch hoặc dữ liệu thiếu có thể làm mô hình kém phù hợp. Nếu kết quả chưa đạt, hãy tìm nguyên nhân và điều chỉnh.

> [!WARNING] Cảnh báo
> Dự báo mưa là ước tính dựa trên dữ liệu, không phải bảo đảm.

Quy trình lặp không phải sửa tùy ý sau mỗi phản hồi; hãy xem xét theo mục tiêu và giới hạn đã xác định.

## 7. Ví dụ minh họa

Giả sử công ty giao nhận muốn ước tính thời gian xử lý đơn hàng. Các số sau là giả định minh họa.

1. **Xác định vấn đề:** Mô hình ước tính thời gian; nhóm chọn yếu tố như loại yêu cầu.
2. **Thu thập dữ liệu:** Giả sử có 12 đơn giả lập, gồm loại yêu cầu và thời gian.
3. **Chuẩn bị dữ liệu:** Kiểm tra nhãn. Giả sử 9 đơn dùng huấn luyện, 3 đơn kiểm tra; cách chia chỉ để minh họa.
4. **Huấn luyện:** Thuật toán tìm liên hệ giữa loại đơn và thời gian.
5. **Đánh giá:** So sánh dự đoán với tập kiểm tra; nếu sai, xem lại dữ liệu, điều chỉnh và đánh giá lại.
6. **Triển khai:** Nếu đạt tiêu chí, tích hợp vào công cụ; nhóm theo dõi và nhân viên xem xét kết quả.

## 8. Thực hành

Phác thảo quy trình phân loại email thành “cần trả lời”, “cần lưu” hoặc “cần chuyển tiếp”. Dùng email giả lập; giả sử có 20 email (số tự đặt).

- [ ] Nêu vấn đề và giới hạn của mô hình.
- [ ] Nêu dữ liệu và cách gắn nhãn.
- [ ] Đề xuất cách chia dữ liệu thành hai tập, kèm lý do.
- [ ] Nêu cách đánh giá lỗi và điều chỉnh.
- [ ] Mô tả tích hợp và theo dõi sau triển khai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giả sử nhóm gắn nhãn 20 email giả lập và giữ riêng một phần để kiểm tra độ khớp. Nếu phân loại nhầm, họ xem lại nhãn và ví dụ, điều chỉnh rồi đánh giá lại. Khi triển khai, người dùng xem xét gợi ý và nhóm theo dõi phản hồi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm công cụ AI với mô hình AI** — công cụ là phần mềm; mô hình được huấn luyện để xử lý.
- **Nhầm tập huấn luyện với tập kiểm tra** — một tập dùng để dạy, tập kia để đánh giá.
- **Nhầm mẫu đã học với quy luật chắc chắn** — mẫu gợi ý dự báo, không bảo đảm mọi trường hợp.
- **Nhầm triển khai với hoàn tất cải tiến** — sau tích hợp vẫn cần giám sát và cải thiện.

## 10. Giải thích bằng lời của bạn

Tự trả lời bốn câu sau:

1. Công cụ AI và mô hình AI khác nhau thế nào? Hãy dùng hình ảnh ô tô để giải thích.
2. Vì sao quy trình cần cả tập huấn luyện lẫn tập kiểm tra?
3. Nếu dữ liệu kiểm tra cho thấy mô hình dự báo sai ở một số trường hợp, nhóm phát triển nên làm gì?
4. Sau khi triển khai, vì sao cần giám sát hiệu suất và xem xét phản hồi?

## 11. Câu hỏi ôn tập

### Câu 1

Điểm nào mô tả đúng nhất mô hình AI?

A. Phần mềm có giao diện để người dùng nhập yêu cầu  
B. Chương trình được huấn luyện để nhận diện mẫu và thực hiện nhiệm vụ cụ thể  
C. Tập hợp mọi dữ liệu mà người dùng tạo ra  
D. Quy trình đưa một phần mềm đến người dùng  

**Đáp án:** B. **Giải thích:** Mô hình được huấn luyện để nhận diện mẫu; A là công cụ, C là dữ liệu, D là triển khai.

### Câu 2

Trong phép so sánh với ô tô, công cụ AI tương ứng với bộ phận nào?

A. Chiếc xe với giao diện như vô lăng và bảng điều khiển  
B. Động cơ xử lý dữ liệu đầu vào  
C. Nhiên liệu đã được lưu trong bình  
D. Tuyến đường mà người lái chọn  

**Đáp án:** A. **Giải thích:** Công cụ là chiếc xe; mô hình là động cơ.

### Câu 3

Tập kiểm tra có vai trò gì trong quy trình phát triển mô hình AI?

A. Cung cấp toàn bộ ví dụ để mô hình học ban đầu  
B. Thay thế việc xác định vấn đề cần giải quyết  
C. Đánh giá mô hình bằng dữ liệu được giữ riêng cho việc kiểm tra  
D. Tự động sửa các nhãn dữ liệu sai  

**Đáp án:** C. **Giải thích:** Tập kiểm tra dùng để đánh giá; tập huấn luyện dùng để dạy.

### Câu 4

Khi xây dựng mô hình dự báo mưa, nhóm muốn chia dữ liệu theo nhiệt độ, độ ẩm và áp suất không khí. Việc phù hợp ở bước chuẩn bị dữ liệu là gì?

A. Triển khai mô hình trước khi đánh giá  
B. Bỏ các nhãn để mô hình tự đoán mục tiêu  
C. Dùng chung mọi dữ liệu cho huấn luyện và kiểm tra  
D. Gắn nhãn theo yếu tố liên quan rồi tạo tập huấn luyện và tập kiểm tra  

**Đáp án:** D. **Giải thích:** Chuẩn bị gồm gắn nhãn và chia tập theo mục đích.

### Câu 5

Đâu là những việc phù hợp khi kết quả đánh giá mô hình chưa đạt? (chọn nhiều)

A. Kiểm tra xem dữ liệu huấn luyện có đủ trường hợp liên quan không  
B. Tích hợp ngay mô hình mà không xem xét lỗi  
C. Xem xét dữ liệu có thiên lệch hay không  
D. Quay lại các bước trước để điều chỉnh rồi đánh giá lại  

**Đáp án:** A, C, D. **Giải thích:** Tìm nguyên nhân và điều chỉnh; B bỏ qua lỗi.

### Câu 6

Đúng hay sai: Khi mô hình đã được tích hợp vào công cụ AI, việc giám sát hiệu suất và xem xét phản hồi không còn cần thiết.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sau triển khai vẫn cần giám sát và cải tiến.

### Câu 7

Giả sử một nhóm phát triển mô hình phân loại yêu cầu hỗ trợ, nhưng mô hình thường phân loại sai một nhóm yêu cầu. Nhóm nên cân nhắc những việc gì trước khi tiếp tục triển khai rộng hơn?

**Đáp án:** Nhóm nên kiểm tra nhãn và mức độ đầy đủ, đa dạng của dữ liệu huấn luyện, đồng thời xem lại cách đánh giá trên tập kiểm tra. Nếu tìm thấy vấn đề, họ điều chỉnh dữ liệu hoặc mô hình rồi đánh giá lại trước khi quyết định triển khai.

## 12. Tóm tắt kiến thức

- Công cụ AI là phần mềm hỗ trợ hoặc tự động hóa công việc; mô hình AI là chương trình được huấn luyện để nhận diện mẫu và làm nhiệm vụ cụ thể.
- Hãy hình dung công cụ như chiếc xe có giao diện thân thiện, còn mô hình như động cơ xử lý dữ liệu và cấp năng lực.
- Sáu bước: xác định vấn đề, thu thập và chuẩn bị dữ liệu, huấn luyện, đánh giá, triển khai.
- Tập huấn luyện dùng để dạy mô hình; tập kiểm tra dùng để đánh giá. Nếu phát hiện lỗi, nhóm quay lại điều chỉnh.
- Sau triển khai, cần giám sát hiệu suất, thu thập phản hồi và cải tiến mô hình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google AI Essentials.
- Khái niệm nên tự tra cứu thêm: AI model, AI tool, machine learning, training set, test set, model evaluation.

## 14. Bài học tiếp theo

Tiếp tục với [Prompt đầu tiên và ứng dụng AI tạo sinh trong công việc và đời sống](./04-prompt-dau-tien-va-ung-dung-trong-cong-viec.md) để chuyển từ hiểu cách mô hình được tạo ra sang thực hành giao nhiệm vụ cho AI bằng lời nhắc.
