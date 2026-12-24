---
id: "rl3--06"
title: "Mạng nơ-ron để xấp xỉ hàm giá trị"
description: "Giải thích cách mạng nơ-ron tạo đặc trưng phi tuyến và biểu diễn hàm giá trị từ trạng thái."
order: 1
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "neural-networks", "value-function"]
objectives:
  - "Giải thích cách một mạng truyền thẳng biến trạng thái thành giá trị xấp xỉ."
  - "Tính đầu ra của một lớp mạng bằng phép nhân ma trận-vector và hàm kích hoạt."
  - "So sánh đặc trưng học được của mạng nơ-ron với đặc trưng cố định của mã hóa lưới."
  - "Phân tích vai trò của độ rộng, độ sâu và các lựa chọn kiến trúc."
prerequisites:
  - "Ôn tập: Dự đoán với xấp xỉ hàm"
assessment: true
---

# Mạng nơ-ron để xấp xỉ hàm giá trị

> [!SUMMARY] Tóm tắt nhanh
> Mạng nơ-ron biến trạng thái thành các đặc trưng phi tuyến rồi kết hợp chúng để dự đoán hàm giá trị. Bài này tập trung vào cấu trúc và cách diễn giải mạng; bài tiếp theo sẽ trình bày cách huấn luyện các trọng số.

## 1. Tổng quan

Trong bài toán học tăng cường, trạng thái có thể là một vector liên tục hoặc một quan sát lớn như ảnh màn hình. Bảng giá trị không phù hợp khi số trạng thái quá lớn hoặc liên tục, nên ta cần một hàm xấp xỉ. Mạng nơ-ron là một cách xây dựng hàm đó bằng nhiều phép biến đổi đơn giản nối tiếp nhau. Bài này nằm sau phần xấp xỉ tuyến tính và mã hóa lưới, trước phần lan truyền ngược và tối ưu.

## 2. Mục tiêu học tập

- [ ] Giải thích cách một mạng truyền thẳng biến trạng thái thành giá trị xấp xỉ.
- [ ] Tính đầu ra của một lớp mạng bằng phép nhân ma trận-vector và hàm kích hoạt.
- [ ] So sánh đặc trưng học được của mạng nơ-ron với đặc trưng cố định của mã hóa lưới.
- [ ] Phân tích vai trò của độ rộng, độ sâu và các lựa chọn kiến trúc.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Dự đoán với xấp xỉ hàm](../01-xap-xi-gia-tri/05-on-tap-du-doan-voi-xap-xi-ham.md). Hai ý cần nhớ: hàm giá trị gán một con số cho trạng thái theo mức độ có lợi của nó; bộ xấp xỉ nhận trạng thái làm đầu vào và trả về dự đoán. Trong bài này, ta ký hiệu tham số của hàm giá trị bằng $w$ và đặc trưng trạng thái bằng $x(s)$.

## 4. Thử đoán trước

1. Vì sao một mạng chỉ gồm phép nhân và cộng tuyến tính chưa đủ để biểu diễn quan hệ phi tuyến?
2. Nếu hai trạng thái khác nhau cùng kích hoạt một đặc trưng, việc thay đổi trọng số của đặc trưng ảnh hưởng đến đâu?
3. Mạng nhiều lớp có thể giúp biểu diễn thông tin theo cách nào?

## 5. Kiến thức cốt lõi

### 5.1. Mạng nơ-ron là một hàm có cấu trúc

**Neural network** (mạng nơ-ron) là mô hình toán học gồm các nút tính toán nối với nhau. Mỗi nút thực hiện phép toán đơn giản trên đầu vào rồi gửi kết quả đi. Cách gọi này gợi liên tưởng đến não người, nhưng khi dùng trong học tăng cường, ta quan tâm đến phép biến đổi toán học và khả năng học từ dữ liệu.

Mạng được dùng trong nhiều loại nhiệm vụ: hệ thống chơi cờ vây như AlphaGo, tác nhân học chơi game Atari, và hệ thống xe tự lái nhận diện môi trường rồi hỗ trợ ra quyết định. Đây là những ví dụ về phạm vi ứng dụng, không có nghĩa mọi hệ thống trong các lĩnh vực đó đều dựa riêng vào một mạng.

Một cấu trúc cơ bản có lớp đầu vào, một hoặc nhiều lớp ẩn, và lớp đầu ra. Đầu vào có thể là ảnh, văn bản hoặc vector trạng thái; đầu ra có thể là phân loại, dự đoán hay giá trị trạng thái.

```mermaid
flowchart LR
    A["Trạng thái"] --> B["Lớp đầu vào"]
    B --> C["Lớp ẩn"]
    C --> D["Lớp đầu ra"]
    D --> E["Giá trị xấp xỉ"]
```

### 5.2. Truyền thẳng và phép tính tại một nút

**Feed-forward neural network** (mạng nơ-ron truyền thẳng) truyền dữ liệu một chiều từ đầu vào qua các lớp ẩn đến đầu ra. Không có kết nối hồi tiếp đưa dữ liệu quay ngược về lớp trước. Mạng truyền thẳng vì thế không tự lưu trạng thái thời gian; nếu cần thông tin lịch sử, ta phải đưa thông tin đó vào đầu vào hoặc dùng kiến trúc khác.

Mỗi nút nhận các đầu vào, nhân từng đầu vào với trọng số, cộng chúng lại, thường cộng thêm độ lệch, rồi áp dụng **activation function** (hàm kích hoạt). Với một nút, phép tính có thể viết là $h=f(\sum_i w_i x_i+b)$. Trọng số thể hiện mức ảnh hưởng học được của kết nối. Đầu ra sau kích hoạt của mỗi nút có thể xem như một đặc trưng mới.

### 5.3. Từ vector và ma trận đến đầu ra

Gom các đầu vào thành vector $x$ và các trọng số của một lớp thành ma trận $W$. Khi dùng quy ước vector hàng, phép tính là $z=xW+b$; với vector cột, thường viết $z=Wx+b$. Hai cách chỉ khác quy ước kích thước. Hàm kích hoạt được áp dụng lên từng phần tử: $h=f(z)$. Đầu ra của lớp này trở thành đầu vào lớp kế tiếp.

Ví dụ tính tay: đầu vào $[1,2]$, ma trận trọng số $\begin{bmatrix}0.5&0.1\\0.4&0.6\end{bmatrix}$. Theo quy ước vector hàng, kết quả là $[1\times0.5+2\times0.4, 1\times0.1+2\times0.6]=[1.3,1.3]$. ReLU giữ nguyên các số dương, nên đầu ra vẫn là $[1.3,1.3]$. Nếu không có độ lệch được nêu, ta xem độ lệch bằng không trong phép tính này.

> [!NOTE] Hiệu chỉnh phép tính
> Với vector hàng [1,2] và ma trận được nêu, phép nhân cho [1.3,1.3]. Thành phần thứ hai không phải 1.7; đây là kết quả tính lại trực tiếp từ các phần tử của ma trận.
### 5.4. Hàm kích hoạt tạo tính phi tuyến

**Sigmoid** (hàm logistic) biến đầu vào thực thành giá trị trong khoảng $(0,1)$. **ReLU** (đơn vị tuyến tính chỉnh lưu) trả về $\max(0,z)$: đầu vào âm thành 0, đầu vào dương được giữ nguyên. **Tanh** (hàm tang hyperbolic) cho đầu ra trong khoảng $(-1,1)$. Hàm ngưỡng trả về 1 khi đầu vào vượt một ngưỡng, nếu không trả về 0.

Không phải mọi hàm kích hoạt đều phù hợp như nhau cho mọi lớp. ReLU thường được dùng để tạo biến đổi phi tuyến trong các lớp ẩn; sigmoid có thể hữu ích khi đầu ra cần nằm trong khoảng xác suất. Nếu bỏ các phép phi tuyến giữa các lớp, nhiều lớp tuyến tính ghép lại vẫn chỉ tương đương một phép biến đổi tuyến tính.

### 5.5. Mạng như bộ tạo đặc trưng cho hàm giá trị

Cho trạng thái $s$, mạng tạo ra các đặc trưng $x(s)$ rồi tính giá trị gần đúng $\hat{v}(s;w)$. Các nút trong lớp ẩn phản hồi với những mẫu khác nhau của trạng thái. Một nút có thể hoạt động mạnh với một vùng trạng thái và yếu ở vùng khác; các đặc trưng được kết hợp ở lớp sau để tạo dự đoán cuối.

Khi trọng số thay đổi trong quá trình học, không chỉ giá trị cuối thay đổi. Cách trạng thái được ánh xạ thành đặc trưng cũng thay đổi. Đây là khác biệt đáng kể so với đặc trưng mã hóa lưới được thiết kế cố định.

### 5.6. Mã hóa lưới và mạng nơ-ron

| Khía cạnh | Mã hóa lưới | Mạng nơ-ron |
|---|---|---|
| Tạo đặc trưng | Các ô và lớp lưới xác định trước | Các lớp học phép biến đổi từ dữ liệu |
| Thành phần cấu hình | Kích thước, hình dạng ô và số lớp lưới | Số lớp, số nút, kết nối và hàm kích hoạt |
| Thay đổi khi học | Đặc trưng thường giữ nguyên; trọng số hàm giá trị được cập nhật | Trọng số mạng có thể làm thay đổi cả đặc trưng lẫn đầu ra |
| Biên vùng hoạt động | Thường có biên cứng theo ô | Có thể thay đổi mượt tùy hàm và tham số |
| Kiến thức trước | Cách chia không gian trạng thái | Lựa chọn kiến trúc và cách biểu diễn đầu vào |

Cả hai đều ánh xạ đầu vào sang biểu diễn hữu ích. Mạng có khả năng điều chỉnh biểu diễn dựa trên dữ liệu, nhưng điều đó không bảo đảm luôn tổng quát tốt hơn. Mã hóa lưới đơn giản, có thể dễ kiểm soát; mạng linh hoạt hơn nhưng khó tối ưu và có thể quá khớp.

### 5.7. Độ rộng, độ sâu và sự kết hợp đặc trưng

**Độ rộng** là số nút trong một lớp; **độ sâu** của mạng thường được mô tả bằng số lớp ẩn. Nhiều nút hơn có thể tăng khả năng biểu diễn, nhưng cũng tăng số tham số và nhu cầu dữ liệu. Một mạng có một lớp ẩn đủ rộng có thể xấp xỉ nhiều hàm liên tục trên miền phù hợp theo định lý xấp xỉ phổ quát. Kết quả này không nói rằng mạng sẽ tự học dễ dàng, cần ít dữ liệu, hay luôn khái quát tốt.

Mạng sâu có thể xây dựng biểu diễn theo tầng. Ví dụ minh họa: lớp đầu nhận điểm ảnh thô và học phản hồi với độ sáng hoặc đường cạnh; lớp sau kết hợp cạnh thành hình dạng như góc, vòng tròn hay tam giác; lớp tiếp theo kết hợp hình dạng thành đối tượng, chẳng hạn con mèo. Đây là trực giác về xử lý phân cấp, không phải mô tả cố định cho mọi mô hình.

Các lớp sau có thể tạo biểu diễn trừu tượng hơn. Một tầng cuối có thể mã hóa việc “có con cú” bằng một giá trị gần 1 và “không có con cú” bằng giá trị gần 0, dù các tầng trước đã xử lý màu sắc và nền. Một thiết kế **bottleneck** (lớp cổ chai) giảm số nút ở tầng sau để buộc biểu diễn nén thông tin, nhưng nén quá mạnh có thể làm mất thông tin cần thiết.

## 6. Giải thích chi tiết

Trong xấp xỉ hàm giá trị, đầu vào có thể là tọa độ trạng thái trong không gian liên tục, các cảm biến, hoặc biểu diễn ảnh. Mạng lần lượt nhân với trọng số, cộng độ lệch và áp dụng kích hoạt. Trạng thái đầu ra cuối cùng được ánh xạ thành một dự đoán giá trị; với nhiều hành động, thiết kế đầu ra có thể cho nhiều giá trị hành động, nhưng chi tiết đó thuộc các bài điều khiển sau.

Một cách hình dung là **receptive field** (trường tiếp nhận): tập trạng thái khiến một đặc trưng phản hồi đáng kể. Giả sử trạng thái hai chiều là vị trí trong hành lang hẹp giữa hai bức tường. Trên mặt phẳng x-y, mỗi điểm là một trạng thái; mức tối hơn có thể biểu thị đặc trưng kích hoạt mạnh, còn màu trắng là không kích hoạt. Khi trọng số thay đổi, hình dạng và mức kích hoạt trên toàn vùng trạng thái cũng đổi. Các đặc trưng khác nhau có thể tổng quát theo các vùng khác nhau, tạo nên đường biên mềm thay vì biên cứng như mã hóa lưới.

> [!TIP] Đọc theo tầng
> Hãy hỏi mỗi lớp đang biến biểu diễn trước đó thành thông tin gì. Cách nhìn này thường hữu ích hơn việc gán một ý nghĩa đời thực quá cụ thể cho từng nút riêng lẻ.

Mạng có thể được xem là một hệ thống mô-đun: mỗi lớp nhận một biểu diễn, xử lý một phần, rồi chuyển biểu diễn mới sang lớp sau. Ta có thể thay số lớp, số nút hoặc loại lớp để thay đổi cấu trúc. Các lớp gần nhau kết nối trực tiếp nên thông tin truyền giữa chúng; thêm lớp có thể giúp ghép đặc trưng đơn giản thành đặc trưng phức tạp.

> [!WARNING] Không đảm bảo tự động
> Mạng lớn hoặc sâu hơn không mặc nhiên tốt hơn. Ít lớp hay ít nút có thể không nắm được mẫu cần thiết; quá nhiều tham số so với dữ liệu có thể làm mạng quá khớp. Chọn kiến trúc là cân bằng giữa khả năng biểu diễn, lượng dữ liệu, độ ổn định tối ưu và chi phí tính toán.

Mạng sâu thường có lợi khi cấu trúc phân cấp giúp biểu diễn bài toán. Tuy nhiên, định lý xấp xỉ phổ quát chỉ nói về khả năng biểu diễn dưới các điều kiện nhất định. Nó không chứng minh rằng một thuật toán học cụ thể sẽ tìm được trọng số tốt. Cách khởi tạo trọng số cũng quan trọng: nếu tất cả nút bắt đầu giống hệt nhau, chúng có thể học cùng một đặc trưng; khởi tạo ngẫu nhiên là một cách phá vỡ sự đối xứng, còn quy tắc cụ thể sẽ được học ở phần huấn luyện.

> [!NOTE] Phân biệt hai loại tham số
> Số lớp, số nút và lựa chọn hàm kích hoạt thường được chọn trước khi học. Trọng số và độ lệch được tối ưu từ dữ liệu. Mã hóa lưới cũng có cấu hình cố định như số lớp lưới và kích thước ô, trong khi trọng số hàm giá trị có thể học; điểm khác biệt là bản thân lưới thường không đổi đặc trưng theo dữ liệu.

Ứng dụng như cờ vây, Atari và xe tự lái minh họa rằng mạng có thể nhận đầu vào phức tạp và hỗ trợ dự đoán hoặc quyết định. Trong học tăng cường, mạng không tự trở thành một tác nhân hoàn chỉnh chỉ vì có nhiều lớp: cần thuật toán xác định mục tiêu, dữ liệu trải nghiệm và cách cập nhật tham số.

## 7. Ví dụ minh họa

Giả sử một tác nhân cần ước lượng giá trị của vị trí trong hành lang bằng trạng thái $s=(x,y)$. Ta muốn hai nút ẩn phản hồi theo hai mẫu khác nhau, rồi một đầu ra kết hợp chúng thành giá trị.

1. Biểu diễn tọa độ thành vector đầu vào $[x,y]$. Hai thành phần cho biết vị trí theo hai trục.
2. Mỗi nút ẩn tính tổng có trọng số, chẳng hạn $z_1=w_{11}x+w_{21}y+b_1$ và $z_2=w_{12}x+w_{22}y+b_2$. Mỗi bộ trọng số khác nhau tạo phản hồi khác nhau.
3. Áp dụng ReLU: $h_i=\max(0,z_i)$. Một nút có thể chỉ hoạt động ở một phần không gian; mức hoạt hóa thay đổi liên tục ở vùng dương.
4. Đầu ra kết hợp các đặc trưng, chẳng hạn $\hat{v}(s;w)=u_1h_1+u_2h_2+c$. Nếu trọng số $u_i$ được cập nhật, đóng góp của đặc trưng tương ứng đổi; nếu trọng số tầng ẩn đổi, bản thân vùng phản hồi cũng đổi.
5. Vì vậy mạng vừa biểu diễn hàm phi tuyến của trạng thái, vừa học một biểu diễn mới từ dữ liệu. Các con số dự đoán phụ thuộc trọng số đã học, nên ở đây không gán giá trị giả định cho chúng.

## 8. Thực hành

Cho vector đầu vào hàng $x=[1,2]$ và ma trận $W=\begin{bmatrix}0.5&0.1\\0.4&0.6\end{bmatrix}$. Không có độ lệch. Hãy tính $xW$, áp dụng ReLU, rồi giải thích vì sao đầu ra của tầng này có thể được xem là biểu diễn mới.

- [ ] Tính thành phần thứ nhất và thứ hai của $xW$.
- [ ] Áp dụng ReLU cho từng thành phần.
- [ ] Nêu vai trò của ma trận trọng số và hàm kích hoạt.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $xW=[1\times0.5+2\times0.4, 1\times0.1+2\times0.6]=[1.3,1.3]$. Cả hai số dương nên ReLU giữ nguyên chúng. Ma trận trọng số trộn hai thành phần đầu vào theo hai cách; hàm kích hoạt biến đổi kết quả theo từng thành phần. Vector mới vì thế là biểu diễn đã được biến đổi của đầu vào.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trọng số với đặc trưng** — trọng số là tham số của kết nối; đặc trưng là đầu ra được tạo ra từ đầu vào và tham số.
- **Nhầm truyền thẳng với có ghi nhớ** — dữ liệu chỉ đi xuôi qua các lớp; mạng truyền thẳng không có trạng thái nội bộ ghi lại lịch sử theo thời gian.
- **Nhầm định lý xấp xỉ phổ quát với bảo đảm huấn luyện** — khả năng biểu diễn một hàm không đồng nghĩa thuật toán sẽ tìm được trọng số phù hợp.
- **Nhầm tăng độ sâu với tăng độ rộng** — độ sâu thêm các bước biến đổi nối tiếp; độ rộng thêm nút trong một lớp.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần hàm kích hoạt phi tuyến giữa các phép biến đổi tuyến tính?
2. Hãy mô tả một nút mạng nhận đầu vào và tạo đầu ra như thế nào.
3. Nêu một điểm giống và một điểm khác giữa mã hóa lưới với mạng nơ-ron.
4. Vì sao số lớp và số nút cần được chọn cẩn thận khi xấp xỉ hàm giá trị?

## 11. Câu hỏi ôn tập

### Câu 1

Mạng truyền thẳng được mô tả đúng nhất như thế nào?

A. Dữ liệu đi từ đầu vào qua các lớp đến đầu ra  
B. Mỗi lớp luôn gửi dữ liệu về lớp trước  
C. Trọng số được giữ nguyên và không bao giờ học  
D. Mạng tự lưu toàn bộ lịch sử trạng thái  

**Đáp án:** A. **Giải thích:** Mạng truyền thẳng truyền dữ liệu theo một chiều; các phương án còn lại mô tả hồi tiếp, bỏ học tham số hoặc ghi nhớ lịch sử.

### Câu 2

Vì sao mạng cần hàm kích hoạt phi tuyến giữa các lớp?

A. Để xóa mọi trọng số âm khỏi ma trận  
B. Để các lớp tuyến tính ghép lại vẫn tạo hàm phi tuyến  
C. Để tạo khả năng biểu diễn quan hệ phi tuyến  
D. Để bảo đảm mọi dự đoán đều nằm trong khoảng 0 đến 1  

**Đáp án:** C. **Giải thích:** Phép kích hoạt phi tuyến cho phép mạng biểu diễn quan hệ phi tuyến; ghép các lớp tuyến tính thuần túy vẫn tuyến tính, còn không phải hàm kích hoạt nào cũng giới hạn đầu ra trong khoảng 0 đến 1.

### Câu 3

Với ReLU, đầu vào âm được biến đổi như thế nào?

A. Đổi dấu thành số dương tương ứng  
B. Được giữ nguyên không đổi  
C. Được chia cho tổng các đầu vào  
D. Thành 0  

**Đáp án:** D. **Giải thích:** ReLU trả về giá trị lớn hơn giữa đầu vào và 0.

### Câu 4

Mạng có đầu vào $[1,2]$, ma trận trọng số $\begin{bmatrix}0.5&0.1\\0.4&0.6\end{bmatrix}$, vector hàng và không có độ lệch. Đầu ra sau ReLU là gì?

A. $[0.9,0.7]$  
B. $[1.3,1.3]$  
C. $[1.3,1.7]$  
D. $[0,1.3]$  

**Đáp án:** B. **Giải thích:** Nhân vector hàng với ma trận cho hai thành phần $1\times0.5+2\times0.4=1.3$ và $1\times0.1+2\times0.6=1.3$; cả hai dương nên ReLU giữ nguyên.

### Câu 5

Phát biểu nào đúng về mã hóa lưới và mạng nơ-ron? (chọn nhiều)

A. Cả hai có thể tạo biểu diễn đặc trưng từ đầu vào.  
B. Mã hóa lưới thường tự đổi hình dạng ô theo mỗi mẫu học.  
C. Mạng có thể điều chỉnh đặc trưng thông qua thay đổi trọng số.  
D. Mạng luôn tổng quát tốt hơn mã hóa lưới trong mọi bài toán.  

**Đáp án:** A, C. **Giải thích:** Cả hai ánh xạ đầu vào thành đặc trưng, còn trọng số mạng có thể làm thay đổi biểu diễn. Lưới thường cố định đặc trưng; mạng không được bảo đảm luôn tổng quát tốt hơn.

### Câu 6

Đúng hay sai: Một lớp ẩn đủ rộng có thể xấp xỉ nhiều hàm liên tục trên miền phù hợp, nhưng điều đó không bảo đảm thuật toán học sẽ tìm được trọng số tốt.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là cách hiểu đúng về định lý xấp xỉ phổ quát và giới hạn của định lý đối với quá trình tối ưu.

### Câu 7

Vì sao mạng sâu có thể biểu diễn đặc trưng phức tạp bằng cách kết hợp các đặc trưng đơn giản?

**Đáp án:** Mỗi lớp có thể biến biểu diễn hiện tại thành một biểu diễn mới. Các lớp sau kết hợp mẫu đơn giản từ lớp trước, chẳng hạn cạnh thành hình dạng rồi thành đối tượng, nên đầu ra có thể trừu tượng hơn đầu vào.

## 12. Tóm tắt kiến thức

- Mạng nơ-ron gồm các lớp nút nối nhau; mạng truyền thẳng đưa dữ liệu theo một chiều.
- Mỗi lớp kết hợp đầu vào với trọng số, độ lệch rồi áp dụng hàm kích hoạt.
- Hàm kích hoạt phi tuyến giúp mạng biểu diễn quan hệ phi tuyến của trạng thái.
- Mạng có thể học đặc trưng, trong khi đặc trưng mã hóa lưới thường được cố định trước.
- Độ rộng tăng số nút trong lớp; độ sâu thêm các tầng kết hợp đặc trưng.
- Khả năng biểu diễn lớn không bảo đảm huấn luyện dễ hay tránh được quá khớp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án.
- Sutton và Barto, *Reinforcement Learning: An Introduction*.
- Định lý xấp xỉ phổ quát.
- Mạng nơ-ron truyền thẳng và hàm kích hoạt.

## 14. Bài học tiếp theo

Tiếp tục với [Huấn luyện mạng nơ-ron: lan truyền ngược và tối ưu](./02-huan-luyen-mang-no-ron-lan-truyen-nguoc-va-toi-uu.md) để tìm hiểu cách điều chỉnh trọng số dựa trên sai số dự đoán.
