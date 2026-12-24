---
id: "nmkhdl--01"
title: "Khoa học dữ liệu là gì và các bước của dự án"
description: "Giải thích khoa học dữ liệu, xác định bài toán và mô tả quy trình cùng tiêu chí đánh giá một dự án dữ liệu."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "du-an-du-lieu", "phan-tich-du-lieu"]
objectives:
  - "Giải thích khái niệm và các lĩnh vực nền tảng của khoa học dữ liệu."
  - "Phân biệt mục tiêu mô tả và dự đoán, đồng thời nhận diện kiểu dữ liệu phù hợp."
  - "Liệt kê các bước cơ bản của dự án và mô tả input, output, tập dữ liệu."
  - "Vận dụng tiêu chí để đánh giá phương pháp, mô hình, hệ thống và báo cáo."
prerequisites:
  - "Khuyến nghị biết Python cơ bản và thống kê phổ thông"
assessment: true
---

# Khoa học dữ liệu là gì và các bước của dự án
> [!SUMMARY] Tóm tắt nhanh
> Khoa học dữ liệu biến dữ liệu thành tri thức có thể hỗ trợ quyết định. Bài này giúp bạn nhìn một dự án từ câu hỏi thực tế, dữ liệu và phương pháp đến sản phẩm và đánh giá.

## 1. Tổng quan
Cửa hàng có thể hỏi doanh thu đang thay đổi ra sao, khách hàng thường mua gì cùng nhau, hoặc người vay có khả năng trả nợ không. Đây là những câu hỏi khác nhau, nên cần xác định mục tiêu trước khi chọn dữ liệu và thuật toán. Khoa học dữ liệu kết hợp năng lực tính toán, toán thống kê và hiểu biết lĩnh vực để trả lời câu hỏi bằng bằng chứng. Đây là bài mở đầu; các bài kế tiếp sẽ mở rộng những hướng ứng dụng, dữ liệu lớn và quy trình cụ thể.

## 2. Mục tiêu học tập
- [ ] Giải thích khái niệm và các lĩnh vực nền tảng của khoa học dữ liệu.
- [ ] Phân biệt mục tiêu mô tả và dự đoán, đồng thời nhận diện kiểu dữ liệu phù hợp.
- [ ] Liệt kê các bước cơ bản của dự án và mô tả input, output, tập dữ liệu.
- [ ] Vận dụng tiêu chí để đánh giá phương pháp, mô hình, hệ thống và báo cáo.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết Python cơ bản và thống kê phổ thông, nhưng nội dung giải thích đủ để học độc lập. Hai ý cần nhớ: dữ liệu là những ghi nhận về sự vật hoặc sự kiện; một câu hỏi phân tích tốt cần nêu rõ điều muốn biết và quyết định sẽ được hỗ trợ.

## 4. Thử đoán trước
1. Vì sao không nên chọn thuật toán trước khi diễn đạt rõ bài toán?
2. Biểu đồ doanh thu năm trước trả lời câu hỏi mô tả hay dự đoán?
3. Dữ liệu văn bản và dữ liệu đồ thị có thể đại diện cho điều gì?

## 5. Kiến thức cốt lõi
### 5.1. Khoa học dữ liệu và năng lực giao thoa
**Data science** (khoa học dữ liệu) là ngành nghiên cứu, khai thác và phân tích dữ liệu để rút ra tri thức có giá trị. Mục tiêu là phát hiện mẫu tiềm ẩn, hỗ trợ quyết định chính xác hơn. Nó không đồng nghĩa với việc chỉ chạy thuật toán: cần hiểu vấn đề, kiểm tra dữ liệu, diễn giải kết quả và truyền đạt cho người sử dụng.

Ba lĩnh vực bổ trợ nhau:

| Lĩnh vực | Đóng góp |
|---|---|
| **Computer science** (khoa học máy tính) | Xây hệ thống thu thập, lưu trữ, xử lý và phân tích dữ liệu. |
| **Mathematics and statistics** (toán và thống kê) | Cung cấp thuật toán, phương pháp suy luận và cách mô tả bất định. |
| **Business/domain expertise** (hiểu biết kinh doanh hoặc chuyên môn lĩnh vực) | Đặt kết quả vào ngữ cảnh và xác định điều gì hữu ích. |

Các nền tảng thường gặp gồm **machine learning** (học máy), **traditional software** (phần mềm truyền thống) và **data analytics** (phân tích dữ liệu). Học máy tìm mẫu hoặc dự đoán; phần mềm truyền thống quản lý dữ liệu và thực hiện quy tắc đã định; phân tích dữ liệu dùng thống kê và phương pháp khác để rút thông tin quan trọng. Một dự án có thể dùng cả ba.

### 5.2. Câu hỏi quyết định và mục tiêu
Câu hỏi cần cụ thể, nhưng cách diễn đạt có thể biến đổi theo bối cảnh kinh doanh. Một số tình huống khó biết trước, chẳng hạn thị trường thay đổi đột ngột, nên quy trình cần linh hoạt.

Ví dụ câu hỏi: doanh thu mỗi cửa hàng thay đổi theo tháng thế nào; hồ sơ khách hàng chủ yếu ra sao và sản phẩm nào phù hợp để gợi ý; sản phẩm nào thường xuất hiện cùng nhau để hỗ trợ bán chéo (**cross-sell**); có thể dự đoán độ tuổi từ sản phẩm đã mua không; người xin vay có khả năng hoàn trả không. Chúng lần lượt hỗ trợ theo dõi xu hướng, cá nhân hóa gợi ý, tối ưu bán hàng, nhắm marketing và quyết định tín dụng. Câu hỏi dự đoán độ tuổi cần đặc biệt xem xét tính phù hợp và quyền riêng tư trước khi dùng.

Hai mục tiêu cơ bản là **descriptive task** (tác vụ mô tả) và **predictive task** (tác vụ dự đoán). Mô tả tóm tắt hiện trạng, như doanh số cửa hàng trong năm qua. Dự đoán ước lượng kết quả chưa biết dựa trên dữ liệu hiện có, như hành vi mua hàng tương lai. Dự đoán là ước lượng có sai số, không phải lời bảo đảm.

### 5.3. Diễn tả bài toán trước khi làm
Một bài toán cần nói rõ mục đích, yêu cầu và kịch bản ứng dụng. Hãy xác định **input** (đầu vào) và **output** (đầu ra) của hệ thống dự kiến, cách biểu diễn dữ liệu và **dataset** (tập dữ liệu) sẽ dùng. Chẳng hạn, đầu vào có thể là thông tin giao dịch được biểu diễn thành các cột; đầu ra có thể là nhóm sản phẩm được gợi ý. Thuật toán dự kiến có thể được nêu như một giả thuyết ban đầu, nhưng không nên khóa cứng trước khi hiểu dữ liệu và tiêu chí thành công.

### 5.4. Kiểu dữ liệu và công cụ
Dữ liệu có thể là số thô như doanh thu, số lượng bán; văn bản như đánh giá khách hàng và mô tả sản phẩm; ảnh hoặc video như ảnh sản phẩm, quảng cáo hay video ghi nhận hành vi; hoặc đồ thị biểu diễn mạng xã hội và quan hệ giữa đối tượng.

Trong Python, **pandas** hỗ trợ xử lý và phân tích dữ liệu; **scikit-learn** cung cấp thuật toán học máy phổ biến và công cụ hỗ trợ; **PyTorch** và **TensorFlow** hỗ trợ xây dựng, huấn luyện mạng nơ-ron; TensorFlow cũng hỗ trợ triển khai mô hình. **Apache Spark** là nền tảng xử lý phân tán cho phân tích dữ liệu lớn. **Anaconda** là một bản phân phối Python kèm thư viện và công cụ hữu ích cho khoa học dữ liệu, không phải thuật toán học máy.

### 5.5. Các bước của dự án

```mermaid
flowchart LR
A["Câu hỏi và yêu cầu"] --> B["Thu thập dữ liệu"]
B --> C["Tiền xử lý"]
C --> D["Phân tích hoặc học máy"]
D --> E["Trực quan hóa và truyền đạt"]
E --> F["Quyết định và phản hồi"]
```

Thu thập dữ liệu từ các nguồn như web, hệ quản trị cơ sở dữ liệu hoặc **API** (giao diện lập trình ứng dụng). Tiền xử lý gồm **data cleaning** (làm sạch: xử lý thiếu, sai hoặc không hợp lệ), **transforming** (biến đổi sang dạng phù hợp) và **integration** (tích hợp nhiều nguồn thành tập dữ liệu nhất quán). Sau đó có thể dùng phân tích hoặc học máy để tìm mẫu và dự đoán. Cuối cùng, trực quan hóa bằng biểu đồ hoặc bảng giúp người khác hiểu kết quả. Phản hồi từ quyết định có thể dẫn tới câu hỏi mới hoặc sửa các bước trước.

## 6. Giải thích chi tiết
Một quy trình không phải dây chuyền chỉ chạy một lần. Nếu dữ liệu thiếu trường quan trọng, nhóm có thể quay lại điều chỉnh câu hỏi hoặc cách thu thập. Nếu biểu đồ cho thấy xu hướng lạ, cần kiểm tra dữ liệu trước khi diễn giải. Kết quả mô hình chỉ có ý nghĩa trong điều kiện dữ liệu và cách đánh giá phù hợp.

> [!TIP] Mẹo
> Viết câu hỏi theo ba phần: đối tượng nào, điều muốn biết là gì, và kết quả sẽ giúp quyết định nào. Cách này làm rõ mục đích trước khi chọn công cụ.

Dự án được đánh giá trên nhiều mặt: độ khó của vấn đề thực tế; tính đúng đắn và phù hợp của phương pháp; việc đánh giá và lựa chọn mô hình có cẩn thận không; chất lượng trình bày và tài liệu báo cáo; cùng hệ thống thử nghiệm có chức năng cần thiết và dễ sử dụng không. Một mô hình tốt nhưng không đáp ứng nhu cầu người dùng vẫn có thể là sản phẩm kém.

> [!WARNING] Cảnh báo
> Tương quan hoặc mẫu trong dữ liệu không tự chứng minh nguyên nhân. Cũng không nên xem một dự đoán là quyết định chắc chắn, nhất là trong tín dụng hay các tình huống ảnh hưởng trực tiếp đến con người.

## 7. Ví dụ minh họa
Giả sử một chuỗi cửa hàng muốn hiểu doanh thu theo tháng và tìm cách gợi ý sản phẩm.

1. **Làm rõ mục đích:** câu hỏi đầu tiên là doanh thu từng cửa hàng thay đổi thế nào; câu hỏi thứ hai là nhóm sản phẩm nào có thể gợi ý cho khách.
2. **Chọn dữ liệu:** cần ngày giao dịch, cửa hàng, sản phẩm và số lượng hoặc doanh thu. Nếu muốn lập hồ sơ khách hàng, chỉ dùng trường phù hợp và được phép sử dụng.
3. **Biểu diễn và tiền xử lý:** mỗi dòng giao dịch có thể là một bản ghi với các cột đã nêu. Kiểm tra ngày thiếu, mã sản phẩm không hợp lệ; đổi định dạng ngày nhất quán và ghép dữ liệu sản phẩm nếu cần.
4. **Phân tích:** tổng hợp doanh thu theo cửa hàng và tháng là tác vụ mô tả. Tìm sản phẩm thường được mua cùng nhau hỗ trợ gợi ý và bán chéo; cần kiểm tra cách tính và bối cảnh, không kết luận rằng một sản phẩm gây ra việc mua sản phẩm kia.
5. **Trình bày và đánh giá:** dùng bảng hoặc biểu đồ theo thời gian, giải thích giới hạn dữ liệu và đề xuất cách thử nghiệm hệ thống. Đánh giá cả tính phù hợp của phương pháp, chức năng, độ dễ dùng và chất lượng báo cáo.

Lý do đi theo thứ tự này là mỗi bước dựa trên bước trước: khi chưa xác định câu hỏi, chưa thể biết cần dữ liệu gì; khi chưa kiểm tra dữ liệu, kết quả phân tích dễ gây hiểu lầm.

## 8. Thực hành
Giả sử thư viện muốn hiểu sách nào thường được mượn cùng nhau. Hãy viết một kế hoạch ngắn, nêu mục đích, input, output, kiểu dữ liệu, nguồn cần thu thập, bước tiền xử lý, cách trình bày kết quả và ít nhất hai tiêu chí đánh giá. Sau đó kiểm tra:

- [ ] Câu hỏi gắn với một quyết định cụ thể.
- [ ] Input và output được mô tả rõ.
- [ ] Có nêu cách làm sạch, biến đổi hoặc tích hợp phù hợp.
- [ ] Có tính đến khả năng kết quả không đại diện cho mọi người đọc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kế hoạch hợp lý dùng lịch sử mượn làm input, mỗi lượt mượn gồm mã sách và mã giao dịch; output là các cặp sách thường cùng xuất hiện trong giao dịch để hỗ trợ trưng bày hoặc gợi ý. Cần xử lý mã thiếu, giao dịch trùng và ghép thông tin sách nếu cần. Trình bày bằng bảng hoặc biểu đồ quan hệ. Đánh giá tính phù hợp của quy tắc, chất lượng dữ liệu, chức năng hệ thống và khả năng nhân viên sử dụng; đồng thời nêu rằng lịch sử mượn không nhất thiết đại diện mọi độc giả.

</details>

## 9. Những lỗi thường gặp
- **Nhầm khoa học dữ liệu với học máy** — học máy chỉ là một nền tảng; dự án còn cần câu hỏi, dữ liệu, phần mềm, phân tích và truyền đạt.
- **Nhầm mô tả với dự đoán** — mô tả tóm tắt điều đã quan sát; dự đoán ước lượng kết quả chưa biết.
- **Nhầm dữ liệu thô với dữ liệu sẵn sàng phân tích** — dữ liệu thu thập thường cần kiểm tra, làm sạch và biến đổi.
- **Nhầm chọn mô hình với đánh giá dự án** — đánh giá còn gồm tính phù hợp, trình bày, báo cáo và hệ thống thử nghiệm dễ dùng.

## 10. Giải thích bằng lời của bạn
1. Khoa học dữ liệu là gì và tạo giá trị bằng cách nào?
2. Ba lĩnh vực giao thoa đóng góp ra sao?
3. Một câu hỏi thực tế được chuyển thành input và output như thế nào?
4. Vì sao một dự án cần đánh giá cả hệ thống và cách truyền đạt?

## 11. Câu hỏi ôn tập
### Câu 1
Định nghĩa nào phù hợp nhất với khoa học dữ liệu?

A. Khai thác và phân tích dữ liệu để rút tri thức có giá trị hỗ trợ quyết định.  
B. Lưu trữ mọi dữ liệu trong một cơ sở dữ liệu mà không cần diễn giải.  
C. Chỉ huấn luyện mạng nơ-ron để tự động thay thế mọi quyết định.  
D. Vẽ biểu đồ đẹp mà không cần xác định câu hỏi.  

**Đáp án:** A. **Giải thích:** Khoa học dữ liệu hướng tới tri thức có giá trị; các lựa chọn khác thu hẹp hoặc bỏ mất mục tiêu đó.

### Câu 2
Báo cáo doanh số đã quan sát của cửa hàng trong năm qua thuộc mục tiêu nào?

A. Tích hợp dữ liệu từ nhiều nguồn.  
B. Mô tả hiện trạng bằng dữ liệu.  
C. Dự đoán hành vi tương lai.  
D. Huấn luyện mô hình ảnh.  

**Đáp án:** B. **Giải thích:** Báo cáo tóm tắt dữ liệu đã quan sát nên là mô tả.

### Câu 3
Trong kế hoạch dự đoán khả năng trả nợ, phát biểu nào mô tả đúng vai trò của input và output?

A. Input là quyết định cho vay; output là tên thư viện Python.  
B. Input là biểu đồ báo cáo; output là dữ liệu chưa thu thập.  
C. Input là các đặc trưng phù hợp của hồ sơ; output là ước lượng hoặc nhãn khả năng trả nợ.  
D. Input và output luôn là cùng một cột dữ liệu.  

**Đáp án:** C. **Giải thích:** Input là thông tin đưa vào hệ thống; output là kết quả dự kiến.

### Câu 4
(chọn nhiều) Những kiểu dữ liệu nào được dùng trong khoa học dữ liệu?

A. Chỉ số doanh thu và số lượng bán.  
B. Đánh giá dạng văn bản và mô tả sản phẩm.  
C. Ảnh, video và dữ liệu quan hệ dạng đồ thị.  
D. Chỉ dữ liệu đã được vẽ thành biểu đồ.  

**Đáp án:** A, B, C. **Giải thích:** Dữ liệu số, văn bản, ảnh, video và đồ thị đều có thể được phân tích; biểu đồ là cách trình bày chứ không phải kiểu duy nhất.

### Câu 5
Đúng hay sai: Một dự án có thể cần quay lại điều chỉnh câu hỏi hoặc dữ liệu sau khi xem kết quả phân tích.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Quy trình thường có phản hồi; phát hiện vấn đề có thể khiến nhóm sửa câu hỏi hoặc dữ liệu.

### Câu 6
Thư viện nào được mô tả là hỗ trợ xử lý và phân tích dữ liệu trong Python?

A. Apache Spark.  
B. TensorFlow.  
C. Anaconda.  
D. pandas.  

**Đáp án:** D. **Giải thích:** pandas hỗ trợ xử lý và phân tích dữ liệu; các lựa chọn khác lần lượt là nền tảng phân tán, thư viện học sâu và bản phân phối Python.

### Câu 7
Nêu ít nhất ba tiêu chí có thể dùng để đánh giá một dự án khoa học dữ liệu.

**Đáp án:** Có thể xét độ khó của vấn đề thực tế, tính đúng đắn và phù hợp của phương pháp, việc đánh giá và lựa chọn mô hình, chất lượng trình bày và báo cáo, cùng chức năng và độ dễ dùng của hệ thống thử nghiệm.

## 12. Tóm tắt kiến thức
- Khoa học dữ liệu kết hợp khoa học máy tính, toán thống kê và hiểu biết lĩnh vực để rút tri thức từ dữ liệu.
- Câu hỏi cần rõ mục đích, yêu cầu, kịch bản, input, output, cách biểu diễn và tập dữ liệu.
- Mục tiêu mô tả tóm tắt hiện trạng; mục tiêu dự đoán ước lượng kết quả chưa biết.
- Quy trình gồm thu thập, tiền xử lý, phân tích hoặc học máy, trực quan hóa và phản hồi.
- Đánh giá dự án gồm cả phương pháp, mô hình, sản phẩm thử nghiệm, cách trình bày và tài liệu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- *Data Science from Scratch: First Principles with Python*.
- *The Elements of Statistical Learning: Data Mining, Inference, and Prediction*.
- *Data Mining: Concepts and Techniques*.

## 14. Bài học tiếp theo
Tiếp tục với [Hướng tìm kiếm tri thức và hướng tạo sản phẩm](./02-huong-tim-kiem-tri-thuc-va-huong-tao-san-pham.md) để phân biệt các định hướng chính khi xây dựng giải pháp khoa học dữ liệu.
