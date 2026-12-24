---
id: "pyai--04"
title: "Mảng và ma trận: tạo dữ liệu, thao tác và giải hệ tuyến tính"
description: "Tạo và thao tác với mảng số, xử lý mảng khác kích thước, rồi dùng ma trận để biểu diễn và giải hệ tuyến tính."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "numpy", "ma-tran"]
objectives:
  - "Phân biệt danh sách Python với mảng số nhiều chiều."
  - "Tạo mảng theo khoảng, ghép mảng khác kích thước và xử lý phần tử thiếu."
  - "Biểu diễn ma trận và vận dụng phép giải hệ tuyến tính bằng NumPy."
  - "Đếm phần tử phân biệt và chuẩn hóa cách viết hoa tên trong danh sách."
prerequisites:
  - "Từ điển, tập hợp và tuple"
assessment: true
---

# Mảng và ma trận: tạo dữ liệu, thao tác và giải hệ tuyến tính
> [!SUMMARY] Tóm tắt nhanh
> Bài này chuyển từ danh sách linh hoạt sang mảng số có cấu trúc để tính toán theo phần tử và theo hàng, cột. Bạn sẽ tạo dữ liệu, ghép các mảng, xử lý ô thiếu và dùng ma trận để giải một hệ phương trình nhỏ.

## 1. Tổng quan
Danh sách Python thích hợp để gom nhiều giá trị, kể cả các giá trị khác kiểu. Khi dữ liệu là số và cần phép tính đồng nhất, mảng thường thuận tiện hơn. Ma trận là cách sắp xếp số theo hàng và cột, hữu ích khi biểu diễn bảng đặc trưng hoặc hệ phương trình. Bài này nối các cấu trúc dữ liệu cơ bản với việc xử lý dữ liệu có quy tắc; ở bài tiếp theo sẽ chuyển sang DataFrame, cấu trúc bảng có nhãn.

## 2. Mục tiêu học tập
- [ ] Phân biệt danh sách Python với mảng số nhiều chiều.
- [ ] Tạo mảng theo khoảng, ghép mảng khác kích thước và xử lý phần tử thiếu.
- [ ] Biểu diễn ma trận và vận dụng phép giải hệ tuyến tính bằng NumPy.
- [ ] Đếm phần tử phân biệt và chuẩn hóa cách viết hoa tên trong danh sách.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ cách lưu dãy có thứ tự và truy cập phần tử trong [Từ điển, tập hợp và tuple](./03-tu-dien-tap-hop-va-tuple.md). Chỉ số Python bắt đầu từ 0; một danh sách có thể chứa nhiều kiểu dữ liệu. Bài này dùng thư viện NumPy, thường đã có trong môi trường học dữ liệu; nếu chưa có, có thể cần cài đặt thư viện trước khi chạy ví dụ.

## 4. Thử đoán trước
1. Danh sách `[2, "hai"]` hợp lệ không, và mảng số có nên chứa hai kiểu đó không?
2. Muốn tạo các số cách nhau 0,5 từ 0 đến 10, nên dùng khoảng hay nhập tay từng số?
3. Nếu hai hàng dữ liệu dài khác nhau, nên coi ô trống là 0 hay giữ dấu hiệu thiếu?

## 5. Kiến thức cốt lõi

### 5.1. Danh sách và mảng
**List** (danh sách) là kiểu dữ liệu linh hoạt của Python: viết các phần tử cách nhau bằng dấu phẩy trong ngoặc vuông, và các phần tử không cần cùng kiểu. **Array** (mảng) là vùng dữ liệu có cấu trúc để thao tác trên nhiều giá trị cùng lúc; với NumPy, các phần tử thường có cùng kiểu số.

| Đặc điểm | Danh sách Python | Mảng NumPy |
|---|---|---|
| Kiểu phần tử | Có thể khác nhau | Thường thống nhất một kiểu |
| Phép cộng | Nối hai danh sách | Cộng theo từng vị trí |
| Số chiều | Có thể lồng danh sách | Có thuộc tính hình dạng rõ ràng |
| Dùng phù hợp | Dữ liệu linh hoạt, ít tính toán số | Tính toán số theo phần tử và ma trận |

Ví dụ, `[1, 2] + [3]` tạo danh sách `[1, 2, 3]`; với mảng NumPy, phép cộng `[1, 2] + [3, 4]` theo vị trí tạo `[4, 6]`.

### 5.2. Tạo dãy và kiểm tra hình dạng
**NumPy** là thư viện Python phổ biến cho tính toán mảng. `np.arange(start, stop, step)` tạo dãy cách đều, lấy điểm bắt đầu nhưng không lấy điểm kết thúc. Vì vậy để có các số từ 0 đến 10 với khoảng cách 0,5, có thể đặt điểm dừng là 10,5. Với bước thập phân, sai số biểu diễn số thực có thể khiến việc so sánh bằng tuyệt đối không phù hợp.

`ndarray` có `shape` cho biết kích thước từng chiều, `ndim` cho biết số chiều. Mảng hai chiều có dạng (số hàng, số cột). Chẳng hạn shape (2, 3) nghĩa là hai hàng và ba cột.

### 5.3. Ma trận và phép toán
**Matrix** (ma trận) là mảng hai chiều hình chữ nhật. Phép cộng hai ma trận cộng các phần tử cùng vị trí; phép nhân ma trận ghép hàng với cột, nên số cột ma trận bên trái phải bằng số hàng ma trận bên phải. Với NumPy, `A @ B` là nhân ma trận, còn `A * B` là nhân từng phần tử khi hình dạng phù hợp.

Một hệ hai phương trình có thể viết $A\mathbf{x}=\mathbf{b}$, trong đó $A$ chứa hệ số, $\mathbf{x}$ là các ẩn cần tìm và $\mathbf{b}$ chứa kết quả. Khi ma trận hệ số vuông và hệ có nghiệm duy nhất, `np.linalg.solve(A, b)` tìm nghiệm trực tiếp.

### 5.4. Ghép dữ liệu có kích thước khác nhau
**Stacking** (ghép mảng) xếp các mảng theo một trục. Ghép theo hàng đòi hỏi số cột bằng nhau; ghép theo cột đòi hỏi số hàng bằng nhau. Nếu hai mảng có số cột khác nhau, có thể thêm các số 0 vào hàng ngắn hơn trước khi ghép. Tuy nhiên, 0 có thể là giá trị đo thật, nên trong dữ liệu thực cần cân nhắc dùng giá trị thiếu hoặc cột đánh dấu thay vì tự động thay bằng 0.

Sơ đồ thao tác:

```mermaid
flowchart LR
    A["Tạo từng mảng"] --> B["Kiểm tra shape"]
    B --> C["Bổ sung ô thiếu"]
    C --> D["Ghép theo trục"]
    D --> E["Kiểm tra kết quả"]
```

## 6. Giải thích chi tiết
Mảng giúp viết phép tính trên cả dãy thay vì lặp thủ công qua từng phần tử. Điều đó làm mã gọn và rõ ý hơn; NumPy cũng cung cấp các phép toán tuyến tính đã được tối ưu. Dù vậy, cần hiểu phép toán đang thực hiện theo từng phần tử hay theo ma trận, vì hai phép này có ý nghĩa khác nhau.

Đếm phần tử phân biệt trong một danh sách có thể dùng `len(set(ds))), nếu các phần tử có thể đưa vào tập hợp. Với dữ liệu số NumPy, `np.unique(mang).size` trả về số giá trị duy nhất. Tập hợp không giữ thứ tự như danh sách; nếu cần danh sách duy nhất nhưng vẫn theo thứ tự xuất hiện, có thể duyệt và theo dõi phần tử đã gặp.

Chuẩn hóa tên có thể dùng phương thức chuỗi `title()`: ký tự đầu mỗi từ thành chữ hoa, phần còn lại thành chữ thường. Với tên riêng có quy tắc viết đặc biệt, cách này không luôn đúng; dữ liệu cần quy tắc nghiệp vụ riêng thì nên kiểm tra trước khi sửa hàng loạt.

> [!TIP] Kiểm tra hình dạng
> Trước khi ghép hoặc nhân ma trận, in hoặc xem `shape` của từng mảng. Một hàng lệch cột thường là nguyên nhân trực tiếp của lỗi kích thước.

> [!WARNING] Giá trị thay thế
> Điền 0 cho phần tử thiếu chỉ hợp lý nếu 0 mang ý nghĩa phù hợp với bài toán. Với dữ liệu đo lường, số 0 có thể khiến trung bình, tổng hoặc mô hình bị lệch.

> [!NOTE] Điều kiện giải
> `np.linalg.solve` yêu cầu ma trận hệ số vuông và không suy biến để có nghiệm duy nhất. Nếu các phương trình mâu thuẫn hoặc phụ thuộc tuyến tính, cần phân tích hệ thay vì giả định luôn có nghiệm duy nhất.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích lưu hai dãy đặc trưng: hàng thứ nhất có ba phép đo, hàng thứ hai mới có hai phép đo. Ta muốn tạo dãy từ 0 đến 10 bước 0,5, đệm ô thiếu bằng 0, ghép thành ma trận và giải hệ $2x+y=5$, $x-y=1$.

Bước 1: tạo dãy bằng `np.arange(0, 10.5, 0.5)`. Điểm dừng 10,5 giúp bao gồm 10 vì đầu mút của `arange` không được lấy.

Bước 2: thêm 0 vào hàng ngắn để hai hàng có cùng số cột. Lý do là ghép theo trục hàng chỉ thực hiện được khi số cột bằng nhau.

Bước 3: viết hệ số của hệ phương trình thành ma trận $A$ và vế phải thành vector $b$. Tính tay, từ phương trình thứ hai có $x=1+y$; thay vào phương trình thứ nhất được $2+3y=5$, nên $y=1$ và $x=2$.

```python
import numpy as np

day = np.arange(0, 10.5, 0.5)
hang_1 = np.array([4, 7, 9], dtype=float)
hang_2 = np.array([3, 5], dtype=float)
hang_2 = np.pad(hang_2, (0, 1), constant_values=0)
ma_tran = np.vstack([hang_1, hang_2])

A = np.array([[2, 1], [1, -1]], dtype=float)
b = np.array([5, 1], dtype=float)
nghiem = np.linalg.solve(A, b)

print(day)
print(ma_tran)
print(nghiem)
```

## 8. Thực hành
Tạo một danh sách tên có một tên lặp lại, đếm số tên phân biệt, chuẩn hóa các tên theo kiểu viết hoa chữ cái đầu mỗi từ. Sau đó tạo dãy từ 0 đến 10 cách nhau 0,5, ghép hai hàng có độ dài lần lượt ba và hai bằng cách đệm số 0, rồi dùng `np.linalg.solve` giải hệ $3x+y=7$, $x-y=1$.

- [ ] Tạo danh sách và tính số phần tử phân biệt.
- [ ] Chuẩn hóa tên bằng `title()`.
- [ ] Tạo dãy với điểm dừng phù hợp để có cả 10.
- [ ] Đệm hàng ngắn trước khi ghép.
- [ ] Kiểm tra nghiệm hệ bằng cách thay lại vào hai phương trình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tính tay: từ $x-y=1$ suy ra $x=1+y$. Thay vào phương trình đầu: $3(1+y)+y=7$, nên $4y=4$, $y=1$, và $x=2$.

```python
import numpy as np

ten = ["lan anh", "minh", "lan anh"]
so_ten_khac_nhau = len(set(ten))
ten_chuan_hoa = [muc.title() for muc in ten]

day = np.arange(0, 10.5, 0.5)
hang_a = np.array([2, 4, 6], dtype=float)
hang_b = np.pad(np.array([1, 3], dtype=float), (0, 1), constant_values=0)
bang_so = np.vstack([hang_a, hang_b])

A = np.array([[3, 1], [1, -1]], dtype=float)
b = np.array([7, 1], dtype=float)
nghiem = np.linalg.solve(A, b)
```
</details>

## 9. Những lỗi thường gặp
- **Nhầm danh sách với mảng** — dấu cộng của danh sách nối phần tử, còn phép cộng mảng NumPy cộng theo vị trí.
- **Nhầm điểm dừng với điểm cuối được lấy** — `arange` dừng trước `stop`, nên cần chọn stop thích hợp.
- **Nhầm ghép với tự động điền dữ liệu** — hàm ghép không tự biết ô thiếu cần là gì; phải đệm hoặc xử lý riêng.
- **Nhầm `*` với `@`** — `*` nhân từng phần tử, `@` nhân ma trận theo hàng và cột.

## 10. Giải thích bằng lời của bạn
1. Vì sao mảng NumPy tiện hơn danh sách khi cần tính toán nhiều số cùng kiểu?
2. Bạn sẽ kiểm tra điều gì trước khi ghép hai mảng?
3. Khi nào điền 0 vào vị trí thiếu có thể làm sai ý nghĩa dữ liệu?
4. Hãy giải thích vai trò của $A$, $\mathbf{x}$ và $\mathbf{b}$ trong $A\mathbf{x}=\mathbf{b}$.

## 11. Câu hỏi ôn tập

### Câu 1

Một danh sách Python có thể chứa phần tử thuộc những kiểu dữ liệu khác nhau không?

A. Có, nếu các phần tử được ngăn cách bằng dấu phẩy trong ngoặc vuông  
B. Không, danh sách chỉ nhận số nguyên và số thực cùng lúc  
C. Có, nhưng chỉ khi chuyển danh sách thành tuple trước  
D. Không, vì mọi phần tử phải có cùng số chữ cái  

**Đáp án:** A. **Giải thích:** Danh sách Python có thể chứa nhiều kiểu; điều này khác mảng số NumPy thường dùng một kiểu thống nhất.

### Câu 2

Cần đếm số giá trị phân biệt trong danh sách `[2, 2, 5, 7]`. Kết quả là bao nhiêu?

A. 2  
B. 4  
C. 3  
D. 1  

**Đáp án:** C. **Giải thích:** Có ba giá trị duy nhất là 2, 5 và 7.

### Câu 3

Cách nào tạo các giá trị từ 0 đến 10 với bước 0,5 bằng NumPy?

A. `np.arange(0, 10, 0.5)` vì stop luôn được lấy  
B. `np.arange(0, 10.5, 0.5)` vì stop không được lấy  
C. `np.arange(0, 0.5, 10)` vì bước phải đặt cuối  
D. `np.arange(10.5, 0, 0.5)` vì arange tự đảo chiều  

**Đáp án:** B. **Giải thích:** `arange` không lấy điểm dừng; dùng 10,5 để tạo cả giá trị 10.

### Câu 4

Hai mảng có hình dạng lần lượt (2, 3) và (2, 2). Muốn ghép chúng theo hàng bằng cách xếp hàng của mảng này bên dưới mảng kia, cần làm gì trước?

A. Nhân từng phần tử của mảng thứ nhất với mảng thứ hai  
B. Xóa một hàng khỏi mảng thứ nhất để còn cùng số cột  
C. Đổi cả hai mảng thành tập hợp để tự cân bằng kích thước  
D. Bổ sung một cột vào mảng có hai cột rồi mới ghép  

**Đáp án:** D. **Giải thích:** Ghép theo hàng cần cùng số cột; có thể đệm một cột rồi mới xếp chồng.

### Câu 5

Bạn có hai mảng NumPy cùng hình dạng. Phát biểu nào đúng về `A * B` và `A @ B`? (chọn nhiều)

A. `A * B` nhân các giá trị cùng vị trí  
B. `A @ B` luôn có cùng hình dạng với A  
C. `A @ B` thực hiện phép nhân ma trận khi kích thước tương thích  
D. `A * B` luôn giải hệ tuyến tính cho A và B  

**Đáp án:** A, C. **Giải thích:** Dấu sao là phép nhân theo phần tử; dấu @ là nhân ma trận, với điều kiện số chiều trong tương thích.

### Câu 6

Đúng hay sai: `np.linalg.solve(A, b)` luôn tìm được nghiệm duy nhất với mọi ma trận A, kể cả ma trận không vuông hoặc suy biến.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hàm này dùng cho hệ vuông có nghiệm duy nhất; ma trận không vuông hoặc suy biến không thỏa điều kiện.

### Câu 7

Giả sử một nhóm cần ghép hai hàng dữ liệu có độ dài khác nhau và chọn đệm số 0. Nêu một lý do cần cân nhắc trước khi áp dụng cách này. **Đáp án:** Số 0 có thể là giá trị đo thật, nên sau khi đệm chương trình không phân biệt được số đo bằng 0 với ô vốn bị thiếu. Có thể dùng giá trị thiếu hoặc thêm dấu hiệu cho biết ô nào được đệm.

## 12. Tóm tắt kiến thức
- Danh sách Python linh hoạt và có thể trộn kiểu; mảng NumPy phù hợp hơn cho phép tính số đồng nhất.
- `np.arange` lấy điểm bắt đầu nhưng không lấy điểm dừng; phải chọn stop để bao gồm giá trị mong muốn.
- `shape` giúp kiểm tra số hàng và cột; ghép theo hàng cần các mảng có cùng số cột.
- Đệm 0 làm hai hàng bằng kích thước nhưng có thể làm mất phân biệt giữa số 0 thật và ô thiếu.
- Ma trận biểu diễn hệ tuyến tính $A\mathbf{x}=\mathbf{b}$; `np.linalg.solve` giải hệ vuông có nghiệm duy nhất.

## 13. Tài liệu tham khảo
- Lập trình Python cho trí tuệ nhân tạo
- Python Tutorial: Data Structures
- NumPy: ndarray, stacking và linear algebra

## 14. Bài học tiếp theo
Tiếp tục với [DataFrame và thực hành đọc dữ liệu bán hàng BigMart](./05-dataframe-va-thuc-hanh-doc-du-lieu-ban-hang-bigmart.md) để học cách làm việc với dữ liệu dạng bảng có tên cột.
