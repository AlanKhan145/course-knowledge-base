---
id: "gda-prepare--06"
title: "Kiểu dữ liệu trong bảng tính và toán tử Boolean"
description: "Nhận diện kiểu dữ liệu trong bảng tính và vận dụng AND, OR, NOT để kiểm tra điều kiện một cách chính xác."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "boolean"]
objectives:
  - "Giải thích vai trò của kiểu dữ liệu khi làm việc với bảng tính."
  - "Phân biệt kiểu số, văn bản và Boolean qua giá trị và cách sử dụng."
  - "So sánh cách hoạt động của AND, OR và NOT trong điều kiện lọc."
  - "Vận dụng toán tử Boolean để kiểm tra một tập dữ liệu đơn giản."
prerequisites:
  - "Mô hình dữ liệu: các cấp độ, kỹ thuật và vai trò của dữ liệu có cấu trúc"
assessment: true
---

# Kiểu dữ liệu trong bảng tính và toán tử Boolean
> [!SUMMARY] Tóm tắt nhanh
> Bài học giải thích kiểu dữ liệu giúp ta hiểu một giá trị trong bảng tính có thể được xử lý như thế nào. Bạn sẽ dùng AND, OR và NOT để kết hợp điều kiện lọc mà không nhầm lẫn giữa các phép kiểm tra.

## 1. Tổng quan

Sau khi đã tìm hiểu mô hình dữ liệu và dữ liệu có cấu trúc trong [Mô hình dữ liệu: các cấp độ, kỹ thuật và vai trò của dữ liệu có cấu trúc](./05-mo-hinh-du-lieu-va-du-lieu-co-cau-truc.md), ta chuyển sang những giá trị cụ thể bên trong bảng tính. Một ô có thể chứa số, văn bản hoặc kết quả đúng/sai; kiểu dữ liệu ảnh hưởng đến cách bảng tính diễn giải và xử lý ô đó. Khi lọc dữ liệu, điều kiện thường được kết hợp bằng các toán tử Boolean. Hiểu rõ các kiểu và toán tử này giúp tránh kết quả sai do dữ liệu được nhập hoặc kiểm tra không đúng cách.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của kiểu dữ liệu khi làm việc với bảng tính.
- [ ] Phân biệt kiểu số, văn bản và Boolean qua giá trị và cách sử dụng.
- [ ] So sánh cách hoạt động của AND, OR và NOT trong điều kiện lọc.
- [ ] Vận dụng toán tử Boolean để kiểm tra một tập dữ liệu đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Mô hình dữ liệu: các cấp độ, kỹ thuật và vai trò của dữ liệu có cấu trúc](./05-mo-hinh-du-lieu-va-du-lieu-co-cau-truc.md). Hai ý cần nhớ: dữ liệu được tổ chức theo quy tắc để có thể phân tích; và mỗi trường trong bảng nên chứa loại giá trị phù hợp, nhất quán.

## 4. Thử đoán trước

1. Một ô chứa `"125"` có dấu ngoặc kép có chắc chắn được bảng tính xem là số không?
2. Nếu muốn tìm sản phẩm có màu Grey hoặc Pink, nên dùng AND hay OR?
3. Điều kiện “được giao hàng và không bị hủy” cần kiểm tra mấy điều kiện?

## 5. Kiến thức cốt lõi

### 5.1. Kiểu dữ liệu nói điều gì?

**Data type** (kiểu dữ liệu) là thuộc tính xác định một giá trị thuộc loại nào và thường có thể được xử lý ra sao. Nó giúp người phân tích nhận biết mình đang làm việc với loại dữ liệu gì. Chẳng hạn, cộng hai số thường tạo ra tổng; nối hai chuỗi văn bản có thể tạo thành một nhãn dài hơn.

Các ngôn ngữ truy vấn và công cụ khác nhau có thể định nghĩa hoặc hỗ trợ các kiểu dữ liệu khác nhau. Vì vậy, khi chuyển dữ liệu giữa bảng tính, cơ sở dữ liệu hay ngôn ngữ truy vấn, cần kiểm tra cách mỗi công cụ hiểu giá trị.

### 5.2. Ba kiểu thường gặp trong bảng tính

| Kiểu dữ liệu | Có thể chứa | Cách dùng thường gặp | Ví dụ |
|---|---|---|---|
| **Number** (số) | Giá trị số | Tính toán số học, đo lường | `42`, `19.5` |
| **Text** hoặc **String** (văn bản hoặc chuỗi) | Ký tự, từ, chuỗi văn bản | Tên, mô tả, mã định danh | `Hà Nội`, `A-104` |
| **Boolean** (đúng/sai) | Một trong hai trạng thái true hoặc false | Kết quả điều kiện, cờ kiểm tra | `TRUE`, `FALSE` |

Giá trị nhìn giống số chưa chắc đang có kiểu số. Ví dụ minh họa: mã bưu chính `01234` nên thường được giữ như văn bản vì số 0 đầu mã có ý nghĩa và ta không cộng các mã bưu chính với nhau. Ngược lại, số lượng sản phẩm là giá trị số vì có thể cộng để tính tổng.

### 5.3. Boolean và điều kiện

Boolean biểu diễn đúng hoặc sai. Một phép so sánh như `Số lượng > 0` tạo ra một kết quả Boolean: đúng nếu số lượng lớn hơn 0, sai trong trường hợp còn lại. Kết quả này hữu ích khi lọc hàng, đánh dấu các dòng dữ liệu đáp ứng tiêu chí hoặc điều khiển một quyết định.

**Boolean operator** (toán tử Boolean) là toán tử kết hợp hoặc đảo điều kiện. Ba toán tử thường gặp là AND, OR và NOT:

| Toán tử | Kết quả là đúng khi | Cách hiểu |
|---|---|---|
| AND | Tất cả điều kiện đều đúng | Phải đáp ứng đồng thời |
| OR | Ít nhất một điều kiện đúng | Đáp ứng một trong các lựa chọn |
| NOT | Điều kiện được đảo ngược | Không đáp ứng điều kiện được nêu |

```mermaid
flowchart TD
    A["Kiểm tra điều kiện"] --> B["AND: tất cả đều đúng"]
    A --> C["OR: ít nhất một đúng"]
    A --> D["NOT: đảo đúng thành sai"]
```

### 5.4. Đọc điều kiện bằng lời

Điều kiện `IF (Color = "Grey") AND (Color = "Pink") THEN buy` yêu cầu màu sắc đồng thời bằng Grey và Pink để quyết định mua. Với một trường màu chỉ có một giá trị tại một thời điểm, yêu cầu này không thể thỏa mãn: một màu không thể bằng cả hai màu khác nhau cùng lúc. Nếu ý định là chấp nhận một trong hai màu thì cần OR.

Điều kiện `IF (Color = "Grey") OR (Color = "Pink") THEN buy` có nghĩa là nếu màu là Grey hoặc Pink thì quyết định mua. Chỉ một trong hai điều kiện đúng cũng đủ.

Điều kiện `IF (Color = "Grey") AND (Color = NOT "Pink") THEN buy` diễn đạt việc chọn màu Grey và đồng thời không phải Pink. Khi trường Color chỉ nhận một giá trị, vế Color = Grey đã bảo đảm nó không phải Pink; phép kiểm tra “không phải Pink” khi ấy dư thừa. Nếu muốn loại màu Pink khỏi một tập nhiều màu, ta có thể kiểm tra `NOT (Color = "Pink")`.

## 6. Giải thích chi tiết

Kiểu dữ liệu hỗ trợ cả tính toán lẫn kiểm tra chất lượng. Nếu số lượng bị nhập thành văn bản, một phép tính tổng có thể bỏ qua giá trị hoặc không hoạt động như mong đợi. Nếu trường ngày tháng bị trộn định dạng, sắp xếp có thể không đi theo trình tự thời gian. Khi nhận dữ liệu, hãy nhìn cả giá trị lẫn cách công cụ nhận diện kiểu của nó; định dạng hiển thị không phải lúc nào cũng cho biết kiểu bên trong.

Boolean giúp mô tả bộ lọc một cách rõ ràng. AND làm điều kiện chặt hơn: mỗi điều kiện bổ sung loại thêm những hàng không đáp ứng. OR mở rộng lựa chọn: chỉ cần một tiêu chí đạt. NOT loại phần thỏa mãn điều kiện được nêu, nhưng cần để ý giá trị trống và dữ liệu thiếu vì công cụ có thể xử lý chúng riêng, không đơn giản xem là “không”.

> [!TIP] Mẹo kiểm tra
> Hãy đọc công thức bằng lời trước khi áp dụng: “AND” là “và đồng thời”, “OR” là “hoặc”, “NOT” là “không”. Sau đó thử vài hàng mẫu để xem kết quả có khớp ý định không.

> [!WARNING] Cảnh báo kiểu
> Số lưu thành văn bản có thể trông giống số trên màn hình nhưng không tham gia tính toán như mong đợi. Kiểm tra kiểu trước khi sửa hàng loạt; mã định danh có số 0 đầu thường cần giữ nguyên dưới dạng văn bản.

> [!NOTE] Giới hạn điều kiện
> Không nên viết AND giữa hai giá trị loại trừ lẫn nhau của cùng một trường, như Color = Grey và Color = Pink. Hãy xác định liệu dữ liệu có thể có nhiều màu cùng lúc hay chỉ một màu trước khi chọn toán tử.

Trong bảng tính, lỗi thường gặp gồm nhập số nhầm thành văn bản; nhầm giá trị TRUE/FALSE với từ ngữ hay giá trị khác; và văn bản bị cắt ngắn do giới hạn ký tự của công cụ hoặc ô. Khi văn bản bị cắt, nội dung nhìn thấy có thể không đủ để phân biệt các nhãn. Cần kiểm tra nội dung đầy đủ và giới hạn của ứng dụng thay vì giả định phần bị khuất không tồn tại.

## 7. Ví dụ minh họa

Giả sử bảng đơn hàng có các cột `Color`, `In stock` và `Price`. Ta muốn tìm các sản phẩm Grey hoặc Pink đang còn hàng.

1. Tách yêu cầu thành điều kiện: màu là Grey; màu là Pink; hàng còn tồn kho.
2. Hai màu là lựa chọn thay thế, nên kết hợp bằng OR: `(Color = "Grey") OR (Color = "Pink")`.
3. Cả lựa chọn màu phù hợp lẫn tình trạng còn hàng đều phải đúng, nên kết hợp nhóm màu với điều kiện tồn kho bằng AND: `((Color = "Grey") OR (Color = "Pink")) AND (In stock = TRUE)`.
4. Đọc lại: sản phẩm phải còn hàng và có một trong hai màu được chấp nhận. Sản phẩm Grey đã hết hàng không đạt; sản phẩm Pink còn hàng đạt; sản phẩm Blue còn hàng không đạt.

Lý do đặt ngoặc là để thể hiện rõ nhóm lựa chọn màu. Khi điều kiện nhiều hơn, ngoặc giúp người đọc và công cụ áp dụng đúng logic dự kiến.

## 8. Thực hành

Một danh sách đăng ký có các trường `Region`, `Opted in` và `Canceled`. Hãy viết điều kiện để tìm những người ở North hoặc South, đã đồng ý nhận cập nhật (`Opted in = TRUE`) và chưa hủy (`Canceled = FALSE`). Trước khi xem lời giải, hãy tự viết điều kiện và giải thích vì sao mỗi toán tử được chọn.

- [ ] Gộp North và South bằng OR.
- [ ] Kết hợp nhóm khu vực với Opted in bằng AND.
- [ ] Thêm điều kiện chưa hủy bằng AND.
- [ ] Đọc biểu thức hoàn chỉnh thành một câu dễ hiểu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

`((Region = "North") OR (Region = "South")) AND (Opted in = TRUE) AND (Canceled = FALSE)`.

North và South là hai lựa chọn khu vực, nên dùng OR. Ba yêu cầu còn lại phải đồng thời đúng: khu vực thuộc một trong hai, người đó đã đồng ý nhận cập nhật và chưa hủy. Vì vậy nhóm OR được kết hợp với hai điều kiện khác bằng AND.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số với văn bản trông giống số** — kiểm tra kiểu và mục đích sử dụng; số lượng thường cần tính toán, mã định danh thường cần giữ như văn bản.
- **Nhầm AND với OR** — AND yêu cầu mọi điều kiện đúng; OR chỉ yêu cầu ít nhất một điều kiện đúng.
- **Nhầm NOT với một lựa chọn bổ sung** — NOT đảo một điều kiện, còn OR nối các lựa chọn có thể chấp nhận.
- **Nhầm ô trống với FALSE** — giá trị thiếu không nhất thiết tương đương sai; cần kiểm tra cách công cụ xử lý ô trống.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích kiểu dữ liệu là gì và vì sao nó quan trọng khi phân tích.
2. Nêu một ví dụ về số nên lưu thành văn bản và lý do.
3. Mô tả khác biệt giữa AND và OR bằng một tình huống lọc.
4. Viết một điều kiện có NOT và giải thích chính xác phần nào bị loại.

## 11. Câu hỏi ôn tập

### Câu 1

Kiểu dữ liệu giúp người phân tích hiểu điều gì về một giá trị?

A. Tên người đã nhập giá trị đó  
B. Loại giá trị và cách có thể xử lý nó  
C. Thời điểm bảng tính được tạo  
D. Số hàng trong toàn bộ tệp  

**Đáp án:** B. **Giải thích:** Kiểu dữ liệu xác định giá trị thuộc loại nào và hỗ trợ cách xử lý phù hợp. Tên người nhập, thời điểm tạo tệp và số hàng không được xác định bởi kiểu của một giá trị.

### Câu 2

Muốn chọn hàng thỏa mãn tất cả điều kiện về khu vực, trạng thái và thời gian, nên dùng toán tử nào để nối các điều kiện?

A. OR  
B. NOT  
C. AND  
D. STRING  

**Đáp án:** C. **Giải thích:** AND chỉ đúng khi tất cả điều kiện đều đúng. OR chỉ cần một điều kiện đúng; NOT đảo một điều kiện; STRING là tên kiểu dữ liệu, không phải toán tử Boolean.

### Câu 3

Một sản phẩm được chấp nhận nếu có màu Grey hoặc Pink. Điều kiện màu nên dùng cách nào?

A. `(Color = "Grey") OR (Color = "Pink")`  
B. `(Color = "Grey") AND (Color = "Pink")`  
C. `NOT (Color = "Grey") AND (Color = "Pink")`  
D. `(Color = "Grey") AND NOT (Color = "Pink")`  

**Đáp án:** A. **Giải thích:** Màu Grey và Pink là hai lựa chọn thay thế nên dùng OR. B yêu cầu một màu bằng cả hai giá trị đồng thời; C loại Grey và vẫn đòi Pink; D yêu cầu Grey và không Pink, không diễn đạt ý chấp nhận một trong hai.

### Câu 4

Giá trị nào phù hợp nhất để lưu dưới dạng văn bản thay vì số?

A. Tổng doanh thu cần cộng  
B. Nhiệt độ cần tính trung bình  
C. Số lượng sản phẩm tồn kho  
D. Mã định danh `00721` cần giữ số 0 đầu  

**Đáp án:** D. **Giải thích:** Mã định danh là nhãn nhận diện, không phải đại lượng để tính toán; lưu dạng văn bản giúp bảo toàn số 0 đầu. Các giá trị còn lại là đại lượng số thường cần tính toán.

### Câu 5

Một người chỉ được đưa vào danh sách nếu đã đồng ý nhận tin và chưa hủy đăng ký. Chọn các biểu thức Boolean phù hợp (chọn nhiều).

A. `(Opted in = TRUE) AND (Canceled = FALSE)`  
B. `(Opted in = TRUE) OR (Canceled = FALSE)`  
C. `(Opted in = TRUE) AND NOT (Canceled = TRUE)`  
D. `NOT (Opted in = TRUE) AND (Canceled = FALSE)`  

**Đáp án:** A, C. **Giải thích:** A nêu trực tiếp hai điều kiện phải cùng đúng. C tương đương nếu Canceled là trạng thái đúng/sai: không bị hủy cũng là Canceled = FALSE. B cho phép chỉ một trong hai tiêu chí đúng; D yêu cầu chưa đồng ý.

### Câu 6

Điều kiện `(Color = "Grey") AND (Color = "Pink")` có thể đúng với một ô Color chỉ chứa một màu tại một thời điểm. (đúng/sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một giá trị đơn trong trường Color không thể đồng thời bằng Grey và Pink. Nếu chấp nhận một trong hai màu thì dùng OR.

### Câu 7

Giải thích ngắn gọn sự khác nhau giữa NOT và OR, kèm một ví dụ về từng toán tử.

**Đáp án:** NOT đảo kết quả của một điều kiện, chẳng hạn `NOT (Color = "Pink")` chọn màu không phải Pink. OR chấp nhận khi ít nhất một điều kiện đúng, chẳng hạn màu Grey hoặc Pink.

## 12. Tóm tắt kiến thức

- Kiểu dữ liệu cho biết một giá trị thuộc loại nào và ảnh hưởng đến cách xử lý nó.
- Bảng tính thường làm việc với số, văn bản/chuỗi và Boolean đúng/sai.
- AND đòi hỏi mọi điều kiện đúng; OR chỉ cần một điều kiện đúng; NOT đảo một điều kiện.
- Dữ liệu số nhập thành văn bản, giá trị Boolean nhập lẫn lộn và văn bản bị cắt ngắn đều có thể gây lỗi.
- Kiểm tra logic bằng lời và thử hàng mẫu giúp phát hiện điều kiện mâu thuẫn hoặc không đúng mục tiêu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics).

## 14. Bài học tiếp theo

Tiếp tục với [Dữ liệu dạng bảng, bản ghi, trường và bảng tính](./07-du-lieu-dang-bang-ban-ghi-truong.md) để hiểu cách các giá trị và trường hợp riêng được tổ chức thành bảng dữ liệu.
