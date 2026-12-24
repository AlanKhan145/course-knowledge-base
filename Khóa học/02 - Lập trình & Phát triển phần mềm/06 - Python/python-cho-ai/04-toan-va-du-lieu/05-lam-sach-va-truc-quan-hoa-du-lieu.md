---
id: "pyai--23"
title: "Làm sạch và trực quan hóa dữ liệu"
description: "Bạn sẽ kiểm tra chất lượng dữ liệu, chọn cách xử lý vấn đề phù hợp và tạo biểu đồ để diễn giải phân phối, quan hệ và xu hướng."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "lam-sach-du-lieu", "truc-quan-hoa"]
objectives:
  - "Giải thích vai trò của làm sạch dữ liệu trong quy trình phân tích và AI."
  - "Phát hiện kiểu dữ liệu không phù hợp, giá trị thiếu và bản ghi trùng trong DataFrame."
  - "So sánh và vận dụng cách xử lý chất lượng dữ liệu có lý do."
  - "Tạo và diễn giải biểu đồ phân phối, quan hệ và xu hướng bằng thống kê mô tả."
prerequisites:
  - "NumPy và Pandas cho xử lý dữ liệu"
assessment: true
---

# Làm sạch và trực quan hóa dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu thô có thể thiếu, sai kiểu hoặc lặp, khiến thống kê và mô hình AI đưa ra kết quả lệch. Bài này hướng dẫn kiểm tra, xử lý có lý do và dùng biểu đồ để nhìn ra cấu trúc dữ liệu.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một bảng dữ liệu có thể trông hợp lý nhưng vẫn chứa ô trống, giá trị sai kiểu và khách hàng bị ghi nhiều lần. Nếu đưa thẳng dữ liệu đó vào tính toán, kết quả trung bình, biểu đồ hoặc mô hình có thể gây hiểu nhầm. Trong module này, bài học nối kỹ năng thao tác NumPy và Pandas với việc chuẩn bị dữ liệu thực tế cho phân tích. Ta sẽ kiểm tra trước, sửa có căn cứ sau, rồi trực quan hóa để đặt câu hỏi tốt hơn.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của làm sạch dữ liệu trong quy trình phân tích và AI.
- [ ] Phát hiện kiểu dữ liệu không phù hợp, giá trị thiếu và bản ghi trùng trong DataFrame.
- [ ] So sánh và vận dụng cách xử lý chất lượng dữ liệu có lý do.
- [ ] Tạo và diễn giải biểu đồ phân phối, quan hệ và xu hướng bằng thống kê mô tả.

## 3. Kiến thức cần chuẩn bị
Bài trước là [NumPy và Pandas cho xử lý dữ liệu](./04-numpy-va-pandas-cho-xu-ly-du-lieu.md). Cần nhớ rằng **DataFrame** là bảng có hàng và cột, còn mỗi cột thường biểu diễn một biến. Các phép tính như trung bình và đếm chỉ có ý nghĩa khi kiểu dữ liệu và đơn vị được hiểu đúng.

## 4. Thử đoán trước
1. Nếu cột giá tiền đang là chuỗi ký tự, phép tính trung bình có đáng tin không?
2. Khi một giá trị bị thiếu, vì sao điền bằng trung bình đôi khi làm sai lệch dữ liệu?
3. Biểu đồ nào phù hợp để xem doanh thu thay đổi theo ngày?

## 5. Kiến thức cốt lõi

### 5.1. Vòng đời dữ liệu và mục tiêu làm sạch
**Data life cycle** (vòng đời dữ liệu) thường gồm thu thập, lưu trữ, chuẩn bị, phân tích hoặc huấn luyện, rồi sử dụng kết quả. Làm sạch là một phần của chuẩn bị; đây không phải thao tác trang trí bảng. Ta tìm lỗi có thể đổi ý nghĩa của phân tích: sai kiểu, thiếu giá trị, trùng bản ghi, đơn vị không nhất quán hoặc giá trị ngoài phạm vi hợp lý.

Quy trình thực hành có thể lặp lại: khám phá cấu trúc, xác định quy tắc, xử lý, kiểm tra lại và ghi nhận quyết định. Làm sạch không đồng nghĩa xóa mọi dữ liệu lạ. Một đơn hàng có số lượng cao bất thường có thể là lỗi nhập, nhưng cũng có thể là đơn bán sỉ thật.

### 5.2. Kiểm tra kiểu và giá trị
**Data type** (kiểu dữ liệu) cho biết cách diễn giải giá trị. Ngày tháng nên là kiểu ngày, số lượng nên là số, mã bưu chính có thể vẫn là chuỗi vì không dùng để tính toán. Trước khi đổi kiểu, hãy kiểm tra ký tự phân cách, dấu tiền tệ, khoảng trắng và các giá trị ngoại lệ.

Trong Pandas, `dtypes` cho biết kiểu cột, `isna()` đánh dấu giá trị thiếu và `describe()` tóm tắt cột số. Ví dụ minh họa: cột `gia` chứa `"120000"` và `"chưa rõ"` không thể chuyển toàn cột thành số một cách trực tiếp mà không quyết định xử lý giá trị chữ.

### 5.3. Giá trị thiếu và bản ghi trùng
**Missing value** (giá trị thiếu) biểu thị thông tin chưa có hoặc không được ghi nhận. Cần phân biệt thiếu ngẫu nhiên, thiếu do quy trình và thiếu có ý nghĩa. Xóa hàng phù hợp khi số lượng ít và hàng không thiết yếu; điền bằng trung vị có thể phù hợp với biến số lệch; điền nhãn như `"không xác định"` phù hợp với một số cột phân loại. Không có cách mặc định tốt cho mọi dữ liệu.

**Duplicate record** (bản ghi trùng) là hàng lặp theo tiêu chí xác định. Hai hàng giống toàn bộ cột có thể là ghi nhập đôi; hai dòng cùng mã đơn nhưng khác sản phẩm có thể là các mặt hàng hợp lệ. Chọn khóa kiểm tra trùng theo ý nghĩa nghiệp vụ trước khi xóa.

### 5.4. Chọn biểu đồ theo câu hỏi
**Data visualization** (trực quan hóa dữ liệu) biểu diễn dữ liệu bằng hình để phát hiện mẫu và truyền đạt kết quả. Biểu đồ histogram (tần suất theo khoảng) cho phân phối một biến số; scatter plot (phân tán) cho quan hệ giữa hai biến số; line chart (đường) cho xu hướng theo thứ tự thời gian. Bar chart (cột) hữu ích để so sánh nhóm.

| Câu hỏi | Biểu đồ gợi ý | Cần chú ý |
|---|---|---|
| Giá trị thường tập trung ở đâu? | Histogram | Khoảng chia có thể làm hình dạng trông khác |
| Hai biến số có đi cùng nhau? | Scatter plot | Quan hệ không chứng minh nguyên nhân |
| Đại lượng đổi ra sao theo thời gian? | Line chart | Trục thời gian cần đúng thứ tự |
| Nhóm nào cao hoặc thấp hơn? | Bar chart | Nhãn và đơn vị phải rõ |

### 5.5. Thống kê mô tả hỗ trợ diễn giải
**Descriptive statistics** (thống kê mô tả) tóm tắt dữ liệu quan sát, ví dụ số lượng, trung bình, trung vị, độ lệch chuẩn, giá trị nhỏ nhất và lớn nhất. Trung bình nhạy với giá trị cực đoan; trung vị thường bền hơn khi phân phối lệch. Thống kê không thay thế biểu đồ: hai tập dữ liệu có cùng trung bình vẫn có thể có phân phối rất khác.

Một biểu đồ nên có tiêu đề, tên trục và đơn vị. Mô tả cần nói điều dữ liệu cho thấy, phạm vi dữ liệu được quan sát và giới hạn suy luận. Quan sát tương quan không đủ để kết luận biến này gây ra biến kia.

### 5.6. Luồng làm việc
```mermaid
flowchart LR
A["Khám phá bảng"] --> B["Kiểm tra quy tắc"]
B --> C["Sửa kiểu và giá trị"]
C --> D["Kiểm tra lại"]
D --> E["Tóm tắt và vẽ biểu đồ"]
E --> F["Diễn giải có giới hạn"]
```

## 6. Giải thích chi tiết
Hãy bắt đầu bằng câu hỏi phân tích. Nếu muốn so sánh doanh thu theo ngày, cần ngày hợp lệ, doanh thu dạng số và quy tắc xử lý đơn bị hủy. Nếu mục tiêu là mô tả khách hàng, một hàng phải đại diện cho khách hàng hay giao dịch cần được xác định rõ. Cùng một bảng có thể cần cách làm sạch khác nhau cho hai mục tiêu.

Dùng kiểm tra nhanh trước khi sửa: số hàng và cột, kiểu cột, số thiếu từng cột, số hàng trùng và phạm vi giá trị. Sau mỗi biến đổi, kiểm tra lại để chắc rằng thao tác không vô tình xóa dữ liệu cần thiết. Nên giữ dữ liệu gốc riêng hoặc tạo bản sao trước khi sửa.

> [!TIP] Mẹo kiểm tra
> Hãy viết một câu quy tắc trước khi xử lý, chẳng hạn “mỗi mã giao dịch chỉ xuất hiện một lần”. Nếu dữ liệu vi phạm quy tắc, xem ví dụ cụ thể rồi mới loại bỏ.

> [!WARNING] Tránh điền máy móc
> Điền mọi ô số thiếu bằng trung bình có thể tạo ra nhiều giá trị giống nhau, làm giảm độ biến thiên và che giấu lý do dữ liệu bị thiếu. Nếu thiếu có ý nghĩa, giữ trạng thái thiếu hoặc thêm chỉ báo thiếu có thể phù hợp hơn.

> [!NOTE] Giới hạn biểu đồ
> Trục bị cắt, khoảng chia histogram và thang đo khác nhau có thể làm so sánh dễ sai. Ghi rõ đơn vị, phạm vi và số quan sát khi cần.

## 7. Ví dụ minh họa
Giả sử một cửa hàng có bảng giao dịch gồm `ma_don`, `ngay`, `doanh_thu` và `kenh`. Một số doanh thu đang là chuỗi, một ô ngày để trống, và mã đơn `D07` xuất hiện hai lần.

1. **Xác định ý nghĩa hàng.** Cửa hàng quy định mỗi hàng là một đơn, nên mã đơn lặp cần được kiểm tra. Nếu hai hàng có sản phẩm khác nhau nhưng cùng mã đơn, quy tắc “mỗi đơn một hàng” có thể sai; cần xác minh cấu trúc trước khi xóa.
2. **Kiểm tra kiểu và thiếu.** Xem kiểu cột và đếm giá trị thiếu. Chuyển `doanh_thu` sang số sau khi xử lý ký hiệu tiền hoặc chuỗi không hợp lệ. Ngày thiếu không thể tự suy ra chắc chắn từ các cột còn lại.
3. **Chọn cách xử lý.** Nếu xác nhận hai hàng `D07` là bản sao ghi nhập, giữ một hàng. Nếu không xác nhận được, đánh dấu để rà soát thay vì xóa. Với ngày thiếu, giữ thiếu khi thống kê doanh thu tổng không cần ngày; loại khỏi biểu đồ theo ngày và báo rõ số đơn bị loại khỏi phép tổng hợp đó.
4. **Tóm tắt và vẽ.** Tính tổng doanh thu theo ngày, sau đó dùng biểu đồ đường. Xem trung bình và trung vị doanh thu đơn để phát hiện phân phối lệch; nếu trung bình lớn hơn nhiều trung vị, một vài đơn lớn có thể kéo trung bình lên. Đây là dấu hiệu để kiểm tra, không phải kết luận nguyên nhân.

Pandas cho phép kiểm tra và xử lý có kiểm soát:
```python
import pandas as pd

ban_sao = df.copy()
print(ban_sao.dtypes)
print(ban_sao.isna().sum())
print(ban_sao.duplicated(subset=["ma_don"]).sum())

ban_sao["doanh_thu"] = pd.to_numeric(
    ban_sao["doanh_thu"], errors="coerce"
)
ban_sao["ngay"] = pd.to_datetime(ban_sao["ngay"], errors="coerce")
```
`errors="coerce"` chuyển giá trị không hợp lệ thành thiếu để ta nhìn thấy và quyết định tiếp. Nó không tự xác định giá trị đó nên bị xóa hay điền.

## 8. Thực hành
Có DataFrame `giao_dich` với cột `ma`, `ngay`, `so_luong`, `doanh_thu`, `kenh`. Hãy kiểm tra chất lượng và lập kế hoạch tạo biểu đồ xu hướng doanh thu theo ngày. Không tự bịa giá trị để thay ô thiếu.

- [ ] Kiểm tra kiểu dữ liệu và số ô thiếu của từng cột.
- [ ] Đếm hàng trùng theo `ma`, rồi nêu cách xác minh trước khi xóa.
- [ ] Chọn cách xử lý cho `doanh_thu` thiếu và giải thích lý do.
- [ ] Nêu phép tổng hợp theo ngày, loại biểu đồ, nhãn trục và giới hạn diễn giải.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Kiểm tra bằng `giao_dich.dtypes`, `giao_dich.isna().sum()` và `giao_dich.duplicated(subset=["ma"]).sum()`. Xác minh ý nghĩa của mã `ma` trước khi loại hàng; mã có thể lặp hợp lệ nếu là mã sản phẩm thay vì mã giao dịch. Với doanh thu thiếu, giữ thiếu và loại khỏi tổng theo ngày kèm số lượng bị loại thường an toàn hơn tự đoán doanh thu. Chuyển ngày và doanh thu về kiểu phù hợp, nhóm tổng doanh thu theo ngày, rồi vẽ biểu đồ đường với ngày ở trục ngang và doanh thu theo đơn vị phù hợp ở trục dọc. Biểu đồ mô tả các giao dịch có ngày và doanh thu hợp lệ, không chứng minh nguyên nhân biến động.

</details>

## 9. Những lỗi thường gặp
- **Nhầm giá trị thiếu với số 0** — số 0 là giá trị quan sát; thiếu nghĩa là chưa có dữ liệu.
- **Nhầm hàng trùng với hàng có vài cột giống nhau** — xác định khóa và ý nghĩa hàng trước khi xóa.
- **Nhầm tương quan với quan hệ nhân quả** — biểu đồ phân tán chỉ gợi ý hai biến cùng biến đổi.
- **Nhầm trung bình với giá trị điển hình** — phân phối lệch hoặc ngoại lệ có thể kéo trung bình xa trung vị.

## 10. Giải thích bằng lời của bạn
1. Vì sao cần kiểm tra kiểu dữ liệu trước khi tính thống kê?
2. Khi nào bạn sẽ xóa hàng thiếu, và khi nào sẽ giữ lại?
3. Quy tắc nào giúp xác định bản ghi trùng trong một bảng cụ thể?
4. Một biểu đồ đường cho biết điều gì, và không thể tự chứng minh điều gì?

## 11. Câu hỏi ôn tập

### Câu 1
Một cột doanh thu chứa chuỗi `"250000"` và được dùng để tính trung bình. Việc nào nên làm trước?

A. Đổi tên cột để Pandas tự nhận ra kiểu số  
B. Kiểm tra định dạng rồi chuyển các giá trị hợp lệ sang kiểu số  
C. Xóa toàn bộ hàng có doanh thu  
D. Vẽ biểu đồ cột để sửa kiểu dữ liệu  

**Đáp án:** B. **Giải thích:** cần kiểm tra định dạng và chuyển kiểu trước khi tính; đổi tên hay vẽ biểu đồ không sửa dữ liệu.

### Câu 2
Khi nào trung vị thường là lựa chọn tóm tắt vị trí phù hợp hơn trung bình?

A. Khi mọi giá trị đều bằng nhau  
B. Khi dữ liệu có đơn vị đo rõ ràng  
C. Khi dữ liệu lệch và có vài giá trị cực đoan  
D. Khi cần biểu diễn một chuỗi theo thời gian  

**Đáp án:** C. **Giải thích:** trung vị ít bị kéo bởi giá trị cực đoan hơn trung bình.

### Câu 3
Muốn xem phân phối của một cột số như số lượng sản phẩm mỗi đơn, biểu đồ nào phù hợp?

A. Histogram  
B. Biểu đồ đường theo ngày  
C. Sơ đồ luồng  
D. Biểu đồ tròn cho hai biến số  

**Đáp án:** A. **Giải thích:** histogram chia giá trị thành các khoảng để thể hiện tần suất.

### Câu 4
Muốn khám phá quan hệ giữa số phòng và giá nhà trong dữ liệu, lựa chọn nào phù hợp? (chọn nhiều)

A. Vẽ biểu đồ đường theo thứ tự tên khách hàng  
B. Chỉ xem giá trị lớn nhất của từng cột  
C. Dùng biểu đồ phân tán và mô tả mức độ đồng biến quan sát được  
D. Kiểm tra tương quan, đồng thời tránh kết luận quan hệ nhân quả chỉ từ tương quan  

**Đáp án:** C, D. **Giải thích:** biểu đồ phân tán và hệ số tương quan giúp mô tả quan hệ, nhưng không xác lập nguyên nhân.

### Câu 5
Đúng hay sai: Hai hàng cùng mã đơn chắc chắn là bản ghi trùng và phải xóa một hàng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** cần biết ý nghĩa hàng và khóa; một đơn có thể được lưu thành nhiều dòng mặt hàng hợp lệ.

### Câu 6
Cửa hàng muốn thể hiện tổng doanh thu thay đổi theo ngày. Nên chọn biểu đồ nào và cần lưu ý gì?

**Đáp án:** Biểu đồ đường phù hợp vì ngày có thứ tự tự nhiên. Cần sắp xếp ngày đúng thứ tự, ghi đơn vị doanh thu và nêu cách xử lý các giao dịch thiếu ngày.

### Câu 7
Vì sao không nên tự động điền mọi giá trị số thiếu bằng trung bình?

**Đáp án:** Cách điền đó có thể làm giảm độ biến thiên và che khuất lý do thiếu dữ liệu. Nên chọn cách xử lý dựa trên mục tiêu phân tích và cơ chế thiếu.

## 12. Tóm tắt kiến thức
- Làm sạch dữ liệu cần bắt đầu từ câu hỏi và quy tắc nghiệp vụ, không phải xóa mọi điểm bất thường.
- Kiểm tra kiểu, giá trị thiếu và hàng trùng; mỗi cách sửa cần có lý do và bước kiểm tra lại.
- Histogram mô tả phân phối, scatter plot khám phá quan hệ, line chart thể hiện xu hướng theo thời gian.
- Trung bình, trung vị và các thống kê mô tả bổ sung cho biểu đồ, nhưng không tự giải thích nguyên nhân.
- Ghi rõ phạm vi dữ liệu, đơn vị và giới hạn suy luận khi trình bày kết quả.

## 13. Tài liệu tham khảo
- Lập trình Python cho trí tuệ nhân tạo
- pandas: User Guide
- Matplotlib: pyplot documentation
- Thống kê mô tả

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Toán học và phân tích dữ liệu cho AI](./06-on-tap-toan-hoc-va-phan-tich-du-lieu-cho-ai.md) để hệ thống lại thống kê, Pandas, làm sạch và diễn giải dữ liệu trước khi bước sang các dự án AI.
