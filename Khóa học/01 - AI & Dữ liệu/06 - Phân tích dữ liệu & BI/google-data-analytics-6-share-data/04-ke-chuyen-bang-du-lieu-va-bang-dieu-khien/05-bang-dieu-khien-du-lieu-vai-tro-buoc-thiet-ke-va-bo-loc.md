---
id: "gda-share--28"
title: "Bảng điều khiển dữ liệu: vai trò, các bước thiết kế và bộ lọc"
description: "Giải thích vai trò của bảng điều khiển, cách thiết kế theo nhu cầu người dùng và dùng bộ lọc để tập trung phân tích."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-dieu-khien", "bo-loc"]
objectives:
  - "Giải thích vai trò theo dõi, phân tích và trực quan hóa của bảng điều khiển dữ liệu."
  - "Liệt kê ba bước thiết kế bảng điều khiển dựa trên nhu cầu người dùng."
  - "So sánh các tùy chọn bố cục trong Tableau và nêu cách dùng bộ lọc."
  - "Vận dụng quy trình thiết kế để đề xuất bảng điều khiển phù hợp với một tình huống."
prerequisites:
  - "Hiểu khán giả, xác định thông điệp chính và spotlighting"
assessment: true
---

# Bảng điều khiển dữ liệu: vai trò, các bước thiết kế và bộ lọc
> [!SUMMARY] Tóm tắt nhanh
> Bảng điều khiển gom thông tin quan trọng vào một nơi để người xem theo dõi, phân tích và hiểu tình hình nhanh hơn. Thiết kế tốt bắt đầu từ khán giả, chọn vừa đủ dữ liệu, sắp xếp rõ ràng và dùng bộ lọc có mục đích.

## 1. Tổng quan
Khi lái xe, bạn có thể thấy đèn báo xăng nhấp nháy vì nhiên liệu sắp hết, cảnh báo áp suất lốp thấp hoặc nhắc rằng dầu cần được thay. Các dấu hiệu ấy giúp tài xế nhận ra vấn đề và phản ứng nhanh, thay vì phải dừng lại tra sách hướng dẫn để đoán tình trạng xe. Bảng điều khiển dữ liệu cũng tập hợp những tín hiệu quan trọng, nhưng lấy thông tin từ dữ liệu thay vì cảm biến trên xe. Trong phần kể chuyện bằng dữ liệu của khóa học, bài này nối việc hiểu khán giả và thông điệp chính với cách xây dựng một bảng điều khiển dễ dùng.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò theo dõi, phân tích và trực quan hóa của bảng điều khiển dữ liệu.
- [ ] Liệt kê ba bước thiết kế bảng điều khiển dựa trên nhu cầu người dùng.
- [ ] So sánh các tùy chọn bố cục trong Tableau và nêu cách dùng bộ lọc.
- [ ] Vận dụng quy trình thiết kế để đề xuất bảng điều khiển phù hợp với một tình huống.

## 3. Kiến thức cần chuẩn bị
Nên học [Hiểu khán giả, xác định thông điệp chính và spotlighting](./04-hieu-khan-gia-thong-diep-chinh-va-spotlighting.md). Hai ý cần nhớ là: người xem khác nhau có thể cần mức chi tiết khác nhau; thông điệp chính giúp chọn thông tin đáng được chú ý. Nếu chưa nhớ, bạn vẫn có thể học độc lập bằng cách bắt đầu với câu hỏi: ai sẽ dùng bảng điều khiển và họ cần quyết định điều gì?

## 4. Thử đoán trước
1. Nếu bảng điều khiển hiển thị mọi chỉ số có sẵn, người xem có chắc sẽ hiểu tình hình nhanh hơn không?
2. Một bộ lọc làm thay đổi điều gì trong phần dữ liệu người xem đang nhìn thấy?
3. Vì sao chia sẻ bảng điều khiển có thể khiến người tạo mất một phần quyền kiểm soát câu chuyện?

## 5. Kiến thức cốt lõi

### 5.1. Bảng điều khiển dữ liệu là gì?
**Data dashboard** (bảng điều khiển dữ liệu) là công cụ tổ chức thông tin, thường lấy từ nhiều nguồn dữ liệu, vào một nơi trung tâm. Nơi đó có thể hiển thị bảng, biểu đồ hoặc đồ thị để người dùng nhìn nhanh tình hình. Tương tự bảng điều khiển ô tô, nó không chỉ trang trí dữ liệu: nó giúp người dùng nhận ra điều gì đáng chú ý và cân nhắc phản ứng.

Nếu không có bảng điều khiển xe, tài xế có thể không biết xe sắp hết xăng, không phát hiện áp suất lốp thấp hoặc dầu cần thay, rồi mất thời gian tra cứu hướng dẫn. Trong tổ chức, thiếu một nơi tập trung cũng khiến người dùng phải tìm số liệu ở nhiều tệp hoặc hệ thống trước khi hiểu bức tranh chung.

### 5.2. Ba vai trò chính
Bảng điều khiển thường kết hợp ba vai trò. Mức độ cập nhật tùy thiết kế và nguồn dữ liệu; không phải bảng điều khiển nào cũng nhận dữ liệu liên tục.

| Vai trò | Bảng điều khiển giúp gì? | Câu hỏi người dùng có thể trả lời |
|---|---|---|
| Theo dõi | Cập nhật hoặc tập hợp các chỉ số cần quan sát | Tình hình hiện tại ra sao? |
| Phân tích | Cung cấp cách xem, so sánh hoặc lọc dữ liệu | Điều gì thay đổi khi xem một nhóm cụ thể? |
| Trực quan hóa | Trình bày thông tin bằng bảng, biểu đồ và đồ thị | Mẫu hình nào dễ nhận ra? |

Nhờ biến dữ liệu phức tạp thành hình ảnh rõ ràng, bảng điều khiển có thể hỗ trợ kể chuyện bằng dữ liệu. Người xem thường nhận ra xu hướng hoặc điểm bất thường nhanh hơn khi thông tin được trình bày có cấu trúc.

### 5.3. Thiết kế bắt đầu từ người dùng
**Stakeholder** (bên liên quan) là cá nhân hoặc nhóm có nhu cầu, lợi ích hoặc quyết định gắn với dữ liệu. Hiểu khán giả là điều then chốt khi kể chuyện và khi cá nhân hóa bảng điều khiển cho một người hay một nhóm. Trước khi chọn biểu đồ, hãy làm rõ ba điều:

1. **Ai sẽ xem?** Một trưởng nhóm, nhân viên vận hành và người phụ trách quảng cáo có thể cần những góc nhìn khác nhau.
2. **Họ cần gì từ dữ liệu?** Xác định câu hỏi hoặc quyết định cần hỗ trợ, thay vì đưa mọi dữ liệu sẵn có lên màn hình.
3. **Họ sử dụng bao lâu một lần?** Người xem kiểm tra hàng ngày có nhu cầu khác với người xem trong buổi tổng kết định kỳ. Tần suất ảnh hưởng đến mức chi tiết và cách tổ chức thông tin.

### 5.4. Chọn thông tin quan trọng
Hãy bắt đầu đơn giản bằng những điểm dữ liệu quan trọng nhất đối với câu hỏi đã xác định. Sau khi người dùng thử, có thể bổ sung hoặc sửa đổi nếu cần. Cách làm này giảm tình trạng quá tải và giúp người xem tập trung vào tín hiệu cần thiết, thay vì phải tự tìm ý nghĩa giữa quá nhiều con số.

### 5.5. Tổ chức bố cục
Bố cục cần cân đối, sử dụng không gian hiệu quả, và giúp biểu đồ hoặc đồ thị dễ đọc. Trong Tableau có các tùy chọn sắp xếp nội dung sau:

| Tùy chọn | Đặc điểm | Khi nào hữu ích |
|---|---|---|
| Vertical (dọc) | Điều chỉnh chiều cao vùng bố cục | Khi cần xếp nội dung theo chiều dọc |
| Horizontal (ngang) | Điều chỉnh chiều rộng vùng bố cục | Khi cần đặt nội dung theo hàng ngang |
| Tiled (xếp cố định) | Các phần tử chiếm vùng riêng, không chồng lấn | Khi muốn bố cục ngăn nắp và tự sắp xếp |
| Floating (nổi) | Phần tử có thể đặt tự do và chồng lấn | Khi cần định vị linh hoạt một thành phần |

Lựa chọn bố cục là quyết định về cách sắp xếp không gian, không thay thế việc chọn đúng biểu đồ hay làm rõ thông điệp.

### 5.6. Bộ lọc làm gì?
**Filter** (bộ lọc) là chức năng hiển thị các hàng hoặc điểm dữ liệu đáp ứng một tiêu chí và ẩn phần còn lại khỏi góc nhìn hiện tại. Bộ lọc có thể dùng trong bảng tính hoặc bảng điều khiển. Chẳng hạn, người xem có thể chỉ xem dữ liệu thuộc một khu vực hoặc một kênh, nếu dữ liệu có trường tương ứng.

Bộ lọc giúp tập trung vào phần quan trọng, giảm lộn xộn và làm trực quan hóa dễ đọc hơn. Kết hợp biểu đồ với bộ lọc cũng có thể hỗ trợ phân tích một câu hỏi chiến thuật cụ thể, như hiệu quả quảng cáo trên YouTube hoặc quảng cáo tìm kiếm.

## 6. Giải thích chi tiết
Một bảng điều khiển không tự động khiến dữ liệu trở nên dễ hiểu. Nó hữu ích khi lựa chọn và sắp xếp thông tin ăn khớp với nhiệm vụ của người xem. Nếu người quản lý cần biết có vấn đề nào cần xử lý, một chỉ số nổi bật và vài dấu hiệu bổ trợ có thể hữu ích hơn một màn hình đầy biểu đồ. Nếu nhóm phân tích cần tìm nguyên nhân, các bộ lọc và góc nhìn so sánh có thể giúp họ đi sâu hơn.

Tần suất sử dụng cũng định hình thiết kế. Người xem thường xuyên có thể cần góc nhìn theo dõi ngắn gọn để phát hiện thay đổi. Người xem ít thường xuyên có thể cần nhãn, định nghĩa hoặc bối cảnh rõ hơn để hiểu các chỉ số. Hãy hỏi người dùng trước khi quyết định; đừng giả định rằng mọi người đều cần cùng một màn hình.

> [!TIP] Bắt đầu gọn
> Đưa lên trước những thông tin trả lời trực tiếp câu hỏi của người dùng. Sau khi họ thử, hỏi phần nào hữu ích, phần nào gây rối, rồi điều chỉnh.

Bộ lọc làm thay đổi phần dữ liệu được nhìn thấy, vì vậy cách đặt tên và lựa chọn mặc định rất quan trọng. Một bộ lọc dễ nhận biết giúp người dùng hiểu họ đang xem nhóm nào. Nếu bộ lọc ẩn nhiều dữ liệu, người xem có thể hiểu nhầm phần được lọc là toàn bộ dữ liệu. Hãy thể hiện rõ tiêu chí đang áp dụng và bảo đảm người dùng biết cách quay lại góc nhìn rộng hơn.

> [!WARNING] Tránh quá tải
> Thêm nhiều chỉ số và lựa chọn lọc không đồng nghĩa với việc giúp người dùng hiểu sâu hơn. Mỗi thành phần nên phục vụ một câu hỏi hoặc quyết định cụ thể.

Chia sẻ bảng điều khiển cũng có rủi ro: người xem có thể tự diễn giải dữ liệu và đưa ra kết luận riêng, khiến người tạo không còn kiểm soát hoàn toàn câu chuyện. Đây là một giới hạn cần tính đến, nhất là khi người xem không cùng bối cảnh hoặc giả định. Một hướng xử lý là chấp nhận khả năng có nhiều cách diễn giải, đồng thời tạo cơ hội cộng tác, giải quyết vấn đề và phát triển ý tưởng mới. Nhãn rõ, bối cảnh phù hợp và trao đổi với người dùng giúp các cuộc thảo luận có căn cứ hơn.

## 7. Ví dụ minh họa
Giả sử một nhóm marketing muốn theo dõi hiệu quả quảng cáo trên YouTube và tìm kiếm. Đây là tình huống giả định, không phải kết quả từ một doanh nghiệp có thật.

**Bước 1: Xác định người dùng.** Nhóm marketing và người quản lý chiến dịch sẽ xem bảng điều khiển. Họ cần so sánh hai kênh để quyết định nơi cần kiểm tra sâu hơn. Nhóm dự định mở bảng điều khiển trong các buổi rà soát định kỳ.

**Bước 2: Chọn thông tin ban đầu.** Nhóm chỉ đưa các chỉ số liên quan đến câu hỏi so sánh hiệu quả và phân chia theo kênh. Không thêm mọi trường dữ liệu ngay từ đầu. Lý do là một màn hình gọn giúp người xem biết cần chú ý vào đâu.

**Bước 3: Tổ chức bố cục.** Nhóm đặt phần so sánh chính ở vị trí dễ thấy, dùng nhãn rõ và giữ các thành phần không chồng lấn bằng bố cục tiled. Nếu cần một ghi chú nổi đặt trên vùng biểu đồ, có thể cân nhắc floating, nhưng cần kiểm tra để phần tử không che mất dữ liệu.

**Bước 4: Thêm bộ lọc.** Một bộ lọc theo kênh cho phép xem riêng YouTube hoặc tìm kiếm. Người xem hiểu rằng bộ lọc đang ẩn nhóm còn lại, chứ không phải dữ liệu đó không tồn tại. Họ có thể bỏ lọc để trở về góc nhìn tổng hợp.

**Bước 5: Thu nhận phản hồi.** Nhóm hỏi người dùng liệu bảng điều khiển có giúp họ tìm đúng thông tin và liệu có yếu tố nào gây hiểu nhầm. Sau đó mới quyết định bổ sung hay sửa đổi thành phần. Cách làm này giữ bảng điều khiển gắn với nhu cầu thực tế và chấp nhận rằng người xem có thể đặt thêm câu hỏi ngoài câu chuyện ban đầu.

## 8. Thực hành
Bạn được giao phác thảo bảng điều khiển cho nhóm phụ trách theo dõi quảng cáo trên YouTube và tìm kiếm. Chưa có số liệu cụ thể, vì vậy chỉ cần mô tả cấu trúc và mục đích, không tự tạo kết quả.

- [ ] Viết một câu nêu ai sẽ xem và họ muốn trả lời câu hỏi gì.
- [ ] Chọn các thông tin ban đầu cần xuất hiện, giải thích vì sao chúng quan trọng.
- [ ] Đề xuất bố cục: dọc, ngang, tiled hay floating; nêu lý do.
- [ ] Đề xuất một bộ lọc, tiêu chí của nó và cách giúp người xem nhận ra đang lọc.
- [ ] Nêu một câu hỏi để lấy phản hồi sau khi người dùng thử.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án hợp lý là xác định nhóm marketing và người quản lý chiến dịch là người xem, với nhu cầu so sánh hiệu quả quảng cáo theo kênh. Bắt đầu bằng các chỉ số liên quan trực tiếp đến câu hỏi đó và phân loại theo YouTube, tìm kiếm; không cần thêm những trường chưa phục vụ quyết định. Có thể dùng bố cục tiled để các biểu đồ không chồng lấn, rồi thêm bộ lọc theo kênh với tên dễ hiểu và cách bỏ lọc rõ ràng. Khi thử, hỏi: “Bạn có tìm thấy thông tin cần để so sánh hai kênh không, và phần nào khiến bạn phân vân?” Các câu trả lời khác vẫn có thể đúng nếu giải thích được lựa chọn theo nhu cầu người dùng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm bảng điều khiển với nơi chứa mọi dữ liệu** — bảng điều khiển nên ưu tiên thông tin trả lời câu hỏi người dùng; bắt đầu gọn rồi điều chỉnh.
- **Nhầm dữ liệu được lọc với toàn bộ dữ liệu** — bộ lọc chỉ thay đổi góc nhìn hiện tại; tiêu chí lọc cần rõ và có cách quay lại tổng thể.
- **Nhầm tiled với floating** — tiled không chồng lấn và xếp vào vùng cố định; floating có thể đặt tự do và chồng lấn.
- **Nhầm chia sẻ với kiểm soát hoàn toàn cách hiểu** — người xem có thể tự diễn giải; cung cấp bối cảnh và khuyến khích trao đổi để cùng giải quyết vấn đề.

## 10. Giải thích bằng lời của bạn
1. Bảng điều khiển dữ liệu giống và khác bảng điều khiển xe ở điểm nào?
2. Ba vai trò theo dõi, phân tích và trực quan hóa hỗ trợ người dùng ra sao?
3. Vì sao nên xác định người xem và tần suất sử dụng trước khi chọn nội dung?
4. Bộ lọc giúp tập trung phân tích như thế nào, và người thiết kế cần làm gì để hạn chế hiểu nhầm?

## 11. Câu hỏi ôn tập

### Câu 1
Bảng điều khiển dữ liệu chủ yếu làm gì?

A. Thay thế mọi quyết định của người dùng  
B. Tổ chức thông tin từ dữ liệu vào một nơi trung tâm  
C. Xóa dữ liệu không cần phân tích khỏi nguồn  
D. Bảo đảm mọi người diễn giải dữ liệu giống nhau  

**Đáp án:** B. **Giải thích:** Bảng điều khiển tập hợp và trình bày thông tin. Nó không tự ra quyết định, xóa dữ liệu nguồn hay bảo đảm mọi người hiểu giống hệt nhau.

### Câu 2
Một nhóm muốn bảng điều khiển phục vụ nhu cầu cụ thể của người quản lý chiến dịch. Việc nào nên làm trước?

A. Chọn màu biểu đồ  
B. Thêm tất cả trường dữ liệu  
C. Xác định ai xem và họ cần trả lời câu hỏi gì  
D. Đặt mọi biểu đồ ở chế độ floating  

**Đáp án:** C. **Giải thích:** Thiết kế cần bắt đầu từ khán giả và mục đích. Màu sắc, lượng trường và bố cục được quyết định sau khi hiểu nhu cầu.

### Câu 3
Trong Tableau, lựa chọn nào mô tả đúng bố cục tiled?

A. Các thành phần không chồng lấn và chiếm vùng bố cục cố định  
B. Các thành phần có thể chồng lấn để tự do định vị  
C. Chỉ điều chỉnh chiều cao của từng thành phần  
D. Chỉ điều chỉnh chiều rộng của từng thành phần  

**Đáp án:** A. **Giải thích:** Tiled xếp nội dung trong các vùng cố định, không chồng lấn. Floating mới cho phép đặt tự do và chồng lấn.

### Câu 4
Một người xem muốn chỉ thấy dữ liệu quảng cáo đáp ứng một tiêu chí kênh. Tính năng nào phù hợp nhất?

A. Tiêu đề  
B. Chú giải  
C. Bộ lọc  
D. Đường viền  

**Đáp án:** C. **Giải thích:** Bộ lọc hiển thị dữ liệu đáp ứng tiêu chí và ẩn phần còn lại khỏi góc nhìn hiện tại. Tiêu đề, chú giải và đường viền không thực hiện việc chọn dữ liệu theo tiêu chí.

### Câu 5
Chọn tất cả lợi ích phù hợp của bộ lọc khi được dùng có mục đích (chọn nhiều).

A. Giúp tập trung vào một phần dữ liệu quan trọng  
B. Bảo đảm người xem không thể hiểu nhầm kết quả  
C. Có thể giảm sự lộn xộn trong góc nhìn  
D. Tự chứng minh nguyên nhân của một xu hướng  

**Đáp án:** A, C. **Giải thích:** Lọc có thể giúp tập trung và giảm lộn xộn. Nó không bảo đảm người xem không hiểu nhầm, cũng không tự chứng minh quan hệ nhân quả.

### Câu 6
Nhận định sau đúng hay sai: mọi bảng điều khiển dữ liệu đều cập nhật trực tiếp liên tục.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một bảng điều khiển có thể hỗ trợ theo dõi dữ liệu cập nhật, nhưng mức độ và tần suất cập nhật phụ thuộc vào nguồn dữ liệu và thiết kế; không phải tất cả đều trực tiếp liên tục.

### Câu 7
Nêu ba bước thiết kế bảng điều khiển hiệu quả và một câu hỏi cần đặt ra trong mỗi bước.

**Đáp án:** Trước hết xác định nhu cầu người dùng: ai sẽ xem, cần gì và sử dụng bao lâu một lần. Tiếp theo chọn thông tin quan trọng: dữ liệu nào trả lời câu hỏi của họ? Cuối cùng tổ chức bố cục: nội dung nào cần được đặt cạnh nhau để dễ đọc?

### Câu 8
Vì sao chia sẻ bảng điều khiển có thể khiến người tạo mất một phần kiểm soát câu chuyện, và có thể phản ứng ra sao?

**Đáp án:** Người xem có thể tự diễn giải dữ liệu và đưa ra kết luận riêng. Người tạo có thể chấp nhận khả năng đó, bổ sung bối cảnh cần thiết, rồi khuyến khích cộng tác để cùng giải quyết vấn đề và phát triển ý tưởng.

## 12. Tóm tắt kiến thức
- Bảng điều khiển dữ liệu tập hợp thông tin từ nhiều nguồn vào một nơi để người dùng hiểu tình hình.
- Ba vai trò chính là theo dõi, phân tích và trực quan hóa; dữ liệu trực tiếp liên tục không phải đặc điểm bắt buộc của mọi bảng điều khiển.
- Thiết kế lần lượt xác định nhu cầu người dùng, chọn thông tin quan trọng và tổ chức bố cục cân đối, dễ hiểu.
- Trong Tableau, dọc điều chỉnh chiều cao, ngang điều chỉnh chiều rộng; tiled không chồng lấn, còn floating có thể chồng lấn.
- Bộ lọc hiển thị dữ liệu theo tiêu chí trong bảng tính hoặc bảng điều khiển, giúp tập trung và giảm lộn xộn.
- Chia sẻ có thể dẫn đến cách diễn giải khác nhau; bối cảnh và cộng tác giúp biến khác biệt thành cơ hội trao đổi.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Dữ liệu tĩnh và dữ liệu trực tiếp (live data): chọn cái nào và khi nào](./06-du-lieu-tinh-va-du-lieu-truc-tiep.md) để tìm hiểu cách chọn kiểu dữ liệu phù hợp với nhu cầu cập nhật và sử dụng bảng điều khiển.
