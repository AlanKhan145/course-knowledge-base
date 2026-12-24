---
id: "mathai--12"
title: "Sai lầm loại I, loại II, mức ý nghĩa và lực kiểm định"
description: "Phân biệt hai loại sai lầm trong kiểm định, diễn giải mức ý nghĩa và lực kiểm định, rồi vận dụng chúng để đánh giá một quyết định thống kê."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xac-suat", "thong-ke", "kiem-dinh-gia-thuyet", "suy-luan"]
objectives:
  - "Giải thích giả thuyết thống kê, giả thuyết không và đối thuyết trong một tình huống cụ thể."
  - "So sánh sai lầm loại I và loại II bằng điều kiện thực tế và quyết định kiểm định."
  - "Diễn giải mức ý nghĩa, xác suất sai lầm loại II và lực kiểm định."
  - "Vận dụng quan hệ giữa mức ý nghĩa, cỡ mẫu, độ biến thiên và lực kiểm định để nhận xét thiết kế nghiên cứu."
prerequisites:
  - "Giả thuyết thống kê, giả thuyết không và đối thuyết"
assessment: true
---

# Sai lầm loại I, loại II, mức ý nghĩa và lực kiểm định

> [!SUMMARY] Tóm tắt nhanh
> Kiểm định luôn đưa ra quyết định khi dữ liệu còn bất định, nên có thể mắc sai lầm loại I hoặc loại II. Bài này giúp đọc đúng hai rủi ro, chọn cách diễn giải mức ý nghĩa và hiểu khi nào một kiểm định có khả năng phát hiện hiệu ứng.

## 1. Tổng quan

Trong suy luận thống kê, ta dùng dữ liệu mẫu để xem bằng chứng có đủ mạnh để bác bỏ một giả thuyết hay không. Quyết định ấy không biến giả thuyết thành chân lý: mẫu có thể khiến ta bác bỏ một giả thuyết đúng hoặc không bác bỏ một giả thuyết sai. Hai khả năng này lần lượt là sai lầm loại I và loại II. Hiểu chúng giúp người làm khoa học dữ liệu thiết kế thí nghiệm và diễn giải kết quả có trách nhiệm, thay vì chỉ nhìn một con số p.

## 2. Mục tiêu học tập

- [ ] Giải thích giả thuyết thống kê, giả thuyết không và đối thuyết trong một tình huống cụ thể.
- [ ] So sánh sai lầm loại I và sai lầm loại II bằng điều kiện thực tế và quyết định kiểm định.
- [ ] Diễn giải mức ý nghĩa, xác suất sai lầm loại II và lực kiểm định.
- [ ] Vận dụng quan hệ giữa mức ý nghĩa, cỡ mẫu, độ biến thiên và lực kiểm định để nhận xét thiết kế nghiên cứu.

## 3. Kiến thức cần chuẩn bị

Bài này nối tiếp [Giả thuyết thống kê, giả thuyết không và đối thuyết](./01-gia-thuyet-thong-ke-gia-thuyet-khong-va-doi-thuyet.md). Một giả thuyết là mệnh đề cần xem xét; **statistical hypothesis** (giả thuyết thống kê) là mệnh đề về biến ngẫu nhiên. Giả thuyết về tham số như kỳ vọng, phương sai hoặc xác suất là giả thuyết tham số; mệnh đề về dạng phân phối hoặc tính chất của biến là giả thuyết phi tham số.

Trong kiểm định, **null hypothesis** (giả thuyết không, $H_0$) là mệnh đề được đặt làm mốc; **alternative hypothesis** (đối thuyết, $H_1$ hoặc $H_A$) là khả năng cạnh tranh với mốc đó. Chẳng hạn, có thể đặt $H_0: \mu=65$ và $H_1: \mu\ne65$ cho tuổi trung bình của một quần thể. Con số 65 ở đây là ví dụ minh họa nêu trong tài liệu khóa học, không phải kết luận về tuổi thọ thực tế.

## 4. Thử đoán trước

1. Nếu $H_0$ thực sự đúng nhưng ta bác bỏ nó, đó là loại sai lầm nào?
2. Mức ý nghĩa 5% có nghĩa là giả thuyết không có 5% khả năng đúng không?
3. Nếu muốn giảm nguy cơ bỏ sót một hiệu ứng thật, có thể thay đổi những yếu tố nào trong thiết kế?

## 5. Kiến thức cốt lõi

### 5.1. Tương quan không phải là độc lập

**Correlation** (tương quan) mô tả mức độ và chiều hướng liên hệ tuyến tính giữa hai biến; **covariance** (hiệp phương sai) cũng phản ánh chiều biến thiên cùng nhau nhưng phụ thuộc đơn vị đo. Tương quan cho thấy sự phụ thuộc theo nghĩa có liên hệ, nhưng không tương quan không suy ra độc lập nói chung. Độc lập thì kéo theo không tương quan khi các kỳ vọng và phương sai hữu hạn. Đây là phân biệt hữu ích khi đọc dữ liệu; không tương quan không phải bằng chứng rằng hai biến độc lập.

### 5.2. Hai loại sai lầm

Kết quả kiểm định là một quyết định: bác bỏ hoặc không bác bỏ $H_0$. Bản chất sai lầm phụ thuộc vào trạng thái thật của $H_0$, vốn ta không quan sát trực tiếp.

| Trạng thái thật | Bác bỏ $H_0$ | Không bác bỏ $H_0$ |
|---|---|---|
| $H_0$ đúng | Sai lầm loại I | Quyết định đúng |
| $H_0$ sai | Quyết định đúng | Sai lầm loại II |

**Type I error** (sai lầm loại I) là bác bỏ $H_0$ khi $H_0$ đúng, tức dương tính giả trong cách nói gần gũi. **Type II error** (sai lầm loại II) là không bác bỏ $H_0$ khi $H_0$ sai, tức bỏ sót một khác biệt hay hiệu ứng có thật. “Không bác bỏ” không đồng nghĩa với chứng minh $H_0$ đúng.

### 5.3. Mức ý nghĩa và xác suất sai lầm

**Significance level** (mức ý nghĩa), ký hiệu $\alpha$, là xác suất sai lầm loại I được kiểm soát theo quy tắc kiểm định khi $H_0$ đúng. Ví dụ, nếu thiết kế kiểm định ở mức $\alpha=0.05$, ta chấp nhận quy tắc có tỷ lệ bác bỏ nhầm tối đa 5% trong những lần lặp lấy mẫu khi $H_0$ đúng và các giả định phù hợp. Điều này không nói rằng sau khi thấy dữ liệu, $H_0$ có xác suất 5% là đúng.

**Type II error probability** (xác suất sai lầm loại II), ký hiệu $\beta$, là xác suất không bác bỏ $H_0$ khi một giá trị cụ thể thuộc $H_1$ là đúng. Khác với $\alpha$, $\beta$ thường phụ thuộc vào mức độ hiệu ứng thực, cỡ mẫu và độ biến thiên.

### 5.4. Lực kiểm định

**Power** (lực kiểm định) là xác suất bác bỏ $H_0$ khi một đối thuyết cụ thể đúng. Do đó:

$$\text{Power}=1-\beta$$

Nếu $\beta=0.20$ cho một hiệu ứng đã xác định, lực kiểm định là $0.80$, tức 80% theo định nghĩa toán học. Đây là tỷ lệ phát hiện trong các lần lặp tương tự khi hiệu ứng đó thật sự tồn tại, không phải xác suất kết quả hiện tại đúng.

### 5.5. Các yếu tố ảnh hưởng đến lực

Với các điều kiện khác giữ nguyên, tăng cỡ mẫu thường giảm sai số chuẩn và tăng khả năng phát hiện hiệu ứng. Hiệu ứng càng lớn so với nhiễu, kiểm định càng dễ phân biệt với $H_0$. Dữ liệu biến thiên mạnh làm việc phát hiện khó hơn. Tăng $\alpha$ thường làm dễ bác bỏ $H_0$, tăng lực nhưng đồng thời tăng rủi ro loại I. Vì vậy không nên chọn $\alpha$ tùy tiện sau khi nhìn kết quả.

\`\`\`mermaid
flowchart TD
A["Trạng thái thật của H0"] --> B["H0 đúng"]
A --> C["H0 sai"]
B --> D["Bác bỏ H0: loại I"]
B --> E["Không bác bỏ: đúng"]
C --> F["Bác bỏ H0: đúng, lực"]
C --> G["Không bác bỏ: loại II"]
\`\`\`

## 6. Giải thích chi tiết

Hãy hình dung một bộ lọc phát hiện thư rác. Nếu thư bình thường bị gắn nhãn thư rác, đó giống sai lầm loại I; nếu thư rác lọt vào hộp thư đến, đó giống loại II. Trong kiểm định, phép so sánh này chỉ giúp nhớ hai dạng quyết định; hệ quả thực tế tùy lĩnh vực. Với sàng lọc bệnh, bỏ sót ca bệnh có thể nghiêm trọng; trong một thử nghiệm tốn kém, kết luận hiệu ứng khi không có hiệu ứng cũng có thể gây hại.

Mức $\alpha$ thường được ấn định trước khi phân tích để giới hạn xác suất loại I trong trường hợp $H_0$ đúng. Nếu dùng nhiều kiểm định, xác suất có ít nhất một kết quả dương tính giả có thể tăng; khi ấy cần cân nhắc điều chỉnh hoặc thiết kế phân tích phù hợp. Không nên gọi $\alpha$ là xác suất giả thuyết không đúng, cũng không nên xem giá trị p là xác suất $H_0$ đúng.

> [!TIP] Mẹo nhớ
> Loại I: báo động nhầm khi $H_0$ đúng. Loại II: bỏ sót khi $H_0$ sai. Hãy hỏi “trạng thái thật là gì?” trước khi gắn tên sai lầm.

Lực kiểm định luôn gắn với một hiệu ứng cụ thể. Một nghiên cứu có thể có lực cao để phát hiện hiệu ứng lớn, nhưng lực thấp với hiệu ứng nhỏ. Vì vậy phát biểu “kiểm định có lực 80%” chưa đủ nếu không nói mức hiệu ứng và điều kiện thiết kế tương ứng.

> [!WARNING] Cảnh báo
> Không bác bỏ $H_0$ không phải bằng chứng rằng $H_0$ đúng. Dữ liệu có thể chưa đủ chính xác hoặc mẫu có thể quá nhỏ để phân biệt hai khả năng.

Thiết kế có đánh đổi: hạ $\alpha$ làm khó bác bỏ $H_0$, thường giảm loại I nhưng có thể tăng loại II nếu không đổi cỡ mẫu. Tăng cỡ mẫu thường giúp giảm loại II mà không cần nới $\alpha$, nhưng cần cân nhắc chi phí và chất lượng đo lường. Với dữ liệu quan sát, tăng mẫu không tự sửa được sai lệch chọn mẫu hay biến gây nhiễu.

## 7. Ví dụ minh họa

Giả sử một nhóm kiểm tra tuyên bố rằng thời gian xử lý trung bình của một hệ thống là 65 đơn vị thời gian. Ta muốn xem dữ liệu có gợi ý trung bình khác 65 hay không.

1. Đặt $H_0: \mu=65$ và $H_1: \mu\ne65$. Đây là kiểm định hai phía vì khác biệt theo cả hai hướng đều đáng quan tâm.
2. Nhóm chọn trước mức $\alpha=0.05$. Quy tắc được thiết kế để nếu trung bình thật đúng bằng 65 và giả định kiểm định đúng, tỷ lệ bác bỏ nhầm qua nhiều lần lấy mẫu không vượt mức danh nghĩa đó.
3. Nếu trung bình thật là 65 nhưng dữ liệu khiến nhóm bác bỏ $H_0$, nhóm mắc sai lầm loại I.
4. Nếu trung bình thật khác 65 nhưng dữ liệu không đủ bằng chứng để bác bỏ $H_0$, nhóm mắc sai lầm loại II.
5. Nếu với một mức chênh lệch cụ thể, xác suất loại II là $\beta$, lực là $1-\beta$. Muốn tăng khả năng phát hiện chênh lệch, nhóm có thể lập kế hoạch cỡ mẫu lớn hơn hoặc cải thiện độ chính xác đo; quyết định cuối cần dựa trên thiết kế và giả định, không chỉ một ngưỡng máy móc.

## 8. Thực hành

Một nhóm đánh giá liệu trung bình của một đại lượng có khác giá trị chuẩn 65 hay không. Họ đặt $H_0: \mu=65$, $H_1: \mu\ne65$ và ấn định $\alpha=0.05$. Hãy xác định loại sai lầm trong mỗi tình huống và giải thích ý nghĩa của lực kiểm định 0.80 đối với một hiệu ứng cụ thể.

- [ ] Trung bình thật là 65 nhưng nhóm bác bỏ $H_0$.
- [ ] Trung bình thật khác 65 nhưng nhóm không bác bỏ $H_0$.
- [ ] Nêu một thay đổi thiết kế có thể giúp tăng lực mà không đổi $\alpha$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Trường hợp đầu là sai lầm loại I vì $H_0$ đúng nhưng bị bác bỏ.
- Trường hợp hai là sai lầm loại II vì $H_0$ sai nhưng không bị bác bỏ.
- Lực 0.80 nghĩa là trong các lần lặp tương tự, xác suất bác bỏ $H_0$ là 0.80 khi hiệu ứng cụ thể ấy tồn tại. Tăng cỡ mẫu thường có thể tăng lực nếu các điều kiện khác không đổi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm sai lầm loại I với sai lầm loại II** — loại I bác bỏ nhầm $H_0$ đúng; loại II không bác bỏ khi $H_0$ sai.
- **Nhầm mức ý nghĩa với xác suất $H_0$ đúng** — $\alpha$ kiểm soát xác suất loại I theo quy tắc khi $H_0$ đúng.
- **Nhầm không bác bỏ với chấp nhận chắc chắn** — dữ liệu có thể chưa đủ sức phân biệt.
- **Nhầm lực là đặc tính cố định của phép kiểm định** — lực phụ thuộc vào hiệu ứng cụ thể và thiết kế.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả sai lầm loại I bằng một tình huống đời thường.
2. Hãy mô tả sai lầm loại II bằng một tình huống khác.
3. Vì sao $\alpha$ không phải xác suất $H_0$ đúng sau khi quan sát dữ liệu?
4. Hãy nêu cách tăng lực kiểm định và giải thích một giới hạn của cách đó.

## 11. Câu hỏi ôn tập

### Câu 1

Sai lầm loại I xảy ra khi nào?

A. Bác bỏ $H_0$ dù $H_0$ đúng  
B. Không bác bỏ $H_0$ dù $H_0$ đúng  
C. Bác bỏ $H_0$ khi $H_0$ sai  
D. Không bác bỏ $H_0$ khi $H_0$ sai  

**Đáp án:** A. **Giải thích:** Loại I là bác bỏ nhầm giả thuyết không đúng trong thực tế.

### Câu 2

Mức ý nghĩa $\alpha$ biểu thị điều gì trong kiểm định?

A. Xác suất $H_0$ sai sau khi thu thập dữ liệu  
B. Xác suất loại I theo quy tắc khi $H_0$ đúng  
C. Xác suất loại II với mọi đối thuyết có thể  
D. Tỷ lệ quan sát mẫu trùng với giá trị giả thuyết  

**Đáp án:** B. **Giải thích:** $\alpha$ là mức kiểm soát sai lầm loại I khi giả thuyết không đúng.

### Câu 3

Nếu xác suất sai lầm loại II với một hiệu ứng cụ thể là $\beta=0.20$, lực kiểm định là bao nhiêu?

A. 0.20  
B. 0.50  
C. 0.80  
D. 1.20  

**Đáp án:** C. **Giải thích:** Lực bằng $1-\beta=1-0.20=0.80$.

### Câu 4

Chọn nhiều: yếu tố nào thường làm tăng lực kiểm định nếu các điều kiện khác giữ nguyên?

A. Tăng cỡ mẫu  
B. Giảm độ biến thiên đo lường  
C. Làm hiệu ứng thật nhỏ hơn  
D. Hạ mức ý nghĩa $\alpha$  

**Đáp án:** A, B. **Giải thích:** Mẫu lớn hơn và dữ liệu ít biến thiên hơn thường giúp phân biệt hiệu ứng với nhiễu; hiệu ứng nhỏ hơn hoặc hạ $\alpha$ thường làm giảm lực.

### Câu 5

Đúng hay sai: Nếu hai biến không tương quan thì chúng luôn độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không tương quan không suy ra độc lập nói chung; độc lập kéo theo không tương quan khi các mômen cần thiết hữu hạn.

### Câu 6

Trong kiểm định $H_0: \mu=65$ so với $H_1: \mu\ne65$, trung bình thật khác 65 nhưng nhóm không bác bỏ $H_0$. Đây là sai lầm nào?

A. Sai lầm loại I  
B. Sai lầm loại II  
C. Không có sai lầm vì không bác bỏ  
D. Không thể phân loại nếu chưa biết giá trị p  

**Đáp án:** B. **Giải thích:** $H_0$ sai trong thực tế nhưng không bị bác bỏ, đúng định nghĩa sai lầm loại II.

### Câu 7

Vì sao không nên diễn giải “không bác bỏ $H_0$” thành “đã chứng minh $H_0$ đúng”?

**Đáp án:** Không bác bỏ chỉ cho biết dữ liệu chưa đủ bằng chứng theo quy tắc đã chọn để bác bỏ $H_0$. Một hiệu ứng có thể tồn tại nhưng bị bỏ sót do mẫu nhỏ, nhiễu lớn hoặc lực kiểm định thấp.

## 12. Tóm tắt kiến thức

- Sai lầm loại I là bác bỏ $H_0$ khi $H_0$ đúng; loại II là không bác bỏ $H_0$ khi $H_0$ sai.
- Mức ý nghĩa $\alpha$ kiểm soát xác suất loại I theo quy tắc kiểm định dưới $H_0$.
- Xác suất loại II là $\beta$; lực kiểm định bằng $1-\beta$ và gắn với một hiệu ứng cụ thể.
- Cỡ mẫu, độ biến thiên và kích thước hiệu ứng ảnh hưởng đến khả năng phát hiện.
- Không tương quan không đồng nghĩa với độc lập; độc lập kéo theo không tương quan khi các kỳ vọng và phương sai hữu hạn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Hypothesis Testing; Type I and Type II Errors; Statistical Power; Covariance and Correlation.

## 14. Bài học tiếp theo

Tiếp tục với [Quy trình kiểm định, miền bác bỏ và kiểm định Z](./03-quy-trinh-kiem-dinh-mien-bac-bo-va-kiem-dinh-z.md) để xem cách biến mức ý nghĩa thành một quy tắc ra quyết định cụ thể.
