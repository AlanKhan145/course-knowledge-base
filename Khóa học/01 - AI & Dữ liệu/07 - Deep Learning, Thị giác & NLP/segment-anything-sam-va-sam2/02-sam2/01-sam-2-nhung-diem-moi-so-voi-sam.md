---
id: "sam--04"
title: "SAM 2: những điểm mới so với SAM"
description: "Sau bài này, bạn giải thích được SAM 2 khác SAM ở đâu và đánh giá được khi nào nên dùng SAM 2 cho bài toán video."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["segment-anything", "sam", "sam-2", "video-segmentation", "object-tracking"]
objectives:
  - "Giải thích được vì sao phân đoạn video cần theo dõi đối tượng và ghi nhớ theo thời gian"
  - "So sánh được SAM và SAM 2 khi xử lý cùng một đoạn video"
  - "Liệt kê được các thành phần hỗ trợ SAM 2: dữ liệu, bộ nhớ, backbone, bộ phát hiện che khuất"
  - "Mô tả được vòng lặp Data Engine dùng để xây dựng dữ liệu huấn luyện"
prerequisites:
  - "Bài trước: Ôn tập: SAM: phân đoạn theo gợi ý"
assessment: true
---

# SAM 2: những điểm mới so với SAM

> [!SUMMARY] Tóm tắt nhanh
> SAM phân đoạn tốt từng ảnh nhưng không biết các khung hình của một video liên quan với nhau. SAM 2 gộp phân đoạn và theo dõi vào một mô hình có bộ nhớ, nên bạn chỉ cần gợi ý ở một vài khung hình.

## 1. Tổng quan

**Segment Anything Model 2** (SAM 2, mô hình phân đoạn mọi thứ phiên bản 2) là thế hệ tiếp theo của SAM, do Meta AI phát triển và công bố năm 2024. Thay đổi lớn nhất là mô hình không còn dừng ở ảnh tĩnh mà phân đoạn được cả video. Bài này mở đầu phần học về SAM 2: bạn sẽ nắm bức tranh chung về điểm mới, cách hoạt động và cách huấn luyện. Những điểm mạnh nổi bật có thể nắm trong khoảng 5 phút, phần còn lại giúp bạn hiểu lý do và giới hạn của chúng. Chi tiết kiến trúc bộ nhớ và cách triển khai nằm ở bài kế tiếp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi SAM 2 ra mắt sau SAM 14 tháng. SAM được công bố tháng 4/2023 và SAM 2 tháng 7/2024, tức cách nhau khoảng 15–16 tháng.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao phân đoạn video cần theo dõi đối tượng và ghi nhớ theo thời gian.
- [ ] So sánh được SAM và SAM 2 khi xử lý cùng một đoạn video.
- [ ] Liệt kê được các thành phần hỗ trợ SAM 2: dữ liệu, bộ nhớ, backbone, bộ phát hiện che khuất.
- [ ] Mô tả được vòng lặp Data Engine dùng để xây dựng dữ liệu huấn luyện.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong bài [Ôn tập: SAM: phân đoạn theo gợi ý](../01-sam/03-on-tap-sam-phan-doan-theo-goi-y.md). Hai khái niệm cần nhớ:

- **Mask** (mặt nạ): bản đồ cho biết điểm ảnh nào thuộc đối tượng.
- **Prompt** (gợi ý): điểm, hộp hoặc mask bạn đưa vào để chỉ cho mô hình đối tượng cần phân đoạn.

## 4. Thử đoán trước

1. Nếu chạy SAM riêng trên từng khung hình, làm sao biết mask ở khung 50 và khung 51 thuộc cùng một con chó?
2. Khi một người đi ra sau cột rồi xuất hiện lại, mô hình cần giữ lại thông tin gì để nhận ra họ?
3. Muốn gán nhãn hàng nghìn video để dạy một mô hình video, khi chưa có mô hình video nào đủ tốt, bạn sẽ bắt đầu từ đâu?

## 5. Kiến thức cốt lõi

### 5.1. Từ ảnh sang video

Video là một chuỗi khung hình xếp theo thời gian. SAM 2 thực hiện **video segmentation** (phân đoạn video): tạo mask cho đối tượng ở mọi khung hình. Nó đồng thời **tracking** (theo dõi) đối tượng, nghĩa là giữ đúng danh tính qua các khung. Khả năng này gọi là **temporal understanding** (hiểu biết theo thời gian): kết quả ở khung hiện tại dựa trên cả những gì đã thấy trước đó.

SAM 2 vẫn làm được việc trên ảnh. Một bức ảnh được xem như video chỉ có một khung hình.

### 5.2. So với SAM

| Khía cạnh | SAM (bản đầu) | SAM 2 |
|---|---|---|
| Gán nhãn video | Phải gợi ý trên từng khung hình | Gợi ý ở vài khung, đối tượng được theo dõi tự động |
| Quy trình | Hai bước riêng: SAM rồi đến mô hình theo dõi | Phân đoạn và theo dõi nằm trong cùng một mô hình |
| Ngữ cảnh thời gian | Không có | Ghi nhớ thông tin qua các khung hình |
| Trải nghiệm người dùng với video | Phức tạp, dễ nhầm lẫn | Đơn giản, thấy sai là sửa được ngay |

### 5.3. Ba lợi ích nổi bật

- **Tốc độ.** Theo tài liệu khóa học, SAM 2 chạy khoảng 40 khung hình/giây, đủ cho tương tác **real-time** (thời gian thực). Người dùng bấm chọn và thấy kết quả gần như ngay. Con số này phụ thuộc kích thước mô hình, phiên bản thư viện, dữ liệu và phần cứng.
- **Hiệu suất chú thích.** **Annotation** (chú thích, gán nhãn) khi xây bộ dữ liệu video nhanh hơn khoảng 8 lần. Theo công bố của Meta, mốc so sánh là dùng SAM trên từng khung hình.
- **Chỉnh sửa tương tác.** Trong một phiên làm việc, bạn thêm gợi ý để sửa chỗ sai. Mô hình tiếp thu và điều chỉnh mask theo ý bạn, không bắt làm lại từ đầu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Con số "gấp 8 lần" được xếp ở mục độ chính xác, nhưng nó đo tốc độ gán nhãn của con người khi có mô hình hỗ trợ. Nó không có nghĩa mask chính xác hơn 8 lần.

### 5.4. Những thứ đứng sau SAM 2

- **Bộ dữ liệu lớn.** Bộ dữ liệu video của SAM 2, tên **SA-V**, lớn hơn khoảng 50 lần so với các bộ dữ liệu phân đoạn video trước đó, tính theo số lượng mask.
- **Working memory** (bộ nhớ làm việc). Mô hình lưu thông tin về đối tượng đang theo dõi để dùng cho các khung sau. Trong bài báo SAM 2, phần này được gọi là **memory bank** (ngân hàng bộ nhớ).
- **Backbone** (mạng xương sống trích đặc trưng ảnh) mới, có cấu trúc **hierarchical** (phân cấp) tên là Hiera. Đặc trưng được tính ở nhiều độ phân giải, từ chi tiết nhỏ đến bố cục lớn.
- **Skip connections** (kết nối tắt) theo kiểu U-Net: đưa đặc trưng độ phân giải cao thẳng tới bộ giải mã mask, giúp đường biên sắc nét hơn.
- **Occlusion detector** (bộ phát hiện che khuất): ước lượng xem đối tượng có đang nhìn thấy được ở khung hiện tại hay không.

### 5.5. Data Engine: huấn luyện theo vòng lặp

**Data Engine** (cỗ máy dữ liệu) là quy trình trong đó mô hình giúp tạo dữ liệu, rồi dữ liệu đó lại làm mô hình tốt hơn.

```mermaid
flowchart TD
    A["Dùng SAM chú thích video theo từng khung"] --> B["Huấn luyện bản SAM 2 ban đầu, còn đơn giản"]
    B --> C["Dùng bản đó để chú thích nhanh hơn"]
    C --> D["Người gán nhãn kiểm tra và sửa mask"]
    D --> E["Huấn luyện SAM 2 mạnh hơn"]
    E --> C
```

Mỗi vòng, công sức cho một video giảm xuống, nên thu được nhiều dữ liệu hơn trong cùng thời gian.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Cụm "phiên bản SAM 2 nhỏ" nên hiểu là phiên bản sớm, năng lực còn hạn chế. Ý chính không nằm ở kích thước mạng mà ở việc mô hình được cải thiện dần qua từng giai đoạn.

## 6. Giải thích chi tiết

### Vì sao ghép SAM với mô hình theo dõi chưa đủ

Cách cũ thường là: dùng SAM tạo mask ở khung đầu, rồi giao mask cho một mô hình theo dõi lan sang các khung sau. Hai mô hình được huấn luyện riêng. Khi mask bị trôi ở giữa video, bạn phải quay lại SAM để vẽ lại mask, rồi khởi động lại việc theo dõi. Lần sửa mới cũng dễ làm mất thông tin từ lần gợi ý trước.

SAM 2 giữ cả gợi ý lẫn kết quả đã dự đoán trong bộ nhớ. Một cú bấm sửa lỗi được hiểu cùng với những gì mô hình đã biết về đối tượng, nên thường chỉ cần ít thao tác.

### Bộ nhớ và che khuất phối hợp ra sao

Khi đối tượng bị che, mô hình không nên cố vẽ mask lên vật đang che nó. Bộ phát hiện che khuất báo rằng đối tượng đang vắng mặt. Bộ nhớ vẫn giữ thông tin về hình dạng và diện mạo đã thấy. Nhờ vậy, khi đối tượng xuất hiện lại, mô hình có cơ sở để nhận ra và theo dõi tiếp. Đây là tình huống rất thường gặp với video thật.

### Vì sao backbone phân cấp có ích

Backbone phân cấp xử lý ảnh độ phân giải cao ở các tầng đầu, rồi thu nhỏ dần ở các tầng sâu. Cách này tiết kiệm tính toán, góp phần tăng tốc. Các tầng đầu còn giữ chi tiết đường biên. Skip connections chuyển chi tiết đó tới bộ giải mã, góp phần tăng độ chính xác.

### Kết quả thực nghiệm nói gì

Bài báo gốc có nhiều thí nghiệm và biểu đồ cho thấy SAM 2 vượt SAM trên bài toán phân đoạn, và vượt các cách ghép SAM với mô hình theo dõi trên video. Theo công bố của Meta, SAM 2 cần ít hơn khoảng 3 lần số tương tác so với các phương pháp video trước đó, và chạy nhanh hơn khoảng 6 lần so với SAM trên ảnh. Đây là kết quả trên các bộ đánh giá của họ, chưa chắc đúng y như vậy với dữ liệu của bạn.

> [!WARNING] Cảnh báo
> SAM 2 vẫn có thể mất dấu hoặc nhầm đối tượng khi cảnh quay bị cắt, che khuất kéo dài, có nhiều vật giống hệt nhau, hoặc vật mảnh và chuyển động nhanh. Hãy xem lại kết quả trước khi dùng làm nhãn.

> [!TIP] Mẹo
> Muốn có kết quả ổn định, hãy gợi ý ở khung hình mà đối tượng hiện rõ và đầy đủ nhất. Khung đó không nhất thiết là khung đầu tiên.

Tóm lại, SAM 2 là bước tiến lớn: trực quan, chính xác, hướng tới thời gian thực và dễ điều chỉnh theo ý người dùng. Để hiểu sâu, bạn nên đọc bài báo khoa học gốc, bài blog giới thiệu của Meta và mã nguồn mở của mô hình.

## 7. Ví dụ minh họa

**Tình huống.** Giả sử bạn cần tách một cầu thủ khỏi đoạn phim bóng đá dài 10 giây, quay ở 30 khung hình/giây. Giữa đoạn, cầu thủ này bị đồng đội che trong chốc lát.

**Bước 1: Đếm khối lượng việc.** Số khung là $10 \times 30 = 300$ (tính tay). Với SAM, mỗi khung cần một gợi ý, tức khoảng 300 lượt. Lý do: SAM không mang thông tin từ khung này sang khung khác.

**Bước 2: Gợi ý một lần với SAM 2.** Chọn khung mà cầu thủ hiện rõ, bấm một điểm lên áo. Nếu mask chỉ lấy chiếc áo, bấm thêm một điểm lên chân. Lý do: một điểm có thể mơ hồ giữa một bộ phận và cả người.

**Bước 3: Lan truyền mask.** Cho mô hình chạy qua các khung còn lại. Nếu đạt 40 khung hình/giây như con số của tài liệu khóa học, thời gian xử lý là $300 / 40 = 7{,}5$ giây (tính tay, chỉ mang tính minh họa).

**Bước 4: Kiểm tra đoạn bị che.** Trong lúc bị che, mask nên trống hoặc chỉ phủ phần còn nhìn thấy. Khi cầu thủ xuất hiện lại, hãy xác nhận mask không nhảy sang đồng đội. Lý do: hai người mặc cùng màu áo rất dễ bị nhầm.

**Bước 5: Sửa nếu sai.** Tại khung đầu tiên bị nhầm, bấm một điểm dương lên đúng cầu thủ và một điểm âm lên người bị nhận nhầm, rồi lan truyền lại. Lý do: sửa sớm ngăn lỗi kéo sang các khung sau.

Giả sử tổng cộng bạn dùng 2 cú bấm ban đầu và 2 cú bấm sửa. Đó là 4 lượt thay vì khoảng 300. Tỷ lệ này chỉ đúng cho giả định trên; video khó hơn sẽ cần sửa nhiều hơn.

## 8. Thực hành

**Đề bài.** Giả sử một trang trại muốn theo dõi một con bò từ camera cố định. Đoạn video dài 20 giây, 25 khung hình/giây. Con bò có lúc đi ra sau máng ăn. Đàn bò có nhiều con màu giống nhau. Hãy lập kế hoạch dùng SAM 2.

- [ ] Tính số khung hình của đoạn video.
- [ ] Ước lượng thời gian xử lý nếu mô hình đạt 40 khung hình/giây.
- [ ] Chọn khung hình và loại gợi ý ban đầu, nêu lý do.
- [ ] Nêu hai thời điểm cần kiểm tra kỹ.
- [ ] Nêu cách sửa khi mask nhảy sang con bò khác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Số khung: $20 \times 25 = 500$.
2. Thời gian xử lý: $500 / 40 = 12{,}5$ giây (tính tay). Con số này ngắn hơn 20 giây của đoạn phim, nhưng tốc độ thực tế phải đo trên máy của bạn.
3. Chọn khung mà con bò đứng tách khỏi đàn và thấy gần trọn thân. Dùng hộp bao quanh nó, vì hộp chỉ rõ phạm vi cả con vật hơn một điểm.
4. Kiểm tra lúc con bò đi ra sau máng ăn rồi xuất hiện lại, và lúc nó đi sát hoặc chồng lên một con cùng màu.
5. Dừng ở khung đầu tiên bị sai, thêm điểm dương lên đúng con bò và điểm âm lên con bị nhầm, rồi lan truyền lại và xem tiếp các khung sau.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hiệu suất chú thích với độ chính xác** — "nhanh hơn 8 lần" nói về thời gian gán nhãn, không nói mask đúng hơn bao nhiêu.
- **Nhầm theo dõi đối tượng với nhận dạng lớp** — SAM 2 giữ đúng một đối tượng bạn đã chỉ, nhưng không tự đặt tên "bò" hay "cầu thủ" cho nó.
- **Nhầm bộ nhớ làm việc với việc học thêm** — bộ nhớ giữ thông tin của video đang xử lý, còn trọng số mô hình không được huấn luyện lại khi bạn bấm sửa.
- **Nhầm thời gian thực trên lý thuyết với trên mọi máy** — tốc độ đo trên GPU mạnh có thể không đạt được trên máy tính thông thường.

## 10. Giải thích bằng lời của bạn

1. Temporal understanding là gì? Hãy giải thích bằng một ví dụ quanh bạn.
2. Vì sao một mô hình thống nhất tiện hơn việc ghép SAM với một mô hình theo dõi?
3. Bộ nhớ và bộ phát hiện che khuất giúp gì khi đối tượng biến mất rồi quay lại?
4. Vòng lặp Data Engine giúp dữ liệu và mô hình cùng tốt lên như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Điểm mở rộng quan trọng nhất của SAM 2 so với SAM là gì?

A. Tự đặt tên lớp cho mọi đối tượng trong ảnh  
B. Phân đoạn và theo dõi đối tượng qua video  
C. Tạo ảnh mới từ một câu mô tả bằng văn bản  
D. Bỏ hoàn toàn việc dùng gợi ý từ người dùng  

**Đáp án:** B. **Giải thích:** SAM 2 mở rộng từ ảnh sang video và giữ đúng đối tượng qua các khung hình. A sai vì mô hình không gán tên lớp. C là bài toán sinh ảnh. D sai vì SAM 2 vẫn nhận điểm, hộp và mask làm gợi ý.

### Câu 2

Giả sử bạn tách một chiếc xe qua nhiều khung hình bằng SAM bản đầu và không dùng thêm công cụ nào. Điều gì xảy ra?

A. Mask của khung đầu tự lan sang toàn bộ các khung sau  
B. SAM tự lưu diện mạo chiếc xe vào bộ nhớ để dùng lại  
C. Bạn phải cung cấp gợi ý cho từng khung hình cần tách  
D. SAM chỉ xử lý được khung đầu và từ chối các khung khác  

**Đáp án:** C. **Giải thích:** SAM xử lý mỗi ảnh độc lập, nên mỗi khung cần gợi ý riêng. A và B mô tả khả năng theo dõi và ghi nhớ mà SAM không có. D sai vì mỗi khung vẫn là một ảnh hợp lệ đối với SAM.

### Câu 3

Đúng hay sai: Việc gán nhãn video nhanh hơn khoảng 8 lần nhờ SAM 2 có nghĩa là mask do SAM 2 tạo ra chính xác hơn 8 lần.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Con số này đo thời gian gán nhãn được tiết kiệm. Chất lượng mask được đánh giá bằng các độ đo riêng, ví dụ mức độ chồng lấp với mask chuẩn.

### Câu 4

Những thành phần nào sau đây góp phần vào khả năng của SAM 2? (chọn nhiều)

A. Bộ nhớ lưu thông tin về đối tượng đang theo dõi  
B. Bộ lọc viết tay dò cạnh thay cho toàn bộ mạng học sâu  
C. Backbone phân cấp kết hợp các kết nối tắt kiểu U-Net  
D. Yêu cầu người dùng vẽ tay mask ở mọi khung hình  

**Đáp án:** A, C. **Giải thích:** Bộ nhớ giúp giữ đối tượng qua thời gian, còn backbone phân cấp và kết nối tắt hỗ trợ tốc độ và chi tiết đường biên. B sai vì SAM 2 là mô hình học sâu. D trái với mục tiêu giảm thao tác gán nhãn.

### Câu 5

Khi đối tượng bị che khuất hoàn toàn ở vài khung hình, bộ phát hiện che khuất có vai trò gì?

A. Vẽ mask lên vật đang che để việc theo dõi không bị ngắt  
B. Xóa toàn bộ bộ nhớ để bắt đầu theo dõi một đối tượng mới  
C. Dừng xử lý video cho đến khi người dùng bấm gợi ý lại  
D. Cho biết đối tượng đang không nhìn thấy ở khung hiện tại  

**Đáp án:** D. **Giải thích:** Bộ phát hiện này ước lượng sự hiện diện của đối tượng, nhờ đó mô hình tránh gán mask sai. A làm mask bám nhầm vật khác. B làm mất thông tin cần để nhận lại đối tượng. C sai vì mô hình vẫn xử lý tiếp các khung sau.

### Câu 6

Trình tự nào mô tả đúng ý tưởng Data Engine của SAM 2?

A. Dùng SAM chú thích video, huấn luyện bản SAM 2 sớm, dùng nó chú thích nhanh hơn rồi huấn luyện bản mạnh hơn  
B. Huấn luyện ngay bản SAM 2 lớn nhất khi chưa có dữ liệu video, sau đó dùng nó để huấn luyện ngược lại SAM  
C. Chú thích thủ công toàn bộ video một lần, huấn luyện đúng một lần và không dùng mô hình để hỗ trợ người gán nhãn  
D. Dùng mô hình theo dõi sinh nhãn rồi đưa thẳng vào huấn luyện, không cho người kiểm tra và không lặp lại quy trình  

**Đáp án:** A. **Giải thích:** Vòng lặp dùng mô hình hiện có để tạo dữ liệu, rồi dùng dữ liệu đó cải thiện mô hình. B không khả thi khi thiếu dữ liệu. C và D đều bỏ vòng phản hồi giữa người gán nhãn và mô hình.

### Câu 7

Vì sao gộp phân đoạn và theo dõi vào một mô hình lại giúp việc sửa lỗi trên video thuận tiện hơn? (tự luận ngắn)

**Đáp án:** Vì mô hình giữ trong bộ nhớ các gợi ý và kết quả trước đó, nên một gợi ý sửa lỗi được kết hợp với thông tin đã có rồi lan sang các khung khác. Người dùng không phải quay lại một công cụ phân đoạn riêng để vẽ lại mask và khởi động lại việc theo dõi.

### Câu 8

Giả sử một đoạn video dài 12 giây được quay ở 30 khung hình/giây, và mô hình xử lý được 40 khung hình/giây. Thời gian xử lý toàn bộ đoạn video là bao nhiêu?

A. 12 giây  
B. 16 giây  
C. 9 giây  
D. 7,5 giây  

**Đáp án:** C. **Giải thích:** Số khung là $12 \times 30 = 360$, thời gian xử lý là $360 / 40 = 9$ giây. A là độ dài đoạn video. B đến từ phép tính ngược $12 \times 40 / 30$. D không khớp với số khung và tốc độ đã cho.

## 12. Tóm tắt kiến thức

- SAM 2 của Meta mở rộng phân đoạn theo gợi ý từ ảnh sang video, gộp phân đoạn và theo dõi vào một mô hình.
- Bộ nhớ làm việc tạo ra hiểu biết theo thời gian, còn bộ phát hiện che khuất giúp xử lý lúc đối tượng vắng mặt rồi quay lại.
- Theo tài liệu khóa học, mô hình đạt khoảng 40 khung hình/giây và giúp gán nhãn nhanh hơn khoảng 8 lần.
- Backbone phân cấp và kết nối tắt kiểu U-Net hỗ trợ cả tốc độ lẫn độ chính xác.
- Data Engine lặp vòng: mô hình giúp tạo dữ liệu, dữ liệu làm mô hình tốt hơn, nhờ đó có bộ dữ liệu lớn hơn khoảng 50 lần các bộ trước.
- Người dùng vẫn cần kiểm tra và sửa kết quả ở những cảnh khó.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa "Segment Anything: SAM và SAM 2 cho phân đoạn ảnh và video".
- Nên tự đọc thêm: bài báo "SAM 2: Segment Anything in Images and Videos"; bài blog giới thiệu SAM 2 của Meta AI; mã nguồn mở và gói `sam2`; bộ dữ liệu SA-V; kiến trúc Hiera; kiến trúc U-Net; bài toán video object segmentation.

## 14. Bài học tiếp theo

Tiếp theo là bài [Kiến trúc bộ nhớ và triển khai SAM 2](./02-kien-truc-bo-nho-va-trien-khai-sam-2.md). Bạn đã biết SAM 2 làm được gì; bài đó cho thấy bộ nhớ hoạt động ra sao và cách chạy mô hình trên video của bạn.
