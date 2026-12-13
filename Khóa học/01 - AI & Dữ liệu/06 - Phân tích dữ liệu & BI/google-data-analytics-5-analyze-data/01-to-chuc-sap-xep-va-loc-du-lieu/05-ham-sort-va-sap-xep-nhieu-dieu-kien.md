---
id: "gda-analyze--05"
title: "Hàm SORT và sắp xếp theo nhiều điều kiện"
description: "Giải thích cú pháp SORT và vận dụng thứ tự ưu tiên để sắp xếp dữ liệu theo nhiều tiêu chí trong bảng tính."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "sap-xep-du-lieu"]
objectives:
  - "Giải thích các đối số của hàm SORT và ý nghĩa của TRUE, FALSE."
  - "Phân biệt sắp xếp theo một cột với sắp xếp theo nhiều điều kiện."
  - "Vận dụng SORT để sắp xếp phạm vi theo cột chỉ định."
  - "Thực hiện sắp xếp nhiều điều kiện và bảo toàn hàng tiêu đề."
prerequisites:
  - "Sắp xếp trong bảng tính: Sort sheet và Sort range"
assessment: true
---

# Hàm SORT và sắp xếp theo nhiều điều kiện
> [!SUMMARY] Tóm tắt nhanh
> Hàm SORT tạo ra một kết quả được sắp xếp theo cột và chiều tăng hoặc giảm mà bạn chỉ định. Khi cần ưu tiên nhiều tiêu chí, hãy sắp xếp theo thứ tự từ tiêu chí chính đến tiêu chí phụ để các hàng vẫn đi cùng nhau.

## 1. Tổng quan
Ở bài trước, bạn đã sắp xếp trực tiếp cả trang tính hoặc một phạm vi trong giao diện bảng tính. Bài này chuyển sang cách dùng công thức SORT để tạo kết quả đã sắp xếp, đồng thời làm rõ cách xử lý thứ tự ưu tiên khi có nhiều tiêu chí. Ví dụ khách mời cần được nhóm theo trạng thái đã gửi lời mời, sau đó xếp tên theo bảng chữ cái trong từng nhóm. Đây là bước tiếp nối việc tổ chức dữ liệu trước khi phân tích; bài sau sẽ dùng SQL để sắp xếp và lọc bằng các mệnh đề tương ứng.

## 2. Mục tiêu học tập
- [ ] Giải thích các đối số của hàm SORT và ý nghĩa của TRUE, FALSE.
- [ ] Phân biệt sắp xếp theo một cột với sắp xếp theo nhiều điều kiện.
- [ ] Vận dụng SORT để sắp xếp phạm vi theo cột chỉ định.
- [ ] Thực hiện sắp xếp nhiều điều kiện và bảo toàn hàng tiêu đề.

## 3. Kiến thức cần chuẩn bị
Nên xem lại [Sắp xếp trong bảng tính: Sort sheet và Sort range](./04-sap-xep-trong-bang-tinh-sort-sheet-va-sort-range.md). Hãy nhớ rằng khi sắp xếp, mỗi hàng biểu diễn một bản ghi và các giá trị trong hàng phải di chuyển cùng nhau; sắp xếp một cột riêng lẻ có thể phá vỡ mối liên hệ giữa các trường. Hàng tiêu đề mô tả tên cột, không phải bản ghi dữ liệu.

## 4. Thử đoán trước
1. Trong `=SORT(A2:B10, 2, TRUE)`, số `2` chỉ điều gì?
2. Nếu muốn bàn có số lớn xuất hiện trước, bạn chọn TRUE hay FALSE?
3. Khi hai khách có cùng trạng thái lời mời, tiêu chí nào có thể quyết định thứ tự giữa họ?

## 5. Kiến thức cốt lõi

### 5.1. Hàm SORT tạo kết quả được sắp xếp
**SORT** (hàm sắp xếp) là lệnh có sẵn trong bảng tính để sắp xếp dữ liệu tăng dần hoặc giảm dần. Công thức bắt đầu bằng dấu `=` rồi đến tên hàm và các đối số trong ngoặc. Trong bảng tính hỗ trợ mảng kết quả, công thức đặt tại một ô sẽ trả về các hàng theo thứ tự mới ở vùng kết quả; dữ liệu gốc được tham chiếu vẫn giữ nguyên.

Cú pháp ví dụ:

```text
=SORT(A2:B10, 2, TRUE)
```

Ở đây `A2:B10` là phạm vi gồm hai cột; `2` là thứ tự cột bên trong phạm vi được dùng làm khóa sắp xếp; `TRUE` yêu cầu tăng dần. Trong bảng tính có thiết lập vùng dùng dấu chấm phẩy, dấu phân cách đối số có thể hiển thị khác. Hãy dùng dấu phân cách được ứng dụng của bạn chấp nhận.

### 5.2. Chỉ số cột tính từ phạm vi
Số cột trong đối số SORT là vị trí tương đối trong phạm vi, không nhất thiết là chữ cái cột trên trang tính. Với phạm vi `A2:D6`, cột A là vị trí 1, B là 2, C là 3 và D là 4. Vì vậy, nếu muốn xếp theo cột B trong phạm vi bắt đầu ở A, dùng số 2. Nếu phạm vi bắt đầu ở B, cột B lại là vị trí 1.

| Đối số trong ví dụ | Ý nghĩa | Cách hiểu |
|---|---|---|
| `A2:B10` | Phạm vi dữ liệu | Các hàng cần sắp xếp cùng nhau |
| `2` | Cột khóa trong phạm vi | Cột thứ hai của vùng, tức B trong ví dụ |
| `TRUE` | Chiều sắp xếp | Tăng dần |
| `FALSE` | Chiều sắp xếp | Giảm dần |

### 5.3. Sắp xếp tăng dần và giảm dần
**Thứ tự tăng dần** đặt giá trị từ nhỏ đến lớn; với văn bản, thường là thứ tự chữ cái từ A đến Z. **Thứ tự giảm dần** đặt giá trị từ lớn đến nhỏ; với văn bản thường là Z đến A. Trong hàm SORT theo cú pháp ở đây, TRUE là tăng dần và FALSE là giảm dần. Với số bàn, TRUE đưa bàn nhỏ lên trước, còn FALSE đưa bàn lớn lên trước.

### 5.4. Nhiều điều kiện nghĩa là có thứ tự ưu tiên
Sắp xếp nhiều điều kiện là sắp xếp theo nhiều yếu tố liên tiếp. Điều kiện đầu tiên là tiêu chí chính; điều kiện thứ hai chỉ phân định thứ tự giữa các hàng có cùng giá trị ở tiêu chí đầu. Chẳng hạn, nhóm khách theo trạng thái gửi lời mời trước, rồi xếp tên trong mỗi nhóm. Kết quả sẽ có nhóm No trước Yes, và bên trong từng nhóm, tên theo A đến Z.

Có thể mô tả quy trình như sau:

```mermaid
flowchart LR
    A["Chọn toàn bộ vùng"] --> B["Chọn tiêu chí chính"]
    B --> C["Chọn chiều sắp xếp"]
    C --> D["Thêm tiêu chí phụ"]
    D --> E["Kiểm tra hàng tiêu đề và kết quả"]
```

### 5.5. SORT trong công thức và Sort range trong giao diện
SORT phù hợp khi muốn có một vùng kết quả được tính từ dữ liệu gốc. Sort range phù hợp khi muốn sắp xếp trực tiếp một vùng hiện có bằng các tùy chọn của bảng tính. Trong giao diện Google Sheets, các tùy chọn nâng cao cho phép thêm nhiều khóa sắp xếp và đánh dấu vùng có hàng tiêu đề. Cả hai cách đều cần chọn đúng phạm vi và giữ nguyên các giá trị theo hàng.

## 6. Giải thích chi tiết

### Vì sao cần sắp xếp nhiều tiêu chí?
Một khóa sắp xếp có thể gom hoặc xếp nhóm, nhưng không nhất thiết tạo thứ tự hữu ích bên trong nhóm. Nếu chỉ sắp xếp khách theo trạng thái mời, những người cùng trạng thái có thể đứng theo một thứ tự không phục vụ tra cứu. Thêm tên làm khóa thứ hai giúp danh sách dễ quét hơn mà vẫn giữ nhóm trạng thái làm ưu tiên chính.

Trong Sort range, thứ tự các khóa quan trọng. Bảng tính xử lý tiêu chí thứ nhất trước; tiêu chí tiếp theo được dùng để sắp thứ tự các hàng hòa nhau ở tiêu chí trước. Nếu đảo vị trí để tên là khóa đầu tiên, danh sách chủ yếu sẽ xếp tên toàn bộ khách, và nhóm trạng thái không còn là cách tổ chức chính.

> [!TIP] Chọn khóa sắp xếp
> Trước khi bấm sắp xếp, nói thành câu: “Tôi muốn nhóm theo ___ trước, rồi sắp theo ___ trong mỗi nhóm.” Câu này giúp xác định chính xác thứ tự các điều kiện.

> [!WARNING] Giữ dữ liệu theo hàng
> Chọn toàn bộ các cột của bảng, không chỉ cột khóa. Nếu chỉ sắp xếp riêng cột tên hoặc trạng thái, tên có thể không còn khớp với thông tin bàn và nhóm tương ứng.

### Khi nào nên dùng công thức SORT?
Dùng SORT khi cần một danh sách đã sắp xếp tự cập nhật theo dữ liệu nguồn, chẳng hạn một bảng khách gốc và một bảng xem riêng theo số bàn. Công thức tham chiếu phạm vi dữ liệu và trả kết quả ở vị trí khác, nên cần để trống đủ ô cho kết quả tràn ra. Dùng giao diện Sort range khi đang chuẩn bị một phạm vi tại chỗ hoặc khi cần thêm các điều kiện bằng menu.

Công thức mẫu `=SORT(A2:B10, 2, TRUE)` chỉ đưa ra một cột khóa và một chiều sắp xếp. Cú pháp này không thể hiện đầy đủ yêu cầu nhiều khóa như “trạng thái rồi tên”. Hãy dùng tùy chọn sắp xếp nhiều khóa của bảng tính hoặc ghép các khóa qua cú pháp SORT cụ thể mà ứng dụng hỗ trợ; không nên giả định mọi bảng tính có cùng cách viết công thức đa khóa.

> [!NOTE] Phạm vi và tiêu đề
> Ví dụ công thức bắt đầu từ A2 để bỏ hàng tiêu đề ở A1. Khi chọn vùng A1:D6 trong Sort range, hãy bật “Data has a header row” để ứng dụng nhận biết hàng đầu là tiêu đề và không xếp tiêu đề vào giữa dữ liệu.

### Giới hạn cần kiểm tra
Giá trị trống, kiểu dữ liệu không nhất quán và cách so sánh chữ hoa, chữ thường có thể ảnh hưởng đến kết quả tùy ứng dụng. Nếu một cột số chứa số được lưu dưới dạng văn bản, thứ tự có thể không như mong đợi. Sau khi sắp xếp, kiểm tra vài hàng đầu và cuối, so sánh lại số hàng, và xác nhận từng bản ghi vẫn nguyên vẹn. Sắp xếp chỉ đổi thứ tự hiển thị hoặc thứ tự hàng; nó không sửa dữ liệu sai và cũng không lọc bỏ hàng.

## 7. Ví dụ minh họa
Giả sử bảng kế hoạch bữa tiệc nằm ở A1:D6 như sau. Đây là bảng nhỏ để minh họa; A1:D1 là tiêu đề.

| Sent Invitation | Guest Names | Table | Meal |
|---|---|---:|---|
| Yes | Mai | 2 | Chay |
| No | An | 1 | Thường |
| Yes | Bình | 1 | Thường |
| No | Lan | 2 | Chay |
| Yes | Chi | 2 | Thường |

Mục tiêu là đưa khách chưa được gửi lời mời (No) lên trước, rồi xếp tên A đến Z trong mỗi nhóm.

1. Chọn toàn bộ vùng `A1:D6`, không chỉ cột trạng thái. Làm vậy để tên, bàn và suất ăn đi cùng khách.
2. Mở **Data > Sort range > Advanced range sorting options**.
3. Đánh dấu **Data has a header row**. Như vậy hàng tiêu đề không bị coi là khách.
4. Ở điều kiện đầu, chọn **Sent Invitation** và **A to Z**. Với giá trị No và Yes, No đứng trước Yes.
5. Thêm điều kiện thứ hai là **Guest Names**, cũng chọn **A to Z**.
6. Nhấn **Sort** và kiểm tra kết quả:

| Sent Invitation | Guest Names | Table | Meal |
|---|---|---:|---|
| No | An | 1 | Thường |
| No | Lan | 2 | Chay |
| Yes | Bình | 1 | Thường |
| Yes | Chi | 2 | Thường |
| Yes | Mai | 2 | Chay |

Có thể thấy No được liệt kê trước, các tên trong nhóm No được xếp theo chữ cái; sau đó đến nhóm Yes, cũng theo thứ tự tên. Nếu muốn sắp theo bàn tăng dần bằng công thức, chọn ô trống để đặt kết quả và nhập `=SORT(A2:D6, 3, TRUE)`. Trong phạm vi A2:D6, cột Table là cột thứ ba; TRUE đặt bàn nhỏ trước. Công thức này chỉ dùng bàn làm khóa, không thay thế ví dụ nhiều điều kiện ở trên.

## 8. Thực hành
Bảng khách mời A1:D6 trong ví dụ có các cột trạng thái, tên, bàn và suất ăn. Hãy dùng Sort range để sắp No trước Yes, rồi tên A đến Z. Sau đó dùng SORT để tạo danh sách mới xếp theo bàn tăng dần.

- [ ] Chọn toàn bộ vùng dữ liệu thích hợp và nhận diện hàng tiêu đề.
- [ ] Thêm trạng thái lời mời làm điều kiện đầu tiên, A đến Z.
- [ ] Thêm tên khách làm điều kiện thứ hai, A đến Z.
- [ ] Ghi công thức SORT theo bàn tăng dần, xác định đúng số thứ tự cột trong phạm vi.
- [ ] Kiểm tra các hàng vẫn giữ đúng tên, bàn và suất ăn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với sắp xếp nhiều điều kiện, chọn A1:D6, bật “Data has a header row”, đặt Sent Invitation A to Z rồi Guest Names A to Z. Kết quả là An, Lan trong nhóm No, tiếp theo Bình, Chi, Mai trong nhóm Yes. Để sắp danh sách dữ liệu theo bàn trong A2:D6, dùng `=SORT(A2:D6, 3, TRUE)`. Số 3 là cột Table bên trong phạm vi bắt đầu từ A; TRUE nghĩa là bàn nhỏ đứng trước. Nếu vùng kết quả bị dữ liệu khác chiếm chỗ, chuyển công thức sang vùng trống.

</details>

## 9. Những lỗi thường gặp
- **Nhầm vị trí cột trong phạm vi với chữ cái cột trên trang tính** — số 2 nghĩa là cột thứ hai của vùng được truyền vào SORT; nếu vùng bắt đầu ở B thì vị trí 2 là cột C.
- **Nhầm TRUE với giảm dần** — trong cú pháp đang học, TRUE là tăng dần và FALSE là giảm dần.
- **Nhầm sắp xếp nhiều điều kiện với lọc dữ liệu** — sắp xếp đổi thứ tự hàng; lọc ẩn hoặc chọn hàng theo điều kiện.
- **Nhầm chọn cột khóa là đủ** — phải sắp cả phạm vi bản ghi để thông tin ở các cột tiếp tục khớp với nhau.

## 10. Giải thích bằng lời của bạn
Hãy viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Hàm SORT nhận phạm vi, số thứ tự cột và chiều sắp xếp để làm gì?
2. Vì sao chỉ số cột của SORT phụ thuộc vào phạm vi được chọn?
3. Khi nào cần thêm điều kiện sắp xếp thứ hai?
4. Bạn sẽ kiểm tra điều gì để chắc chắn sau khi sắp xếp dữ liệu vẫn đúng?

## 11. Câu hỏi ôn tập

### Câu 1
Trong công thức `=SORT(A2:B10, 2, TRUE)`, số 2 có nghĩa gì?

A. Sắp xếp hai hàng đầu tiên  
B. Dùng cột thứ hai trong phạm vi làm khóa  
C. Sắp xếp theo cột B của toàn bộ trang tính  
D. Trả về hai bản sao của mỗi hàng  

**Đáp án:** B. **Giải thích:** 2 là vị trí tương đối của cột khóa bên trong A2:B10. A và D diễn giải số như số lượng hàng hoặc bản sao; C không đúng vì chỉ số được tính trong phạm vi.

### Câu 2
Trong cú pháp SORT đang học, đối số nào yêu cầu thứ tự giảm dần?

A. `FALSE`  
B. `TRUE`  
C. `2`  
D. `A2:B10`  

**Đáp án:** A. **Giải thích:** FALSE biểu thị giảm dần. TRUE biểu thị tăng dần; 2 là vị trí cột; A2:B10 là phạm vi dữ liệu.

### Câu 3
Một bảng có vùng A1:D6 và hàng đầu là tiêu đề. Khi dùng Advanced range sorting options, cần làm gì để tiêu đề không bị sắp như một bản ghi?

A. Xóa tiêu đề trước khi sắp xếp  
B. Chỉ chọn cột A  
C. Đánh dấu “Data has a header row”  
D. Đặt tiêu đề ở hàng cuối  

**Đáp án:** C. **Giải thích:** Tùy chọn này báo cho bảng tính biết hàng đầu là tiêu đề. Xóa tiêu đề hoặc chuyển nó xuống dưới làm mất cấu trúc mong muốn; chỉ chọn cột A có thể tách dữ liệu khỏi hàng.

### Câu 4
Muốn nhóm khách theo Sent Invitation từ No đến Yes, rồi xếp tên A đến Z trong từng nhóm, nên chọn cách nào? (chọn một)

A. Sắp tên Z đến A trước, sau đó sắp trạng thái No đến Yes  
B. Sắp bàn tăng dần rồi trạng thái giảm dần  
C. Chỉ sắp tên A đến Z  
D. Điều kiện đầu là Sent Invitation A đến Z; điều kiện thứ hai là Guest Names A đến Z  

**Đáp án:** D. **Giải thích:** Trạng thái là khóa chính nên đứng trước, tên là khóa phụ để sắp trong nhóm. Các lựa chọn khác đặt sai tiêu chí hoặc không xử lý đủ hai yêu cầu.

### Câu 5
Phát biểu sau đúng hay sai: nếu chỉ sắp xếp riêng cột tên, các giá trị tên vẫn luôn khớp với bàn và suất ăn trong những cột khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sắp riêng một cột có thể làm tên không còn khớp với các thông tin cùng bản ghi. Hãy sắp xếp toàn bộ phạm vi dữ liệu.

### Câu 6
Trong `=SORT(A2:D6, 3, TRUE)`, nếu cột thứ ba trong phạm vi là Table, kết quả thể hiện điều gì?

A. Các hàng được xếp theo tên giảm dần  
B. Chỉ cột Table được hiển thị  
C. Các hàng được xếp theo bàn từ nhỏ đến lớn  
D. Bảng bị lọc để chỉ còn bàn số 3  

**Đáp án:** C. **Giải thích:** Số 3 chọn cột thứ ba trong phạm vi và TRUE yêu cầu tăng dần. Công thức sắp xếp hàng, không chỉ hiển thị một cột hay lọc lấy giá trị bằng 3.

### Câu 7
Bạn muốn dùng SORT để tạo một vùng kết quả xếp các hàng theo cột Table trong phạm vi A2:D6, bàn nhỏ trước. Những lựa chọn nào đúng? (chọn nhiều)

A. Dùng `=SORT(A2:D6, 3, TRUE)`  
B. Dùng `=SORT(A2:D6, 3, FALSE)`  
C. Số 3 là vị trí cột Table trong phạm vi A2:D6  
D. Chỉ chọn cột Table để các tên và suất ăn tự đi cùng nhau  

**Đáp án:** A, C. **Giải thích:** A dùng cột thứ ba làm khóa và TRUE để xếp tăng dần; C diễn giải đúng chỉ số tương đối trong phạm vi. B xếp giảm dần nên bàn lớn đứng trước, còn D có thể tách giá trị khỏi các hàng khách tương ứng.

### Câu 8
Hãy nêu bằng một đến ba câu vì sao sắp xếp theo trạng thái mời rồi theo tên hữu ích hơn chỉ sắp theo trạng thái.

**Đáp án:** Sắp theo trạng thái giúp chia khách thành hai nhóm No và Yes theo thứ tự mong muốn. Thêm tên làm khóa thứ hai giúp tìm khách nhanh trong từng nhóm mà không làm mất thứ tự ưu tiên của trạng thái.

## 12. Tóm tắt kiến thức
- SORT bắt đầu bằng dấu `=` và nhận phạm vi dữ liệu, vị trí cột khóa cùng chiều sắp xếp.
- Trong cú pháp đã học, TRUE là tăng dần, FALSE là giảm dần; số cột được tính tương đối trong phạm vi.
- Sắp xếp nhiều điều kiện dùng tiêu chí đầu làm ưu tiên chính, tiêu chí sau để phân định các hàng cùng nhóm.
- Với Sort range, chọn cả vùng dữ liệu, bật tùy chọn hàng tiêu đề nếu có và thêm khóa đúng thứ tự.
- Kiểm tra kết quả để bảo đảm dữ liệu cùng hàng không bị tách; sắp xếp không thay thế lọc hay làm sạch dữ liệu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Sắp xếp và lọc bằng SQL: ORDER BY, DESC, WHERE và AND](./06-sap-xep-va-loc-bang-sql-order-by.md) để chuyển các ý tưởng sắp xếp và lọc từ bảng tính sang câu truy vấn SQL.
