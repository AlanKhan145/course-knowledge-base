---
id: "ibm-cv--17"
title: "Máy vectơ hỗ trợ cho ảnh"
description: "Giải thích cách SVM tìm ranh giới phân loại rộng, dùng kernel cho dữ liệu phi tuyến và chọn tham số để hạn chế quá khớp."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phan-loai-anh", "svm", "hoc-may"]
objectives:
  - "Giải thích siêu phẳng, biên phân loại và vectơ hỗ trợ trong SVM."
  - "So sánh kernel tuyến tính, đa thức và RBF theo cách sử dụng."
  - "Phân tích ảnh hưởng của gamma và C đến độ phức tạp của mô hình."
  - "Vận dụng tập xác thực để chọn tham số và nhận biết nguy cơ quá khớp."
prerequisites:
  - "Softmax và phân loại nhiều lớp"
assessment: true
---

# Máy vectơ hỗ trợ cho ảnh
> [!SUMMARY] Tóm tắt nhanh
> SVM tìm ranh giới phân loại có biên rộng và có thể dùng kernel để xử lý dữ liệu phi tuyến. Bài học này giúp bạn hiểu vectơ hỗ trợ, gamma, C và cách chọn tham số để mô hình khái quát tốt trên ảnh mới.

## 1. Tổng quan

Sau khi tìm hiểu Softmax và phân loại nhiều lớp, ta tiếp tục với một họ bộ phân loại khác: máy vectơ hỗ trợ, thường viết tắt là SVM. SVM phù hợp để thảo luận về hình học của ranh giới phân loại: ranh giới nên nằm ở đâu để cách xa các điểm thuộc hai lớp. Với ảnh, đầu vào có thể là giá trị pixel hoặc một vectơ đặc trưng được trích xuất trước; SVM không tự hiểu hình dạng ảnh như CNN. Khi dữ liệu không thể chia bằng một đường thẳng, kernel giúp mô hình biểu diễn ranh giới phi tuyến. Chọn tham số quá mạnh có thể làm mô hình học cả nhiễu, nên cần đánh giá trên dữ liệu chưa dùng để huấn luyện.

## 2. Mục tiêu học tập

- [ ] Giải thích siêu phẳng, biên phân loại và vectơ hỗ trợ trong SVM.
- [ ] So sánh kernel tuyến tính, đa thức và RBF theo cách sử dụng.
- [ ] Phân tích ảnh hưởng của gamma và C đến độ phức tạp của mô hình.
- [ ] Vận dụng tập xác thực để chọn tham số và nhận biết nguy cơ quá khớp.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Softmax và phân loại nhiều lớp](./06-softmax-va-phan-loai-nhieu-lop.md). Hãy nhớ rằng mô hình phân loại nhận đầu vào dưới dạng vectơ số và tạo ra nhãn hoặc điểm số cho các lớp. Trong không gian hai chiều, ranh giới có thể là một đường; trong không gian nhiều chiều, ta khái quát nó thành một siêu phẳng. Một ảnh màu kích thước cố định có thể được trải phẳng thành vectơ pixel, dù cách này thường bỏ qua cấu trúc không gian.

## 4. Thử đoán trước

1. Nếu có nhiều đường phân chia đều phân loại đúng dữ liệu huấn luyện, đường nào có khả năng ổn định hơn khi xuất hiện nhiễu?
2. Một điểm dữ liệu rất xa các điểm huấn luyện có nên làm ranh giới đổi vị trí nhiều không?
3. Nếu mô hình gần như hoàn hảo trên dữ liệu huấn luyện nhưng kém trên ảnh mới, nên xem xét điều gì?

## 5. Kiến thức cốt lõi

### 5.1. SVM và siêu phẳng

**Support Vector Machine (SVM)** là thuật toán học máy thường dùng cho phân loại. Mô hình tìm một **hyperplane** (siêu phẳng) làm ranh giới giữa các lớp. Trong mặt phẳng hai chiều, siêu phẳng là đường thẳng; trong không gian ba chiều, nó là mặt phẳng. Với nhiều chiều hơn, ta vẫn gọi là siêu phẳng.

Nếu có thể đặt một đường để mọi điểm lớp này nằm một phía và mọi điểm lớp kia nằm phía còn lại, dữ liệu là **linearly separable** (phân tách tuyến tính). Dữ liệu ảnh có thể không có tính chất đó: chẳng hạn hai nhóm ảnh có đặc trưng pixel chồng lấn, hoặc các điểm của một lớp bao quanh lớp kia. Khi ấy, một ranh giới tuyến tính không đủ.

### 5.2. Biên tối đa và vectơ hỗ trợ

SVM không chỉ muốn phân loại đúng các điểm huấn luyện. Nó tìm ranh giới có **margin** (biên) rộng nhất: khoảng cách từ ranh giới đến các điểm gần nhất của hai lớp được làm lớn nhất. Các điểm gần ranh giới nhất được gọi là **support vectors** (vectơ hỗ trợ); chúng quyết định vị trí và hướng của ranh giới. Những điểm xa ranh giới thường không quyết định trực tiếp nghiệm khi dữ liệu phân tách sạch.

Trực giác: nếu hai đường đều tách đúng hai nhóm, đường nằm giữa hai nhóm và cách xa các điểm gần nhất thường chịu được một chút dao động của dữ liệu tốt hơn. Với dữ liệu có nhiễu hoặc chồng lấn, SVM có thể cho phép một số điểm nằm sai phía ranh giới.

### 5.3. Ánh xạ và kernel

Một cách nghĩ để xử lý dữ liệu phi tuyến là biến đổi đặc trưng sang không gian khác. Ví dụ, dữ liệu một chiều $x$ có thể được biểu diễn thành $(x, x^2)$. Trong không gian mới, ranh giới thẳng có thể phân chia được những điểm mà trên trục ban đầu không thể tách bằng một ngưỡng duy nhất. Phép biến đổi này chỉ là minh họa; không phải mọi dữ liệu đều được phân tách bởi phép biến đổi cụ thể đó.

**Kernel** (hàm nhân) cho phép SVM tính tương tự như thể dữ liệu đã được ánh xạ sang một không gian đặc trưng, mà không cần tạo rõ toàn bộ tọa độ trong không gian cao chiều. Kernel không phải bản thân một phép ánh xạ duy nhất; nó cung cấp phép tính cần thiết cho thuật toán trong không gian đặc trưng.

| Kernel | Ý tưởng | Khi nào cân nhắc |
|---|---|---|
| Linear (tuyến tính) | Ranh giới tuyến tính trong đặc trưng đầu vào | Dữ liệu tương đối gần phân tách tuyến tính hoặc cần mô hình đơn giản |
| Polynomial (đa thức) | Mô hình hóa tương tác đặc trưng theo bậc | Khi muốn ranh giới cong theo dạng đa thức |
| RBF (hàm cơ sở xuyên tâm) | Tương tự giảm khi hai điểm cách xa nhau | Khi cần ranh giới phi tuyến linh hoạt |

### 5.4. RBF, gamma và C

Với **Radial Basis Function (RBF)**, kernel thường dùng dạng $K(x,x')=\exp(-\gamma\|x-x'\|^2)$. Nó đo độ gần giữa hai vectơ đầu vào $x$ và $x'$. Hai điểm càng gần thì giá trị kernel càng lớn. Hai điểm càng xa thì giá trị càng nhỏ. Cặp điểm không phải là một vectơ hỗ trợ; một vectơ hỗ trợ là một ví dụ huấn luyện đặc biệt gần ranh giới.

Tham số **gamma** quyết định mức độ ảnh hưởng của từng điểm: gamma nhỏ tạo vùng ảnh hưởng rộng và ranh giới thường trơn hơn; gamma lớn tạo vùng ảnh hưởng hẹp, cho phép ranh giới uốn quanh các điểm gần đó. Gamma quá lớn có thể khiến mô hình chạy theo nhiễu.

Tham số **C** điều chỉnh mức phạt cho lỗi phân loại trong SVM biên mềm. C lớn đặt trọng số cao lên việc giảm lỗi huấn luyện, nên mô hình ít chấp nhận điểm sai nhưng có thể tạo ranh giới phức tạp và quá khớp. C nhỏ chấp nhận nhiều vi phạm biên hơn; ranh giới có thể đơn giản hơn nhưng quá nhỏ cũng có thể dẫn đến thiếu khớp.

### 5.5. Dữ liệu, huấn luyện và đánh giá

**Soft margin** (biên mềm) cho phép một số điểm nằm trong biên hoặc bị phân loại sai để xử lý dữ liệu không thể tách hoàn toàn. **Overfitting** (quá khớp) xảy ra khi mô hình khớp quá sát dữ liệu huấn luyện, kể cả nhiễu, rồi hoạt động kém trên dữ liệu mới.

Một tập **training** (huấn luyện) được dùng để điều chỉnh mô hình. Tập **validation** (xác thực) dùng để so sánh lựa chọn như gamma và C. Thử một số cấu hình trên tập xác thực rồi chọn cấu hình có kết quả tốt nhất ở đó. **Cross-validation** (kiểm định chéo) lặp việc chia dữ liệu thành các phần để đánh giá lựa chọn tham số ổn định hơn. Tập kiểm tra cuối cùng, nếu có, nên được giữ riêng để đánh giá sau khi đã chốt lựa chọn; không dùng nó để liên tục chỉnh tham số.

SVM được giải bằng các thuật toán tối ưu hóa. Tùy cách cài đặt và dạng bài toán, có thể dùng phương pháp tối ưu khác nhau; không nên hiểu rằng mọi SVM đều nhất thiết được huấn luyện bằng gradient descent.

### 5.6. Quy trình trực quan

```mermaid
flowchart LR
    A["Ảnh hoặc đặc trưng"] --> B["Chọn kernel"]
    B --> C["Huấn luyện SVM"]
    C --> D["Đánh giá trên validation"]
    D --> E["Chọn gamma và C"]
    E --> F["Phân loại ảnh mới"]
```

## 6. Giải thích chi tiết

Biên rộng là một nguyên tắc hình học nhằm tạo khoảng đệm giữa hai lớp. Nó không bảo đảm mọi ảnh mới đều được phân loại đúng, nhưng ranh giới phụ thuộc vào một số điểm sát biên thay vì cố đi qua từng điểm huấn luyện. Nếu dữ liệu có ảnh gán nhãn sai, những điểm nhiễu này có thể khiến ranh giới bị kéo lệch, nhất là khi C cao hoặc gamma cao.

> [!TIP] Chuẩn hóa đặc trưng
> Trước khi dùng kernel, hãy cân nhắc chuẩn hóa các đặc trưng về thang đo tương thích. RBF dựa trên khoảng cách; một đặc trưng có trị số lớn hơn nhiều có thể lấn át các đặc trưng còn lại. Việc chuẩn hóa cần được khớp trên tập huấn luyện rồi áp dụng nhất quán cho validation và dữ liệu mới.

Trong ví dụ mèo và chó, các điểm đỏ và xanh biểu diễn hai lớp trong không gian đặc trưng. Nếu hai vùng chồng lấn, một đường thẳng có thể không chia chúng rõ. RBF tạo được ranh giới cong. Theo các giá trị minh họa trong tài liệu khóa học, gamma 0.01 được mô tả là chưa chính xác, gamma 0.1 phân loại tốt hơn, còn gamma 0.5 gần như hoàn hảo trên huấn luyện nhưng có nguy cơ quá khớp. Đây là ví dụ định tính, không phải quy luật rằng các giá trị gamma ấy luôn cho kết quả đó. Kết quả phụ thuộc dữ liệu, cách chuẩn hóa và C.

> [!WARNING] Đánh giá đúng
> Không chọn gamma chỉ vì ranh giới trông đẹp trên dữ liệu huấn luyện. Nếu mô hình phân loại ảnh mèo giống chó do góc chụp hoặc nhãn sai, ranh giới quá phức tạp có thể cố ghi nhớ điểm đó. Hãy so sánh trên validation và giữ tập kiểm tra độc lập cho đánh giá cuối.

Một lưu ý nữa là SVM cổ điển thường phù hợp với đầu vào vectơ có kích thước cố định. Trải phẳng toàn bộ pixel có thể làm mất cấu trúc vị trí: hai ảnh cùng có vật thể nhưng vật thể lệch vài pixel có thể tạo vectơ khác đáng kể. Các đặc trưng được thiết kế như histogram màu hoặc HOG sẽ được học ở bài tiếp theo; khi đó ta có thể dùng SVM trên vectơ đặc trưng gọn và có ý nghĩa hơn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Kernel RBF tính độ tương tự giữa hai điểm qua khoảng cách; nó không gọi độ khác biệt giữa hai điểm là vectơ hỗ trợ. Vectơ hỗ trợ là điểm huấn luyện gần ranh giới. Gamma 0.01 cũng không mặc định là “linh hoạt”; gamma nhỏ thường tạo ảnh hưởng rộng và ranh giới trơn hơn. Gradient descent chỉ là một lựa chọn trong số các phương pháp tối ưu hóa.

## 7. Ví dụ minh họa

Giả sử một nhóm xây bộ phân loại ảnh mèo và chó từ hai đặc trưng: độ bão hòa màu trung bình và một đặc trưng hình dạng. Hai lớp chồng lấn nên một đường thẳng không tách tốt.

1. **Biểu diễn đầu vào:** mỗi ảnh trở thành một cặp số. Nhãn là “mèo” hoặc “chó”. Ta chuẩn hóa hai đặc trưng để khoảng cách không bị chi phối bởi thang đo của riêng một đặc trưng.
2. **Chọn mô hình:** thử SVM với RBF vì dữ liệu không có ranh giới tuyến tính rõ. Tập huấn luyện dùng để tìm ranh giới và vectơ hỗ trợ.
3. **So sánh gamma:** thử các giá trị 0.01, 0.1 và 0.5 như ví dụ định tính đã nêu. Gamma 0.01 tạo ảnh hưởng rộng; 0.1 có thể phân chia tốt hơn; 0.5 có thể bám sát từng điểm huấn luyện. Không thể kết luận chỉ từ con số mà bỏ qua dữ liệu.
4. **Chọn C và đánh giá:** với mỗi gamma, thử các mức C trên validation. Chọn cặp tham số cho kết quả validation tốt và hợp lý, không chọn theo mức khớp trên training. Nếu huấn luyện rất tốt mà validation kém, xem đó là dấu hiệu quá khớp.
5. **Kiểm tra ảnh mới:** dùng đúng quy trình chuẩn hóa đã học từ training, rồi đưa vectơ ảnh vào mô hình. Ảnh mới vẫn có thể bị nhầm nếu góc chụp, ánh sáng hoặc nhãn huấn luyện không đại diện.

Lý do chọn cách làm này là ranh giới RBF đủ linh hoạt cho dữ liệu cong, còn validation giúp phát hiện khi độ linh hoạt đã vượt quá mức cần thiết.

## 8. Thực hành

Một bộ dữ liệu đồ chơi gồm ảnh lá và ảnh hoa đã được đổi thành các vectơ đặc trưng. Hai lớp chồng lấn. Hãy viết kế hoạch chọn SVM, nêu vai trò của gamma, C, training và validation; giải thích cách nhận ra quá khớp.

- [ ] Chọn kernel phù hợp và giải thích lựa chọn.
- [ ] Mô tả ảnh hưởng của gamma nhỏ và gamma lớn.
- [ ] Mô tả đánh đổi khi C lớn hoặc nhỏ.
- [ ] Nêu cách dùng validation để chọn tham số.
- [ ] Nêu dấu hiệu quá khớp giữa training và validation.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể bắt đầu với RBF vì các lớp chồng lấn và không có ranh giới thẳng rõ ràng. Gamma nhỏ tạo vùng ảnh hưởng rộng và ranh giới trơn hơn; gamma lớn làm vùng ảnh hưởng hẹp và có thể bám theo nhiễu. C lớn phạt lỗi huấn luyện mạnh, còn C nhỏ cho phép nhiều vi phạm biên hơn. Huấn luyện mô hình trên training, thử các tổ hợp gamma và C rồi so sánh kết quả trên validation. Nếu kết quả training tốt hơn rõ rệt còn validation kém, mô hình có thể quá khớp; cần thử ranh giới đơn giản hơn và đánh giá lại.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kernel với vectơ hỗ trợ** — kernel tính độ tương tự giữa cặp điểm; vectơ hỗ trợ là điểm huấn luyện gần ranh giới.
- **Nhầm gamma lớn với mô hình tốt hơn** — gamma lớn tăng khả năng uốn ranh giới, đồng thời tăng nguy cơ học nhiễu.
- **Nhầm C lớn với biên rộng hơn** — C lớn phạt lỗi mạnh hơn và thường ưu tiên giảm lỗi huấn luyện, không đồng nghĩa biên rộng.
- **Nhầm kết quả training với khả năng tổng quát** — cần dùng validation để chọn tham số và dữ liệu kiểm tra riêng để đánh giá cuối.

## 10. Giải thích bằng lời của bạn

1. Vì sao SVM tìm cách làm rộng biên giữa các lớp?
2. Vectơ hỗ trợ ảnh hưởng thế nào đến vị trí ranh giới?
3. Kernel RBF giúp gì khi dữ liệu không phân tách tuyến tính?
4. Bạn sẽ nhận biết và hạn chế quá khớp khi chọn gamma, C ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bài toán phân loại hai lớp, mục tiêu hình học chính của SVM là gì?

A. Tạo ranh giới có biên rộng nhất có thể giữa các lớp  
B. Đưa mọi điểm dữ liệu về cùng một tọa độ  
C. Tăng số chiều ảnh đến mức tối đa  
D. Làm cho mọi điểm huấn luyện nằm đúng trên ranh giới  

**Đáp án:** A. **Giải thích:** SVM tìm ranh giới có khoảng cách lớn đến các điểm gần nhất; không gom điểm về tọa độ chung hay đặt chúng trên ranh giới.

### Câu 2

Trong không gian hai chiều, hyperplane là gì?

A. Một điểm duy nhất  
B. Một đường thẳng  
C. Một khối lập phương  
D. Một tập nhãn phân loại  

**Đáp án:** B. **Giải thích:** Siêu phẳng trong hai chiều là đường thẳng; trong ba chiều là mặt phẳng.

### Câu 3

Kernel RBF dùng thông tin nào để tính độ tương tự giữa hai vectơ đầu vào?

A. Số lượng nhãn của toàn bộ tập dữ liệu  
B. Khoảng cách giữa hai vectơ và tham số gamma  
C. Tên tệp ảnh và định dạng lưu  
D. Số lớp nhân với kích thước ảnh  

**Đáp án:** B. **Giải thích:** RBF giảm độ tương tự theo bình phương khoảng cách giữa hai điểm, với mức điều chỉnh bởi gamma.

### Câu 4

Phát biểu nào đúng về gamma trong SVM RBF? (chọn nhiều)

A. Gamma nhỏ thường tạo vùng ảnh hưởng rộng hơn.  
B. Gamma lớn đảm bảo mô hình tổng quát tốt hơn.  
C. Gamma lớn có thể khiến ranh giới bám sát điểm huấn luyện.  
D. Gamma nhỏ và gamma lớn luôn cho cùng một ranh giới.  

**Đáp án:** A, C. **Giải thích:** Gamma nhỏ tạo ảnh hưởng rộng; gamma lớn tạo ảnh hưởng hẹp và có thể làm ranh giới phức tạp. Gamma lớn không đảm bảo tổng quát tốt.

### Câu 5

Đúng hay sai: Với SVM biên mềm, C lớn thường phạt lỗi huấn luyện mạnh hơn và có thể làm tăng nguy cơ quá khớp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** C lớn ưu tiên giảm lỗi huấn luyện, đôi khi tạo ranh giới quá phức tạp so với dữ liệu mới.

### Câu 6

Giả sử mô hình mèo/chó đạt kết quả rất tốt trên ảnh huấn luyện nhưng phân loại kém trên ảnh validation. Hành động nào hợp lý nhất?

A. Chọn ngay mô hình vì training đã tốt  
B. Dùng validation để so sánh tham số và giảm độ phức tạp nếu cần  
C. Dùng nhãn validation làm nhãn training mà không đánh giá lại  
D. Tăng gamma cho đến khi ranh giới đi qua mọi điểm training  

**Đáp án:** B. **Giải thích:** Khoảng cách giữa kết quả training và validation là dấu hiệu có thể quá khớp; validation hỗ trợ chọn tham số phù hợp hơn.

### Câu 7

Vì sao các điểm gần ranh giới được gọi là vectơ hỗ trợ?

**Đáp án:** Chúng là các điểm huấn luyện gần nhất với ranh giới và quyết định vị trí của siêu phẳng phân loại. Những điểm xa biên thường ít ảnh hưởng trực tiếp đến ranh giới đã tối ưu.

## 12. Tóm tắt kiến thức

- SVM là bộ phân loại tìm siêu phẳng với biên lớn giữa các lớp.
- Vectơ hỗ trợ là các điểm gần ranh giới và quyết định vị trí của nó.
- Kernel tuyến tính, đa thức và RBF hỗ trợ các dạng ranh giới khác nhau; RBF dựa trên khoảng cách và gamma.
- Gamma điều khiển độ rộng vùng ảnh hưởng; C điều chỉnh mức phạt lỗi trong biên mềm.
- Dùng validation hoặc cross-validation để chọn tham số và kiểm tra nguy cơ quá khớp.

## 13. Tài liệu tham khảo

- Introduction to Computer Vision and Image Processing (IBM), Coursera.
- Support Vector Machines.
- Kernel Methods.
- Statistical Learning Theory.

## 14. Bài học tiếp theo

Tiếp tục với [Đặc trưng ảnh: histogram màu và HOG](./08-dac-trung-anh-histogram-mau-va-hog.md) để tìm hiểu cách biến ảnh thành các vectơ đặc trưng hữu ích cho bộ phân loại.
