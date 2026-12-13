---
id: "gda-analyze--14"
title: "Tìm hỗ trợ khi bế tắc: đồng nghiệp, cố vấn và tìm kiếm trực tuyến"
description: "Giải thích cách nhờ đồng nghiệp, cố vấn và tìm kiếm trực tuyến để tháo gỡ vấn đề phân tích dữ liệu một cách hiệu quả và có kiểm chứng."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tim-ho-tro", "giai-quyet-van-de"]
objectives:
  - "Giải thích khi nào nên nhờ đồng nghiệp, cố vấn hoặc tìm kiếm trực tuyến."
  - "Mô tả vấn đề dữ liệu rõ ràng để người khác có thể hỗ trợ."
  - "Vận dụng công thức tính khoảng thời gian qua nửa đêm bằng phép tính điều kiện hoặc MOD."
  - "Đánh giá và kiểm tra một giải pháp tìm được trước khi áp dụng."
prerequisites:
  - "Kết hợp và tách văn bản: CONCATENATE, CONCAT, CONCAT_WS, LEN, FIND, LEFT và RIGHT"
assessment: true
---

# Tìm hỗ trợ khi bế tắc: đồng nghiệp, cố vấn và tìm kiếm trực tuyến

> [!SUMMARY] Tóm tắt nhanh
> Khi vướng một vấn đề phân tích, hãy mô tả điều đã thử, hỏi người có kinh nghiệm hoặc tìm kiếm tài liệu phù hợp. Sau đó kiểm tra giải pháp trên dữ liệu mẫu để dự án tiếp tục chính xác và hiệu quả.

## 1. Tổng quan

Nhà phân tích dữ liệu có thể gặp công thức sai, dữ liệu bất thường hoặc kết quả không như dự đoán. Bế tắc không có nghĩa là phải tự giải mọi thứ; biết cách hành động bao gồm nhận ra lúc cần tìm thêm góc nhìn. Đồng nghiệp, cố vấn và cộng đồng trực tuyến có thể giúp đưa ra hướng giải quyết mới và rút ngắn thời gian xử lý. Bài này nằm sau phần kết hợp và tách văn bản, đồng thời chuẩn bị cho việc tìm hiểu kỹ năng và công cụ trong giai đoạn phân tích.

## 2. Mục tiêu học tập

- [ ] Giải thích khi nào nên nhờ đồng nghiệp, cố vấn hoặc tìm kiếm trực tuyến.
- [ ] Mô tả vấn đề dữ liệu rõ ràng để người khác có thể hỗ trợ.
- [ ] Vận dụng công thức tính khoảng thời gian qua nửa đêm bằng phép tính điều kiện hoặc MOD.
- [ ] Đánh giá và kiểm tra một giải pháp tìm được trước khi áp dụng.

## 3. Kiến thức cần chuẩn bị

Bạn có thể ôn [Kết hợp và tách văn bản: CONCATENATE, CONCAT, CONCAT_WS, LEN, FIND, LEFT và RIGHT](./06-ket-hop-va-tach-van-ban-concat-len-find-left-right.md). Bài đó cho thấy cách dùng hàm để thao tác với nội dung ô; bài này tập trung vào cách tìm trợ giúp khi kết quả không đúng như mong đợi.

Hai khái niệm cần nhớ: công thức biến dữ liệu đầu vào thành kết quả theo quy tắc xác định; dữ liệu thời gian trong bảng tính thường được biểu diễn như một phần của ngày. Vì vậy, thời điểm 00:00 tương ứng với đầu ngày, còn 24 giờ tương ứng với một ngày đầy đủ.

## 4. Thử đoán trước

1. Nếu phép trừ hai thời điểm cho kết quả âm dù chuyến đi có diễn ra bình thường, bạn nên cung cấp thông tin gì khi hỏi đồng nghiệp?
2. Khi tìm công thức trên mạng, vì sao không nên áp dụng ngay công thức đầu tiên thấy được?
3. Nếu thời gian kết thúc nhỏ hơn thời gian bắt đầu, khoảng thời gian thực tế có nhất thiết là số âm không?

## 5. Kiến thức cốt lõi

### 5.1. Bế tắc là tín hiệu để chọn bước tiếp theo

**Problem solving** (giải quyết vấn đề) là quá trình xác định điều chưa ổn, xem xét nguyên nhân và thử cách khắc phục. Khi gặp khó khăn, nhà phân tích cần biết hành động: có thể kiểm tra lại dữ liệu và công thức, hỏi một người có kinh nghiệm, hoặc tìm lời giải thích trên Internet.

Hỏi người khác và tìm kiếm trực tuyến có thể mở ra giải pháp mới, giúp dự án tiếp tục hiệu quả hơn. Hỗ trợ không thay thế phán đoán của bạn. Bạn vẫn cần hiểu vấn đề và xác nhận lời giải phù hợp với dữ liệu, công cụ và mục tiêu hiện tại.

### 5.2. Hỏi đồng nghiệp hoặc cố vấn

**Colleague** (đồng nghiệp) có thể là người cùng làm việc hoặc quen với quy trình và công cụ của nhóm. **Mentor** (cố vấn) thường là người có kinh nghiệm giúp bạn phát triển kỹ năng và suy nghĩ về cách tiếp cận. Cả hai có thể sở hữu kiến thức chuyên sâu, từng gặp vấn đề tương tự và gợi ý cách xử lý nhanh chóng, hiệu quả.

Bạn có thể gửi email hoặc hỏi trực tiếp người có kinh nghiệm. Dù dùng cách nào, hãy cụ thể hóa vấn đề: nêu mục tiêu, dữ liệu liên quan, kết quả đang gặp, kết quả mong đợi và những gì đã thử. Sau đó trao đổi để tìm giải pháp phù hợp, thay vì chỉ xin một công thức mà không giải thích bối cảnh.

### 5.3. Tìm kiếm trực tuyến

**Online search** (tìm kiếm trực tuyến) giúp bạn tiếp cận kinh nghiệm của cộng đồng: nhiều người có thể đã gặp vấn đề tương tự. Diễn đàn, bài viết và hướng dẫn trực tuyến có thể giải thích nguyên nhân, đưa ra ví dụ hoặc chỉ cách dùng một hàm.

Dùng cụm từ khóa liên quan trực tiếp đến vấn đề, loại công cụ và kết quả mong muốn. Đọc phần hướng dẫn và câu trả lời trong bối cảnh của chúng; kiểm tra phiên bản công cụ, cách dữ liệu được lưu và điều kiện của ví dụ. Một kết quả tìm kiếm hữu ích là điểm khởi đầu để thử nghiệm, không phải bằng chứng rằng công thức phù hợp trong mọi trường hợp.

### 5.4. Chọn cách hỗ trợ theo tình huống

| Cách tìm hỗ trợ | Hữu ích khi | Điều cần chuẩn bị |
|---|---|---|
| Hỏi đồng nghiệp | Vấn đề liên quan đến tệp, quy trình hoặc dữ liệu của nhóm | Ví dụ nhỏ, kết quả mong đợi và điều đã thử |
| Hỏi cố vấn | Bạn cần hiểu cách suy nghĩ hoặc muốn phát triển kỹ năng | Mô tả mục tiêu và phần đang chưa hiểu |
| Tìm kiếm trực tuyến | Vấn đề phổ biến, cần cú pháp hoặc ví dụ thực hành | Từ khóa cụ thể và tên công cụ đang dùng |

### 5.5. Tính khoảng thời gian qua nửa đêm

Giả sử dữ liệu lưu giờ như phần của một ngày: 23:30 ≈ 0,9792 ngày và 00:15 ≈ 0,0104 ngày. Lấy giờ kết thúc trừ giờ bắt đầu sẽ cho số âm vì mốc nửa đêm đã chuyển sang ngày mới. Đồng nghiệp có thể gợi ý tính theo hai trường hợp: nếu giờ kết thúc lớn hơn giờ bắt đầu, lấy kết thúc trừ bắt đầu; nếu không, lấy một ngày trừ giờ bắt đầu rồi cộng giờ kết thúc.

Một tìm kiếm trực tuyến với từ khóa `calculate number of hours between times spreadsheets` có thể dẫn đến hàm `MOD` (phần dư), dùng để lấy phần dư khi chia và xử lý vòng quay thời gian. Cả hai phương pháp đều cần được kiểm tra bằng các cặp thời điểm qua ngày và trong cùng ngày.

## 6. Giải thích chi tiết

### Mô tả vấn đề để nhận được trợ giúp hữu ích

Một câu hỏi càng rõ thì người hỗ trợ càng dễ tìm ra điều quan trọng. Chẳng hạn, thay vì nói “công thức thời gian bị lỗi”, hãy mô tả rằng bạn cần tính thời gian giữa lúc bắt đầu và kết thúc chuyến xe đạp, một chuyến đi kéo qua nửa đêm, phép trừ hiện cho kết quả âm, và bạn đã thử lấy giờ kết thúc trừ giờ bắt đầu. Nếu có thể, gửi một bảng nhỏ chỉ gồm các cột cần thiết và thay thông tin nhạy cảm bằng dữ liệu giả lập.

Khi nhận được gợi ý, hãy hỏi thêm nếu chưa rõ vì sao công thức hoạt động hoặc điều kiện nào khiến nó thất bại. Thảo luận giúp chọn được cách giải quyết phù hợp với mục đích, thay vì chỉ sao chép một đáp án thiếu bối cảnh.

> [!TIP] Câu hỏi rõ
> Trình bày theo thứ tự: mục tiêu, ví dụ đầu vào, kết quả hiện tại, kết quả mong đợi và cách bạn đã thử. Người hỗ trợ có thể tái hiện vấn đề mà không cần đoán.

### Kiểm chứng lời giải từ người khác hoặc Internet

Câu trả lời trong diễn đàn có thể đúng với một ứng dụng bảng tính nhưng khác cú pháp trong ứng dụng khác. Dữ liệu thời gian cũng có thể đang là chuỗi văn bản chứ không phải giá trị thời gian. Trước khi áp dụng rộng rãi, hãy thử công thức trên một vài hàng đại diện, bao gồm trường hợp bình thường và trường hợp qua nửa đêm. Kiểm tra đơn vị kết quả: phần của một ngày cần đổi sang giờ bằng cách nhân 24, hoặc sang phút bằng cách nhân 1.440.

> [!WARNING] Bảo vệ dữ liệu
> Không đăng dữ liệu cá nhân, dữ liệu khách hàng hoặc thông tin nội bộ lên diễn đàn công khai. Tạo ví dụ nhỏ đã ẩn danh để người khác vẫn hiểu cấu trúc vấn đề.

### Hiểu giới hạn của phép tính thời gian

Trong bảng tính, một ngày được biểu diễn bằng số 1. Một giờ là 1/24 ngày; do đó khoảng 45 phút là 45/1.440 ngày, tức 0,03125 ngày. Giá trị hiển thị có thể được định dạng thành giờ hoặc phút, nhưng định dạng không làm thay đổi phép tính bên dưới.

> [!NOTE] Kiểm tra giả định
> Công thức qua nửa đêm ở đây giả định khoảng thời gian không vượt quá một ngày và dữ liệu là giá trị thời gian hợp lệ. Nếu cần phân biệt hai ngày khác nhau hoặc chuyến đi kéo dài nhiều ngày, phải dùng cả ngày tháng, không chỉ giờ trong ngày.

Công thức điều kiện cho thấy rõ hai tình huống. Dạng khái quát là `IF(kết_thúc > bắt_đầu, kết_thúc - bắt_đầu, 1 - bắt_đầu + kết_thúc)`. Tùy ứng dụng và thiết lập vùng, tên hàm hoặc dấu phân cách đối số có thể khác. Một cách viết ngắn hơn là `MOD(kết_thúc - bắt_đầu, 1)`, vì phần dư theo một ngày đưa kết quả về phạm vi trong một ngày. Dù dùng cách nào, hãy xác nhận rằng giá trị trả về đúng đơn vị và đúng với mục tiêu.

## 7. Ví dụ minh họa

Một nhà phân tích đang tính thời gian trung bình giữa các chuyến xe đạp. Một chuyến bắt đầu lúc 23:30 và kết thúc lúc 00:15 hôm sau. Phép trừ trực tiếp `00:15 - 23:30` cho kết quả âm, dù thực tế chuyến đi kéo dài 45 phút.

1. **Xác định điều bất thường.** Giờ bắt đầu lớn hơn giờ kết thúc vì chuyến đi qua nửa đêm. Không nên diễn giải kết quả âm như một khoảng thời gian thực tế.
2. **Mô tả rõ câu hỏi khi nhờ đồng nghiệp.** Nêu rằng các ô là giá trị thời gian, phép trừ trực tiếp âm và cần tính khoảng từ lúc bắt đầu đến lúc kết thúc. Đồng nghiệp gợi ý tách trường hợp cùng ngày và qua ngày.
3. **Áp dụng công thức qua ngày.** Bắt đầu là 23:30 ≈ 0,97917 ngày, kết thúc là 00:15 ≈ 0,01042 ngày. Vì giờ kết thúc nhỏ hơn giờ bắt đầu, tính `1 - 0,97917 + 0,01042 = 0,03125` ngày.
4. **Đổi đơn vị và kiểm tra.** `0,03125 × 24 = 0,75` giờ, tương đương 45 phút. Kết quả hợp lý với khoảng từ 23:30 đến nửa đêm (30 phút), cộng thêm 15 phút sau nửa đêm.
5. **Tìm thêm cách diễn đạt.** Nếu tự tìm trên mạng, cụm `calculate number of hours between times spreadsheets` có thể dẫn đến gợi ý dùng `MOD` để đưa hiệu số âm về phần dư dương trong một ngày. Thử cách đó trên cùng ví dụ và một ví dụ cùng ngày trước khi dùng cho cả cột.

## 8. Thực hành

Bạn nhận một bảng tính ghi giờ bắt đầu 22:40 và giờ kết thúc 23:10 cho một chuyến xe, cùng một chuyến khác bắt đầu 23:30 và kết thúc 00:15. Hãy viết mô tả ngắn để hỏi đồng nghiệp, tính thời lượng của chuyến qua nửa đêm bằng công thức điều kiện, rồi nêu cách kiểm tra một gợi ý `MOD` tìm thấy trực tuyến.

- [ ] Nêu mục tiêu và vấn đề của phép trừ trực tiếp.
- [ ] Tính khoảng qua nửa đêm từ phần của ngày.
- [ ] Đổi kết quả sang phút và đối chiếu bằng cách đếm thời gian.
- [ ] Kiểm tra công thức `MOD` trên cả chuyến cùng ngày và chuyến qua ngày.
- [ ] Đảm bảo ví dụ chia sẻ không để lộ dữ liệu nhạy cảm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mô tả có thể viết: “Tôi cần tính thời lượng chuyến xe từ hai ô thời gian. Phép trừ giờ kết thúc trừ giờ bắt đầu cho kết quả âm khi chuyến qua nửa đêm; tôi muốn xử lý cả trường hợp cùng ngày và qua ngày. Tôi đã kiểm tra kiểu dữ liệu thời gian và muốn xác nhận công thức.” Với chuyến 23:30–00:15, phép tính là `1 - 0,97917 + 0,01042 = 0,03125` ngày; `0,03125 × 1.440 = 45` phút. Với chuyến 22:40–23:10, hiệu số là 30 phút. Có thể thử `MOD(kết_thúc - bắt_đầu, 1)` trên cả hai trường hợp và xác nhận kết quả lần lượt là 45 phút và 30 phút. Nếu công thức dùng trên dữ liệu thật, kiểm tra thêm rằng các ô là giá trị thời gian và kết quả không vượt giả định khoảng thời gian trong một ngày.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hỏi trợ giúp với giao việc giải quyết hộ** — hãy đưa đủ dữ kiện và điều đã thử, rồi cùng trao đổi để hiểu giải pháp.
- **Nhầm kết quả tìm kiếm với lời giải đã được xác nhận** — hãy kiểm tra công cụ, kiểu dữ liệu, đơn vị và các trường hợp biên.
- **Nhầm định dạng hiển thị với giá trị tính toán** — định dạng giờ không sửa được phép trừ sai; cần xử lý logic qua nửa đêm.
- **Nhầm giờ kết thúc nhỏ hơn giờ bắt đầu với thời lượng âm** — nếu khoảng thời gian qua ngày, dùng phép tính vòng trong một ngày hoặc dữ liệu ngày tháng đầy đủ.

## 10. Giải thích bằng lời của bạn

1. Viết cách bạn mô tả một vấn đề bảng tính cho đồng nghiệp để họ có thể tái hiện.
2. Giải thích lợi ích của việc hỏi cố vấn hoặc đồng nghiệp có kinh nghiệm.
3. Nêu cách chọn từ khóa và đánh giá một hướng dẫn tìm được trực tuyến.
4. Giải thích vì sao `MOD` có thể giúp tính khoảng thời gian qua nửa đêm và cần kiểm tra điều gì.

## 11. Câu hỏi ôn tập

### Câu 1

Khi một công thức cho kết quả không như dự kiến, hành động nào phù hợp để dự án tiếp tục?

A. Bỏ qua kết quả và tiếp tục phân tích  
B. Kiểm tra vấn đề, hỏi người phù hợp hoặc tìm tài liệu liên quan  
C. Thay toàn bộ dữ liệu bằng giá trị ước đoán  
D. Chọn công thức đầu tiên thấy trên mạng  

**Đáp án:** B. **Giải thích:** B kết hợp việc xác định vấn đề với tìm hỗ trợ. A và C không xử lý nguyên nhân; D bỏ qua kiểm chứng.

### Câu 2

Khi nhờ đồng nghiệp giúp tìm lỗi tính thời gian, thông tin nào hữu ích nhất?

A. Chỉ gửi ảnh toàn bộ màn hình, không giải thích  
B. Nêu mục tiêu, ví dụ đầu vào, kết quả hiện tại và điều đã thử  
C. Chỉ hỏi “công thức nào đúng?”  
D. Gửi dữ liệu khách hàng đầy đủ lên nhóm công khai  

**Đáp án:** B. **Giải thích:** B giúp người khác tái hiện vấn đề và hiểu mong muốn. A, C thiếu bối cảnh; D có nguy cơ lộ dữ liệu.

### Câu 3

Giờ bắt đầu là 23:30 (0,97917 ngày), giờ kết thúc là 00:15 (0,01042 ngày). Thời lượng qua nửa đêm là bao nhiêu?

A. 45 phút  
B. 15 phút  
C. 30 phút  
D. 75 phút  

**Đáp án:** A. **Giải thích:** `1 - 0,97917 + 0,01042 = 0,03125` ngày; nhân 1.440 phút mỗi ngày được 45 phút. B chỉ tính phần sau nửa đêm, C chỉ tính phần trước nửa đêm, D cộng sai.

### Câu 4

Phát biểu nào mô tả chính xác nhất hàm `MOD` trong tình huống tính giờ?

A. Chuyển mọi giá trị văn bản thành giờ hợp lệ  
B. Tìm kiếm hướng dẫn trên diễn đàn  
C. Lấy phần dư theo một ngày để xử lý hiệu số thời gian trong phạm vi ngày  
D. Tự xác định thời lượng nhiều ngày chỉ từ hai giờ trong ngày  

**Đáp án:** C. **Giải thích:** `MOD(kết_thúc - bắt_đầu, 1)` lấy phần dư theo một ngày. Hàm không tự chuyển dữ liệu văn bản, không phải công cụ tìm kiếm và không thể suy ra ngày tháng bị thiếu.

### Câu 5

Chọn nhiều: Đâu là lợi ích có thể nhận được khi hỏi đồng nghiệp, cố vấn hoặc tìm kiếm trực tuyến?

A. Có thể khám phá giải pháp mới  
B. Giúp dự án tiến triển hiệu quả hơn  
C. Đảm bảo công thức tìm được đúng trong mọi bảng tính  
D. Có thể học từ kinh nghiệm của người từng gặp vấn đề tương tự  

**Đáp án:** A, B, D. **Giải thích:** Hỗ trợ có thể mở ra cách giải quyết, giúp tiến độ và cho phép học từ kinh nghiệm cộng đồng. Không nguồn trợ giúp nào đảm bảo công thức đúng trong mọi bối cảnh; cần tự kiểm tra.

### Câu 6

Đúng hay sai: Một công thức trên diễn đàn hoạt động với ví dụ của người đăng thì có thể áp dụng ngay cho dữ liệu thật mà không cần kiểm tra kiểu dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần xác nhận công cụ, kiểu dữ liệu, đơn vị và điều kiện của dữ liệu mình. Ví dụ của người khác có thể không tương thích.

### Câu 7

Nêu một cách tìm kiếm trực tuyến cho vấn đề tính số giờ giữa hai thời điểm trong bảng tính, và mô tả một bước kiểm chứng kết quả.

**Đáp án:** Có thể tìm bằng cụm `calculate number of hours between times spreadsheets`. Sau khi đọc gợi ý dùng `MOD`, hãy thử trên một cặp giờ cùng ngày và một cặp qua nửa đêm, rồi đổi kết quả về phút để đối chiếu.

## 12. Tóm tắt kiến thức

- Khi gặp bế tắc, hãy xác định vấn đề và chọn bước tiếp theo: hỏi người có kinh nghiệm hoặc tìm tài liệu trực tuyến.
- Đồng nghiệp và cố vấn có kiến thức, kinh nghiệm giúp mở ra giải pháp và tăng tốc xử lý.
- Câu hỏi hữu ích nêu mục tiêu, dữ liệu mẫu, kết quả hiện tại, kết quả mong muốn và những gì đã thử.
- Tìm kiếm bằng từ khóa cụ thể; xem diễn đàn, bài viết và hướng dẫn như gợi ý cần kiểm chứng.
- Với giờ qua nửa đêm, dùng phép tính điều kiện hoặc `MOD`, rồi xác nhận giá trị và đơn vị đầu ra.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Giai đoạn phân tích: kỹ năng của nhà phân tích và công cụ hỗ trợ](./08-giai-doan-phan-tich-ky-nang-va-cong-cu.md) để hiểu các kỹ năng và công cụ giúp nhà phân tích thực hiện công việc.
