---
id: "gda-ask--14"
title: "Vai trò của bảng tính, hàm và công thức"
description: "Giải thích cách bảng tính, hàm và công thức hỗ trợ tổ chức, tính toán và phân tích dữ liệu trong công việc."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "ham-va-cong-thuc"]
objectives:
  - "Giải thích vai trò của bảng tính trong việc trả lời câu hỏi dựa trên dữ liệu."
  - "Phân biệt hàm có sẵn với công thức do người dùng tạo và nêu chức năng của các hàm phổ biến."
  - "Mô tả cách sắp xếp, lọc, tổng hợp và tính toán dữ liệu chi phí trong bảng tính."
  - "Vận dụng hàm và công thức để trả lời một câu hỏi phân tích đơn giản."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# Vai trò của bảng tính, hàm và công thức
> [!SUMMARY] Tóm tắt nhanh
> Bảng tính giúp nhà phân tích sắp xếp, kiểm tra, tính toán và trực quan hóa dữ liệu để trả lời câu hỏi. Hàm có sẵn và công thức do người dùng viết tự động hóa phép tính, giúp phân tích nhất quán hơn.

## 1. Tổng quan
Khi cần trả lời một câu hỏi dựa trên dữ liệu, nhiều người bắt đầu bằng bảng tính vì công cụ này cho phép lưu dữ liệu theo hàng và cột, đồng thời tính toán và trình bày kết quả tại cùng một nơi. Bảng tính hữu ích từ lúc xem xét dữ liệu đến lúc xây dựng bằng chứng cho một phát hiện. Bài này mở đầu Module 3, tập trung vào vai trò của bảng tính, cách phân biệt hàm với công thức và cách dùng chúng trong một tình huống công việc. Những thao tác lập kế hoạch, quản lý vòng đời và tư duy có cấu trúc sẽ được phát triển ở các bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của bảng tính trong việc trả lời câu hỏi dựa trên dữ liệu.
- [ ] Phân biệt hàm có sẵn với công thức do người dùng tạo và nêu chức năng của các hàm phổ biến.
- [ ] Mô tả cách sắp xếp, lọc, tổng hợp và tính toán dữ liệu chi phí trong bảng tính.
- [ ] Vận dụng hàm và công thức để trả lời một câu hỏi phân tích đơn giản.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-ra-quyet-dinh-dua-tren-du-lieu/07-on-tap-module-2.md). Hãy nhớ rằng phân tích dữ liệu dùng bằng chứng để hỗ trợ quyết định và có thể kết hợp dữ liệu định lượng với dữ liệu định tính. Bảng tính là một công cụ làm việc với dữ liệu, chứ không phải thay thế cho việc xác định câu hỏi cần trả lời.

## 4. Thử đoán trước
1. Vì sao bảng tính thường là một trong những công cụ đầu tiên được chọn khi cần trả lời câu hỏi bằng dữ liệu?
2. `=A1+B1` là hàm hay công thức? Vì sao?
3. Nếu muốn so sánh chi phí theo dự án và chỉ xem một khoảng thời gian, bạn sẽ cần những thao tác nào?

## 5. Kiến thức cốt lõi

### 5.1. Bảng tính hỗ trợ cả phân tích lẫn trình bày
**Spreadsheet** (bảng tính) là công cụ tổ chức dữ liệu trong các ô, thường được sắp thành hàng và cột. Nhà phân tích có thể xem và sắp xếp dữ liệu, thực hiện phép tính, lọc phần cần quan tâm, tạo bảng tổng hợp và làm biểu đồ. Vì vậy, bảng tính thường là lựa chọn đầu tiên khi bắt đầu trả lời câu hỏi dựa trên dữ liệu.

Bảng tính còn giúp **trực quan hóa dữ liệu** bằng biểu đồ, đồ thị để người đọc dễ nhận ra xu hướng hoặc khác biệt. Nó cũng hỗ trợ xây dựng bằng chứng: phép tính và cách nhóm dữ liệu có thể giúp kiểm tra một nhận định trước khi trình bày phát hiện. Một biểu đồ đẹp không tự chứng minh kết luận; dữ liệu và phép tính phía sau vẫn cần phù hợp với câu hỏi.

### 5.2. Toán học là một phần của phân tích, không phải rào cản
Toán học là phần cốt lõi của công việc phân tích dữ liệu, nhưng điều đó không có nghĩa mọi nhà phân tích đều phải yêu thích toán học chuyên sâu. Bảng tính làm nhiều phép tính trở nên dễ thực hiện hơn bằng cách tự động hóa những thao tác lặp lại. Người phân tích vẫn cần hiểu câu hỏi, chọn phép tính phù hợp và xem kết quả có hợp lý không.

### 5.3. Phân biệt hàm và công thức
**Function** (hàm) là công cụ được định nghĩa sẵn trong bảng tính để thực hiện một phép tính hoặc thao tác thường gặp. Người dùng cung cấp dữ liệu đầu vào, chẳng hạn một vùng ô, và hàm xử lý theo quy tắc đã có.

**Formula** (công thức) là biểu thức do người dùng nhập để tính toán dựa trên dữ liệu trong các ô. Trong phần lớn bảng tính phổ biến, công thức bắt đầu bằng dấu bằng. Ví dụ `=A1+B1` cộng giá trị hai ô; `=A1*B1` nhân chúng. Hàm cũng được gọi bên trong công thức, như `=SUM(B2:B8)`.

| Khía cạnh | Hàm | Công thức |
|---|---|---|
| Ai định nghĩa phép tính? | Bảng tính cung cấp sẵn | Người dùng tạo biểu thức |
| Ví dụ | `SUM(B2:B8)` | `=A1+B1` |
| Mục đích | Thực hiện thao tác phổ biến theo quy tắc có sẵn | Kết hợp ô, toán tử và có thể cả hàm để tính theo nhu cầu |

### 5.4. Một số hàm thường dùng
- `SUM`: tính tổng các giá trị trong vùng ô.
- `AVERAGE`: tính trung bình cộng các giá trị số trong vùng.
- `IF`: kiểm tra một điều kiện và trả về kết quả tương ứng với điều kiện đúng hoặc sai.
- `VLOOKUP`: tìm một giá trị trong cột đầu tiên của vùng dữ liệu rồi trả về giá trị tương ứng từ một cột khác trong cùng hàng.
- `COUNT`: đếm số ô chứa giá trị số. Hàm này không giống `COUNTA`, vốn đếm các ô không trống.

Tên hàm và dấu phân cách tham số có thể hiển thị khác nhau tùy ngôn ngữ hoặc ứng dụng. Khi dùng hàm tra cứu như `VLOOKUP`, cần biết cột tìm kiếm nằm ở đâu và chọn chế độ khớp phù hợp; nếu dữ liệu được sắp xếp hoặc cấu hình sai, kết quả có thể không phải giá trị mong muốn.

### 5.5. Chuỗi thao tác thường gặp
Trong công việc, bảng tính thường hỗ trợ các bước nối tiếp nhau. Có thể sắp xếp theo dự án, thời gian hoặc loại chi phí, rồi lọc để tập trung vào phần dữ liệu cần xem. Bảng tổng hợp giúp nhóm và tóm tắt nhiều dòng; các hàm và công thức hỗ trợ tính toán; biểu đồ trình bày kết quả để dễ diễn giải.

```mermaid
flowchart LR
A["Lấy dữ liệu chi phí"] --> B["Sắp xếp và lọc"]
B --> C["Tổng hợp theo nhóm"]
C --> D["Tính toán và kiểm tra"]
D --> E["Trình bày bằng biểu đồ"]
```

## 6. Giải thích chi tiết
Tự động hóa phép tính giúp giảm việc cộng nhẩm hoặc lặp lại cùng một phép tính cho từng dòng. Nếu vùng dữ liệu thay đổi, một công thức tham chiếu đến vùng đó thường cập nhật kết quả, nhờ vậy phân tích có thể được lặp lại nhất quán. Dù vậy, tự động hóa không đảm bảo kết quả đúng: nếu vùng chọn bỏ sót dòng, dữ liệu đầu vào sai hoặc công thức không đúng câu hỏi, kết quả vẫn sai.

Bảng tổng hợp (pivot table) là một cách tương tác để nhóm và tóm tắt dữ liệu theo các trường như dự án, thời gian hay loại chi phí. Ví dụ, thay vì đọc từng hóa đơn, người phân tích có thể xem tổng chi phí theo từng dự án. Bảng tổng hợp không sửa dữ liệu gốc, nhưng cách bố trí trường và phép tổng hợp ảnh hưởng đến điều người đọc nhìn thấy. Cần xác nhận đang cộng, đếm hay tính trung bình đúng theo mục tiêu.

> [!TIP] Kiểm tra đầu vào
> Trước khi tính, xác nhận mỗi cột có tiêu đề rõ, kiểu dữ liệu nhất quán và vùng ô bao gồm đủ các dòng cần phân tích. Thử kiểm tra một vài dòng bằng phép tính thủ công để phát hiện lỗi nhập liệu hoặc tham chiếu.

> [!WARNING] Coi chừng trung bình
> Trung bình có thể che khuất các giá trị rất cao hoặc rất thấp. Khi phân tích chi phí, hãy xem thêm tổng, số lượng dòng và phân bố theo nhóm nếu các con số trung bình không phản ánh đúng tình hình.

Hãy phân biệt sắp xếp với lọc. Sắp xếp đổi thứ tự hiển thị của các dòng theo tiêu chí; lọc ẩn tạm thời những dòng không thỏa điều kiện. Chẳng hạn, lọc ba tháng gần nhất giúp giới hạn phần đang xem nhưng không tự xóa các dòng ngoài khoảng thời gian đó. Trước khi kết luận, phải kiểm tra bộ lọc đang bật để không vô tình mô tả một phần dữ liệu như thể đó là toàn bộ.

Bảng tính hỗ trợ xây dựng bằng chứng bằng cách làm rõ dữ liệu nào được chọn và phép tính nào tạo ra kết quả. Tuy nhiên, bảng tính không tự xác định một câu hỏi tốt hay chứng minh nguyên nhân. Người phân tích cần đặt kết quả trong bối cảnh, kiểm tra chất lượng dữ liệu và trình bày giới hạn của phép đo.

## 7. Ví dụ minh họa
Một công ty xây dựng muốn biết dự án nào có tổng chi phí cao nhất trong ba tháng gần nhất. Tệp dữ liệu có các cột `Ngày`, `Dự án`, `Loại chi phí` và `Số tiền`.

1. **Lấy dữ liệu phù hợp.** Đưa dữ liệu chi phí từ nguồn của công ty vào bảng tính. Kiểm tra rằng ngày được nhận diện là ngày, số tiền là số và mỗi dòng đại diện cho một khoản chi. Việc này tránh trường hợp số tiền bị lưu như văn bản, khiến phép cộng bỏ qua giá trị.
2. **Sắp xếp hoặc nhóm theo tiêu chí cần thiết.** Có thể sắp xếp theo dự án hoặc loại chi phí để rà soát các dòng. Nếu cần so sánh tổng theo dự án, tạo bảng tổng hợp với `Dự án` làm hàng và tổng `Số tiền` làm giá trị. Khi đó các khoản của cùng dự án được cộng lại.
3. **Lọc theo thời gian.** Chỉ giữ các khoản thuộc ba tháng gần nhất theo mốc thời gian được yêu cầu. Xác nhận ngày bắt đầu và ngày kết thúc của khoảng lọc để tránh tính thừa hoặc thiếu tháng.
4. **Tính và kiểm tra.** Dùng tổng trong bảng tổng hợp hoặc hàm như `SUM` trên các dòng thích hợp. So sánh tổng các dự án với tổng toàn bộ phần dữ liệu đã lọc; nếu không khớp, kiểm tra vùng dữ liệu và bộ lọc.
5. **Trả lời và trình bày.** Dự án có tổng cao nhất trong kết quả đã lọc là câu trả lời cho câu hỏi này. Một biểu đồ cột có thể giúp so sánh các dự án. Nêu rõ kết quả chỉ bao gồm ba tháng được chọn, thay vì khái quát thành dự án tốn kém nhất mọi thời kỳ.

Các bước đó cho thấy bảng tính vừa tổ chức dữ liệu, vừa thực hiện phép tính, vừa hỗ trợ trình bày bằng chứng. Việc sắp xếp, lọc và tổng hợp phải phục vụ đúng câu hỏi, không phải chỉ để làm bảng trông gọn hơn.

## 8. Thực hành
Một bảng có các cột `Dự án`, `Loại chi phí` và `Số tiền`. Bạn cần xác định tổng chi phí theo dự án, lọc riêng một loại chi phí để kiểm tra, rồi trình bày kết quả so sánh. Hãy tự viết các bước và một công thức phù hợp.

- [ ] Nêu cách nhóm dữ liệu để có tổng theo dự án.
- [ ] Nêu cách giới hạn dữ liệu theo loại chi phí mà không xóa dòng gốc.
- [ ] Viết một công thức dùng `SUM` cho vùng số tiền minh họa `C2:C20`.
- [ ] Nêu một cách kiểm tra kết quả và một hình thức trực quan hóa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tạo bảng tổng hợp, đặt `Dự án` ở hàng và tổng `Số tiền` ở vùng giá trị. Lọc theo loại chi phí cần kiểm tra. Nếu muốn tính tổng toàn vùng minh họa, dùng `=SUM(C2:C20)`; nếu chỉ tính một nhóm sau lọc, hãy đảm bảo công thức hoặc bảng tổng hợp chỉ tính các dòng thỏa bộ lọc. Đối chiếu tổng các dự án với tổng chung của phần dữ liệu đã chọn. Dùng biểu đồ cột để so sánh tổng chi phí giữa các dự án.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hàm với công thức** — hàm là thao tác có sẵn như `SUM`; công thức là biểu thức do người dùng viết, có thể chứa hàm hoặc toán tử.
- **Nhầm sắp xếp với lọc** — sắp xếp đổi thứ tự dòng; lọc chỉ hiển thị những dòng thỏa điều kiện.
- **Nhầm bảng tổng hợp với biểu đồ** — bảng tổng hợp nhóm và tóm tắt dữ liệu; biểu đồ thể hiện dữ liệu trực quan.
- **Nhầm kết quả tính toán với bằng chứng đã được xác nhận** — kết quả chỉ đáng tin khi dữ liệu, phạm vi, phép tính và bối cảnh đều phù hợp.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn cho các gợi ý sau vào ghi chú cá nhân:
1. Vì sao bảng tính thường được chọn sớm khi cần trả lời câu hỏi bằng dữ liệu?
2. Hàm và công thức khác nhau ra sao? Hãy tự đặt một ví dụ.
3. Khi phân tích chi phí theo dự án và thời gian, sắp xếp, lọc và bảng tổng hợp đóng vai trò gì?
4. Bạn sẽ kiểm tra điều gì trước khi tin một kết quả tính toán?

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò phù hợp của bảng tính khi bắt đầu trả lời câu hỏi dựa trên dữ liệu là gì?

A. Chỉ lưu trữ dữ liệu mà không hỗ trợ phân tích  
B. Tổ chức, tính toán và hỗ trợ trình bày dữ liệu  
C. Tự quyết định câu hỏi kinh doanh thay cho nhóm  
D. Đảm bảo mọi phát hiện đều chính xác  

**Đáp án:** B. **Giải thích:** Bảng tính hỗ trợ tổ chức, tính toán và trực quan hóa. A quá hẹp; C và D gán cho công cụ khả năng thay thế phán đoán và kiểm tra của con người.

### Câu 2
Trong bảng tính, `=A1*B1` là gì?

A. Một bộ lọc  
B. Một bảng tổng hợp  
C. Một biểu đồ  
D. Một công thức nhân giá trị hai ô  

**Đáp án:** D. **Giải thích:** D là biểu thức người dùng nhập để nhân hai ô. A, B và C là các công cụ hoặc thành phần khác, không phải biểu thức này.

### Câu 3
Hàm nào được dùng phổ biến để tính trung bình cộng của các giá trị số trong một vùng?

A. `AVERAGE`  
B. `VLOOKUP`  
C. `IF`  
D. `COUNT`  

**Đáp án:** A. **Giải thích:** `AVERAGE` tính trung bình cộng. `VLOOKUP` tra cứu; `IF` kiểm tra điều kiện; `COUNT` đếm ô chứa số.

### Câu 4
(chọn nhiều) Những việc nào bảng tính có thể hỗ trợ trong phân tích chi phí?

A. Lọc dữ liệu theo khoảng thời gian  
B. Tự xác định nguyên nhân khiến một dự án tốn kém  
C. Tạo bảng tổng hợp theo dự án  
D. Tạo biểu đồ để so sánh kết quả  

**Đáp án:** A, C, D. **Giải thích:** Có thể lọc, tổng hợp và trực quan hóa dữ liệu. B không đúng vì bảng tính không tự xác định quan hệ nhân quả.

### Câu 5
Đúng hay sai: lọc dữ liệu theo ba tháng gần nhất đồng nghĩa với xóa các dòng thuộc thời gian khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lọc giới hạn những dòng đang hiển thị; thông thường nó không xóa dữ liệu gốc. A nhầm lọc với xóa.

### Câu 6
Một nhà phân tích muốn cộng các khoản tiền từ ô C2 đến C20 bằng hàm có sẵn. Biểu thức nào phù hợp?

A. `=AVERAGE(C2:C20)`  
B. `=COUNT(C2:C20)`  
C. `=SUM(C2:C20)`  
D. `=IF(C2:C20)`  

**Đáp án:** C. **Giải thích:** `SUM` cộng các giá trị trong vùng. `AVERAGE` tính trung bình; `COUNT` đếm ô số; `IF` cần một điều kiện và kết quả tương ứng.

### Câu 7
Nêu ngắn gọn cách dùng bảng tính để xác định dự án có tổng chi phí cao nhất trong một khoảng thời gian đã chọn.

**Đáp án:** Lọc dữ liệu theo khoảng thời gian, nhóm hoặc tạo bảng tổng hợp theo dự án để cộng số tiền, kiểm tra phạm vi và phép tính, rồi so sánh các tổng. Có thể dùng biểu đồ cột để trình bày kết quả.

## 12. Tóm tắt kiến thức
- Bảng tính thường là công cụ đầu tiên để tổ chức, xem xét và phân tích dữ liệu.
- Biểu đồ giúp trực quan hóa; bảng và phép tính giúp xây dựng bằng chứng cho phát hiện.
- Toán học là phần cốt lõi của phân tích, còn hàm và công thức giúp tự động hóa phép tính.
- Hàm được định nghĩa sẵn; công thức do người dùng nhập và có thể kết hợp hàm với toán tử.
- Sắp xếp, lọc, bảng tổng hợp, tính toán và kiểm tra cùng hỗ trợ trả lời câu hỏi chi phí.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 2: Ask Questions to Make Data-Driven Decisions.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Lập kế hoạch và quản lý vòng đời của bảng tính](./02-lap-ke-hoach-va-quan-ly-bang-tinh.md) để biết cách chuẩn bị và quản lý bảng tính xuyên suốt quá trình sử dụng.
