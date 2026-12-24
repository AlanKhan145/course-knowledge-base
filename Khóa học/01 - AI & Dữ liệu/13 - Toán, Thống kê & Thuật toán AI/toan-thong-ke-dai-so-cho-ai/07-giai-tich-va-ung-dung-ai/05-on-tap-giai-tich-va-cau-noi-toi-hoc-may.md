---
id: "mathai--32"
title: "Ôn tập: Giải tích và cầu nối tới học máy"
description: "Hệ thống hóa đạo hàm, tích phân và tối ưu hóa để giải thích cách mô hình học máy tìm tham số phù hợp."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["giai-tich", "dao-ham", "toi-uu-hoa", "hoc-may"]
objectives:
  - "Giải thích vai trò của giới hạn, đạo hàm và tích phân trong mô hình hóa."
  - "So sánh đạo hàm của hàm một biến với gradient của hàm nhiều biến."
  - "Mô tả cách gradient descent cập nhật tham số để giảm hàm mất mát."
  - "Vận dụng quy tắc đạo hàm và tích phân cơ bản trong bài toán tối ưu."
prerequisites:
  - "Gradient descent và liên hệ với học máy"
assessment: true
---

# Ôn tập: Giải tích và cầu nối tới học máy

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý về hàm, giới hạn, đạo hàm, tích phân và tối ưu hóa với cách mô hình học máy điều chỉnh tham số. Nắm được mối nối này giúp đọc công thức mô hình và hiểu vì sao một thuật toán cập nhật tham số theo hướng nhất định.

## 1. Tổng quan

Module 7 đi từ phép toán ma trận đến giải tích và học máy. Các phép toán đại số tuyến tính mô tả dữ liệu và tham số dưới dạng vector, ma trận; giải tích mô tả cách đầu ra thay đổi khi đầu vào hoặc tham số thay đổi. Đạo hàm đo tốc độ thay đổi cục bộ, còn tích phân cộng dồn những đóng góp liên tục. Khi ghép với hàm mất mát, đạo hàm tạo cơ sở cho tối ưu hóa.

Bài ôn tập này gom các ý thành một bản đồ và kiểm tra khả năng chọn công cụ phù hợp. Trọng tâm không phải học thêm một thuật toán mới, mà là giải thích được chuỗi: biểu diễn dữ liệu, tính sai số, đo độ dốc, cập nhật tham số, rồi đánh giá kết quả.

## 2. Mục tiêu học tập

- [ ] Giải thích giới hạn, đạo hàm và tích phân bằng ngôn ngữ trực giác.
- [ ] Phân biệt đạo hàm, gradient và hàm mất mát.
- [ ] Tính đạo hàm đơn giản và diễn giải dấu của nó.
- [ ] Mô tả ảnh hưởng của tốc độ học trong gradient descent.

## 3. Kiến thức cần chuẩn bị

Nên ôn lại [Phép toán ma trận và định thức qua các dạng bài tổng hợp](./01-phep-toan-ma-tran-va-dinh-thuc-qua-cac-dang-bai.md), [Hàm, giới hạn và đạo hàm](./02-ham-gioi-han-va-dao-ham.md), và [Tích phân và kỳ vọng liên tục](./03-tich-phan-va-ky-vong-lien-tuc.md). Bài gần nhất là [Gradient descent và liên hệ với học máy](./04-gradient-descent-va-lien-he-voi-hoc-may.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu và vector"] --> B["Hàm mô hình"]
B --> C["Hàm mất mát"]
C --> D["Đạo hàm hoặc gradient"]
D --> E["Cập nhật tham số"]
E --> C
B --> F["Tích phân"]
F --> G["Kỳ vọng liên tục"]
```

Vector và ma trận giúp gom nhiều đặc trưng và tham số vào một biểu thức. Hàm mô hình biến đầu vào thành dự đoán, còn hàm mất mát đo mức sai khác giữa dự đoán và mục tiêu. Đạo hàm hoặc gradient cho biết hướng làm hàm mất mát tăng nhanh; thuật toán thường bước ngược hướng đó. Tích phân có vai trò cộng dồn trên miền liên tục và liên hệ với kỳ vọng của biến liên tục.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **function** (hàm số) | Quy tắc gán mỗi đầu vào hợp lệ một đầu ra. | $f(x)=x^2$ gán $x=3$ thành $9$. |
| **limit** (giới hạn) | Giá trị mà đầu ra tiến gần tới khi đầu vào tiến gần một điểm. | Khi $x$ tiến tới $2$, $x^2$ tiến tới $4$. |
| **derivative** (đạo hàm) | Tốc độ thay đổi tức thời của hàm theo một biến; cũng là độ dốc tiếp tuyến. | Với $f(x)=x^2$, $f'(x)=2x$. |
| **integral** (tích phân) | Phép cộng dồn liên tục; tích phân xác định thường biểu diễn diện tích có dấu dưới đồ thị. | $int_0^1 x,dx=1/2$. |
| **continuous random variable** (biến ngẫu nhiên liên tục) | Biến có thể nhận giá trị trên một khoảng; xác suất được mô tả bằng mật độ và tính trên khoảng bằng tích phân. | Tuổi thọ được mô hình hóa trên miền thời gian. |
| **expected value** (kỳ vọng) | Giá trị trung bình theo phân phối xác suất; với biến liên tục là tích phân của giá trị nhân mật độ. | Kỳ vọng là trung tâm dài hạn của phân phối. |
| **loss function** (hàm mất mát) | Hàm lượng hóa mức sai khác giữa dự đoán và mục tiêu, tùy theo tham số mô hình. | Bình phương sai số cho một dự đoán. |
| **gradient** (gradient, vector gradient) | Vector các đạo hàm riêng, chỉ hướng tăng nhanh nhất của hàm nhiều biến. | Với $L(a,b)$, gradient gồm $partial L/partial a$ và $partial L/partial b$. |
| **learning rate** (tốc độ học) | Độ lớn bước cập nhật tham số trong mỗi lần tối ưu. | Bước quá lớn có thể vượt qua vùng cực tiểu. |
| **gradient descent** (hạ gradient) | Phương pháp lặp cập nhật tham số ngược hướng gradient để giảm hàm mục tiêu. | Với tham số $p$, cập nhật theo $p := p - η grad L(p)$. |
| **parameter** (tham số) | Đại lượng trong mô hình được điều chỉnh để mô hình phù hợp dữ liệu. | Hệ số góc trong mô hình tuyến tính. |
| **optimization** (tối ưu hóa) | Tìm giá trị biến quyết định làm hàm mục tiêu nhỏ nhất hoặc lớn nhất. | Giảm hàm mất mát bằng cách chọn tham số. |

## 6. Ví dụ minh họa

**Ví dụ minh họa: đạo hàm và hướng cập nhật.** Giả sử hàm mất mát theo một tham số là $L(\theta)=(\theta-3)^2$. Đạo hàm là $L'(\theta)=2(\theta-3)$. Tại $\theta=1$, đạo hàm bằng $-4$, nên đi ngược hướng gradient tức tăng $\theta$ sẽ làm mất mát giảm cục bộ. Chọn phương án cho rằng phải giảm $\theta$ là sai vì nó đi cùng chiều độ dốc. Chọn một tốc độ học quá lớn cũng có thể làm bước nhảy vượt qua điểm tối thiểu $\theta=3$.

**Ví dụ minh họa: kỳ vọng liên tục.** Giả sử mật độ $f(x)$ mô tả một biến liên tục trên miền $[a,b]$. Xác suất biến nằm trong khoảng $[c,d]$ được tính bằng tích phân mật độ trên khoảng đó; kỳ vọng được tính bằng tích phân của $x f(x)$ trên toàn miền. Không lấy mật độ tại một điểm làm xác suất đúng tại điểm đó; với phân phối liên tục, xác suất tại một điểm bằng không.

**Ví dụ minh họa: vai trò tích phân và đạo hàm.** Đạo hàm trả lời “đầu ra đổi nhanh thế nào ngay lúc này”, còn tích phân cộng dồn giá trị trên một khoảng. Vì vậy, nếu hỏi độ dốc tại một tham số, dùng đạo hàm; nếu hỏi tổng xác suất trên một khoảng liên tục, dùng tích phân. Đổi hai công cụ sẽ trả lời một đại lượng khác.

## 7. Những lỗi thường gặp

- **Đạo hàm và giá trị hàm:** $f(x)$ là đầu ra, còn $f'(x)$ là tốc độ thay đổi; chúng không cùng ý nghĩa.
- **Đạo hàm và gradient:** đạo hàm thường nói về một biến; gradient gom đạo hàm riêng của nhiều biến thành vector.
- **Gradient và hướng giảm:** gradient chỉ hướng tăng nhanh nhất. Muốn giảm hàm, cập nhật ngược hướng gradient.
- **Tích phân và diện tích hình học:** tích phân xác định là diện tích có dấu; phần đồ thị dưới trục hoành đóng góp âm.
- **Mật độ và xác suất:** mật độ không phải xác suất tại một điểm; xác suất trên khoảng là tích phân mật độ.
- **Tốc độ học nhỏ và lớn:** bước nhỏ có thể tiến chậm; bước lớn có thể dao động hoặc không hội tụ.
- **Giảm mất mát huấn luyện và chất lượng tổng quát:** mất mát thấp trên dữ liệu dùng để học không tự đảm bảo dự đoán tốt trên dữ liệu mới.

## 8. Câu hỏi ôn tập

### Câu 1

Với $f(x)=x^2$, đạo hàm $f'(x)$ biểu diễn điều gì?

A. Tốc độ thay đổi tức thời của $f$ theo $x$.  
B. Giá trị lớn nhất của $f$ trên mọi số thực.  
C. Diện tích dưới đồ thị trên toàn trục số.  
D. Xác suất để $x$ nhận một giá trị cụ thể.  

**Đáp án:** A. **Giải thích:** Đạo hàm là tốc độ thay đổi tức thời; các lựa chọn còn lại mô tả cực đại, tích phân và xác suất.

### Câu 2

Một hàm nhiều tham số có gradient khác không tại một điểm. Phát biểu nào đúng?

A. Hàm chắc chắn đạt giá trị nhỏ nhất tại điểm đó.  
B. Gradient chỉ hướng tăng nhanh nhất cục bộ.  
C. Mọi tham số đều phải giảm cùng một lượng.  
D. Hàm không thể có đạo hàm tại điểm đó.  

**Đáp án:** B. **Giải thích:** Gradient chỉ hướng tăng nhanh nhất; cực tiểu trơn bên trong thường có gradient bằng không, và mỗi thành phần có thể khác nhau.

### Câu 3

Trong gradient descent, quy tắc cập nhật nào phù hợp?

A. Cộng gradient vào tham số để giảm hàm mục tiêu.  
B. Chia tham số cho tốc độ học ở mỗi bước.  
C. Trừ tốc độ học nhân gradient khỏi tham số.  
D. Đặt mọi tham số bằng không sau mỗi bước.  

**Đáp án:** C. **Giải thích:** Quy tắc chuẩn là $\theta\leftarrow\theta-\eta\nabla L(\theta)$; các quy tắc kia không biểu diễn bước ngược gradient.

### Câu 4

Nếu tốc độ học quá lớn, điều gì có thể xảy ra?

A. Mô hình tự động tránh mọi cực tiểu địa phương.  
B. Gradient trở thành tích phân của hàm mất mát.  
C. Mọi tham số đều được xác định chính xác ngay.  
D. Các bước cập nhật vượt quá vùng tối ưu và gây dao động.  

**Đáp án:** D. **Giải thích:** Bước quá lớn có thể vượt qua điểm tối ưu hoặc làm mất mát dao động thay vì giảm ổn định.

### Câu 5

Với biến ngẫu nhiên liên tục có mật độ $f(x)$, xác suất nằm trong khoảng $[a,b]$ được tính thế nào?

A. Bằng $f(a)+f(b)$.  
B. Bằng tích phân mật độ từ $a$ đến $b$.  
C. Bằng đạo hàm của mật độ tại $a$.  
D. Luôn bằng độ dài khoảng $b-a$.  

**Đáp án:** B. **Giải thích:** Xác suất trên khoảng là $\int_a^b f(x)\,dx$; chỉ khi mật độ đặc biệt phù hợp mới bằng độ dài khoảng.

### Câu 6

Phát biểu nào đúng về xác suất tại một điểm của biến ngẫu nhiên liên tục?

A. Luôn bằng một nửa mật độ tại điểm đó.  
B. Bằng diện tích dưới toàn bộ đồ thị mật độ.  
C. Bằng không, dù mật độ tại điểm có thể dương.  
D. Bằng đạo hàm của hàm phân phối tại điểm.  

**Đáp án:** C. **Giải thích:** Với biến liên tục, một điểm đơn lẻ có xác suất bằng không; mật độ dùng để tính xác suất trên khoảng.

### Câu 7

Tích phân xác định của một hàm trên khoảng thường có cách hiểu nào?

A. Tổng cộng dồn liên tục, tương ứng diện tích có dấu.  
B. Độ dốc tiếp tuyến tại đầu mút bên trái.  
C. Giá trị lớn nhất của hàm trong khoảng.  
D. Số nghiệm của phương trình hàm bằng không.  

**Đáp án:** A. **Giải thích:** Tích phân xác định cộng dồn giá trị; phần dưới trục hoành mang dấu âm.

### Câu 8

(Chọn nhiều) Những phát biểu nào mô tả đúng mối liên hệ giữa mô hình và tối ưu hóa?

A. Hàm mất mát đo sai khác theo một tiêu chí đã chọn.  
B. Tham số là đầu vào dữ liệu bắt buộc phải quan sát trực tiếp.  
C. Gradient có thể dùng để điều chỉnh tham số nhằm giảm mất mát.  
D. Tích phân luôn thay thế được phép tính gradient.  

**Đáp án:** A, C. **Giải thích:** Hàm mất mát lượng hóa sai số và gradient hướng dẫn cập nhật; tham số được học, còn tích phân không thay thế gradient nói chung.

### Câu 9

Đúng hay sai: Nếu đạo hàm của hàm một biến tại một điểm âm, đồ thị đang giảm theo chiều tăng của biến tại điểm đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đạo hàm âm nghĩa là thay đổi nhỏ theo chiều tăng của biến làm giá trị hàm giảm cục bộ.

### Câu 10

Đúng hay sai: Gradient descent luôn tìm được cực tiểu toàn cục của mọi hàm mất mát.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bảo đảm phụ thuộc hình dạng hàm, điều kiện tối ưu và cách chọn bước; thuật toán không bảo đảm cực tiểu toàn cục trong mọi trường hợp.

### Câu 11

Giả sử một mô hình có hai tham số. Nêu ngắn gọn ý nghĩa của hai thành phần trong gradient của hàm mất mát.

**Đáp án:** Mỗi thành phần là đạo hàm riêng theo một tham số, cho biết mất mát thay đổi cục bộ thế nào khi chỉ tham số đó thay đổi.

### Câu 12

Giả sử các bước cập nhật làm hàm mất mát tăng liên tục. Nêu hai nguyên nhân có thể và một hướng điều chỉnh.

**Đáp án:** Có thể cập nhật sai dấu gradient hoặc tốc độ học quá lớn. Kiểm tra lại dấu cập nhật và thử giảm tốc độ học.

### Câu 13

Phân biệt ngắn gọn giới hạn và đạo hàm.

**Đáp án:** Giới hạn mô tả giá trị hàm tiến gần tới đâu khi đầu vào tiến gần một điểm; đạo hàm dùng giới hạn của tỉ số biến thiên để đo tốc độ thay đổi tức thời.

## 9. Tóm tắt kiến thức

- Hàm số ánh xạ đầu vào thành đầu ra; giới hạn mô tả hành vi khi đầu vào tiến sát một điểm.
- Đạo hàm đo tốc độ thay đổi tức thời; gradient mở rộng ý này cho nhiều tham số.
- Tích phân cộng dồn liên tục và giúp tính xác suất, kỳ vọng trong trường hợp liên tục.
- Hàm mất mát lượng hóa sai khác giữa dự đoán và mục tiêu.
- Gradient descent cập nhật tham số ngược hướng gradient; tốc độ học quyết định độ lớn bước.
- Tối ưu hóa có giới hạn thực tế: kết quả phụ thuộc hàm mục tiêu, dữ liệu và cách chọn tham số cập nhật.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là học hồi quy và tối ưu hóa cho học máy, sau đó thực hành các phép tính bằng Python hoặc thư viện số.
