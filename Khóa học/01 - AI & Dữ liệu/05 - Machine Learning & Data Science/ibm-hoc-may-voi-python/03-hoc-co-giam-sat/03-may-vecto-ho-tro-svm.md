---
id: "ibm-ml--11"
title: "Máy vectơ hỗ trợ (SVM)"
description: "Giải thích cách SVM tạo biên phân loại rộng, chọn kernel và điều chỉnh mô hình phân loại hoặc hồi quy."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-loai", "hoi-quy"]
objectives:
  - "Giải thích siêu phẳng, biên và vai trò của các vectơ hỗ trợ."
  - "So sánh biên cứng, biên mềm và tác động của tham số C."
  - "Mô tả kernel trick và phân biệt các kernel thông dụng."
  - "Vận dụng ý tưởng epsilon-insensitive để giải thích SVR."
prerequisites:
  - "Cây hồi quy"
assessment: true
---

# Máy vectơ hỗ trợ (SVM)
> [!SUMMARY] Tóm tắt nhanh
> SVM tìm ranh giới phân lớp có biên rộng, dựa nhiều vào một số điểm sát ranh giới. Khi ranh giới thẳng không đủ, kernel giúp mô hình biểu diễn cách phân chia phi tuyến; biến thể SVR dùng ý tưởng tương tự cho hồi quy.

## 1. Tổng quan
Trong học có giám sát, ta có các ví dụ đã biết đặc trưng và nhãn, rồi dùng chúng để dự đoán nhãn hoặc giá trị cho dữ liệu mới. Cây hồi quy vừa học trước đó chia không gian đặc trưng thành các vùng; SVM tiếp cận khác bằng cách tìm một ranh giới có khoảng cách an toàn lớn giữa các lớp. Cách tiếp cận này hữu ích khi dữ liệu có nhiều đặc trưng hoặc ranh giới tương đối rõ. Bài này đi từ hình học trực giác đến kernel, SVR và cách cân nhắc ưu nhược điểm.

## 2. Mục tiêu học tập
- [ ] Giải thích siêu phẳng, biên và vai trò của các vectơ hỗ trợ.
- [ ] So sánh biên cứng, biên mềm và tác động của tham số C.
- [ ] Mô tả kernel trick và phân biệt các kernel thông dụng.
- [ ] Vận dụng ý tưởng epsilon-insensitive để giải thích SVR.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ ý tưởng phân loại từ [Phân loại và cây quyết định](./01-phan-loai-va-cay-quyet-dinh.md) và hồi quy từ [Cây hồi quy](./02-cay-hoi-quy.md): đầu vào gồm đặc trưng, đầu ra có thể là lớp hoặc một giá trị số. Với SVM, mỗi đặc trưng là một trục trong không gian; hai đặc trưng tạo mặt phẳng tọa độ, còn nhiều đặc trưng tạo không gian nhiều chiều. Khoảng cách và dấu của một biểu thức tuyến tính sẽ cho biết một điểm nằm về phía nào của ranh giới.

## 4. Thử đoán trước
1. Nếu có nhiều đường thẳng tách được hai nhóm điểm, đường nào có khả năng tổng quát tốt hơn?
2. Khi hai lớp chồng lấn, có nên buộc mô hình phân loại đúng mọi điểm huấn luyện không?
3. Kernel có thể giúp ích gì khi dữ liệu tạo thành hai vòng tròn đồng tâm?

## 5. Kiến thức cốt lõi

### 5.1. Siêu phẳng và vectơ hỗ trợ
**Support Vector Machine (SVM)** (máy vectơ hỗ trợ) là kỹ thuật học có giám sát dùng cho phân loại và hồi quy. Trong phân loại, mô hình tìm một **hyperplane** (siêu phẳng) chia các lớp. Trong hai chiều, siêu phẳng là đường thẳng; trong ba chiều là mặt phẳng; ở nhiều chiều vẫn gọi là siêu phẳng.

**Support vectors** (các vectơ hỗ trợ) là những điểm huấn luyện gần ranh giới nhất hoặc nằm trong vùng biên. Chúng có ảnh hưởng trực tiếp đến vị trí của ranh giới. Những điểm ở xa biên thường không quyết định đường phân chia sau khi mô hình đã học.

Với vectơ đặc trưng $x$, vectơ trọng số $w$ và hệ số dịch $b$, ranh giới tuyến tính thỏa $w \cdot x + b = 0$. Dấu của $w \cdot x+b$ xác định phía của điểm. Có thể mã hóa nhãn nhị phân bằng $y \in \{-1,+1\}$; khi đó dấu dương là lớp $+1$, dấu âm là lớp $-1$. Nếu giao diện bài toán đặt tên lớp là 0 và 1, ánh xạ nhãn có thể khác, nhưng nguyên tắc vẫn là phía ranh giới.

### 5.2. Biên lớn và biên mềm
**Margin** (biên) là khoảng cách từ siêu phẳng đến các điểm gần nhất của mỗi lớp. SVM chọn ranh giới sao cho biên rộng, điều này thường làm quyết định ít bị xáo trộn khi điểm mới dịch chuyển một chút. Với dữ liệu phân tách hoàn hảo, một dạng bài toán tối ưu là tối thiểu hóa $\frac{1}{2}\|w\|^2$ với điều kiện $y_i(w\cdot x_i+b) \geq 1$ cho mọi điểm. Viết tối thiểu hóa $\|w\|^2$ cũng diễn tả cùng mục tiêu cơ bản; hệ số $\frac{1}{2}$ thuận tiện khi tính toán.

Dữ liệu thực tế có thể nhiễu hoặc chồng lấn. **Soft margin** (biên mềm) cho phép một số điểm vi phạm biên hoặc bị phân loại sai, cân bằng giữa biên rộng và mức sai trên dữ liệu huấn luyện. Tham số $C$ điều khiển mức phạt cho vi phạm: $C$ lớn phạt mạnh hơn và thường cố gắng khớp dữ liệu huấn luyện chặt hơn; $C$ nhỏ chấp nhận vi phạm nhiều hơn và đặt ưu tiên lớn hơn cho biên rộng.

### 5.3. Ranh giới phi tuyến và kernel
Một đường thẳng không thể tách mọi hình dạng. Chẳng hạn, nếu một lớp nằm ở tâm và lớp kia bao quanh thành vòng tròn, đường thẳng đơn giản không phân tách được chúng. **Kernel trick** (mẹo kernel) cho phép SVM tính quan hệ giữa điểm như thể chúng được ánh xạ sang một không gian đặc trưng khác, nơi có thể tách bằng siêu phẳng, mà không cần tạo tường minh toàn bộ tọa độ mới.

| Kernel | Ý tưởng sử dụng | Cần lưu ý |
|---|---|---|
| Linear (tuyến tính) | Ranh giới tuyến tính trong không gian đặc trưng ban đầu | Thường là lựa chọn gọn khi quan hệ gần tuyến tính hoặc số đặc trưng lớn |
| Polynomial (đa thức) | Biểu diễn tương tác và ranh giới cong theo bậc đa thức | Bậc cao có thể làm mô hình phức tạp |
| RBF (hàm cơ sở xuyên tâm) | Độ ảnh hưởng giảm theo khoảng cách giữa các điểm | Nhạy với độ co giãn kernel và việc chuẩn hóa đặc trưng |
| Sigmoid (hàm sigmoid) | Kernel có dạng giống một phép biến đổi sigmoid | Không đồng nghĩa với hồi quy logistic; cần kiểm tra cấu hình và dữ liệu |

### 5.4. Phân loại nhiều lớp
SVM cơ bản thường được trình bày cho phân loại nhị phân tuyến tính. Để xử lý nhiều lớp, cách **One-vs-One** huấn luyện bộ phân loại cho từng cặp lớp rồi tổng hợp kết quả; **One-vs-Rest** huấn luyện một bộ phân loại cho mỗi lớp, phân biệt lớp đó với các lớp còn lại. Đây là các chiến lược mở rộng, không làm thay đổi ý tưởng về biên của từng bộ phân loại.

### 5.5. Hồi quy với SVR
**Support Vector Regression (SVR)** (hồi quy vectơ hỗ trợ) dự đoán giá trị liên tục. Thay vì yêu cầu mọi dự đoán trùng khít mục tiêu, SVR tạo một ống dung sai quanh hàm dự đoán. **Epsilon-insensitive tube** (ống không nhạy epsilon) có bề rộng liên quan đến $\epsilon$: điểm nằm trong ống không bị tính lỗi theo hàm mất mát epsilon-insensitive; điểm ngoài ống bị phạt theo độ lệch vượt ngưỡng.

$\epsilon$ nhỏ tạo dung sai hẹp, nên nhiều sai lệch có thể bị tính phạt; $\epsilon$ lớn tạo dung sai rộng, mô hình linh hoạt hơn với sai số nhỏ. Cùng với $C$ và lựa chọn kernel, epsilon ảnh hưởng đến độ phức tạp và độ phù hợp của SVR.

### 5.6. Quy trình khái quát
```mermaid
flowchart LR
A["Đặc trưng và nhãn"] --> B["Chọn kernel"]
B --> C["Tìm biên hoặc ống"]
C --> D["Điều chỉnh C và epsilon"]
D --> E["Dự đoán dữ liệu mới"]
```

## 6. Giải thích chi tiết
SVM có thể hình dung như việc đặt một con đường giữa hai nhóm điểm và đẩy con đường ra xa các điểm gần nhất ở cả hai phía. Những điểm gần nhất là vectơ hỗ trợ: nếu chúng đổi vị trí, ranh giới có thể đổi. Vì vậy, SVM không chỉ tìm một đường phân chia bất kỳ; nó cân nhắc vùng đệm quanh đường đó.

Biên rộng là một dạng kiểm soát độ phức tạp, nhưng không bảo đảm tránh quá khớp trong mọi tình huống. Một kernel quá linh hoạt hoặc cách đặt tham số không phù hợp vẫn có thể tạo ranh giới phức tạp. Hiệu quả còn phụ thuộc chất lượng dữ liệu, cách chia tập đánh giá và cách chọn tham số.

> [!NOTE] Hiệu chỉnh
> $C$ nhỏ không làm mô hình linh hoạt hơn theo nghĩa bám sát từng điểm. Nó giảm mức phạt lỗi, thường chấp nhận nhiều vi phạm hơn và tạo ranh giới ít cố gắng khớp từng điểm huấn luyện. Ý “linh hoạt” trong mô tả ngắn có thể gây hiểu nhầm về độ phức tạp.

SVM thường nhạy với thang đo đặc trưng. Nếu một đặc trưng đo bằng hàng nghìn còn đặc trưng kia nằm trong khoảng nhỏ, khoảng cách mà kernel sử dụng có thể bị đặc trưng lớn chi phối. Do vậy, chuẩn hóa đặc trưng thường là bước tiền xử lý thích hợp; phải học bộ chuẩn hóa trên tập huấn luyện và áp dụng nhất quán cho dữ liệu mới.

> [!TIP] Chọn kernel
> Bắt đầu bằng kernel tuyến tính nếu ranh giới có vẻ gần thẳng hoặc dữ liệu có rất nhiều đặc trưng. Thử RBF khi quan hệ có khả năng phi tuyến. So sánh lựa chọn bằng tập xác thực hoặc cross-validation, đồng thời giữ riêng tập kiểm tra cuối.

SVM thường hữu ích với dữ liệu nhiều chiều, gồm văn bản biểu diễn thành vectơ và một số bài toán ảnh. Tài liệu khóa học liệt kê nhận diện ảnh, chữ viết tay, phân tích cảm xúc, lọc spam, nhận diện giọng nói, phát hiện bất thường và lọc nhiễu. Đây là các nhóm ứng dụng, không phải cam kết rằng SVM luôn là lựa chọn tốt nhất. Với tập dữ liệu rất lớn, huấn luyện kernel có thể tốn thời gian và bộ nhớ; mô hình cũng phụ thuộc vào kernel và các tham số như $C$, epsilon, hoặc độ co giãn của RBF.

Đối với phân loại, mục tiêu là lớp; với SVR, mục tiêu là con số liên tục. Hai bài toán cùng dùng tư tưởng dựa trên biên và điểm hỗ trợ, nhưng cách đánh giá lỗi và ý nghĩa đầu ra khác nhau.

## 7. Ví dụ minh họa
Giả sử một dịch vụ muốn phân loại thư thành “spam” và “không spam” dựa trên hai đặc trưng: số lần xuất hiện từ quảng cáo và số liên kết trong thư.

1. Mỗi thư là một điểm $(x_1,x_2)$ trên mặt phẳng. Nhãn đã biết cho biết điểm thuộc lớp nào.
2. Nếu một đường thẳng tách hai nhóm, SVM tìm đường có khoảng cách đến các điểm gần nhất lớn nhất. Các thư sát đường trở thành vectơ hỗ trợ và quyết định vị trí biên.
3. Một thư mới nằm phía spam của đường được dự đoán là spam; phía còn lại được dự đoán là không spam. Thư nằm sát biên có quyết định kém chắc chắn về mặt hình học.
4. Nếu có thư hợp lệ chứa nhiều liên kết, hai nhóm có thể chồng lấn. Biên mềm cho phép một số vi phạm; giảm $C$ thường chấp nhận thêm vi phạm, còn tăng $C$ phạt chúng nặng hơn.
5. Nếu các nhóm tạo thành hình dạng cong, thử kernel RBF hoặc đa thức. Cần chuẩn hóa hai đặc trưng và so sánh cấu hình trên dữ liệu xác thực, thay vì chọn kernel chỉ dựa vào tên.

Lý do dùng SVM ở đây là nó tập trung vào vùng ranh giới khó phân biệt. Nhưng nếu số thư quá lớn hoặc cần xác suất dự đoán được hiệu chỉnh trực tiếp, cần cân nhắc thời gian huấn luyện và yêu cầu sản phẩm trước khi chọn.

## 8. Thực hành
Một nhóm dự đoán giá nhà bằng hai đặc trưng: diện tích và số phòng. Hãy trả lời dựa trên ý tưởng SVR:

- [ ] Nêu đầu ra của mô hình và vì sao đây là hồi quy.
- [ ] Giải thích điểm nằm trong ống epsilon chịu phạt thế nào.
- [ ] Mô tả điều gì thay đổi khi tăng epsilon.
- [ ] Nêu một lý do cần chuẩn hóa diện tích và số phòng trước khi dùng kernel dựa trên khoảng cách.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đầu ra là giá nhà, một giá trị liên tục, nên đây là hồi quy. Điểm nằm trong ống epsilon không bị phạt theo hàm mất mát epsilon-insensitive. Tăng epsilon làm ống rộng hơn, nên sai lệch nhỏ hơn có thể được bỏ qua và mô hình linh hoạt hơn. Chuẩn hóa giúp diện tích không lấn át số phòng chỉ vì đơn vị hoặc thang đo lớn hơn khi kernel tính khoảng cách.

</details>

## 9. Những lỗi thường gặp
- **Nhầm siêu phẳng với biên** — siêu phẳng là ranh giới quyết định; biên là khoảng cách từ ranh giới đến các điểm hỗ trợ gần nhất.
- **Nhầm tăng $C$ với tăng dung sai** — tăng $C$ thường phạt vi phạm mạnh hơn; epsilon trong SVR mới là ngưỡng sai số được bỏ qua.
- **Nhầm kernel sigmoid với hồi quy logistic** — kernel sigmoid là cách tính tương đồng trong SVM, không phải một mô hình logistic regression.
- **Nhầm biên rộng với chống quá khớp tuyệt đối** — biên hỗ trợ kiểm soát mô hình, nhưng kernel và tham số không phù hợp vẫn có thể gây quá khớp.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả bằng lời siêu phẳng phân loại và cách xác định điểm ở phía nào.
2. Vì sao các vectơ hỗ trợ quan trọng hơn điểm ở xa biên?
3. Kernel trick hữu ích ra sao với dữ liệu không thể tách bằng đường thẳng?
4. Hãy giải thích ống epsilon và tác dụng của epsilon trong SVR.

## 11. Câu hỏi ôn tập

### Câu 1

Trong SVM phân loại, vectơ hỗ trợ là gì?

A. Những điểm sát biên hoặc nằm trong vùng biên, ảnh hưởng đến vị trí ranh giới  
B. Các đặc trưng có giá trị lớn nhất sau khi chuẩn hóa dữ liệu  
C. Mọi điểm nằm đúng trên trung tâm của từng lớp  
D. Các điểm chỉ được tạo ra sau khi dự đoán lớp mới  

**Đáp án:** A. **Giải thích:** Vectơ hỗ trợ nằm gần biên và ảnh hưởng đến ranh giới; chúng không phải toàn bộ đặc trưng hay điểm được tạo sau dự đoán.

### Câu 2

Mục tiêu hình học chính khi SVM phân loại dữ liệu tách được là gì?

A. Tối đa hóa số chiều đầu vào bất kể nhãn  
B. Tìm ranh giới có biên lớn nhất giữa hai lớp  
C. Đưa mọi điểm về cùng một tọa độ  
D. Giảm số lượng nhãn của tập huấn luyện  

**Đáp án:** B. **Giải thích:** SVM tối đa hóa khoảng cách đến các điểm gần nhất của hai phía; đó là biên.

### Câu 3

Khi tăng $C$ trong SVM biên mềm, điều gì thường xảy ra?

A. Mô hình bỏ qua hoàn toàn mọi điểm gần ranh giới  
B. Ống epsilon của SVR tự động rộng hơn  
C. Vi phạm trên tập huấn luyện bị phạt nặng hơn  
D. Kernel được thay thế thành tuyến tính  

**Đáp án:** C. **Giải thích:** $C$ lớn tăng mức phạt cho vi phạm, thường khiến mô hình cố gắng khớp dữ liệu huấn luyện chặt hơn; nó không tự đổi kernel hay epsilon.

### Câu 4

Kernel trick có ích nhất trong tình huống nào?

A. Khi cần bỏ nhãn của các ví dụ đã có  
B. Khi dữ liệu đã được sắp xếp theo thứ tự thời gian  
C. Khi muốn thay đầu ra số bằng một đầu ra văn bản  
D. Khi ranh giới phi tuyến có thể trở nên tuyến tính trong không gian đặc trưng khác  

**Đáp án:** D. **Giải thích:** Kernel cho phép tính quan hệ tương ứng với không gian đặc trưng biến đổi mà không cần biểu diễn tường minh toàn bộ không gian đó.

### Câu 5

Chọn tất cả nhận định đúng về các kernel thường gặp (chọn nhiều).

A. Kernel RBF xét ảnh hưởng dựa trên khoảng cách giữa các điểm  
B. Kernel tuyến tính tạo ranh giới phi tuyến bằng bậc đa thức cao  
C. Kernel đa thức có thể biểu diễn tương tác và ranh giới cong  
D. Kernel sigmoid chính là hồi quy logistic với tên khác  

**Đáp án:** A, C. **Giải thích:** RBF dựa trên khoảng cách và kernel đa thức biểu diễn quan hệ đa thức; tuyến tính không phải kernel đa thức bậc cao, còn sigmoid kernel không đồng nhất với logistic regression.

### Câu 6

Đúng hay sai: Trong SVR với hàm mất mát epsilon-insensitive, điểm nằm trong ống epsilon không bị tính phạt cho sai lệch đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sai lệch nằm trong ngưỡng epsilon được bỏ qua; phần vượt khỏi ống mới bị phạt.

### Câu 7

Giả sử hai lớp dữ liệu tạo thành hai vòng tròn đồng tâm. Vì sao một ranh giới tuyến tính khó phân loại chính xác hai lớp, và kernel có thể giúp thế nào?

**Đáp án:** Một đường thẳng không thể bao quanh lớp ở tâm để tách nó khỏi lớp tạo thành vòng ngoài. Kernel có thể biểu diễn quan hệ trong không gian đặc trưng khác, nơi một siêu phẳng tương ứng tạo ra ranh giới phi tuyến khi nhìn trong không gian ban đầu.

## 12. Tóm tắt kiến thức
- SVM dùng cho phân loại và hồi quy; phân loại tìm siêu phẳng có biên rộng.
- Vectơ hỗ trợ là các điểm gần biên, có ảnh hưởng đến vị trí ranh giới.
- Biên mềm cho phép vi phạm; $C$ lớn phạt vi phạm nặng hơn, còn $C$ nhỏ chấp nhận nhiều hơn.
- Kernel tuyến tính, đa thức, RBF và sigmoid cho cách biểu diễn ranh giới khác nhau; kernel trick hỗ trợ bài toán phi tuyến.
- SVR dự đoán giá trị liên tục bằng ống epsilon; điểm ngoài ống chịu phạt.
- SVM hữu ích với dữ liệu nhiều chiều nhưng có thể tốn tài nguyên và nhạy với lựa chọn kernel, tham số, thang đo đặc trưng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Machine Learning with Python (IBM).
- Support Vector Machines; Support Vector Regression; scikit-learn User Guide: Support Vector Machines.

## 14. Bài học tiếp theo
Tiếp tục với [Thuật toán K láng giềng gần nhất (KNN)](./04-thuat-toan-k-lang-gieng-gan-nhat-knn.md) để so sánh một mô hình dựa trên biên với cách dự đoán dựa trên các điểm lân cận.
