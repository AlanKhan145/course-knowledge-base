---
id: "ml-sml--14"
title: "Ôn tập: Hồi quy nhiều biến"
description: "Hệ thống hóa hồi quy nhiều biến và vận dụng các khái niệm qua câu hỏi ôn tập."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "gradient-descent", "feature-engineering"]
objectives:
  - "Giải thích mô hình hồi quy nhiều biến và phép vector hóa."
  - "So sánh gradient descent với phương trình pháp tuyến."
  - "Phân biệt các cách chuẩn hóa đặc trưng và nhận biết dấu hiệu hội tụ."
  - "Vận dụng feature engineering và hồi quy đa thức trong tình huống đơn giản."
prerequisites:
  - "Feature engineering và hồi quy đa thức"
assessment: true
---

# Ôn tập: Hồi quy nhiều biến

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý về nhiều đặc trưng, gradient descent, chuẩn hóa và feature engineering thành một quy trình thống nhất. Bạn sẽ ôn cách biểu diễn mô hình, cải thiện quá trình tối ưu và kiểm tra hiểu biết qua câu hỏi.

## 1. Tổng quan

Hồi quy nhiều biến mở rộng hồi quy tuyến tính bằng cách dùng nhiều đặc trưng để dự đoán một giá trị liên tục. Chẳng hạn, giá nhà có thể phụ thuộc vào diện tích, số phòng và tuổi căn nhà. Mô hình kết hợp các đặc trưng với trọng số riêng, rồi cộng độ lệch để tạo dự đoán.

Trong module, ta lần lượt học cách viết mô hình dưới dạng vector, cập nhật tham số bằng gradient descent, đưa các đặc trưng về thang đo phù hợp và tạo thêm đặc trưng để mô hình biểu diễn quan hệ cong. Bài ôn tập này giúp bạn chọn đúng công cụ cho từng vấn đề và phát hiện những nhầm lẫn thường gặp trước khi chuyển sang phân loại.

## 2. Mục tiêu học tập

- [ ] Giải thích được dự đoán $w \cdot x + b$ khi có nhiều đặc trưng.
- [ ] Nêu được điểm giống và khác giữa gradient descent và phương trình pháp tuyến.
- [ ] So sánh chuẩn hóa theo giá trị lớn nhất, chuẩn hóa trung bình và z-score.
- [ ] Chọn cách tạo đặc trưng và chuẩn hóa phù hợp cho hồi quy đa thức.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại cách biểu diễn dữ liệu, hãy đọc [Nhiều đặc trưng và vector hóa với NumPy](./01-nhieu-dac-trung-va-vector-hoa-voi-numpy.md). Phần cập nhật tham số được trình bày trong [Gradient descent cho hồi quy nhiều biến](./02-gradient-descent-cho-hoi-quy-nhieu-bien.md), còn các cách chuẩn hóa và kiểm tra quá trình học có trong [Chuẩn hóa đặc trưng, kiểm tra hội tụ và chọn learning rate](./03-chuan-hoa-dac-trung-kiem-tra-hoi-tu-va-chon.md).

Bài gần nhất là [Feature engineering và hồi quy đa thức](./04-feature-engineering-va-hoi-quy-da-thuc.md). Bài này giả định bạn đã quen với hàm chi phí và ý tưởng gradient descent từ module hồi quy tuyến tính.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nhiều đặc trưng"] --> B["Vector hóa w·x+b"]
B --> C["Gradient descent"]
C --> D["Chuẩn hóa đặc trưng"]
D --> E["Kiểm tra hội tụ và learning rate"]
D --> F["Feature engineering"]
F --> G["Hồi quy đa thức"]
```

Nhiều đặc trưng cung cấp đầu vào cho một mô hình dự đoán chung. Vector hóa gom các phép nhân và cộng thành phép tính gọn, còn gradient descent điều chỉnh trọng số và độ lệch để giảm hàm chi phí.

Khi các đặc trưng có thang đo rất khác nhau, chuẩn hóa giúp quá trình tối ưu dễ tiến triển hơn. Ta theo dõi hàm chi phí để đánh giá hội tụ và thử learning rate có hệ thống. Cuối cùng, feature engineering tạo thêm biểu diễn như bình phương hoặc căn bậc hai; hồi quy đa thức vẫn là hồi quy tuyến tính theo các trọng số của những đặc trưng đã tạo.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **feature** (đặc trưng) | Một đại lượng đầu vào dùng để dự đoán mục tiêu. | Diện tích nhà là một đặc trưng khi dự đoán giá. |
| **multiple features** (nhiều đặc trưng) | Tập hợp từ hai đặc trưng đầu vào trở lên; mỗi đặc trưng có trọng số tương ứng. | Diện tích, số phòng và tuổi nhà. |
| **dot product** (tích vô hướng) | Tổng các tích từng cặp phần tử tương ứng của hai vector; trong mô hình là $w \cdot x = \sum_j w_jx_j$. | Với hai đặc trưng, cộng $w_1x_1$ và $w_2x_2$. |
| **vectorization** (vector hóa) | Dùng phép toán trên vector hoặc mảng để xử lý nhiều giá trị cùng lúc thay cho vòng lặp tường minh. | `np.dot(w, x) + b` tính phần tuyến tính của dự đoán. |
| **gradient descent** (hạ gradient) | Phương pháp lặp cập nhật tham số theo hướng làm giảm hàm chi phí. | Cập nhật đồng thời vector $w$ và $b$. |
| **normal equation** (phương trình pháp tuyến) | Cách giải trực tiếp nghiệm tối ưu của hồi quy tuyến tính bằng đại số tuyến tính, không lặp cập nhật theo learning rate. | Có thể dùng cho bài toán nhỏ; ma trận lớn khiến phép tính tốn kém. |
| **feature scaling** (điều chỉnh thang đo đặc trưng) | Biến đổi giá trị đặc trưng để các thang đo bớt chênh lệch. | Đưa diện tích và số phòng về miền giá trị dễ tối ưu hơn. |
| **mean normalization** (chuẩn hóa trung bình) | Trừ trung bình đặc trưng, thường kết hợp chia cho khoảng biến thiên để đưa dữ liệu về thang đo cân đối. | Biến đổi dựa trên trung bình và khoảng lớn nhất trừ nhỏ nhất. |
| **z-score normalization** (chuẩn hóa z-score) | Trừ trung bình rồi chia cho độ lệch chuẩn của đặc trưng. | $x'=(x-\mu)/\sigma$. |
| **convergence** (hội tụ) | Trạng thái quá trình tối ưu tiến gần nghiệm ổn định; trong thực hành thường nhận biết qua mức giảm hàm chi phí rất nhỏ. | Đường học gần như phẳng qua nhiều bước. |
| **learning rate** (tốc độ học) | Hệ số quyết định độ lớn mỗi bước cập nhật tham số. | Thử các giá trị theo bội số 3 để dò một khoảng hữu ích. |
| **feature engineering** (thiết kế đặc trưng) | Tạo hoặc biến đổi đặc trưng từ dữ liệu sẵn có để mô hình biểu diễn quan hệ tốt hơn. | Thêm bình phương diện tích. |
| **polynomial regression** (hồi quy đa thức) | Hồi quy dùng các đặc trưng lũy thừa, như bậc hai hoặc bậc ba, để mô tả quan hệ cong. | Dùng $x$ và $x^2$ làm đầu vào tuyến tính theo trọng số. |
| **scikit-learn** | Thư viện Python cung cấp công cụ tiền xử lý và mô hình học máy. | `StandardScaler`, `PolynomialFeatures`, `SGDRegressor`. |

## 6. Ví dụ minh họa

**Câu 4** trong phần kiểm tra hỏi vì sao vector hóa hữu ích. Với vòng lặp, chương trình lần lượt nhân từng cặp trọng số và đặc trưng rồi cộng kết quả. `np.dot(w, x)` biểu diễn cùng phép tính trên mảng; thư viện số có thể thực hiện các phép toán mảng hiệu quả hơn vòng lặp Python tường minh. Cần phân biệt: vector hóa làm cách tính gọn và thường nhanh hơn, nhưng không đổi ý nghĩa toán học của mô hình.

**Câu 7** yêu cầu chọn cách xử lý khi diện tích có thang đo lớn hơn nhiều so với số phòng. Dấu hiệu này gợi ý chuẩn hóa đặc trưng. Nó không có nghĩa cần bỏ đặc trưng diện tích hay thay đổi mục tiêu dự đoán. Có thể chọn chia theo giá trị lớn nhất, chuẩn hóa trung bình hoặc z-score; cách cụ thể tùy dữ liệu và quy trình. Đáp án là phương án B.

**Câu 10** kiểm tra hiểu biết về hồi quy đa thức. Khi thêm $x^2$, mô hình có thể cong theo $x$ nhưng vẫn tuyến tính theo tham số: $f(x)=w_1x+w_2x^2+b$. Vì vậy, đáp án đúng là B; phương án cho rằng mọi quan hệ cong đều cần mô hình phi tuyến theo tham số đã nhầm dạng đặc trưng với dạng tham số.

## 7. Những lỗi thường gặp

- **Đặc trưng** là đầu vào; **trọng số** là tham số mô hình học để điều chỉnh ảnh hưởng của đầu vào. Không nên gọi một giá trị diện tích là trọng số.
- **Vector hóa** là cách tổ chức phép tính trên mảng; nó không phải một thuật toán học riêng và không tự làm mô hình chính xác hơn.
- **Gradient descent** cập nhật lặp lại và phụ thuộc learning rate. **Phương trình pháp tuyến** giải trực tiếp trong hồi quy tuyến tính, nhưng có thể không thực tế với số đặc trưng lớn do chi phí tính toán và lưu trữ ma trận.
- **Chuẩn hóa đặc trưng** không phải chuẩn hóa mục tiêu. Các cách chia giá trị lớn nhất, chuẩn hóa trung bình và z-score có công thức khác nhau; không nên coi chúng là một phép biến đổi duy nhất.
- **Hàm chi phí giảm** thường là dấu hiệu tốt, nhưng nếu nó tăng mạnh hoặc dao động, learning rate có thể quá lớn. Đường gần phẳng cũng cần được diễn giải cùng ngưỡng hội tụ và số bước đã quan sát.
- **Feature engineering** tạo biểu diễn đầu vào mới. Thêm bậc hai hay bậc ba không tự đảm bảo mô hình tốt hơn; đặc trưng mới cần được cân nhắc và chuẩn hóa khi thang đo khác biệt.
- **SGDRegressor** là mô hình hồi quy tối ưu theo stochastic gradient descent trong scikit-learn; `StandardScaler` chuẩn hóa đặc trưng; `PolynomialFeatures` tạo các tổ hợp đa thức. Đây là các công cụ khác vai trò, không thay thế lẫn nhau.

## 8. Câu hỏi ôn tập

### Câu 1

Trong hồi quy nhiều biến, biểu thức dự đoán tổng quát nào phù hợp?

A. $f_{w,b}(x)=w \cdot x+b$ với một trọng số cho mỗi đặc trưng  
B. $f_{w,b}(x)=x_1+x_2+\cdots+x_n$ và không cần tham số  
C. $f_{w,b}(x)=w+b$ bất kể dữ liệu đầu vào  
D. $f_{w,b}(x)=w_1x_1$ dù có nhiều đặc trưng  

**Đáp án:** A. **Giải thích:** Mỗi đặc trưng đóng góp qua trọng số tương ứng, rồi cộng độ lệch $b$. Các lựa chọn khác bỏ qua trọng số riêng hoặc bỏ qua phần lớn đầu vào.

### Câu 2

Tích vô hướng $w \cdot x$ trong mô hình nhiều đặc trưng được tính thế nào?

A. Lấy trung bình các phần tử của $w$ rồi cộng $x$  
B. Nhân từng cặp phần tử tương ứng rồi cộng các tích  
C. Nhân tất cả phần tử trong hai vector thành một số  
D. Trừ vector $x$ khỏi vector $w$ theo từng phần tử  

**Đáp án:** B. **Giải thích:** Tích vô hướng là tổng các tích tương ứng, tức $\sum_j w_jx_j$. Những phép tính còn lại không phải định nghĩa tích vô hướng.

### Câu 3

Đúng hay sai: Vector hóa bằng NumPy thay đổi công thức toán học của hồi quy nhiều biến.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vector hóa biểu diễn phép tính trên mảng và thường tránh vòng lặp Python tường minh; nó không đổi công thức của mô hình.

### Câu 4

Lợi ích thực tế thường gặp của vector hóa so với vòng lặp Python tường minh là gì?

A. Không cần dữ liệu huấn luyện để tính dự đoán  
B. Luôn làm hàm chi phí đạt giá trị nhỏ nhất ngay lập tức  
C. Có thể tận dụng phép toán mảng tối ưu và làm phép tính gọn, nhanh hơn  
D. Tự động loại bỏ đặc trưng không cần thiết khỏi dữ liệu  

**Đáp án:** C. **Giải thích:** NumPy triển khai phép toán mảng hiệu quả và mã thường ngắn gọn hơn. Vector hóa không tự tối ưu mô hình hay chọn đặc trưng.

### Câu 5

Với hồi quy nhiều biến, gradient descent thường cập nhật những tham số nào?

A. Chỉ các giá trị đầu vào $x$  
B. Chỉ độ lệch $b$, giữ nguyên mọi trọng số  
C. Chỉ trọng số lớn nhất trong vector $w$  
D. Vector trọng số $w$ và độ lệch $b$ theo gradient của hàm chi phí  

**Đáp án:** D. **Giải thích:** Mỗi bước cập nhật các trọng số cùng độ lệch để giảm hàm chi phí. Đầu vào không phải tham số mà mô hình học.

### Câu 6

Đúng hay sai: Phương trình pháp tuyến là một cách giải trực tiếp cho hồi quy tuyến tính và không cần chọn learning rate cho các bước cập nhật lặp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phương trình pháp tuyến tính nghiệm trực tiếp thay vì thực hiện chuỗi bước gradient descent. Nó vẫn có giới hạn về chi phí tính toán và kích thước bài toán.

### Câu 7

Giả sử một mô hình dùng diện tích nhà và số phòng, nhưng diện tích có giá trị lớn hơn nhiều về thang đo. Hướng xử lý phù hợp là gì?

A. Xóa mọi đặc trưng có giá trị lớn  
B. Chuẩn hóa các đặc trưng để giảm chênh lệch thang đo  
C. Đổi bài toán hồi quy thành phân loại  
D. Đặt mọi trọng số bằng không trước mỗi bước học  

**Đáp án:** B. **Giải thích:** Thang đo chênh lệch có thể làm gradient descent tiến chậm hoặc khó chọn learning rate. Chuẩn hóa giúp cân bằng thang đo mà không cần bỏ đặc trưng.

### Câu 8

Cách biến đổi nào mô tả đúng z-score normalization?

A. Chia mọi giá trị cho số lượng đặc trưng  
B. Cộng độ lệch chuẩn vào từng giá trị  
C. Trừ trung bình rồi chia cho độ lệch chuẩn  
D. Trừ giá trị nhỏ nhất rồi nhân với trung bình  

**Đáp án:** C. **Giải thích:** Z-score dùng $x'=(x-\mu)/\sigma$. Các lựa chọn khác không dùng đúng cả trung bình và độ lệch chuẩn.

### Câu 9

Khi thử learning rate theo bội số 3, mục đích gần nhất là gì?

A. Dò có hệ thống các tốc độ học cách nhau theo tỷ lệ để tìm vùng hoạt động tốt  
B. Bảo đảm mọi mô hình hội tụ sau đúng ba bước  
C. Buộc hàm chi phí giảm đúng một phần ba ở mỗi bước  
D. Thay thế việc theo dõi hàm chi phí bằng phép tính trung bình  

**Đáp án:** A. **Giải thích:** Thử theo bội số 3 là cách tìm kiếm theo tỷ lệ, quan sát hành vi học để nhận biết tốc độ quá nhỏ hoặc quá lớn. Nó không bảo đảm một số bước hay mức giảm cố định.

### Câu 10

Đúng hay sai: Hồi quy đa thức có thể dùng đặc trưng $x$ và $x^2$ để biểu diễn quan hệ cong, dù mô hình vẫn tuyến tính theo các trọng số.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đặc trưng được biến đổi thành $x$ và $x^2$, sau đó kết hợp tuyến tính theo trọng số. Quan hệ với đầu vào ban đầu có thể cong.

### Câu 11

Giả sử quan hệ giữa một đặc trưng $x$ và mục tiêu có dạng cong. Bạn muốn tạo đặc trưng bậc hai bằng scikit-learn. Công cụ nào phù hợp nhất?

A. `StandardScaler` vì nó tạo lũy thừa của đầu vào  
B. `SGDRegressor` vì nó tự sinh mọi đặc trưng bậc cao  
C. `np.dot` vì phép tích vô hướng luôn thêm đặc trưng bậc hai  
D. `PolynomialFeatures` vì nó tạo các đặc trưng đa thức  

**Đáp án:** D. **Giải thích:** `PolynomialFeatures` tạo đặc trưng như $x^2$; `StandardScaler` điều chỉnh thang đo và `SGDRegressor` là mô hình hồi quy.

### Câu 12

Giả sử sau khi thêm đặc trưng bậc ba, các cột đầu vào có thang đo rất khác nhau. Cách làm nào hợp lý?

A. Bỏ qua thang đo vì bậc cao luôn giúp gradient descent hội tụ  
B. Cân nhắc chuẩn hóa các đặc trưng trước khi huấn luyện  
C. Thay tất cả giá trị đặc trưng bằng cùng một hằng số  
D. Chỉ cập nhật độ lệch và không cập nhật trọng số  

**Đáp án:** B. **Giải thích:** Lũy thừa có thể tạo cột với thang đo khác biệt. Chuẩn hóa giúp tối ưu thuận lợi hơn; nó không bảo đảm hội tụ trong mọi hoàn cảnh.

### Câu 13

Đúng hay sai: Nếu hàm chi phí tăng mạnh hoặc dao động khi chạy gradient descent, learning rate có thể đang quá lớn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bước cập nhật quá lớn có thể vượt qua vùng tối ưu và làm chi phí dao động hoặc tăng. Cần theo dõi đường học và cân nhắc giảm learning rate.

### Câu 14

Nêu một điểm khác nhau giữa gradient descent và phương trình pháp tuyến, cùng một giới hạn của phương trình pháp tuyến.

**Đáp án:** Gradient descent cập nhật tham số lặp lại theo gradient và cần chọn learning rate; phương trình pháp tuyến giải trực tiếp nghiệm hồi quy tuyến tính. Phương trình pháp tuyến có thể tốn kém về tính toán hoặc bộ nhớ khi số đặc trưng lớn.

### Câu 15

Ghép đúng vai trò của `StandardScaler`, `PolynomialFeatures` và `SGDRegressor` trong một quy trình hồi quy đa thức.

A. `StandardScaler` tạo đặc trưng bậc hai; `PolynomialFeatures` dự đoán; `SGDRegressor` chỉ vẽ biểu đồ  
B. `StandardScaler` chuẩn hóa đặc trưng; `PolynomialFeatures` tạo đặc trưng đa thức; `SGDRegressor` học mô hình hồi quy  
C. `StandardScaler` cập nhật trọng số; `PolynomialFeatures` tính hàm chi phí; `SGDRegressor` đổi nhãn thành vector  
D. Cả ba đều chỉ có nhiệm vụ điều chỉnh learning rate  

**Đáp án:** B. **Giải thích:** Ba công cụ lần lượt đảm nhiệm chuẩn hóa, tạo đặc trưng và huấn luyện hồi quy bằng SGD. Các phương án khác gán sai vai trò.

## 9. Tóm tắt kiến thức

- Mô hình nhiều đặc trưng dự đoán bằng $w \cdot x+b$, trong đó mỗi đặc trưng có trọng số tương ứng.
- Vector hóa với NumPy giúp biểu diễn phép tính gọn và thường nhanh hơn vòng lặp Python tường minh.
- Gradient descent cập nhật vector $w$ và $b$ lặp lại; phương trình pháp tuyến giải trực tiếp nhưng có giới hạn khi bài toán lớn.
- Khác biệt thang đo có thể cản trở tối ưu; có thể dùng chia giá trị lớn nhất, chuẩn hóa trung bình hoặc z-score.
- Theo dõi hàm chi phí để đánh giá hội tụ và thử learning rate theo bội số 3 một cách có hệ thống.
- Feature engineering tạo đặc trưng như bậc hai, bậc ba hoặc căn bậc hai; đặc trưng mới có thể cần chuẩn hóa.
- `PolynomialFeatures`, `StandardScaler` và `SGDRegressor` lần lượt hỗ trợ tạo đặc trưng, chuẩn hóa và huấn luyện hồi quy.

## 10. Bài học tiếp theo

Tiếp theo là [Hồi quy logistic và đường biên quyết định](../04-phan-loai/01-hoi-quy-logistic-va-duong-bien-quyet-dinh.md). Bài đó chuyển từ dự đoán một giá trị liên tục sang phân loại nhãn bằng hồi quy logistic.
