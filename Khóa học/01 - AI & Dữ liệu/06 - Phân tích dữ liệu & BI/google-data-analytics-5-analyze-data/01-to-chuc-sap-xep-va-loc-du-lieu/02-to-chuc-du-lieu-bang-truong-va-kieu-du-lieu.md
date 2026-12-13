---
id: "gda-analyze--02"
title: "Tổ chức dữ liệu: bảng, trường, kiểu dữ liệu và cấu trúc cơ sở dữ liệu"
description: "Giải thích cách tổ chức bảng, trường và kiểu dữ liệu để chọn, truy xuất và phân tích dữ liệu chính xác hơn."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "to-chuc-du-lieu", "kieu-du-lieu"]
objectives:
  - "Giải thích vai trò của bảng, trường và cấu trúc cơ sở dữ liệu trong phân tích."
  - "Phân biệt STRING, INTEGER và FLOAT theo cách dữ liệu được dùng."
  - "Mô tả cách cấu trúc bảng giúp xác định dữ liệu cần thu thập và mối quan hệ giữa các bảng."
  - "Vận dụng CAST và cách trình bày bảng tính để chuẩn bị dữ liệu cho một câu hỏi phân tích."
prerequisites:
  - "Phân tích dữ liệu là gì và bốn giai đoạn của quá trình phân tích"
assessment: true
---

# Tổ chức dữ liệu: bảng, trường, kiểu dữ liệu và cấu trúc cơ sở dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn hiểu dữ liệu được tổ chức thành bảng, cột và kiểu dữ liệu như thế nào. Cấu trúc phù hợp giúp tìm, cập nhật và phân tích dữ liệu chính xác, đồng thời hỗ trợ tái sử dụng dữ liệu về sau.

## 1. Tổng quan

Một phép tính đúng vẫn có thể cho kết quả sai nếu dữ liệu đầu vào được tổ chức hoặc diễn giải không đúng. Chẳng hạn, giá mua được lưu dưới dạng văn bản có thể không cộng được như một giá trị số. Bài này nằm sau phần giới thiệu quá trình phân tích và chuẩn bị nền tảng để học cách sắp xếp, lọc dữ liệu ở bài kế tiếp. Trọng tâm là bảng, trường, kiểu dữ liệu và cách cấu trúc cơ sở dữ liệu gắn với câu hỏi phân tích.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của bảng, trường và cấu trúc cơ sở dữ liệu trong phân tích.
- [ ] Phân biệt STRING, INTEGER và FLOAT theo cách dữ liệu được dùng.
- [ ] Mô tả cách cấu trúc bảng giúp xác định dữ liệu cần thu thập và mối quan hệ giữa các bảng.
- [ ] Vận dụng CAST và cách trình bày bảng tính để chuẩn bị dữ liệu cho một câu hỏi phân tích.

## 3. Kiến thức cần chuẩn bị

Ở bài [Phân tích dữ liệu là gì và bốn giai đoạn của quá trình phân tích](./01-phan-tich-du-lieu-la-gi-va-bon-giai-doan.md), bạn đã gặp quy trình đi từ câu hỏi đến hành động. Hãy nhớ rằng câu hỏi phân tích quyết định dữ liệu nào cần thiết, còn dữ liệu cần được chuẩn bị và kiểm tra trước khi diễn giải. Bài này nhắc lại các ý đó và giải thích cách cấu trúc dữ liệu giúp chúng ta thực hiện chúng.

## 4. Thử đoán trước

1. Vì sao cột giá mua có thể trông như số nhưng vẫn không cộng được?
2. Nếu muốn đếm xe đã bán theo thương hiệu, bạn cần xác định những trường nào?
3. Ẩn một cột không cần dùng trong bảng tính có làm dữ liệu trong cột đó biến mất không?

## 5. Kiến thức cốt lõi

### 5.1. Tổ chức dữ liệu ảnh hưởng đến phân tích

**Data organization** (tổ chức dữ liệu) là cách phân loại và sắp xếp dữ liệu để người dùng và hệ thống có thể tìm thấy, hiểu, cập nhật và phân tích nó. Nếu các giá trị cùng ý nghĩa được ghi theo nhiều dạng, kết quả lọc hoặc tổng hợp có thể bị ảnh hưởng. Cách tổ chức cũng tác động đến việc thu thập thông tin: khi biết trước câu hỏi và trường cần có, ta có thể thiết kế việc thu thập phù hợp.

Cấu trúc rõ ràng còn giúp tái sử dụng dữ liệu trong nghiên cứu sau này. Thay vì bắt đầu lại từ đầu, nhà phân tích có thể truy xuất những trường cần thiết, kiểm tra định dạng và áp dụng cách phân tích mới.

### 5.2. Bảng, hàng và trường

**Table** (bảng) là cách trình bày dữ liệu theo hàng và cột. Bảng giúp phân loại thông tin theo tiêu chí rõ ràng, đồng thời hỗ trợ truy xuất và cập nhật có hệ thống. Trong một bảng dạng dữ liệu thông thường, mỗi hàng biểu diễn một bản ghi hoặc đối tượng; mỗi cột biểu diễn một thuộc tính.

**Field** (trường) là một thuộc tính được lưu thành cột, chẳng hạn tên, ngày tháng hoặc giá trị. Các trường nên có tên mô tả rõ nội dung và chứa các giá trị nhất quán. Một bảng bán xe có thể có các trường như mã giao dịch, thương hiệu, ngày bán và giá bán.

| Thành phần | Ý nghĩa | Ví dụ trong dữ liệu bán xe |
|---|---|---|
| Bảng | Tập dữ liệu có tổ chức | Giao dịch bán xe |
| Hàng | Một bản ghi hoặc sự kiện | Một giao dịch bán |
| Trường/cột | Một thuộc tính của bản ghi | Thương hiệu, ngày bán |
| Giá trị | Nội dung tại giao điểm hàng và cột | Một thương hiệu hoặc một ngày cụ thể |

### 5.3. Kiểu dữ liệu của trường

**Data type** (kiểu dữ liệu) mô tả loại giá trị mà một trường chứa và những thao tác phù hợp với giá trị đó. Trong cơ sở dữ liệu, các kiểu thường gặp gồm **STRING** (chuỗi văn bản), **INTEGER** (số nguyên) và **FLOAT** (số thập phân). Ví dụ, tên thương hiệu thường là STRING; số xe đã bán thường là INTEGER; giá mua có phần lẻ có thể là FLOAT.

Kiểu dữ liệu phải phù hợp với ý nghĩa và cách sử dụng. Mã bưu chính có thể chỉ gồm chữ số nhưng thường nên xem như chuỗi, vì ta không cộng hay lấy trung bình mã đó. Ngược lại, nếu cần tính tổng chi phí, giá mua cần được đọc như một kiểu số phù hợp.

### 5.4. Cấu trúc cơ sở dữ liệu trả lời câu hỏi nào?

**Database structure** (cấu trúc cơ sở dữ liệu) là cách các bảng và trường được thiết kế, cùng với cách chúng liên hệ với nhau. Cấu trúc tốt giúp xác định dữ liệu nào phải lấy để trả lời câu hỏi phân tích hoặc hỗ trợ dự báo. Nó cũng xác định mối quan hệ giữa các bảng và trường, giúp duy trì tính toàn vẹn dữ liệu.

Ví dụ, câu hỏi “Tổng số xe của một thương hiệu đã bán là bao nhiêu?” cần dữ liệu giao dịch bán xe có trường thương hiệu và thông tin để đếm từng xe hoặc từng giao dịch. Câu hỏi “Chi nhánh nào có phụ tùng sửa chữa cho một loại xe cụ thể?” cần thông tin về phụ tùng, loại xe và chi nhánh, cùng mối liên hệ giữa chúng. Nếu các bảng kết nối không rõ, có thể ghép nhầm phụ tùng với xe hoặc chi nhánh.

### 5.5. Chuyển kiểu trong SQL

Khi kiểu dữ liệu hiện có không phù hợp với phép phân tích, có thể chuyển đổi kiểu. Trong SQL, **CAST** (chuyển kiểu dữ liệu) dùng để chuyển một giá trị hoặc biểu thức sang kiểu khác. Ví dụ, cột giá mua được lưu dưới dạng STRING có thể cần chuyển sang FLOAT để tính tổng chi phí.

```sql
SELECT CAST(purchase_price AS FLOAT) AS purchase_price_number
FROM purchases;
```

Câu lệnh này tạo biểu thức số từ giá trị văn bản để phục vụ phép tính. Tên kiểu số thực khác nhau giữa các hệ cơ sở dữ liệu (ví dụ BigQuery dùng `FLOAT64`), nên hãy kiểm tra tên kiểu của hệ bạn đang dùng. Việc chuyển kiểu chỉ thành công khi nội dung có thể diễn giải theo kiểu đích; ký tự không phải số hoặc cách viết số không phù hợp có thể gây lỗi. Chuyển kiểu không tự sửa dữ liệu sai về mặt ý nghĩa.

### 5.6. Tổ chức dữ liệu trong bảng tính

Bảng tính cũng cần hàng và cột được sắp xếp hợp lý. Ẩn cột không cần thiết hoặc chứa thông tin trùng lặp có thể giúp giao diện gọn hơn và giảm nhầm lẫn; thao tác ẩn không xóa dữ liệu. Có thể dùng **conditional formatting** (định dạng có điều kiện) để làm nổi bật giá trị đáng chú ý, hoặc bộ lọc để chỉ hiển thị các bản ghi liên quan.

Sắp xếp đưa giá trị về thứ tự nhất định, chẳng hạn theo ngày hoặc giá trị, giúp quan sát xu hướng. Lọc tập trung vào các bản ghi phục vụ phân tích hiện tại. Đây là những công cụ tổ chức và khám phá; chúng không thay thế việc chọn kiểu dữ liệu chính xác.

## 6. Giải thích chi tiết

### Từ câu hỏi đến cấu trúc dữ liệu

Hãy bắt đầu bằng câu hỏi, sau đó xác định đơn vị cần phân tích. Nếu muốn đếm số xe bán ra, đơn vị có thể là từng xe hoặc từng giao dịch. Tiếp theo, liệt kê trường cần có, ví dụ thương hiệu và mã giao dịch. Cuối cùng, kiểm tra kiểu dữ liệu và cách các bảng liên quan với nhau. Trình tự này tránh thu thập quá nhiều dữ liệu không cần thiết, đồng thời giảm nguy cơ thiếu trường quan trọng.

```mermaid
flowchart LR
A["Câu hỏi phân tích"] --> B["Xác định bản ghi"]
B --> C["Chọn trường cần thiết"]
C --> D["Kiểm tra kiểu dữ liệu"]
D --> E["Phân tích và diễn giải"]
```

Cấu trúc bảng giúp phân biệt các nhóm dữ liệu. Danh mục rõ ràng giúp tập trung và so sánh các nhóm, chẳng hạn doanh số theo thương hiệu hay phụ tùng theo chi nhánh. Tuy vậy, danh mục chỉ hữu ích khi các giá trị được gán nhất quán; nếu cùng một thương hiệu có nhiều cách viết, nhóm có thể bị tách thành những mục riêng.

> [!TIP] Kiểm tra ý nghĩa
> Trước khi chọn kiểu, hãy hỏi: “Tôi sẽ làm gì với giá trị này?” Nếu chỉ nhận diện hoặc phân loại, chuỗi có thể phù hợp. Nếu tính tổng hoặc trung bình, cần giá trị số có thể diễn giải hợp lệ.

### Định dạng đúng và điều chỉnh trong quá trình làm

Định dạng phù hợp giúp hệ thống và phần mềm phân tích xử lý dữ liệu hiệu quả hơn, đồng thời hạn chế lỗi khi tính toán. Ngày tháng cần được nhận diện như ngày nếu muốn sắp xếp theo thời gian; số tiền cần là số nếu muốn tính tổng. Trong thực tế, có thể phải điều chỉnh định dạng hoặc kiểu dữ liệu ở nhiều giai đoạn phân tích, khi phát hiện dữ liệu nhập chưa đúng hoặc nhu cầu phân tích thay đổi.

> [!WARNING] Chuyển kiểu có điều kiện
> Không nên CAST toàn bộ cột mà chưa kiểm tra giá trị. Một chuỗi như “không rõ” không thể chuyển trực tiếp thành FLOAT. Hãy xác định cách xử lý giá trị thiếu hoặc không hợp lệ trước khi tính toán.

Ẩn cột là một thay đổi về cách nhìn, không phải cách xóa hay làm sạch dữ liệu. Nếu một cột lặp lại thông tin, cần quyết định dựa trên mục tiêu phân tích và kiểm tra nguồn gốc dữ liệu trước khi loại bỏ. Tương tự, định dạng có điều kiện chỉ làm nổi bật ô; nó không thay thế việc xác minh giá trị.

## 7. Ví dụ minh họa

Một cửa hàng muốn biết tổng chi phí mua xe theo thương hiệu. Bảng `purchases` có các trường `brand` và `purchase_price`; giá mua hiện được lưu dưới dạng STRING.

1. **Xác định câu hỏi và đơn vị:** Cần tổng chi phí của các giao dịch mua, nhóm theo thương hiệu. Mỗi hàng cần đại diện cho một giao dịch mua.
2. **Chọn trường:** Cần `brand` để phân nhóm và `purchase_price` để cộng. Nếu bảng có mã giao dịch, trường đó giúp kiểm tra mỗi giao dịch có được tính một lần hay không.
3. **Kiểm tra kiểu:** `brand` là STRING hợp lý. `purchase_price` cần kiểu số, nhưng hiện là STRING nên phép cộng số có thể không thực hiện đúng.
4. **Kiểm tra nội dung:** Xác định các giá trị giá có thể đổi thành số và tìm các ô trống hoặc ký tự bất thường. Chỉ chuyển kiểu sau khi biết cách xử lý những giá trị đó.
5. **Chuyển kiểu và tính:** Dùng CAST sang FLOAT khi dữ liệu hợp lệ, rồi cộng theo thương hiệu. Kết quả chỉ đáng tin khi mỗi hàng đúng là một giao dịch và các giá trị tiền tệ có định dạng nhất quán.

Ví dụ truy vấn minh họa sau khi đã kiểm tra dữ liệu:

```sql
SELECT brand,
       SUM(CAST(purchase_price AS FLOAT)) AS total_purchase_cost
FROM purchases
GROUP BY brand;
```

Cấu trúc dữ liệu quyết định câu hỏi có thể trả lời được: nếu thiếu thương hiệu, không thể phân nhóm theo thương hiệu; nếu giá vẫn là chuỗi không chuyển đổi được, phép tính có thể thất bại. Việc định nghĩa bảng, trường và kiểu phù hợp ngay từ khâu thu thập cũng giúp dữ liệu dễ tái sử dụng trong các phân tích sau.

## 8. Thực hành

Một bảng tính ghi nhận việc sửa chữa xe có các cột: `branch`, `vehicle_type`, `part_name`, `repair_date`, `part_cost_text`, `notes`. Cửa hàng muốn xác định chi phí phụ tùng theo chi nhánh cho từng loại xe.

- [ ] Chọn các trường trực tiếp cần cho câu hỏi.
- [ ] Nêu kiểu dữ liệu phù hợp cho từng trường được chọn.
- [ ] Giải thích vì sao `part_cost_text` cần được xem xét trước khi tính tổng.
- [ ] Nêu một cách dùng bảng tính để tập trung vào một chi nhánh và một cách làm nổi bật giá trị cần kiểm tra.
- [ ] Giải thích vì sao mối quan hệ giữa chi nhánh, loại xe và phụ tùng phải rõ ràng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Cần `branch`, `vehicle_type` và `part_cost_text`; có thể cần `part_name` để biết các phụ tùng nào góp vào chi phí. `branch`, `vehicle_type` và `part_name` thường là STRING; ngày sửa chữa nên là kiểu ngày; chi phí nên được chuyển sang kiểu số như FLOAT nếu có phần thập phân. Trước khi cộng, cần kiểm tra `part_cost_text` có ký tự hoặc giá trị không thể chuyển thành số hay không. Có thể lọc bảng theo chi nhánh và loại xe, rồi dùng định dạng có điều kiện để làm nổi bật ô chi phí trống hoặc có định dạng bất thường. Mối quan hệ rõ ràng giúp tránh gắn nhầm phụ tùng vào loại xe hoặc chi nhánh.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trường với giá trị** — trường là thuộc tính/cột như `brand`; giá trị là nội dung cụ thể nằm trong một hàng của cột đó.
- **Nhầm số có ký tự số với kiểu số** — mã nhận diện có thể chỉ gồm chữ số nhưng vẫn nên là STRING nếu không dùng để tính toán.
- **Nhầm ẩn cột với xóa dữ liệu** — ẩn chỉ thay đổi phần đang hiển thị; dữ liệu vẫn còn trong bảng tính.
- **Nhầm CAST với làm sạch dữ liệu** — CAST đổi kiểu khi nội dung hợp lệ; nó không tự phát hiện hay sửa mọi giá trị sai.

## 10. Giải thích bằng lời của bạn

1. Vì sao tổ chức dữ liệu hợp lý có thể ảnh hưởng đến kết quả phân tích?
2. Hãy mô tả quan hệ giữa bảng, hàng, trường và giá trị bằng một ví dụ bạn biết.
3. Khi nào STRING, INTEGER hoặc FLOAT phù hợp với một trường? Hãy giải thích theo thao tác cần thực hiện.
4. Nếu giá mua đang là văn bản, bạn sẽ kiểm tra và chuyển đổi nó như thế nào trước khi tính tổng?

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào trong bảng thường biểu diễn một thuộc tính như thương hiệu hoặc ngày bán?

A. Hàng  
B. Trường/cột  
C. Bản ghi  
D. Bảng  

**Đáp án:** B. **Giải thích:** Trường/cột biểu diễn thuộc tính. Hàng thường là một bản ghi; bảng chứa tập hợp dữ liệu; bản ghi là một quan sát cụ thể.

### Câu 2

Một cột lưu tên thương hiệu để phân nhóm xe. Kiểu nào thường phù hợp nhất?

A. FLOAT  
B. INTEGER  
C. STRING  
D. Ngày tháng  

**Đáp án:** C. **Giải thích:** Tên thương hiệu là văn bản nên STRING phù hợp. FLOAT và INTEGER dành cho giá trị số; kiểu ngày dùng cho mốc thời gian.

### Câu 3

Bạn muốn tính tổng chi phí từ cột giá mua đang lưu dưới dạng văn bản. Cách xử lý nào phù hợp?

A. Dùng CAST để chuyển sang kiểu số sau khi kiểm tra giá trị  
B. Ẩn cột giá mua  
C. Sắp xếp theo tên thương hiệu  
D. Đổi tên cột thành `total_cost`  

**Đáp án:** A. **Giải thích:** CAST có thể chuyển văn bản số sang kiểu số để tính toán, nhưng nên kiểm tra giá trị trước. Ẩn hoặc sắp xếp không đổi kiểu; đổi tên cột cũng không chuyển đổi nội dung.

### Câu 4

Cấu trúc cơ sở dữ liệu hỗ trợ câu hỏi nào? (chọn nhiều)

A. Tổng số xe một thương hiệu đã bán  
B. Phụ tùng sửa chữa cho một loại xe cụ thể tại một chi nhánh  
C. Màu nền nào đẹp nhất cho bảng tính  
D. Mối quan hệ giữa các bảng và trường cần dùng  

**Đáp án:** A, B, D. **Giải thích:** Hai câu hỏi A và B cần dữ liệu được cấu trúc và liên kết phù hợp; D mô tả trực tiếp vai trò của cấu trúc. Màu nền không xác định câu hỏi dữ liệu có thể trả lời.

### Câu 5

Ẩn một cột không cần thiết trong bảng tính sẽ xóa dữ liệu của cột đó. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ẩn chỉ làm cột không hiện trên màn hình; dữ liệu vẫn tồn tại và có thể hiện lại.

### Câu 6

Vì sao kiểu dữ liệu của một trường cần phù hợp với cách phân tích?

A. Vì kiểu dữ liệu quyết định màu hiển thị của mọi ô  
B. Vì mỗi kiểu chỉ dùng được trong một bảng duy nhất  
C. Vì tên trường sẽ tự động thay đổi theo phép tính  
D. Vì kiểu phù hợp cho phép hệ thống thực hiện đúng thao tác như cộng số hoặc phân loại văn bản  

**Đáp án:** D. **Giải thích:** Phần mềm cần hiểu một giá trị là số, văn bản hay ngày để áp dụng phép tính và xử lý phù hợp. Kiểu dữ liệu không tự quyết định màu, tên trường hay số bảng.

### Câu 7

Nêu các bước cần cân nhắc trước khi cộng cột giá mua đang lưu dưới dạng STRING.

**Đáp án:** Trước hết, kiểm tra các giá trị để tìm ô trống hoặc nội dung không thể diễn giải thành số. Sau đó, chuyển các giá trị hợp lệ sang kiểu số bằng CAST và xử lý giá trị không hợp lệ theo quy tắc phù hợp trước khi tính tổng.

## 12. Tóm tắt kiến thức

- Tổ chức dữ liệu hợp lý giúp tìm kiếm, truy xuất, cập nhật, phân tích và tái sử dụng dữ liệu.
- Bảng chứa hàng và trường; trường là thuộc tính, còn giá trị là nội dung cụ thể trong bảng.
- STRING, INTEGER và FLOAT phục vụ những dạng giá trị và thao tác khác nhau; kiểu cần phù hợp với mục tiêu phân tích.
- Cấu trúc cơ sở dữ liệu giúp xác định dữ liệu cần lấy và mối quan hệ giữa các bảng, qua đó hỗ trợ tính toàn vẹn.
- CAST chuyển kiểu trong SQL khi dữ liệu phù hợp; cần kiểm tra nội dung trước khi chuyển.
- Trong bảng tính, bộ lọc, sắp xếp và định dạng có điều kiện giúp tập trung, quan sát dữ liệu; ẩn cột không xóa dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Sắp xếp, lọc và bảng chéo: khái niệm và lợi ích](./03-sap-xep-loc-va-bang-cheo-khai-niem.md) để tìm hiểu cách sắp xếp và lọc hỗ trợ tập trung vào các nhóm dữ liệu cần phân tích.
