---
id: "gda-analyze--15"
title: "Giai đoạn phân tích: kỹ năng của nhà phân tích và công cụ hỗ trợ"
description: "Giải thích cách phân tích dữ liệu sau khi làm sạch, chọn công cụ phù hợp và trình bày phát hiện thành câu chuyện dễ hiểu."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ky-nang-phan-tich", "cong-cu-du-lieu"]
objectives:
  - "Giải thích được giai đoạn phân tích bằng phép so sánh với việc chuẩn bị và nếm món ăn."
  - "Liệt kê được các kỹ năng cần thiết để diễn giải và trình bày dữ liệu."
  - "So sánh được vai trò của SQL và bảng tính trong việc khám phá dữ liệu."
  - "Vận dụng được quy trình phân tích để rút ra và truyền đạt một phát hiện có căn cứ."
prerequisites:
  - "Tìm hỗ trợ khi bế tắc: đồng nghiệp, cố vấn và tìm kiếm trực tuyến"
assessment: true
---

# Giai đoạn phân tích: kỹ năng của nhà phân tích và công cụ hỗ trợ

> [!SUMMARY] Tóm tắt nhanh
> Giai đoạn phân tích bắt đầu sau khi dữ liệu được làm sạch: nhà phân tích khám phá dữ liệu, kiểm tra kết quả và điều chỉnh cách phân tích khi cần. SQL và bảng tính giúp biến dữ liệu thành phát hiện và câu chuyện dễ hiểu, kể cả với người không chuyên.

## 1. Tổng quan

Sau khi chuẩn bị dữ liệu, nhà phân tích cần tìm hiểu dữ liệu đang nói lên điều gì và điều gì có thể giúp tổ chức đạt mục tiêu. Công việc này đòi hỏi vừa có khả năng nhìn ra ý nghĩa từ tập dữ liệu, vừa có khả năng giải thích phát hiện bằng ngôn ngữ phù hợp với người nghe. SQL và bảng tính hỗ trợ sắp xếp, lọc, tính toán và trực quan hóa dữ liệu. Bài này nối tiếp nội dung về tìm trợ giúp khi gặp bế tắc, đồng thời chuẩn bị cho việc chọn công cụ và tìm kiếm thông tin hiệu quả ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích được giai đoạn phân tích bằng phép so sánh với việc chuẩn bị và nếm món ăn.
- [ ] Liệt kê được các kỹ năng cần thiết để diễn giải và trình bày dữ liệu.
- [ ] So sánh được vai trò của SQL và bảng tính trong việc khám phá dữ liệu.
- [ ] Vận dụng được quy trình phân tích để rút ra và truyền đạt một phát hiện có căn cứ.

## 3. Kiến thức cần chuẩn bị

Đọc [Tìm hỗ trợ khi bế tắc: đồng nghiệp, cố vấn và tìm kiếm trực tuyến](./07-tim-ho-tro-dong-nghiep-co-van-va-tim-kiem-truc-tuyen.md) để nhớ rằng nhà phân tích có thể tìm trợ giúp khi chưa biết cách xử lý một vấn đề. Hai ý cần nhớ: dữ liệu cần được làm sạch trước khi phân tích; và phát hiện chỉ hữu ích khi có thể diễn giải rõ ràng cho người cần ra quyết định.

## 4. Thử đoán trước

1. Nếu dữ liệu còn hàng trùng lặp, điều gì có thể xảy ra với tổng số sự kiện được đếm?
2. Khi đã có kết quả số học, tại sao vẫn cần kiểm tra xem kết quả có hợp lý không?
3. Làm thế nào để giải thích phát hiện cho người không quen làm việc với dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Kỹ năng của nhà phân tích

**Data analysis** (phân tích dữ liệu) là khả năng xem xét một tập dữ liệu và rút ra ý nghĩa từ đó. Nhà phân tích không chỉ nhìn thấy các con số; họ đặt câu hỏi về điều gì đang diễn ra, nguyên nhân nào có thể thúc đẩy kết quả, và hành động nào có thể giúp khách hàng hoặc công ty tiến gần mục tiêu hơn.

Một phát hiện tốt cần được trình bày theo cách người không có cùng mức độ chuyên môn về dữ liệu vẫn hiểu được. Vì vậy, nhà phân tích cần giải thích điều dữ liệu cho thấy, trả lời câu hỏi của người nghe và nêu rõ dữ liệu gợi ý nên làm nhiều hơn hay ít hơn điều gì. Câu trả lời cần dựa trên bằng chứng, không chỉ là ý kiến cá nhân.

### 5.2. Giai đoạn phân tích như nấu một món ăn

Có thể hình dung quá trình phân tích như chuẩn bị một bữa ăn. Trước tiên, dữ liệu được làm sạch và chuẩn bị. Tiếp theo, nhà phân tích chọn các phương pháp như chọn công thức và nấu món ăn. Cuối cùng, họ xem kết quả có đúng kỳ vọng không, giống như nếm món ăn và quyết định có cần chỉnh gia vị.

```mermaid
flowchart LR
A["Làm sạch và chuẩn bị dữ liệu"] --> B["Chọn kỹ thuật phân tích"]
B --> C["Tạo kết quả"]
C --> D["Kiểm tra kết quả"]
D --> E["Điều chỉnh và giải thích"]
```

Giai đoạn phân tích bắt đầu sau khi làm sạch dữ liệu. Nhà phân tích cần xem xét các trường dữ liệu, giá trị trung bình hoặc trung vị và sự khác biệt giữa các hàng. Việc này giúp hiểu dữ liệu đại diện cho điều gì trước khi đưa ra kết luận.

### 5.3. SQL và bảng tính giúp khám phá dữ liệu

**SQL** (ngôn ngữ truy vấn có cấu trúc) và **spreadsheet** (bảng tính) có thể giúp sắp xếp dữ liệu, tìm các giá trị lớn hơn hoặc nhỏ hơn, lọc phần dữ liệu quan tâm và tính tần suất sự kiện. Khi đếm các mục duy nhất, nhà phân tích có thể biết có bao nhiêu loại sự kiện hoặc nhóm khác nhau.

Trong bảng tính, định dạng có điều kiện có thể làm nổi bật các kết quả tương đối tích cực hoặc tiêu cực. Cách hiển thị này giúp nhận diện điểm cần chú ý, nhưng không tự giải thích nguyên nhân của kết quả.

| Việc cần làm | SQL | Bảng tính |
|---|---|---|
| Sắp xếp và lọc dữ liệu | Dùng truy vấn để chọn và sắp xếp hàng | Dùng bộ lọc và chức năng sắp xếp |
| Tìm giá trị lớn hơn hoặc nhỏ hơn | Dùng điều kiện truy vấn hoặc sắp xếp | Sắp xếp, lọc hoặc dùng định dạng có điều kiện |
| Khám phá xu hướng | Tạo truy vấn tổng hợp theo nhóm | Tạo bảng xoay và biểu đồ |
| Chuẩn bị cách trình bày | Xuất dữ liệu truy vấn để dùng tiếp | Định dạng bảng và biểu đồ để kể câu chuyện |

### 5.4. Bảng tính mở rộng góc nhìn

Sau khi truy vấn SQL, nhà phân tích có thể dọn dữ liệu kết quả rồi xuất dữ liệu sang bảng tính. Từ đó, họ tạo **pivot table** (bảng xoay) và biểu đồ để tập trung vào phần dữ liệu quan tâm, khám phá xu hướng và chọn câu chuyện phù hợp.

Phân tích không dừng ở việc so sánh số lớn nhất với số nhỏ nhất. Bảng xoay và biểu đồ có thể cho thấy điều gì xảy ra theo thời gian, đồng thời giúp hình thành kỳ vọng về tương lai. Dự đoán là điều cần xem xét dựa trên xu hướng và giả định; không nên trình bày nó như một điều chắc chắn.

## 6. Giải thích chi tiết

Phân tích tốt bắt đầu bằng việc hiểu các thành phần của dữ liệu. Một trường có thể chứa ngày, số lượng, nhóm khách hàng hoặc trạng thái. Trung bình cho một hình dung về mức điển hình, còn trung vị giúp xem giá trị ở giữa khi dữ liệu được xếp thứ tự. Cả hai đều có thể hữu ích, nhưng chúng không trả lời cùng một câu hỏi. Quan sát khác biệt giữa các hàng cũng giúp phát hiện trường hợp bất thường hoặc nhóm có hành vi khác nhau.

Việc loại bỏ hàng trống có thể cần thiết nếu các trường quan trọng bị thiếu và việc giữ chúng làm sai lệch phép tính. Tuy nhiên, không nên xóa hàng một cách máy móc: trước hết phải xác định trường nào bắt buộc, vì sao giá trị bị thiếu và việc loại bỏ ảnh hưởng đến phạm vi phân tích ra sao. Tương tự, các mục trùng lặp có thể làm tăng sai tổng số. Chỉ loại bỏ khi xác nhận chúng là bản ghi trùng ngoài ý muốn; hai giao dịch giống giá trị vẫn có thể là hai sự kiện hợp lệ.

> [!TIP] Nếm trước khi kết luận
> Sau khi tính toán, hãy kiểm tra kết quả bằng hiểu biết về bối cảnh. Nếu số lượng sự kiện tăng đột ngột, xem đó là xu hướng thật hay do dữ liệu trùng, thiếu hoặc cách lọc thay đổi.

SQL và bảng tính phục vụ các bước khác nhau trong một quy trình. SQL phù hợp để chọn, lọc và tổng hợp dữ liệu trong cơ sở dữ liệu. Bảng tính thuận tiện để kiểm tra kết quả, tạo bảng xoay và biểu đồ, cũng như sắp xếp cách trình bày. Có thể dùng cả hai: truy vấn SQL lấy phần dữ liệu cần thiết, rồi bảng tính giúp khám phá và truyền đạt.

> [!WARNING] Màu sắc chưa phải kết luận
> Định dạng có điều kiện chỉ làm nổi bật giá trị theo quy tắc được đặt. Màu xanh hay đỏ không chứng minh kết quả tốt hoặc xấu nếu chưa xác định tiêu chí, mục tiêu và bối cảnh.

Mục đích cuối cùng là kể câu chuyện từ dữ liệu một cách dễ hiểu. Câu chuyện cần gắn phát hiện với câu hỏi kinh doanh: điều gì đang thúc đẩy tăng trưởng cho khách hàng hoặc công ty, và họ nên làm gì nhiều hơn hoặc ít hơn để đạt mục tiêu? Khi chưa đủ bằng chứng để khẳng định nguyên nhân, hãy mô tả mối liên hệ quan sát được và nêu rõ giới hạn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn biết chương trình thành viên có liên quan đến số đơn hàng theo tháng hay không. Nhóm phân tích có dữ liệu gồm mã đơn, ngày đặt, trạng thái đơn và loại khách hàng.

1. **Làm sạch và chuẩn bị:** kiểm tra ngày và trạng thái có đúng kiểu dữ liệu không; tìm đơn bị lặp. Chỉ loại bỏ bản sao đã xác nhận, vì mỗi đơn hợp lệ phải được tính một lần.
2. **Chọn câu hỏi và kỹ thuật:** dùng SQL lọc các đơn hợp lệ, nhóm theo tháng và loại khách hàng, rồi đếm số đơn. Cách nhóm này trả lời câu hỏi về sự thay đổi theo thời gian.
3. **Kiểm tra kết quả:** đưa bảng tổng hợp vào bảng tính, tạo bảng xoay và biểu đồ theo tháng. So sánh xu hướng giữa các nhóm, đồng thời kiểm tra xem tháng nào thiếu dữ liệu hoặc có thay đổi trong cách ghi nhận.
4. **Diễn giải:** nếu nhóm thành viên có số đơn tăng, có thể báo cáo xu hướng đó. Không nên vội kết luận chương trình thành viên gây ra mức tăng nếu chưa loại trừ các yếu tố khác.
5. **Trình bày:** giải thích biểu đồ bằng câu ngắn, nêu dữ liệu đang cho thấy điều gì và đề xuất bước tiếp theo, chẳng hạn kiểm tra thêm các yếu tố có thể tác động đến số đơn.

## 8. Thực hành

Một nhóm muốn biết số yêu cầu hỗ trợ của khách hàng thay đổi theo tuần và loại yêu cầu. Bảng dữ liệu có mã yêu cầu, ngày mở, loại yêu cầu và trạng thái. Hãy viết ra quy trình ngắn để phân tích và trình bày kết quả.

- [ ] Nêu một kiểm tra cần làm sạch trước khi phân tích.
- [ ] Nêu cách dùng SQL hoặc bảng tính để lọc và đếm yêu cầu.
- [ ] Nêu cách dùng bảng xoay hoặc biểu đồ để quan sát xu hướng theo tuần.
- [ ] Viết một câu trình bày phát hiện, không khẳng định nguyên nhân khi chưa đủ bằng chứng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trước tiên kiểm tra ngày mở có hợp lệ, mã yêu cầu có bị trùng ngoài ý muốn và loại yêu cầu có bị bỏ trống. Sau đó dùng SQL lọc các yêu cầu thuộc phạm vi cần phân tích, nhóm theo tuần và loại yêu cầu để đếm; hoặc tạo bảng tổng hợp tương ứng trong bảng tính. Đưa kết quả vào bảng xoay và biểu đồ đường hoặc cột để so sánh theo tuần. Một cách trình bày thận trọng là: “Số yêu cầu thuộc nhóm X tăng trong các tuần được quan sát; cần kiểm tra thêm nguyên nhân trước khi đề xuất thay đổi.”

</details>

## 9. Những lỗi thường gặp

- **Nhầm làm sạch với xóa mọi hàng trống** — xác định trường nào thiết yếu và xem việc thiếu dữ liệu ảnh hưởng đến câu hỏi thế nào trước khi loại bỏ.
- **Nhầm hai hàng giống nhau với bản sao sai** — xác minh khóa và ý nghĩa sự kiện; hai giao dịch trùng giá trị vẫn có thể đều hợp lệ.
- **Nhầm giá trị lớn nhất với phát hiện quan trọng nhất** — xem thêm xu hướng theo thời gian, nhóm dữ liệu và mức độ liên quan đến mục tiêu.
- **Nhầm biểu đồ đẹp với kết luận đã được chứng minh** — kiểm tra dữ liệu, tiêu chí và giới hạn trước khi diễn giải nguyên nhân.

## 10. Giải thích bằng lời của bạn

1. Bạn sẽ giải thích phép so sánh giữa phân tích dữ liệu và nấu ăn như thế nào?
2. Vì sao nhà phân tích phải trình bày dữ liệu sao cho người không chuyên cũng hiểu?
3. SQL và bảng tính hỗ trợ những phần việc nào trong một quy trình phân tích?
4. Bạn sẽ kiểm tra điều gì trước khi biến một xu hướng trên biểu đồ thành đề xuất?

## 11. Câu hỏi ôn tập

### Câu 1

Khả năng nào mô tả đúng nhất năng lực phân tích dữ liệu?

A. Nhìn vào dữ liệu và rút ra ý nghĩa có căn cứ  
B. Ghi nhớ mọi giá trị trong tập dữ liệu  
C. Chọn biểu đồ có nhiều màu nhất  
D. Xóa các giá trị khác biệt khỏi bảng  

**Đáp án:** A. **Giải thích:** Phân tích dữ liệu là diễn giải dữ liệu để rút ra ý nghĩa. Ghi nhớ dữ liệu không phải phân tích; màu sắc không bảo đảm chất lượng; và xóa giá trị khác biệt mà chưa kiểm tra có thể làm mất thông tin.

### Câu 2

Nhà phân tích nên làm gì để người không quen chuyên môn dữ liệu hiểu được phát hiện?

A. Chỉ trình bày công thức tính  
B. Dùng thuật ngữ chuyên môn càng nhiều càng tốt  
C. Giải thích kết quả bằng ngôn ngữ rõ ràng, gắn với câu hỏi cần trả lời  
D. Chỉ đưa bảng số liệu thô  

**Đáp án:** C. **Giải thích:** Cách giải thích cần phù hợp với người nghe và câu hỏi của họ. Công thức, thuật ngữ hoặc bảng thô có thể hữu ích ở một số bối cảnh, nhưng tự chúng chưa chắc truyền đạt được ý nghĩa.

### Câu 3

Trong phép so sánh với việc nấu ăn, bước nào tương ứng với việc kiểm tra kết quả phân tích có hợp lý không?

A. Chọn nguyên liệu  
B. Nếm món ăn sau khi nấu  
C. Mua dụng cụ nấu  
D. Chọn tên món  

**Đáp án:** B. **Giải thích:** Nếm món ăn tương ứng với kiểm tra kết quả và cân nhắc điều chỉnh. Các lựa chọn còn lại không biểu đạt bước đánh giá sau khi có kết quả.

### Câu 4

Chọn nhiều đáp án. Những việc nào SQL và bảng tính có thể hỗ trợ khi khám phá dữ liệu?

A. Sắp xếp hoặc lọc dữ liệu  
B. Chứng minh chắc chắn nguyên nhân của mọi xu hướng  
C. Tìm giá trị lớn hơn hoặc nhỏ hơn  
D. Tính tần suất của các sự kiện  

**Đáp án:** A, C, D. **Giải thích:** Các công cụ có thể sắp xếp, lọc, so sánh và đếm tần suất. Chúng không tự chứng minh quan hệ nhân quả.

### Câu 5

Đúng hay sai: Định dạng có điều kiện làm nổi bật một giá trị tiêu cực nghĩa là giá trị đó chắc chắn là nguyên nhân gây ra vấn đề.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Định dạng có điều kiện chỉ áp dụng quy tắc hiển thị. Muốn kết luận nguyên nhân, cần phân tích thêm bối cảnh và bằng chứng.

### Câu 6

Sau khi truy vấn SQL, nhà phân tích thường có thể dùng bảng tính để làm gì?

A. Tự động bảo đảm mọi hàng dữ liệu đều chính xác  
B. Thay thế việc kiểm tra dữ liệu đầu vào  
C. Chỉ tìm giá trị lớn nhất và nhỏ nhất  
D. Tạo bảng xoay, biểu đồ và khám phá xu hướng  

**Đáp án:** D. **Giải thích:** Bảng tính có thể tổ chức kết quả thành bảng xoay và biểu đồ để khám phá xu hướng. Công cụ không tự bảo đảm chất lượng dữ liệu, không thay thế kiểm tra, và phân tích không chỉ giới hạn ở cực trị.

### Câu 7

Hãy nêu hai câu hỏi nhà phân tích nên trả lời khi trình bày kết quả cho khách hàng hoặc công ty.

**Đáp án:** Nhà phân tích nên giải thích dữ liệu đang cho thấy điều gì và yếu tố nào có thể đang thúc đẩy kết quả. Họ cũng có thể nêu tổ chức nên làm nhiều hơn hay ít hơn điều gì để tiến gần mục tiêu, đồng thời phân biệt phát hiện với giả thuyết về nguyên nhân.

## 12. Tóm tắt kiến thức

- Phân tích bắt đầu sau khi dữ liệu được làm sạch và chuẩn bị.
- Nhà phân tích xem xét các trường, trung bình hoặc trung vị và sự khác biệt giữa các hàng để hiểu dữ liệu.
- SQL và bảng tính hỗ trợ sắp xếp, lọc, so sánh và tính tần suất.
- Bảng xoay và biểu đồ giúp khám phá xu hướng, kể cả thay đổi theo thời gian.
- Phát hiện cần được kiểm tra rồi trình bày rõ ràng cho người không chuyên; công cụ không tự chứng minh nguyên nhân.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[Tìm kiếm trực tuyến hiệu quả và chọn đúng công cụ: bảng tính, SQL hay R](./09-tim-kiem-hieu-qua-va-chon-cong-cu-bang-tinh-sql-r.md) giúp bạn tìm câu trả lời hiệu quả hơn và quyết định công cụ phù hợp cho từng nhiệm vụ.
