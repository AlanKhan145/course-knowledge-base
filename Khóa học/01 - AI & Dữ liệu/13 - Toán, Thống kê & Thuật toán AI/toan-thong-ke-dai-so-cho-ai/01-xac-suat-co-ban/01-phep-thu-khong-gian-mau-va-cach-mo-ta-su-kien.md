---
id: "mathai--01"
title: "Phép thử, không gian mẫu và cách mô tả sự kiện"
description: "Nhận diện phép thử, liệt kê không gian mẫu và biểu diễn sự kiện như một tập hợp kết cục."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xac-suat", "phep-thu", "khong-gian-mau", "su-kien"]
objectives:
  - "Giải thích phép thử, kết cục, sự kiện và không gian mẫu bằng ví dụ."
  - "Liệt kê các kết cục phù hợp với một phép thử đã mô tả."
  - "Biểu diễn sự kiện bằng tập con của không gian mẫu."
  - "Phân biệt sự kiện chắc chắn với một kết cục riêng lẻ."
prerequisites:
  - "Khuyến nghị biết Đại số phổ thông, phương trình cơ bản, hàm số và khả năng đọc biểu đồ; chưa cần kiến thức lập trình"
assessment: true
---

# Phép thử, không gian mẫu và cách mô tả sự kiện
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn xác định những kết quả có thể xảy ra trước khi tính xác suất. Mô tả đúng phép thử và không gian mẫu là nền tảng để tránh đếm thiếu hoặc đếm trùng.

## 1. Tổng quan

Trong xác suất, ta thường bắt đầu từ một tình huống chưa biết kết quả: tung đồng xu, chọn sản phẩm hoặc quan sát một giao dịch. Muốn nói một sự kiện có thể xảy ra hay không, trước hết cần xác định chính xác ta đang làm phép thử nào và những kết quả nào được xem là có thể. Bài này xây dựng ngôn ngữ cơ bản của xác suất: phép thử, kết cục, không gian mẫu và sự kiện. Đây là bước mở đầu của module xác suất và cách đếm; phép toán giữa các sự kiện sẽ được học tiếp ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích phép thử, kết cục, sự kiện và không gian mẫu bằng ví dụ.
- [ ] Liệt kê các kết cục phù hợp với một phép thử đã mô tả.
- [ ] Biểu diễn sự kiện bằng tập con của không gian mẫu.
- [ ] Phân biệt sự kiện chắc chắn với một kết cục riêng lẻ.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Bạn nên biết Đại số phổ thông, phương trình cơ bản, hàm số và khả năng đọc biểu đồ; chưa cần kiến thức lập trình. Bài giải thích đủ để bạn học độc lập.

Hai ý cần nhớ: một tập hợp là một nhóm phần tử được xác định rõ; phép liệt kê cần có quy tắc nhất quán. Khi đếm cấu hình, hãy xác định một kết quả bao gồm những thuộc tính nào trước khi ghi danh sách.

## 4. Thử đoán trước

1. Tung một đồng xu một lần: “mặt ngửa” là phép thử hay kết cục?
2. Nếu ghi nhận cả dòng xe và màu xe, hai chiếc cùng màu nhưng khác dòng có được xem là cùng kết quả không?
3. Một sự kiện có thể gồm nhiều kết cục không?

## 5. Kiến thức cốt lõi

### 5.1. Phép thử và kết cục

**Experiment** (phép thử) là một quy trình hoặc nhóm điều kiện cơ bản được thực hiện để quan sát hiện tượng nào xảy ra. Trong xác suất, phép thử thường có kết quả chưa biết trước, dù ta có thể mô tả các khả năng. Ví dụ, “tung đồng xu một lần” là phép thử; “tung đồng xu cho đến khi thấy mặt ngửa” là một quy trình khác vì số lần tung có thể thay đổi.

**Outcome** (kết cục) là một kết quả cụ thể của phép thử. Khi tung đồng xu một lần, mặt ngửa và mặt sấp là hai kết cục có thể có trong mô hình đơn giản. Kết cục không phải là toàn bộ quy trình.

### 5.2. Không gian mẫu

**Sample space** (không gian mẫu), thường ký hiệu là $\Omega$, là tập hợp tất cả kết cục có thể xảy ra của phép thử theo cách ta đã định nghĩa. Với một lần tung đồng xu, có thể viết $\Omega=\{\text{ngửa},\text{sấp}\}$. Với phép thử chọn xe, nếu kết quả cần ghi cả dòng và màu, mỗi kết cục là một cặp như (sedan, trắng).

Không gian mẫu phụ thuộc vào câu hỏi. Nếu chỉ ghi dòng xe, “sedan” có thể là một kết cục; nếu ghi cả dòng và màu, kết cục phải chi tiết hơn. Một mô hình tốt đủ chi tiết để trả lời câu hỏi, nhưng không thêm thuộc tính không cần thiết.

### 5.3. Sự kiện là tập hợp kết cục

**Event** (sự kiện) là một việc hoặc hiện tượng mà ta quan tâm. Trong mô hình xác suất, sự kiện được biểu diễn bằng một tập con của không gian mẫu. Chẳng hạn, với phép thử chọn xe theo dòng và màu, sự kiện “chọn xe màu đen” gồm mọi cặp có màu đen.

Sự kiện có thể chứa một kết cục hoặc nhiều kết cục. Nếu sự kiện chỉ có một kết cục, ví dụ “chọn hatchback màu đen”, đó vẫn là một sự kiện. Không gian mẫu cũng tương ứng với sự kiện chắc chắn: kết cục của phép thử chắc chắn nằm trong không gian mẫu.

### 5.4. Sự kiện chắc chắn và cách đọc ký hiệu

Sự kiện chắc chắn là sự kiện luôn xảy ra khi phép thử được thực hiện theo đúng mô tả. Nó gồm toàn bộ không gian mẫu và thường ký hiệu là $U$ hoặc $\Omega$. Ví dụ, nếu phép thử là chọn một xe trong danh sách, sự kiện “chiếc được chọn thuộc một trong các cấu hình có trong danh sách” là chắc chắn.

| Khái niệm | Câu hỏi cần trả lời | Ví dụ tung đồng xu |
|---|---|---|
| Phép thử | Ta thực hiện việc gì? | Tung một lần |
| Kết cục | Một kết quả cụ thể là gì? | Ngửa |
| Không gian mẫu | Có tất cả kết quả nào? | $\{\text{ngửa},\text{sấp}\}$ |
| Sự kiện | Ta quan tâm nhóm kết quả nào? | Ra mặt ngửa |
| Sự kiện chắc chắn | Điều gì luôn đúng? | Kết quả là ngửa hoặc sấp |

### 5.5. Sơ đồ từ quy trình đến sự kiện

```mermaid
flowchart LR
 A["Mô tả phép thử"] --> B["Liệt kê kết cục"]
 B --> C["Tạo không gian mẫu"]
 C --> D["Chọn kết cục quan tâm"]
 D --> E["Biểu diễn sự kiện"]
```

## 6. Giải thích chi tiết

Lý do phải định nghĩa phép thử trước là cùng một tình huống đời thường có thể tạo ra các không gian mẫu khác nhau. Giả sử một cửa hàng có xe thuộc hai dòng, năm màu và ba mẫu. Nếu lựa chọn được mô tả bởi một dòng, một màu và một mẫu, mỗi cấu hình đầy đủ là một kết cục. Nếu câu hỏi chỉ quan tâm dòng xe thì các màu và mẫu có thể được gộp lại. Việc gộp chỉ hợp lệ khi thuộc tính bị bỏ qua không ảnh hưởng đến sự kiện cần xét.

Khi từng thuộc tính được kết hợp tự do, số cấu hình tổng cộng được tính bằng phép nhân: $2\times5\times3=30$. Đây là phép tính tay dựa trên các con số đã cho. Số này giả định mọi dòng đều có đủ năm màu và ba mẫu. Nếu có ràng buộc về khả năng kết hợp, cần lập danh sách hoặc sơ đồ phù hợp thay vì áp dụng máy móc phép nhân.

Điều kiện “không được chọn xe hatchback màu đen” loại bỏ các cấu hình đồng thời có dòng hatchback và màu đen. Nếu có ba mẫu cho cấu hình đó, ta loại ba kết cục, còn $30-3=27$ cấu hình. Kết quả này giả định hatchback là một trong hai dòng, mọi mẫu của dòng đó đều có màu đen trong danh sách lựa chọn, và không có ràng buộc bổ sung. Đây là minh họa cho việc mô tả sự kiện bằng điều kiện trên kết cục; phép toán tập hợp sẽ được trình bày sâu hơn trong bài tiếp theo.

Trong khoa học dữ liệu, phép thử có thể là một lần rút mẫu, một phiên người dùng truy cập, hoặc một giao dịch được ghi nhận. Ta phải xác định đơn vị quan sát. Chẳng hạn, “một người dùng nhấp quảng cáo ít nhất một lần trong phiên” khác với “mỗi lần nhấp quảng cáo”. Một người có thể tạo nhiều lần nhấp, nên hai định nghĩa cho các kết cục và sự kiện khác nhau.

> [!TIP] Mẹo
> Hãy viết kết cục dưới dạng có cấu trúc. Với xe, dùng (dòng, màu, mẫu); với hai lần tung, dùng cặp kết quả theo thứ tự lần một và lần hai.

> [!WARNING] Cảnh báo
> Không gian mẫu phải gồm đủ các kết cục của phép thử, không chỉ các kết quả thuận lợi cho sự kiện bạn muốn tính. Nếu bỏ sót kết cục, mô tả xác suất sau này sẽ sai.

> [!NOTE] Ghi chú
> “Chắc chắn” luôn được hiểu trong phạm vi mô hình và điều kiện đã nêu. Nếu đổi quy trình hoặc tập lựa chọn, không gian mẫu và sự kiện chắc chắn cũng có thể đổi.

## 7. Ví dụ minh họa

Giả sử một cửa hàng cho khách chọn một chiếc xe. Có hai dòng: sedan và hatchback; năm màu; ba mẫu. Khách chọn một cấu hình gồm đủ ba thuộc tính. Hỏi có bao nhiêu cấu hình tất cả, và có bao nhiêu cấu hình nếu không chọn hatchback màu đen?

**Bước 1: Xác định phép thử.** Phép thử là chọn một cấu hình xe. Kết quả được ghi bằng (dòng, màu, mẫu), để không nhập nhằng hai xe khác mẫu.

**Bước 2: Đếm không gian mẫu.** Có hai lựa chọn dòng, năm lựa chọn màu và ba lựa chọn mẫu. Nếu các lựa chọn kết hợp tự do, không gian mẫu có $2\times5\times3=30$ kết cục.

**Bước 3: Mô tả điều kiện loại trừ.** “Hatchback màu đen” cố định dòng và màu, nhưng mẫu còn ba khả năng. Do đó điều kiện loại trừ ba kết cục.

**Bước 4: Tính số cấu hình còn lại.** Có $30-3=27$ cấu hình không vi phạm điều kiện. Lập luận này đếm số kết cục, chưa tính xác suất chọn mỗi cấu hình; muốn tính xác suất còn phải biết quy tắc chọn.

## 8. Thực hành

Giả sử một phép thử gồm tung đồng xu hai lần và ghi thứ tự kết quả. Hãy làm các việc sau:

- [ ] Nêu phép thử bằng một câu.
- [ ] Liệt kê không gian mẫu bằng các cặp có thứ tự.
- [ ] Viết sự kiện “lần tung đầu tiên ra ngửa” dưới dạng tập hợp.
- [ ] Nêu một sự kiện chắc chắn trong phép thử này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Phép thử là tung một đồng xu hai lần và ghi kết quả lần một rồi lần hai. Không gian mẫu là $\{(ngửa,ngửa),(ngửa,sấp),(sấp,ngửa),(sấp,sấp)\}$. Sự kiện lần đầu ra ngửa là $\{(ngửa,ngửa),(ngửa,sấp)\}$. Sự kiện chắc chắn là kết quả ghi nhận thuộc một trong bốn cặp trên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phép thử với kết cục** — phép thử là quy trình được thực hiện; kết cục là một kết quả cụ thể của quy trình.
- **Nhầm sự kiện với một kết cục duy nhất** — sự kiện là tập hợp kết cục, nên có thể gồm nhiều kết quả.
- **Nhầm không gian mẫu với kết quả thuận lợi** — không gian mẫu liệt kê mọi kết cục có thể; tập thuận lợi chỉ là phần ta đang quan tâm.
- **Bỏ thuộc tính quan trọng khi mô tả kết cục** — nếu câu hỏi phân biệt màu hoặc mẫu, hãy giữ thuộc tính ấy trong từng kết cục.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích phép thử và kết cục bằng một tình huống bạn tự chọn.
2. Vì sao cần nói rõ thuộc tính nào được ghi nhận trong một kết cục?
3. Sự kiện khác không gian mẫu ở điểm nào?
4. Nêu một sự kiện chắc chắn gắn với phép thử bạn đã mô tả.

## 11. Câu hỏi ôn tập

### Câu 1

Trong phép thử tung một đồng xu một lần, đâu là một kết cục?

A. Thực hiện thao tác tung đồng xu  
B. Mặt ngửa xuất hiện  
C. Tập gồm ngửa và sấp  
D. Sự kiện đồng xu cho kết quả có thể ghi nhận  

**Đáp án:** B. **Giải thích:** Mặt ngửa là một kết quả cụ thể; A là phép thử, C là không gian mẫu, D là sự kiện chắc chắn.

### Câu 2

Khái niệm nào chỉ tập hợp tất cả kết cục có thể xảy ra của một phép thử?

A. Sự kiện được quan tâm  
B. Một kết cục riêng lẻ  
C. Không gian mẫu  
D. Quy trình quan sát  

**Đáp án:** C. **Giải thích:** Không gian mẫu chứa mọi kết cục có thể của phép thử.

### Câu 3

Trong một phép thử chọn xe theo dòng, màu và mẫu, đâu là cách ghi một kết cục đủ chi tiết?

A. (sedan, xanh, mẫu 1)  
B. Các xe màu xanh  
C. Chọn một chiếc xe bất kỳ  
D. Tập mọi cấu hình xe có thể  

**Đáp án:** A. **Giải thích:** Một kết cục cụ thể ghi rõ một lựa chọn cho từng thuộc tính; D là không gian mẫu.

### Câu 4

Sự kiện “xe được chọn có màu đen” trong phép thử chọn xe là gì? (chọn nhiều)

A. Có thể gồm nhiều kết cục thỏa điều kiện màu đen  
B. Một quy trình chọn xe được thực hiện  
C. Toàn bộ không gian mẫu dù có màu khác  
D. Tập các kết cục xe có màu đen  

**Đáp án:** A, D. **Giải thích:** Sự kiện là tập các kết cục thỏa màu đen và có thể gồm nhiều kết cục. B mô tả quy trình, còn C là toàn bộ không gian mẫu dù có thể chứa màu khác.

### Câu 5

Đúng hay sai: Sự kiện chắc chắn tương ứng với toàn bộ không gian mẫu của phép thử đã xác định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mọi kết cục có thể đều làm sự kiện chắc chắn xảy ra.

### Câu 6

Giả sử có hai dòng xe, năm màu và ba mẫu, mọi lựa chọn kết hợp tự do. Nếu loại các xe hatchback màu đen ở cả ba mẫu, còn bao nhiêu cấu hình?

A. 25  
B. 27  
C. 28  
D. 30  

**Đáp án:** B. **Giải thích:** Tổng cộng có $2\times5\times3=30$ cấu hình. Điều kiện loại trừ cố định dòng và màu, còn ba mẫu nên loại ba cấu hình; còn 27.

### Câu 7

Vì sao một sự kiện được biểu diễn bằng tập con của không gian mẫu? Trả lời ngắn gọn.

**Đáp án:** Vì sự kiện xác định những kết cục nào làm điều ta quan tâm xảy ra. Mỗi kết cục thỏa điều kiện được đưa vào tập sự kiện, còn kết cục không thỏa thì không.

## 12. Tóm tắt kiến thức

- Phép thử là quy trình hoặc nhóm điều kiện dùng để quan sát kết quả.
- Kết cục là một kết quả cụ thể của phép thử.
- Không gian mẫu $\Omega$ gồm tất cả kết cục có thể theo mô tả đã chọn.
- Sự kiện là tập con của không gian mẫu và có thể chứa một hoặc nhiều kết cục.
- Sự kiện chắc chắn gồm toàn bộ không gian mẫu; mô hình cần ghi rõ thuộc tính và ràng buộc.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Essential Math for Data Science
- Probability theory: sample spaces and events

## 14. Bài học tiếp theo

Tiếp tục với [Phép toán tập hợp của sự kiện, độc lập, xung khắc và sự kiện bù](./02-phep-toan-tap-hop-cua-su-kien-doc-lap-xung-khac-va.md) để kết hợp các sự kiện và diễn đạt những quan hệ thường gặp giữa chúng.
