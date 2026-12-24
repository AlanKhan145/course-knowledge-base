---
id: "pyai--08"
title: "Khai báo hàm, tham số, phạm vi biến, lambda và phân khúc khách hàng"
description: "Bạn sẽ viết hàm có tham số, quản lý phạm vi biến và dùng hàm để phân khúc khách hàng."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "hàm", "phân-khúc-khách-hàng"]
objectives:
  - "Giải thích cách khai báo hàm và truyền đối số theo vị trí hoặc tên."
  - "So sánh biến cục bộ, biến toàn cục và hàm lambda."
  - "Vận dụng hàm để xử lý dữ liệu và phân khúc khách hàng."
  - "Nhận diện lỗi thường gặp khi định nghĩa và gọi hàm."
prerequisites:
  - "Câu lệnh điều kiện, vòng lặp và bài toán gợi ý bán chéo"
assessment: true
---

# Khai báo hàm, tham số, phạm vi biến, lambda và phân khúc khách hàng

> [!SUMMARY] Tóm tắt nhanh
> Hàm giúp gom một việc thành khối lệnh có thể gọi lại, dễ kiểm tra và kết hợp trong chương trình. Bài này dùng hàm để xử lý dữ liệu và chia khách hàng thành các nhóm có ý nghĩa.

## 1. Tổng quan

Ở bài trước, bạn đã dùng điều kiện và vòng lặp để điều khiển luồng chương trình và gợi ý bán chéo. Khi logic lặp lại hoặc trở nên dài, hàm giúp đặt tên cho một nhiệm vụ và tái sử dụng nó. Bài này nằm giữa nền tảng điều khiển chương trình và các chủ đề comprehension, iterator, generator tiếp theo. Ta sẽ thực hành từ phép tính nhỏ đến phân khúc khách hàng.

## 2. Mục tiêu học tập

- [ ] Giải thích cách khai báo hàm và truyền đối số theo vị trí hoặc tên.
- [ ] So sánh biến cục bộ, biến toàn cục và hàm lambda.
- [ ] Vận dụng hàm để xử lý dữ liệu và phân khúc khách hàng.
- [ ] Nhận diện lỗi thường gặp khi định nghĩa và gọi hàm.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Câu lệnh điều kiện, vòng lặp và bài toán gợi ý bán chéo](./01-cau-lenh-dieu-kien-vong-lap-va-bai-toan-goi-y-ban.md). Hai ý cần nhớ: biểu thức điều kiện cho kết quả đúng/sai; vòng lặp giúp xử lý lần lượt nhiều phần tử. Hàm có thể chứa cả hai cấu trúc đó.

## 4. Thử đoán trước

1. Nếu gọi một hàm hai lần với hai đối số khác nhau, phần thân hàm có cần viết lại không?
2. Một biến được tạo bên trong hàm có luôn đọc được bên ngoài hàm không?
3. Khi nào một biểu thức ngắn có thể viết bằng lambda?

## 5. Kiến thức cốt lõi

### 5.1. Khai báo và gọi hàm

**Function** (hàm) là một khối lệnh có tên, có thể nhận dữ liệu đầu vào, thực hiện công việc và trả kết quả. Từ khóa `def` bắt đầu khai báo. Phần thân hàm thụt vào; `return` gửi kết quả về nơi gọi.

```python
def la_so_nguyen_to(n):
    if n < 2:
        return False
    for uoc in range(2, n):
        if n % uoc == 0:
            return False
    return True

ket_qua = la_so_nguyen_to(7)
```

Hàm này kiểm tra số nguyên tố: các số nhỏ hơn 2 không phải số nguyên tố; nếu tìm được ước chia hết thì trả `False`; nếu vòng lặp kết thúc thì trả `True`. Tên hàm nên mô tả việc nó làm.

### 5.2. Tham số, đối số và giá trị trả về

**Parameter** (tham số) là tên biến trong phần khai báo; **argument** (đối số) là giá trị truyền vào lúc gọi. Ví dụ `n` là tham số, còn `7` trong `la_so_nguyen_to(7)` là đối số.

```python
def tong_hai_so(a, b=0):
    return a + b

x = tong_hai_so(4, 3)
y = tong_hai_so(a=4, b=3)
z = tong_hai_so(4)
```

Có thể truyền theo vị trí hoặc theo tên. Tham số `b` có giá trị mặc định nên có thể bỏ qua khi gọi. Trong định nghĩa, tham số có giá trị mặc định thường đặt sau tham số bắt buộc.

Hàm cũng có thể nhận danh sách nhân viên, một chuỗi để đếm từ, hoặc danh sách số để tính thống kê. Phép hợp và giao của hai tập hợp cũng có thể được đóng gói thành hàm để dùng lại. Trả về kết quả rõ ràng sẽ giúp phần khác của chương trình tiếp tục xử lý.

### 5.3. Phạm vi biến

**Scope** (phạm vi biến) là vùng chương trình nơi một tên biến có thể được truy cập. Biến tạo trong hàm thường là biến cục bộ; biến khai báo ngoài hàm có phạm vi toàn cục.

```python
muc_tieu = 10

def tinh_con_thieu(so_hien_co):
    con_thieu = muc_tieu - so_hien_co
    return con_thieu
```

`so_hien_co` và `con_thieu` thuộc phạm vi hàm. `muc_tieu` được đọc từ phạm vi bên ngoài. Muốn thay đổi biến toàn cục bên trong hàm phải khai báo `global`, nhưng thường nên truyền giá trị vào và trả giá trị mới ra để tránh trạng thái khó theo dõi.

### 5.4. Hàm lambda và lựa chọn cách viết

**Lambda function** (hàm lambda, hàm ẩn danh) là hàm ngắn viết bằng `lambda`, gồm biểu thức đơn và tự trả về kết quả. Nó hữu ích khi cần một phép biến đổi nhỏ tại chỗ; với logic nhiều bước, dùng `def` sẽ dễ đọc hơn.

```python
nhan_doi = lambda gia_tri: gia_tri * 2
ket_qua = nhan_doi(5)
```

| Cách viết | Phù hợp khi | Giới hạn |
|---|---|---|
| `def` | Có nhiều bước, cần tên rõ và tài liệu hóa | Dài hơn một biểu thức đơn |
| `lambda` | Phép tính ngắn dùng tại chỗ | Chỉ chứa một biểu thức, khó đọc nếu phức tạp |

### 5.5. Hàm trong phân khúc khách hàng

**Customer segmentation** (phân khúc khách hàng) là việc chia khách hàng thành nhóm dựa trên tiêu chí phù hợp với mục tiêu phân tích. Hàm giúp áp dụng cùng quy tắc cho từng bản ghi. Ví dụ minh họa: nhóm khách hàng theo tổng chi tiêu đã được tổng hợp, với ngưỡng do người phân tích lựa chọn cho bài tập.

```python
def phan_khuc_chi_tieu(tong_chi_tieu):
    if tong_chi_tieu >= 1000:
        return "cao"
    if tong_chi_tieu >= 300:
        return "trung bình"
    return "thấp"

khach_hang = [
    {"ten": "An", "chi_tieu": 450},
    {"ten": "Bình", "chi_tieu": 120},
]
nhom = [phan_khuc_chi_tieu(khach["chi_tieu"]) for khach in khach_hang]
```

Ngưỡng trong ví dụ chỉ là lựa chọn minh họa, không phải kết luận thống kê. Phân khúc tốt cần tiêu chí nhất quán và phù hợp câu hỏi kinh doanh.

### 5.6. Sơ đồ luồng xử lý

```mermaid
flowchart LR
A["Dữ liệu khách hàng"] --> B["Gọi hàm phân khúc"]
B --> C["Kiểm tra điều kiện"]
C --> D["Trả tên nhóm"]
D --> E["Tổng hợp kết quả"]
```

## 6. Giải thích chi tiết

Chia chương trình thành hàm tạo ra các ranh giới rõ: đầu vào là gì, đầu ra là gì, và nhiệm vụ nào được thực hiện. Một hàm kiểm tra số nguyên tố có thể được gọi trong vòng lặp; hàm thống kê số từ nhận chuỗi; hàm thống kê danh sách số có thể trả về tổng, trung bình hoặc giá trị lớn nhất. Các câu hỏi này đều bắt đầu từ cùng một kỹ năng: biến một việc cụ thể thành hàm có giao diện rõ.

Khi xử lý chuỗi, cần quyết định “từ” được phân tách theo khoảng trắng hay quy tắc khác. Với danh sách nhân viên, cấu trúc mỗi phần tử cần thống nhất, chẳng hạn từ điển có khóa tên và bộ phận. Hàm không tự giải quyết dữ liệu thiếu hoặc sai kiểu; hãy xác định cách xử lý đó trong thiết kế.

> [!TIP] Thiết kế hàm
> Ưu tiên hàm nhỏ, tên diễn tả hành động, tham số có ý nghĩa và một kết quả dễ kiểm tra. Nếu hàm làm nhiều việc không liên quan, hãy tách thành các hàm nhỏ hơn.

Phạm vi cục bộ giúp tên tạm thời trong hàm không vô tình đè lên tên ở nơi khác. Biến toàn cục có thể tiện cho hằng số cấu hình, nhưng việc thay đổi nó từ nhiều hàm làm luồng dữ liệu khó lần theo. Truyền dữ liệu qua tham số thường làm hàm dễ kiểm thử và tái sử dụng hơn.

> [!WARNING] Giá trị mặc định
> Tránh dùng danh sách hoặc từ điển có thể thay đổi làm giá trị mặc định của tham số. Đối tượng đó được tạo một lần khi định nghĩa hàm và có thể giữ trạng thái giữa các lần gọi. Dùng `None` rồi tạo danh sách mới bên trong hàm nếu cần.

Lambda không phải cách viết ngắn hơn cho mọi hàm. Nó không thay thế tốt cho kiểm tra nhiều điều kiện, vòng lặp hay xử lý ngoại lệ. Trong công việc dữ liệu, một lambda ngắn có thể dùng làm khóa sắp xếp; tuy nhiên phần xử lý chính nên đặt trong hàm có tên để dễ giải thích.

Phân khúc khách hàng là bước chuẩn bị dữ liệu hoặc mô tả nhóm, chưa phải mô hình học máy. Ngưỡng tùy ý có thể tạo nhóm không cân bằng hoặc không hữu ích. Trong dự án thực tế, cần xem xét mục tiêu, phân phối dữ liệu, đơn vị đo, dữ liệu thiếu và khả năng giải thích cho người sử dụng kết quả.

## 7. Ví dụ minh họa

Giả sử cửa hàng muốn gắn nhãn khách hàng theo tổng chi tiêu trong danh sách. Ta chọn quy tắc minh họa: từ 1000 trở lên là “cao”, từ 300 đến dưới 1000 là “trung bình”, còn lại là “thấp”.

Bước 1: viết hàm nhận một số, không phụ thuộc vào danh sách cụ thể. Bước 2: dùng `if` theo thứ tự ngưỡng giảm dần; nếu kiểm tra ngưỡng thấp trước thì khách hàng mức cao cũng bị gán nhầm vào nhóm thấp. Bước 3: gọi hàm cho từng khách hàng và giữ kết quả. Bước 4: kiểm tra vài giá trị ranh giới: 300 thuộc nhóm trung bình, 1000 thuộc nhóm cao. Các giá trị này được tính tay từ quy tắc đã đặt.

```python
def gan_nhan(chi_tieu):
    if chi_tieu >= 1000:
        return "cao"
    elif chi_tieu >= 300:
        return "trung bình"
    return "thấp"

muc_chi = [120, 300, 1000]
nhan = [gan_nhan(muc) for muc in muc_chi]
```

Lý do tách `gan_nhan` là quy tắc chỉ cần sửa ở một nơi. Khi có thêm dữ liệu, cùng hàm có thể được gọi lại. Trước khi dùng nhãn trong báo cáo, cần xác nhận ngưỡng có phù hợp nghiệp vụ hay không.

## 8. Thực hành

Viết hàm `thong_ke_danh_sach` nhận một danh sách số và trả về từ điển gồm tổng, số phần tử và trung bình. Với danh sách rỗng, hãy quy định trung bình là `None`. Sau đó viết hàm phân khúc nhận số lần mua: từ 5 lần là “thường xuyên”, từ 2 đến 4 là “thỉnh thoảng”, còn lại là “ít”.

- [ ] Định nghĩa hàm với tên và tham số rõ nghĩa.
- [ ] Xử lý danh sách rỗng mà không chia cho 0.
- [ ] Gọi hàm với danh sách `[2, 4, 6]` và tự kiểm tra kết quả.
- [ ] Kiểm tra phân khúc tại các ranh giới 1, 2, 5.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
def thong_ke_danh_sach(cac_so):
    tong = sum(cac_so)
    so_luong = len(cac_so)
    trung_binh = tong / so_luong if so_luong else None
    return {"tổng": tong, "số lượng": so_luong, "trung bình": trung_binh}

def phan_khuc_so_lan_mua(so_lan):
    if so_lan >= 5:
        return "thường xuyên"
    if so_lan >= 2:
        return "thỉnh thoảng"
    return "ít"
```

Với `[2, 4, 6]`, tổng là 12, số lượng là 3 và trung bình là 4. Đây là phép tính tay. Trường hợp rỗng trả trung bình `None` để biểu thị chưa có giá trị trung bình.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tham số với đối số** — tham số nằm trong định nghĩa hàm; đối số là dữ liệu cụ thể lúc gọi.
- **Nhầm `print` với `return`** — `print` hiển thị cho người dùng; `return` đưa giá trị về chương trình để tiếp tục tính toán.
- **Nhầm biến cục bộ với biến toàn cục** — biến tạo trong hàm thường chỉ dùng trong hàm; tên ở ngoài không tự biến thành cục bộ.
- **Nhầm lambda với hàm đầy đủ** — lambda chỉ hợp với một biểu thức ngắn; tác vụ nhiều bước nên dùng `def`.

## 10. Giải thích bằng lời của bạn

1. Hàm giúp giảm lặp mã như thế nào trong một chương trình xử lý danh sách?
2. Nêu sự khác nhau giữa tham số và đối số bằng ví dụ riêng.
3. Vì sao truyền dữ liệu vào hàm thường dễ theo dõi hơn thay đổi biến toàn cục?
4. Một quy tắc phân khúc khách hàng cần được kiểm tra điều gì trước khi sử dụng?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Python, từ khóa nào dùng để khai báo một hàm có tên?

A. `def`  
B. `func`  
C. `lambda`  
D. `return`  

**Đáp án:** A. **Giải thích:** `def` khai báo hàm có tên; `lambda` tạo hàm ẩn danh, còn `return` trả kết quả.

### Câu 2

Khi gọi `tong_hai_so(a=4, b=3)`, cách truyền đối số là gì?

A. Chỉ theo vị trí, vì thứ tự luôn bắt buộc  
B. Theo tên tham số  
C. Không truyền đối số nào  
D. Truyền một giá trị mặc định duy nhất  

**Đáp án:** B. **Giải thích:** Tên `a` và `b` được dùng trực tiếp khi gọi hàm.

### Câu 3

Điều gì mô tả đúng về `return` trong hàm Python?

A. Chỉ ghi thông báo ra màn hình rồi tiếp tục hàm  
B. Tạo biến toàn cục mới  
C. Gửi giá trị về nơi gọi và kết thúc lần chạy hàm đó  
D. Bắt buộc phải theo sau bởi vòng lặp  

**Đáp án:** C. **Giải thích:** `return` trả kết quả và kết thúc lần gọi hiện tại.

### Câu 4

Điều nào đúng về biến cục bộ được tạo bên trong một hàm? (chọn nhiều)

A. Thường chỉ truy cập được trong phạm vi hàm đó  
B. Luôn tự động ghi đè mọi biến toàn cục cùng tên  
C. Có thể được trả ra ngoài thông qua giá trị `return`  
D. Bắt buộc phải khai báo bằng `global`  

**Đáp án:** A, C. **Giải thích:** Biến cục bộ thường chỉ tồn tại trong phạm vi hàm, nhưng giá trị của nó có thể được trả ra. Hai mô tả còn lại không đúng.

### Câu 5

Đúng hay sai: Một hàm lambda Python có thể chứa nhiều câu lệnh độc lập như một hàm `def`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lambda biểu diễn một biểu thức; nhiều bước nên viết bằng hàm `def`.

### Câu 6

Khi nào nên ưu tiên hàm `def` thay cho lambda?

A. Khi chỉ cần nhân một giá trị với hai tại chỗ  
B. Khi cần một biểu thức ngắn làm khóa sắp xếp  
C. Khi muốn tránh đặt tên cho mọi dữ liệu  
D. Khi logic gồm nhiều bước và cần tên mô tả rõ  

**Đáp án:** D. **Giải thích:** `def` phù hợp với logic nhiều bước vì dễ đọc, đặt tên và mở rộng.

### Câu 7

Giả sử một cửa hàng chia khách theo tổng chi tiêu bằng hàm Python. Vì sao nên kiểm tra các giá trị đúng tại ngưỡng phân khúc?

**Đáp án:** Kiểm tra giá trị ranh giới giúp xác nhận điều kiện như `>=` và thứ tự nhánh gán đúng nhóm cho khách. Nếu ngưỡng bị kiểm tra sai thứ tự, một giá trị có thể rơi vào nhóm không mong muốn.

## 12. Tóm tắt kiến thức

- `def` tạo hàm có tên; tham số nhận dữ liệu và `return` trả kết quả.
- Đối số có thể truyền theo vị trí hoặc tên; tham số mặc định giúp đơn giản hóa lời gọi.
- Phạm vi biến xác định nơi tên được truy cập; hạn chế thay đổi biến toàn cục.
- Lambda phù hợp với một biểu thức ngắn; logic nhiều bước nên dùng `def`.
- Hàm hỗ trợ áp dụng nhất quán quy tắc thống kê và phân khúc khách hàng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- Python Tutorial: Defining Functions

## 14. Bài học tiếp theo

Tiếp tục với [Comprehension, iterator và generator](./03-comprehension-iterator-va-generator.md) để xử lý tập hợp dữ liệu gọn hơn và hiểu cách tạo luồng giá trị.
