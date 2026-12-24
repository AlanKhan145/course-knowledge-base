---
id: "star-shooter--14"
title: "Ôn tập: Hoàn thiện và kiểm thử"
description: "Hệ thống hóa cách hoàn thiện hình ảnh bằng hậu kỳ và kiểm tra lựa chọn thẩm mỹ trong game 2D."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["unity", "csharp", "post-processing", "kiem-thu"]
objectives:
  - "Giải thích vai trò của hiệu ứng hậu kỳ trong game 2D."
  - "Phân biệt hiệu ứng hình ảnh với cơ chế gameplay."
  - "Đánh giá lựa chọn hậu kỳ qua tình huống cụ thể."
  - "Liệt kê các bước kiểm tra hình ảnh sau khi chỉnh hiệu ứng."
prerequisites:
  - "Kiểm thử, sửa lỗi và cân bằng độ khó"
assessment: true
---

# Ôn tập: Hoàn thiện và kiểm thử
> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại cách dùng hiệu ứng hậu kỳ để làm hình ảnh trò chơi rõ ràng và có chủ đích hơn. Bạn sẽ ôn cách chọn hiệu ứng, kiểm tra tác động của chúng và tránh để phần trình bày che khuất gameplay.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module Hoàn thiện và kiểm thử đi từ diện mạo trò chơi đến trải nghiệm nghe nhìn, rồi đến kiểm tra lỗi và cân bằng độ khó. Ở phần hoàn thiện hình ảnh, trọng tâm là dùng hiệu ứng hậu kỳ để điều chỉnh cách khung hình được trình bày sau khi các đối tượng đã được vẽ. Mục đích là tạo cảm giác thống nhất và chỉn chu hơn, chứ không thay thế thiết kế gameplay.

Với game bắn phi thuyền 2D, người chơi cần nhận ra tàu, đạn, kẻ địch và tín hiệu nguy hiểm nhanh chóng. Một hiệu ứng đẹp nhưng làm vật thể chìm vào nền sẽ gây hại cho trải nghiệm. Vì vậy, hoàn thiện hình ảnh luôn đi cùng việc kiểm tra khả năng đọc màn hình.

Bài ôn tập này giúp bạn nối các ý về hình ảnh, hiệu ứng và kiểm thử thành một quy trình suy nghĩ. Khi gặp một vấn đề như màn chơi trông phẳng hoặc đạn khó nhìn, bạn cần xác định đó là vấn đề trình bày hay vấn đề gameplay, chọn cách sửa phù hợp, rồi kiểm tra kết quả trong nhiều tình huống chơi.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích được **post-processing** (xử lý hậu kỳ) và vai trò của nó trong hình ảnh game.
- [ ] Phân biệt được cải thiện thẩm mỹ với thay đổi luật chơi.
- [ ] Chọn được hướng chỉnh hiệu ứng phù hợp với một vấn đề hình ảnh cụ thể.
- [ ] Lập được danh sách kiểm tra để bảo đảm hiệu ứng không làm giảm khả năng quan sát gameplay.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn nên xem lại [Hoàn thiện hình ảnh và hiệu ứng hậu kỳ](./01-hoan-thien-hinh-anh-va-hieu-ung-hau-ky.md) để nhớ các lựa chọn trình bày hình ảnh, và [Tạo tài nguyên nghe nhìn nguyên bản và phản hồi gameplay](./02-tao-tai-nguyen-nghe-nhin-nguyen-ban-va-phan-hoi.md) để hiểu cách tín hiệu nghe nhìn hỗ trợ hành động. Phần kiểm tra và cân bằng được nối tiếp trong [Kiểm thử, sửa lỗi và cân bằng độ khó](./03-kiem-thu-sua-loi-va-can-bang-do-kho.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Gameplay dễ đọc"] --> B["Hình ảnh và hậu kỳ"]
B --> C["Tín hiệu nghe nhìn"]
C --> D["Kiểm thử trải nghiệm"]
D --> E["Sửa lỗi và cân bằng"]
E --> B
```

Gameplay cần được đọc rõ trước khi hiệu ứng được thêm vào. Hậu kỳ giúp tạo phong cách hình ảnh chung, còn âm thanh và phản hồi trực quan giúp hành động có tín hiệu dễ nhận biết. Kiểm thử cho thấy hiệu ứng có hỗ trợ người chơi hay gây rối. Kết quả kiểm thử có thể dẫn đến việc chỉnh lại hiệu ứng, sửa lỗi hoặc cân bằng nội dung.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Post-processing** (xử lý hậu kỳ) | Các hiệu ứng áp dụng lên hình ảnh sau khi cảnh game được dựng để thay đổi cách khung hình trông như thế nào. | Tạo cảm giác ánh sáng rực hơn quanh vật thể phát sáng. |
| **Visual effect** (hiệu ứng hình ảnh) | Thay đổi hình ảnh nhằm truyền tải trạng thái, nhấn mạnh hành động hoặc tạo phong cách. Hiệu ứng có thể là hậu kỳ hoặc gắn trực tiếp với một đối tượng. | Vệt sáng xuất hiện khi phi thuyền bắn. |
| **Readability** (khả năng đọc hình ảnh) | Mức độ người chơi nhận ra nhanh các đối tượng và thông tin quan trọng trên màn hình. | Đạn của người chơi khác màu nền và không bị hiệu ứng che lấp. |
| **Gameplay** (lối chơi) | Những quy tắc và tương tác quyết định người chơi làm gì, game phản hồi ra sao và kết quả hành động là gì. | Va chạm với kẻ địch làm thay đổi trạng thái tàu. |
| **Playtest** (kiểm thử khi chơi) | Quan sát trò chơi trong lúc chơi để phát hiện vấn đề về thao tác, độ rõ ràng, lỗi và độ khó. | Chơi một màn để xem người chơi có nhận ra đạn đang bay tới không. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

### Câu tình huống: Hào quang làm đạn khó nhìn

Giả sử một nhóm thêm hiệu ứng phát sáng mạnh quanh phi thuyền. Khi chơi, người thử nghiệm nói rằng họ khó phân biệt đạn với nền sáng. Cách xử lý hợp lý là giảm hoặc giới hạn hiệu ứng, rồi chơi thử lại để xác nhận đạn dễ nhận ra hơn. Không nên kết luận rằng hiệu ứng hậu kỳ luôn xấu; vấn đề nằm ở cường độ và tác động cụ thể trong cảnh này. Cũng không nên chỉ đổi màu đạn mà bỏ qua việc kiểm tra các vật thể quan trọng khác.

### Câu phân biệt: Hậu kỳ hay gameplay?

Nếu một lớp hiệu ứng chỉ làm toàn bộ khung hình có sắc thái màu khác, nó đổi cách hình ảnh được trình bày. Nếu người chơi bị mất máu khi chạm kẻ địch, đó là quy tắc gameplay. Vì vậy, câu hỏi yêu cầu xác định loại thay đổi nào làm thay đổi luật chơi thì cần chọn tương tác va chạm, không chọn chỉnh màu hay làm khung hình rực hơn.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Hậu kỳ** và **cơ chế gameplay**: hậu kỳ đổi cách khung hình trông như thế nào; cơ chế gameplay đổi quy tắc hoặc kết quả hành động. Một ánh sáng lóe không tự làm tăng sát thương nếu mã gameplay không thay đổi.
- **Đẹp mắt** và **dễ đọc**: một hiệu ứng có thể bắt mắt nhưng làm đạn, kẻ địch hoặc vùng nguy hiểm khó phân biệt. Hãy kiểm tra độ rõ ràng cùng với thẩm mỹ.
- **Hiệu ứng trên toàn khung hình** và **hiệu ứng gắn với vật thể**: hậu kỳ thường ảnh hưởng nhiều vùng hình ảnh cùng lúc; một vệt đạn có thể chỉ gắn với viên đạn. Xác định phạm vi ảnh hưởng giúp tìm đúng cách chỉnh.
- **Lỗi hiển thị** và **lỗi luật chơi**: vật thể bị chìm trong nền là vấn đề trình bày; va chạm không gây phản hồi như dự kiến là vấn đề chức năng. Có thể cần kiểm tra cả hai nếu người chơi không hiểu điều gì vừa xảy ra.
- **Cảm nhận cá nhân** và **quan sát khi kiểm thử**: nhận xét “trông đẹp” hữu ích nhưng chưa đủ. Hãy quan sát liệu người chơi có nhìn thấy mục tiêu, hiểu tín hiệu và thực hiện hành động đúng hay không.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Mục đích chính của hậu kỳ trong game 2D là gì?

A. Làm thay đổi cách khung hình được trình bày sau khi cảnh được dựng  
B. Tự tạo thêm quy tắc tính điểm cho người chơi  
C. Thay thế toàn bộ sprite của các đối tượng trong cảnh  
D. Tự sửa mọi lỗi va chạm trong mã gameplay  

**Đáp án:** A. **Giải thích:** Hậu kỳ điều chỉnh cách hình ảnh được trình bày. Nó không tự thêm luật điểm, thay sprite hay sửa logic va chạm.

### Câu 2

Trong game bắn phi thuyền, dấu hiệu nào cho thấy một hiệu ứng đang làm giảm khả năng đọc hình ảnh?

A. Màn chơi có sắc thái màu thống nhất hơn  
B. Người chơi khó phân biệt đạn với nền sáng  
C. Các vật thể phát sáng có phong cách gần nhau  
D. Khung hình có cảm giác giàu chiều sâu hơn  

**Đáp án:** B. **Giải thích:** Khi đạn khó phân biệt với nền, thông tin quan trọng bị che lấp. Những dấu hiệu còn lại có thể là thay đổi thẩm mỹ mà chưa cho thấy vấn đề đọc hình ảnh.

### Câu 3

Đúng hay sai: Thêm hậu kỳ luôn làm gameplay tốt hơn, kể cả khi hiệu ứng che mất đạn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hiệu ứng chỉ hữu ích khi hỗ trợ trải nghiệm. Nếu làm đạn khó thấy, nó có thể khiến người chơi phản ứng kém hơn.

### Câu 4

Thay đổi nào dưới đây trực tiếp tác động đến luật gameplay?

A. Tăng sắc độ màu của toàn màn hình  
B. Làm nền tối hơn một chút  
C. Đổi quy tắc va chạm để tàu mất máu khi chạm kẻ địch  
D. Thêm ánh sáng quanh phi thuyền  

**Đáp án:** C. **Giải thích:** Quy tắc va chạm và mất máu quyết định kết quả tương tác. Các lựa chọn còn lại mô tả cách trình bày hình ảnh.

### Câu 5

Giả sử Mai thấy màn chơi trông phẳng và muốn thêm hậu kỳ. Cách tiếp cận nào hợp lý nhất?

A. Thêm nhiều hiệu ứng cùng lúc, không cần kiểm tra từng thay đổi  
B. Chọn hiệu ứng có mục đích, rồi kiểm tra xem vật thể quan trọng còn dễ nhận ra không  
C. Tăng cường độ mọi hiệu ứng cho đến khi màn hình rực nhất  
D. Xóa tín hiệu gameplay để phong cách hình ảnh nổi bật hơn  

**Đáp án:** B. **Giải thích:** Chọn hiệu ứng theo mục đích và kiểm tra khả năng đọc giúp cân bằng thẩm mỹ với thông tin gameplay. Các lựa chọn khác bỏ qua kiểm thử hoặc làm giảm khả năng quan sát.

### Câu 6

Những việc nào phù hợp khi kiểm tra một hiệu ứng hậu kỳ? (chọn nhiều)

A. Quan sát xem tàu, đạn và kẻ địch có còn dễ phân biệt không  
B. Kiểm tra hiệu ứng trong lúc gameplay diễn ra  
C. Cho rằng khung hình đẹp đồng nghĩa với mọi lỗi đã được sửa  
D. Điều chỉnh hiệu ứng nếu nó che khuất tín hiệu quan trọng  

**Đáp án:** A, B, D. **Giải thích:** Cần kiểm tra độ rõ của đối tượng trong tình huống chơi và chỉnh nếu tín hiệu bị che. Hình ảnh đẹp không chứng minh lỗi gameplay đã được sửa.

### Câu 7

Khác biệt đúng giữa hậu kỳ và hiệu ứng gắn với vật thể là gì?

A. Hậu kỳ chỉ dùng được cho game 3D, còn hiệu ứng vật thể chỉ dùng cho game 2D  
B. Hậu kỳ thường tác động lên hình ảnh đã dựng, còn hiệu ứng vật thể có thể gắn với một đối tượng cụ thể  
C. Hậu kỳ luôn làm thay đổi luật chơi, còn hiệu ứng vật thể không thể nhìn thấy  
D. Hai khái niệm luôn chỉ cùng một thao tác trong mọi dự án  

**Đáp án:** B. **Giải thích:** Hậu kỳ thường tác động trên hình ảnh của khung hình, còn hiệu ứng vật thể có thể theo một đối tượng như viên đạn. Chúng không bị giới hạn như các phương án A và C mô tả.

### Câu 8

Đúng hay sai: Nếu người chơi không nhận ra đạn vì nền quá sáng, chỉ cần tăng độ khó để họ chú ý hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vấn đề được nêu là khả năng đọc hình ảnh. Tăng độ khó không làm đạn rõ hơn và có thể khiến trải nghiệm khó chịu hơn.

### Câu 9

Giả sử nhóm phát hiện người chơi thường né muộn vì không thấy vùng nguy hiểm trên nền. Hành động nào nên được ưu tiên?

A. Kiểm tra cách vùng nguy hiểm tương phản với nền và điều chỉnh trình bày  
B. Thêm một lớp màu làm toàn màn hình đồng đều hơn  
C. Bỏ kiểm thử vì nhóm đã biết vùng nguy hiểm ở đâu  
D. Tăng tốc độ kẻ địch để người chơi buộc phải phản ứng sớm  

**Đáp án:** A. **Giải thích:** Dữ kiện chỉ ra tín hiệu nguy hiểm khó đọc, nên cần kiểm tra độ tương phản và cách trình bày. Tăng tốc độ hoặc bỏ kiểm thử không xử lý nguyên nhân.

### Câu 10

Trong một buổi kiểm thử khi chơi, điều nào là quan sát có ích về hậu kỳ?

A. “Tôi thích màu xanh hơn màu tím.”  
B. “Màn hình có nhiều hiệu ứng nên chắc chắn đã hoàn thiện.”  
C. “Khi hiệu ứng lóe xuất hiện, tôi không thấy viên đạn đang bay tới.”  
D. “Tôi nghĩ mọi game bắn phi thuyền đều cần cùng một phong cách.”  

**Đáp án:** C. **Giải thích:** Nhận xét này mô tả một tác động cụ thể lên khả năng nhận biết gameplay. Các ý còn lại thiên về sở thích hoặc kết luận không có quan sát hỗ trợ.

### Câu 11

Đúng hay sai: Hiệu ứng hình ảnh có thể tăng cảm giác chỉn chu mà không làm thay đổi quy tắc chiến đấu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thay đổi trình bày hình ảnh có thể làm trò chơi trông hoàn thiện hơn trong khi luật chiến đấu giữ nguyên.

### Câu 12

Vì sao cần kiểm tra hiệu ứng trong lúc chơi thay vì chỉ nhìn ảnh tĩnh?

A. Vì ảnh tĩnh không thể hiện được màu sắc của trò chơi  
B. Vì lúc chơi mới thấy hiệu ứng có che tín hiệu và ảnh hưởng phản ứng của người chơi hay không  
C. Vì kiểm thử khi chơi tự động sửa mọi hiệu ứng  
D. Vì hậu kỳ chỉ xuất hiện trong menu chính  

**Đáp án:** B. **Giải thích:** Chuyển động và tình huống chiến đấu cho thấy liệu hiệu ứng có cản trở việc đọc tín hiệu hay không. Kiểm thử không tự sửa lỗi và hậu kỳ không chỉ xuất hiện ở menu.

### Câu 13

Nêu hai điều cần kiểm tra sau khi thêm hiệu ứng hậu kỳ vào một game bắn phi thuyền 2D.

**Đáp án:** Kiểm tra tàu, đạn, kẻ địch và tín hiệu nguy hiểm có còn dễ phân biệt không. Đồng thời quan sát xem hiệu ứng có hỗ trợ cảm giác hình ảnh mà không che thông tin cần cho phản ứng của người chơi hay không.

### Câu 14

Giả sử một hiệu ứng làm màn hình bắt mắt hơn nhưng người chơi không nhận ra kẻ địch. Bạn sẽ xử lý và kiểm tra lại như thế nào?

**Đáp án:** Giảm, giới hạn hoặc điều chỉnh hiệu ứng để kẻ địch nổi bật hơn. Sau đó chơi thử lại và quan sát liệu người chơi có nhận ra kẻ địch kịp thời trong lúc gameplay diễn ra không.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Hậu kỳ điều chỉnh hình ảnh sau khi cảnh được dựng, giúp trò chơi có phong cách và cảm giác chỉn chu hơn.
- Hiệu ứng hình ảnh có thể làm nổi bật hành động, nhưng cần giữ cho tàu, đạn, kẻ địch và nguy hiểm dễ đọc.
- Hậu kỳ không tự thay đổi quy tắc gameplay như va chạm, sát thương hay điểm số.
- Hiệu ứng nên được chọn theo một mục đích trình bày rõ ràng.
- Kiểm thử khi chơi giúp phát hiện hiệu ứng gây rối mà ảnh tĩnh có thể không bộc lộ.
- Nếu hiệu ứng che tín hiệu quan trọng, hãy điều chỉnh rồi kiểm tra lại trong tình huống chơi.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Tự mở rộng game với màn chơi, boss, lưu điểm cao hoặc chế độ chơi mới).

Tiếp theo, bạn sẽ chuẩn bị bản chạy có thể chia sẻ trong [Build game sang nền tảng mục tiêu và chia sẻ](../04-build-va-chia-se/01-build-game-sang-nen-tang-muc-tieu-va-chia-se.md).
