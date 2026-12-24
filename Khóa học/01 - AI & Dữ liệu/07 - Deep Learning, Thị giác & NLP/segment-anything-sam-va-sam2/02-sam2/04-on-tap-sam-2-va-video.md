---
id: "sam--07"
title: "Ôn tập: SAM 2 và video"
description: "Sau bài này người học hệ thống lại được cách SAM 2 phân đoạn video, dùng đúng thuật ngữ và vận dụng vào các tình huống gán nhãn, sửa lỗi theo dõi."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["segment-anything", "sam", "sam-2", "video-segmentation", "memory-attention", "on-tap"]
objectives:
  - "So sánh SAM và SAM 2 về dữ liệu đầu vào, khả năng theo dõi và cách người dùng sửa lỗi"
  - "Giải thích vai trò của bộ nhớ, memory attention và dự đoán che khuất khi xử lý video"
  - "Liệt kê các bước của vòng lặp xây dựng dữ liệu có mô hình hỗ trợ"
  - "Vận dụng prompt và thao tác lan truyền mask để xử lý các tình huống video cụ thể"
prerequisites:
  - "Bài trước: Quy trình gán nhãn dữ liệu với SAM"
assessment: true
---

# Ôn tập: SAM 2 và video

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại các ý chính về SAM 2: phân đoạn và theo dõi đối tượng qua chuỗi khung hình, cơ chế bộ nhớ, cách triển khai và gán nhãn. Bạn tự kiểm tra bằng bộ câu hỏi có giải thích.

## 1. Tổng quan

Module này xoay quanh **SAM 2** (Segment Anything Model 2), mô hình Meta công bố năm 2024, nối tiếp **SAM** (2023). Ba mảng nội dung chính là:

- **Điểm mới:** xử lý cả ảnh và video, theo dõi đối tượng qua các khung hình, cho phép sửa mask ngay trong phiên làm việc.
- **Kiến trúc và triển khai:** bộ mã hóa ảnh phân cấp, bộ nhớ, memory attention, bộ giải mã mask và gói thư viện `sam2`.
- **Dữ liệu:** dùng mô hình để gán nhãn nhanh hơn, rồi dùng dữ liệu đó huấn luyện mô hình tốt hơn.

Bài ôn giúp bạn kiểm tra xem mình có nối được ba mảng này với nhau hay không. Ví dụ, khi một cầu thủ bị che rồi xuất hiện lại, bạn cần chỉ ra được thành phần nào của mô hình xử lý việc đó.

## 2. Mục tiêu học tập

- [ ] So sánh được SAM và SAM 2 khi làm việc với video.
- [ ] Giải thích được bộ nhớ, memory attention và dự đoán che khuất.
- [ ] Liệt kê được các bước của vòng lặp xây dựng dữ liệu.
- [ ] Chọn được cách sửa khi mask bị lệch giữa chừng khi theo dõi.

## 3. Kiến thức cần chuẩn bị

Nên đọc lại các bài sau trước khi làm đề:

- [SAM 2: những điểm mới so với SAM](./01-sam-2-nhung-diem-moi-so-voi-sam.md)
- [Kiến trúc bộ nhớ và triển khai SAM 2](./02-kien-truc-bo-nho-va-trien-khai-sam-2.md)
- Bài ngay trước: [Quy trình gán nhãn dữ liệu với SAM](./03-quy-trinh-gan-nhan-du-lieu-voi-sam.md)

Bạn cũng cần nhớ ba loại gợi ý quen thuộc: điểm, hộp và mask.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Khung hình video"] --> B["Bộ mã hóa ảnh phân cấp"]
    B --> C["Memory attention"]
    H["Ngân hàng bộ nhớ"] --> C
    P["Gợi ý điểm, hộp, mask"] --> D["Bộ giải mã mask"]
    C --> D
    D --> E["Mask và trạng thái che khuất"]
    E --> F["Bộ mã hóa bộ nhớ"]
    F --> H
    E --> G["Người dùng kiểm tra và sửa"]
    G --> P
```

Mỗi khung hình đi qua bộ mã hóa ảnh để thành đặc trưng. Memory attention đối chiếu đặc trưng đó với những gì đã lưu về đối tượng. Bộ giải mã mask kết hợp kết quả này với gợi ý (nếu khung đó có) để dự đoán mask. Mask mới được mã hóa và đưa vào bộ nhớ cho các khung sau. Khi người dùng thấy sai, họ thêm gợi ý và vòng lặp tiếp tục.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tên đúng của mô hình xử lý video là SAM 2, dùng gói `sam2`; không có mô hình nào tên "SAMHU". Ngân hàng bộ nhớ lưu thông tin đã mã hóa từ các mask đã dự đoán và các khung có gợi ý, không phải là kho chứa đặc trưng thô của mọi khung vừa qua bộ mã hóa ảnh.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **SAM 2** (Segment Anything Model 2) | Mô hình của Meta phân đoạn theo gợi ý trên cả ảnh và video | Bấm vào con chó ở khung đầu, nhận mask ở các khung sau |
| **Video segmentation** (phân đoạn video) | Xác định vùng điểm ảnh của đối tượng trên từng khung hình | Tô đúng chiếc xe trong suốt đoạn phim |
| **Temporal understanding** (hiểu theo thời gian) | Dùng thông tin các khung liên quan để suy ra đối tượng ở khung đang xét | Vẫn nhận ra người đang xoay lưng |
| **Prompt** (gợi ý) | Tín hiệu chỉ ra đối tượng cần phân đoạn: điểm, hộp hoặc mask | Một điểm dương trên áo, một điểm âm trên nền |
| **Image encoder** (bộ mã hóa ảnh) | Mạng biến mỗi khung hình thành đặc trưng | Khung mới được mã hóa một lần |
| **Hierarchical backbone** (mạng xương sống phân cấp) | Bộ mã hóa trích đặc trưng ở nhiều độ phân giải; SAM 2 dùng Hiera | Tầng mịn giữ viền, tầng thô giữ ngữ nghĩa |
| **Skip connection** (kết nối tắt) | Đường đưa đặc trưng độ phân giải cao thẳng tới bộ giải mã, gợi nhớ U-Net | Giúp viền mask quanh bánh xe sắc hơn |
| **Memory bank** (ngân hàng bộ nhớ) | Nơi giữ thông tin về đối tượng từ các khung gần đây và khung có gợi ý | Nhớ hình dạng quả bóng ở vài khung trước |
| **Memory attention** (chú ý trên bộ nhớ) | Cơ chế điều chỉnh đặc trưng khung hiện tại dựa trên bộ nhớ | Chọn đúng cầu thủ giữa nhiều người mặc giống nhau |
| **Mask decoder** (bộ giải mã mask) | Phần dự đoán mask từ đặc trưng và gợi ý | Trả về vùng của chiếc cốc được bấm |
| **Streaming** (xử lý theo luồng) | Xử lý lần lượt từng khung, mang theo bộ nhớ | Khung đến đâu phân đoạn đến đó |
| **Occlusion prediction** (dự đoán che khuất) | Dự đoán đối tượng có đang nhìn thấy trong khung hay không | Xe đi sau cột thì không ép ra mask |
| **Data engine** (vòng lặp xây dựng dữ liệu) | Mô hình hỗ trợ gán nhãn, nhãn mới lại dùng để huấn luyện mô hình | Người sửa mask, mô hình được huấn luyện lại |
| **FPS** (số khung hình mỗi giây) | Đơn vị đo tốc độ xử lý | Theo tài liệu khóa học, SAM 2 đạt 40 FPS |

Các con số về SAM 2 cần nhớ đúng ngữ cảnh:

- Theo tài liệu khóa học, tốc độ là 40 khung hình/giây. Tốc độ thực tế phụ thuộc kích cỡ mô hình, phiên bản thư viện, dữ liệu và phần cứng.
- Theo công bố của Meta, SAM 2 nhanh hơn SAM khoảng 6 lần trên ảnh tĩnh, và cần ít tương tác hơn khoảng 3 lần trên video so với các phương pháp trước.
- Theo tài liệu khóa học, hiệu suất gán nhãn khi xây dựng dữ liệu tăng khoảng 8 lần, và bộ dữ liệu video lớn hơn 50 lần so với các bộ trước đó.

## 6. Ví dụ minh họa

### Mẫu 1: tính thời gian xử lý (Câu 6)

1. Tính số khung: video 10 giây, quay 30 khung/giây, có $10 \times 30 = 300$ khung.
2. Chia cho tốc độ xử lý: $300 / 40 = 7{,}5$ giây (tính tay).
3. Loại phương án sai: 10 giây là độ dài video, không phải thời gian xử lý. Con số 13,3 giây đến từ phép chia ngược $40 / 30 \times 10$. Con số 4 giây đến từ $40 / 10$, không liên quan số khung.

### Mẫu 2: mask lệch giữa video (Câu 7)

1. Xác định vấn đề: các khung đầu đúng, từ khung 120 mask nhảy sang vật bên cạnh.
2. Nhớ rằng SAM 2 cho phép thêm gợi ý ở bất kỳ khung nào, và bộ nhớ sẽ dùng gợi ý đó.
3. Chọn cách ít công nhất: thêm điểm tại khung 120 rồi lan truyền lại.
4. Loại phương án sai: làm lại từ đầu với đúng gợi ý cũ thì dễ lặp lại lỗi. Vẽ tay mọi khung còn lại bỏ phí khả năng theo dõi. Huấn luyện lại mô hình là quá tốn kém cho một lỗi cục bộ.

### Mẫu 3: đối tượng biến mất rồi trở lại (Câu 5)

1. Tách làm hai việc: lúc bị che cần biết đối tượng không còn nhìn thấy; lúc trở lại cần nhận ra đúng đối tượng cũ.
2. Việc thứ nhất thuộc về dự đoán che khuất. Việc thứ hai dựa vào bộ nhớ và memory attention.
3. Loại phương án sai: phân đoạn từng ảnh độc lập không biết người vừa trở lại là ai. Tăng độ phân giải không tạo ra trí nhớ. Sao chép mask cũ sẽ vẽ mask lên vật đang che.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Phân biệt |
|---|---|
| Phân đoạn và theo dõi | Phân đoạn trả lời "điểm ảnh nào thuộc vật"; theo dõi trả lời "đây có phải vật lúc trước không". SAM 2 gộp cả hai |
| Bộ mã hóa ảnh và bộ mã hóa bộ nhớ | Một bên mã hóa khung hình mới, bên kia mã hóa mask đã dự đoán cùng đặc trưng khung để ghi nhớ |
| Ngân hàng bộ nhớ và trọng số mô hình | Bộ nhớ thay đổi theo từng video; trọng số không đổi khi bạn chạy suy luận |
| Mask ban đầu và mask dự đoán | Mask ban đầu là gợi ý người dùng đưa vào; mask dự đoán là đầu ra |
| Điểm nhãn 1 và nhãn 0 | Nhãn 1 là thuộc đối tượng; nhãn 0 là nền, cần loại ra |
| Thời gian thực và mọi máy đều nhanh | Số FPS công bố đo trên phần cứng cụ thể, máy của bạn có thể chậm hơn nhiều |

> [!WARNING] Đừng tin mask tuyệt đối
> Theo dõi tự động vẫn có thể trôi sang vật khác khi nhiều vật giống nhau hoặc bị che lâu. Dữ liệu dùng để huấn luyện cần được người kiểm tra.

## 8. Câu hỏi ôn tập

### Câu 1

Khả năng nào là mở rộng quan trọng nhất của SAM 2 so với SAM?

A. Sinh ảnh mới từ một câu mô tả bằng chữ  
B. Phân đoạn và theo dõi đối tượng xuyên suốt video  
C. Tự đặt tên lớp cho mọi đối tượng mà không cần dữ liệu  
D. Dựng mô hình ba chiều hoàn chỉnh từ một ảnh đơn  

**Đáp án:** B. **Giải thích:** SAM 2 thêm khả năng làm việc với video nhờ cơ chế bộ nhớ, đồng thời vẫn phân đoạn được ảnh. A là việc của mô hình sinh ảnh. C sai vì SAM 2 phân đoạn theo gợi ý, không gán tên lớp. D là bài toán tái tạo ba chiều, không phải mục tiêu của SAM 2.

### Câu 2

Ngân hàng bộ nhớ trong SAM 2 có vai trò chính là gì?

A. Lưu toàn bộ trọng số của mô hình để khỏi tải lại  
B. Lưu video gốc ở dạng nén để tiết kiệm dung lượng đĩa  
C. Giữ thông tin về đối tượng từ các khung trước và khung có gợi ý  
D. Lưu danh sách tên lớp mà mô hình đã được học khi huấn luyện  

**Đáp án:** C. **Giải thích:** Thông tin này giúp mô hình nhận ra cùng một đối tượng ở khung hiện tại. A nói về trọng số, vốn không phải bộ nhớ theo video. B là việc nén video. D sai vì SAM 2 không dựa vào danh sách tên lớp.

### Câu 3

Đúng hay sai: Để SAM 2 theo dõi một đối tượng qua video, người dùng bắt buộc phải đặt gợi ý trên mọi khung hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Người dùng có thể đặt gợi ý ở một khung, mô hình lan truyền mask sang các khung khác. Gợi ý bổ sung chỉ cần khi muốn sửa hoặc làm rõ.

### Câu 4

Những thành phần nào tham gia vào việc phân đoạn video của SAM 2? (chọn nhiều)

A. Bộ mã hóa bộ nhớ để ghi lại kết quả đã dự đoán  
B. Bộ sinh văn bản để viết chú thích cho từng khung hình  
C. Memory attention để đối chiếu khung hiện tại với bộ nhớ  
D. Bộ giải mã mask để dự đoán vùng của đối tượng  

**Đáp án:** A, C, D. **Giải thích:** Ba thành phần này tạo thành vòng ghi nhớ, đối chiếu và dự đoán. B sai vì SAM 2 không sinh chú thích văn bản.

### Câu 5

Giả sử bạn phân tích một trận bóng. Một cầu thủ khuất sau trọng tài vài khung rồi xuất hiện lại. Cơ chế nào giúp SAM 2 xử lý tình huống này?

A. Phân đoạn từng khung hoàn toàn độc lập như một loạt ảnh rời  
B. Phóng to khung hình để tăng số điểm ảnh của cầu thủ  
C. Sao chép nguyên mask cuối cùng cho đến khi cầu thủ trở lại  
D. Dự đoán che khuất kết hợp với bộ nhớ về cầu thủ đó  

**Đáp án:** D. **Giải thích:** Dự đoán che khuất cho biết lúc nào đối tượng không nhìn thấy, bộ nhớ giúp nhận lại đúng cầu thủ khi họ trở lại. A mất liên hệ giữa các khung. B không tạo ra trí nhớ. C sẽ vẽ mask lên chỗ trọng tài đang đứng.

### Câu 6

Một video dài 10 giây, quay ở 30 khung hình/giây. Giả sử hệ thống xử lý đều 40 khung hình/giây và bỏ qua thời gian đọc, ghi file. Cần bao lâu để phân đoạn hết video?

A. 7,5 giây  
B. 10 giây  
C. 13,3 giây  
D. 4 giây  

**Đáp án:** A. **Giải thích:** Video có 10 × 30 = 300 khung; 300 / 40 = 7,5 giây (tính tay). B là độ dài video. C và D đến từ phép tính không dựa trên tổng số khung.

### Câu 7

Giả sử mask theo dõi một con mèo đúng đến khung 119, nhưng từ khung 120 lại nhảy sang chiếc gối bên cạnh. Cách xử lý hợp lý nhất là gì?

A. Chạy lại từ khung đầu với đúng các gợi ý cũ và giữ nguyên thiết lập  
B. Vẽ tay mask cho từng khung từ 120 đến cuối video  
C. Thêm điểm chỉnh sửa tại khung 120 rồi lan truyền mask lại  
D. Huấn luyện lại toàn bộ mô hình chỉ bằng đoạn video này  

**Đáp án:** C. **Giải thích:** SAM 2 cho phép thêm điểm dương trên con mèo, điểm âm trên gối, và dùng gợi ý đó cho các khung sau. A dễ lặp lại lỗi cũ. B tốn công không cần thiết. D quá tốn kém và dễ quá khớp.

### Câu 8

Thứ tự nào mô tả đúng vòng lặp xây dựng dữ liệu video cho SAM 2?

A. Huấn luyện mô hình lớn trước, sau đó mới bắt đầu thu thập nhãn đầu tiên  
B. Gán nhãn với SAM, huấn luyện SAM 2 bản đầu, dùng nó gán nhãn nhanh hơn, huấn luyện tiếp  
C. Gán nhãn tay toàn bộ, huấn luyện một lần duy nhất rồi dừng thu thập dữ liệu  
D. Sinh video tổng hợp, để mô hình tự chấm điểm mà không có người kiểm tra  

**Đáp án:** B. **Giải thích:** Mỗi vòng tạo ra mô hình hỗ trợ tốt hơn, nên vòng sau gán nhãn nhanh hơn. A không có dữ liệu để huấn luyện. C không có tính tuần hoàn. D thiếu khâu người kiểm tra và không phải cách được mô tả.

### Câu 9

Trong đoạn mã dưới đây, điểm thứ hai mang ý nghĩa gì?

```python
import numpy as np

points = np.array([[210, 150], [300, 180]], dtype=np.float32)
labels = np.array([1, 0], dtype=np.int32)
```

A. Là điểm thuộc đối tượng thứ hai cần theo dõi  
B. Là góc dưới bên phải của hộp bao đối tượng  
C. Là điểm thuộc đối tượng nhưng có độ tin cậy bằng không  
D. Là điểm thuộc nền, cần loại vùng đó khỏi mask  

**Đáp án:** D. **Giải thích:** Nhãn 1 là điểm dương, nhãn 0 là điểm âm. A sai vì đối tượng được phân biệt bằng mã đối tượng, không bằng nhãn điểm. B sai vì hộp được truyền bằng tham số riêng. C sai vì nhãn không phải độ tin cậy.

### Câu 10

Phát biểu nào đúng về bộ mã hóa ảnh của SAM 2? (chọn nhiều)

A. Nó chỉ tạo đặc trưng ở một độ phân giải duy nhất  
B. Nó có cấu trúc phân cấp, trích đặc trưng ở nhiều mức  
C. Nó được thay bằng bộ lọc cạnh cổ điển để chạy nhanh  
D. Đặc trưng độ phân giải cao được nối tắt tới bộ giải mã  

**Đáp án:** B, D. **Giải thích:** Cấu trúc phân cấp và kết nối tắt giúp giữ cả ngữ nghĩa lẫn chi tiết viền. A trái với tính phân cấp. C sai vì SAM 2 dùng mạng học sâu Hiera.

### Câu 11

Đúng hay sai: SAM 2 có thể phân đoạn một ảnh tĩnh, xem ảnh đó như một video chỉ có một khung hình.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với một khung duy nhất, không có khung trước để tra trong bộ nhớ, mô hình dự đoán mask từ đặc trưng ảnh và gợi ý. Gói `sam2` có lớp `SAM2ImagePredictor` cho việc này.

### Câu 12

Giả sử `predictor` được tạo bằng `build_sam2_video_predictor`, và bạn đã khởi tạo trạng thái video rồi thêm gợi ý ở khung đầu. Phương thức nào dùng để lan truyền mask qua các khung?

A. `set_image`  
B. `propagate_in_video`  
C. `init_state`  
D. `add_new_points_or_box`  

**Đáp án:** B. **Giải thích:** `propagate_in_video` lần lượt trả về kết quả cho từng khung. `set_image` thuộc bộ dự đoán ảnh. `init_state` chuẩn bị trạng thái cho video. `add_new_points_or_box` dùng để thêm gợi ý.

### Câu 13

Giả sử gán nhãn thủ công theo từng khung cho một đoạn video mất 120 phút. Nếu công cụ có mô hình hỗ trợ giúp hiệu suất gán nhãn tăng đúng 8 lần, đoạn video đó mất bao lâu?

A. 112 phút  
B. 60 phút  
C. 15 phút  
D. 960 phút  

**Đáp án:** C. **Giải thích:** Hiệu suất tăng 8 lần nghĩa là thời gian còn 120 / 8 = 15 phút (tính tay). A là phép trừ 8. B ứng với tăng 2 lần. D là phép nhân, khiến thời gian tăng lên.

### Câu 14

Giả sử công ty An Phát dùng SAM 2 để gán nhãn sẵn video kho hàng, sau đó huấn luyện mô hình nhận diện thùng hàng. Quy trình nào phù hợp nhất?

A. Người kiểm tra mask, sửa chỗ lệch rồi mới đưa vào tập huấn luyện  
B. Đưa toàn bộ mask tự động vào tập huấn luyện để giữ tính nhất quán  
C. Chỉ kiểm tra khung đầu tiên của mỗi video vì các khung sau được lan truyền  
D. Bỏ mọi video có vật bị che khuất để tập dữ liệu chỉ còn trường hợp dễ  

**Đáp án:** A. **Giải thích:** Người kiểm tra ngăn lỗi đi vào dữ liệu huấn luyện. B để lỗi lặp lại có hệ thống. C bỏ sót lỗi trôi mask ở giữa video. D làm mô hình thiếu kinh nghiệm với tình huống thật.

### Câu 15

Câu hỏi tự luận ngắn: Ghép SAM với một công cụ theo dõi riêng khác gì so với dùng SAM 2 cho video?

**Đáp án:** Cách ghép gồm hai bước tách rời, công cụ theo dõi khi sai khó nhận lại thông tin chỉnh sửa một cách thống nhất. SAM 2 gộp phân đoạn và theo dõi trong một mô hình có bộ nhớ, nên có thể thêm gợi ý ở khung bị sai rồi lan truyền tiếp.

### Câu 16

Câu hỏi tự luận ngắn: Vì sao bộ nhớ giúp mask giữa các khung hình đỡ nhấp nháy, và vì sao nó không đảm bảo hết lỗi?

**Đáp án:** Mỗi khung được dự đoán có tham chiếu tới các khung trước, nên mask ổn định hơn so với xử lý độc lập. Tuy vậy, nếu có vật giống hệt, che khuất lâu hoặc thông tin đã lưu bị sai, mô hình vẫn có thể bám nhầm và cần người sửa.

## 9. Tóm tắt kiến thức

- SAM 2 phân đoạn theo gợi ý trên cả ảnh và video, gộp phân đoạn với theo dõi trong một mô hình.
- Gợi ý gồm điểm, hộp và mask; có thể thêm ở khung bất kỳ để sửa lỗi.
- Bộ mã hóa ảnh phân cấp cùng kết nối tắt giúp giữ ngữ nghĩa và chi tiết viền.
- Bộ mã hóa bộ nhớ, ngân hàng bộ nhớ và memory attention mang thông tin đối tượng qua thời gian.
- Dự đoán che khuất cho biết khi nào đối tượng không nhìn thấy trong khung.
- Vòng lặp xây dựng dữ liệu dùng mô hình để gán nhãn nhanh hơn, rồi dùng nhãn đó huấn luyện mô hình tốt hơn.
- Con số về tốc độ và hiệu suất phải đi kèm ngữ cảnh đo; mask tự động vẫn cần người kiểm tra.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý: chọn vài ảnh và một đoạn video ngắn của chính bạn, chạy thử SAM và SAM 2, rồi ghi lại những chỗ mask sai. Sau đó so sánh với một mô hình phân đoạn chuyên biệt cho đúng loại đối tượng bạn quan tâm, trên cùng tập ảnh, để biết khi nào mô hình tổng quát là đủ.
