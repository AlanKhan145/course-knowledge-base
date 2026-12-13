---
id: "gda-analyze--13"
title: "Kết hợp và tách văn bản: CONCATENATE, CONCAT, CONCAT_WS, LEN, FIND, LEFT và RIGHT"
description: "Bạn sẽ biết cách ghép các trường văn bản và tách thông tin từ chuỗi bằng hàm bảng tính và SQL."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ham-van-ban", "sql"]
objectives:
  - "Giải thích cách ghép chuỗi và phân biệt hàm bảng tính với hàm SQL."
  - "So sánh CONCAT, CONCAT_WS và toán tử nối chuỗi theo môi trường sử dụng."
  - "Vận dụng LEN, FIND, LEFT và RIGHT để đo độ dài, tìm vị trí và trích chuỗi con."
  - "Tạo trường văn bản dễ đọc từ các cột dữ liệu và kiểm tra kết quả."
prerequisites:
  - "Nhập dữ liệu từ nơi khác: IMPORTRANGE và INSERT INTO với SELECT"
assessment: true
---

# Kết hợp và tách văn bản: CONCATENATE, CONCAT, CONCAT_WS, LEN, FIND, LEFT và RIGHT
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn ghép các trường văn bản thành một nhãn có ích và tách một phần chuỗi để phân tích. Chọn đúng hàm theo bảng tính hoặc hệ quản trị cơ sở dữ liệu giúp kết quả nhất quán, dễ đọc.

## 1. Tổng quan

Dữ liệu thường được lưu thành các trường nhỏ: họ, tên, địa chỉ, mã đơn hàng hoặc phiên bản sách. Khi cần tạo nhãn thư, hiển thị địa chỉ liên hệ hay chuẩn hóa tên để báo cáo, ta có thể ghép các trường thành một chuỗi. Ngược lại, đôi khi cần lấy một đoạn từ chuỗi dài, chẳng hạn mã vùng ở đầu hoặc phần mở rộng ở cuối. Bài này nằm trong Module 2, tiếp nối việc nhập dữ liệu từ nguồn khác và tập trung vào thao tác văn bản bằng bảng tính và SQL.

## 2. Mục tiêu học tập

- [ ] Giải thích cách ghép chuỗi và phân biệt hàm bảng tính với hàm SQL.
- [ ] So sánh CONCAT, CONCAT_WS và toán tử nối chuỗi theo môi trường sử dụng.
- [ ] Vận dụng LEN, FIND, LEFT và RIGHT để đo độ dài, tìm vị trí và trích chuỗi con.
- [ ] Tạo trường văn bản dễ đọc từ các cột dữ liệu và kiểm tra kết quả.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Nhập dữ liệu từ nơi khác: IMPORTRANGE và INSERT INTO với SELECT](./05-nhap-du-lieu-importrange-va-insert-into.md), giải thích cách đưa dữ liệu vào bảng tính hoặc bảng cơ sở dữ liệu. Ở đây, ta thao tác trên các cột văn bản đã có. Hãy nhớ rằng một cột là một trường dữ liệu, còn một chuỗi là dãy ký tự như tên hoặc địa chỉ. Dấu cách và dấu câu cũng là ký tự, nên chúng ảnh hưởng đến kết quả ghép và độ dài.

## 4. Thử đoán trước

1. Nếu ghép `first_name` và `last_name` mà không chèn dấu cách, kết quả có thể trông như thế nào?
2. Với chuỗi `AB-204`, hàm nào có thể lấy ba ký tự bên trái?
3. Nếu muốn đặt dấu chấm giữa nhiều phần chuỗi, hàm nào trong SQL hỗ trợ ký tự phân tách?

## 5. Kiến thức cốt lõi

### 5.1. Ghép nhiều trường thành một nhãn

**Concatenation** (phép nối chuỗi) là việc kết hợp hai hoặc nhiều chuỗi văn bản. Trong phân tích dữ liệu, thao tác này hữu ích khi cần tạo tên khách hàng đầy đủ từ họ và tên, hoặc ghép địa chỉ cùng thông tin liên hệ để tạo nhãn thư. Phép ghép không tự hiểu đâu là ranh giới giữa các phần; nếu muốn có dấu cách, dấu phẩy hay dấu gạch ngang, cần đưa dấu phân tách vào công thức.

### 5.2. Bảng tính và SQL dùng tên hàm khác nhau

Trong bảng tính, `CONCATENATE` nối hai hoặc nhiều mục văn bản. Cú pháp cơ bản là `=CONCATENATE(item1, item2)`. Để có dấu cách giữa hai mục, đưa chuỗi dấu cách vào làm một mục riêng: `=CONCATENATE(item1, " ", item2)`. Hàm `CONCAT` cũng được dùng ở một số công cụ bảng tính, nhưng cú pháp và hỗ trợ có thể khác; bài này dùng `CONCATENATE` cho thao tác bảng tính.

Trong SQL, `CONCAT` ghép các giá trị. Ví dụ, `CONCAT(first_name, ' ', last_name)` chèn một dấu cách ở giữa. Dùng `AS` để đặt **alias** (bí danh) cho cột kết quả, giúp kết quả truy vấn dễ hiểu hơn.

```sql
SELECT CONCAT(first_name, ' ', last_name) AS Customer_Name
FROM customers;
```

### 5.3. So sánh các cách nối trong SQL

| Cách | Ý nghĩa | Ví dụ | Ghi nhớ |
|---|---|---|---|
| `CONCAT` | Nối các chuỗi theo đúng thứ tự đối số | `CONCAT('Mai', ' ', 'An')` | Muốn có dấu phân cách, phải truyền dấu đó vào |
| `CONCAT_WS` | Nối nhiều chuỗi với một dấu phân tách chung | `CONCAT_WS('.', 'www', 'your_company', 'com')` | `WS` là viết tắt của “with separator” |
| Toán tử nối (`\|\|`) | Nối chuỗi trong BigQuery | `book_name \|\| ' - ' \|\| edition` | Cú pháp phụ thuộc hệ SQL |

`CONCAT_WS('.', 'www', 'your_company', 'com')` tạo ra `www.your_company.com`. Đây chỉ là chuỗi ví dụ minh họa định dạng, không phải địa chỉ web thật. Một số hệ SQL có thể dùng dấu `+` hoặc hàm riêng thay vì `||`; cần kiểm tra hệ thống đang dùng.

### 5.4. Đo, tìm và lấy một phần chuỗi

Trong bảng tính, `LEN` trả về số ký tự của một chuỗi. `FIND` tìm vị trí xuất hiện đầu tiên của một ký tự hoặc chuỗi con. `LEFT` lấy số ký tự chỉ định từ bên trái; `RIGHT` lấy số ký tự chỉ định từ bên phải.

| Hàm | Cú pháp minh họa | Kết quả cần hiểu |
|---|---|---|
| `LEN` | `=LEN(A2)` | Số ký tự trong A2 |
| `FIND` | `=FIND("-", A2)` | Vị trí dấu gạch ngang đầu tiên |
| `LEFT` | `=LEFT(A2, 2)` | Hai ký tự tính từ trái |
| `RIGHT` | `=RIGHT(A2, 3)` | Ba ký tự tính từ phải |

Trong các ví dụ này, vị trí ký tự của `FIND` bắt đầu từ 1, không phải 0. Vì vậy, với `AB-204`, dấu `-` nằm ở vị trí 3.

### 5.5. Quy trình chọn hàm

```mermaid
flowchart LR
    A["Xác định mục tiêu"] --> B["Ghép hay trích"]
    B --> C["Chọn môi trường"]
    C --> D["Dùng hàm phù hợp"]
    D --> E["Kiểm tra chuỗi kết quả"]
```

Nếu cần ghép trong bảng tính, cân nhắc `CONCATENATE`; nếu viết SQL, dùng `CONCAT`, `CONCAT_WS` hoặc toán tử mà hệ thống hỗ trợ. Nếu cần lấy đoạn chuỗi trong bảng tính, xác định trước số ký tự hoặc vị trí mốc, sau đó chọn `LEFT`, `RIGHT`, `FIND` hay `LEN`.

## 6. Giải thích chi tiết

### Ghép có chủ đích

Ghép chuỗi chỉ tạo ra văn bản mới; nó không thay đổi dữ liệu gốc trong các trường. Chẳng hạn, `first_name` vẫn là tên, `last_name` vẫn là họ, còn cột `full_name` là kết quả được tạo trong truy vấn. Giữ các trường gốc giúp có thể kiểm tra hoặc tái sử dụng chúng.

Khoảng trắng là một phần của kết quả. `CONCAT('Lan', 'Nguyen')` cho `LanNguyen`, còn `CONCAT('Lan', ' ', 'Nguyen')` cho `Lan Nguyen`. Quy tắc tương tự áp dụng cho dấu phẩy trong địa chỉ hoặc dấu gạch ngang giữa tên sách và phiên bản.

> [!TIP] Kiểm tra dấu phân cách
> Trước khi áp dụng công thức cho nhiều dòng, hãy thử một dòng có kết quả dễ kiểm tra. Quan sát cả dấu cách đầu/cuối để tránh nhãn bị dính hoặc thừa khoảng trắng.

### Phân biệt chức năng các hàm

`LEN` trả về số, không trả về chuỗi con. `FIND` trả về vị trí, không trực tiếp cắt văn bản. `LEFT` và `RIGHT` trả về văn bản và cần biết số ký tự muốn lấy. Có thể kết hợp các hàm: tìm dấu `-`, rồi lấy phần đứng trước dấu đó bằng `LEFT` với số ký tự ít hơn vị trí dấu một đơn vị.

`CONCAT_WS` hữu ích khi cùng một ký tự cần ngăn cách nhiều phần. Thay vì chèn dấu chấm giữa từng cặp thủ công, truyền dấu chấm một lần làm đối số đầu tiên. Cách này làm công thức dễ đọc hơn khi ghép nhiều phần.

> [!WARNING] Khác biệt hệ thống
> Cú pháp SQL không hoàn toàn giống nhau giữa các nền tảng. `||` được dùng để nối chuỗi trong BigQuery; một số môi trường khác có thể yêu cầu `+` hoặc hàm riêng. Hãy xác nhận cú pháp theo hệ thống đang chạy truy vấn.

Khi thao tác với dữ liệu thực, một trường có thể rỗng hoặc có giá trị thiếu. Quy tắc xử lý giá trị rỗng của hàm nối có thể khác giữa các hệ quản trị cơ sở dữ liệu. Do đó, ngoài việc kiểm tra dấu phân cách, cần thử trường hợp thiếu một thành phần trước khi dùng kết quả cho nhãn hoặc báo cáo.

## 7. Ví dụ minh họa

Giả sử bảng khách hàng có `first_name = "Linh"` và `last_name = "Tran"`. Ta muốn tạo một nhãn tên đầy đủ trong truy vấn SQL.

1. Xác định hai trường cần ghép: tên và họ.
2. Chèn dấu cách `' '` ở giữa để hai phần không dính nhau.
3. Đặt bí danh `full_name` để người đọc hiểu cột kết quả.

```sql
SELECT CONCAT(first_name, ' ', last_name) AS full_name
FROM customers;
```

Kết quả là `Linh Tran`. Lý do có khoảng trắng là đối số thứ hai của `CONCAT`; bí danh chỉ đặt tên cho cột, không làm thay đổi chuỗi.

Tiếp theo, giả sử ô A2 chứa `AB-204`. Ta muốn biết độ dài và lấy mã phần trước/sau dấu gạch ngang.

- `=LEN(A2)` trả về `6`: các ký tự là `A`, `B`, `-`, `2`, `0`, `4`.
- `=FIND("-", A2)` trả về `3`: dấu gạch ngang là ký tự thứ ba.
- `=LEFT(A2, 2)` trả về `AB`.
- `=RIGHT(A2, 3)` trả về `204`.

Nếu cần lấy phần đứng trước dấu gạch ngang cho chuỗi có độ dài thay đổi, có thể dùng `=LEFT(A2, FIND("-", A2)-1)`. `FIND` xác định vị trí dấu là 3; trừ 1 được 2 ký tự nằm trước dấu, nên kết quả vẫn là `AB`.

Cuối cùng, để ghép ba phần `www`, `your_company` và `com` với dấu chấm, dùng `CONCAT_WS('.', 'www', 'your_company', 'com')`. Hàm áp dụng dấu chấm giữa từng cặp liền nhau, tạo chuỗi `www.your_company.com`.

## 8. Thực hành

Giả sử trong bảng tính, ô A2 có `QZ-7815`, B2 có `Minh` và C2 có `Pham`. Hãy tự viết công thức để đếm ký tự A2, tìm vị trí dấu `-`, lấy hai ký tự đầu, lấy bốn ký tự cuối và ghép tên ở B2 với họ ở C2 bằng dấu cách. Sau đó đối chiếu checklist:

- [ ] `LEN(A2)` trả về 7.
- [ ] `FIND("-", A2)` trả về vị trí 3.
- [ ] `LEFT(A2, 2)` trả về `QZ`.
- [ ] `RIGHT(A2, 4)` trả về `7815`.
- [ ] Công thức ghép tên tạo ra `Minh Pham`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- `=LEN(A2)` → `7`, vì chuỗi gồm bảy ký tự, tính cả dấu gạch ngang.
- `=FIND("-", A2)` → `3`.
- `=LEFT(A2, 2)` → `QZ`.
- `=RIGHT(A2, 4)` → `7815`.
- `=CONCATENATE(B2, " ", C2)` → `Minh Pham`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `CONCATENATE` với `CONCAT`** — `CONCATENATE` dùng trong bảng tính theo ví dụ của bài; `CONCAT` là hàm nối phổ biến trong SQL. Luôn xét môi trường trước khi viết.
- **Nhầm nối chuỗi với tự thêm dấu phân cách** — `CONCAT` nối các đối số; muốn dấu cách hoặc dấu câu thì truyền dấu đó vào. `CONCAT_WS` nhận dấu phân tách riêng.
- **Nhầm vị trí của `FIND` với số ký tự cần lấy** — `FIND` trả về vị trí bắt đầu từ 1; để lấy đoạn trước ký tự mốc bằng `LEFT`, thường trừ 1.
- **Nhầm `LEFT` với `RIGHT`** — cả hai đều lấy số ký tự xác định, nhưng một hàm đếm từ đầu chuỗi, hàm kia đếm từ cuối.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích phép nối chuỗi và nêu một tình huống trong đó nhãn ghép có ích.
2. Bạn sẽ chọn `CONCATENATE`, `CONCAT` hay `CONCAT_WS` trong từng môi trường nào?
3. Hãy mô tả sự khác nhau giữa kết quả của `LEN` và `FIND`.
4. Với một chuỗi có dấu phân cách, bạn sẽ kiểm tra thế nào để cắt đúng phần cần lấy?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bảng tính, công thức nào ghép họ và tên ở A2 và B2 với một dấu cách?

A. `=CONCATENATE(A2, " ", B2)`  
B. `=LEN(A2, B2)`  
C. `=FIND(A2, " ", B2)`  
D. `=RIGHT(A2, B2)`  

**Đáp án:** A. **Giải thích:** `CONCATENATE` ghép các mục, trong đó dấu cách là mục riêng. `LEN` đo độ dài, `FIND` tìm vị trí và `RIGHT` lấy ký tự từ bên phải.

### Câu 2

Trong SQL, hàm nào nối nhiều chuỗi bằng cùng một ký tự phân tách?

A. `LEFT`  
B. `CONCAT_WS`  
C. `LEN`  
D. `FIND`  

**Đáp án:** B. **Giải thích:** `CONCAT_WS` nhận ký tự phân tách và chèn nó giữa các chuỗi. Các lựa chọn còn lại đo, tìm hoặc trích chuỗi trong bảng tính.

### Câu 3

Với A2 chứa `AB-204`, `=FIND("-", A2)` trả về gì?

A. `2`  
B. `4`  
C. `3`  
D. `6`  

**Đáp án:** C. **Giải thích:** Dấu gạch ngang là ký tự thứ ba khi đếm từ 1. Số 2 là số ký tự đứng trước nó, 4 là vị trí ký tự tiếp theo, còn 6 là độ dài cả chuỗi.

### Câu 4

Với A2 chứa `AB-204`, công thức nào trả về `204`?

A. `=LEFT(A2, 3)`  
B. `=RIGHT(A2, 3)`  
C. `=LEN(A2)`  
D. `=FIND("4", A2)`  

**Đáp án:** B. **Giải thích:** Ba ký tự cuối là `204`, nên dùng `RIGHT(A2, 3)`. `LEFT` lấy từ đầu, `LEN` trả số ký tự, còn `FIND` trả vị trí.

### Câu 5

Với chuỗi `www`, `your_company`, `com`, kết quả của `CONCAT_WS('.', 'www', 'your_company', 'com')` là gì?

A. `wwwyour_companycom`  
B. `www, your_company, com`  
C. `.www.your_company.com.`  
D. `www.your_company.com`  

**Đáp án:** D. **Giải thích:** Dấu chấm được chèn giữa các phần, không đặt ở đầu hay cuối. Dấu phân cách không phải dấu phẩy và hàm không bỏ dấu chấm.

### Câu 6

Chọn tất cả phát biểu đúng về các cách nối chuỗi trong SQL. (Chọn nhiều)

A. `CONCAT` có thể ghép các trường và chuỗi dấu cách.  
B. `CONCAT_WS` dùng một ký tự phân tách giữa nhiều chuỗi.  
C. `||` được dùng để nối chuỗi trong BigQuery.  
D. `LEN` là toán tử nối chuỗi trong BigQuery.  

**Đáp án:** A, B, C. **Giải thích:** `CONCAT` nhận các phần cần nối, `CONCAT_WS` chèn dấu phân tách và `||` dùng để nối chuỗi trong BigQuery. `LEN` là hàm đo độ dài trong bảng tính.

### Câu 7

Đúng hay sai: `LEFT(A2, 2)` lấy hai ký tự tính từ cuối chuỗi trong A2.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `LEFT` lấy từ bên trái; `RIGHT` mới lấy từ bên phải.

### Câu 8

Nêu điểm khác nhau giữa `LEN` và `FIND`, rồi cho biết kết quả của chúng với chuỗi `AB-204` khi lần lượt đo độ dài và tìm dấu `-`.

**Đáp án:** `LEN` trả về số ký tự của chuỗi, còn `FIND` trả về vị trí xuất hiện đầu tiên của ký tự cần tìm. Với `AB-204`, `LEN` trả về 6 và `FIND("-", ...)` trả về 3.

## 12. Tóm tắt kiến thức

- Ghép chuỗi giúp tạo tên, địa chỉ hoặc nhãn từ các trường riêng biệt; dấu cách và dấu câu cần được thêm rõ ràng.
- Trong bảng tính, `CONCATENATE` nối các mục; trong SQL, `CONCAT` nối các giá trị và `AS` đặt bí danh cho kết quả.
- `CONCAT_WS` chèn ký tự phân tách giữa nhiều chuỗi; `||` nối chuỗi trong BigQuery, còn hệ khác có thể có cú pháp khác.
- `LEN` đếm ký tự, `FIND` trả vị trí, `LEFT` lấy từ đầu và `RIGHT` lấy từ cuối.
- Luôn kiểm tra cả kết quả và dấu phân cách trên dữ liệu mẫu trước khi dùng trong báo cáo.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Tìm hỗ trợ khi bế tắc: đồng nghiệp, cố vấn và tìm kiếm trực tuyến](./07-tim-ho-tro-dong-nghiep-co-van-va-tim-kiem-truc-tuyen.md) để biết cách tìm người và tài nguyên phù hợp khi gặp vấn đề chưa tự giải quyết được.
