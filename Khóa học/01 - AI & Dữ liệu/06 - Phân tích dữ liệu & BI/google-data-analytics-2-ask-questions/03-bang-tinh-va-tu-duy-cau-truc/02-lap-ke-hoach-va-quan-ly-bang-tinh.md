---
id: "gda-ask--15"
title: "Lập kế hoạch và quản lý vòng đời của bảng tính"
description: "Lập kế hoạch tổ chức, kết nối, bảo vệ, phân tích, lưu trữ và xóa bảng tính phù hợp với nhu cầu công việc."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "quan-ly-du-lieu"]
objectives:
  - "Giải thích các tiêu chuẩn giúp bảng tính dễ đọc và nhất quán."
  - "Mô tả cách bảng tính kết nối với nguồn dữ liệu và cách quản lý quyền truy cập."
  - "So sánh phân tích, lưu trữ và xóa bảng tính theo mục đích sử dụng."
  - "Vận dụng một kế hoạch vòng đời bảng tính cho tình huống cụ thể."
prerequisites:
  - "Vai trò của bảng tính, hàm và công thức"
assessment: true
---

# Lập kế hoạch và quản lý vòng đời của bảng tính
> [!SUMMARY] Tóm tắt nhanh
> Một bảng tính hữu ích cần được tổ chức, cập nhật, bảo vệ và xử lý đúng lúc. Lập kế hoạch cho cả vòng đời giúp nhóm làm việc nhất quán, giảm nhầm lẫn và giữ dữ liệu an toàn.

## 1. Tổng quan
Bảng tính có thể bắt đầu như một nơi ghi dữ liệu đơn giản, rồi trở thành công cụ phối hợp và phân tích của cả nhóm. Khi nhiều người cùng dùng, cách đặt tiêu đề, định dạng, cập nhật và chia sẻ ảnh hưởng trực tiếp đến độ dễ hiểu và độ tin cậy. Bảng tính cũng có một vòng đời: được tạo và tổ chức, kết nối hoặc cập nhật dữ liệu, sử dụng để phân tích, rồi được lưu trữ hoặc xóa khi không còn cần. Bài này tập trung vào việc quản lý những giai đoạn đó; bài kế tiếp sẽ đi sâu vào xác định vấn đề và phạm vi công việc.

## 2. Mục tiêu học tập
- [ ] Giải thích các tiêu chuẩn giúp bảng tính dễ đọc và nhất quán.
- [ ] Mô tả cách bảng tính kết nối với nguồn dữ liệu và cách quản lý quyền truy cập.
- [ ] So sánh phân tích, lưu trữ và xóa bảng tính theo mục đích sử dụng.
- [ ] Vận dụng một kế hoạch vòng đời bảng tính cho tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị
Trong [Vai trò của bảng tính, hàm và công thức](./01-vai-tro-cua-bang-tinh-ham-va-cong-thuc.md), bạn đã gặp bảng tính như công cụ lưu trữ, sắp xếp và tính toán dữ liệu. Hai khái niệm cần nhớ:

- **Ô (cell)** là giao điểm của một hàng và một cột, nơi chứa một giá trị hoặc công thức.
- **Công thức (formula)** là biểu thức tính toán trong bảng tính; hàm là dạng công thức dựng sẵn để thực hiện một phép tính thường gặp.

Những khái niệm này giúp ta phân biệt dữ liệu gốc với cách trình bày hoặc phép tính tạo ra thông tin mới.

## 4. Thử đoán trước
1. Nếu mỗi thành viên tự chọn màu và kiểu ngày tháng, điều gì có thể khiến nhóm đọc nhầm dữ liệu?
2. Một bảng tính lấy dữ liệu tự động từ khảo sát có cần người phụ trách kiểm tra không? Vì sao?
3. Khi nào nên lưu trữ một bảng tính, và khi nào mới nên xóa?

## 5. Kiến thức cốt lõi

### 5.1. Lập tiêu chuẩn tổ chức trước khi nhập liệu
Tiêu chuẩn tổ chức là những quy ước chung về cách bố trí và trình bày bảng tính. Nhóm có thể thống nhất cách định dạng ô, làm nổi bật tiêu đề quan trọng, chọn bảng màu phù hợp và sắp xếp dữ liệu theo logic dễ hiểu. Chẳng hạn, cùng một cột ngày nên dùng cùng một kiểu hiển thị; tiêu đề cột cần phân biệt rõ với các hàng dữ liệu.

Một bố cục nhất quán giúp thành viên giao tiếp về cùng một cấu trúc, hạn chế mỗi người diễn giải một kiểu và tiết kiệm thời gian tìm thông tin. Màu sắc nên hỗ trợ đọc hiểu, chẳng hạn phân biệt tiêu đề với nội dung, thay vì trang trí tùy tiện. Không nên chỉ dùng màu để truyền đạt thông tin quan trọng, vì người xem có thể khó phân biệt màu hoặc in trắng đen.

### 5.2. Thu thập dữ liệu từ nguồn khác
Bảng tính có thể kết nối với ứng dụng khảo sát trực tuyến hoặc cơ sở dữ liệu. Khi kết nối được thiết lập đúng, dữ liệu có thể được cập nhật tự động vào bảng tính. Điều đó giúp thông tin mới đến nhanh hơn và giảm thao tác nhập tay, vốn dễ phát sinh lỗi.

Tự động cập nhật không đồng nghĩa với tự động chính xác. Cấu trúc nguồn có thể thay đổi, kết nối có thể lỗi, hoặc dữ liệu mới có định dạng không như dự kiến. Vì vậy cần biết dữ liệu đến từ đâu, cập nhật khi nào và ai chịu trách nhiệm kiểm tra.

### 5.3. Quản lý loại dữ liệu, quyền truy cập và bảo mật
Bảng tính hỗ trợ lưu trữ, tổ chức, lọc và cập nhật nhiều loại thông tin. Nhưng có quyền xem dữ liệu không nhất thiết đồng nghĩa với quyền sửa hoặc chia sẻ dữ liệu. Người quản lý cần quyết định ai được truy cập, được làm gì và thông tin được chia sẻ theo cách nào.

Quyền truy cập phù hợp giúp hạn chế thay đổi ngoài dự kiến và bảo vệ thông tin nhạy cảm. Chia sẻ rộng rãi một bảng tính có thể tạo rủi ro, ngay cả khi dữ liệu ban đầu chỉ phục vụ một nhóm nhỏ. Hãy cấp quyền theo nhu cầu công việc và xem lại quyền khi vai trò của thành viên thay đổi.

### 5.4. Phân tích dữ liệu trong bảng tính
Công thức có thể tổng hợp dữ liệu và tạo báo cáo. **Bảng tổng hợp (pivot table)** giúp nhóm sắp xếp, nhóm và tóm tắt dữ liệu theo các chiều quan tâm để nhìn ra bức tranh rõ ràng hơn. Ví dụ, có thể xem số lượng yêu cầu theo loại hoặc theo tháng nếu dữ liệu có các trường tương ứng.

Phân tích trong bảng tính có thể hỗ trợ quyết định tốt hơn, nhưng kết quả phụ thuộc vào dữ liệu đầu vào và cách đặt câu hỏi. Một tổng số không tự giải thích nguyên nhân, và bảng tổng hợp không sửa được dữ liệu sai. Cần kiểm tra phạm vi dữ liệu, tiêu đề cột và cách tính trước khi chia sẻ kết luận.

### 5.5. Lưu trữ hay xóa bảng tính
Bảng tính ít dùng nhưng có thể cần tham chiếu sau này nên được lưu trữ bằng công cụ lưu trữ tích hợp hoặc quy trình phù hợp của tổ chức. Lưu trữ đặc biệt hữu ích khi cần giữ dữ liệu lịch sử trước khi cập nhật hoặc thay thế bảng tính đang dùng. Bản lưu cần được đặt tên, phân quyền và ghi rõ thời điểm hoặc mục đích để người khác nhận biết.

Xóa bảng tính chỉ phù hợp khi đã chắc chắn không còn nhu cầu hợp lệ, hoặc đã có bản sao lưu tốt hơn và việc xóa được phép. Có thể cần xóa vì yêu cầu pháp lý hoặc an ninh. Một số doanh nghiệp phải tuân thủ quy định về cách tiêu hủy dữ liệu đúng cách; do đó không nên tự ý xóa chỉ vì tệp đã lâu không mở.

| Giai đoạn | Mục đích | Việc cần chú ý |
|---|---|---|
| Tổ chức | Giúp người dùng đọc và làm việc nhất quán | Định dạng, tiêu đề, màu sắc, thứ tự dữ liệu |
| Kết nối và cập nhật | Đưa dữ liệu từ khảo sát hoặc cơ sở dữ liệu vào bảng tính | Kiểm tra nguồn, trạng thái cập nhật và chất lượng |
| Phân tích | Tổng hợp dữ liệu để hỗ trợ quyết định | Rà soát công thức, phạm vi và cách diễn giải |
| Lưu trữ | Giữ tài liệu ít dùng để tham chiếu lịch sử | Đặt tên, quản lý quyền và khả năng tìm lại |
| Xóa | Loại bỏ dữ liệu không còn được giữ | Xác nhận bản sao, nhu cầu và quy định áp dụng |

### 5.6. Nhìn vòng đời như một chuỗi quyết định

```mermaid
flowchart LR
A["Tổ chức bảng tính"] --> B["Kết nối nguồn dữ liệu"]
B --> C["Quản lý quyền truy cập"]
C --> D["Phân tích và sử dụng"]
D --> E["Lưu trữ khi ít dùng"]
D --> F["Xóa khi không còn cần"]
```

Đây là chuỗi định hướng, không phải quy trình cứng. Một bảng tính có thể được cập nhật và phân tích nhiều lần; quyết định lưu trữ hoặc xóa thường chỉ đến sau khi đánh giá nhu cầu và chính sách lưu giữ.

## 6. Giải thích chi tiết

### Vì sao tiêu chuẩn nhất quán quan trọng?
Khi mọi người dùng cùng quy ước, họ dành ít thời gian đoán ý nghĩa của màu sắc, cách viết ngày hoặc vị trí dữ liệu. Ví dụ, nếu tiêu đề luôn nằm ở hàng đầu và được định dạng khác biệt, người nhận biết đâu là tên trường, đâu là một dòng dữ liệu. Sắp xếp logic cũng giúp lọc hoặc đọc dữ liệu mà không vô tình bỏ qua cột quan trọng.

Tiêu chuẩn nên đủ rõ để người mới tham gia có thể làm theo, nhưng không nên phức tạp đến mức làm chậm công việc. Trước khi xây dựng quy ước, hãy xem ai sẽ dùng bảng tính và họ cần tìm thông tin nào.

> [!TIP] Mẹo
> Thống nhất tên cột, kiểu dữ liệu và cách định dạng trước khi cả nhóm nhập dữ liệu. Khi cần thay đổi quy ước, thông báo thay đổi để mọi người không tiếp tục dùng cách cũ.

### Tự động hóa cần có giám sát
Kết nối khảo sát hoặc cơ sở dữ liệu giúp dữ liệu cập nhật tự động và có thể giữ thông tin mới hơn. Tuy nhiên, tự động hóa chỉ xử lý đường đi của dữ liệu; nó không đảm bảo dữ liệu đầy đủ, đúng định dạng hoặc phù hợp với câu hỏi phân tích. Người dùng vẫn cần kiểm tra lần cập nhật gần nhất, đối chiếu mẫu dữ liệu và chú ý các lỗi kết nối.

Nếu báo cáo dựa trên bảng tính được cập nhật định kỳ, hãy làm rõ lịch cập nhật và quy trình xử lý khi dữ liệu không đến. Điều này tránh việc người đọc tưởng rằng số liệu đã mới trong khi kết nối thực tế bị gián đoạn.

> [!WARNING] Quyền truy cập
> Đừng chia sẻ quyền chỉnh sửa cho mọi người theo mặc định. Hãy xác định ai cần xem, ai cần cập nhật, và dữ liệu nào cần được bảo vệ; sau đó cấp quyền vừa đủ cho nhiệm vụ.

### Lưu trữ khác với sao lưu và xóa
Lưu trữ nhằm giữ một bảng tính ít dùng để tham khảo về sau. Sao lưu tạo thêm bản có thể khôi phục khi bản đang dùng bị mất hoặc hỏng. Hai việc có thể liên quan nhưng không thay thế nhau: một tệp lưu trữ không chắc đã là bản sao lưu được bảo vệ, và bản sao lưu cũng không nhất thiết được tổ chức để tra cứu lịch sử thuận tiện.

Xóa là quyết định loại bỏ dữ liệu. Trước khi xóa, cần xác nhận rằng dữ liệu không còn cần cho công việc, không cần giữ theo chính sách hoặc yêu cầu pháp lý, và nếu cần thì bản thay thế đã được kiểm tra. Khi có quy trình tiêu hủy riêng, hãy làm theo quy trình đó thay vì xóa tùy tiện.

> [!NOTE] Ghi chú
> Quyền truy cập, thời hạn lưu giữ và cách tiêu hủy có thể khác nhau giữa các tổ chức. Khi không rõ quy định áp dụng, hãy kiểm tra chính sách nội bộ trước khi chia sẻ hoặc xóa dữ liệu.

## 7. Ví dụ minh họa
Giả sử một cửa hàng dịch vụ dùng bảng tính theo dõi yêu cầu sửa chữa. Nhóm nhận yêu cầu từ biểu mẫu trực tuyến, cập nhật trạng thái xử lý và cuối tháng muốn xem loại yêu cầu nào xuất hiện thường xuyên.

1. **Đặt quy ước tổ chức.** Nhóm thống nhất các cột như mã yêu cầu, ngày nhận, loại dịch vụ và trạng thái. Tiêu đề được làm nổi bật; ngày tháng và trạng thái được ghi theo cùng một cách. Lý do: thành viên có thể đọc, lọc và cập nhật cùng cấu trúc.
2. **Kết nối nguồn.** Dữ liệu biểu mẫu được đưa vào bảng tính qua kết nối phù hợp. Người phụ trách kiểm tra một số dòng mới và thời điểm cập nhật. Lý do: cập nhật tự động giảm nhập tay nhưng không thay thế bước rà soát.
3. **Giới hạn quyền.** Nhân viên cần cập nhật được quyền chỉnh sửa; người chỉ theo dõi được quyền xem. Lý do: mỗi người có đúng khả năng cần thiết, giảm nguy cơ sửa nhầm.
4. **Tổng hợp để phân tích.** Nhóm dùng công thức hoặc bảng tổng hợp để xem số yêu cầu theo loại dịch vụ. Trước khi báo cáo, họ kiểm tra các hàng thiếu loại dịch vụ và phạm vi ngày. Lý do: kết quả chỉ hữu ích nếu dữ liệu và phép tổng hợp phù hợp.
5. **Quyết định cuối vòng đời.** Khi chuyển sang kỳ theo dõi mới, bảng cũ được lưu trữ để tra cứu lịch sử. Nếu sau này có đề xuất xóa, người phụ trách kiểm tra bản lưu, nhu cầu tham chiếu và quy định của tổ chức trước. Lý do: giữ lịch sử có chủ đích và tránh xóa dữ liệu cần thiết.

## 8. Thực hành
Bạn phụ trách bảng tính ghi nhận phản hồi khách hàng từ một biểu mẫu. Nhóm có nhiều người cập nhật, muốn tổng hợp phản hồi theo chủ đề, và định đóng bảng cũ khi bắt đầu kỳ mới. Hãy viết kế hoạch ngắn theo các mục sau:

- [ ] Nêu ít nhất ba quy ước tổ chức cho tiêu đề, định dạng ô và cách sắp xếp dữ liệu.
- [ ] Mô tả điều cần kiểm tra khi dữ liệu được đưa tự động từ biểu mẫu.
- [ ] Phân biệt quyền của người cập nhật với người chỉ cần xem.
- [ ] Chọn cách tổng hợp phù hợp và nêu một kiểm tra trước khi báo cáo.
- [ ] Giải thích bảng cũ nên được lưu trữ hay xóa, cùng lý do.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kế hoạch hợp lý là thống nhất tên cột, kiểu ngày và cách ghi chủ đề; làm nổi bật hàng tiêu đề và giữ thứ tự cột nhất quán. Với dữ liệu tự động, kiểm tra thời điểm cập nhật, cấu trúc cột và một số phản hồi mới để phát hiện thiếu hoặc sai định dạng. Cấp quyền chỉnh sửa cho người phụ trách cập nhật, quyền xem cho người chỉ đọc. Dùng bảng tổng hợp để nhóm phản hồi theo chủ đề và kiểm tra các dòng trống hoặc chủ đề chưa chuẩn hóa trước khi báo cáo. Lưu trữ bảng cũ nếu có thể cần tra cứu hoặc so sánh lịch sử; chỉ xóa sau khi xác nhận không còn nhu cầu, có bản sao phù hợp và việc xóa tuân thủ chính sách áp dụng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm trình bày đẹp với dữ liệu dễ hiểu** — màu sắc không thay thế tiêu đề rõ ràng, thứ tự logic và định dạng nhất quán.
- **Nhầm cập nhật tự động với dữ liệu đã được kiểm chứng** — vẫn phải xem nguồn, thời điểm cập nhật và chất lượng dữ liệu.
- **Nhầm lưu trữ với sao lưu** — lưu trữ để tham chiếu; sao lưu để khôi phục khi mất hoặc hỏng.
- **Nhầm ít dùng với không còn cần thiết** — hãy đánh giá nhu cầu lịch sử, chính sách và yêu cầu pháp lý trước khi xóa.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:

1. Vì sao nhóm nên thống nhất tiêu chuẩn định dạng bảng tính?
2. Kết nối dữ liệu tự động đem lại lợi ích gì và vẫn cần kiểm tra điều gì?
3. Bạn sẽ quyết định quyền truy cập dựa trên những nhu cầu nào?
4. Tiêu chí nào giúp bạn chọn lưu trữ hay xóa một bảng tính?

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của việc thống nhất cách định dạng ô và tiêu đề trong bảng tính dùng chung là gì?

A. Giúp các thành viên đọc và làm việc nhất quán hơn  
B. Bảo đảm mọi giá trị đều chính xác tuyệt đối  
C. Loại bỏ nhu cầu kiểm tra dữ liệu  
D. Tự động cấp quyền truy cập phù hợp  

**Đáp án:** A. **Giải thích:** Tiêu chuẩn chung cải thiện giao tiếp và tính nhất quán. Định dạng không tự bảo đảm dữ liệu chính xác (B), không thay thế kiểm tra (C), và không thiết lập quyền truy cập (D).

### Câu 2
Kết nối bảng tính với ứng dụng khảo sát trực tuyến có thể đem lại lợi ích nào?

A. Bảng tính tự quyết định dữ liệu nào được lưu vĩnh viễn  
B. Dữ liệu có thể được cập nhật tự động vào bảng tính  
C. Mọi người đều có quyền chỉnh sửa  
D. Kết quả phân tích không còn phụ thuộc dữ liệu đầu vào  

**Đáp án:** B. **Giải thích:** Kết nối có thể đưa dữ liệu mới vào tự động. Nó không quyết định chính sách lưu trữ (A), không tự cấp quyền cho mọi người (C), và không loại bỏ sự phụ thuộc vào chất lượng dữ liệu (D).

### Câu 3
Công cụ nào phù hợp để tóm tắt dữ liệu theo nhóm, chẳng hạn số yêu cầu theo loại dịch vụ?

A. Bảng màu  
B. Quyền truy cập  
C. Bảng tổng hợp (pivot table)  
D. Công cụ lưu trữ  

**Đáp án:** C. **Giải thích:** Bảng tổng hợp giúp nhóm và tóm tắt dữ liệu theo các chiều quan tâm. Bảng màu (A) là trình bày, quyền truy cập (B) là kiểm soát, còn công cụ lưu trữ (D) giữ tệp để tham chiếu.

### Câu 4
Việc nào nên làm trước khi xóa một bảng tính ít được sử dụng?

A. Chuyển tất cả quyền thành chỉnh sửa  
B. Đổi màu tiêu đề  
C. Tạo bảng tổng hợp mới trong mọi trường hợp  
D. Xác nhận nhu cầu lưu giữ, bản sao phù hợp và quy định áp dụng  

**Đáp án:** D. **Giải thích:** Xóa cần được cân nhắc theo nhu cầu, bản thay thế hoặc bản sao và quy định. Các lựa chọn A, B, C không giải quyết quyết định lưu giữ hay tiêu hủy.

### Câu 5
(chọn nhiều) Những thực hành nào giúp quản lý bảng tính dùng chung tốt hơn?

A. Thống nhất định dạng và cách đặt tiêu đề  
B. Cấp quyền chỉnh sửa cho bất kỳ ai có liên kết  
C. Kiểm tra dữ liệu sau khi kết nối tự động cập nhật  
D. Lưu trữ bảng tính lịch sử có thể cần tham chiếu  

**Đáp án:** A, C, D. **Giải thích:** Tiêu chuẩn chung, kiểm tra cập nhật và lưu trữ có chủ đích đều hữu ích. Cấp quyền chỉnh sửa rộng rãi (B) không tuân theo nguyên tắc giới hạn quyền theo nhu cầu.

### Câu 6
Đúng/Sai: Nếu dữ liệu được cập nhật tự động từ cơ sở dữ liệu, người phân tích không cần kiểm tra dữ liệu trước khi lập báo cáo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tự động cập nhật giúp giảm nhập tay và giữ dữ liệu mới hơn, nhưng vẫn có thể gặp lỗi kết nối, thay đổi cấu trúc hoặc dữ liệu sai định dạng. Cần kiểm tra trước khi báo cáo.

### Câu 7
Nêu ngắn gọn sự khác nhau giữa lưu trữ và xóa một bảng tính, đồng thời cho biết một điều cần cân nhắc trước mỗi quyết định.

**Đáp án:** Lưu trữ giữ bảng tính ít dùng để có thể tham chiếu sau; xóa loại bỏ dữ liệu khi không còn nhu cầu hợp lệ. Trước khi lưu trữ cần nghĩ đến cách tìm lại và quyền truy cập; trước khi xóa cần kiểm tra nhu cầu lưu giữ, bản sao và quy định tiêu hủy.

## 12. Tóm tắt kiến thức
- Tiêu chuẩn về định dạng ô, tiêu đề, màu sắc và cách sắp xếp giúp bảng tính nhất quán, dễ đọc và hỗ trợ giao tiếp trong nhóm.
- Kết nối khảo sát hoặc cơ sở dữ liệu có thể cập nhật dữ liệu tự động, nhưng vẫn cần kiểm tra nguồn, thời điểm và chất lượng.
- Bảng tính hỗ trợ lưu trữ, tổ chức, lọc, cập nhật và phân tích dữ liệu bằng công thức hoặc bảng tổng hợp.
- Quyền truy cập và cách chia sẻ cần dựa trên nhiệm vụ, đồng thời bảo vệ dữ liệu.
- Lưu trữ giữ lại bảng tính ít dùng để tham chiếu; xóa cần được cân nhắc theo nhu cầu, bản sao và quy định.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate, Coursera.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Xác định vấn đề, tư duy có cấu trúc và phạm vi công việc (SOW)](./03-tu-duy-co-cau-truc-va-pham-vi-cong-viec.md) để xác định rõ việc cần giải quyết trước khi bắt đầu phân tích.
