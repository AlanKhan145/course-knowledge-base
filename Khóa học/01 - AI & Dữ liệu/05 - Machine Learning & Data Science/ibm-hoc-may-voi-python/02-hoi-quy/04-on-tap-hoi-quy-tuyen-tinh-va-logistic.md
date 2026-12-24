---
id: "ibm-ml--08"
title: "Ôn tập: Hồi quy tuyến tính và logistic"
description: "Hệ thống hóa hồi quy tuyến tính và logistic, phân biệt cách dùng, đọc xác suất và đánh giá dự đoán để giải câu hỏi tình huống."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "hoi-quy", "phan-loai"]
objectives:
  - "Giải thích sự khác nhau giữa hồi quy đơn, hồi quy bội và hồi quy logistic."
  - "Liệt kê vai trò của MSE, log loss, ngưỡng phân loại và gradient descent."
  - "Vận dụng đặc điểm biến mục tiêu và số đặc trưng để chọn mô hình phù hợp."
  - "Phân tích các dự đoán xác suất và nhận diện rủi ro dương tính giả."
prerequisites:
  - "Hồi quy logistic và cách huấn luyện"
assessment: true
---

# Ôn tập: Hồi quy tuyến tính và logistic

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý chính về dự đoán giá trị liên tục và phân loại nhị phân, từ chọn mô hình đến hiểu sai số. Nắm được sự khác nhau giúp bạn tránh dùng một mô hình đúng kỹ thuật nhưng sai loại mục tiêu.

## 1. Tổng quan

Module này bắt đầu với hồi quy tuyến tính đơn, mở rộng sang hồi quy nhiều biến và các dạng phi tuyến, rồi chuyển sang hồi quy logistic. Hồi quy tuyến tính dự đoán một đại lượng liên tục như lượng khí thải hoặc doanh thu. Hồi quy logistic ước lượng xác suất cho một trong hai lớp, chẳng hạn khách hàng có trả hàng hay không.

Bài ôn tập gom các thuật ngữ và cách chọn mô hình vào một bản đồ ngắn. Bạn sẽ rà lại biến mục tiêu, số lượng đặc trưng, hình dạng quan hệ, cách tối ưu và cách đọc xác suất. Phần câu hỏi gồm các tình huống chọn mô hình và câu hỏi về log loss, ngưỡng phân loại.

## 2. Mục tiêu học tập

- [ ] Giải thích khi nào dùng hồi quy đơn, hồi quy bội, hồi quy phi tuyến và hồi quy logistic.
- [ ] So sánh MSE với log loss và diễn giải vai trò của chúng.
- [ ] Vận dụng xác suất dự đoán cùng ngưỡng để suy ra nhãn phân loại.
- [ ] Nhận diện các lựa chọn có thể giảm dương tính giả và nêu giới hạn của chúng.

## 3. Kiến thức cần chuẩn bị

- [Hồi quy tuyến tính đơn biến](./01-hoi-quy-tuyen-tinh-don-bien.md): biến đầu vào, đường hồi quy, sai số dư và MSE.
- [Hồi quy nhiều biến, đa thức và phi tuyến](./02-hoi-quy-nhieu-bien-da-thuc-va-phi-tuyen.md): nhiều đặc trưng, quan hệ cong và nguy cơ quá khớp.
- [Hồi quy logistic và cách huấn luyện](./03-hoi-quy-logistic-va-cach-huan-luyen.md): xác suất, sigmoid, log loss và cập nhật tham số.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Mục tiêu liên tục"] --> B["Hồi quy tuyến tính"]
B --> C["Đơn hoặc bội"]
B --> D["Đa thức và phi tuyến"]
C --> E["MSE và sai số dư"]
D --> E
F["Mục tiêu nhị phân"] --> G["Hồi quy logistic"]
G --> H["Sigmoid và xác suất"]
H --> I["Ngưỡng và nhãn"]
G --> J["Log loss và tối ưu"]
```

Bước chọn đầu tiên là xác định kiểu mục tiêu: một con số liên tục hay một nhãn nhị phân. Với mục tiêu liên tục, số đặc trưng và hình dạng quan hệ gợi ý hồi quy đơn, bội hoặc một dạng phi tuyến. Sai số dư và MSE cho biết dự đoán lệch khỏi giá trị thật ra sao. Với mục tiêu nhị phân, logistic tạo xác suất bằng sigmoid rồi dùng ngưỡng để đổi xác suất thành nhãn. Log loss đánh giá cả độ đúng lẫn mức tự tin của xác suất.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Regression** (hồi quy) | Mô hình học có giám sát mô tả quan hệ giữa các đặc trưng và mục tiêu liên tục để dự đoán giá trị. | Dự đoán lượng CO₂ từ đặc điểm xe. |
| **Continuous target variable** (biến mục tiêu liên tục) | Đại lượng số có thể nhận nhiều giá trị trên một khoảng, không chỉ là nhãn rời rạc. | Doanh thu hoặc mức tiêu thụ nhiên liệu. |
| **Explanatory features** (đặc trưng giải thích) | Các biến đầu vào được dùng để giải thích hoặc dự đoán mục tiêu. | Dung tích động cơ và số xi-lanh. |
| **Simple regression** (hồi quy đơn) | Dùng một biến độc lập để dự đoán một biến phụ thuộc; quan hệ có thể tuyến tính hoặc phi tuyến. | Dự đoán CO₂ từ dung tích động cơ. |
| **Multiple regression** (hồi quy bội) | Dùng từ hai biến độc lập trở lên để dự đoán một biến mục tiêu. | Dùng kích thước động cơ và số xi-lanh để dự đoán CO₂. |
| **Linear regression** (hồi quy tuyến tính) | Mô hình mục tiêu bằng tổng có trọng số của đặc trưng và hệ số chặn. | Với một đầu vào, $hat y=\theta_0+\theta_1x_1$. |
| **Polynomial regression** (hồi quy đa thức) | Dùng các lũy thừa của đầu vào để biểu diễn quan hệ cong; mô hình vẫn tuyến tính theo tham số. | Thêm $x^2$ và $x^3$ vào đặc trưng. |
| **Nonlinear regression** (hồi quy phi tuyến) | Mô hình hóa quan hệ đầu vào và mục tiêu bằng dạng không tuyến tính như hàm mũ, logarit hoặc chu kỳ. | Tốc độ tăng lượng truy cập chậm dần khi đầu tư tăng. |
| **Residual** (sai số dư) | Hiệu giữa giá trị thực và giá trị dự đoán, thường viết $y-\hat y$. | Giá trị thật cao hơn dự đoán thì sai số dư dương. |
| **Mean Squared Error, MSE** (trung bình bình phương sai số) | Trung bình bình phương các sai số dư; bình phương làm sai số lớn bị phạt mạnh hơn. | Mô hình tốt hơn theo tiêu chí này khi MSE thấp hơn trên cùng dữ liệu đánh giá. |
| **Ordinary Least Squares, OLS** (bình phương tối thiểu thông thường) | Cách ước lượng hệ số bằng cách tối thiểu hóa tổng bình phương sai số; với cùng số mẫu, tối thiểu hóa tổng cũng tối thiểu hóa MSE. | Tìm đường thẳng làm tổng bình phương khoảng cách đứng nhỏ nhất. |
| **Gradient Descent, GD** (hạ gradient) | Phương pháp lặp cập nhật tham số theo hướng ngược gradient của hàm chi phí. | Điều chỉnh hệ số để giảm log loss. |
| **Learning rate** (tốc độ học) | Kích thước bước cập nhật tham số; quá lớn có thể vượt qua điểm tốt, nhỏ thường ổn định hơn nhưng chậm. | Giảm bước cập nhật khi cần hội tụ êm hơn. |
| **Logistic regression** (hồi quy logistic) | Bộ phân loại nhị phân dự đoán xác suất thuộc lớp, thường qua sigmoid của tổ hợp tuyến tính các đặc trưng. | Ước lượng khả năng khách hàng vỡ nợ. |
| **Sigmoid** (hàm sigmoid) | Hàm $\sigma(z)=1/(1+e^{-z})$ đưa đầu vào thực về khoảng từ 0 đến 1. | $z=0$ cho xác suất 0,5. |
| **Threshold** (ngưỡng phân loại) | Mốc xác suất dùng để chuyển xác suất thành nhãn dự đoán. | Với ngưỡng 0,5, xác suất lớn hơn ngưỡng được gán lớp 1. |
| **Log loss** (mất mát logarit) | Hàm chi phí trung bình âm của $y\log(p)+(1-y)\log(1-p)$; phạt mạnh dự đoán tự tin nhưng sai. | Nhãn thật là 1 nhưng mô hình cho xác suất lớp 1 thấp sẽ chịu phạt cao. |
| **False positive** (dương tính giả) | Trường hợp mô hình dự đoán lớp dương nhưng nhãn thật là âm. | Khách hàng rủi ro thấp bị gắn nhầm là có nguy cơ vỡ nợ cao. |
| **Regularization** (điều chuẩn) | Kỹ thuật thêm ràng buộc hoặc mức phạt vào quá trình huấn luyện để hạn chế hệ số quá lớn và giảm quá khớp. | Có thể làm mô hình bớt nhạy với đặc trưng nhiễu; không bảo đảm giảm dương tính giả. |

## 6. Ví dụ minh họa

**Câu 4 — nhận ra quan hệ logarit.** Tình huống nói tốc độ tăng lượng truy cập chậm dần khi ngân sách marketing tăng. Dấu hiệu quyết định là mức tăng đầu ra giảm dần theo đầu vào, phù hợp với dạng logarit. Nhiệt độ và doanh số kem có thể có quan hệ theo mùa hoặc cong nhưng đề không mô tả một dạng cụ thể; tăng tuyến tính ổn định là tuyến tính; tỷ lệ tăng trưởng đều đặn thường gợi ý hàm mũ hơn là logarit.

**Câu 5 — xử lý dương tính giả.** Dương tính giả là khách hàng thực tế rủi ro thấp nhưng bị dự đoán rủi ro cao. Hạ ngưỡng sẽ khiến mô hình gán lớp dương dễ hơn, thường không phù hợp nếu muốn giảm loại lỗi này. Có thể nâng ngưỡng phân loại để đòi hỏi xác suất cao hơn trước khi gán lớp rủi ro; tuy nhiên điều đó có thể tăng âm tính giả. Bổ sung đặc trưng hoặc dữ liệu cũng có thể cải thiện mô hình, nhưng hiệu quả phụ thuộc chất lượng dữ liệu. Điều chuẩn chủ yếu kiểm soát độ phức tạp, không trực tiếp nhắm vào một loại lỗi cụ thể.

**Câu 7 — so sánh log loss.** Log loss lớn khi mô hình đặt xác suất thấp cho lớp thực tế, nhất là khi dự đoán rất tự tin vào lớp sai. Trong bốn trường hợp, xác suất 0,1 cho lớp đúng là trường hợp tệ nhất. Trường hợp 0,5 thiếu chắc chắn nhưng không tự tin sai; xác suất 0,7 hoặc 0,9 cho lớp đúng đều tốt hơn, và 0,9 tốt hơn 0,7 theo log loss cho một quan sát.

## 7. Những lỗi thường gặp

- **Hồi quy đơn và hồi quy tuyến tính đơn:** “Đơn” nói có một biến đầu vào; “tuyến tính” nói dạng quan hệ. Hồi quy đơn vẫn có thể mô tả quan hệ phi tuyến.
- **Hồi quy bội và hồi quy đa thức:** hồi quy bội có nhiều biến đầu vào. Hồi quy đa thức có thể tạo thêm đặc trưng như $x^2$ từ một biến gốc, nên vẫn tuyến tính theo hệ số.
- **Hồi quy tuyến tính và hồi quy logistic:** tuyến tính dự đoán giá trị liên tục; logistic dự đoán xác suất cho lớp nhị phân. Không nên dùng đầu ra tuyến tính không giới hạn như xác suất.
- **Xác suất và nhãn:** xác suất 0,65 không có nghĩa chắc chắn xảy ra. Nhãn phụ thuộc ngưỡng đã chọn; với lớp “trả lại” là lớp 1, xác suất 0,65 diễn giải là mô hình ước lượng 65% khả năng trả lại.
- **MSE và log loss:** MSE đo sai số số học của dự đoán liên tục; log loss đánh giá xác suất phân loại. Chúng không thể thay thế nhau chỉ vì đều là hàm chi phí.
- **Dương tính giả và âm tính giả:** dương tính giả là dự đoán dương sai; âm tính giả là bỏ sót trường hợp dương thật. Điều chỉnh ngưỡng đổi sự cân bằng giữa hai lỗi.
- **GD và SGD:** GD tính gradient từ toàn bộ dữ liệu ở bước cập nhật; SGD dùng một mẫu hoặc tập con ngẫu nhiên. SGD có thể nhanh hơn trên dữ liệu lớn nhưng dao động hơn.

> [!TIP] Chọn mô hình
> Hãy hỏi trước: mục tiêu là con số liên tục hay nhãn? Sau đó hỏi có bao nhiêu đặc trưng và quan hệ có dạng nào. Cách này loại được nhiều phương án nhiễu ngay từ đầu.

## 8. Câu hỏi ôn tập

### Câu 1

Một công ty muốn dự đoán doanh thu tương lai dựa trên số chiến dịch marketing triển khai mỗi năm. Phân tích nào phù hợp nhất?

A. Hồi quy để dự đoán giá trị doanh thu liên tục  
B. Phân cụm để gán từng năm vào nhóm tự phát  
C. Phân loại để dự đoán một nhãn rời rạc  
D. Phân tích chuỗi thời gian vì mọi dự đoán doanh thu đều bắt buộc dùng phương pháp này  

**Đáp án:** A. **Giải thích:** Doanh thu là đại lượng liên tục và cần dự đoán từ đặc trưng. Phân cụm tìm nhóm, phân loại dự đoán nhãn. Dữ liệu theo năm có thể có yếu tố thời gian, nhưng đề hỏi quan hệ với số chiến dịch; không đủ căn cứ để nói phân tích chuỗi thời gian là lựa chọn bắt buộc.

### Câu 2

Ví dụ nào phù hợp nhất với hồi quy tuyến tính đơn?

A. Dùng giá, độ tin cậy và chất lượng để dự đoán mức hài lòng  
B. Dùng lượng ánh sáng hằng ngày để ước lượng sự phát triển của cây  
C. Chia khách hàng thành nhóm chi tiêu cao, trung bình hoặc thấp  
D. Dùng doanh số lịch sử cùng nhiều chỉ số kinh tế để dự đoán doanh số tháng sau  

**Đáp án:** B. **Giải thích:** B có một biến đầu vào và một mục tiêu liên tục. A có nhiều biến giải thích, C là phân loại, còn D dùng nhiều biến dự đoán và có cấu trúc theo thời gian.

### Câu 3

Trường hợp nào phù hợp nhất để dùng hồi quy tuyến tính bội?

A. Mô tả quan hệ giữa nhiệt độ và điện năng tiêu thụ bằng một đặc trưng  
B. Phân tích cảm xúc từ văn bản để gán nhãn tích cực hoặc tiêu cực  
C. Ước lượng doanh số theo ngân sách, độ phủ và tần suất của nhiều kênh quảng cáo  
D. Dự đoán doanh số tương lai chỉ từ doanh số năm trước  

**Đáp án:** C. **Giải thích:** C dự đoán mục tiêu liên tục bằng nhiều biến đầu vào. A có một đầu vào; B là phân loại văn bản; D mô tả một đầu vào trễ, dù mô hình chuỗi thời gian khác có thể phù hợp tùy dữ liệu.

### Câu 4

Tình huống nào phù hợp nhất với hồi quy logarit?

A. Nhiệt độ tăng thì doanh số kem thay đổi theo mùa  
B. Doanh thu tăng đều theo thời gian với mức tăng ổn định  
C. Chi phí tăng theo một tỷ lệ tăng trưởng đều đặn  
D. Tốc độ tăng lượng truy cập chậm dần khi đầu tư thêm ngân sách marketing  

**Đáp án:** D. **Giải thích:** D mô tả lợi ích biên giảm dần, một dạng thường được mô hình hóa bằng hàm logarit. A cần xem hình dạng dữ liệu; B gần quan hệ tuyến tính; C thường gợi ý tăng trưởng theo hàm mũ.

### Câu 5

Một nhà phân tích dùng hồi quy logistic dự đoán vỡ nợ từ thu nhập, điểm tín dụng và nợ hiện tại. Mô hình có nhiều dương tính giả, tức khách hàng rủi ro thấp bị gắn nhầm là rủi ro cao. Biện pháp nào trực tiếp có thể giảm loại lỗi này?

A. Hạ ngưỡng để nhiều khách hàng được gắn nhãn rủi ro cao hơn  
B. Nâng ngưỡng xác suất cần đạt trước khi dự đoán khách hàng rủi ro cao  
C. Bỏ qua nhãn thực tế và chỉ giữ xác suất mô hình đã dự đoán  
D. Thay log loss bằng MSE mà không thay cách phân loại  

**Đáp án:** B. **Giải thích:** Nâng ngưỡng khiến mô hình ít gán lớp dương hơn và có thể giảm dương tính giả, đổi lại có thể bỏ sót thêm khách hàng thực sự rủi ro. Hạ ngưỡng thường làm dương tính giả tăng. Chỉ đổi hàm đánh giá không tự sửa nhãn; thêm dữ liệu hoặc đặc trưng cũng có thể hữu ích nhưng không trực tiếp bảo đảm kết quả.

### Câu 6

Cửa hàng trực tuyến dùng hồi quy logistic để dự đoán món hàng có bị trả lại hay không. Với một món, mô hình dự đoán xác suất là 0,65 cho lớp “bị trả lại”. Ý nghĩa phù hợp nhất là gì?

A. Món hàng chắc chắn sẽ bị trả lại  
B. Mô hình dự đoán 35% khả năng món hàng bị trả lại  
C. Mô hình ước lượng 65% khả năng món hàng bị trả lại  
D. Món hàng chắc chắn sẽ không bị trả lại  

**Đáp án:** C. **Giải thích:** 0,65 là xác suất dự đoán cho lớp bị trả lại, không phải bảo đảm. Nếu bài toán nhị phân có đúng hai lớp, xác suất lớp không bị trả lại là 0,35.

### Câu 7

Một mô hình phân loại nhị phân được đánh giá bằng log loss. Trường hợp nào có log loss cao nhất?

A. Xác suất cho lớp đúng là 0,7 và cho lớp sai là 0,3  
B. Xác suất cho lớp đúng là 0,5 và cho lớp sai là 0,5  
C. Xác suất cho lớp đúng là 0,1 và cho lớp sai là 0,9  
D. Xác suất cho lớp đúng là 0,9 và cho lớp sai là 0,1  

**Đáp án:** C. **Giải thích:** Khi lớp đúng chỉ nhận xác suất 0,1, mô hình vừa sai vừa rất tự tin vào lớp sai nên log loss lớn nhất. Xác suất 0,5 cho lớp đúng chưa chắc chắn nhưng bị phạt ít hơn dự đoán tự tin sai; 0,7 và 0,9 cho lớp đúng tốt hơn.

### Câu 8

Đúng hay sai: Với mô hình hồi quy tuyến tính đơn, $\hat y=\theta_0+\theta_1x_1$; trong đó $\theta_0$ là hệ số chặn và $\theta_1$ là hệ số góc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $\theta_0$ xác định giá trị dự đoán khi đầu vào bằng 0, còn $\theta_1$ mô tả mức thay đổi dự đoán theo một đơn vị thay đổi của đầu vào.

### Câu 9

Giả sử mô hình tuyến tính có $\theta_0=125$, $\theta_1=6,2$, $\theta_2=14$, dung tích động cơ $x_1=2,4$ và số xi-lanh $x_2=4$. Tính tay, dự đoán theo $\hat y=\theta_0+\theta_1x_1+\theta_2x_2$ là bao nhiêu?

A. 195,9  
B. 214,1  
C. 181,4  
D. 239,0  

**Đáp án:** A. **Giải thích:** $125+6{,}2\times2{,}4+14\times4=125+14{,}88+56=195{,}88$, xấp xỉ 195,9. Ba phương án còn lại không khớp phép tính với hệ số và đầu vào đã cho.

### Câu 10

Đúng hay sai: Trong hồi quy đa thức, quan hệ giữa đầu vào và đầu ra có thể cong, nhưng mô hình vẫn tuyến tính theo các hệ số $\theta$ sau khi tạo đặc trưng như $x^2$ và $x^3$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ta có thể viết $\hat y=\theta_0+\theta_1x+\theta_2x^2+\theta_3x^3$. Đầu ra phi tuyến theo $x$, nhưng tuyến tính theo các tham số $\theta$.

### Câu 11

Giả sử một nhóm muốn mô phỏng thay đổi BMI để dự đoán huyết áp. Nêu hai lý do khiến kịch bản “giữ mọi yếu tố khác cố định” có thể tạo kết luận không đáng tin.

**Đáp án:** BMI giả định có thể nằm ngoài phạm vi dữ liệu huấn luyện hoặc không thực tế. BMI cũng có thể liên hệ với biến khác, nên thay BMI trong khi giữ biến liên quan bất biến có thể tạo tổ hợp đầu vào không hợp lý.

### Câu 12

Giả sử một mô hình logistic tạo xác suất rời mạng 0,8 và dùng ngưỡng 0,5. Mô hình dự đoán lớp nào, và xác suất ở lại là bao nhiêu?

**Đáp án:** Mô hình dự đoán lớp 1, tức rời mạng, vì 0,8 lớn hơn 0,5. Xác suất ở lại là $1-0,8=0,2$.

### Câu 13

Đúng hay sai: Trong hồi quy tuyến tính, MSE được tính bằng trung bình bình phương sai số dư; một mô hình có MSE nhỏ hơn trên cùng dữ liệu đánh giá có sai số bình phương trung bình thấp hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sai số dư là giá trị thật trừ giá trị dự đoán. MSE bình phương từng sai số rồi lấy trung bình, do đó MSE thấp hơn nghĩa là tiêu chí này thấp hơn trên tập đánh giá đó.

### Câu 14

Nêu một khác biệt giữa GD và SGD trong quá trình cập nhật tham số.

**Đáp án:** GD tính gradient dựa trên toàn bộ dữ liệu ở mỗi bước cập nhật. SGD dùng một mẫu hoặc tập con ngẫu nhiên, thường nhẹ hơn mỗi bước với dữ liệu lớn nhưng có thể dao động quanh điểm cực tiểu.

## 9. Tóm tắt kiến thức

- Hồi quy dự đoán mục tiêu liên tục; hồi quy đơn dùng một biến đầu vào, hồi quy bội dùng nhiều biến.
- Hồi quy đa thức biểu diễn quan hệ cong bằng các đặc trưng lũy thừa và vẫn tuyến tính theo hệ số.
- Sai số dư là giá trị thật trừ dự đoán; MSE là trung bình bình phương các sai số.
- Hồi quy logistic dùng sigmoid để tạo xác suất trong khoảng 0 đến 1 cho mục tiêu nhị phân.
- Ngưỡng đổi xác suất thành nhãn và ảnh hưởng sự cân bằng giữa dương tính giả với âm tính giả.
- Log loss phạt mạnh các dự đoán tự tin nhưng sai; GD và SGD là các cách cập nhật tham số để giảm hàm chi phí.

## 10. Bài học tiếp theo

Tiếp theo, học [Phân loại và cây quyết định](../03-hoc-co-giam-sat/01-phan-loai-va-cay-quyet-dinh.md) để so sánh hồi quy logistic với một cách phân loại dựa trên các phép chia điều kiện.
