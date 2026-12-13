---
id: "gda-process--14"
title: "Làm việc với chuỗi văn bản: Split, LEFT, RIGHT, MID, CONCATENATE và TRIM"
description: "Bạn sẽ biết cách tách, trích xuất, ghép và chuẩn hóa chuỗi văn bản trong bảng tính để chuẩn bị dữ liệu cho phân tích."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "chuoi-van-ban", "bang-tinh"]
objectives:
  - "Giải thích chuỗi văn bản, chuỗi con và cách công cụ Split tách dữ liệu theo dấu phân cách."
  - "So sánh và vận dụng LEFT, RIGHT, MID để lấy các ký tự ở vị trí xác định."
  - "Dùng CONCATENATE để ghép chuỗi và TRIM để loại khoảng trắng thừa."
  - "Chọn cách xử lý phù hợp, kiểm tra kết quả và nhận biết giới hạn của thao tác với chuỗi."
prerequisites:
  - "Định dạng có điều kiện, xóa trùng lặp, COUNTIF và LEN"
assessment: true
---

# Làm việc với chuỗi văn bản: Split, LEFT, RIGHT, MID, CONCATENATE và TRIM

> [!SUMMARY] Tóm tắt nhanh
> Chuỗi văn bản có thể chứa nhiều thành phần cần tách, chuẩn hóa hoặc ghép lại trước khi phân tích. Bài này hướng dẫn dùng Split và các hàm LEFT, RIGHT, MID, CONCATENATE, TRIM để xử lý những trường hợp đó có kiểm soát.

## 1. Tổng quan

Một ô bảng tính đôi khi chứa cả mã sản phẩm, địa điểm và mã nhận diện; một khoảng trắng thừa cũng có thể khiến hai giá trị trông giống nhau nhưng được máy tính xem là khác. Trong Module 2, bài này tiếp nối các thao tác kiểm tra dữ liệu bằng cách tập trung vào văn bản. Bạn sẽ học cách tách theo dấu phân cách, lấy ký tự theo vị trí, ghép các phần và loại khoảng trắng thừa. Các thao tác này hữu ích khi cấu trúc chuỗi đã biết, nhưng cần kiểm tra dữ liệu trước và sau khi biến đổi.

## 2. Mục tiêu học tập

- [ ] Giải thích chuỗi văn bản, chuỗi con và cách công cụ Split tách dữ liệu theo dấu phân cách.
- [ ] So sánh và vận dụng LEFT, RIGHT, MID để lấy các ký tự ở vị trí xác định.
- [ ] Dùng CONCATENATE để ghép chuỗi và TRIM để loại khoảng trắng thừa.
- [ ] Chọn cách xử lý phù hợp, kiểm tra kết quả và nhận biết giới hạn của thao tác với chuỗi.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Định dạng có điều kiện, xóa trùng lặp, COUNTIF và LEN](./04-dinh-dang-co-dieu-kien-xoa-trung-lap-va-ham-dem.md). Hai khái niệm hữu ích là ô và cột: công thức thường tham chiếu đến một ô, rồi được sao chép xuống các hàng còn lại. Hàm LEN đã học trước đó đếm số ký tự, giúp kiểm tra độ dài chuỗi sau khi tách hoặc ghép.

## 4. Thử đoán trước

1. Nếu một ô chứa `SP48291-X7`, dấu gạch ngang có thể giúp tách chuỗi thành những phần nào?
2. Khi mã cần lấy nằm ở giữa một chuỗi, LEFT hay MID phù hợp hơn?
3. Vì sao hai ô cùng hiển thị `Hà Nội` vẫn có thể không khớp khi tra cứu?

## 5. Kiến thức cốt lõi

### 5.1. Chuỗi và chuỗi con

**Text string** (chuỗi văn bản) là tập hợp ký tự trong một ô, thường là chữ cái nhưng cũng có thể gồm chữ số, dấu cách và dấu phân cách. **Substring** (chuỗi con) là một phần nhỏ hơn nằm trong chuỗi. Chẳng hạn, `SP48291-X7` là chuỗi; `SP48291` và `X7` là các chuỗi con.

Trong bảng tính, ký tự số lưu dưới dạng văn bản vẫn là văn bản. Điều đó hữu ích khi số 0 ở đầu có ý nghĩa trong mã, nhưng cũng có nghĩa là không nên mặc định phép tính số học áp dụng được.

### 5.2. Split: chia theo dấu phân cách

**Split** (tách chuỗi) chia văn bản dựa trên một ký tự hoặc dấu phân cách được chọn, rồi đặt từng phần vào ô hoặc cột mới. Trong Google Sheets, chọn cột cần tách, vào **Data (Dữ liệu)**, chọn **Split text to columns (Tách văn bản thành cột)**, rồi chọn dấu phân cách phù hợp như dấu gạch ngang hoặc dấu phẩy.

| Cách làm | Dựa vào điều gì | Phù hợp khi | Cần chú ý |
|---|---|---|---|
| Split | Dấu phân cách trong chuỗi | Mọi hàng có cấu trúc phân tách nhất quán | Kiểm tra cột bên cạnh có dữ liệu để tránh ghi đè |
| LEFT | Vị trí từ đầu chuỗi | Phần cần lấy luôn ở đầu | Độ dài cần lấy phải đúng |
| RIGHT | Vị trí từ cuối chuỗi | Phần cần lấy luôn ở cuối | Độ dài cần lấy phải đúng |
| MID | Vị trí bắt đầu và số ký tự | Phần cần lấy nằm ở vị trí giữa cố định | Vị trí bắt đầu phải tính đúng |

Split rất nhanh với dữ liệu có cấu trúc ổn định. Nếu dấu phân cách xuất hiện bên trong tên hoặc số phần thay đổi theo hàng, kết quả có thể không như mong đợi. Hãy thử trên bản sao hoặc cột trống và xem từng cột đầu ra.

### 5.3. LEFT, RIGHT và MID: lấy ký tự theo vị trí

Các hàm này trả về một đoạn văn bản. Cú pháp tham chiếu một ô hoặc phạm vi; khi tính cho từng hàng, có thể dùng địa chỉ ô cụ thể.

- **LEFT** (lấy từ trái) lấy số ký tự chỉ định từ đầu chuỗi. Cú pháp: `=LEFT(range, number_of_characters)`. Dùng để tách mã sản phẩm gồm 5 chữ số ở đầu chuỗi, nếu định dạng mã đảm bảo vị trí đó.
- **RIGHT** (lấy từ phải) lấy số ký tự chỉ định từ cuối chuỗi. Cú pháp: `=RIGHT(range, number_of_characters)`. Dùng để lấy mã nhận diện gồm 4 ký tự ở cuối mã sản phẩm.
- **MID** (lấy từ giữa) lấy số ký tự chỉ định bắt đầu tại vị trí xác định. Cú pháp: `=MID(range, start_position, number_of_characters)`. Dùng để lấy mã tiểu bang gồm 2 ký tự từ mã khách hàng có thành phố, tiểu bang và mã số.

Trong công thức, `range` thường được thay bằng tham chiếu ô như `A2`. Vị trí ký tự trong MID được đếm từ 1, không phải 0.

### 5.4. CONCATENATE và TRIM

**CONCATENATE** (nối chuỗi) ghép hai hoặc nhiều chuỗi văn bản thành một chuỗi duy nhất. Cú pháp: `=CONCATENATE(text1, text2, ...)`. Ví dụ có thể ghép phần số và mã nhận diện đã tách để tạo lại mã sản phẩm đầy đủ. Hàm chỉ ghép nguyên văn; muốn có dấu gạch ngang hoặc khoảng trắng ở giữa thì đưa dấu đó thành một đối số, chẳng hạn `=CONCATENATE(A2, "-", B2)`.

**TRIM** (loại khoảng trắng thừa) loại khoảng trắng ở đầu, cuối và khoảng trắng lặp giữa các từ, thường chuẩn hóa khoảng trắng thông thường thành một dấu cách. Cú pháp: `=TRIM(range)`. Nó giúp văn bản gọn và nhất quán hơn trước khi lọc hoặc đối chiếu.

### 5.5. Luồng xử lý chuỗi

```mermaid
flowchart LR
    A["Quan sát cấu trúc"] --> B["Chọn dấu phân cách hoặc vị trí"]
    B --> C["Tách hoặc trích xuất"]
    C --> D["Chuẩn hóa khoảng trắng"]
    D --> E["Ghép nếu cần"]
    E --> F["Kiểm tra kết quả"]
```

Thứ tự có thể thay đổi theo bài toán. Chẳng hạn, TRIM trước khi Split có thể giúp loại dấu cách thừa quanh dữ liệu; với một chuỗi mã có vị trí cố định, dùng LEFT, MID hoặc RIGHT trực tiếp có thể hợp lý hơn.

## 6. Giải thích chi tiết

### Chọn công cụ theo cấu trúc

Split dựa vào dấu phân cách, còn LEFT, RIGHT và MID dựa vào vị trí và số ký tự. Dùng Split khi các phần đã được ngăn cách nhất quán. Dùng hàm vị trí khi thành phần cần lấy luôn nằm ở cùng vị trí, như năm ký tự đầu là mã số. Nếu cấu trúc thay đổi theo hàng, công thức vị trí cố định có thể lấy nhầm; trước tiên hãy xác định quy tắc và kiểm tra các trường hợp khác nhau.

### Khoảng trắng và khả năng khớp

Một dấu cách ở đầu hoặc cuối thường khó nhìn thấy nhưng có thể làm sai kết quả so sánh. TRIM xử lý nhiều khoảng trắng thừa thông thường. Tuy nhiên, dữ liệu sao chép từ trang web có thể chứa khoảng trắng đặc biệt mà TRIM không loại được. Khi giá trị vẫn không khớp, cần kiểm tra ký tự ẩn hoặc chuẩn hóa bổ sung phù hợp với công cụ đang dùng.

> [!TIP] Kiểm tra độ dài
> Kết hợp LEN với quan sát trực tiếp để kiểm tra số ký tự. Nếu mã nhận diện được quy định dài 4 ký tự, LEN trên kết quả RIGHT nên trả về 4; nếu không, hãy kiểm tra chuỗi gốc và số ký tự được yêu cầu.

### Công thức và dữ liệu gốc

Các hàm tạo ra kết quả từ dữ liệu đầu vào; chúng không tự xác nhận thành phần đó đúng nghiệp vụ. Ví dụ, lấy hai ký tự ở vị trí mã tiểu bang chỉ tạo ra hai ký tự, không chứng minh đó là mã hợp lệ. Giữ cột gốc để đối chiếu và ghi rõ cột kết quả đã được tạo bằng quy tắc nào. Các thao tác này là một phần chuẩn bị dữ liệu; xác minh toàn diện và lập tài liệu quy trình sẽ được học ở Module 4.

> [!WARNING] Cẩn thận ghi đè
> Split có thể điền kết quả vào các cột kế bên. Nếu các cột đó đang chứa dữ liệu, kết quả có nguy cơ ghi đè. Hãy bảo đảm vùng đầu ra trống hoặc làm việc trên bản sao trước khi tách.

### Khác biệt giữa công cụ bảng tính

Tên menu, dấu phân cách đối số trong công thức và cách xử lý dữ liệu có thể khác giữa ứng dụng hoặc thiết lập vùng. Ví dụ dưới đây dùng dấu phẩy làm dấu ngăn cách đối số. Nếu bảng tính của bạn cần dấu chấm phẩy, hãy thay dấu phân cách trong công thức theo thiết lập đó. Luôn xem trước kết quả trên một vài hàng trước khi áp dụng cho toàn cột.

## 7. Ví dụ minh họa

Giả sử cột A chứa mã dạng `48291-X7Q4`, trong đó 5 ký tự đầu là mã số sản phẩm và 4 ký tự cuối là mã nhận diện. Ta cần hai trường riêng, sau đó ghép lại bằng dấu gạch ngang để tạo mã chuẩn.

1. Tại B2 nhập `=LEFT(A2, 5)`. Kết quả là `48291`, vì phần mã số nằm ở đầu chuỗi và dài 5 ký tự.
2. Tại C2 nhập `=RIGHT(A2, 4)`. Kết quả là `X7Q4`, vì mã nhận diện nằm ở cuối và dài 4 ký tự.
3. Tại D2 nhập `=CONCATENATE(B2, "-", C2)`. Kết quả là `48291-X7Q4`. Dấu gạch ngang được đưa vào như một chuỗi riêng để cấu trúc ban đầu được tái tạo.
4. Sao chép công thức xuống các hàng còn lại, rồi kiểm tra một vài hàng. Dùng `=LEN(B2)` và `=LEN(C2)` để xem các phần có độ dài dự kiến hay không; đối chiếu D với A để phát hiện khác biệt.

Ví dụ minh họa khác: nếu ô E2 có văn bản `  Lan   Nguyễn ` với khoảng trắng thừa, `=TRIM(E2)` trả về `Lan Nguyễn`. Nếu mã khách hàng có cấu trúc `HANOI-CA-0042` và mã tiểu bang luôn bắt đầu ở vị trí 7, công thức `=MID(F2, 7, 2)` lấy `CA`. Quy tắc vị trí này chỉ dùng được khi cấu trúc và độ dài phần thành phố nhất quán.

## 8. Thực hành

Cột A chứa ba mã theo cấu trúc `12345-ABCD`, chẳng hạn `73018-K9M2`. Hãy tạo cột mã số, cột mã nhận diện và cột mã đầy đủ có dấu gạch ngang. Cột B chứa tên có khoảng trắng đầu, cuối hoặc lặp giữa các từ. Tạo cột tên đã chuẩn hóa.

- [ ] Dùng LEFT để lấy 5 ký tự đầu của mã.
- [ ] Dùng RIGHT để lấy 4 ký tự cuối.
- [ ] Dùng CONCATENATE để ghép hai phần bằng dấu gạch ngang.
- [ ] Dùng TRIM để chuẩn hóa tên.
- [ ] Kiểm tra độ dài hai phần mã và so sánh mã ghép với mã gốc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giả sử mã ở A2 và tên ở B2. Tại C2 nhập `=LEFT(A2, 5)`, tại D2 nhập `=RIGHT(A2, 4)`, tại E2 nhập `=CONCATENATE(C2, "-", D2)`, và tại F2 nhập `=TRIM(B2)`. Với mã mẫu `73018-K9M2`, C2 là `73018`, D2 là `K9M2`, E2 là `73018-K9M2`. Dùng `=LEN(C2)` và `=LEN(D2)` để kiểm tra độ dài lần lượt là 5 và 4. Sao chép công thức xuống từng hàng và xác nhận E khớp A.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Split với LEFT/RIGHT/MID** — Split chia theo dấu phân cách; ba hàm còn lại lấy ký tự theo vị trí và độ dài đã chỉ định.
- **Nhầm MID với vị trí bắt đầu bằng 0** — vị trí đầu tiên là 1; tính sai vị trí sẽ lấy sai chuỗi con.
- **Nhầm CONCATENATE với hàm tự chèn dấu phân cách** — hàm chỉ ghép các đối số; muốn có dấu gạch ngang hoặc dấu cách phải thêm rõ ràng.
- **Nhầm TRIM là công cụ làm sạch mọi ký tự ẩn** — TRIM xử lý khoảng trắng thừa thông thường, không bảo đảm loại mọi ký tự trắng đặc biệt hoặc sửa lỗi chính tả.

## 10. Giải thích bằng lời của bạn

1. Chuỗi văn bản và chuỗi con khác nhau như thế nào? Hãy nêu một ví dụ.
2. Khi nào bạn chọn Split thay vì LEFT, RIGHT hoặc MID?
3. CONCATENATE xử lý dấu phân cách giữa hai phần ra sao?
4. TRIM giải quyết vấn đề nào, và khi nào cần kiểm tra thêm?

## 11. Câu hỏi ôn tập

### Câu 1

Một chuỗi văn bản trong ô bảng tính là gì?

A. Một tập hợp ký tự trong ô  
B. Chỉ một giá trị số có thể tính toán  
C. Một bảng gồm nhiều hàng  
D. Một biểu đồ của dữ liệu  

**Đáp án:** A. **Giải thích:** Chuỗi văn bản là tập hợp ký tự trong ô. B nhầm văn bản với số; C và D là cấu trúc hoặc biểu diễn dữ liệu khác.

### Câu 2

Cột A chứa `59371-Q4R8`, trong đó 5 ký tự đầu là mã sản phẩm. Công thức nào lấy phần đó?

A. `=RIGHT(A2, 5)`  
B. `=MID(A2, 1, 5)`  
C. `=LEFT(A2, 5)`  
D. `=TRIM(A2)`  

**Đáp án:** C. **Giải thích:** LEFT lấy số ký tự chỉ định từ bên trái. A lấy từ cuối, B cũng có thể trích đúng đoạn nhưng không vận dụng LEFT cho phần nằm đầu chuỗi; D chỉ xử lý khoảng trắng.

### Câu 3

Một chuỗi có mã tiểu bang hai ký tự nằm giữa chuỗi tại vị trí cố định. Hàm nào phù hợp để lấy đoạn đó?

A. CONCATENATE  
B. RIGHT  
C. TRIM  
D. MID  

**Đáp án:** D. **Giải thích:** MID lấy số ký tự từ vị trí bắt đầu xác định. RIGHT chỉ lấy cuối chuỗi, TRIM xử lý khoảng trắng, CONCATENATE ghép chuỗi.

### Câu 4

Muốn ghép hai chuỗi thành một giá trị có dấu gạch ngang ở giữa, cần làm gì? (chọn nhiều)

A. Dùng CONCATENATE với hai chuỗi và dấu gạch ngang làm đối số  
B. Dùng RIGHT để chèn dấu phân cách  
C. Dùng TRIM để tự thêm dấu gạch ngang  
D. Đưa dấu gạch ngang vào nội dung một trong hai chuỗi trước khi ghép  

**Đáp án:** A, D. **Giải thích:** CONCATENATE ghép mọi đối số theo thứ tự, vì vậy có thể truyền dấu gạch ngang riêng; cũng có thể ghép khi dấu đã nằm trong chuỗi. RIGHT lấy ký tự, không chèn dấu; TRIM không thêm dấu phân cách.

### Câu 5

TRIM thường loại khoảng trắng thừa ở đầu, cuối và giữa các từ trong chuỗi. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** TRIM xử lý khoảng trắng thừa thông thường, chuẩn hóa khoảng trắng giữa từ. Nó không bảo đảm xử lý mọi loại ký tự trắng đặc biệt.

### Câu 6

Cách nào phù hợp nhất để chia nội dung theo dấu phẩy thành các cột mới khi mọi hàng có cùng cấu trúc?

A. MID  
B. Split text to columns  
C. TRIM  
D. LEN  

**Đáp án:** B. **Giải thích:** Công cụ Split tách dựa trên dấu phân cách và đặt phần vào cột mới. MID dựa vào vị trí; TRIM bỏ khoảng trắng thừa; LEN đếm ký tự.

### Câu 7

Vì sao nên kiểm tra độ dài và đối chiếu chuỗi sau khi dùng hàm trích xuất?

**Đáp án:** Để phát hiện trường hợp cấu trúc đầu vào thay đổi hoặc số ký tự được chỉ định không phù hợp. Công thức lấy ra một đoạn văn bản nhưng không tự xác nhận đoạn đó đúng về nghiệp vụ.

## 12. Tóm tắt kiến thức

- Chuỗi văn bản là tập hợp ký tự; chuỗi con là một phần của chuỗi đó.
- Split tách chuỗi theo dấu phân cách, còn LEFT, RIGHT và MID lấy ký tự theo vị trí.
- CONCATENATE ghép chuỗi; phải đưa dấu phân cách vào rõ ràng nếu cần.
- TRIM loại khoảng trắng thừa thông thường, giúp dữ liệu nhất quán hơn.
- Giữ dữ liệu gốc, kiểm tra độ dài và xem kết quả trên nhiều hàng trước khi dùng cho phân tích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ trong làm sạch dữ liệu](./06-sap-xep-loc-bang-tong-hop-vlookup-va-bieu-do.md) để học cách tổ chức, tổng hợp và đối chiếu dữ liệu bằng các công cụ bảng tính khác.
