---
id: "gda-rprog--11"
title: "Ngày và giờ trong R với gói lubridate"
description: "Bạn sẽ phân biệt kiểu ngày và ngày-giờ, phân tích chuỗi theo đúng thứ tự thành phần và chuyển đổi giữa các kiểu bằng lubridate."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "ngay-gio"]
objectives:
  - "Giải thích sự khác nhau giữa ngày, giờ và ngày-giờ trong R."
  - "Chọn hàm lubridate phù hợp với thứ tự năm, tháng, ngày của chuỗi."
  - "Tạo ngày-giờ từ chuỗi có giờ, phút, giây và chuyển ngày-giờ thành ngày."
  - "Nhận diện ảnh hưởng của UTC và thứ tự đọc chuỗi đến kết quả."
prerequisites:
  - "Vectơ, danh sách và cấu trúc dữ liệu trong R"
assessment: true
---

# Ngày và giờ trong R với gói lubridate
> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu thời gian thường bắt đầu dưới dạng chuỗi, nhưng để sắp xếp và tính toán cần chuyển thành kiểu ngày hoặc ngày-giờ. Gói lubridate giúp đọc chuỗi theo thứ tự thành phần và xử lý các kiểu này rõ ràng hơn.

## 1. Tổng quan
Ngày giờ xuất hiện trong dữ liệu đơn hàng, lịch hẹn, lượt truy cập và nhiều hoạt động khác. Nếu giữ ngày giờ dưới dạng văn bản, R không luôn hiểu đó là một mốc thời gian để xử lý. Bài này nằm trong Module 2, sau khi bạn đã làm quen với vectơ và các cấu trúc dữ liệu cơ bản. Ta sẽ chuẩn bị gói cần thiết, nhận diện các kiểu thời gian, phân tích chuỗi ngày và chuyển đổi ngày-giờ.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa ngày, giờ và ngày-giờ trong R.
- [ ] Chọn hàm lubridate phù hợp với thứ tự năm, tháng, ngày của chuỗi.
- [ ] Tạo ngày-giờ từ chuỗi có giờ, phút, giây và chuyển ngày-giờ thành ngày.
- [ ] Nhận diện ảnh hưởng của UTC và thứ tự đọc chuỗi đến kết quả.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Vectơ, danh sách và cấu trúc dữ liệu trong R](./03-vecto-danh-sach-va-cau-truc-du-lieu.md). Trong bài đó, bạn đã gặp chuỗi ký tự và kiểu dữ liệu: một chuỗi như `"2021-01-20"` ban đầu là văn bản, chưa chắc đã là đối tượng ngày mà R có thể xử lý theo lịch. Hàm nhận đầu vào và trả về kết quả; ở đây, các hàm lubridate nhận chuỗi rồi trả về đối tượng thời gian.

## 4. Thử đoán trước
1. Chuỗi `"7-10-2020"` có thể biểu thị ngày nào nếu đọc theo tháng-ngày-năm? Còn ngày-tháng-năm?
2. Nếu chỉ cần biết một sự kiện xảy ra vào ngày nào, có cần giữ phần giờ, phút, giây không?
3. Vì sao cùng một ngày hiện tại có thể cho kết quả khác nhau ở hai lần chạy?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn bị gói
Mở RStudio và cài đặt **tidyverse** (bộ sưu tập các gói hỗ trợ làm việc với dữ liệu) nếu máy chưa có. Sau đó nạp gói trong phiên làm việc bằng `library()`:

```r
install.packages("tidyverse")
library(tidyverse)
library(lubridate)
```

Lệnh cài đặt chỉ cần chạy khi chưa cài gói hoặc khi cần cài lại. `library()` nạp gói để dùng các hàm trong phiên hiện tại. **lubridate** (gói xử lý ngày giờ trong R) cung cấp những hàm có tên thể hiện thứ tự thành phần ngày.

> [!NOTE] Tương thích gói
> Từ tidyverse 2.0.0 trở đi, `library(tidyverse)` đã nạp sẵn lubridate. Với bản cũ hơn, cần nạp riêng. Gọi `library(lubridate)` riêng vẫn an toàn và giúp mã nói rõ gói nào đang được sử dụng.

### 5.2. Ba kiểu dữ liệu thời gian

| Kiểu | Ý nghĩa | Ví dụ |
|---|---|---|
| **Date** (ngày) | Năm, tháng và ngày | `2016-08-16` |
| **Time** (giờ) | Giờ, phút, giây; trong ví dụ có múi giờ | `20:11:59 UTC` |
| **Date-Time** (ngày-giờ) | Ngày kết hợp với giờ, phút, giây | `2018-03-31 18:15:48 UTC` |

**UTC** (Coordinated Universal Time, giờ phối hợp quốc tế) là chuẩn thời gian quốc tế. Hậu tố UTC cho biết múi giờ gắn với mốc thời gian; đây không phải một phần của ngày trên lịch. Trong R, kiểu ngày và kiểu ngày-giờ được biểu diễn riêng vì câu hỏi “ngày nào?” khác với “thời điểm chính xác nào?”.

### 5.3. Đọc chuỗi theo thứ tự thành phần
Tên hàm lubridate cho biết thứ tự các thành phần: `y` là năm (year), `m` là tháng (month), `d` là ngày (day). Chọn hàm khớp với thứ tự trong chuỗi:

| Chuỗi đầu vào | Hàm | Kết quả |
|---|---|---|
| `"2021-01-20"` | `ymd()` | `2021-01-20` |
| `"January 20th, 2021"` | `mdy()` | `2021-01-20` |
| `"20-Jan-2021"` | `dmy()` | `2021-01-20` |

Ví dụ, `ymd()` đọc lần lượt năm, tháng, ngày. Hàm phân tích chuỗi và tạo đối tượng ngày chuẩn để các bước xử lý sau có thể hiểu đó là ngày tháng chứ không chỉ là ký tự.

### 5.4. Tạo ngày-giờ từ chuỗi
Có thể nối thứ tự ngày với các ký tự biểu thị phần giờ. `hms` là giờ-phút-giây; `hm` là giờ-phút. Ví dụ, `ymd_hms()` đọc năm-tháng-ngày rồi giờ-phút-giây, còn `mdy_hm()` đọc tháng-ngày-năm rồi giờ-phút.

```r
ymd_hms("2021-01-20 20:11:59")
mdy_hm("01/20/2021 08:01")
```

Ở ví dụ thứ hai, không có giây trong đầu vào nên giây được đặt là `00`; thời điểm tương ứng là 08 giờ 01 phút 00 giây. Khi hàm in ngày-giờ, phần UTC có thể được hiển thị theo quy ước múi giờ của đối tượng.

### 5.5. Lấy ngày hiện tại và chuyển kiểu
`today()` trả về ngày hiện tại; `now()` trả về ngày-giờ hiện tại. Hai kết quả thay đổi theo thời điểm chạy mã và thiết lập thời gian/múi giờ của môi trường. Hàm `as_date()` chuyển một đối tượng ngày-giờ về ngày, bỏ phần giờ:

```r
today()
now()
as_date(now())
```

Sơ đồ dưới đây tóm tắt một luồng xử lý thường gặp:

```mermaid
flowchart LR
A["Chuỗi ngày giờ"] --> B["Chọn thứ tự y m d"]
B --> C["Phân tích bằng lubridate"]
C --> D["Đối tượng Date hoặc Date-Time"]
D --> E["Chuyển về ngày nếu cần"]
```

## 6. Giải thích chi tiết

### Vì sao phải chọn đúng thứ tự?
Một chuỗi có thể nhập theo nhiều quy ước. `"2021-01-20"` dễ nhận ra là năm-tháng-ngày, nhưng `"7-10-2020"` không cho biết tự thân tháng hay ngày đứng trước. Nếu dùng `dmy()`, giá trị được đọc là ngày 7, tháng 10, năm 2020 và kết quả chuẩn là `2020-10-07`. Nếu dùng `mdy()`, giá trị được đọc là tháng 7, ngày 10, năm 2020 và kết quả là `2020-07-10`. Hàm không thể đoán ý nghĩa mà dữ liệu không cung cấp; cần tra quy ước của hệ thống tạo dữ liệu.

> [!WARNING] Cẩn thận ngày mơ hồ
> Chọn nhầm `dmy()` thay cho `mdy()` có thể tạo ra ngày hợp lệ nhưng sai ý nghĩa. Khi ngày và tháng đều không vượt quá 12, hãy kiểm tra định dạng từ nơi xuất dữ liệu hoặc so sánh với tài liệu quy ước.

### Date hay Date-Time?
Dùng kiểu ngày khi chỉ cần gom nhóm theo ngày, chẳng hạn đếm số đơn mỗi ngày. Dùng ngày-giờ khi thứ tự trong ngày có ý nghĩa, chẳng hạn xác định sự kiện xảy ra trước hay sau một cuộc gọi. Chuyển bằng `as_date()` làm mất thông tin giờ, phút, giây; vì thế chỉ chuyển khi phần đó không còn cần thiết.

> [!TIP] Giữ thông tin cần thiết
> Trước khi bỏ phần giờ, hãy tự hỏi phân tích có cần so sánh các sự kiện trong cùng một ngày không. Nếu có, giữ đối tượng ngày-giờ trong các bước đó.

### Giờ hiện tại và UTC
`today()` và `now()` hữu ích khi mã cần tham chiếu tới thời điểm chạy. Vì thời gian liên tục thay đổi, không nên coi một kết quả mẫu là cố định. Các ví dụ như ngày `2021-01-20` hoặc giờ `2021-01-20 16:25:05 UTC` chỉ minh họa cách hàm hiển thị kết quả, không dự đoán kết quả ở lần chạy sau. Khi dữ liệu đến từ nhiều múi giờ, cần hiểu múi giờ được ghi trong dữ liệu trước khi so sánh các mốc; đổi hoặc bỏ múi giờ tùy tiện có thể làm lệch thời điểm.

## 7. Ví dụ minh họa
Giả sử một nhóm phân tích nhận được hai cột văn bản: ngày đặt lịch ở dạng `"20-Jan-2021"`, và thời điểm xác nhận ở dạng `"01/20/2021 08:01"`. Mục tiêu là đọc ngày đặt lịch, đọc thời điểm xác nhận và lấy ngày xác nhận để đối chiếu theo ngày.

**Bước 1: Nạp công cụ.** Sau khi cài tidyverse nếu cần, nạp cả tidyverse lẫn lubridate. Việc nạp lubridate riêng làm rõ rằng mã cần các hàm xử lý thời gian.

**Bước 2: Phân tích ngày đặt lịch.** Chuỗi có ngày trước, tháng viết tắt, rồi năm, nên dùng `dmy()`.

**Bước 3: Phân tích thời điểm xác nhận.** Chuỗi có tháng-ngày-năm, sau đó là giờ-phút, nên dùng `mdy_hm()`. Giây không có trong đầu vào và được hiểu là 00.

**Bước 4: Chuyển thời điểm xác nhận thành ngày.** Dùng `as_date()` nếu phép đối chiếu chỉ cần ngày.

```r
library(tidyverse)
library(lubridate)

ngay_dat <- dmy("20-Jan-2021")
thoi_diem_xac_nhan <- mdy_hm("01/20/2021 08:01")
ngay_xac_nhan <- as_date(thoi_diem_xac_nhan)

ngay_dat
thoi_diem_xac_nhan
ngay_xac_nhan
```

Với các chuỗi trên, ngày đặt lịch và ngày xác nhận đều được chuẩn hóa thành ngày 20 tháng 1 năm 2021. Thời điểm xác nhận vẫn giữ phần giờ-phút-giây trong biến `thoi_diem_xac_nhan`; biến `ngay_xac_nhan` chỉ giữ ngày. Việc lưu riêng hai biến giúp bạn không vô tình làm mất thời điểm gốc.

## 8. Thực hành
Một bảng lịch hẹn có các chuỗi sau: `"2021-01-20"`, `"January 20th, 2021"`, `"20-Jan-2021"`, `"2021-01-20 20:11:59"` và `"01/20/2021 08:01"`. Hãy chọn hàm để chuyển từng chuỗi thành ngày hoặc ngày-giờ. Sau đó chuyển ngày-giờ thứ hai về ngày. Cuối cùng, giải thích vì sao không thể chọn `mdy()` hay `dmy()` tùy ý cho chuỗi `"7-10-2020"`.

- [ ] Xác định đúng hàm cho ba chuỗi chỉ có ngày.
- [ ] Xác định đúng hàm cho hai chuỗi có giờ.
- [ ] Chuyển ngày-giờ có giờ-phút thành ngày.
- [ ] Mô tả hai cách hiểu khác nhau của chuỗi ngày mơ hồ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
ymd("2021-01-20")
mdy("January 20th, 2021")
dmy("20-Jan-2021")
ymd_hms("2021-01-20 20:11:59")
mdy_hm("01/20/2021 08:01")
as_date(mdy_hm("01/20/2021 08:01"))
```

Chuỗi `"7-10-2020"` cho ngày 7 tháng 10 nếu dùng `dmy()`, nhưng cho ngày 10 tháng 7 nếu dùng `mdy()`. Cần xác nhận thứ tự ngày-tháng từ quy ước của dữ liệu.
</details>

## 9. Những lỗi thường gặp
- **Nhầm chuỗi ngày với đối tượng Date** — chuỗi là văn bản; dùng hàm phân tích như `ymd()` để tạo đối tượng ngày.
- **Nhầm `mdy()` với `dmy()`** — hai hàm đọc thứ tự khác nhau; xem vị trí tháng và ngày trong dữ liệu trước khi chọn.
- **Nhầm ngày với ngày-giờ** — Date không giữ giờ; Date-Time giữ thời điểm trong ngày.
- **Nhầm ví dụ `today()`/`now()` với kết quả cố định** — kết quả phụ thuộc thời điểm chạy và môi trường.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao R cần phân biệt văn bản ngày với đối tượng ngày.
2. Hãy nêu cách tên `ymd_hms()` cho biết thứ tự mà hàm đọc chuỗi.
3. Hãy mô tả một tình huống cần giữ ngày-giờ thay vì chuyển sang ngày.
4. Hãy giải thích UTC có vai trò gì khi mô tả thời gian.

## 11. Câu hỏi ôn tập

### Câu 1
Chuỗi `"20-Jan-2021"` có thứ tự ngày-tháng-năm. Hàm nào phù hợp?

A. `ymd()`  
B. `mdy()`  
C. `dmy()`  
D. `ymd_hms()`  

**Đáp án:** C. **Giải thích:** `dmy()` đọc ngày, tháng, năm. `ymd()` và `mdy()` đọc thứ tự khác; `ymd_hms()` còn dành cho chuỗi có giờ-phút-giây.

### Câu 2
Hàm nào phù hợp để đọc `"2021-01-20 20:11:59"`?

A. `ymd_hms()`  
B. `mdy()`  
C. `dmy()`  
D. `today()`  

**Đáp án:** A. **Giải thích:** Chuỗi có năm-tháng-ngày và đủ giờ-phút-giây. Các lựa chọn B, C chỉ đọc ngày theo thứ tự khác; `today()` trả ngày hiện tại.

### Câu 3
Muốn lấy ngày hiện tại, không cần phần giờ, nên dùng hàm nào?

A. `now()`  
B. `as_date(now())`  
C. `today()`  
D. `mdy_hm()`  

**Đáp án:** C. **Giải thích:** `today()` trả ngày hiện tại. `now()` trả ngày-giờ; `as_date(now())` cũng cho phần ngày nhưng bắt đầu từ ngày-giờ; `mdy_hm()` phân tích chuỗi đầu vào.

### Câu 4
Cặp hàm nào lần lượt đọc chuỗi tháng-ngày-năm và ngày-tháng-năm?

A. `ymd()` và `mdy()`  
B. `dmy()` và `ymd()`  
C. `mdy()` và `dmy()`  
D. `mdy_hm()` và `ymd_hms()`  

**Đáp án:** C. **Giải thích:** `mdy()` đọc tháng-ngày-năm và `dmy()` đọc ngày-tháng-năm. Các cặp còn lại không khớp thứ tự yêu cầu.

### Câu 5
Chọn tất cả phát biểu đúng về `mdy_hm("01/20/2021 08:01")`.

A. Tên hàm chỉ thứ tự tháng-ngày-năm, rồi giờ-phút.  
B. Hàm đọc chuỗi ngày theo thứ tự ngày-tháng-năm.  
C. Giây không có trong chuỗi được đặt là 00.  
D. Hàm trả về ngày hiện tại.  

**Đáp án:** A, C. **Giải thích:** `mdy_hm()` đọc tháng-ngày-năm và giờ-phút; khi không ghi giây, giây mặc định là 00. B mô tả thứ tự `dmy`; D là chức năng của `today()` hoặc `now()` chứ không phải hàm phân tích chuỗi.

### Câu 6
Đúng hay sai: `as_date(now())` giữ nguyên giờ, phút và giây của đối tượng ngày-giờ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `as_date()` chuyển về kiểu ngày và bỏ phần giờ, phút, giây.

### Câu 7
Nếu phân tích `"7-10-2020"` bằng `dmy()`, ngày và tháng được hiểu như thế nào?

A. Tháng 7, ngày 10  
B. Ngày 7, tháng 10  
C. Ngày 7, tháng 1  
D. Năm 7, tháng 10  

**Đáp án:** B. **Giải thích:** `dmy()` đọc ngày trước tháng, nên đây là ngày 7 tháng 10 năm 2020. `mdy()` sẽ đọc thành tháng 7, ngày 10.

### Câu 8
Vì sao cần chuyển chuỗi thời gian thành đối tượng ngày hoặc ngày-giờ trước khi phân tích? Nêu một khác biệt giữa Date và Date-Time.

**Đáp án:** Việc phân tích chuỗi tạo đối tượng mà R hiểu là mốc thời gian, nhờ đó có thể xử lý theo ngày giờ thay vì chỉ giữ văn bản. Date lưu ngày trên lịch; Date-Time còn lưu giờ, phút, giây để phân biệt các thời điểm trong cùng một ngày.

## 12. Tóm tắt kiến thức
- Date lưu ngày; Time biểu diễn giờ; Date-Time kết hợp ngày và thời điểm trong ngày.
- UTC là chuẩn thời gian quốc tế; kết quả hiện tại còn phụ thuộc thời điểm và môi trường chạy.
- Chọn `ymd()`, `mdy()` hoặc `dmy()` theo thứ tự năm, tháng, ngày trong chuỗi.
- Dùng hậu tố `_hms` hoặc `_hm` để phân tích giờ; thiếu giây thì giây là 00.
- `as_date()` chuyển ngày-giờ về ngày và bỏ thông tin giờ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Khung dữ liệu, thao tác với tệp và ma trận](./05-khung-du-lieu-tep-va-ma-tran.md) để tìm hiểu các cấu trúc dữ liệu phục vụ việc lưu trữ và thao tác với nhiều biến cùng lúc.
