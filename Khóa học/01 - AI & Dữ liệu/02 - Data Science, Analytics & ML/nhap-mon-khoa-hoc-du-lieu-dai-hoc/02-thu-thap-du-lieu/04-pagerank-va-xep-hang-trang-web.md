---
id: "nmkhdl--08"
title: "PageRank và xếp hạng trang web"
description: "Giải thích cách cấu trúc liên kết tạo nên PageRank, cách tính lặp và giới hạn của điểm này trong tìm kiếm web."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "thu-thap-du-lieu", "pagerank", "do-thi"]
objectives:
  - "Giải thích PageRank và vai trò của liên kết vào, liên kết ra."
  - "Vận dụng công thức PageRank đơn giản để tính điểm qua một bước lặp."
  - "So sánh mô hình duyệt ngẫu nhiên cơ bản với mô hình có bước nhảy."
  - "Mô tả cách PageRank tham gia vào quy trình tìm kiếm và nêu giới hạn của nó."
prerequisites:
  - "Bóc tách dữ liệu, công cụ và Scrapy"
assessment: true
---

# PageRank và xếp hạng trang web
> [!SUMMARY] Tóm tắt nhanh
> PageRank dùng cấu trúc liên kết để ước lượng tầm quan trọng tương đối của trang web. Bài học chỉ ra cách tính lặp, xử lý trang cụt và vì sao PageRank chỉ là một yếu tố trong tìm kiếm.

## 1. Tổng quan
Web có rất nhiều trang, và chỉ nhìn nội dung từng trang chưa đủ để biết trang nào được cộng đồng web xem là đáng chú ý. PageRank biến các liên kết giữa trang thành một đồ thị và dùng chúng để tính điểm quan trọng. Ý tưởng này nối tiếp việc thu thập, bóc tách liên kết đã học trong [Bóc tách dữ liệu, công cụ và Scrapy](./03-boc-tach-du-lieu-cong-cu-va-scrapy.md). Trong thực tế tìm kiếm, PageRank là một tín hiệu xếp hạng chứ không tự quyết định trang nào phù hợp nhất với câu hỏi.

## 2. Mục tiêu học tập
- [ ] Giải thích PageRank và vai trò của liên kết vào, liên kết ra.
- [ ] Vận dụng công thức PageRank đơn giản để tính điểm qua một bước lặp.
- [ ] So sánh mô hình duyệt ngẫu nhiên cơ bản với mô hình có bước nhảy.
- [ ] Mô tả cách PageRank tham gia vào quy trình tìm kiếm và nêu giới hạn của nó.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ rằng crawler đi theo liên kết để phát hiện trang, còn bộ bóc tách trích nội dung và liên kết. Phần thực hành Scrapy nằm trong [Bóc tách dữ liệu, công cụ và Scrapy](./03-boc-tach-du-lieu-cong-cu-va-scrapy.md). Hai khái niệm cần nhớ: một đồ thị gồm các nút và cạnh; trong đồ thị web, trang là nút và liên kết là cạnh có hướng.

## 4. Thử đoán trước
1. Một trang được nhiều trang khác liên kết tới có nhất thiết quan trọng hơn mọi trang khác không?
2. Nếu một trang có nhiều liên kết đi ra, phần điểm nó truyền cho mỗi trang đích sẽ thay đổi thế nào?
3. Điều gì xảy ra nếu người duyệt không còn liên kết nào để bấm?

## 5. Kiến thức cốt lõi

### 5.1. PageRank nhìn web như đồ thị
**PageRank** là phương pháp gán trọng số thể hiện mức quan trọng tương đối của trang web, dựa trên cấu trúc liên kết. Cạnh có hướng A → B biểu thị trang A có liên kết trỏ đến B. Liên kết từ trang khác trỏ về một trang gọi là **backlink** (liên kết vào); liên kết do trang đó trỏ sang nơi khác gọi là **forward link** (liên kết ra).

Trực giác cơ bản là một backlink giống một lá phiếu. Tuy nhiên, đây không phải phép đếm phiếu ngang nhau: liên kết từ trang có điểm cao có thể truyền nhiều trọng số hơn, và trang phát nhiều liên kết sẽ chia trọng số của nó cho nhiều đích.

### 5.2. Lịch sử và mục tiêu
PageRank được Larry Page và Sergey Brin phát triển. Dự án bắt đầu năm 1995, có bản mẫu đầu tiên năm 1998; hai người cũng là những nhà sáng lập Google. Ý tưởng dùng cấu trúc liên kết góp phần tạo cách xếp hạng trang web. Ngày nay, có nhiều kỹ thuật SEO (tối ưu hóa công cụ tìm kiếm) nhằm cải thiện cấu trúc và nội dung website. Điều đó không đồng nghĩa có thể bảo đảm thứ hạng chỉ bằng cách tăng số backlink.

### 5.3. Công thức lặp đơn giản
Gọi $u$ là một trang, $B_u$ là tập trang có liên kết vào $u$, $N_v$ là số liên kết ra của trang $v$, và $R(v)$ là điểm hiện tại của $v$. Công thức giản lược là:

$$R(u)=c\sum_{v\in B_u}\frac{R(v)}{N_v}$$

Hệ số $c$ dùng để chuẩn hóa điểm. Mỗi trang nhận phần điểm được chia sẻ bởi các trang trỏ đến nó. Ta khởi tạo điểm ban đầu, tính điểm mới cho mọi trang, rồi lặp lại cho đến khi các giá trị ổn định đủ mức mong muốn. Đây là mô hình đơn giản để hiểu nguyên lý; công thức thực tế cần xử lý thêm bước nhảy và trang không có liên kết ra.

### 5.4. Vì sao cần mô hình duyệt ngẫu nhiên
**Random Surfer Model** (mô hình người lướt web ngẫu nhiên) tưởng tượng một người liên tục chọn ngẫu nhiên một liên kết ra từ trang đang xem. Tần suất người đó ghé một trang trong thời gian dài trực giác tương ứng với độ quan trọng của trang.

Mô hình thuần túy có thể mắc kẹt trong một nhóm trang hoặc gặp trang không có liên kết ra. **Modified Model** (mô hình có chỉnh sửa) thêm khả năng thỉnh thoảng nhảy tới một trang theo phân phối $E$. $E$ là vector xác suất trên các trang; nếu mọi trang đều được đối xử như nhau, nó có thể là phân phối đều. Nhờ bước nhảy, người duyệt có cơ hội thoát khỏi ngõ cụt và chu trình.

### 5.5. So sánh hai mô hình
| Đặc điểm | Duyệt theo liên kết thuần túy | Duyệt có bước nhảy |
|---|---|---|
| Bước đi | Chọn một liên kết ra | Chọn liên kết hoặc nhảy theo $E$ |
| Ngõ cụt | Có thể dừng hoặc mắc kẹt | Có thể rời trang nhờ bước nhảy |
| Cá nhân hóa | Không có vector ưu tiên | Có thể chọn $E$ thiên về nhóm trang quan tâm |
| Ý nghĩa điểm | Phụ thuộc hoàn toàn cấu trúc liên kết | Kết hợp cấu trúc liên kết và phân phối bước nhảy |

### 5.6. Dangling links và trang cụt
**Dangling link** trong cách dùng phổ biến của PageRank là trang không có liên kết ra, còn gọi là trang cụt. Khi người duyệt đến đó, không có cạnh để tiếp tục; nếu giữ nguyên mô hình, cách phân phối điểm trở nên không xác định. Một cài đặt có thể tạm bỏ các trang cụt khi xử lý đồ thị rồi thêm lại, hoặc xem điểm của chúng như được phân phối tới toàn bộ trang (hay theo phân phối đã chọn). Cách làm phải nhất quán với mô hình.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Dangling link ở đây là trang không có liên kết ra, không phải một liên kết trỏ đến trang như vậy. Trang cụt có thể làm thay đổi phân phối điểm của toàn đồ thị; vì thế không thể khẳng định nó không ảnh hưởng thứ hạng các trang khác. Bỏ rồi thêm lại chỉ là một cách triển khai khi bảo toàn chính sách phân phối phù hợp.

### 5.7. PageRank trong tìm kiếm
Quy trình tìm kiếm có thể tóm tắt như sau:

```mermaid
flowchart LR
A["Crawler thu thập trang và liên kết"] --> B["Lập chỉ mục nội dung và liên kết"]
B --> C["Người dùng gửi truy vấn"]
C --> D["Đánh giá độ phù hợp và tín hiệu xếp hạng"]
D --> E["Hiển thị kết quả tìm kiếm"]
```

Crawler thu thập nội dung và liên kết. Hệ thống lập chỉ mục lưu, sắp xếp thông tin và phân tích từ khóa, nội dung, liên kết. Khi có truy vấn, hệ thống tìm các trang phù hợp rồi kết hợp độ phù hợp, PageRank và những yếu tố khác để xếp hạng. Trang có backlink chất lượng có thể nhận PageRank cao và có cơ hội đứng tốt hơn, nhưng không nhất thiết đứng đầu nếu nội dung không phù hợp.

## 6. Giải thích chi tiết
PageRank truyền điểm qua liên kết. Nếu một trang có điểm cao nhưng trỏ ra nhiều nơi, mỗi đích chỉ nhận một phần điểm của nó. Vì vậy, số backlink đơn thuần không mô tả đầy đủ chất lượng hoặc trọng số liên kết. Một liên kết từ trang có uy tín trong đồ thị thường đóng góp khác với liên kết từ trang ít được liên kết.

Công thức đơn giản không có quy tắc thoát khỏi chu trình hoặc trang cụt. Trong chu trình kín, điểm có thể luân chuyển mãi bên trong; nếu bỏ mặc trang cụt, tổng điểm truyền đi cũng không được xác định. Mô hình có bước nhảy giải quyết vấn đề mắc kẹt bằng cách cho phép người duyệt chuyển tới trang theo $E$. Trong các mô tả chuẩn, bước nhảy thường được kết hợp với hệ số giảm chấn; giá trị cụ thể phụ thuộc cách cài đặt và không cần giả định ở đây.

> [!TIP] Đọc liên kết
> Hãy lần theo hướng mũi tên. Trang A → B tạo backlink cho B, không phải cho A. Khi tính điểm của B, xét những trang đang trỏ vào B.

> [!WARNING] Không phải độ phù hợp
> PageRank mô tả tầm quan trọng toàn cục trong đồ thị web. Nó không hiểu đầy đủ ý nghĩa truy vấn, độ mới, chất lượng nội dung hay nhu cầu cụ thể của người tìm kiếm.

> [!NOTE] Cá nhân hóa
> Vector $E$ có thể phân phối xác suất không đều. Nếu một người quan tâm một nhóm chủ đề, phân phối bước nhảy có thể ưu tiên các trang liên quan, tạo PageRank cá nhân hóa. Đây là cách dùng vector ưu tiên, không phải bằng chứng rằng hệ thống biết sở thích chính xác của mọi người.

Khi triển khai, URL thường được ánh xạ sang ID số nguyên duy nhất để lưu đồ thị gọn và tra cứu nhanh. Cấu trúc liên kết được sắp xếp theo ID, các trang cụt được xử lý theo chính sách đã chọn, rồi khởi tạo điểm và lặp. Sau cùng, có thể đưa các trang cụt trở lại kết quả. Các bước này là cách tổ chức tính toán, không thay thế việc xác định đúng mô hình toán.

## 7. Ví dụ minh họa
Giả sử có ba trang A, B và C. A trỏ đến B và C; B trỏ đến C; C trỏ đến A. Đây là một đồ thị nhỏ không có trang cụt. Để tính tay cho dễ, dùng công thức đơn giản với $c=1$ và điểm ban đầu mỗi trang bằng 1.

Ở bước đầu, A nhận điểm từ C. Vì C có một liên kết ra, phần truyền là $1/1=1$, nên $R(A)=1$. B nhận điểm từ A; A có hai liên kết ra, nên B nhận $1/2=0{,}5$. C nhận phần từ A và B: $1/2+1/1=1{,}5$. Các điểm sau một bước là A = 1, B = 0,5, C = 1,5. Đây chỉ là phép tính minh họa theo công thức giản lược, chưa chuẩn hóa và chưa có bước nhảy.

Ở bước tiếp theo, dùng điểm vừa tính: A nhận từ C là 1,5; B nhận từ A là 1/2; C nhận từ A và B là $1/2+0{,}5/1=1$. Kết quả có thể tiếp tục đổi qua các vòng lặp. Lý do C nhận nhiều phần ở bước đầu là hai trang trỏ vào nó, trong đó B chỉ có một liên kết ra nên phần điểm của B không bị chia nhỏ. Trong triển khai thực tế, thêm bước nhảy và xử lý điều kiện hội tụ để điểm ổn định.

## 8. Thực hành
Cho đồ thị gồm X → Y, X → Z, Y → Z và Z → X. Khởi tạo điểm mỗi trang bằng 1, dùng công thức giản lược với $c=1$. Tính điểm mới sau đúng một vòng lặp. Sau đó nêu một hạn chế nếu đồ thị có thêm một trang không có liên kết ra.

- [ ] Liệt kê các trang có liên kết vào từng trang.
- [ ] Đếm số liên kết ra của từng trang nguồn.
- [ ] Chia điểm hiện tại cho số liên kết ra, rồi cộng phần nhận được.
- [ ] Mô tả cách xử lý trang cụt.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

X nhận từ Z, có một liên kết ra, nên điểm mới là 1. Y nhận từ X, có hai liên kết ra, nên điểm mới là 0,5. Z nhận từ X và Y, nên điểm mới là 0,5 + 1 = 1,5. Nếu thêm trang không có liên kết ra, mô hình thuần túy không biết phân phối điểm tiếp theo; cần bỏ qua có kiểm soát hoặc phân phối điểm của trang cụt theo chính sách, thường kết hợp bước nhảy.

</details>

## 9. Những lỗi thường gặp
- **Nhầm backlink với forward link** — backlink trỏ vào trang đang xét; forward link đi từ trang đó sang trang khác.
- **Nhầm nhiều backlink với chắc chắn đứng đầu** — PageRank còn phụ thuộc điểm trang nguồn, số liên kết ra và các tín hiệu xếp hạng khác.
- **Nhầm trang cụt với trang được trỏ tới** — trang cụt là trang không có liên kết ra; trang được trỏ tới có thể vẫn có liên kết ra.
- **Nhầm PageRank với độ phù hợp truy vấn** — một điểm phản ánh cấu trúc toàn cục, còn kết quả tìm kiếm phải xét nội dung liên quan câu hỏi.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả PageRank bằng phép so sánh dễ hiểu, đồng thời nêu giới hạn của phép so sánh đó.
2. Vì sao một backlink từ trang có điểm cao có thể đóng góp đáng kể?
3. Hãy giải thích vai trò của bước nhảy theo vector $E$.
4. Hãy viết các bước từ thu thập trang đến hiển thị kết quả, chỉ rõ PageRank tham gia ở đâu.

## 11. Câu hỏi ôn tập
### Câu 1
PageRank chủ yếu dùng thông tin nào để ước lượng tầm quan trọng của trang web?

A. Cấu trúc liên kết giữa các trang  
B. Màu sắc và bố cục của trang  
C. Thời lượng người dùng đọc từng trang  
D. Kích thước tệp HTML của trang  

**Đáp án:** A. **Giải thích:** PageRank dựa trên đồ thị liên kết; các lựa chọn khác không nằm trong công thức cốt lõi được mô tả.

### Câu 2
Nếu trang P trỏ đến trang Q, phát biểu nào đúng?

A. P nhận backlink từ Q  
B. Q nhận backlink từ P  
C. P và Q đều nhận backlink từ nhau  
D. Không trang nào có backlink  

**Đáp án:** B. **Giải thích:** Liên kết P → Q là liên kết ra của P và backlink của Q.

### Câu 3
Trang V có điểm hiện tại là 2 và có hai liên kết ra. Theo công thức giản lược với $c=1$, V đóng góp bao nhiêu cho mỗi trang đích?

A. 2  
B. 1  
C. 4  
D. 0,5  

**Đáp án:** B. **Giải thích:** Điểm của V được chia đều cho hai liên kết ra, nên mỗi đích nhận $2/2=1$.

### Câu 4
Phát biểu nào mô tả đúng nhất vai trò của vector $E$ trong mô hình có bước nhảy?

A. Đếm số từ khóa xuất hiện trong trang  
B. Lưu số liên kết ra của từng trang  
C. Quy định phân phối xác suất cho bước nhảy đến trang  
D. Xác định thứ tự crawler tải trang  

**Đáp án:** C. **Giải thích:** $E$ biểu diễn phân phối trang được chọn khi người duyệt nhảy thay vì theo liên kết.

### Câu 5
Đúng hay sai: Một trang không có liên kết ra có thể khiến mô hình duyệt theo liên kết thuần túy không xác định được bước tiếp theo.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi không có liên kết ra, người duyệt không thể chọn cạnh tiếp theo nếu mô hình không có chính sách xử lý trang cụt.

### Câu 6
Cách nào phù hợp để hiểu việc dùng PageRank trong tìm kiếm? (chọn nhiều)

A. PageRank một mình quyết định mọi kết quả bất kể truy vấn  
B. Crawler thu thập trang và liên kết để hệ thống có dữ liệu  
C. Hệ thống lập chỉ mục nội dung, từ khóa và thông tin liên kết  
D. Xếp hạng có thể kết hợp PageRank với độ phù hợp và yếu tố khác  

**Đáp án:** B, C, D. **Giải thích:** PageRank tham gia cùng các tín hiệu khác; nó không thay thế thu thập, lập chỉ mục hay độ phù hợp.

### Câu 7
Vì sao cần lặp phép tính PageRank nhiều lần?

**Đáp án:** Điểm của trang phụ thuộc điểm hiện tại của các trang trỏ vào nó. Lặp cập nhật giúp các đóng góp truyền qua đồ thị và tiến tới một phân phối ổn định theo mô hình đã chọn.

## 12. Tóm tắt kiến thức
- PageRank đánh giá tầm quan trọng tương đối dựa trên đồ thị liên kết web.
- Backlink là liên kết vào; điểm truyền từ một trang được chia theo số liên kết ra.
- Công thức đơn giản được tính qua nhiều vòng lặp và cần chuẩn hóa.
- Mô hình có bước nhảy theo vector $E$ giúp tránh mắc kẹt và có thể hỗ trợ cá nhân hóa.
- Trang không có liên kết ra cần được xử lý rõ ràng; PageRank chỉ là một trong nhiều tín hiệu tìm kiếm.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- PageRank
- Random Surfer Model
- Đồ thị có hướng

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Thu thập dữ liệu](./05-on-tap-thu-thap-du-lieu.md) để củng cố cách thu thập, bóc tách và xếp hạng thông tin web.
