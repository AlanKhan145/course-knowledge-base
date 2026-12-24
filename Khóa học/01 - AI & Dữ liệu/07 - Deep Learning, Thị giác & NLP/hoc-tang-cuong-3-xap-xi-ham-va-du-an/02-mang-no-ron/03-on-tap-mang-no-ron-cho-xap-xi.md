---
id: "rl3--08"
title: "Ôn tập: Mạng nơ-ron cho xấp xỉ"
description: "Hệ thống hóa cách mạng nơ-ron tạo đặc trưng và biểu diễn hàm giá trị, đồng thời giúp người học giải thích quy trình lan truyền ngược và chọn kiến trúc phù hợp."
order: 3
duration: 25
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "neural-networks", "backpropagation"]
objectives:
  - "Giải thích cách mạng truyền thẳng biến đổi đầu vào thành đặc trưng phi tuyến."
  - "So sánh mạng nơ-ron với mã hóa lưới về đặc trưng và khả năng thích nghi."
  - "Mô tả được quan hệ giữa hàm mất mát, gradient descent và lan truyền ngược."
  - "Phân tích lựa chọn kiến trúc và vai trò của mạng trong tác nhân học tăng cường."
prerequisites:
  - "Huấn luyện mạng nơ-ron: lan truyền ngược và tối ưu"
assessment: true
---

# Ôn tập: Mạng nơ-ron cho xấp xỉ

> [!SUMMARY] Tóm tắt nhanh
> Mạng nơ-ron biến trạng thái thành các đặc trưng có thể học, rồi dùng chúng để xấp xỉ hàm giá trị hoặc thành phần khác của tác nhân. Bài này nối kiến trúc truyền thẳng với quá trình tối ưu, giúp bạn nhận ra điều gì được học và vì sao chọn kiến trúc lại quan trọng.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module đi từ cấu trúc mạng nơ-ron đến cách huấn luyện mạng. Mạng gồm các lớp nút nối tiếp nhau; mỗi nút tính tổng có trọng số, áp dụng hàm kích hoạt rồi chuyển kết quả đi tiếp. Các phép biến đổi phi tuyến qua nhiều lớp tạo ra biểu diễn mới cho đầu vào. Trong học tăng cường, biểu diễn đó có thể hỗ trợ xấp xỉ hàm giá trị.

Khi huấn luyện, ta đo độ lệch giữa dự đoán và mục tiêu bằng hàm mất mát. Gradient descent điều chỉnh trọng số để giảm mất mát; lan truyền ngược tính gradient hiệu quả từ đầu ra về các lớp trước. Bài ôn tập gom các mắt xích này, đồng thời nhấn mạnh sự khác nhau giữa đặc trưng cố định của mã hóa lưới và đặc trưng có thể đổi theo dữ liệu của mạng nơ-ron.

## 2. Mục tiêu học tập — danh sách

- [ ] Giải thích được phép biến đổi tại một nút và vai trò của hàm kích hoạt.
- [ ] So sánh được đặc trưng do mạng nơ-ron và mã hóa lưới tạo ra.
- [ ] Mô tả được quan hệ giữa hàm mất mát, gradient descent và lan truyền ngược.
- [ ] Phân tích được lợi ích, giới hạn khi chọn độ sâu và số nút của mạng.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Mạng nơ-ron để xấp xỉ hàm giá trị](./01-mang-no-ron-de-xap-xi-ham-gia-tri.md): cấu trúc mạng và cách tạo biểu diễn cho trạng thái.
- [Huấn luyện mạng nơ-ron: lan truyền ngược và tối ưu](./02-huan-luyen-mang-no-ron-lan-truyen-nguoc-va-toi-uu.md): hàm mất mát, gradient và cập nhật tham số. Đây cũng là bài trước.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Trạng thái đầu vào"] --> B["Lớp và trọng số"]
B --> C["Hàm kích hoạt"]
C --> D["Đặc trưng phi tuyến"]
D --> E["Xấp xỉ hàm giá trị"]
E --> F["Dự đoán"]
F --> G["Hàm mất mát"]
G --> H["Lan truyền ngược"]
H --> B
```

Trạng thái được biểu diễn thành vector số trước khi đi vào mạng. Trọng số kết hợp các đầu vào, còn hàm kích hoạt tạo khả năng biểu diễn phi tuyến. Các lớp sau tổ hợp đặc trưng trước đó thành biểu diễn phức tạp hơn. Khi dự đoán chưa khớp mục tiêu, mất mát tạo tín hiệu để lan truyền ngược và điều chỉnh trọng số.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Neural network** (mạng nơ-ron) | Mô hình gồm các nút tính toán nối qua nhiều lớp; học biến đổi dữ liệu, kể cả quan hệ phi tuyến. | Nhận trạng thái rồi dự đoán giá trị. |
| **Feed-forward neural network** (mạng truyền thẳng) | Mạng trong đó thông tin đi từ đầu vào qua lớp ẩn đến đầu ra, không quay về lớp trước. | Vector trạng thái đi qua hai lớp để tạo dự đoán. |
| **Neuron** (nơ-ron/nút) | Đơn vị nhận đầu vào, kết hợp chúng bằng trọng số và tính đầu ra. | Nút nhận hai đặc trưng và cộng có trọng số. |
| **Weight** (trọng số) | Tham số điều chỉnh mức đóng góp của một đầu vào vào phép tính của nút. | Trọng số lớn làm một đầu vào ảnh hưởng nhiều hơn. |
| **Activation function** (hàm kích hoạt) | Hàm biến đổi tổng đầu vào của nút; tính phi tuyến cho phép mạng học quan hệ phi tuyến. | ReLU giữ phần dương và đưa phần âm về không. |
| **Sigmoid** (hàm logistic) | Hàm kích hoạt có đầu ra trong khoảng từ 0 đến 1. | Có thể biến một giá trị thực thành mức nằm giữa 0 và 1. |
| **ReLU** (đơn vị tuyến tính chỉnh lưu) | Hàm trả về đầu vào nếu đầu vào dương, nếu không trả về 0. | ReLU(-2) = 0; ReLU(3) = 3. |
| **Tanh** (hàm tang hyperbolic) | Hàm kích hoạt có đầu ra trong khoảng từ -1 đến 1. | Đầu ra gần 0 với đầu vào gần 0. |
| **Threshold unit** (đơn vị ngưỡng) | Đơn vị trả 1 khi đầu vào vượt ngưỡng, và trả 0 nếu không vượt. | Ngưỡng 0: đầu vào dương cho đầu ra 1. |
| **Input vector** (vector đầu vào) | Dãy số biểu diễn các đặc trưng đầu vào của một ví dụ hoặc trạng thái. | Trạng thái có hai tọa độ có thể viết thành vector. |
| **Weight matrix** (ma trận trọng số) | Ma trận chứa trọng số kết nối giữa các nút của hai lớp. | Một lớp nhận vector rồi nhân với ma trận trọng số. |
| **Hidden layer** (lớp ẩn) | Lớp nằm giữa đầu vào và đầu ra, thực hiện các phép biến đổi trung gian. | Lớp tạo đặc trưng trước khi dự đoán giá trị. |
| **Output layer** (lớp đầu ra) | Lớp cuối tạo dự đoán hoặc kết quả mà mạng cần xuất ra. | Một nút đầu ra biểu diễn giá trị trạng thái. |
| **Feature** (đặc trưng) | Giá trị đầu ra của nút hoặc một thành phần biểu diễn mới, dùng để mô tả đầu vào. | Một nút phản ứng với một vùng trạng thái nhất định. |
| **Representation** (biểu diễn) | Mã số hóa đầu vào mà mạng tạo ra để phục vụ dự đoán hoặc quyết định. | Các đầu ra lớp ẩn là biểu diễn mới của trạng thái. |
| **Function approximation** (xấp xỉ hàm) | Dùng mô hình có tham số để ước lượng một hàm mục tiêu từ đầu vào. | Mạng ước lượng giá trị của trạng thái. |
| **Receptive field** (trường tiếp nhận) | Tập trạng thái mà tại đó một đặc trưng có mức kích hoạt đáng kể. | Một nút có thể phản ứng với vùng hành lang trong không gian trạng thái. |
| **Grid coding** (mã hóa lưới) | Cách tạo đặc trưng bằng các ô và lớp lưới được đặt trước; đặc trưng không tự đổi trong lúc học. | Trạng thái thuộc ô nào thì ô đó được kích hoạt. |
| **Depth** (độ sâu) | Thường được mô tả bằng số lớp ẩn của mạng. | Thêm lớp ẩn làm tăng số bước biến đổi biểu diễn. |
| **Bottleneck layer** (lớp cổ chai) | Lớp có ít nút hơn lớp trước, buộc biểu diễn tập trung vào thông tin được giữ lại. | Lớp hẹp nén đặc trưng trước đầu ra. |
| **Loss function** (hàm mất mát) | Hàm đo mức sai lệch giữa dự đoán và mục tiêu huấn luyện. | Sai số bình phương đo chênh lệch giữa dự đoán và giá trị mục tiêu. |
| **Gradient descent** (hạ gradient) | Phương pháp cập nhật tham số theo hướng ngược gradient để giảm hàm mất mát. | Trọng số được dịch theo hướng làm dự đoán bớt sai. |
| **Backpropagation** (lan truyền ngược) | Cách tính gradient của mất mát đối với tham số bằng cách truyền tín hiệu lỗi từ đầu ra ngược qua các lớp. | Gradient ở lớp trước được suy ra từ gradient lớp sau. |
| **Initialization** (khởi tạo) | Cách chọn giá trị ban đầu cho trọng số trước khi tối ưu. | Khởi tạo ngẫu nhiên nhỏ để các nút không bắt đầu giống hệt nhau. |
| **Stochastic Gradient Descent** (SGD, hạ gradient ngẫu nhiên) | Biến thể cập nhật theo từng mẫu hoặc nhóm mẫu nhỏ thay vì toàn bộ dữ liệu mỗi bước. | Mỗi bước dùng một phần dữ liệu để ước lượng gradient. |
| **Momentum** (động lượng) | Thành phần tích lũy một phần các gradient trước đó để điều chỉnh bước cập nhật. | Gradient liên tiếp cùng hướng có thể làm bước tiến nhanh hơn. |
| **Step size adaptation** (thích nghi kích thước bước) | Điều chỉnh kích thước bước riêng theo từng tham số dựa trên thống kê học được. | Một trọng số có thể nhận bước nhỏ hơn trọng số khác. |
| **Policy** (chính sách) | Quy tắc quyết định hành động dựa trên trạng thái. | Chính sách chọn hành động cho tác nhân tại trạng thái hiện tại. |
| **Value function** (hàm giá trị) | Hàm ước lượng phần thưởng tích lũy kỳ vọng trong tương lai. | Mạng nhận trạng thái và dự đoán giá trị của nó. |
| **Model** (mô hình môi trường) | Thành phần mô tả hoặc dự đoán cách môi trường chuyển trạng thái và sinh phần thưởng. | Mô hình dự đoán trạng thái kế tiếp sau một hành động. |
| **Deep learning** (học sâu) | Họ phương pháp học biểu diễn qua nhiều lớp biến đổi. | Các lớp có thể tạo đặc trưng ngày càng trừu tượng. |
| **Deep reinforcement learning** (học tăng cường sâu) | Kết hợp học tăng cường với mô hình học sâu để biểu diễn chính sách, hàm giá trị hoặc mô hình. | Mạng sâu có thể xấp xỉ hàm giá trị của tác nhân. |
| **Overfitting** (quá khớp) | Tình trạng mô hình khớp quá sát dữ liệu huấn luyện và tổng quát kém với tình huống mới. | Mạng quá phức tạp có thể dự đoán kém ở trạng thái chưa gặp. |

## 6. Ví dụ minh họa

**Câu 5 — tính đầu ra một lớp:** đầu vào là $[1, 2]$, ma trận trọng số là $\begin{bmatrix}0.5 & 0.1 \\ 0.4 & 0.6\end{bmatrix}$. Theo quy ước nhân hàng với ma trận, thành phần thứ nhất là $1(0.5)+2(0.4)=1.3$; thành phần thứ hai là $1(0.1)+2(0.6)=1.3$. Vì cả hai đều dương, ReLU không đổi chúng. Kết quả là $[1.3, 1.3]$. Không chọn $[1.3,1.7]$, vì thành phần thứ hai của tích ma trận đã bị cộng sai.

**Câu 8 — hiểu lan truyền ngược:** bắt đầu từ sai số ở đầu ra, dùng quy tắc dây chuyền để tính ảnh hưởng của từng tham số qua các lớp. Sau đó gradient descent cập nhật tham số theo hướng ngược gradient. Không nên đồng nhất lan truyền ngược với toàn bộ quá trình tối ưu: nó tính gradient, còn gradient descent dùng gradient để cập nhật.

**Câu 10 — chiều sâu và độ rộng:** một lớp ẩn đủ lớn có thể xấp xỉ rộng một lớp hàm liên tục theo định lý xấp xỉ phổ quát, nhưng điều đó không nói rằng một lớp luôn hiệu quả nhất. Nhiều lớp có thể biểu diễn các phép kết hợp đặc trưng theo tầng gọn hơn; tuy nhiên, tăng độ sâu cũng làm kiến trúc phức tạp hơn và cần chọn cẩn thận.

## 7. Những lỗi thường gặp

- **Lan truyền thẳng** tính dự đoán từ đầu vào ra đầu ra; **lan truyền ngược** tính gradient từ mất mát về các lớp trước.
- **Hàm kích hoạt** biến đổi đầu ra của từng nút; **hàm mất mát** đánh giá độ lệch của dự đoán so với mục tiêu.
- **Đặc trưng** là các thành phần trung gian; **dự đoán** là kết quả cuối cùng mà mạng được huấn luyện để tạo.
- **Mã hóa lưới** đặt đặc trưng theo cấu trúc cố định; mạng nơ-ron có thể điều chỉnh tham số để làm thay đổi đặc trưng theo dữ liệu.
- **Độ rộng** là số nút trong lớp; **độ sâu** liên quan số lớp ẩn. Nhiều nút ở một lớp không đồng nghĩa với nhiều lớp.
- **Khởi tạo** chọn điểm xuất phát; **tối ưu** lặp cập nhật tham số sau khi bắt đầu. Khởi tạo không bảo đảm tìm được cực tiểu toàn cục.
- **Mạng sâu** có thể kết hợp đặc trưng đơn giản thành đặc trưng trừu tượng hơn, nhưng sâu hơn không tự động tốt hơn; kiến trúc quá phức tạp có thể quá khớp.

## 8. Câu hỏi ôn tập

### Câu 1

Trong mạng truyền thẳng, đường đi thông tin nào mô tả đúng cấu trúc cơ bản?

A. Đầu vào → lớp ẩn → đầu ra  
B. Đầu ra → lớp ẩn → đầu vào  
C. Đầu vào → đầu ra → lớp ẩn  
D. Lớp ẩn gửi dữ liệu quay lại lớp đầu vào  

**Đáp án:** A. **Giải thích:** Mạng truyền thẳng chuyển thông tin theo một chiều qua các lớp; các phương án còn lại đảo thứ tự hoặc thêm kết nối quay lui.

### Câu 2

Đầu vào một nút sau khi được nhân với trọng số thường được xử lý thế nào?

A. Bị bỏ qua nếu nút thuộc lớp ẩn  
B. Được cộng lại rồi đưa qua hàm kích hoạt  
C. Được dùng trực tiếp làm nhãn huấn luyện  
D. Được chuyển ngược về đầu vào để cập nhật trạng thái  

**Đáp án:** B. **Giải thích:** Nút kết hợp các đầu vào có trọng số, thường cộng thêm độ lệch rồi áp dụng hàm kích hoạt; các lựa chọn khác nhầm phép tính với nhãn hoặc luồng dữ liệu.

### Câu 3

Đặc điểm nào đúng về ReLU?

A. Luôn trả đầu ra trong khoảng từ -1 đến 1  
B. Đưa đầu vào dương về 0 và giữ nguyên đầu vào âm  
C. Giữ đầu vào dương và đưa đầu vào không dương về 0  
D. Trả 1 nếu đầu vào vượt ngưỡng cố định, còn lại trả 0  

**Đáp án:** C. **Giải thích:** ReLU lấy giá trị lớn hơn giữa đầu vào và 0; A mô tả miền đầu ra của tanh, còn D là đơn vị ngưỡng.

### Câu 4

Đặc điểm nào phân biệt mạng nơ-ron với mã hóa lưới trong quá trình học?

A. Mạng nơ-ron không dùng tham số số học  
B. Mã hóa lưới tự đổi hình ô theo từng mẫu  
C. Hai cách đều chỉ có đặc trưng cố định  
D. Mạng nơ-ron có thể điều chỉnh đặc trưng thông qua cập nhật tham số  

**Đáp án:** D. **Giải thích:** Mạng học các trọng số và từ đó thay đổi biểu diễn; cấu hình lưới được đặt trước thường giữ cố định.

### Câu 5

Đầu vào là $[1,2]$ và ma trận trọng số là $\begin{bmatrix}0.5 & 0.1 \\ 0.4 & 0.6end{bmatrix}$. Nếu nhân vector hàng với ma trận rồi áp dụng ReLU, đầu ra là gì?

A. $[1.3,1.3]$  
B. $[0.5,1.2]$  
C. $[1.3,1.7]$  
D. $[0,1.3]$  

**Đáp án:** A. **Giải thích:** Tích có thành phần $1(0.5)+2(0.4)=1.3$ và $1(0.1)+2(0.6)=1.3$; ReLU giữ nguyên hai số dương. Các phương án khác sai phép nhân hoặc áp dụng ReLU không đúng.

### Câu 6

Trong một biểu đồ trường tiếp nhận, vùng tối hơn của một đặc trưng thường biểu thị điều gì?

A. Trạng thái đó chắc chắn là trạng thái kết thúc  
B. Đặc trưng có mức kích hoạt lớn hơn tại trạng thái đó  
C. Hàm mất mát của toàn mạng bằng không tại trạng thái đó  
D. Mọi trọng số của mạng đều âm tại trạng thái đó  

**Đáp án:** B. **Giải thích:** Độ đậm biểu thị mức kích hoạt của đặc trưng; nó không trực tiếp cho biết trạng thái kết thúc, mất mát hoặc dấu của toàn bộ trọng số.

### Câu 7

(Chọn nhiều) Những phát biểu nào đúng về mạng sâu?

A. Lớp sau có thể kết hợp đặc trưng do lớp trước tạo ra.  
B. Mạng sâu luôn tốt hơn mạng nông bất kể dữ liệu và kiến trúc.  
C. Các lớp đầu có thể học đặc trưng đơn giản, rồi các lớp sau tổ hợp thành đặc trưng trừu tượng hơn.  
D. Định lý xấp xỉ phổ quát chứng minh mạng một lớp ẩn luôn dễ huấn luyện hơn mạng sâu.  

**Đáp án:** A, C. **Giải thích:** Các lớp sâu có thể xây dựng biểu diễn theo tầng. B và D khẳng định quá mức: khả năng xấp xỉ không bảo đảm hiệu quả huấn luyện hay ưu thế trong mọi tình huống.

### Câu 8

Lan truyền ngược có vai trò nào trong huấn luyện mạng?

A. Chọn hành động ngẫu nhiên để khám phá  
B. Tạo cấu trúc lớp trước khi mạng nhận dữ liệu  
C. Tính gradient của mất mát đối với tham số bằng cách truyền tín hiệu lỗi về phía trước  
D. Tính gradient bằng cách truyền tín hiệu lỗi từ đầu ra về các lớp trước  

**Đáp án:** D. **Giải thích:** Lan truyền ngược áp dụng quy tắc dây chuyền từ đầu ra về các lớp trước để tính gradient. C đảo chiều; A và B là việc khác.

### Câu 9

Đúng hay sai: Gradient của hàm mất mát tại một điểm chỉ hướng tăng nhanh nhất cục bộ của hàm đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Gradient chỉ hướng tăng nhanh nhất tại điểm đang xét; đi theo hướng ngược gradient là bước cơ bản để giảm mất mát.

### Câu 10

Giả sử một nhóm phát triển đang chọn kiến trúc cho dữ liệu có quan hệ phức tạp. Họ đề xuất thêm lớp ẩn, nhưng lo ngại mô hình quá khớp. Nhận xét nào hợp lý nhất?

A. Cần tăng số lớp đến mức tối đa, vì mạng sâu không thể quá khớp.  
B. Nên cân nhắc khả năng biểu diễn theo tầng và độ phức tạp; độ sâu có ích nhưng phải được lựa chọn phù hợp.  
C. Chỉ cần tăng kích thước lớp đầu ra để mạng tự tạo thêm tầng ẩn.  
D. Mạng một lớp ẩn không thể xấp xỉ bất kỳ hàm liên tục nào.  

**Đáp án:** B. **Giải thích:** Độ sâu hỗ trợ kết hợp đặc trưng nhưng kiến trúc quá phức tạp có thể quá khớp. A và C đưa ra bảo đảm sai, còn D mâu thuẫn với định lý xấp xỉ phổ quát trong điều kiện lớp ẩn đủ lớn.

### Câu 11

Nêu vai trò của khởi tạo trọng số và giải thích vì sao khởi tạo giống hệt nhau cho mọi nút trong cùng lớp là không phù hợp.

**Đáp án:** Khởi tạo xác định điểm bắt đầu của quá trình tối ưu. Nếu mọi nút cùng lớp bắt đầu giống hệt nhau, chúng có thể học cùng một biến đổi và không tạo được sự đa dạng đặc trưng cần thiết.

### Câu 12

So sánh mã hóa lưới và mạng nơ-ron về cách tạo đặc trưng và khả năng sử dụng thông tin học được.

**Đáp án:** Cả hai tạo biểu diễn đặc trưng từ trạng thái. Mã hóa lưới dựa trên kích thước, hình dạng ô và số lớp lưới cố định trước; mạng nơ-ron học các trọng số nên có thể thay đổi đặc trưng theo dữ liệu.

### Câu 13

Trong tác nhân học tăng cường, mạng nơ-ron có thể đại diện cho những thành phần nào? Nêu ngắn vai trò của mỗi thành phần.

**Đáp án:** Mạng có thể đại diện cho chính sách để chọn hành động, hàm giá trị để ước lượng phần thưởng tương lai, hoặc mô hình để dự đoán cách môi trường vận hành.

## 9. Tóm tắt kiến thức

- Mạng truyền thẳng biến đổi đầu vào qua lớp ẩn đến đầu ra bằng trọng số và hàm kích hoạt.
- Hàm kích hoạt phi tuyến giúp mạng tạo đặc trưng phong phú; ReLU, sigmoid và tanh có miền đầu ra khác nhau.
- Mạng nơ-ron học biểu diễn thông qua tham số, trong khi cấu trúc đặc trưng của mã hóa lưới được đặt trước.
- Lớp sâu có thể kết hợp đặc trưng đơn giản thành biểu diễn trừu tượng hơn; một lớp đủ lớn cũng có khả năng xấp xỉ rộng, nhưng không đảm bảo tối ưu dễ dàng.
- Hàm mất mát đo sai lệch; lan truyền ngược tính gradient; gradient descent dùng gradient để cập nhật tham số.
- Khởi tạo, số nút, số lớp và chiến lược bước cập nhật đều ảnh hưởng quá trình học; kiến trúc cần cân bằng năng lực biểu diễn với nguy cơ quá khớp.
- Trong học tăng cường, mạng có thể xấp xỉ chính sách, hàm giá trị hoặc mô hình môi trường.

## 10. Bài học tiếp theo

Tiếp theo, học cách dùng xấp xỉ hàm trong điều khiển qua [Điều khiển với xấp xỉ hàm và episodic Sarsa](../03-dieu-khien-voi-xap-xi/01-dieu-khien-voi-xap-xi-ham-va-episodic-sarsa.md).
