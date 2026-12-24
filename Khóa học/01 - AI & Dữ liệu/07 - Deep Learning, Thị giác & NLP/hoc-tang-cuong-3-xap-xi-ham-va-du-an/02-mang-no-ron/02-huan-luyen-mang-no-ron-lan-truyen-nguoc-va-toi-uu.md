---
id: "rl3--07"
title: "Huấn luyện mạng nơ-ron: lan truyền ngược và tối ưu"
description: "Giải thích cách tính gradient lan truyền qua mạng và chọn các cập nhật để giảm hàm mất mát ổn định hơn."
order: 2
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "neural-networks", "optimization"]
objectives:
  - "Giải thích quan hệ giữa hàm mất mát, gradient descent và lan truyền ngược."
  - "Tính gradient của một mạng hai tầng bằng quy tắc dây chuyền và cập nhật trọng số."
  - "So sánh khởi tạo, SGD, momentum và kích thước bước thích nghi."
  - "Phân biệt mục tiêu huấn luyện mạng trong chính sách, hàm giá trị và mô hình RL."
prerequisites:
  - "Mạng nơ-ron để xấp xỉ hàm giá trị"
assessment: true
---

# Huấn luyện mạng nơ-ron: lan truyền ngược và tối ưu

> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách sai số ở đầu ra tạo gradient cho từng trọng số trong mạng, rồi cách dùng gradient để cập nhật tham số. Hiểu các bước này giúp đọc và chẩn đoán việc học của một bộ xấp xỉ trong học tăng cường.

## 1. Tổng quan

Ở [Mạng nơ-ron để xấp xỉ hàm giá trị](./01-mang-no-ron-de-xap-xi-ham-gia-tri.md), ta đã xem mạng như nhiều hàm nối tiếp nhau biến trạng thái thành dự đoán. Muốn dự đoán tốt hơn, cần xác định trọng số nào góp phần gây sai số và nên đổi chúng theo hướng nào. Lan truyền ngược tính các đạo hàm đó hiệu quả bằng quy tắc dây chuyền; gradient descent dùng chúng để giảm hàm mất mát. Đây là nền tảng huấn luyện mạng sâu, nhưng trong RL, mục tiêu mà mạng tối ưu còn tùy nó đại diện cho chính sách, hàm giá trị hay mô hình môi trường.

## 2. Mục tiêu học tập

- [ ] Giải thích quan hệ giữa hàm mất mát, gradient descent và lan truyền ngược.
- [ ] Tính gradient của một mạng hai tầng bằng quy tắc dây chuyền và cập nhật trọng số.
- [ ] So sánh khởi tạo, SGD, momentum và kích thước bước thích nghi.
- [ ] Phân biệt mục tiêu huấn luyện mạng trong chính sách, hàm giá trị và mô hình RL.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Mạng nơ-ron để xấp xỉ hàm giá trị](./01-mang-no-ron-de-xap-xi-ham-gia-tri.md). Mỗi lớp nhận đầu ra lớp trước, tính tổng có trọng số rồi áp dụng hàm kích hoạt. Với hàm giá trị, ký hiệu tham số là $w$ và dự đoán là $hat v(s;w)$; ở ví dụ mạng tổng quát dưới đây, ta dùng $A,B$ cho trọng số hai lớp. Đạo hàm cho biết đầu ra thay đổi thế nào khi một tham số thay đổi rất nhỏ.

## 4. Thử đoán trước

1. Nếu dự đoán cao hơn mục tiêu, gradient descent cần tăng hay giảm dự đoán?
2. Vì sao đạo hàm của tầng đầu cần thông tin từ tầng sau?
3. Khởi tạo hai nút giống hệt nhau có thể gây vấn đề gì?

## 5. Kiến thức cốt lõi

### 5.1. Mất mát và mục tiêu tối ưu

**Loss function** (hàm mất mát) đo mức sai khác giữa đầu ra dự đoán $hat y$ và mục tiêu $y$. Một ví dụ đơn giản là mất mát bình phương $mathcal L=\frac12(hat y-y)^2$. Mục tiêu huấn luyện là tìm tham số mạng làm mất mát nhỏ; với nhiều mẫu, thường tối ưu trung bình mất mát trên tập dữ liệu. Mất mát là thước đo được chọn để học, không nhất thiết đồng nhất với kết quả cuối cùng ta quan tâm.

### 5.2. Gradient descent và lan truyền ngược

**Gradient descent** (hạ gradient) cập nhật tham số ngược hướng gradient của mất mát. Gradient chỉ hướng tăng nhanh nhất cục bộ; đi ngược hướng đó làm mất mát giảm khi bước đủ phù hợp. Quy tắc cơ bản là $w\leftarrow w-\alpha\nabla_w\mathcal L$, trong đó $α$ là kích thước bước học.

**Backpropagation** (lan truyền ngược) là cách tính gradient của hàm mất mát theo các tham số trong mạng có nhiều hàm lồng nhau. Nó không phải một mục tiêu học khác với gradient descent. Quy trình tính sai số từ đầu ra rồi truyền ảnh hưởng ngược về các lớp trước, tái sử dụng các đạo hàm trung gian thay vì tính lại mọi đường đi riêng lẻ.

### 5.3. Quy tắc dây chuyền qua hai lớp

Xét $h_j=A_j(s)$ là nút ẩn và $hat y_k=B_k(h)$ là đầu ra. Đạo hàm theo trọng số tầng cuối phụ thuộc vào sai số đầu ra và đạo hàm hàm kích hoạt đầu ra. Sau đó, đạo hàm theo trọng số tầng ẩn nhân thêm trọng số nối từ nút ẩn đến đầu ra và đạo hàm kích hoạt nút ẩn. Đây là quy tắc dây chuyền: ảnh hưởng của tham số đầu vào truyền qua từng phép tính nối tiếp.

Với nhiều lớp, cùng ý tưởng lặp lại: tín hiệu lỗi ở một tầng được suy ra từ tín hiệu ở tầng kế tiếp, nhân với trọng số kết nối và đạo hàm kích hoạt tại tầng hiện tại. ReLU có đạo hàm 1 khi tiền kích hoạt dương và 0 khi âm; tại 0 có thể chọn quy ước đạo hàm dùng trong triển khai.

### 5.4. Một vòng cập nhật

```mermaid
flowchart LR
    A["Mẫu đầu vào và mục tiêu"] --> B["Truyền xuôi tạo dự đoán"]
    B --> C["Tính mất mát"]
    C --> D["Lan truyền gradient ngược"]
    D --> E["Cập nhật trọng số"]
    E --> B
```

Trong một bước, mạng truyền xuôi để tạo dự đoán; tính mất mát; lan truyền ngược để tính gradient; rồi cập nhật tham số. Lặp lại trên dữ liệu. Bản chất quá trình huấn luyện là lặp tối ưu, không phải sửa trọng số một lần.

### 5.5. Khởi tạo trọng số

**Initialization** (khởi tạo) là cách gán giá trị ban đầu cho trọng số trước khi học. Nếu khởi tạo ở vùng phẳng của bề mặt mất mát, gradient có thể rất nhỏ và tiến độ chậm. Một vùng cong như chiếc chén có thể dẫn đến cực tiểu cục bộ nhanh hơn; điểm khởi đầu tốt có thể đưa quá trình tới cực tiểu tốt hơn. Đây là hình dung trực giác, không phải bảo đảm rằng một vị trí khởi tạo cụ thể sẽ tìm cực tiểu toàn cục.

Khởi tạo ngẫu nhiên từ phân phối chuẩn với phương sai phù hợp giúp các nút cùng lớp bắt đầu khác nhau, nhờ đó có cơ hội học đặc trưng khác nhau. Nếu trọng số quá nhỏ, tín hiệu có thể suy yếu; nếu quá lớn, phương sai tín hiệu có thể tăng qua lớp. Một quy tắc chuẩn hóa thường dùng là điều chỉnh độ lệch chuẩn theo căn bậc hai số đầu vào; cách chọn chính xác còn phụ thuộc hàm kích hoạt và kiến trúc.

### 5.6. Các biến thể cập nhật

| Phương pháp | Thông tin dùng để cập nhật | Tác dụng và giới hạn |
|---|---|---|
| Gradient descent theo lô | Gradient trung bình trên nhiều mẫu | Hướng ổn định hơn nhưng mỗi cập nhật cần nhiều tính toán |
| **Stochastic gradient descent** (SGD, hạ gradient ngẫu nhiên) | Một mẫu hoặc một lô nhỏ mỗi bước | Cập nhật thường xuyên, nhiễu hơn; kết quả phụ thuộc dữ liệu và thứ tự mẫu |
| **Momentum** (động lượng) | Gradient hiện tại cộng lịch sử gradient suy giảm | Tăng tốc khi hướng nhất quán; giảm dao động khi gradient đổi hướng |
| **Vector step-size adaptation** (thích nghi kích thước bước theo từng chiều) | Thống kê gradient để đặt bước riêng cho từng trọng số | Có thể tránh bước quá lớn hoặc quá nhỏ theo từng chiều; vẫn cần lựa chọn và kiểm soát cập nhật |

Một dạng momentum là $m_t=\lambda m_{t-1}+g_t$, rồi $w_t=w_{t-1}-\alpha m_t$, với $g_t$ là gradient hiện tại và $λ$ là hệ số suy giảm. Khi gradient gần đây cùng hướng, các thành phần tích lũy giúp bước lớn hơn; khi xung đột, động lượng bị triệt bớt. Phương pháp thích nghi thay bước toàn cục bằng bước riêng theo chiều, thường dựa trên lịch sử gradient.

### 5.7. Mạng sâu trong học tăng cường

**Deep learning** (học sâu) học các biểu diễn nhiều tầng từ dữ liệu, chẳng hạn từ điểm ảnh đến cạnh, hình dạng rồi phân loại mèo hay chó. **Deep reinforcement learning** (học tăng cường sâu, DRL) kết hợp khả năng học biểu diễn của mạng sâu với khuôn khổ ra quyết định và phần thưởng của RL. RL mô tả vấn đề; học sâu là một công cụ để biểu diễn thành phần của tác nhân, không tự nó bảo đảm giải được nhiệm vụ ở cấp độ con người.

Một tác nhân có thể dùng mạng để biểu diễn **policy** (chính sách), quyết định hành động theo trạng thái; **value function** (hàm giá trị), ước lượng phần thưởng tương lai; hoặc **model** (mô hình), dự đoán động lực môi trường. Vì mục tiêu khác nhau, mất mát cũng khác: chính sách được cập nhật theo gradient chính sách, hàm giá trị thường giảm lỗi TD, còn mô hình giảm lỗi dự đoán bước tiếp theo. Với hàm giá trị tuyến tính, Sutton và Barto dùng $w$ cho trọng số; với chính sách tham số hóa, dùng $θ$; đặc trưng trạng thái viết $x(s)$ và phần thưởng trung bình của chính sách viết $r(\pi)$.

Mạng sâu được dùng trong phân loại ảnh, nhận dạng giọng nói và xử lý ngôn ngữ tự nhiên. Sự phát triển của nó gắn với lượng dữ liệu huấn luyện lớn hơn, tính toán rẻ hơn và cải tiến quy trình huấn luyện giúp tận dụng dữ liệu cùng năng lực tính toán. RL có phạm vi rộng vì một tác nhân có thể hành động, ảnh hưởng môi trường, nhận quan sát và phần thưởng để lựa chọn hành động. Ứng dụng gồm robot, trò chơi, giao dịch tài chính và nghiên cứu khoa học. DRL cũng được áp dụng cho Go, cờ vua, trò chơi video, điều khiển robot khéo léo, tìm phương pháp tổng hợp hóa học và tối ưu chiến lược giao dịch; các ví dụ này là lĩnh vực ứng dụng, không phải bảo đảm lợi ích trong mọi thiết lập.

> [!NOTE] Hiệu chỉnh ký hiệu
> Gradient của mất mát phải chứa đạo hàm kích hoạt và các thừa số theo quy tắc dây chuyền. Không thể dùng cùng một công thức $δ$ cho mọi mạng hoặc bỏ mất đạo hàm rồi vẫn gọi là gradient.

## 6. Giải thích chi tiết

Lan truyền ngược tiết kiệm tính toán vì đạo hàm của phần sau được dùng lại khi tính ảnh hưởng của nhiều trọng số ở phần trước. Nếu mỗi trọng số được thử bằng cách thay đổi rồi chạy lại toàn bộ mạng, phép tính sẽ bị lặp nhiều lần. Cách lan truyền gradient tận dụng cấu trúc đồ thị tính toán của mạng.

Cần phân biệt **mini-batch** (lô nhỏ) với mẫu đơn: SGD thường được dùng rộng để chỉ cập nhật từ mẫu hoặc lô nhỏ, dù cách gọi trong tài liệu có thể khác. Gradient của mẫu đơn nhiễu hơn gradient trung bình trên toàn bộ tập, nhưng cập nhật thường xuyên giúp xử lý dữ liệu lớn. Bước học quá lớn có thể vượt qua vùng có mất mát thấp hoặc làm cập nhật dao động; quá nhỏ thì tiến triển chậm. Momentum và bước thích nghi hỗ trợ điều chỉnh, song không xóa nhu cầu theo dõi ổn định.

> [!TIP] Kiểm tra dấu
> Với mất mát bình phương, nếu $\hat y>y$, đạo hàm theo $\hat y$ dương. Cập nhật tham số ngược gradient sẽ có xu hướng hạ dự đoán nếu tham số làm đầu ra tăng.

> [!WARNING] Mất mát không phải phần thưởng
> Trong RL, hàm mất mát là công cụ tối ưu hóa mạng. Phần thưởng là tín hiệu môi trường định nghĩa mục tiêu ra quyết định. Giảm mất mát dự đoán không đồng nghĩa trực tiếp với tăng phần thưởng, dù thuật toán được thiết kế để liên kết chúng.

Khởi tạo cũng ảnh hưởng đến việc các nút có học những vai trò khác nhau hay không. Nếu mọi nút bắt đầu giống nhau, chúng nhận gradient giống nhau và có thể tiếp tục giống nhau; tính ngẫu nhiên phá đối xứng. Tuy nhiên, ngẫu nhiên tùy tiện không đủ: quy mô trọng số cần phù hợp để tín hiệu và gradient không mất ổn định khi qua nhiều lớp.

Các mạng sâu thành công nhờ kết hợp dữ liệu, phần cứng và cải tiến huấn luyện. Chúng có thể đại diện chính sách, giá trị hoặc mô hình, nhưng mỗi trường hợp đòi hỏi mục tiêu đúng. Ví dụ, mô hình cần dự đoán chuyển trạng thái; hàm giá trị cần khớp mục tiêu giá trị; chính sách cần dịch chuyển xác suất hành động theo mục tiêu hiệu suất.

## 7. Ví dụ minh họa

Giả sử một mạng một nút nhận đầu vào $s=2$, trọng số tầng ẩn $A=0.5$, dùng ReLU, trọng số đầu ra $B=2$, không có độ lệch; mục tiêu là $y=1$. Dùng $α=0.1$ và mất mát $\mathcal L=\frac12(\hat y-y)^2$. Tính tay:

1. Truyền xuôi: $ψ=As=1$, nên $h=\operatorname{ReLU}(1)=1$; $\hat y=Bh=2$.
2. Sai số đầu ra là $\hat y-y=1$. Đạo hàm mất mát theo $B$ là $(\hat y-y)h=1$.
3. Gradient theo $A$ truyền qua $B$ và ReLU: $(\hat y-y)B s=1\times2\times2=4$, vì tiền kích hoạt dương nên đạo hàm ReLU bằng 1.
4. Cập nhật đồng thời từ gradient trước cập nhật: $B'=2-0.1(1)=1.9$ và $A'=0.5-0.1(4)=0.1$.

Lý do tầng ẩn nhận gradient lớn hơn ở ví dụ này là thay đổi $A$ tác động lên đầu ra qua cả đầu vào $s$ lẫn trọng số $B$. Đây chỉ là bước tối ưu của một mẫu; không cho biết mạng đã học xong hay tổng quát tốt.

## 8. Thực hành

Một mạng có nút ẩn $h=\operatorname{ReLU}(As)$ và đầu ra $\hat y=Bh$. Cho $s=1$, $A=2$, $B=1$, mục tiêu $y=0$, mất mát bình phương một nửa và bước học $α=0.1$. Tính dự đoán, gradient theo $B$ và $A$, rồi cập nhật cả hai trọng số bằng gradient tính trước cập nhật.

- [ ] Tính $h$ và $\hat y$.
- [ ] Tính $\partial\mathcal L/\partial B$ và $\partial\mathcal L/\partial A$.
- [ ] Cập nhật $A,B$ và nêu vì sao đạo hàm ReLU bằng 1 tại tiền kích hoạt dương.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $h=2$ và $\hat y=2$. Gradient theo $B$ là $(2-0)2=4$; gradient theo $A$ là $(2-0)B s=2$. Cập nhật cho $B'=1-0.1(4)=0.6$ và $A'=2-0.1(2)=1.8$. Tiền kích hoạt $As=2$ dương nên ReLU có đạo hàm 1.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lan truyền ngược với gradient descent** — lan truyền ngược tính gradient hiệu quả; gradient descent dùng gradient để cập nhật tham số.
- **Nhầm gradient với hướng giảm** — gradient chỉ hướng tăng nhanh nhất; cập nhật giảm mất mát đi ngược hướng đó.
- **Nhầm mất mát với phần thưởng** — mất mát đo sai số tối ưu hóa; phần thưởng đánh giá tương tác tác nhân-môi trường.
- **Nhầm khởi tạo tốt với bảo đảm cực tiểu toàn cục** — khởi tạo ảnh hưởng tốc độ và đường đi, nhưng không bảo đảm kết quả tối ưu toàn cục.

## 10. Giải thích bằng lời của bạn

1. Mất mát liên hệ dự đoán với mục tiêu như thế nào?
2. Vì sao lan truyền ngược cần truyền tín hiệu từ đầu ra về lớp ẩn?
3. Momentum giúp gì khi các gradient liên tiếp cùng hướng, và phản ứng ra sao khi chúng xung đột?
4. Hãy phân biệt mạng đại diện chính sách, hàm giá trị và mô hình bằng mục tiêu huấn luyện của từng loại.

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu trực tiếp của gradient descent khi huấn luyện mạng là gì?

A. Tăng mọi trọng số theo cùng một lượng cố định  
B. Giảm hàm mất mát bằng cách cập nhật ngược hướng gradient  
C. Bảo đảm tìm được cực tiểu toàn cục trong mỗi bước  
D. Thay hàm mất mát bằng tín hiệu phần thưởng của môi trường  

**Đáp án:** B. **Giải thích:** Gradient chỉ hướng tăng nhanh nhất cục bộ nên cập nhật ngược hướng có xu hướng giảm mất mát; không có bảo đảm cực tiểu toàn cục.

### Câu 2

Lan truyền ngược chủ yếu làm nhiệm vụ nào trong huấn luyện mạng?

A. Chọn hành động của tác nhân từ trạng thái hiện tại  
B. Sinh thêm dữ liệu huấn luyện cho từng nút  
C. Tính gradient qua các lớp bằng quy tắc dây chuyền  
D. Thay thế hoàn toàn việc chọn hàm mất mát  

**Đáp án:** C. **Giải thích:** Lan truyền ngược tính đạo hàm của mất mát theo các tham số; nó không chọn hành động, sinh dữ liệu hay thay mục tiêu.

### Câu 3

Nếu gradient liên tiếp thường cùng hướng, momentum có xu hướng làm gì?

A. Tích lũy thành phần hướng đó và tăng độ dài bước hiệu dụng  
B. Xóa toàn bộ lịch sử cập nhật trước đó ở mỗi bước  
C. Đưa mọi trọng số về đúng 0 trước khi tiếp tục học  
D. Đổi dấu gradient để tối đa hóa mất mát  

**Đáp án:** A. **Giải thích:** Momentum tích lũy gradient trước với suy giảm; hướng nhất quán có thể làm bước nhanh hơn.

### Câu 4

Mạng RL dùng để dự đoán trạng thái kế tiếp nên ưu tiên giảm loại sai số nào?

A. Sai số phân loại mèo và chó  
B. Sai số giữa xác suất hành động và phần thưởng trung bình  
C. Sai số giữa trọng số khởi tạo và trọng số cuối  
D. Sai số dự đoán bước tiếp theo của môi trường  

**Đáp án:** D. **Giải thích:** Mạng đóng vai trò mô hình môi trường nên mục tiêu tự nhiên là giảm lỗi dự đoán chuyển tiếp.

### Câu 5

Điều nào có thể đúng về khởi tạo trọng số và biến thể SGD? (chọn nhiều)

A. Khởi tạo mọi nút giống hệt nhau bảo đảm chúng học đặc trưng khác nhau.  
B. Chia quy mô phương sai theo căn bậc hai số đầu vào có thể giúp kiểm soát tín hiệu qua lớp.  
C. Momentum luôn tìm cực tiểu toàn cục dù bề mặt mất mát ra sao.  
D. Kích thước bước riêng theo từng chiều có thể giúp tránh cập nhật quá lớn hoặc quá nhỏ.  

**Đáp án:** B, D. **Giải thích:** Chuẩn hóa quy mô khởi tạo giúp kiểm soát phương sai; bước thích nghi điều chỉnh cập nhật theo chiều. Khởi tạo giống nhau không phá đối xứng, momentum không bảo đảm cực tiểu toàn cục.

### Câu 6

Đúng hay sai: Hàm mất mát là tín hiệu phần thưởng mà môi trường trả trực tiếp cho tác nhân RL.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phần thưởng đến từ môi trường; mất mát là thước đo được thuật toán dùng để cập nhật mạng.

### Câu 7

Một mạng có thể đại diện những thành phần nào của tác nhân RL, và mỗi thành phần thường học bằng mục tiêu nào?

**Đáp án:** Mạng có thể đại diện chính sách, hàm giá trị hoặc mô hình. Chính sách dùng gradient chính sách, hàm giá trị giảm lỗi TD, còn mô hình giảm lỗi dự đoán bước tiếp theo.

### Câu 8

Vì sao khởi tạo ngẫu nhiên có phương sai phù hợp thường hữu ích hơn việc đặt mọi trọng số cùng giá trị?

**Đáp án:** Các nút bắt đầu khác nhau nên có thể học những đặc trưng khác nhau, thay vì nhận cùng gradient và duy trì cùng vai trò. Quy mô phương sai phù hợp còn giúp hạn chế tín hiệu suy yếu hoặc tăng quá mức khi truyền qua nhiều lớp.

## 12. Tóm tắt kiến thức

- Hàm mất mát đo sai khác giữa dự đoán và mục tiêu; gradient descent cập nhật tham số ngược hướng gradient.
- Lan truyền ngược dùng quy tắc dây chuyền để tính gradient qua các lớp và tránh phép tính lặp lại không cần thiết.
- Khởi tạo ảnh hưởng tốc độ và tính đa dạng của đặc trưng; quy mô trọng số cần phù hợp.
- SGD cập nhật theo mẫu hoặc lô nhỏ; momentum tích lũy hướng, còn bước thích nghi điều chỉnh theo từng chiều.
- Trong RL, chính sách, hàm giá trị và mô hình cần các mục tiêu huấn luyện khác nhau.
- Mạng sâu học biểu diễn nhiều tầng; thành công thực tế dựa trên dữ liệu, năng lực tính toán và cải tiến huấn luyện.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án.
- Sutton và Barto, *Reinforcement Learning: An Introduction*.
- Quy tắc dây chuyền và lan truyền ngược.
- Stochastic gradient descent và momentum.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Mạng nơ-ron cho xấp xỉ](./03-on-tap-mang-no-ron-cho-xap-xi.md) để củng cố cấu trúc mạng, cách tính gradient và các lựa chọn tối ưu trước khi chuyển sang điều khiển với xấp xỉ hàm.
