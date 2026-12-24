---
id: "mathai--09"
title: "Lấy mẫu và sai số chuẩn"
description: "Phân biệt dữ liệu tổng thể với thống kê mẫu, giải thích sai số chuẩn và vận dụng cỡ mẫu để đánh giá độ chính xác của ước lượng."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "lấy-mẫu", "sai-số-chuẩn"]
objectives:
  - "Giải thích tổng thể, mẫu, tham số và thống kê mẫu bằng ví dụ cụ thể."
  - "Phân biệt phân phối dữ liệu với phân phối lấy mẫu."
  - "Tính sai số chuẩn của trung bình mẫu trong trường hợp phù hợp."
  - "So sánh ảnh hưởng của cỡ mẫu đến độ chính xác của ước lượng."
prerequisites:
  - "Định lý giới hạn trung tâm và phân phối đồng thời"
assessment: true
---

# Lấy mẫu và sai số chuẩn

> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách dùng một mẫu để ước lượng đặc trưng của tổng thể, và vì sao các mẫu khác nhau tạo ra kết quả khác nhau. Sai số chuẩn đo mức dao động của một thống kê giữa các mẫu, giúp ta hiểu cỡ mẫu ảnh hưởng thế nào đến độ chính xác.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong thực tế, ta thường không thể đo mọi đối tượng cần quan tâm. Một nhóm nghiên cứu có thể khảo sát một phần khách hàng, hoặc hệ thống dữ liệu chỉ lưu một mẫu giao dịch để phân tích. Kết quả mẫu cung cấp thông tin về tổng thể, nhưng không trùng khít với tổng thể và sẽ thay đổi nếu chọn nhóm khác. Bài này nối kiến thức về phân phối với ý tưởng lấy mẫu, thống kê mẫu và độ bất định của ước lượng. Hiểu được sai số chuẩn giúp ta không nhầm một con số tính từ dữ liệu với một giá trị chắc chắn tuyệt đối.

## 2. Mục tiêu học tập

- [ ] Giải thích tổng thể, mẫu, tham số và thống kê mẫu bằng ví dụ cụ thể.
- [ ] Phân biệt phân phối dữ liệu với phân phối lấy mẫu.
- [ ] Tính sai số chuẩn của trung bình mẫu trong trường hợp phù hợp.
- [ ] So sánh ảnh hưởng của cỡ mẫu đến độ chính xác của ước lượng.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Định lý giới hạn trung tâm và phân phối đồng thời](./03-dinh-ly-gioi-han-trung-tam-va-phan-phoi-dong-thoi.md). Cần nhớ rằng biến ngẫu nhiên có thể có kỳ vọng và phương sai, và trung bình của nhiều quan sát độc lập có xu hướng có phân phối gần chuẩn khi điều kiện thích hợp được đáp ứng. Ta cũng sẽ dùng căn bậc hai và phép chia đơn giản.

## 4. Thử đoán trước

1. Nếu khảo sát thêm người nhưng giữ cách chọn mẫu như cũ, trung bình mẫu có nhất thiết tiến gần giá trị tổng thể trong từng lần khảo sát không?
2. Độ lệch chuẩn của các giá trị cá nhân và sai số chuẩn của trung bình mẫu đo hai điều gì khác nhau?
3. Nếu cỡ mẫu tăng gấp bốn lần, sai số chuẩn của trung bình mẫu thay đổi theo hướng nào?

## 5. Kiến thức cốt lõi

### 5.1. Tổng thể, mẫu và mục tiêu ước lượng

**Population** (tổng thể) là toàn bộ đối tượng hoặc các giá trị mà câu hỏi nghiên cứu hướng tới. **Sample** (mẫu) là một phần tổng thể được quan sát. Chẳng hạn, nếu muốn biết thời gian chờ trung bình của mọi yêu cầu hỗ trợ trong một giai đoạn, tổng thể là toàn bộ yêu cầu thuộc phạm vi đó; một tập con yêu cầu được chọn để xem xét là mẫu.

Đặc trưng số của tổng thể được gọi là **parameter** (tham số), ví dụ trung bình tổng thể $\mu$ hoặc độ lệch chuẩn tổng thể $\sigma$. Ta thường không biết tham số này. Một con số tính từ mẫu được gọi là **sample statistic** (thống kê mẫu), ví dụ trung bình mẫu $\bar X$ hay độ lệch chuẩn mẫu $s$. Thống kê mẫu dùng để ước lượng tham số, nhưng bản thân nó thay đổi theo mẫu.

### 5.2. Lấy mẫu và tính đại diện

**Sampling** (lấy mẫu) là quy trình chọn các đơn vị từ tổng thể để thu thập hoặc phân tích dữ liệu. Một mẫu hữu ích cần phản ánh đúng phạm vi câu hỏi. Chọn ngẫu nhiên có thể giảm thiên lệch lựa chọn, nhưng không tự động sửa được khung mẫu thiếu đối tượng, câu hỏi đo lường sai, hay tỷ lệ không phản hồi khác nhau giữa các nhóm.

Ví dụ minh họa: muốn biết mức hài lòng của người dùng một dịch vụ, chỉ hỏi những người vừa gửi phản hồi tích cực sẽ làm mẫu lệch. Tăng số người trong kiểu mẫu lệch ấy có thể làm kết quả ổn định hơn quanh một giá trị sai lệch; cỡ mẫu lớn không thay thế được thiết kế lấy mẫu phù hợp.

### 5.3. Phân phối dữ liệu và phân phối lấy mẫu

**Data distribution** (phân phối dữ liệu) mô tả các giá trị của biến trong tổng thể hoặc trong một mẫu cụ thể: chúng tập trung ở đâu, phân tán ra sao, có lệch hay có giá trị cực đoan không.

**Sampling distribution** (phân phối lấy mẫu) mô tả sự phân bố của một thống kê, chẳng hạn trung bình mẫu, khi ta lặp lại quy trình lấy nhiều mẫu cùng cỡ từ cùng tổng thể. Mỗi lần lấy mẫu cho một trung bình; tập hợp các trung bình đó tạo thành phân phối lấy mẫu. Đây là phân phối của thống kê, không phải phân phối của từng quan sát.

| Khía cạnh | Phân phối dữ liệu | Phân phối lấy mẫu |
|---|---|---|
| Đối tượng mô tả | Giá trị của biến trong dữ liệu | Giá trị của một thống kê qua nhiều mẫu |
| Ví dụ | Thời gian xử lý từng yêu cầu | Trung bình thời gian xử lý của mỗi mẫu |
| Độ phân tán thường gọi | Độ lệch chuẩn dữ liệu | Sai số chuẩn của thống kê |

Sơ đồ dưới đây cho thấy các tầng khác nhau:

```mermaid
flowchart TD
A["Tổng thể"] --> B["Lấy mẫu lặp lại"]
B --> C["Mẫu 1, mẫu 2, mẫu 3"]
C --> D["Tính một thống kê mỗi mẫu"]
D --> E["Phân phối lấy mẫu"]
E --> F["Sai số chuẩn"]
```

### 5.4. Sai số chuẩn

**Standard error** (sai số chuẩn, thường viết SE) là độ lệch chuẩn của phân phối lấy mẫu của một thống kê. Nó cho biết thống kê sẽ dao động điển hình bao nhiêu từ mẫu này sang mẫu khác nếu quy trình lấy mẫu được lặp lại. Sai số chuẩn nhỏ nghĩa là thống kê ít dao động do lấy mẫu hơn; điều đó không đảm bảo không có thiên lệch hay lỗi đo lường.

Với trung bình mẫu từ các quan sát độc lập, cùng phân phối, có phương sai tổng thể $\sigma^2$, sai số chuẩn lý thuyết là

$$SE(\bar X)=\frac{\sigma}{\sqrt{n}},$$

trong đó $n$ là cỡ mẫu. Thường $\sigma$ chưa biết, nên ta ước lượng bằng độ lệch chuẩn mẫu $s$:

$$\widehat{SE}(\bar X)=\frac{s}{\sqrt{n}}.$$

Ký hiệu có dấu mũ nhắc rằng đây là ước lượng từ dữ liệu. Công thức dựa trên điều kiện quan sát độc lập và cách lấy mẫu thích hợp; dữ liệu phụ thuộc, lấy mẫu theo cụm hoặc phân phối tổng thể có đuôi rất nặng có thể cần phương pháp khác.

### 5.5. Cỡ mẫu và độ chính xác

Vì sai số chuẩn trung bình tỷ lệ nghịch với $\sqrt n$, tăng cỡ mẫu làm sai số chuẩn giảm, nhưng lợi ích giảm dần. Muốn giảm sai số chuẩn còn một nửa, theo công thức cần tăng cỡ mẫu lên bốn lần. Tăng cỡ mẫu gấp đôi chỉ nhân sai số chuẩn với $1/\sqrt{2}$, chứ không làm nó giảm một nửa.

Độ chính xác cũng phụ thuộc độ phân tán tổng thể: nếu $\sigma$ lớn hơn, trung bình mẫu dao động nhiều hơn ở cùng $n$. Cỡ mẫu liên quan đến độ bất định ngẫu nhiên, không khắc phục mẫu không đại diện, đo sai, hoặc thay đổi trong tổng thể theo thời gian.

## 6. Giải thích chi tiết

Hãy tưởng tượng rút nhiều mẫu cùng kích thước từ một tổng thể. Trung bình của mẫu thứ nhất có thể cao hơn trung bình tổng thể, mẫu thứ hai thấp hơn. Sai khác này là biến thiên lấy mẫu. Nếu lấy mẫu độc lập và điều kiện phù hợp, phân phối của các trung bình sẽ có tâm tại $\mu$ và độ lệch chuẩn $\sigma/\sqrt n$. Định lý giới hạn trung tâm giúp giải thích vì sao phân phối lấy mẫu của trung bình thường gần chuẩn khi cỡ mẫu đủ lớn, nhưng “đủ lớn” phụ thuộc độ lệch và cấu trúc dữ liệu; không có một ngưỡng chung áp dụng cho mọi tình huống.

Cần phân biệt sai số chuẩn với sai số quan sát được trong một lần. Ta chỉ có một mẫu trong thực tế, nên không thể trực tiếp nhìn thấy toàn bộ phân phối lấy mẫu. Ta dùng công thức hoặc phương pháp mô phỏng phù hợp để ước lượng mức dao động. Nếu tính sai số chuẩn từ một mẫu, giá trị đó cũng là ước lượng và có bất định.

> [!TIP] Cách nhớ
> Độ lệch chuẩn nói về độ phân tán của các quan sát. Sai số chuẩn nói về độ phân tán của một thống kê qua các mẫu. Trung bình mẫu có thể có sai số chuẩn nhỏ dù các giá trị cá nhân khá phân tán, nếu cỡ mẫu đủ lớn và điều kiện lấy mẫu phù hợp.

Độ chính xác thường được phản ánh bằng sai số chuẩn hoặc độ rộng khoảng ước lượng. Khoảng hẹp hơn thường biểu thị ước lượng chính xác hơn trong cùng phương pháp, nhưng cách dựng khoảng và mức bao phủ cần được xác định riêng. Bài này chưa xây dựng khoảng tin cậy; nội dung đó thuộc phần suy luận thống kê sau.

> [!WARNING] Cảnh giác thiên lệch
> Sai số chuẩn nhỏ không có nghĩa là ước lượng đúng. Nếu một khảo sát chỉ thu được ý kiến của nhóm dễ tiếp cận, nhiều mẫu lớn có thể cho kết quả rất nhất quán nhưng vẫn không đại diện cho tổng thể cần nghiên cứu.

Khi dữ liệu có tương quan, công thức đơn giản $s/\sqrt n$ có thể đánh giá thấp độ bất định vì số quan sát không tương đương với cùng số lượng thông tin độc lập. Với lấy mẫu không hoàn lại từ một tổng thể hữu hạn, khi mẫu chiếm phần đáng kể tổng thể, cần cân nhắc hiệu chỉnh tổng thể hữu hạn. Vì thế, luôn mô tả cách chọn mẫu và đơn vị quan sát cùng với con số sai số chuẩn.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích lấy mẫu độc lập gồm $n=25$ yêu cầu hỗ trợ. Thời gian xử lý có độ lệch chuẩn mẫu $s=10$ phút. Ta muốn ước lượng trung bình thời gian xử lý trong tổng thể bằng trung bình mẫu.

1. Chọn thống kê cần xét là trung bình mẫu $\bar X$, vì tham số mục tiêu là trung bình tổng thể $\mu$.
2. Dùng ước lượng sai số chuẩn: $\widehat{SE}(\bar X)=s/\sqrt n$.
3. Thay số: $10/\sqrt{25}=10/5=2$ phút. Đây là phép tính tay.
4. Diễn giải: nếu quy trình lấy mẫu tương tự được lặp lại nhiều lần, trung bình mẫu sẽ có độ lệch chuẩn xấp xỉ 2 phút quanh trung bình tổng thể, theo mô hình và giả định đã nêu.

Con số 2 phút không nói rằng trung bình mẫu trong lần này chắc chắn cách trung bình tổng thể đúng 2 phút. Nó cũng không phải độ lệch chuẩn của thời gian xử lý từng yêu cầu; độ lệch chuẩn mẫu đã cho là 10 phút.

## 8. Thực hành

Một nhóm lấy một mẫu độc lập gồm 16 quan sát. Độ lệch chuẩn mẫu là 8 đơn vị. Hãy tính ước lượng sai số chuẩn của trung bình mẫu và giải thích điều gì xảy ra với sai số chuẩn nếu cỡ mẫu tăng lên 64, còn độ lệch chuẩn mẫu giữ nguyên.

- [ ] Nêu công thức cần dùng.
- [ ] Tính sai số chuẩn ở cỡ mẫu 16.
- [ ] Tính sai số chuẩn ở cỡ mẫu 64.
- [ ] Nêu quan hệ giữa hai kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng $\widehat{SE}(\bar X)=s/\sqrt n$. Với $n=16$, sai số chuẩn là $8/4=2$ đơn vị. Với $n=64$, sai số chuẩn là $8/8=1$ đơn vị. Cỡ mẫu tăng gấp bốn làm sai số chuẩn giảm một nửa khi độ phân tán giữ nguyên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tham số với thống kê mẫu** — tham số thuộc tổng thể và thường chưa biết; thống kê mẫu được tính từ dữ liệu quan sát.
- **Nhầm phân phối dữ liệu với phân phối lấy mẫu** — một bên mô tả các quan sát, bên kia mô tả thống kê qua nhiều mẫu lặp.
- **Nhầm độ lệch chuẩn với sai số chuẩn** — độ lệch chuẩn đo độ phân tán quan sát; sai số chuẩn đo độ dao động của thống kê.
- **Nhầm cỡ mẫu lớn với hết thiên lệch** — mẫu lớn giảm biến thiên lấy mẫu trong điều kiện phù hợp, nhưng không tự sửa cách chọn mẫu lệch.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả tổng thể và mẫu bằng một tình huống bạn quan tâm.
2. Vì sao trung bình mẫu được xem là một biến có thể thay đổi giữa các lần lấy mẫu?
3. Hãy giải thích sai số chuẩn mà không dùng công thức.
4. Cỡ mẫu tăng có thể cải thiện điều gì, và không thể tự sửa điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong một nghiên cứu, đại lượng nào là tham số tổng thể?

A. Trung bình tính từ một mẫu cụ thể  
B. Độ lệch chuẩn của các trung bình mẫu  
C. Trung bình của toàn bộ tổng thể cần nghiên cứu  
D. Số quan sát được chọn vào một mẫu  

**Đáp án:** C. **Giải thích:** Trung bình toàn bộ tổng thể là tham số; trung bình mẫu là thống kê, sai số chuẩn đo dao động lấy mẫu, còn cỡ mẫu là số quan sát.

### Câu 2

Phân phối lấy mẫu của trung bình mô tả điều gì?

A. Các giá trị quan sát trong một mẫu duy nhất  
B. Các trung bình thu được từ nhiều mẫu cùng quy trình  
C. Các nhóm đối tượng trong tổng thể theo thứ tự  
D. Các sai số đo riêng lẻ của từng thiết bị  

**Đáp án:** B. **Giải thích:** Phân phối lấy mẫu được tạo từ thống kê tính trên nhiều mẫu lặp; các lựa chọn khác mô tả dữ liệu hoặc đại lượng khác.

### Câu 3

Giả sử độ lệch chuẩn và điều kiện lấy mẫu giữ nguyên, nếu cỡ mẫu tăng gấp bốn thì sai số chuẩn của trung bình mẫu thay đổi thế nào?

A. Tăng gấp đôi  
B. Không thay đổi  
C. Giảm còn một phần tư  
D. Giảm còn một nửa  

**Đáp án:** D. **Giải thích:** Sai số chuẩn tỷ lệ với $1/\sqrt n$; tăng $n$ bốn lần làm căn bậc hai tăng hai lần nên sai số chuẩn giảm một nửa.

### Câu 4

(chọn nhiều) Phát biểu nào đúng về sai số chuẩn và độ lệch chuẩn?

A. Sai số chuẩn mô tả độ dao động của thống kê giữa các mẫu.  
B. Độ lệch chuẩn của dữ liệu luôn bằng sai số chuẩn của trung bình.  
C. Sai số chuẩn nhỏ tự chứng minh mẫu không bị thiên lệch.  
D. Với điều kiện phù hợp, sai số chuẩn trung bình giảm khi cỡ mẫu tăng.  

**Đáp án:** A, D. **Giải thích:** A và D mô tả đúng ý nghĩa và quan hệ cỡ mẫu; B không đúng nói chung, còn C nhầm độ ổn định với tính đại diện.

### Câu 5

Đúng hay sai: Tăng cỡ mẫu luôn loại bỏ được thiên lệch do chỉ chọn những người dễ tiếp cận.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cỡ mẫu lớn có thể giảm biến thiên lấy mẫu, nhưng không sửa được thiên lệch bắt nguồn từ cách chọn đối tượng.

### Câu 6

Một mẫu có độ lệch chuẩn mẫu 12 đơn vị và cỡ mẫu 36. Ước lượng sai số chuẩn của trung bình mẫu là bao nhiêu?

A. 0,5 đơn vị  
B. 2 đơn vị  
C. 6 đơn vị  
D. 72 đơn vị  

**Đáp án:** B. **Giải thích:** Tính tay: $12/\sqrt{36}=12/6=2$ đơn vị; công thức dùng độ lệch chuẩn mẫu chia căn bậc hai cỡ mẫu.

### Câu 7

Vì sao một mẫu lớn vẫn có thể cho ước lượng kém đại diện?

**Đáp án:** Nếu cách chọn mẫu bỏ sót có hệ thống một số nhóm trong tổng thể, mẫu lớn vẫn phản ánh quá mức những nhóm dễ được chọn. Cỡ mẫu giảm biến thiên lấy mẫu nhưng không tự loại bỏ thiên lệch lựa chọn.

## 12. Tóm tắt kiến thức

- Tổng thể là phạm vi đối tượng cần nghiên cứu; mẫu là phần được quan sát.
- Tham số mô tả tổng thể, còn thống kê mẫu được tính từ dữ liệu mẫu để ước lượng tham số.
- Phân phối dữ liệu mô tả quan sát; phân phối lấy mẫu mô tả thống kê qua các mẫu lặp.
- Sai số chuẩn là độ lệch chuẩn của phân phối lấy mẫu; với trung bình, ước lượng thường dùng $s/\sqrt n$.
- Tăng cỡ mẫu làm sai số chuẩn giảm theo căn bậc hai, nhưng không tự sửa thiên lệch hay lỗi đo lường.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- *Essential Math for Data Science*
- Sampling distribution và standard error

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Biến ngẫu nhiên và phân phối](./05-on-tap-bien-ngau-nhien-va-phan-phoi.md) để hệ thống các khái niệm về phân phối, kỳ vọng, phương sai và lấy mẫu trước khi chuyển sang suy luận thống kê.
