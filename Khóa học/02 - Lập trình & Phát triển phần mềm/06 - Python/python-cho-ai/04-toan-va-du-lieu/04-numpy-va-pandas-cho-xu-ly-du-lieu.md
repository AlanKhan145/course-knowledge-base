---
id: "pyai--22"
title: "NumPy và Pandas cho xử lý dữ liệu"
description: "Bạn sẽ thao tác mảng NumPy và bảng Pandas để lọc, tổng hợp và chuẩn bị dữ liệu cho AI."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tao", "numpy", "pandas"]
objectives:
  - "Giải thích vai trò của NumPy và Pandas."
  - "Vận dụng shape, dtype, slicing, broadcasting và vector hóa."
  - "Tạo, lọc, sắp xếp, nhóm và ghép DataFrame."
  - "Xử lý giá trị thiếu theo mục tiêu phân tích."
prerequisites:
  - "Thống kê mô tả, IQR, Bayes, phân phối, softmax và chuỗi Markov"
assessment: true
---

# NumPy và Pandas cho xử lý dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp biểu diễn, tính toán, lọc và tổng hợp dữ liệu bằng NumPy và Pandas. Đây là bước chuẩn bị trước khi làm sạch dữ liệu và đưa dữ liệu vào quy trình AI.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Dữ liệu cho AI thường bắt đầu dưới dạng bảng, chẳng hạn mỗi hàng là một giao dịch và mỗi cột là một đặc trưng. Python có thể xử lý từng giá trị bằng vòng lặp, nhưng các phép tính trở nên dài và khó kiểm tra khi dữ liệu tăng. NumPy cung cấp mảng nhiều chiều và phép tính số; Pandas bổ sung cấu trúc bảng có nhãn hàng, cột. Bài này nối toán và thống kê với thao tác dữ liệu thực tế, trước bài làm sạch và trực quan hóa dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của NumPy và Pandas.
- [ ] Vận dụng shape, dtype, slicing, broadcasting và vector hóa.
- [ ] Tạo, lọc, sắp xếp, nhóm và ghép DataFrame.
- [ ] Xử lý giá trị thiếu theo mục tiêu phân tích.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Thống kê mô tả, IQR, Bayes, phân phối, softmax và chuỗi Markov](./03-thong-ke-mo-ta-iqr-bayes-phan-phoi-softmax-va-chuoi.md). Một hàng thường biểu diễn một quan sát, một cột biểu diễn một biến. Khi tính trung bình, cần biết cột nào được tổng hợp và giá trị thiếu được xử lý ra sao.

## 4. Thử đoán trước

1. Khi cộng một mảng với số đơn lẻ, NumPy có thể cộng số đó vào từng phần tử không?
2. Muốn biết doanh thu trung bình từng khu vực, nên nhóm theo cột nào?
3. Hai bảng cùng có mã khách hàng thì dựa vào cột nào để ghép?

## 5. Kiến thức cốt lõi

### 5.1. NumPy và Pandas

**NumPy** (Numerical Python, thư viện tính toán số) làm việc với **array** (mảng) nhiều chiều. Mảng phù hợp với dữ liệu số đồng nhất, như ma trận đặc trưng. **Pandas** (thư viện phân tích dữ liệu dạng bảng) cung cấp **Series** (dãy có nhãn) và **DataFrame** (bảng hai chiều có nhãn hàng, cột). DataFrame thuận tiện khi dữ liệu có tên cột, nhiều kiểu giá trị, hoặc cần ghép và tổng hợp.

| Công cụ | Cấu trúc chính | Phù hợp khi |
|---|---|---|
| NumPy | Mảng nhiều chiều | Tính toán số, vector và ma trận |
| Pandas | Series và DataFrame | Lọc bảng, nhóm và ghép dữ liệu |

### 5.2. Mảng, shape và dtype

**shape** (kích thước theo từng chiều) cho biết số phần tử ở mỗi chiều. **dtype** (kiểu dữ liệu phần tử) cho biết mảng lưu số nguyên, số thực hay kiểu khác. Mảng hai hàng ba cột có shape là (2, 3). Nếu mỗi hàng biểu diễn khách hàng, mỗi cột có thể là một đặc trưng.

```python
import numpy as np

x = np.array([[10, 20, 30], [40, 50, 60]])
print(x.shape)
print(x.dtype)
```

Mảng NumPy thường có một kiểu dữ liệu thống nhất. Khi trộn số nguyên và số thực, NumPy có thể chuyển kiểu để các phần tử cùng biểu diễn được. Kiểm tra dtype giúp tránh bất ngờ khi độ chính xác hoặc phép tính số học quan trọng.

### 5.3. Slicing, broadcasting và vector hóa

**Slicing** (cắt lát) chọn một vùng mảng bằng chỉ số và khoảng chỉ số. Biểu thức x[:, 1:] chọn mọi hàng và các cột từ vị trí thứ hai đến hết. Chỉ số bắt đầu từ 0; vị trí kết thúc không được lấy.

**Broadcasting** (mở rộng kích thước khi tính) cho phép phép toán giữa các mảng có chiều tương thích. Cộng số đơn lẻ vào mảng sẽ cộng số đó vào từng phần tử. **Vectorization** (tính toán vector hóa) là viết phép tính trên cả mảng thay vì lặp qua từng phần tử.

```python
gia = np.array([100, 200, 300])
sau_thue = gia * 1.1
mat_do = np.array([[1, 2, 3], [4, 5, 6]])
cot_sau = mat_do[:, 1:]
```

Không phải mọi shape đều tương thích. Khi so từ chiều cuối cùng, mỗi cặp chiều phải bằng nhau hoặc một chiều bằng 1. Nếu không, NumPy báo lỗi thay vì đoán ý định.

### 5.4. Tạo, chọn, lọc và sắp xếp bảng

Có thể tạo DataFrame từ từ điển: khóa là tên cột, các dãy giá trị có cùng độ dài. Chọn cột bằng tên cột; lọc hàng bằng điều kiện Boolean. **Sorting** (sắp xếp) đưa hàng lên trước hoặc sau theo một hay nhiều cột. Các thao tác này giúp lấy đúng phần dữ liệu cần phân tích.

### 5.5. Groupby và merge

**Groupby** (gom nhóm) chia bảng theo giá trị một hay nhiều cột rồi áp dụng phép tổng hợp, chẳng hạn doanh thu trung bình theo khu vực. **Merge** (ghép bảng) nối dòng dựa trên khóa chung, chẳng hạn bổ sung khu vực vào bảng giao dịch bằng mã khách hàng. Khóa lặp ở cả hai bảng có thể khiến số dòng tăng sau khi ghép.

### 5.6. Giá trị thiếu

Giá trị thiếu nghĩa là chưa được ghi nhận, không đồng nghĩa với số 0. Pandas có thể biểu diễn chúng bằng NaN hoặc dạng thiếu tương ứng. isna giúp kiểm tra; dropna loại hàng hoặc cột thiếu; fillna thay giá trị thiếu. Chọn cách xử lý tùy mục tiêu: thay thiếu bằng 0 có thể làm sai trung bình hoặc khiến mô hình hiểu rằng quan sát thực sự bằng 0.

## 6. Giải thích chi tiết

NumPy và Pandas bổ trợ nhau. NumPy hữu ích khi các cột đã chuyển thành số và cần tính toán đồng loạt. Pandas giữ tên cột và chỉ số, giúp thao tác theo ý nghĩa dễ đọc hơn. Có thể dùng Pandas để lọc và chuẩn bị dữ liệu, rồi dùng NumPy khi cần tính trên mảng; không phải chuyển đổi sớm nếu thao tác bảng đã rõ.

> [!TIP] Kiểm tra shape
> Trước phép toán, xem shape các mảng. Nếu một mảng có shape (n, 1) còn mảng kia là (n,), broadcasting có thể tạo kết quả (n, n) ngoài ý muốn thay vì tính từng cặp.

Khi lọc nhiều điều kiện trên Series, đặt mỗi điều kiện trong ngoặc rồi dùng toán tử & hoặc |. Không dùng and cho cả Series vì Python cần một giá trị đúng hoặc sai duy nhất. Ví dụ df[(df["so_don"] > 0) & (df["kenh"] == "web")] giữ các hàng thỏa cả hai điều kiện.

Khi nhóm, chọn rõ phép tổng hợp như mean, sum hoặc count. Đếm hàng khác với đếm giá trị không thiếu trong một cột. Sau khi merge, kiểm tra số dòng và khóa không khớp. Tham số indicator=True có thể ghi nhãn hàng khớp ở bảng trái, bảng phải hay cả hai.

> [!WARNING] Không xóa vội
> Xóa mọi hàng thiếu có thể làm mất nhiều quan sát hoặc gây thiên lệch nếu việc thiếu có quy luật. Hãy xác định cột thiếu và tác động của quyết định trước khi tiếp tục.

Nếu thiếu ở cột không cần cho phân tích, có thể bỏ cột. Nếu số hàng thiếu ít và biến thiết yếu, bỏ hàng có thể phù hợp. Với dữ liệu số, thay bằng trung vị thường ít nhạy với ngoại lệ hơn thay bằng trung bình, nhưng vẫn làm mất dấu hiệu dữ liệu từng thiếu. Bài tiếp theo xem xét sâu hơn việc làm sạch và trực quan hóa.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn tính doanh thu trung bình từng khu vực, chỉ dùng giao dịch có doanh thu được ghi nhận:

```python
import pandas as pd

df = pd.DataFrame({
    "khu_vuc": ["Bắc", "Nam", "Bắc", "Nam"],
    "doanh_thu": [120, 80, None, 100],
})

co_du_lieu = df.dropna(subset=["doanh_thu"])
trung_binh = co_du_lieu.groupby("khu_vuc")["doanh_thu"].mean()
```

Đầu tiên, DataFrame có hai cột; None biểu thị doanh thu chưa ghi nhận, không phải doanh thu bằng 0. Tiếp theo, dropna loại hàng thiếu ở cột đang xét. Cuối cùng, groupby chia giao dịch theo khu vực, chọn doanh thu rồi tính trung bình.

Tính tay, nhóm Bắc còn giá trị 120 nên trung bình là 120. Nhóm Nam có 80 và 100 nên trung bình là 90. Đây là kết quả tính từ dữ liệu minh họa. Nếu thay giá trị thiếu bằng 0, trung bình nhóm Bắc sẽ giảm dù ta không biết giao dịch đó có doanh thu bằng 0 hay không.

## 8. Thực hành

Tạo DataFrame có cột ma_khach_hang, kenh, so_don bằng giá trị tự chọn. Đặt một giá trị thiếu ở so_don. Giữ hàng có số đơn được ghi nhận, lọc số đơn lớn hơn 0, sắp xếp giảm dần theo số đơn, rồi tính trung bình theo kênh. Tạo bảng mã khách hàng và khu vực, sau đó ghép hai bảng bằng mã khách hàng.

- [ ] Tạo hai DataFrame có cột đặt tên rõ.
- [ ] Lọc bằng điều kiện thay vì sửa từng hàng bằng tay.
- [ ] Nhóm theo kenh và tính trung bình.
- [ ] Ghép theo ma_khach_hang và kiểm tra kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import pandas as pd

don_hang = pd.DataFrame({
    "ma_khach_hang": ["K1", "K2", "K3"],
    "kenh": ["web", "cua_hang", "web"],
    "so_don": [2, None, 4],
})
khu_vuc = pd.DataFrame({
    "ma_khach_hang": ["K1", "K2", "K3"],
    "khu_vuc": ["Bắc", "Nam", "Bắc"],
})

co_so_don = don_hang.dropna(subset=["so_don"])
loc = co_so_don[co_so_don["so_don"] > 0]
sap_xep = loc.sort_values("so_don", ascending=False)
trung_binh = co_so_don.groupby("kenh")["so_don"].mean()
ket_qua = don_hang.merge(khu_vuc, on="ma_khach_hang", how="left")
```

dropna bỏ hàng thiếu ở cột số đơn. Điều kiện tiếp theo giữ số đơn dương; sort_values sắp từ lớn đến nhỏ. groupby tính trung bình mỗi kênh. merge kiểu left giữ dòng đơn hàng và bổ sung khu vực nếu khóa khớp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm shape với số phần tử** — shape ghi kích thước từng chiều; tổng phần tử là tích các kích thước.
- **Nhầm lát cắt có lấy điểm cuối** — điểm kết thúc của lát cắt Python không được bao gồm.
- **Nhầm giá trị thiếu với số 0** — thiếu là chưa biết hoặc chưa ghi; 0 là giá trị cụ thể.
- **Nhầm groupby với merge** — groupby tổng hợp trong nhóm; merge nối bảng theo khóa.

## 10. Giải thích bằng lời của bạn

1. NumPy và Pandas khác nhau thế nào về cấu trúc và mục đích?
2. Shape và dtype giúp phát hiện vấn đề gì trước khi tính?
3. Broadcasting và vector hóa giúp viết phép tính mảng ra sao?
4. Khi nào bạn loại, thay thế hoặc giữ giá trị thiếu?

## 11. Câu hỏi ôn tập

### Câu 1

Mảng NumPy có shape (3, 2) mô tả điều gì?

A. Ba hàng và hai cột  
B. Hai hàng và ba cột  
C. Có ba phần tử tổng cộng  
D. Mảng chỉ có một chiều  

**Đáp án:** A. **Giải thích:** Shape liệt kê kích thước theo thứ tự từng chiều; mảng có ba hàng và hai cột.

### Câu 2

Biểu thức x[:, 1:] trên mảng hai chiều có ba cột chọn phần nào?

A. Hàng thứ hai  
B. Mọi hàng, từ cột thứ hai đến hết  
C. Mọi cột trừ cột thứ hai  
D. Cột đầu tiên của mọi hàng  

**Đáp án:** B. **Giải thích:** Dấu hai chấm đầu chọn mọi hàng; 1: lấy từ chỉ số cột 1 đến hết.

### Câu 3

Cách nào tính trung bình doanh_thu theo khu_vuc bằng Pandas?

A. df.sort_values("khu_vuc")["doanh_thu"]  
B. df.merge("khu_vuc")["doanh_thu"]  
C. df.groupby("khu_vuc")["doanh_thu"].mean()  
D. df["khu_vuc"].fillna("doanh_thu")  

**Đáp án:** C. **Giải thích:** groupby tạo nhóm theo khu vực, sau đó chọn doanh thu và tính trung bình.

### Câu 4

Khi ghép hai bảng theo mã khách hàng có thể lặp ở hai phía, điều gì cần kiểm tra?

A. Tên biến import trong chương trình  
B. Thứ tự khai báo các thư viện  
C. Kiểu dấu ngoặc trong biểu thức  
D. Số dòng sau ghép vì khóa trùng có thể làm tăng dòng  

**Đáp án:** D. **Giải thích:** Một khóa lặp ở cả hai bảng có thể tạo nhiều cặp khớp, làm kết quả có thêm dòng.

### Câu 5

Chọn các nhận định đúng về NumPy và Pandas (chọn nhiều).

A. dtype cho biết kiểu dữ liệu phần tử trong mảng NumPy.  
B. Giá trị thiếu luôn thay bằng 0 mà không ảnh hưởng phân tích.  
C. sort_values có thể sắp DataFrame theo một cột.  
D. Broadcasting chỉ hoạt động nếu mọi shape giống hệt nhau.  

**Đáp án:** A, C. **Giải thích:** dtype mô tả kiểu phần tử và sort_values sắp theo cột. Thay thiếu bằng 0 cần cân nhắc; broadcasting chấp nhận chiều tương thích chứ không chỉ shape giống hệt.

### Câu 6

Đúng hay sai: Giá trị thiếu trong cột doanh thu luôn tương đương với doanh thu bằng 0.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thiếu nghĩa là chưa ghi nhận giá trị, còn 0 là giá trị cụ thể.

### Câu 7

Vì sao cần kiểm tra shape trước khi áp dụng broadcasting cho hai mảng?

**Đáp án:** Kiểm tra shape giúp xác nhận các chiều tương thích và phát hiện trường hợp kết quả có kích thước ngoài ý muốn. Khi cần tính từng cặp, hai mảng cần được tổ chức phù hợp trước phép toán.

## 12. Tóm tắt kiến thức

- NumPy cung cấp mảng nhiều chiều để tính toán; Pandas cung cấp Series và DataFrame có nhãn.
- Shape mô tả kích thước từng chiều, dtype mô tả kiểu phần tử.
- Slicing chọn vùng; broadcasting cho phép phép toán giữa chiều tương thích; vector hóa áp dụng phép tính trên mảng.
- Pandas hỗ trợ chọn, lọc, sắp xếp, groupby tổng hợp và merge ghép theo khóa.
- Giá trị thiếu cần được phát hiện và xử lý theo mục tiêu, không tự động coi là số 0.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- NumPy User Guide
- pandas User Guide
- NumPy Broadcasting
- pandas DataFrame

## 14. Bài học tiếp theo

Học [Làm sạch và trực quan hóa dữ liệu](./05-lam-sach-va-truc-quan-hoa-du-lieu.md) để xử lý dữ liệu chưa nhất quán và trình bày các mẫu hình bằng biểu đồ.
