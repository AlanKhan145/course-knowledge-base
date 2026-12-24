---
id: "cpp--01"
title: "Lập trình, thuật toán và cách máy tính thực thi chương trình"
description: "Giải thích được lập trình là gì, cách thuật toán trở thành chương trình có thể chạy và các bước cơ bản máy tính thực thi mã C++."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "thuat-toan", "thuc-thi"]
objectives:
  - "Giải thích lập trình và vai trò của thuật toán trong việc mô tả nhiệm vụ."
  - "Phân biệt thuật toán, mã nguồn và chương trình đang thực thi."
  - "Mô tả cách mã C++ được chuyển thành dạng máy tính có thể chạy."
  - "Vận dụng quy trình phân tích đầu vào, xử lý và đầu ra cho một nhiệm vụ nhỏ."
prerequisites:
  - "Không cần kinh nghiệm lập trình; biết thao tác tệp và terminal là hữu ích nhưng bài giải thích đủ để học độc lập"
assessment: true
---

# Lập trình, thuật toán và cách máy tính thực thi chương trình

> [!SUMMARY] Tóm tắt nhanh
> Lập trình biến cách giải một nhiệm vụ thành chỉ dẫn chính xác để máy tính thực hiện. Hiểu đường đi từ thuật toán đến mã chạy giúp bạn viết C++ có chủ đích và tìm đúng nơi khi chương trình gặp lỗi.

## 1. Tổng quan

Máy tính có thể xử lý dữ liệu và tự động hóa nhiều công việc, nhưng nó không tự đoán được điều con người mong muốn. Người lập trình cần mô tả nhiệm vụ thành các bước không mơ hồ, rồi viết các bước đó bằng ngôn ngữ lập trình. Bài đầu tiên này đặt nền cho toàn khóa: từ khái niệm lập trình và thuật toán đến việc máy tính thực thi một chương trình. Những bài sau sẽ đi sâu vào đặc điểm hiệu năng, công cụ, cú pháp C++ và cách tổ chức chương trình hiện đại.

## 2. Mục tiêu học tập

- [ ] Giải thích lập trình và vai trò của thuật toán trong việc mô tả nhiệm vụ.
- [ ] Phân biệt thuật toán, mã nguồn và chương trình đang thực thi.
- [ ] Mô tả cách mã C++ được chuyển thành dạng máy tính có thể chạy.
- [ ] Vận dụng quy trình phân tích đầu vào, xử lý và đầu ra cho một nhiệm vụ nhỏ.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa, nên bạn không cần kinh nghiệm lập trình. Biết thao tác với tệp và terminal sẽ hữu ích khi thực hành các bài tiếp theo, nhưng có thể học độc lập từ đây.

Hai ý cần nhớ: máy tính làm việc với dữ liệu và chỉ dẫn; con người phải diễn đạt yêu cầu thành những chỉ dẫn đủ rõ để máy thực hiện. Ví dụ, yêu cầu “tính tổng” cần nói rõ những giá trị nào được cộng và kết quả được đưa ra ở đâu.

## 4. Thử đoán trước

1. Nếu hai người dùng cùng một thuật toán nhưng viết bằng hai ngôn ngữ khác nhau, mục đích giải quyết có nhất thiết khác nhau không?
2. Máy tính có thể thực hiện trực tiếp một câu yêu cầu mơ hồ như “xử lý danh sách cho hợp lý” không?
3. Chương trình có thể được xem là đã hoàn tất chỉ vì mã nguồn đã được viết xong không?

## 5. Kiến thức cốt lõi

### 5.1. Lập trình là gì?

**Programming** (lập trình) là quá trình viết và phát triển các đoạn mã (**code**, mã lệnh) để máy tính thực hiện những tác vụ cụ thể. Công việc này không chỉ là gõ ký tự. Người lập trình cần hiểu vấn đề, thiết kế cách giải, diễn đạt cách giải bằng mã, rồi kiểm tra xem máy tính có thực hiện đúng hay không.

Một nhiệm vụ cụ thể có thể là cộng hai số, tìm một mục trong danh sách, lưu thông tin vào tệp hoặc điều khiển thiết bị. Dù nhiệm vụ lớn hay nhỏ, chương trình đều cần chỉ dẫn rõ ràng. Máy tính không hiểu ý định ẩn sau câu chữ; nó xử lý những chỉ dẫn và dữ liệu được cung cấp theo quy tắc của chương trình.

### 5.2. Thuật toán là cách giải có trình tự

**Algorithm** (thuật toán) là một cách mô tả các bước giải quyết vấn đề. Thuật toán có thể được viết bằng lời, sơ đồ hoặc mã giả trước khi chuyển thành một ngôn ngữ lập trình. Để hữu ích, các bước phải đủ chính xác, dễ hiểu và có thể thực hiện được.

Giả sử cần tính tổng hai số. Cách giải ở mức ý tưởng là: nhận hai số, cộng chúng, đưa tổng ra. Ý tưởng này chưa bị ràng buộc vào C++ hay ngôn ngữ nào. Khi chuyển thành mã, ta chọn cú pháp và công cụ cụ thể, nhưng mục đích của các bước vẫn là giải quyết nhiệm vụ ấy.

### 5.3. Từ thuật toán đến chương trình chạy

**Source code** (mã nguồn) là cách thuật toán được viết bằng ngôn ngữ lập trình. **Execution** (thực thi) là lúc máy tính làm theo chương trình để xử lý dữ liệu. Thuật toán, mã nguồn và chương trình đang chạy liên quan với nhau nhưng không đồng nghĩa: thuật toán là cách giải; mã nguồn là cách diễn đạt cách giải; thực thi là quá trình máy tính làm việc.

```mermaid
flowchart LR
    A["Nhiệm vụ"] --> B["Thuật toán"]
    B --> C["Mã nguồn C++"]
    C --> D["Biên dịch hoặc thông dịch"]
    D --> E["Máy tính thực thi"]
    E --> F["Kết quả"]
```

Mã nguồn thường được con người đọc và sửa. Phần cứng không hiểu trực tiếp mọi cách viết của con người, vì vậy cần một cách chuyển đổi phù hợp để đưa chỉ dẫn về dạng máy tính có thể chạy.

### 5.4. Biên dịch và thông dịch

**Compilation** (biên dịch) là quá trình một công cụ chuyển mã nguồn thành dạng có thể chạy, thường tạo ra chương trình thực thi trước khi chạy. **Interpretation** (thông dịch) là cách một chương trình thông dịch đọc và thực hiện mã trong lúc chạy. Tùy ngôn ngữ và công cụ, quy trình thực tế có thể kết hợp nhiều bước; không nên hình dung đây luôn là hai thế giới hoàn toàn tách biệt.

C++ thường được biên dịch. Bạn viết mã nguồn, trình biên dịch kiểm tra và chuyển mã, sau đó chương trình thực thi xử lý dữ liệu. Nếu có lỗi cú pháp, quá trình biên dịch thường báo lỗi trước khi chương trình chạy. Nếu chương trình chạy nhưng cho kết quả sai, nguyên nhân có thể nằm ở thuật toán hoặc cách diễn đạt thuật toán.

| Khía cạnh | Biên dịch | Thông dịch |
|---|---|---|
| Thời điểm chuyển đổi | Thường trước khi chạy chương trình | Thường trong lúc chạy |
| Công cụ chính | Trình biên dịch | Trình thông dịch |
| Lỗi có thể gặp | Lỗi biên dịch trước khi chạy, hoặc lỗi khi chạy | Lỗi khi đọc hoặc thực hiện mã, tùy hệ thống |
| Điều cần nhớ | C++ thường đi qua bước biên dịch | Đây là mô tả khái quát, cách triển khai có thể khác nhau |

### 5.5. Lập trình là kỹ năng phổ quát

Lập trình ngày càng là một kỹ năng thiết yếu và có thể xem như kỹ năng phổ quát, tương tự việc đọc, viết và toán học. Điều đó không có nghĩa mọi người đều phải trở thành lập trình viên chuyên nghiệp. Ý chính là khả năng diễn đạt quy trình rõ ràng và tự động hóa nhiệm vụ có ích trong nhiều lĩnh vực.

Khi biết lập trình, bạn có thể mô tả một quy trình lặp lại để máy làm thay, hoặc xử lý dữ liệu theo quy tắc nhất quán. Kỹ năng này cũng rèn cách chia vấn đề lớn thành những bước nhỏ, xác định dữ liệu cần thiết và kiểm tra kết quả.

### 5.6. Chương trình tự động hóa và xử lý dữ liệu

Các thuật toán được diễn đạt trong chương trình để tự động hóa nhiệm vụ và xử lý dữ liệu. Tự động hóa có nghĩa là máy có thể lặp lại các bước đã định mà không cần con người làm từng bước bằng tay. Xử lý dữ liệu có nghĩa là nhận thông tin, biến đổi hoặc phân tích nó theo quy tắc rồi tạo ra kết quả.

Chất lượng chương trình phụ thuộc vào cả thuật toán lẫn cách viết mã. Một thuật toán sai được viết rất đúng cú pháp vẫn tạo ra kết quả sai. Ngược lại, ý tưởng tốt nhưng mã nguồn không hợp lệ có thể không biên dịch được. Bởi vậy, cần phân biệt lỗi ở cách giải với lỗi ở cách diễn đạt cách giải.

## 6. Giải thích chi tiết

Máy tính hữu ích vì có thể thực hiện chỉ dẫn nhanh và nhất quán, nhưng tính nhất quán cũng có nghĩa là máy làm đúng theo điều được viết, kể cả khi người viết định nói điều khác. Nếu yêu cầu thiếu bước, chương trình không tự bổ sung bằng trực giác. Vì thế, lập trình bắt đầu từ việc làm rõ vấn đề chứ không phải chọn ngay một câu lệnh.

Một cách suy nghĩ đơn giản là xác định đầu vào, xử lý và đầu ra. Đầu vào là dữ liệu cần có; xử lý là các bước của thuật toán; đầu ra là kết quả người dùng cần nhận. Với phép cộng, hai số là đầu vào, phép cộng là xử lý, tổng là đầu ra. Cách phân chia này giúp nhìn thấy phần nào chưa được định nghĩa.

> [!TIP] Mẹo
> Trước khi viết mã, thử mô tả cách giải bằng ba câu: cần dữ liệu nào, phải làm gì với dữ liệu, và kết quả nào cần xuất ra. Nếu một người khác không thể làm theo mô tả đó, máy tính cũng chưa có đủ chỉ dẫn.

Biên dịch và thông dịch giải thích hai cách phổ biến để đưa mã đến lúc chạy. Trong C++, việc biên dịch tạo một ranh giới hữu ích: mã có thể chưa chạy được nếu bị lỗi cú pháp hoặc kiểu dữ liệu, dù thuật toán trên giấy hợp lý. Sau khi chương trình chạy, lỗi logic vẫn có thể xuất hiện. Do đó, “biên dịch thành công” không đồng nghĩa với “giải đúng bài toán”.

> [!WARNING] Cảnh báo
> Đừng gộp mọi lỗi thành “lỗi máy tính”. Lỗi cú pháp khiến mã không được chấp nhận; lỗi thuật toán khiến chương trình giải sai; lỗi khi chạy có thể phát sinh trong quá trình thực hiện. Cần quan sát triệu chứng để tìm đúng tầng.

Lập trình cũng không đồng nghĩa với một ngôn ngữ riêng. Thuật toán có thể được diễn đạt bằng nhiều ngôn ngữ, mỗi ngôn ngữ có quy tắc viết và hệ công cụ riêng. Trong khóa này, ta dùng C++ hiện đại để diễn đạt thuật toán và xây chương trình. Các chủ đề như kiểu dữ liệu, hàm, lớp, thư viện chuẩn và quản lý tài nguyên sẽ lần lượt cung cấp cách biểu đạt phong phú hơn.

## 7. Ví dụ minh họa

Giả sử một quầy bán hàng muốn tính tổng giá của hai món, và nhiệm vụ chỉ giới hạn ở phép cộng hai giá đã biết. Ta phân tích như sau:

1. **Xác định đầu vào:** cần có giá món thứ nhất và giá món thứ hai. Chưa bàn cách nhập dữ liệu từ bàn phím; đó là nội dung học sau.
2. **Xác định xử lý:** cộng hai giá. Thuật toán có thể diễn đạt độc lập với C++ bằng câu “lấy giá thứ nhất cộng giá thứ hai”.
3. **Xác định đầu ra:** tổng giá cần được hiển thị hoặc trả về cho phần khác của chương trình.
4. **Chọn cách triển khai:** trong C++, mã nguồn sẽ khai báo dữ liệu, dùng toán tử cộng và đưa kết quả ra. Cú pháp chi tiết sẽ được học trong các bài về dữ liệu và nhập xuất.
5. **Kiểm tra bằng tay:** nếu hai giá lần lượt là 12 và 8 đơn vị, phép cộng cho kết quả 20 đơn vị (tính tay). Việc kiểm tra một trường hợp đơn giản giúp xác nhận cách hiểu nhiệm vụ trước khi mở rộng.

Ở đây, thuật toán không phải là mã C++; nó mô tả quy trình. Khi quy trình được viết bằng cú pháp C++ hợp lệ và chuyển qua công cụ biên dịch, máy tính mới có thể chạy chương trình tương ứng. Nếu chương trình in sai tổng, hãy kiểm tra dữ liệu đầu vào và bước xử lý thay vì mặc định rằng trình biên dịch đã “sửa” ý tưởng.

## 8. Thực hành

Hãy thiết kế thuật toán bằng lời cho nhiệm vụ nhận chiều dài và chiều rộng của một hình chữ nhật, sau đó đưa ra diện tích. Chưa cần viết mã C++. Ghi rõ đầu vào, các bước xử lý và đầu ra; tự chọn một cặp số nhỏ để kiểm tra bằng tay.

- [ ] Nêu đầy đủ hai dữ liệu đầu vào.
- [ ] Viết một bước tính diện tích bằng lời rõ ràng.
- [ ] Nêu kết quả cần trả ra.
- [ ] Thử tính tay với chiều dài 4 và chiều rộng 3.
- [ ] Phân biệt thuật toán vừa viết với mã nguồn C++ sẽ viết sau này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đầu vào là chiều dài và chiều rộng. Thuật toán nhân hai giá trị để tính diện tích rồi đưa diện tích ra làm kết quả. Với chiều dài 4 và chiều rộng 3, diện tích là 12 đơn vị vuông (tính tay). Đây là mô tả thuật toán bằng lời, chưa phải mã nguồn C++.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thuật toán với mã nguồn** — thuật toán mô tả cách giải; mã nguồn diễn đạt cách giải bằng ngôn ngữ lập trình.
- **Nhầm viết xong với chạy xong** — mã nguồn cần được công cụ xử lý và chương trình cần thực thi mới tạo kết quả.
- **Nhầm biên dịch thành công với giải đúng** — biên dịch kiểm tra và chuyển đổi mã theo quy tắc; nó không chứng minh thuật toán phù hợp yêu cầu.
- **Nhầm máy tính hiểu ý định** — máy làm theo chỉ dẫn cụ thể, nên các bước thiếu hoặc mơ hồ cần được người viết làm rõ.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Lập trình là quá trình gì và nhằm giúp máy tính làm việc gì?
2. Thuật toán khác mã nguồn ở điểm nào?
3. Vì sao chương trình cần được biên dịch hoặc thông dịch trước hay trong lúc chạy?
4. Điều gì có thể xảy ra nếu thuật toán được diễn đạt không chính xác?

## 11. Câu hỏi ôn tập

### Câu 1

Lập trình được hiểu phù hợp nhất là gì?

A. Viết và phát triển mã để máy tính thực hiện tác vụ cụ thể.  
B. Chỉ thao tác với linh kiện để máy tính có điện.  
C. Gõ thật nhiều ký tự mà không cần xác định kết quả.  
D. Chỉ vẽ sơ đồ, không cần chuyển thành chỉ dẫn thực thi.  

**Đáp án:** A. **Giải thích:** Lập trình tạo mã nhằm hướng dẫn máy thực hiện nhiệm vụ; các lựa chọn khác bỏ qua hoặc thay thế mục đích đó.

### Câu 2

Thuật toán là gì?

A. Một tệp thực thi đã được cài trên máy tính.  
B. Trình tự bước giải quyết một vấn đề được mô tả đủ rõ.  
C. Tên gọi khác của mọi ngôn ngữ lập trình.  
D. Kết quả cuối cùng sau khi chương trình chạy.  

**Đáp án:** B. **Giải thích:** Thuật toán mô tả cách giải theo trình tự; nó không phải công cụ, ngôn ngữ hay kết quả.

### Câu 3

C++ thường dùng cách nào để đưa mã nguồn đến dạng có thể chạy?

A. Chỉ lưu mã nguồn thành tệp văn bản rồi máy tự đoán.  
B. Chỉ nhờ người đọc từng dòng và làm theo bằng tay.  
C. Biên dịch mã nguồn bằng trình biên dịch rồi thực thi chương trình.  
D. Chuyển thuật toán thành sơ đồ mà không cần chương trình.  

**Đáp án:** C. **Giải thích:** C++ thường trải qua bước biên dịch trước khi chương trình được thực thi; lưu tệp hay vẽ sơ đồ không thay thế bước đó.

### Câu 4

Cách nào mô tả đúng quan hệ giữa thuật toán và mã nguồn? (chọn nhiều)

A. Một thuật toán có thể được diễn đạt bằng nhiều ngôn ngữ lập trình.  
B. Mã nguồn và thuật toán luôn là cùng một thứ.  
C. Mã nguồn diễn đạt thuật toán bằng quy tắc của ngôn ngữ cụ thể.  
D. Mọi thuật toán đều tự chạy mà không cần mã hay công cụ.  

**Đáp án:** A, C. **Giải thích:** Cách giải có thể được diễn đạt trong nhiều ngôn ngữ; mã nguồn là một cách diễn đạt cụ thể. B và D đánh đồng khái niệm hoặc bỏ qua việc thực thi.

### Câu 5

Đúng hay sai: Lập trình có thể được xem là một kỹ năng phổ quát và thiết yếu, tương tự đọc, viết và toán học.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lập trình có thể xem như kỹ năng phổ quát vì giúp diễn đạt quy trình và tự động hóa nhiệm vụ; điều đó không có nghĩa mọi người đều phải làm nghề lập trình.

### Câu 6

Đúng hay sai: Nếu chương trình C++ biên dịch thành công thì chắc chắn thuật toán giải đúng mọi trường hợp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biên dịch thành công không chứng minh thuật toán đúng. Chương trình vẫn có thể xử lý sai yêu cầu hoặc dữ liệu.

### Câu 7

Giả sử một chương trình cần tự động cộng giá của các món hàng. Hãy nêu ngắn gọn đầu vào, xử lý và đầu ra của nhiệm vụ này.

**Đáp án:** Đầu vào là các giá cần cộng. Xử lý là tính tổng các giá theo thuật toán. Đầu ra là tổng giá để người dùng hoặc phần khác của chương trình sử dụng.

## 12. Tóm tắt kiến thức

- Lập trình là viết và phát triển mã để máy tính thực hiện tác vụ cụ thể.
- Thuật toán mô tả cách giải; mã nguồn diễn đạt thuật toán bằng ngôn ngữ lập trình.
- Mã được biên dịch hoặc thông dịch để máy tính có thể chạy, tùy ngôn ngữ và công cụ.
- Chương trình có thể tự động hóa nhiệm vụ và xử lý dữ liệu theo các bước nhất quán.
- Mã đúng cú pháp chưa chắc có thuật toán đúng; cần kiểm tra cả cách giải lẫn kết quả thực thi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình C++ hiện đại từ nền tảng đến thực hành
- Thuật toán
- Mã nguồn và thực thi chương trình
- Biên dịch và thông dịch

## 14. Bài học tiếp theo

Tiếp tục với [Cấp thấp, hiệu năng và lý do chọn họ ngôn ngữ C](./02-cap-thap-hieu-nang-va-ly-do-chon-ho-ngon-ngu-c.md) để hiểu thêm cách C và C++ tương tác với máy tính và vì sao chúng phù hợp với những chương trình cần hiệu năng.
