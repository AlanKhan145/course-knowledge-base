---
id: "gda-rprog--20"
title: "Pipe và cách viết mã R dễ đọc"
description: "Giải thích cách dùng pipe để nối các bước xử lý dữ liệu và viết mã R dễ đọc, dễ kiểm tra, dễ bảo trì."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "tidyverse"]
objectives:
  - "Giải thích pipe và hàm lồng trong R."
  - "So sánh cách viết hàm lồng với pipe cho cùng một phép biến đổi dữ liệu."
  - "Vận dụng pipe để lọc, sắp xếp và tóm tắt dữ liệu theo nhóm."
  - "Nhận diện cách viết mã dễ đọc, có chú thích và linh hoạt."
prerequisites:
  - "Tám gói cốt lõi của tidyverse"
assessment: true
---

# Pipe và cách viết mã R dễ đọc
> [!SUMMARY] Tóm tắt nhanh
> Pipe nối đầu ra của một thao tác với đầu vào của thao tác kế tiếp, giúp ta đọc quy trình xử lý dữ liệu theo thứ tự. Bài này cũng chỉ ra cách trình bày mã, chú thích và tránh viết cứng để người khác dễ kiểm tra và duy trì.

## 1. Tổng quan
Khi xử lý dữ liệu, một câu hỏi thường cần nhiều bước: lấy dữ liệu, lọc hàng, sắp xếp rồi tính tóm tắt. Nếu lồng nhiều hàm, ta phải đọc từ trong ra ngoài và khó nhìn thấy thứ tự công việc. Pipe cho phép viết các bước thành một chuỗi từ trái sang phải hoặc từ trên xuống dưới. Bài này thuộc Module 3, sau khi đã nhận diện các gói tidyverse và trước phần ôn tập; các thao tác như `filter()`, `arrange()` và `group_by()` sẽ được học sâu hơn ở Module 4.

## 2. Mục tiêu học tập
- [ ] Giải thích pipe và hàm lồng trong R.
- [ ] So sánh cách viết hàm lồng với pipe cho cùng một phép biến đổi dữ liệu.
- [ ] Vận dụng pipe để lọc, sắp xếp và tóm tắt dữ liệu theo nhóm.
- [ ] Nhận diện cách viết mã dễ đọc, có chú thích và linh hoạt.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Tám gói cốt lõi của tidyverse](./03-tam-goi-cot-loi-cua-tidyverse.md). Hai điều cần nhớ: hàm nhận dữ liệu và đối số để thực hiện một thao tác; `dplyr` cung cấp các hàm thường dùng để lọc, sắp xếp, nhóm và tóm tắt bảng.

## 4. Thử đoán trước
1. Nếu kết quả của một thao tác trở thành dữ liệu đầu vào cho thao tác tiếp theo, ký hiệu nào có thể biểu diễn chuỗi đó?
2. Khi thấy một hàm nằm bên trong hàm khác, nên đọc biểu thức từ phía nào?
3. Vì sao chú thích trong mã hữu ích dù máy tính không thực thi chúng?

## 5. Kiến thức cốt lõi

### 5.1. Pipe nối các thao tác
**Pipe** (toán tử đường ống) biểu diễn một chuỗi thao tác. Ký hiệu `%>%` nhận đầu ra của lệnh bên trái và chuyển nó làm đầu vào cho lệnh bên phải. Nhờ đó, thay vì đặt hàm này bên trong hàm kia, ta ghi dữ liệu rồi lần lượt ghi các bước cần áp dụng.

```r
sales_data %>%
  filter(region == "North") %>%
  arrange(revenue)
```

Mã bắt đầu bằng bảng `sales_data`, giữ các hàng thuộc vùng North rồi sắp xếp theo `revenue`. Ví dụ này chỉ minh họa cách viết; không giả định bất kỳ giá trị doanh thu nào.

### 5.2. Hàm lồng đọc từ trong ra ngoài
**Nested function** (hàm lồng) là mã thực hiện một chức năng cụ thể được đặt bên trong mã thực hiện chức năng rộng hơn. Khi đọc, bắt đầu từ hàm trong cùng: kết quả của hàm đó được chuyển cho hàm bao bên ngoài. Với nhiều tầng, trình tự có thể khó nhận ra.

```r
arrange(filter(sales_data, region == "North"), revenue)
```

Ta đọc `filter()` trước, rồi đưa bảng đã lọc vào `arrange()`. Đây là cùng ý tưởng với ví dụ pipe ở trên.

### 5.3. Đặt hai cách viết cạnh nhau
Giả sử `sales_data` là khung dữ liệu có cột `region` và `revenue`. Để tính trung bình doanh thu trong từng vùng, có thể nhóm theo `region` rồi tóm tắt bằng `mean()`.

| Cách viết | Cách đọc |
|---|---|
| `summarize(group_by(sales_data, region), mean_revenue = mean(revenue))` | Đọc từ trong ra ngoài: nhóm bảng, rồi tóm tắt. |
| `sales_data %>% group_by(region) %>% summarize(mean_revenue = mean(revenue))` | Đọc theo thứ tự: bảng, nhóm, rồi tóm tắt. |

Hai biểu thức thực hiện cùng phép xử lý khi các hàm `dplyr` đã được nạp và dữ liệu có các cột nêu trên. Không đưa số kết quả vì dữ liệu cụ thể chưa được cung cấp.

### 5.4. Quy tắc định dạng chuỗi pipe
Đặt `%>%` ở cuối mỗi dòng, trừ dòng cuối cùng. RStudio thường tự thụt dòng sau pipe để cho thấy các lệnh tiếp theo vẫn thuộc cùng chuỗi. Đây là dấu hiệu hữu ích khi đọc, nhưng nếu không thấy thụt dòng, mã có thể đang có lỗi hoặc chưa được định dạng như dự kiến; hãy kiểm tra cú pháp thay vì xem thụt dòng là bằng chứng tuyệt đối.

Trong RStudio, có thể chèn pipe bằng `Ctrl + Shift + M` trên PC hoặc `Cmd + Shift + M` trên Mac. Phím tắt có thể được cấu hình lại trong môi trường làm việc.

### 5.5. Mã dễ đọc có ích cho cả nhóm
Mã gọn và có thứ tự giúp người viết quay lại hiểu việc mình đã làm, đồng thời giúp đồng đội phối hợp hiệu quả. Các bước tách rõ cũng giúp thêm, bớt hay chỉnh sửa thao tác mà không phải viết lại toàn bộ biểu thức. Vì mỗi bước có thể được xem xét riêng, ta dễ tìm phần sai và kiểm tra quy trình hơn.

## 6. Giải thích chi tiết
Pipe phù hợp khi có một đối tượng được biến đổi qua một chuỗi thao tác. Nó làm cho luồng xử lý hiện ra: dữ liệu nào đi vào trước, sau đó được lọc ra sao, rồi sắp xếp hay tóm tắt thế nào. Điều này đặc biệt hữu ích với quy trình dữ liệu có nhiều bước liên tiếp.

Pipe không tự làm cho phân tích đúng. Điều kiện lọc sai, nhóm sai hoặc chọn cột không phù hợp vẫn tạo kết quả sai; mỗi bước cần được kiểm tra. Ngoài ra, cú pháp `%>%` phổ biến trong tidyverse, còn R từ phiên bản 4.1 có pipe gốc `|>` với vai trò tương tự. Trong khóa học, ta dùng `%>%` để nhất quán với tidyverse.

> [!TIP] Đọc theo luồng
> Đọc dòng đầu như dữ liệu đang được xử lý, rồi theo từng dòng xuống dưới. Tự hỏi sau mỗi bước: đối tượng hiện tại đã thay đổi thế nào?

> [!WARNING] Phân biệt toán tử
> Pipe `%>%` nối các bước biến đổi dữ liệu. Trong `ggplot2`, dấu `+` nối các lớp của biểu đồ; không dùng `%>%` để nối các lớp đồ họa. Phần biểu đồ được học trong Module 5.

> [!NOTE] Chú thích mã
> **Comment** (chú thích) giải thích mã bằng ngôn ngữ thông thường. R không thực thi phần chú thích bắt đầu bằng `#`; máy tính chỉ chạy mã. Chú thích ngắn, giải thích lý do hoặc ý định, giúp bạn và người khác hiểu mã khi xem lại sau này. Không cần chú thích những dòng đã tự nói rõ điều chúng làm.

Mã cũng nên linh hoạt và có thể mở rộng: cùng một quy trình nên thích ứng được khi dữ liệu nhỏ hoặc lớn hơn, thay vì giả định một kích thước cố định. Tránh **hard-code** (ghi cứng) giá trị hay đường dẫn thay đổi thường xuyên vào nhiều chỗ. Dùng đối số, tên cột và cấu trúc rõ ràng để có thể điều chỉnh, tái sử dụng mã cho mục đích khác.

## 7. Ví dụ minh họa
Giả sử có bảng bán hàng `sales_data` với hai cột `region` và `revenue`. Ta muốn nhóm theo vùng và tính trung bình doanh thu cho mỗi nhóm. Hai biểu thức dưới đây tương đương về phép xử lý:

```r
summarize(
  group_by(sales_data, region),
  mean_revenue = mean(revenue)
)
```

```r
sales_data %>%
  group_by(region) %>%
  summarize(mean_revenue = mean(revenue))
```

Bước 1: `sales_data` là đầu vào, không cần tự tạo số doanh thu trong ví dụ. Bước 2: `group_by(region)` phân chia các hàng theo vùng. Bước 3: `summarize()` tạo một dòng tóm tắt cho mỗi nhóm và tính `mean(revenue)`, đặt tên cột kết quả là `mean_revenue`. Dùng pipe, ta có thể theo dõi ba bước này đúng theo thứ tự thực hiện.

Một chuỗi khác lọc rồi sắp xếp:

```r
sales_data %>%
  filter(region == "North") %>%
  arrange(revenue)
```

Ở đây chỉ chọn hàng North rồi sắp xếp theo doanh thu. Không thể dự đoán hàng hay thứ tự cụ thể nếu chưa biết dữ liệu. Khi thực hiện trong R, cần nạp `dplyr` hoặc `tidyverse` để dùng các hàm này.

## 8. Thực hành
**Đề bài:** Với `sales_data` gồm `region` và `revenue`, hãy viết chuỗi pipe để chỉ giữ vùng `South`, sắp xếp các hàng theo `revenue`, rồi nhóm theo `region` và tính `mean_revenue`. Không cần tạo dữ liệu hay nêu kết quả số.

- [ ] Bắt đầu từ `sales_data`.
- [ ] Dùng `filter()` trước `arrange()`.
- [ ] Nối từng bước bằng `%>%`, đặt pipe ở cuối dòng trừ dòng cuối.
- [ ] Sau khi sắp xếp, nhóm theo `region` và tóm tắt bằng `mean()`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
sales_data %>%
  filter(region == "South") %>%
  arrange(revenue) %>%
  group_by(region) %>%
  summarize(mean_revenue = mean(revenue))
```

Lọc và sắp xếp xảy ra theo thứ tự yêu cầu; sau đó dữ liệu được nhóm để tính trung bình. Trong ví dụ thực tế, việc sắp xếp trước khi tóm tắt không ảnh hưởng đến phép tính trung bình, nhưng được giữ lại để luyện đúng chuỗi thao tác đề bài yêu cầu.
</details>

## 9. Những lỗi thường gặp
- **Nhầm pipe với hàm lồng** — pipe đọc theo chuỗi thao tác; hàm lồng thường đọc từ trong ra ngoài.
- **Nhầm pipe với dấu `+` của ggplot2** — `%>%` nối bước xử lý dữ liệu; `+` nối lớp biểu đồ.
- **Đặt pipe sai vị trí** — đặt `%>%` cuối mỗi dòng còn bước tiếp theo, không đặt sau dòng cuối.
- **Coi thụt dòng là bảo đảm mã đúng** — thụt dòng giúp quan sát cấu trúc; vẫn cần kiểm tra cú pháp và kết quả.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích `%>%` bằng lời của bạn và nói đầu ra của bước trước đi đâu.
2. Hãy mô tả cách đọc một biểu thức có hàm lồng.
3. Hãy nêu một lý do pipe có thể giúp tìm lỗi trong chuỗi thao tác.
4. Hãy viết một chú thích hữu ích và giải thích vì sao máy tính không thực thi nó.

## 11. Câu hỏi ôn tập

### Câu 1

Pipe `%>%` trong R có chức năng chính nào?

A. Chuyển đầu ra của lệnh trước thành đầu vào của lệnh sau.  
B. Tự động cài gói còn thiếu.  
C. Nối lớp đồ họa trong ggplot2.  
D. Tạo chú thích mà R sẽ thực thi.  

**Đáp án:** A. **Giải thích:** `%>%` chuyển kết quả giữa các thao tác; cài gói cần hàm cài đặt, ggplot2 nối lớp bằng `+`, còn chú thích không được thực thi.

### Câu 2

Khi đọc biểu thức có hàm lồng như `arrange(filter(data, condition), column)`, nên bắt đầu từ đâu?

A. Hàm ngoài cùng `arrange()`.  
B. Hàm trong cùng `filter()`.  
C. Đối số cuối cùng.  
D. Dòng chú thích gần nhất.  

**Đáp án:** B. **Giải thích:** Kết quả `filter()` được tính trước rồi chuyển vào `arrange()`, nên đọc hàm lồng từ trong ra ngoài.

### Câu 3

Muốn tính trung bình `revenue` theo `region`, chuỗi pipe nào thể hiện đúng nhóm rồi tóm tắt?

A. `sales_data %>% summarize(mean_revenue = mean(revenue)) %>% group_by(region)`  
B. `sales_data %>% arrange(region) %>% filter(revenue)`  
C. `sales_data %>% group_by(region) %>% summarize(mean_revenue = mean(revenue))`  
D. `sales_data + group_by(region) + summarize(mean(revenue))`  

**Đáp án:** C. **Giải thích:** Nhóm theo `region` trước rồi tóm tắt `revenue`; các lựa chọn khác sai thứ tự, dùng điều kiện không phù hợp hoặc nhầm toán tử.

### Câu 4

(chọn nhiều) Những nhận định nào đúng về mã có thể đọc được?

A. Các bước rõ ràng có thể giúp kiểm tra từng phần.  
B. Thụt dòng tự nó bảo đảm mã chạy chính xác.  
C. Chú thích có thể giúp đồng đội hiểu mã khi xem lại.  
D. Ghi cứng mọi giá trị thường giúp mã dễ tái sử dụng hơn.  

**Đáp án:** A, C. **Giải thích:** Chuỗi rõ ràng và chú thích phù hợp hỗ trợ kiểm tra, cộng tác; thụt dòng không bảo đảm cú pháp, còn ghi cứng làm giảm tính linh hoạt.

### Câu 5

Đúng hay sai: Trong RStudio, `%>%` thường được đặt ở cuối dòng có bước tiếp theo, còn dòng cuối không cần pipe.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi pipe nối với thao tác kế tiếp, nên đặt cuối dòng trước thao tác đó; thao tác cuối không chuyển đầu ra sang lệnh tiếp theo trong chuỗi.

### Câu 6

Từ R phiên bản 4.1, ký hiệu pipe gốc nào có vai trò tương tự `%>%`?

A. `+`  
B. `|>`  
C. `%%`  
D. `=>`  

**Đáp án:** B. **Giải thích:** `|>` là pipe gốc có từ R 4.1; `+` thường nối lớp trong ggplot2 và các ký hiệu còn lại không phải pipe gốc.

### Câu 7

Nêu hai cách mà việc trình bày mã theo từng bước có thể hỗ trợ bảo trì hoặc làm việc nhóm.

**Đáp án:** Các bước tuần tự giúp đồng đội hiểu quy trình và giúp người viết tìm bước gây lỗi dễ hơn. Cấu trúc rõ cũng cho phép thêm hoặc chỉnh sửa thao tác mà không phải viết lại toàn bộ mã.

## 12. Tóm tắt kiến thức
- `%>%` chuyển đầu ra của thao tác trước làm đầu vào cho thao tác sau.
- Hàm lồng đọc từ trong ra ngoài; pipe giúp đọc chuỗi xử lý theo thứ tự.
- Dùng `filter()`, `arrange()`, `group_by()` và `summarize()` theo mục tiêu phân tích, rồi kiểm tra từng bước.
- Đặt pipe cuối mỗi dòng còn bước tiếp theo; thụt dòng trong RStudio hỗ trợ nhận diện chuỗi nhưng không thay thế việc kiểm tra.
- Mã dễ đọc, có chú thích phù hợp và tránh ghi cứng sẽ dễ phối hợp, kiểm tra, duy trì và tái sử dụng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./05-on-tap-module-3.md) để củng cố thuật ngữ và tự kiểm tra kiến thức về gói R, tidyverse và pipe.
