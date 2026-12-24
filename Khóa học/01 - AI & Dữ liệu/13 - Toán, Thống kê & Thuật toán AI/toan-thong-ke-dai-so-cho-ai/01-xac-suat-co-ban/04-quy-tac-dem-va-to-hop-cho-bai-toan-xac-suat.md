---
id: "mathai--04"
title: "Quy tắc đếm và tổ hợp cho bài toán xác suất"
description: "Bạn sẽ chọn đúng quy tắc đếm, xác định ảnh hưởng của thứ tự và hoàn lại, rồi dùng số kết cục để tính xác suất."
order: 4
duration: 28
difficulty: beginner
language: vi
tags: ["xác-suất", "quy-tắc-đếm", "tổ-hợp", "hoán-vị"]
objectives:
  - "Giải thích quy tắc cộng và quy tắc nhân bằng tình huống có các lựa chọn."
  - "So sánh hoán vị, chỉnh hợp và tổ hợp theo thứ tự và hoàn lại."
  - "Dùng sơ đồ cây hoặc bảng để kiểm tra không gian mẫu."
  - "Vận dụng phép đếm để tính xác suất khi các kết cục đồng khả năng."
prerequisites:
  - "Xác suất có điều kiện, quy tắc nhân, xác suất toàn phần và Bayes"
assessment: true
---

# Quy tắc đếm và tổ hợp cho bài toán xác suất
> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp đếm số kết cục mà không cần liệt kê từng trường hợp. Chọn đúng quy tắc đếm là bước quan trọng để lập không gian mẫu và tính xác suất chính xác.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Khi một phép thử có nhiều kết cục, việc liệt kê đầy đủ có thể nhanh chóng trở nên rườm rà. Quy tắc cộng, quy tắc nhân và các công thức chọn sắp xếp giúp đếm có hệ thống. Điểm cần quyết định trước là các lựa chọn diễn ra theo những nhánh loại trừ nhau hay qua nhiều bước nối tiếp. Sau đó, ta xét thứ tự có ý nghĩa không và đối tượng có được hoàn lại hay không. Đây là nền tảng để tính xác suất bằng số kết cục thuận lợi chia cho tổng số kết cục, khi chúng đồng khả năng.

## 2. Mục tiêu học tập

- [ ] Giải thích quy tắc cộng và quy tắc nhân bằng tình huống có các lựa chọn.
- [ ] So sánh hoán vị, chỉnh hợp và tổ hợp theo thứ tự và hoàn lại.
- [ ] Dùng sơ đồ cây hoặc bảng để kiểm tra không gian mẫu.
- [ ] Vận dụng phép đếm để tính xác suất khi các kết cục đồng khả năng.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Xác suất có điều kiện, quy tắc nhân, xác suất toàn phần và Bayes](./03-xac-suat-co-dieu-kien-quy-tac-nhan-xac-suat-toan.md).

Cần nhớ: **phép thử** (experiment) tạo ra một **kết cục** (outcome); tập hợp mọi kết cục có thể là **không gian mẫu** (sample space), thường ký hiệu $\Omega$. Một **sự kiện** (event) là tập con của không gian mẫu. Với các kết cục đồng khả năng, $P(A)=|A|/|\Omega|$, trong đó $|A|$ là số kết cục thuộc sự kiện $A$.

## 4. Thử đoán trước

1. Một mã gồm hai chữ số, chữ số được phép lặp. Có bao nhiêu mã?
2. Chọn ba người trong nhóm để lập đội. Đổi thứ tự gọi tên có tạo đội mới không?
3. Chọn một món từ thực đơn trưa hoặc thực đơn tối. Khi nào nên cộng số lựa chọn?

## 5. Kiến thức cốt lõi

### 5.1. Quy tắc cộng: lựa chọn giữa các trường hợp

**Quy tắc cộng** (addition rule for counting) dùng khi ta chọn một trường hợp trong các nhánh loại trừ nhau. Nếu có $a$ cách thuộc nhánh thứ nhất và $b$ cách thuộc nhánh thứ hai, tổng là $a+b$. Điều kiện “loại trừ nhau” quan trọng: một kết quả không được bị đếm ở cả hai nhánh.

Giả sử một quán có 4 loại trà và 3 loại nước ép, mỗi lần khách chỉ chọn một loại đồ uống. Nếu hai nhóm đồ uống tách biệt, có $4+3=7$ lựa chọn. Nếu một món xuất hiện ở cả hai danh sách thì cần loại trùng hoặc chia lại trường hợp trước khi cộng.

### 5.2. Quy tắc nhân: nhiều bước nối tiếp

**Quy tắc nhân** (multiplication rule for counting) áp dụng khi kết quả được tạo qua nhiều bước. Nếu bước đầu có $a$ cách và với mỗi cách đó bước sau có $b$ cách, số kết quả là $ab$. Với nhiều bước, nhân số lựa chọn của từng bước, miễn các số lựa chọn đã tính đúng cho từng nhánh.

Giả sử một vé thử nghiệm có một ký tự chọn từ 3 chữ và một chữ số từ 4 chữ số được phép. Mỗi ký tự có thể ghép với bất cứ chữ số nào, nên có $3\times4=12$ vé. Đây là phép đếm có thứ tự: vị trí ký tự và chữ số khác nhau.

### 5.3. Thứ tự và hoàn lại

**Hoàn lại** (with replacement) nghĩa là sau mỗi lần lấy, đối tượng được trả lại và vẫn có thể chọn ở lượt sau. **Không hoàn lại** (without replacement) nghĩa là đối tượng đã lấy không còn trong tập lựa chọn kế tiếp. Hai câu hỏi này độc lập với việc thứ tự có ý nghĩa hay không.

| Cách chọn | Thứ tự có ý nghĩa? | Hoàn lại? | Cách đếm điển hình |
|---|---|---|---|
| Mã gồm $k$ vị trí, chọn từ $n$ ký hiệu | Có | Có | $n^k$ |
| Lấy $k$ vật theo lượt, vật không trở lại | Có | Không | $n(n-1)\cdots(n-k+1)$ |
| Chọn nhóm $k$ vật | Không | Không | $\binom{n}{k}$ |
| Chọn nhiều lượt, cho phép lặp nhưng chỉ quan tâm số lượng từng loại | Không | Có | Tổ hợp lặp, khi cần |

Bảng này là định hướng, không thay thế việc mô tả phép thử. Với lựa chọn không hoàn lại, số cách ở bước sau giảm; với hoàn lại, nó thường giữ nguyên.

### 5.4. Hoán vị, chỉnh hợp và tổ hợp

**Hoán vị** (permutation) sắp xếp toàn bộ $n$ đối tượng phân biệt theo thứ tự. Số hoán vị là $n!$, với $n!=n(n-1)\cdots 1$ và $0!=1$.

**Chỉnh hợp** (arrangement, hay k-permutation) chọn và sắp thứ tự $k$ trong $n$ đối tượng, không hoàn lại:
$$A(n,k)=\frac{n!}{(n-k)!}.$$

**Tổ hợp** (combination) chọn $k$ trong $n$ đối tượng, không xét thứ tự và không hoàn lại:
$$\binom{n}{k}=\frac{n!}{k!(n-k)!}.$$

Mối liên hệ là mỗi nhóm $k$ người có $k!$ cách xếp thứ tự, nên $A(n,k)=\binom{n}{k}k!$. Nếu lấy $k$ vị trí có hoàn lại và thứ tự có ý nghĩa, số cách là $n^k$, không phải chỉnh hợp.

### 5.5. Kiểm tra bằng cây hoặc bảng

**Sơ đồ cây** (tree diagram) biểu diễn các bước nối tiếp bằng nhánh. Mỗi đường đi từ gốc đến lá là một kết cục. Cây hữu ích khi số bước ít và số lựa chọn thay đổi theo nhánh. Bảng liệt kê hữu ích khi chỉ có hai thành phần nhỏ; mỗi ô tương ứng một cặp kết quả.

```mermaid
flowchart TD
A["Mô tả phép thử"] --> B["Chia thành bước hay trường hợp"]
B --> C["Các nhánh loại trừ nhau"]
B --> D["Các bước nối tiếp"]
C --> E["Cộng số cách"]
D --> F["Nhân số cách từng bước"]
E --> G["Kiểm tra thứ tự và hoàn lại"]
F --> G
G --> H["Đếm kết cục thuận lợi và tổng kết cục"]
```

## 6. Giải thích chi tiết

Trước khi dùng công thức, hãy xác định chính xác “một kết quả” là gì. Trong cuộc thi có giải nhất, nhì, ba, ba vị trí tạo ra thứ tự. Khi lập một nhóm ba người không có vai trò phân biệt, thứ tự gọi tên không tạo nhóm mới.

Quy tắc cộng chia không gian mẫu thành phần rời nhau. Quy tắc nhân dựng kết cục từ các lựa chọn ở nhiều bước. Có thể dùng cả hai: cộng số trường hợp trong từng nhánh, trong mỗi nhánh lại nhân số lựa chọn của các bước.

> [!TIP] Mẹo chọn quy tắc
> Hỏi “một kết cục được tạo qua các bước hay thuộc một trong nhiều trường hợp?” Nhiều trường hợp rời nhau thường dẫn đến cộng; nhiều bước nối tiếp thường dẫn đến nhân.

> [!WARNING] Coi chừng đếm trùng
> Nếu hai trường hợp có phần giao, cộng trực tiếp sẽ đếm kết cục chung hai lần. Hãy tách chúng thành các trường hợp rời nhau hoặc dùng công thức cộng có hiệu chỉnh phần giao.

Trong xác suất cổ điển, sau khi đếm, ta dùng $P(A)=|A|/|\Omega|$ chỉ khi mọi kết cục sơ cấp trong không gian mẫu đồng khả năng. Nếu các kết cục không đồng khả năng, phép đếm đơn thuần không cho xác suất; phải cộng xác suất của các kết cục thuận lợi. Sơ đồ cây và bảng cũng giúp phát hiện kết cục thiếu, trùng hoặc giả định hoàn lại bị áp dụng sai.

> [!NOTE] Kiểm tra giả định
> “Có $n$ lựa chọn mỗi lượt” chỉ đúng nếu tập lựa chọn và quy tắc ở lượt sau vẫn cho phép đủ $n$ khả năng. Khi không hoàn lại, con số thường giảm sau mỗi lượt.

## 7. Ví dụ minh họa

Giả sử một câu lạc bộ có 5 thành viên và cần chọn một trưởng nhóm cùng một thư ký, hai vai trò giao cho hai người khác nhau. Có bao nhiêu cách phân công? Nếu chọn ngẫu nhiên đồng đều một cách phân công, xác suất bạn An (một thành viên trong nhóm) giữ một trong hai vai trò là bao nhiêu?

**Bước 1: Xác định mô hình.** Hai chức vụ khác nhau nên thứ tự vai trò có ý nghĩa. Mỗi người chỉ nhận một chức vụ nên không hoàn lại.

**Bước 2: Đếm tổng số cách.** Có 5 cách chọn trưởng nhóm. Sau đó còn 4 người cho chức thư ký. Theo quy tắc nhân, tổng là $5\times4=20$ cách.

**Bước 3: Đếm trường hợp thuận lợi.** An có thể làm trưởng nhóm, khi ấy có 4 cách chọn thư ký; hoặc An làm thư ký, có 4 cách chọn trưởng nhóm. Hai trường hợp rời nhau, nên có $4+4=8$ cách thuận lợi.

**Bước 4: Tính xác suất.** Các cách phân công được chọn đồng đều, do đó xác suất là $8/20=2/5$. Kết quả tính tay cho thấy vai trò của An được tính ở hai vị trí riêng biệt.

## 8. Thực hành

Một hộp có 6 thẻ khác nhau. Rút liên tiếp 2 thẻ, không hoàn lại. Xét hai câu hỏi: (a) nếu ghi lại thứ tự rút, có bao nhiêu kết quả? (b) nếu chỉ quan tâm cặp thẻ, có bao nhiêu kết quả? Giải thích vì sao hai con số khác nhau.

- [ ] Xác định số lựa chọn ở lượt đầu và lượt sau.
- [ ] Nêu rõ thứ tự có ý nghĩa ở từng câu.
- [ ] Tính hai số cách bằng quy tắc phù hợp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

(a) Có $6\times5=30$ kết quả có thứ tự. (b) Có $\binom{6}{2}=15$ cặp không thứ tự. Mỗi cặp xuất hiện theo hai thứ tự rút, nên số thứ tự gấp $2!=2$ lần số cặp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm quy tắc cộng với quy tắc nhân** — cộng các trường hợp rời nhau; nhân các lựa chọn tạo thành nhiều bước.
- **Nhầm chỉnh hợp với tổ hợp** — chỉnh hợp phân biệt thứ tự; tổ hợp bỏ qua thứ tự.
- **Nhầm hoàn lại với không hoàn lại** — kiểm tra xem vật đã chọn có còn được chọn ở bước tiếp theo hay không.
- **Nhầm số kết cục với xác suất** — chỉ lấy tỷ lệ số kết cục khi các kết cục đồng khả năng.

## 10. Giải thích bằng lời của bạn

1. Hãy tự viết khi nào một bài đếm nên dùng quy tắc cộng.
2. Hãy tự viết khi nào các lựa chọn nối tiếp dẫn đến quy tắc nhân.
3. Hãy tự giải thích vì sao chọn đội và xếp chức vụ thường cho hai phép đếm khác nhau.
4. Hãy tự nêu cách sơ đồ cây giúp phát hiện giả định hoàn lại hoặc không hoàn lại.

## 11. Câu hỏi ôn tập

### Câu 1

Một mã gồm 3 vị trí, mỗi vị trí có thể là một trong 4 ký hiệu và được phép lặp. Có bao nhiêu mã?

A. $4+3=7$  
B. $4\times3=12$  
C. $4^3=64$  
D. $3!=6$  

**Đáp án:** C. **Giải thích:** Mỗi vị trí có 4 lựa chọn độc lập và được phép lặp, nên có $4\times4\times4=64$ mã.

### Câu 2

Chọn 2 người từ 5 người để thành một nhóm, không phân vai. Số nhóm là bao nhiêu?

A. $\binom{5}{2}=10$  
B. $5\times4=20$  
C. $5^2=25$  
D. $5!=120$  

**Đáp án:** A. **Giải thích:** Nhóm không xét thứ tự và không hoàn lại, nên dùng tổ hợp.

### Câu 3

Một cửa hàng có 3 loại bánh và 2 loại trái cây; khách chọn đúng một món thuộc một trong hai nhóm rời nhau. Có bao nhiêu lựa chọn?

A. 6  
B. 5  
C. 1  
D. 8  

**Đáp án:** B. **Giải thích:** Khách chọn bánh hoặc trái cây, hai nhóm không trùng món, nên cộng $3+2=5$.

### Câu 4

Đúng hay sai: Số cách chọn và xếp 3 người từ 7 người, không hoàn lại, là $\binom{7}{3}$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có xếp thứ tự nên số cách là $7\times6\times5=210$, còn tổ hợp bỏ qua thứ tự.

### Câu 5

Một đội gồm 4 người được chọn từ 9 người; không có vai trò riêng. Chọn phát biểu đúng.

A. Số đội là $9^4$ vì có bốn lượt chọn.  
B. Số đội là $9\times8\times7\times6$ vì mỗi đội có thứ tự.  
C. Số đội là $9!$ vì cần xếp mọi thành viên.  
D. Số đội là $\binom{9}{4}=126$ vì thứ tự không quan trọng.  

**Đáp án:** D. **Giải thích:** Đây là chọn nhóm 4 người không hoàn lại và không xét thứ tự.

### Câu 6

Một người lần lượt rút 2 thẻ từ bộ 5 thẻ phân biệt, không hoàn lại. (chọn nhiều) Phát biểu nào đúng?

A. Số cặp có thứ tự là $5\times4=20$.  
B. Số cặp không thứ tự là $\binom{5}{2}=10$.  
C. Số cặp có thứ tự là $5^2=25$.  
D. Mỗi cặp không thứ tự tương ứng với hai thứ tự rút.  

**Đáp án:** A, B, D. **Giải thích:** Không hoàn lại làm lượt hai còn 4 thẻ; bỏ thứ tự thì chia số kết quả có thứ tự cho $2!$. Vì vậy $5^2$ không phù hợp.

### Câu 7

Vì sao sơ đồ cây có thể giúp kiểm tra phép đếm trong một phép thử nhiều bước?

**Đáp án:** Mỗi nhánh biểu diễn một lựa chọn ở một bước, còn mỗi đường từ gốc đến lá biểu diễn một kết cục. Đếm các lá giúp nhận ra nhánh bị bỏ sót, lặp lại hoặc dùng sai giả định hoàn lại.

## 12. Tóm tắt kiến thức

- Quy tắc cộng đếm các trường hợp rời nhau; quy tắc nhân đếm các lựa chọn nối tiếp.
- Hoán vị xếp toàn bộ đối tượng; chỉnh hợp chọn có thứ tự; tổ hợp chọn không xét thứ tự.
- Hoàn lại giữ khả năng chọn đối tượng ở lượt sau; không hoàn lại làm tập lựa chọn thay đổi.
- Cây và bảng giúp liệt kê, kiểm tra tính đầy đủ và phát hiện đếm trùng.
- Tỷ lệ số kết cục thuận lợi trên tổng số kết cục chỉ là xác suất khi chúng đồng khả năng.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Essential Mathematics for Data Science
- Quy tắc đếm, hoán vị, chỉnh hợp và tổ hợp

## 14. Bài học tiếp theo

[Ôn tập: Xác suất và cách đếm](./05-on-tap-xac-suat-va-cach-dem.md) giúp bạn luyện phối hợp các phép đếm với khái niệm xác suất trong Module 1.
