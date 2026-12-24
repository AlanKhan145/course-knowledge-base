---
id: "nmkhdl--30"
title: "Hold-out, cross-validation và bootstrap"
description: "Giải thích và lựa chọn cách chia dữ liệu để ước lượng đáng tin cậy hiệu năng mô hình."
order: 1
duration: 28
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "danh-gia-mo-hinh", "kiem-dinh"]
objectives:
  - "Giải thích cách chia dữ liệu của hold-out, repeated hold-out, cross-validation và bootstrap."
  - "So sánh ưu điểm, giới hạn và tình huống phù hợp của các phương pháp đánh giá."
  - "Vận dụng nguyên tắc tránh rò rỉ dữ liệu khi ước lượng hiệu năng mô hình."
  - "Diễn giải trung bình lỗi, độ lệch chuẩn và các tỷ lệ mẫu trong bootstrap."
prerequisites:
  - "Ôn tập: Phân tích dữ liệu lớn"
assessment: true
---

# Hold-out, cross-validation và bootstrap

> [!SUMMARY] Tóm tắt nhanh
> Ta cần ước lượng mô hình sẽ hoạt động ra sao trên dữ liệu chưa thấy. Hold-out, cross-validation và bootstrap tạo các tập huấn luyện, kiểm thử theo cách khác nhau; chọn đúng cách giúp kết quả bớt phụ thuộc vào một lần chia dữ liệu.

## 1. Tổng quan

Sau khi xây dựng mô hình, ta cần đánh giá hiệu năng trên dữ liệu chưa dùng để huấn luyện. Nếu kiểm tra trên chính dữ liệu đã học, kết quả có thể lạc quan vì mô hình đã ghi nhớ một phần dữ liệu. Bài này tập trung vào cách chia và lấy mẫu để tạo phép đánh giá, thuộc Module 8 về đánh giá kết quả phân tích. Các chỉ số như accuracy, recall và F1-score sẽ được học tiếp trong “Lựa chọn tham số và chỉ số đánh giá”.

## 2. Mục tiêu học tập

- [ ] Giải thích cách chia dữ liệu của hold-out, repeated hold-out, cross-validation và bootstrap.
- [ ] So sánh ưu điểm, giới hạn và tình huống phù hợp của các phương pháp đánh giá.
- [ ] Vận dụng nguyên tắc tránh rò rỉ dữ liệu khi ước lượng hiệu năng mô hình.
- [ ] Diễn giải trung bình lỗi, độ lệch chuẩn và các tỷ lệ mẫu trong bootstrap.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: Phân tích dữ liệu lớn](../07-du-lieu-lon/04-on-tap-phan-tich-du-lieu-lon.md). Cần nhớ rằng mô hình học từ ví dụ huấn luyện để dự đoán đầu ra, và overfitting xảy ra khi mô hình khớp quá sát dữ liệu đã thấy nên tổng quát hóa kém. Tập kiểm thử phải đại diện hợp lý cho những trường hợp mô hình sẽ gặp khi sử dụng.

## 4. Thử đoán trước

1. Nếu dữ liệu ít, vì sao một lần chia train/test có thể cho kết quả thiếu ổn định?
2. Trong k-fold, mỗi quan sát được dùng làm kiểm thử mấy lần?
3. Lấy mẫu có lặp lại có thể khiến một quan sát xuất hiện bao nhiêu lần trong tập huấn luyện bootstrap?

## 5. Kiến thức cốt lõi

### 5.1. Đánh giá hiệu năng là gì?

**Model evaluation** (đánh giá mô hình) là ước lượng hiệu năng của hệ thống dựa trên dữ liệu có sẵn nhưng được tổ chức thành phần học và phần kiểm tra. **Training set** (tập huấn luyện) dùng để khớp mô hình. **Test set** (tập kiểm thử) dùng để đánh giá dự đoán trên các ví dụ mô hình chưa dùng để học.

Đánh giá lý thuyết có thể xem xét tốc độ học, tốc độ hội tụ, thời gian chạy, lượng ví dụ cần thiết và khả năng chống nhiễu. Đánh giá thực nghiệm quan sát mô hình trên dữ liệu thực tế rồi tổng hợp kết quả từ nhiều cách đánh giá. Một hệ thống cũng có thể được đánh giá tự động, không cần người dùng can thiệp vào từng lần chạy.

### 5.2. Hold-out và lấy mẫu phân tầng

**Hold-out** (giữ lại một phần dữ liệu để kiểm thử) chia tập dữ liệu $D$ thành hai phần không giao nhau: $D_{train}$ và $D_{test}$. Ví dụ trong phần kiểm thử không được xuất hiện trong phần huấn luyện của lần chia đó. Tỷ lệ $D_{train}=\frac{2}{3}D$ và $D_{test}=\frac{1}{3}D$ là một tỷ lệ thường gặp trong tài liệu khóa học, không phải quy tắc bắt buộc. Hold-out thường phù hợp khi tập dữ liệu lớn, vì chỉ cần huấn luyện và đánh giá một lần.

**Stratified sampling** (lấy mẫu phân tầng) chia dữ liệu sao cho tỷ lệ từng lớp trong train và test gần với tỷ lệ trong toàn bộ dữ liệu. Điều này hữu ích khi dữ liệu nhỏ hoặc mất cân bằng: nếu lớp hiếm bị bỏ khỏi test, ta khó biết mô hình xử lý lớp đó ra sao.

### 5.3. Repeated hold-out

**Repeated hold-out** (hold-out lặp lại) thực hiện cách chia hold-out nhiều lần, mỗi lần chọn ngẫu nhiên những tập huấn luyện và kiểm thử khác nhau. Ta tính lỗi ở từng lần rồi lấy trung bình để ước lượng lỗi tổng thể. Trung bình giảm sự lệ thuộc vào một lần chia, nhưng các tập kiểm thử giữa các lần có thể chứa cùng một quan sát. Các lần đánh giá vì thế không độc lập hoàn toàn.

### 5.4. Cross-validation

**Cross-validation** (kiểm định chéo) chia dữ liệu thành $k$ phần gọi là **fold** (nếp/gấp dữ liệu). Mỗi lượt lấy một fold làm kiểm thử, còn $k-1$ fold làm huấn luyện. Sau $k$ lượt, mọi quan sát đã được kiểm thử một lần; lỗi tổng thể thường là trung bình lỗi các lượt. Cách này không làm một quan sát vừa nằm trong train vừa nằm trong test của cùng lượt.

Với **k-fold cross-validation**, ta thường chọn $k=5$ hoặc $k=10$ theo tài liệu khóa học. Đây là lựa chọn hay dùng cho dữ liệu vừa và nhỏ, nhưng cần chạy huấn luyện nhiều lần. **Leave-one-out cross-validation** là trường hợp $k=|D|$: mỗi fold chỉ có một quan sát, mỗi lượt giữ lại một quan sát làm kiểm thử. Nó tận dụng tối đa dữ liệu cho huấn luyện, không có bước lấy mẫu ngẫu nhiên, nhưng chi phí tính toán cao nên hợp với tập rất nhỏ. Vì mỗi lượt chỉ có một quan sát kiểm thử, không thể phân tầng theo tỷ lệ lớp trong từng lượt.

### 5.5. Bootstrap

**Bootstrap sampling** (lấy mẫu bootstrap) rút mẫu có hoàn lại từ $D$ để tạo tập huấn luyện. “Có hoàn lại” nghĩa là sau khi một quan sát được chọn, nó vẫn có thể được chọn thêm lần nữa. Do đó tập train bootstrap có thể chứa bản sao của một quan sát. Những quan sát gốc không được chọn vào tập train tạo thành tập kiểm thử ngoài mẫu, thường gọi là out-of-bag.

Theo tài liệu khóa học, một lần bootstrap có khoảng 63,2% số ví dụ riêng biệt của $D$ trong tập huấn luyện và khoảng 36,8% không được chọn để làm tập kiểm thử. Các tỷ lệ này nói về số quan sát khác nhau, dù số lượt rút bằng kích thước ban đầu của dữ liệu. Bootstrap hữu ích với dữ liệu rất nhỏ, song cách tính và diễn giải kết quả cần lưu ý rằng các mẫu huấn luyện lặp lại không phải quan sát mới.

### 5.6. Đọc kết quả so sánh

Khi so sánh mô hình bằng cross-validation, không chỉ xem **accuracy** (tỷ lệ dự đoán đúng) hay lỗi trung bình. Độ lệch chuẩn giữa các fold cho biết mức dao động của kết quả qua các phần dữ liệu. Trung bình cao nhưng dao động lớn có thể báo hiệu mô hình nhạy với cách chia dữ liệu. Tài liệu khóa học cũng nêu **recall** (tỷ lệ trường hợp dương tính được dự đoán đúng) và **F1-score** (điểm cân bằng giữa precision và recall) là tiêu chí đánh giá; việc chọn chỉ số phù hợp sẽ được trình bày ở bài kế tiếp.

### 5.7. Sơ đồ lựa chọn nhanh

```mermaid
flowchart TD
    A["Bắt đầu với dữ liệu"] --> B["Dữ liệu lớn"]
    A --> C["Dữ liệu vừa hoặc nhỏ"]
    A --> D["Dữ liệu rất nhỏ"]
    B --> E["Hold-out"]
    C --> F["k-fold cross-validation"]
    D --> G["Leave-one-out hoặc bootstrap"]
    E --> H["Phân tầng nếu phân loại lệch lớp"]
    F --> H
```

## 6. Giải thích chi tiết

Mọi phương pháp đều mô phỏng việc dự đoán trên dữ liệu chưa thấy, nhưng cách tận dụng dữ liệu và chi phí khác nhau.

| Phương pháp | Cách tạo phần kiểm thử | Ưu điểm | Giới hạn thường gặp |
|---|---|---|---|
| Hold-out | Một phần giữ lại, không giao với train | Nhanh, dễ hiểu | Kết quả phụ thuộc vào lần chia |
| Repeated hold-out | Lặp lại nhiều lần chia ngẫu nhiên | Có thể lấy trung bình qua nhiều lần | Quan sát kiểm thử có thể lặp giữa các lượt |
| k-fold | Lần lượt mỗi fold làm test | Mỗi quan sát được kiểm thử một lần | Huấn luyện nhiều lượt; cần lưu ý dữ liệu có nhóm/thời gian |
| Leave-one-out | Mỗi lượt giữ lại một quan sát | Dành gần hết dữ liệu cho train | Rất nhiều lượt khi dữ liệu tăng |
| Bootstrap | Test là quan sát không được rút vào train | Có ích khi dữ liệu rất nhỏ | Train có bản sao; diễn giải phụ thuộc quy trình bootstrap |

Tách dữ liệu thôi chưa đủ để bảo đảm đánh giá công bằng. Mọi bước học từ dữ liệu, như điền giá trị thiếu, chuẩn hóa hay chọn đặc trưng, cần được thực hiện chỉ trên phần huấn luyện của từng lượt. Nếu tính các bước đó trước khi chia, thông tin từ test có thể lọt vào quá trình học, khiến kết quả quá lạc quan. Tương tự, nếu dùng cross-validation để chọn tham số rồi báo cáo chính kết quả đó như đánh giá cuối cùng, ước lượng có thể bị lạc quan do đã chọn phương án tốt nhất trên cùng các fold. Một tập kiểm thử cuối chưa đụng đến hoặc quy trình nested cross-validation giúp xử lý việc này.

> [!TIP] Phân tầng lớp
> Trong bài toán phân loại mất cân bằng, dùng chia phân tầng để mỗi phần giữ gần tỷ lệ lớp ban đầu. Hãy kiểm tra lớp hiếm có đủ ví dụ để xuất hiện ở các fold hay không.

> [!WARNING] Rò rỉ dữ liệu
> Không để dữ liệu kiểm thử tác động đến bước tiền xử lý, chọn đặc trưng hoặc tuning. Với dữ liệu theo thời gian, chia ngẫu nhiên có thể cho mô hình học từ tương lai để dự đoán quá khứ; cần chia theo trình tự thời gian.

> [!NOTE] Hồi quy và phân tầng
> Phân tầng theo nhãn lớp vốn dành cho bài toán phân loại, nên không áp dụng trực tiếp cho đầu ra hồi quy liên tục như cách phân tầng lớp. Có thể chia giá trị hồi quy thành các khoảng để tạo nhóm gần đúng nếu bài toán cần, nhưng phải định nghĩa nhóm cẩn thận; phát biểu “không áp dụng” trong tài liệu khóa học được hiểu theo cách phân tầng lớp tiêu chuẩn.

Việc tìm tham số cũng cần quy trình đánh giá: **grid search** (tìm kiếm lưới) thử các cấu hình đã định trước, **random search** (tìm kiếm ngẫu nhiên) lấy mẫu cấu hình, còn **Bayesian optimization** (tối ưu Bayes) dùng kết quả thử trước để chọn thử nghiệm tiếp theo. Cross-validation có thể dùng để so sánh các cấu hình và giảm nguy cơ chọn cấu hình chỉ hợp với một lần chia. Tuy vậy, bản thân cross-validation không bảo đảm tham số tối ưu không overfit; lựa chọn dựa trên quá nhiều thử nghiệm vẫn cần đánh giá cuối độc lập.

## 7. Ví dụ minh họa

Giả sử một nhóm xây bộ phân loại thư rác với 100 thư đã gán nhãn, trong đó thư rác ít hơn nhiều thư thường. Nhóm muốn chọn cách đánh giá:

1. **Chọn chiến lược:** một lần hold-out có thể tình cờ đưa quá ít thư rác vào test. Nhóm dùng chia phân tầng để tỷ lệ hai lớp trong train và test gần tỷ lệ toàn bộ dữ liệu.
2. **So sánh mô hình:** nếu dữ liệu không lớn, nhóm chia thành 5 fold. Mỗi lượt huấn luyện trên 4 fold và kiểm tra trên fold còn lại. Lặp đủ 5 lượt, mỗi thư được kiểm thử một lần.
3. **Tính kết quả:** nhóm ghi lại lỗi thực tế ở từng lượt, tính trung bình để tóm tắt hiệu năng và xem độ lệch chuẩn để biết kết quả dao động nhiều hay ít giữa các fold. Không tự gán điểm số: con số phải đến từ dự đoán trên dữ liệu thật của bài toán.
4. **Tránh rò rỉ:** chuẩn hóa văn bản hay chọn đặc trưng phải được học riêng trong mỗi tập train rồi áp dụng lên fold test tương ứng.
5. **Chốt đánh giá:** sau khi chọn mô hình và tham số, nhóm đánh giá lần cuối trên một tập giữ riêng nếu có. Kết quả CV dùng trong lựa chọn không thay thế hoàn toàn phép kiểm tra cuối độc lập.

## 8. Thực hành

Bạn có 24 hồ sơ khách hàng để xây mô hình phân loại rời bỏ dịch vụ. Lớp “rời bỏ” chiếm thiểu số. Hãy đề xuất cách đánh giá và giải thích lựa chọn.

- [ ] Nêu phương pháp chia dữ liệu phù hợp và lý do.
- [ ] Nêu cách giữ tỷ lệ lớp gần với dữ liệu ban đầu.
- [ ] Mô tả cách tổng hợp kết quả và một giới hạn cần theo dõi.
- [ ] Nêu cách tránh để tiền xử lý làm rò rỉ dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng stratified k-fold cross-validation, chọn số fold sao cho mỗi fold có đủ hồ sơ của lớp thiểu số. Mỗi lượt giữ một fold để kiểm thử, huấn luyện trên phần còn lại, rồi tổng hợp lỗi hoặc chỉ số qua các lượt bằng trung bình và xem độ lệch chuẩn. Các phép tiền xử lý phải được khớp trên phần train của từng lượt. Nếu lớp thiểu số quá ít để phân bố hợp lý qua các fold, cần giảm số fold hoặc chọn hold-out phân tầng; kết quả vẫn có độ bất định cao vì dữ liệu nhỏ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tập kiểm thử với tập xác thực** — test dùng để đánh giá cuối cùng; tập xác thực thường hỗ trợ lựa chọn mô hình hoặc tham số.
- **Nhầm repeated hold-out với k-fold** — repeated hold-out lấy mẫu ngẫu nhiên nhiều lượt nên test có thể lặp; k-fold phân các fold để mỗi quan sát làm test đúng một lượt.
- **Nhầm số lượt rút với số quan sát riêng trong bootstrap** — rút số lượt bằng kích thước dữ liệu nhưng do có hoàn lại, một số quan sát bị lặp và một số không được chọn.
- **Nhầm cross-validation loại bỏ overfitting** — nó giúp đánh giá ổn định hơn và hỗ trợ lựa chọn; mô hình vẫn có thể overfit.

## 10. Giải thích bằng lời của bạn

1. Hold-out tạo tập huấn luyện và kiểm thử như thế nào?
2. Vì sao k-fold thường đáng tin hơn một lần chia duy nhất, và phải trả giá bằng điều gì?
3. Bootstrap khác k-fold ở cách tạo tập huấn luyện ra sao?
4. Bạn sẽ kiểm soát rò rỉ dữ liệu trong quy trình đánh giá thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trong hold-out, điều kiện nào cần đúng giữa tập huấn luyện và tập kiểm thử của một lần chia?

A. Hai tập có thể dùng chung ví dụ nếu tỷ lệ lớp cân bằng.  
B. Tập kiểm thử phải được dùng trước để chọn đặc trưng.  
C. Hai tập không giao nhau, và test không được dùng để huấn luyện.  
D. Tập huấn luyện chỉ gồm các ví dụ dự đoán đúng.  

**Đáp án:** C. **Giải thích:** Hai tập cần tách biệt để kiểm tra trên ví dụ mô hình chưa dùng học; cân bằng lớp không cho phép dùng chung dữ liệu.

### Câu 2

Trong k-fold cross-validation, điều gì xảy ra sau đủ k lượt?

A. Mỗi fold đã một lần làm tập kiểm thử.  
B. Chỉ fold đầu tiên được dùng để huấn luyện.  
C. Tất cả fold đều luôn là tập kiểm thử cùng lúc.  
D. Một fold bị loại khỏi mọi lượt.  

**Đáp án:** A. **Giải thích:** Mỗi lượt giữ lại một fold khác nhau, nên sau k lượt mọi quan sát được kiểm thử một lần.

### Câu 3

Bootstrap tạo tập huấn luyện bằng cách nào?

A. Chia theo thời gian rồi lấy đoạn cuối làm train.  
B. Lấy mẫu có hoàn lại từ dữ liệu ban đầu.  
C. Chọn mỗi quan sát đúng một lần theo thứ tự.  
D. Gộp toàn bộ dữ liệu kiểm thử vào train.  

**Đáp án:** B. **Giải thích:** Bootstrap rút có hoàn lại, nên một quan sát có thể xuất hiện nhiều lần trong train.

### Câu 4

Khi dữ liệu phân loại mất cân bằng, mục đích chính của lấy mẫu phân tầng là gì?

A. Làm cho mọi fold có cùng số lượng bản ghi tổng cộng bằng cách bỏ dữ liệu.  
B. Bảo đảm mọi dự đoán đều đúng ở lớp hiếm.  
C. Thay đổi tỷ lệ lớp thành cân bằng tuyệt đối.  
D. Giữ tỷ lệ lớp gần với tỷ lệ trong toàn bộ dữ liệu.  

**Đáp án:** D. **Giải thích:** Phân tầng giữ phân bố lớp gần với dữ liệu ban đầu; nó không tự cân bằng lớp hay bảo đảm độ chính xác.

### Câu 5

Đúng hay sai: Phát biểu sau đúng hay sai: trong leave-one-out, mỗi lượt chỉ có một ví dụ làm tập kiểm thử và phương pháp này có thể tốn kém khi dữ liệu lớn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Leave-one-out có số lượt bằng số quan sát, vì vậy số lần huấn luyện tăng theo kích thước dữ liệu.

### Câu 6

(Chọn nhiều) Những nhận định nào mô tả đúng repeated hold-out?

A. Chia hold-out được lặp nhiều lần với các tập khác nhau.  
B. Mọi quan sát chắc chắn làm test đúng một lần sau các lượt.  
C. Có thể lấy trung bình lỗi qua các lần lặp.  
D. Các tập test giữa các lượt có thể chứa quan sát trùng nhau.  

**Đáp án:** A, C, D. **Giải thích:** Repeated hold-out lặp chia ngẫu nhiên, tổng hợp lỗi, và không bảo đảm mỗi quan sát làm test đúng một lần.

### Câu 7

Vì sao phải thực hiện chuẩn hóa bên trong từng lượt train của cross-validation?

**Đáp án:** Chuẩn hóa cần được khớp từ phần huấn luyện của lượt đó để thông tin từ fold kiểm thử không lọt vào quá trình học. Nếu dùng thống kê của toàn bộ dữ liệu trước khi chia, ước lượng hiệu năng có thể bị lạc quan.

## 12. Tóm tắt kiến thức

- Hold-out chia dữ liệu thành hai phần không giao nhau; nhanh nhưng phụ thuộc lần chia.
- Repeated hold-out giảm lệ thuộc vào một lần chia bằng cách lặp và lấy trung bình lỗi, nhưng test có thể lặp quan sát.
- k-fold lần lượt kiểm thử trên từng fold; leave-one-out là trường hợp mỗi fold có một ví dụ.
- Bootstrap lấy mẫu có hoàn lại; theo tài liệu khóa học, khoảng 63,2% ví dụ riêng biệt vào train và 36,8% còn lại làm test.
- Phân tầng giúp giữ tỷ lệ lớp gần ban đầu; xử lý tiền xử lý trong từng lượt để tránh rò rỉ.
- Cross-validation hỗ trợ so sánh và tuning, nhưng không tự loại bỏ overfitting hay thay thế mọi đánh giá độc lập.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Cross-validation
- Bootstrap methods
- Model evaluation and selection

## 14. Bài học tiếp theo

Tiếp tục với [Lựa chọn tham số và chỉ số đánh giá](./02-lua-chon-tham-so-va-chi-so-danh-gia.md) để biết cách chọn thước đo phù hợp và điều chỉnh tham số có kiểm soát.
