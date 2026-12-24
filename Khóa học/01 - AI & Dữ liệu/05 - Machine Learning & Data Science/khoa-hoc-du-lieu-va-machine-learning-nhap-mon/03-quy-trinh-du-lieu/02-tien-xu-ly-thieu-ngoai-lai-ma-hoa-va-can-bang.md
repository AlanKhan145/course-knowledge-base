---
id: "ds-ml--09"
title: "Tiền xử lý: thiếu, ngoại lai, mã hóa và cân bằng"
description: "Nhận diện dữ liệu thiếu và ngoại lai, chọn cách biến đổi đặc trưng, đọc quan hệ tương quan và xử lý mất cân bằng lớp phù hợp."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "tien-xu-ly", "ma-hoa-du-lieu"]
objectives:
  - "Giải thích cách xử lý giá trị thiếu, sai và ngoại lai theo ngữ cảnh."
  - "So sánh cách chuẩn hóa số, mã hóa biến thứ bậc và biến phân loại không thứ bậc."
  - "Diễn giải tương quan và đa cộng tuyến mà không suy ra quan hệ nhân quả."
  - "So sánh lấy mẫu quá mức và lấy mẫu dưới mức khi dữ liệu mất cân bằng."
prerequisites:
  - "Pipeline học máy và khám phá dữ liệu"
assessment: true
---

# Tiền xử lý: thiếu, ngoại lai, mã hóa và cân bằng

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu thực tế có thể thiếu, sai định dạng, chứa giá trị bất thường hoặc có lớp hiếm. Bài này giúp chọn phép xử lý phù hợp để mô hình nhận được dữ liệu có ý nghĩa mà không làm rò rỉ thông tin.

## 1. Tổng quan

Ở [Pipeline học máy và khám phá dữ liệu](./01-pipeline-hoc-may-va-kham-pha-du-lieu.md), ta đã thấy dữ liệu cần được kiểm tra trước khi đưa vào mô hình. Bài này đi sâu vào các quyết định tiền xử lý thường gặp: xử lý giá trị thiếu hoặc không hợp lệ, xem xét ngoại lai, biến đổi đặc trưng, và cân bằng lớp. Không có một thao tác luôn đúng cho mọi bộ dữ liệu; cần hiểu cách dữ liệu được tạo ra và mục tiêu dự đoán. Những lựa chọn này ảnh hưởng trực tiếp đến cách mô hình học.

## 2. Mục tiêu học tập

- [ ] Giải thích cách xử lý giá trị thiếu, sai và ngoại lai theo ngữ cảnh.
- [ ] So sánh cách chuẩn hóa số, mã hóa biến thứ bậc và biến phân loại không thứ bậc.
- [ ] Diễn giải tương quan và đa cộng tuyến mà không suy ra quan hệ nhân quả.
- [ ] So sánh lấy mẫu quá mức và lấy mẫu dưới mức khi dữ liệu mất cân bằng.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ vai trò của tập huấn luyện và tập kiểm tra, cũng như việc pipeline giúp áp dụng cùng quy trình biến đổi cho dữ liệu mới. Nội dung này được trình bày trong [Pipeline học máy và khám phá dữ liệu](./01-pipeline-hoc-may-va-kham-pha-du-lieu.md). Một đặc trưng có thể là số, thứ bậc hoặc nhãn phân loại; kiểu dữ liệu quyết định cách biến đổi thích hợp.

## 4. Thử đoán trước

1. Nếu tuổi bị bỏ trống, có phải lúc nào cũng nên xóa cả hàng đó?
2. Mã màu đỏ, xanh lá, xanh dương thành 1, 2, 3 có vô tình tạo ra thứ tự không?
3. Nếu tương quan giữa hai đặc trưng cao, ta có thể kết luận đặc trưng này gây ra đặc trưng kia không?

## 5. Kiến thức cốt lõi

### 5.1. Giá trị thiếu và không hợp lệ

**Missing value** (giá trị thiếu) là thông tin không được ghi nhận, chẳng hạn khách hàng không khai báo thu nhập. **Invalid value** (giá trị không hợp lệ) là giá trị trái với quy tắc hoặc sai cách nhập, chẳng hạn tuổi âm hoặc ngày tháng bị ghi thành chuỗi không đọc được. Hai tình huống cần được phân biệt: thiếu dữ liệu không đồng nghĩa với dữ liệu sai.

Có thể loại bỏ hàng hoặc cột khi thiếu quá nhiều và việc loại bỏ không làm mất nhóm quan trọng; hoặc điền giá trị thay thế. Với số, trung vị thường ít bị kéo lệch bởi cực trị hơn trung bình. Với biến phân loại, có thể điền nhóm phổ biến nhất hoặc một nhãn “không rõ” nếu sự thiếu vắng mang ý nghĩa. Với giá trị không hợp lệ, trước hết kiểm tra quy tắc nghiệp vụ và nguồn ghi nhận, sau đó sửa nếu có căn cứ hoặc đánh dấu/xóa theo quy trình rõ ràng.

### 5.2. Ngoại lai và thang đo số

**Outlier** (giá trị ngoại lai) là quan sát khác xa phần lớn dữ liệu. Nó có thể là lỗi nhập, nhưng cũng có thể là sự kiện hiếm có thật như một giao dịch lớn. Vì vậy, phát hiện ngoại lai không tự động đồng nghĩa với xóa nó. Cần kiểm tra nguồn, phạm vi hợp lệ và ảnh hưởng đến câu hỏi phân tích.

**MinMaxScaler** (chuẩn hóa Min-Max) đưa giá trị về một khoảng, thường là [0, 1], bằng phép biến đổi dựa trên cực tiểu và cực đại. **StandardScaler** (chuẩn hóa điểm chuẩn) trừ trung bình rồi chia độ lệch chuẩn, tạo thang đo có trung bình 0 và độ lệch chuẩn 1 trên dữ liệu dùng để khớp phép biến đổi. Min-Max nhạy với cực trị vì cực trị quyết định khoảng; StandardScaler cũng nhạy với cực trị vì trung bình và độ lệch chuẩn bị ảnh hưởng.

### 5.3. Mã hóa đặc trưng

**Ordinal feature** (đặc trưng thứ bậc) có thứ tự tự nhiên, ví dụ mức hài lòng thấp, vừa, cao. **OrdinalEncoder** (bộ mã hóa thứ bậc) gán mã số theo thứ tự đã xác định. Không nên dùng thứ tự tùy tiện: mã hóa “thấp = 0, vừa = 1, cao = 2” diễn đạt thứ tự, còn mã màu theo số không biểu thị thứ tự.

**Nominal feature** (đặc trưng phân loại không thứ bậc) gồm các nhóm không có thứ tự như màu sắc hoặc quốc gia. **One-hot encoding** (mã hóa one-hot) tạo một cột nhị phân cho mỗi nhóm. Ví dụ màu đỏ thành (1, 0, 0), xanh lá thành (0, 1, 0), xanh dương thành (0, 0, 1). Cách này đơn giản, giữ các nhóm ngang hàng nhưng có thể tạo dữ liệu thưa và nhiều cột khi số nhóm lớn.

**Hash encoding** (mã hóa băm) đưa nhóm qua hàm băm vào một số chiều cố định. Nó tiết kiệm bộ nhớ và thường ít thưa hơn one-hot, nhưng có thể xảy ra va chạm: hai nhóm cùng rơi vào một vị trí. Việc ánh xạ ngược mã về tên ban đầu cũng không đầy đủ.

**Word embedding** (nhúng từ) biểu diễn mục từ bằng vector số được học sao cho các quan hệ ngữ nghĩa có thể được phản ánh trong không gian vector. Ví dụ minh họa: biểu diễn “sư tử” và “hổ” có thể gần nhau hơn “sư tử” và “chuột” nếu cách học embedding nắm được quan hệ đó. Cách này thường cần mô hình embedding như Word2vec; số chiều có thể vẫn nhiều và vector không dễ diễn giải trực tiếp.

| Cách mã hóa | Hợp với | Ưu điểm | Giới hạn |
|---|---|---|---|
| One-hot | Nhóm không thứ bậc, ít giá trị | Đơn giản, rõ ràng | Có thể thưa, nhiều cột |
| Hash | Nhóm không thứ bậc, nhiều giá trị | Tiết kiệm bộ nhớ, ít thưa hơn | Va chạm, khó ánh xạ ngược |
| Embedding | Từ/ngữ nghĩa hoặc nhóm lớn | Có thể học quan hệ, gọn | Cần mô hình học embedding, có thể nhiều chiều |

### 5.4. Tương quan và đa cộng tuyến

**Correlation** (tương quan) mô tả mức độ và chiều hướng liên hệ tuyến tính giữa hai biến. Hệ số tương quan nằm trong [-1, 1]: gần 1 là liên hệ tuyến tính cùng chiều mạnh, gần -1 là ngược chiều mạnh, gần 0 là ít bằng chứng về liên hệ tuyến tính. Tương quan không chứng minh quan hệ nhân quả. Một biến thứ ba hoặc cơ chế khác có thể ảnh hưởng cả hai.

**Multicollinearity** (đa cộng tuyến) là tình trạng hai hay nhiều đặc trưng có quan hệ tuyến tính với nhau. Theo quy ước thường dùng trong tài liệu khóa học, hệ số tương quan lớn hơn 0,7 hoặc nhỏ hơn -0,7 giữa các đặc trưng có thể báo hiệu đa cộng tuyến. Đây là ngưỡng tham khảo, không phải định luật. Đa cộng tuyến có thể khiến việc diễn giải hệ số của một số mô hình khó hơn; nó không tự động làm mọi mô hình vô dụng.

### 5.5. Cân bằng dữ liệu

**Class imbalance** (mất cân bằng lớp) xảy ra khi một lớp có nhiều mẫu hơn lớp khác, ví dụ trường hợp bình thường nhiều hơn sự cố. **Oversampling** (lấy mẫu quá mức) tăng số mẫu của lớp thiểu số, bằng cách lặp mẫu hoặc tạo mẫu tổng hợp theo phương pháp phù hợp. **Undersampling** (lấy mẫu dưới mức) giảm số mẫu lớp đa số. Lấy mẫu dưới mức có thể bỏ mất thông tin; lấy mẫu quá mức có thể làm mô hình ghi nhớ mẫu lặp hoặc tạo dữ liệu tổng hợp không hợp lý.

```mermaid
flowchart TD
A["Kiểm tra kiểu và chất lượng"] --> B["Xử lý thiếu hoặc sai"]
B --> C["Xem xét ngoại lai"]
C --> D["Biến đổi và mã hóa"]
D --> E["Đánh giá tương quan"]
E --> F["Cân bằng lớp nếu cần"]
```

## 6. Giải thích chi tiết

Tiền xử lý cần được khớp với cách đánh giá mô hình. Hãy chia dữ liệu trước, sau đó chỉ khớp các phép điền thiếu, chuẩn hóa hoặc mã hóa dựa trên tập huấn luyện. Nếu tính trung bình, cực tiểu, cực đại hay tần suất trên toàn bộ dữ liệu trước khi chia, thông tin từ tập kiểm tra có thể lọt vào quá trình huấn luyện. Đây là rò rỉ dữ liệu và khiến kết quả đánh giá quá lạc quan.

> [!WARNING] Tránh rò rỉ
> Thực hiện lấy mẫu quá mức hoặc dưới mức chỉ trên tập huấn luyện trong từng lượt đánh giá. Không cân bằng tập kiểm tra; tập này cần phản ánh phân bố cần đánh giá.

Xử lý ngoại lai cần dựa trên miền bài toán. Một giá trị doanh thu rất lớn có thể là lỗi đơn vị, nhưng cũng có thể là khách hàng quan trọng. Có thể kiểm tra biểu đồ, quy tắc hợp lệ và dữ liệu ban đầu trước khi loại bỏ. Nếu cần giới hạn giá trị cực đoan, phải ghi rõ quy tắc và áp dụng nhất quán.

> [!TIP] Chọn phép biến đổi
> Dùng mã thứ bậc khi thứ tự có ý nghĩa. Dùng one-hot cho nhóm không thứ tự với số nhóm vừa phải. Khi số nhóm rất lớn, cân nhắc hashing hoặc embedding và đánh giá giới hạn của chúng.

Tương quan tuyến tính không thấy được mọi kiểu quan hệ. Hai biến có thể liên quan theo đường cong mà hệ số tương quan tuyến tính thấp. Đồng thời, tương quan cao giữa hai đặc trưng không nói biến nào gây ra biến nào. Khi phát hiện đa cộng tuyến, có thể xem xét bỏ một đặc trưng trùng lặp, kết hợp đặc trưng hoặc chọn mô hình phù hợp; quyết định cần dựa trên mục tiêu dự đoán và khả năng diễn giải.

Cân bằng lớp cũng không phải luôn cần thiết. Nếu dữ liệu lệch nhưng mô hình và chỉ số đánh giá vẫn phục vụ đúng mục tiêu, can thiệp có thể làm sai phân bố. Khi lớp hiếm quan trọng, hãy xem các chỉ số phù hợp như precision, recall và ma trận nhầm lẫn đã học, thay vì chỉ dựa vào accuracy. Chọn cách lấy mẫu trong quá trình kiểm định, tránh để các bản sao của cùng mẫu xuất hiện ở cả hai phía huấn luyện và kiểm tra.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích dữ liệu đơn hàng với các cột `so_tien`, `mau_sac`, `muc_uu_tien` và nhãn `gian_lan`. Một số `so_tien` bị trống, có giá trị âm do nhập nhầm; `mau_sac` gồm đỏ, xanh lá, xanh dương; `muc_uu_tien` gồm thấp, vừa, cao; nhãn gian lận ít hơn nhiều so với nhãn bình thường.

1. **Kiểm tra thiếu và sai.** Nhóm xem số tiền âm có được phép theo quy tắc nghiệp vụ không. Nếu không, họ đối chiếu dữ liệu ban đầu; không tự động coi giá trị âm là một số tiền hợp lệ. Với số tiền trống, họ cân nhắc điền trung vị tính từ tập huấn luyện hoặc loại hàng nếu số lượng nhỏ và việc loại không làm lệch mẫu.
2. **Xem ngoại lai.** Một đơn hàng rất lớn được kiểm tra riêng. Nếu đó là giao dịch hợp lệ, xóa nó sẽ làm mất tình huống quan trọng. Nếu do nhập sai đơn vị, cần sửa theo căn cứ hoặc loại theo quy tắc đã ghi nhận.
3. **Biến đổi số và mã hóa.** `so_tien` có thể được chuẩn hóa nếu mô hình nhạy với thang đo. `mau_sac` được one-hot vì không có thứ tự. `muc_uu_tien` được mã hóa thấp, vừa, cao vì có thứ bậc.
4. **Kiểm tra liên hệ và lớp.** Nhóm xem tương quan giữa các đặc trưng số, nhưng không kết luận nhân quả. Nếu chọn oversampling, nhóm chỉ áp dụng trong dữ liệu huấn luyện của mỗi lượt đánh giá; dữ liệu kiểm tra giữ phân bố ban đầu.

Lý do của từng bước là bảo toàn ý nghĩa dữ liệu và tránh để thao tác thuận tiện tạo ra thông tin giả. Cách xử lý cụ thể còn tùy mô hình và quy tắc nghiệp vụ.

## 8. Thực hành

Giả sử bộ dữ liệu đăng ký khóa học có `tuoi`, `quoc_gia`, `muc_kinh_nghiem` và nhãn `hoan_thanh`. Cột tuổi có ô trống và một giá trị âm; quốc gia có nhiều tên; mức kinh nghiệm gồm mới, trung bình, thành thạo; số người hoàn thành ít hơn số người không hoàn thành. Hãy viết kế hoạch tiền xử lý, không cần tính chỉ số mô hình.

- [ ] Nêu cách kiểm tra tuổi âm và một cách xử lý tuổi bị thiếu.
- [ ] Chọn cách mã hóa quốc gia và mức kinh nghiệm, giải thích lý do.
- [ ] Nêu khi nào cần chuẩn hóa tuổi và một hạn chế của MinMaxScaler.
- [ ] Chọn oversampling hoặc undersampling để thử, đồng thời chỉ rõ tập nào được biến đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Kiểm tra giá trị tuổi âm với quy tắc hợp lệ và dữ liệu ban đầu trước khi sửa hoặc loại. Có thể điền tuổi thiếu bằng trung vị chỉ khớp trên tập huấn luyện, hoặc loại hàng nếu hợp lý. Quốc gia là biến không thứ bậc nên có thể dùng one-hot khi số nhóm vừa phải; mức kinh nghiệm có thứ tự nên dùng mã hóa thứ bậc. Chuẩn hóa tuổi có ích với mô hình nhạy thang đo; MinMaxScaler bị ảnh hưởng bởi cực trị vì cực tiểu và cực đại quyết định khoảng. Có thể thử oversampling lớp hoàn thành trong tập huấn luyện của mỗi lượt đánh giá, giữ tập kiểm tra nguyên trạng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thiếu với không hợp lệ** — ô trống không có giá trị, còn tuổi âm có giá trị nhưng có thể vi phạm quy tắc; điều tra hai trường hợp theo cách khác nhau.
- **Nhầm ngoại lai với lỗi** — điểm cực đoan có thể là quan sát thật; xác minh ngữ cảnh trước khi xóa.
- **Nhầm mã số với thứ tự** — số 1, 2, 3 gán cho màu sắc không tạo thứ bậc có ý nghĩa; dùng one-hot hoặc cách mã hóa danh nghĩa phù hợp.
- **Nhầm tương quan với nhân quả** — hai biến thay đổi cùng nhau không chứng minh biến này gây ra biến kia.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần tìm hiểu nguyên nhân của giá trị thiếu trước khi quyết định điền hay xóa?
2. Khi nào MinMaxScaler có thể khiến nhiều giá trị bình thường bị dồn gần nhau?
3. Hãy giải thích sự khác nhau giữa mã hóa thứ bậc và one-hot bằng một ví dụ.
4. Vì sao cân bằng lớp trên tập kiểm tra có thể làm đánh giá không còn phản ánh đúng bài toán?

## 11. Câu hỏi ôn tập

### Câu 1

Khi `muc_hai_long` có các mức thấp, vừa, cao, cách mã hóa nào giữ được thứ tự tự nhiên?

A. Gán mã thứ bậc theo thấp, vừa, cao  
B. Gán mã theo thứ tự bảng chữ cái  
C. Tạo mã băm ngẫu nhiên cho từng mức  
D. Xóa cột vì giá trị là văn bản  

**Đáp án:** A. **Giải thích:** Mã thứ bậc thể hiện thứ tự có ý nghĩa; các cách còn lại không bảo đảm thứ tự phù hợp hoặc loại bỏ thông tin.

### Câu 2

Một cột quốc gia có các nhóm không có thứ tự. Với số nhóm vừa phải, lựa chọn nào biểu diễn mỗi nhóm độc lập?

A. Chuẩn hóa quốc gia bằng StandardScaler  
B. Dùng one-hot encoding tạo cột nhị phân theo nhóm  
C. Thay mọi quốc gia bằng giá trị trung bình  
D. Sắp xếp quốc gia theo tên rồi coi mã là mức độ  

**Đáp án:** B. **Giải thích:** One-hot biểu diễn các nhóm không thứ bậc mà không áp đặt quan hệ lớn nhỏ; chuẩn hóa số không phù hợp với nhãn quốc gia.

### Câu 3

Đúng hay sai: Hệ số tương quan giữa hai đặc trưng cao chứng minh đặc trưng thứ nhất gây ra đặc trưng thứ hai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan mô tả liên hệ, không chứng minh quan hệ nhân quả; có thể tồn tại biến hoặc cơ chế khác.

### Câu 4

Khi dùng oversampling để xử lý lớp thiểu số trong đánh giá mô hình, nên áp dụng ở đâu?

A. Trên toàn bộ dữ liệu trước khi chia  
B. Chỉ trên tập kiểm tra để tăng số mẫu hiếm  
C. Trên tập huấn luyện của từng lượt đánh giá  
D. Trên cả tập huấn luyện và tập kiểm tra sau khi dự đoán  

**Đáp án:** C. **Giải thích:** Chỉ lấy mẫu trên phần huấn luyện để tránh rò rỉ; tập kiểm tra giữ phân bố tự nhiên để đánh giá.

### Câu 5

Hash encoding có ưu điểm và giới hạn nào? (chọn nhiều)

A. Có thể tiết kiệm bộ nhớ khi số nhóm lớn  
B. Luôn ánh xạ ngược chính xác từng mã về tên nhóm  
C. Có thể xảy ra va chạm khi nhóm cùng ánh xạ vào vị trí  
D. Bảo đảm không tạo dữ liệu thưa trong mọi cấu hình  

**Đáp án:** A, C. **Giải thích:** Hashing có thể gọn hơn nhưng va chạm có thể xảy ra; không bảo đảm ánh xạ ngược hoặc không thưa trong mọi cấu hình.

### Câu 6

Theo quy ước tham khảo, cặp hệ số tương quan nào có thể báo hiệu đa cộng tuyến giữa hai đặc trưng?

A. 0,2  
B. 0,5  
C. -0,6  
D. -0,8  

**Đáp án:** D. **Giải thích:** Độ lớn lớn hơn 0,7, gồm hệ số nhỏ hơn -0,7, có thể là dấu hiệu tham khảo về quan hệ tuyến tính mạnh.

### Câu 7

Nêu một khác biệt chính giữa oversampling và undersampling, cùng một rủi ro của mỗi cách. **Đáp án:** Oversampling tăng số mẫu lớp thiểu số nhưng có thể khiến mô hình ghi nhớ mẫu lặp hoặc mẫu tổng hợp không hợp lý; undersampling giảm mẫu lớp đa số nhưng có thể làm mất thông tin.

## 12. Tóm tắt kiến thức

- Tách giá trị thiếu khỏi giá trị không hợp lệ; tìm nguyên nhân và dùng quy tắc nhất quán để xử lý.
- Ngoại lai có thể là lỗi hoặc quan sát thật; xác minh trước khi loại bỏ.
- MinMaxScaler và StandardScaler thay đổi thang đo số; OrdinalEncoder dành cho thứ bậc, one-hot cho nhóm không thứ bậc.
- Hash encoding tiết kiệm bộ nhớ nhưng có thể va chạm và khó ánh xạ ngược; embedding có thể học quan hệ nhưng cần mô hình phù hợp.
- Tương quan nằm trong [-1, 1] và không chứng minh nhân quả; tương quan lớn về độ lớn có thể gợi ý đa cộng tuyến.
- Oversampling tăng mẫu lớp thiểu số, undersampling giảm mẫu lớp đa số; chỉ áp dụng trên phần huấn luyện khi đánh giá.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Tiền xử lý dữ liệu và mã hóa biến phân loại.
- Tương quan, đa cộng tuyến và lấy mẫu dữ liệu mất cân bằng.

## 14. Bài học tiếp theo

Tiếp tục với [Trực quan hóa dữ liệu với Matplotlib](./03-truc-quan-hoa-du-lieu-voi-matplotlib.md) để biểu diễn phân bố, quan hệ và dấu hiệu bất thường bằng biểu đồ.
