---
id: "ds-ml--12"
title: "Thuật toán hồi quy và phân loại"
description: "Giải thích, so sánh và chọn các thuật toán hồi quy, phân loại cơ bản cho bài toán có giám sát."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "hoi-quy", "phan-loai"]
objectives:
  - "Giải thích sự khác nhau giữa hồi quy và phân loại cùng các thuật toán tiêu biểu."
  - "So sánh hồi quy tuyến tính, hồi quy đa thức, hồi quy logistic, SVM, KNN, Naive Bayes, cây quyết định và rừng ngẫu nhiên."
  - "Vận dụng đặc điểm dữ liệu và mục tiêu để chọn một thuật toán khởi đầu phù hợp."
  - "Mô tả các bước huấn luyện và dự đoán bằng scikit-learn."
prerequisites:
  - "Ôn tập: Chuẩn bị và trực quan hóa dữ liệu"
assessment: true
---

# Thuật toán hồi quy và phân loại
> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt hai loại đầu ra trong học có giám sát và giới thiệu những thuật toán thường dùng cho từng loại. Hiểu giả định và giới hạn của chúng giúp chọn mô hình khởi đầu có lý do thay vì chọn theo tên gọi.

## 1. Tổng quan

Trong học có giám sát, mô hình học mối liên hệ giữa đặc trưng đầu vào và nhãn đã biết. Có bài toán cần dự đoán một con số, như giá nhà; có bài toán cần chọn một nhãn, như thư rác hay không. Mục tiêu đầu ra quyết định ta dùng hồi quy hay phân loại, còn cấu trúc dữ liệu giúp thu hẹp lựa chọn thuật toán. Bài này nối phần chuẩn bị dữ liệu với các mô hình cụ thể; việc đánh giá mô hình đã được giới thiệu trong các bài về học có giám sát và đánh giá.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa hồi quy và phân loại cùng các thuật toán tiêu biểu.
- [ ] So sánh hồi quy tuyến tính, hồi quy đa thức, hồi quy logistic, SVM, KNN, Naive Bayes, cây quyết định và rừng ngẫu nhiên.
- [ ] Vận dụng đặc điểm dữ liệu và mục tiêu để chọn một thuật toán khởi đầu phù hợp.
- [ ] Mô tả các bước huấn luyện và dự đoán bằng scikit-learn.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Chuẩn bị và trực quan hóa dữ liệu](../03-quy-trinh-du-lieu/04-on-tap-chuan-bi-va-truc-quan-hoa-du-lieu.md). Hai ý cần nhớ là đặc trưng mô tả mỗi quan sát, còn nhãn là điều cần dự đoán; dữ liệu kiểm tra phải được giữ riêng để đánh giá khả năng dự đoán trên quan sát chưa dùng khi huấn luyện.

## 4. Thử đoán trước

1. Nếu cần dự đoán số phút giao hàng, đây là hồi quy hay phân loại?
2. Vì sao một mô hình phân loại có thể trả về xác suất trước khi chọn nhãn?
3. Thuật toán nào có thể dùng cho cả hồi quy và phân loại tùy cấu hình?

## 5. Kiến thức cốt lõi

### 5.1. Hồi quy và phân loại

**Regression** (hồi quy) dự đoán đại lượng số, thường có thể nhận nhiều giá trị liên tục. **Classification** (phân loại) chọn một lớp trong tập nhãn hữu hạn, chẳng hạn “đạt” hoặc “chưa đạt”. Tên “hồi quy” không có nghĩa là chỉ vẽ đường thẳng; hồi quy đa thức cũng dự đoán số. Tương tự, hồi quy logistic có chữ hồi quy trong tên nhưng thường dùng để phân loại.

| Nhu cầu | Ví dụ đầu ra | Nhóm bài toán | Thuật toán tiêu biểu |
|---|---|---|---|
| Ước lượng một con số | Nhiệt độ ngày mai | Hồi quy | Tuyến tính, đa thức |
| Chọn một nhãn | Có gian lận hoặc không | Phân loại | Logistic, SVM, KNN, Naive Bayes, cây |

### 5.2. Hồi quy tuyến tính và đa thức

**Linear regression** (hồi quy tuyến tính) mô tả đầu ra bằng tổng có trọng số của đặc trưng. Với một đặc trưng, mô hình có dạng $y = b + wx$: $b$ là điểm bắt đầu và $w$ là độ thay đổi dự đoán khi $x$ tăng một đơn vị. Hồi quy tuyến tính đơn giản dùng một đặc trưng; hồi quy tuyến tính bội dùng từ hai đặc trưng trở lên. Mô hình phù hợp khi quan hệ có thể xấp xỉ tuyến tính trong phạm vi dữ liệu.

**Polynomial regression** (hồi quy đa thức) bổ sung các lũy thừa của đặc trưng, như $x^2$, để biểu diễn đường cong. Mô hình vẫn tuyến tính theo các hệ số cần học, nhưng không tuyến tính theo $x$. Đường cong linh hoạt hơn cũng có thể bám nhiễu quá mức nếu bậc đa thức cao.

### 5.3. Hồi quy logistic và SVM

**Logistic regression** (hồi quy logistic) tính điểm từ đặc trưng, chuyển điểm thành xác suất bằng hàm logistic, rồi dùng ngưỡng để chọn lớp. Ví dụ xác suất lớp “có nguy cơ” vượt ngưỡng đã chọn thì hệ thống gắn nhãn đó. Ngưỡng có thể ảnh hưởng đến số cảnh báo bỏ sót và số cảnh báo nhầm.

**Support vector machine, SVM** (máy vectơ hỗ trợ) tìm ranh giới phân lớp sao cho khoảng cách tới các quan sát sát ranh giới được lớn. Với dữ liệu không thể tách bằng ranh giới thẳng, kernel có thể biểu diễn ranh giới phi tuyến. SVM cũng có biến thể hồi quy, nên có thể dùng cho cả phân loại lẫn hồi quy; cần chuẩn hóa đặc trưng trong nhiều tình huống, và kết quả nhạy với lựa chọn tham số.

### 5.4. KNN và Naive Bayes

**K-nearest neighbors, KNN** (k láng giềng gần nhất) dự đoán dựa trên những quan sát huấn luyện gần nhất. Trong phân loại, các láng giềng bỏ phiếu; trong hồi quy, có thể lấy trung bình giá trị của họ. “Gần” phụ thuộc thước đo khoảng cách, nên đặc trưng có thang đo lớn dễ lấn át đặc trưng khác. KNN đơn giản và trực quan nhưng phải giữ dữ liệu để so sánh khi dự đoán, và có thể khó hiệu quả khi có nhiều đặc trưng.

**Naive Bayes** (Bayes ngây thơ) ước lượng xác suất một lớp khi biết các đặc trưng, dựa trên định lý Bayes và giả định các đặc trưng độc lập có điều kiện theo lớp. Giả định độc lập thường không đúng hoàn toàn, nhưng mô hình vẫn có thể hữu ích, đặc biệt với dữ liệu văn bản biểu diễn bằng số lần hoặc sự hiện diện của từ. Mô hình chủ yếu dùng cho phân loại.

### 5.5. Cây quyết định và rừng ngẫu nhiên

**Decision tree** (cây quyết định) chia dữ liệu theo các câu hỏi về đặc trưng, chẳng hạn “số lần đăng nhập thất bại có lớn hơn ngưỡng không?”. Mỗi nút là một phép chia, lá đưa ra lớp hoặc giá trị dự đoán. Cây dễ giải thích bằng đường đi nhưng cây quá sâu có thể ghi nhớ dữ liệu huấn luyện.

**Random forest** (rừng ngẫu nhiên) kết hợp dự đoán từ nhiều cây được huấn luyện trên các mẫu và tập đặc trưng ngẫu nhiên. Cách kết hợp thường giảm độ phụ thuộc vào một cây đơn lẻ. Rừng ngẫu nhiên hỗ trợ cả phân loại và hồi quy, song khó diễn giải thành một chuỗi quy tắc ngắn như cây nhỏ.

### 5.6. Bản đồ lựa chọn

```mermaid
flowchart TD
 A["Xác định đầu ra"] --> B["Con số"]
 A --> C["Nhãn"]
 B --> D["Tuyến tính hoặc đa thức"]
 B --> E["SVM hoặc rừng ngẫu nhiên"]
 C --> F["Logistic hoặc SVM"]
 C --> G["KNN hoặc Naive Bayes"]
 C --> H["Cây quyết định hoặc rừng ngẫu nhiên"]
```

Sơ đồ gợi ý điểm bắt đầu, không thay thế đánh giá trên dữ liệu phù hợp. Những thuật toán có dấu sao trong danh sách thường dùng cho một nhóm bài toán nhưng có thể mở rộng: SVM, KNN, cây quyết định và rừng ngẫu nhiên đều có cấu hình hồi quy.

## 6. Giải thích chi tiết

Thuật toán không “biết” ngữ cảnh. Nó chỉ nhận cách mã hóa đặc trưng và mục tiêu được cung cấp. Nếu đầu vào có cột danh mục chưa mã hóa, giá trị thiếu, hoặc dữ liệu rò rỉ nhãn, mô hình có thể không chạy hoặc cho kết quả đánh giá gây hiểu lầm. Pipeline tiền xử lý và cách chia dữ liệu vì vậy vẫn quan trọng với mọi thuật toán.

Hồi quy tuyến tính là mốc khởi đầu dễ hiểu: dấu và độ lớn của hệ số gợi ý quan hệ giữa đặc trưng và đầu ra, trong điều kiện các đặc trưng khác được giữ cố định. Quan hệ cong có thể khiến sai số lớn; đa thức có thể mô tả cong nhưng tăng độ phức tạp. Cây và rừng có thể nắm bắt tương tác phi tuyến mà không cần tự tạo nhiều phép biến đổi, nhưng điều đó không đảm bảo chúng tốt hơn trên mọi bộ dữ liệu.

Với thuật toán dựa trên khoảng cách như KNN và SVM, chuẩn hóa thường cần thiết vì đơn vị đo khác nhau làm thay đổi khoảng cách. Logistic regression thường là lựa chọn phân loại dễ làm mốc và có thể cung cấp xác suất. Naive Bayes có giả định mạnh nhưng tính toán gọn. Cây dễ trình bày quy tắc; rừng thường ổn định hơn một cây đơn nhưng giảm tính diễn giải trực tiếp.

> [!TIP] Chọn mốc
> Bắt đầu bằng mô hình đơn giản phù hợp với loại đầu ra. Ghi rõ dữ liệu, tiền xử lý và chỉ số đánh giá, rồi so sánh thêm một mô hình có giả định khác.

> [!WARNING] Tránh kết luận sớm
> Mô hình khớp tốt trên tập huấn luyện chưa chắc dự đoán tốt dữ liệu mới. Đừng chọn mô hình chỉ vì đường vẽ đẹp, quy tắc dễ đọc hoặc một điểm số trên chính dữ liệu đã dùng để học.

> [!NOTE] SVM hai vai trò
> SVM phân loại tìm ranh giới giữa các lớp; biến thể hồi quy tìm dải dự đoán số. Cần chọn đúng lớp estimator và chỉ số đánh giá cho mục tiêu.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn ước lượng số đơn hoàn tất dựa trên số giờ nhân viên làm việc. Đây là hồi quy vì đầu ra là số lượng. Bảng nhỏ dưới đây chỉ dùng để tính tay minh họa, không phải dữ liệu thực tế.

| Giờ làm $x$ | Số đơn $y$ |
|---:|---:|
| 1 | 3 |
| 2 | 5 |
| 3 | 7 |

1. Quan sát số đơn tăng đều 2 khi giờ tăng 1, nên thử quan hệ tuyến tính.
2. Đường thẳng khớp ba điểm là $y = 1 + 2x$: khi $x=1$, dự đoán $3$; khi $x=2$, dự đoán $5$; khi $x=3$, dự đoán $7$. Đây là phép tính tay trên ví dụ nhỏ.
3. Nếu cửa hàng có thêm số nhân viên và loại ngày, hồi quy tuyến tính bội có thể dùng nhiều đặc trưng. Nếu quan hệ giữa giờ làm và số đơn cong, có thể thử đa thức hoặc một mô hình cây.
4. Dữ liệu này quá nhỏ để kết luận mô hình tổng quát. Trong dự án, cần chia dữ liệu và đánh giá trên phần chưa dùng huấn luyện; chỉ dùng đặc trưng có sẵn tại thời điểm cần dự đoán.

Một quy trình khung với scikit-learn có thể viết như sau. `X_train` chứa một hoặc nhiều cột đặc trưng, `y_train` là các giá trị số cần dự đoán, còn `X_new` chứa các quan sát mới với cùng cấu trúc cột như dữ liệu huấn luyện.

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)

predictions = model.predict(X_new)
```

## 8. Thực hành

Giả sử một nhóm cần dự đoán khách hàng có hủy đăng ký hay không. Họ có các đặc trưng số về thời gian sử dụng và số lần liên hệ hỗ trợ. Hãy đề xuất hai mô hình khởi đầu và nêu một lưu ý tiền xử lý.

- [ ] Xác định loại đầu ra và nhóm bài toán.
- [ ] Chọn một mô hình dễ làm mốc và một mô hình có cách biểu diễn khác.
- [ ] Nêu lý do lựa chọn và một lưu ý về thang đo hoặc chia dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đây là phân loại nhị phân vì đầu ra là một trong hai nhãn. Có thể bắt đầu bằng logistic regression để có xác suất và cây quyết định để thử quy tắc phi tuyến dễ đọc. Nếu dùng mô hình dựa trên khoảng cách như KNN hoặc SVM, cần cân nhắc chuẩn hóa thang đo. Dù chọn mô hình nào, giữ một tập kiểm tra tách biệt để đo khả năng dự đoán dữ liệu mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hồi quy logistic với hồi quy dự đoán số** — logistic thường dùng để phân loại nhãn; xem loại đầu ra, không chỉ nhìn tên.
- **Nhầm mô hình linh hoạt với mô hình tốt hơn** — đa thức bậc cao hoặc cây sâu có thể khớp nhiễu; phải kiểm tra khả năng tổng quát hóa.
- **Nhầm KNN bỏ phiếu với học ra một công thức gọn** — KNN so sánh quan sát mới với dữ liệu huấn luyện khi dự đoán.
- **Nhầm cây quyết định với rừng ngẫu nhiên** — cây là một cấu trúc quy tắc; rừng kết hợp nhiều cây và khó tóm tắt thành một đường đi duy nhất.

## 10. Giải thích bằng lời của bạn

1. Hãy viết cách nhận biết một bài toán là hồi quy hay phân loại qua đầu ra cần dự đoán.
2. Hãy giải thích vì sao hồi quy đa thức vẫn là hồi quy dù đường dự đoán có thể cong.
3. Hãy mô tả một điểm mạnh và một giới hạn của KNN hoặc Naive Bayes.
4. Hãy nêu khi nào bạn sẽ thử cây quyết định và vì sao có thể cân nhắc rừng ngẫu nhiên.

## 11. Câu hỏi ôn tập

### Câu 1

Một ứng dụng cần dự đoán số phút giao hàng. Nhóm bài toán phù hợp là gì?

A. Phân loại nhị phân vì có thể chia nhanh và chậm  
B. Hồi quy vì đầu ra cần là một đại lượng số  
C. Phân cụm vì mỗi đơn hàng là một nhóm riêng  
D. Naive Bayes vì thời gian là một nhãn văn bản  

**Đáp án:** B. **Giải thích:** Mục tiêu trực tiếp là dự đoán số phút. Chia thành nhanh/chậm sẽ đổi thành một bài toán phân loại khác.

### Câu 2

Đặc điểm nào mô tả đúng hồi quy tuyến tính bội?

A. Dùng từ hai đặc trưng trở lên để dự đoán một đại lượng số  
B. Dùng một đặc trưng và chỉ dự đoán một trong hai lớp  
C. Dùng nhiều cây để bỏ phiếu cho nhãn đầu ra  
D. Dùng xác suất của từ để gán lớp cho văn bản  

**Đáp án:** A. **Giải thích:** Hồi quy tuyến tính bội dùng ít nhất hai đặc trưng đầu vào để dự đoán số. Các lựa chọn còn lại mô tả phân loại hoặc mô hình khác.

### Câu 3

Vì sao hồi quy đa thức có thể mô tả một quan hệ cong?

A. Vì nó luôn chuyển mục tiêu thành một trong hai lớp  
B. Vì nó tự loại bỏ toàn bộ quan sát nằm xa trung bình  
C. Vì nó đưa các lũy thừa như $x^2$ vào biểu diễn đặc trưng  
D. Vì nó chỉ lưu các quan sát gần dữ liệu mới nhất  

**Đáp án:** C. **Giải thích:** Các lũy thừa tạo khả năng biểu diễn đường cong. Chúng không tự biến mục tiêu thành nhãn hay tự xử lý ngoại lai.

### Câu 4

Chọn tất cả nhận định đúng về thuật toán hồi quy và phân loại. (chọn nhiều)

A. SVM có biến thể cho phân loại và hồi quy  
B. Hồi quy logistic thường dùng để dự đoán giá trị số liên tục  
C. Naive Bayes dựa trên giả định độc lập có điều kiện giữa các đặc trưng theo lớp  
D. KNN chỉ dùng được khi nhãn đầu ra là một lớp  

**Đáp án:** A, C. **Giải thích:** SVM có biến thể phân loại và hồi quy, còn Naive Bayes dùng giả định độc lập có điều kiện. Hồi quy logistic thường phân loại; KNN cũng có thể dự đoán giá trị số bằng cách tổng hợp láng giềng.

### Câu 5

Đúng hay sai: KNN có thể dùng cho cả phân loại lẫn hồi quy nếu cách tổng hợp láng giềng phù hợp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** KNN có thể bỏ phiếu cho lớp hoặc tổng hợp giá trị số của các láng giềng.

### Câu 6

Một nhóm muốn bắt đầu bằng mô hình có quy tắc dễ trình bày cho quyết định duyệt hồ sơ. Lựa chọn nào phù hợp nhất để thử?

A. KNN, vì mọi láng giềng tạo thành một quy tắc duy nhất  
B. Naive Bayes, vì giả định độc lập luôn chính xác trong thực tế  
C. Rừng ngẫu nhiên, vì luôn dễ diễn giải hơn mọi cây đơn  
D. Cây quyết định, vì có thể lần theo các phép chia đến lá  

**Đáp án:** D. **Giải thích:** Đường đi qua các nút của cây có thể trình bày như chuỗi quy tắc. Cây lớn vẫn có thể khó hiểu, còn các khẳng định tuyệt đối về mô hình khác là không đúng.

### Câu 7

Một nhóm dùng SVM để phân loại dữ liệu có hai lớp nhưng đường ranh giới có vẻ cong. Họ có thể cân nhắc điều gì?

A. Đổi nhãn lớp thành số liên tục rồi dùng hồi quy tuyến tính  
B. Cân nhắc kernel phi tuyến và kiểm tra kết quả trên dữ liệu giữ riêng  
C. Bỏ bước đánh giá vì SVM luôn tìm được ranh giới hoàn hảo  
D. Dùng Naive Bayes để bảo đảm hai lớp độc lập hoàn toàn  

**Đáp án:** B. **Giải thích:** Kernel có thể giúp SVM biểu diễn ranh giới phi tuyến; hiệu quả vẫn cần được đánh giá. SVM không bảo đảm ranh giới hoàn hảo.

### Câu 8

Hãy giải thích ngắn gọn cách chọn giữa hồi quy và phân loại khi bắt đầu một bài toán có giám sát.

**Đáp án:** Hãy xác định đầu ra cần dự đoán. Nếu đó là một giá trị số như thời gian hoặc số lượng, bắt đầu với hồi quy; nếu đó là một nhãn trong tập hữu hạn như có hoặc không, bắt đầu với phân loại.

## 12. Tóm tắt kiến thức

- Hồi quy dự đoán đại lượng số; phân loại dự đoán nhãn thuộc tập hữu hạn.
- Hồi quy tuyến tính dùng một hay nhiều đặc trưng; hồi quy đa thức thêm lũy thừa để biểu diễn quan hệ cong.
- Logistic regression, SVM, KNN, Naive Bayes và cây quyết định là các lựa chọn phân loại tiêu biểu; SVM, KNN, cây và rừng cũng có biến thể hồi quy.
- Rừng ngẫu nhiên kết hợp nhiều cây; KNN dựa vào láng giềng, còn Naive Bayes dựa vào xác suất và giả định độc lập có điều kiện.
- Mô hình cần được so sánh trên dữ liệu đánh giá phù hợp, với tiền xử lý khớp với thuật toán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Khoa học dữ liệu và Machine Learning nhập môn với Python
- Hồi quy tuyến tính; hồi quy logistic; máy vectơ hỗ trợ; K-nearest neighbors; Naive Bayes; cây quyết định; rừng ngẫu nhiên

## 14. Bài học tiếp theo

Tiếp tục với [Học không giám sát và xử lý văn bản](./02-hoc-khong-giam-sat-va-xu-ly-van-ban.md) để tìm hiểu cách khám phá cấu trúc dữ liệu khi không có nhãn và cách biểu diễn văn bản cho mô hình.
