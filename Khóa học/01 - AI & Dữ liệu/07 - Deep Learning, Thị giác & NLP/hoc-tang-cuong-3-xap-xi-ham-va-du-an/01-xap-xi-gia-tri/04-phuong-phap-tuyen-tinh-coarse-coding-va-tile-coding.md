---
id: "rl3--04"
title: "Phương pháp tuyến tính: coarse coding và tile coding"
description: "Giải thích cách thiết kế đặc trưng tuyến tính và vận dụng coarse coding, tile coding để cân bằng tổng quát hóa với khả năng phân biệt trạng thái."
order: 4
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "coarse-coding", "tile-coding"]
objectives:
  - "Giải thích cách véc-tơ đặc trưng và trọng số tạo thành xấp xỉ tuyến tính của hàm giá trị."
  - "So sánh gộp trạng thái, coarse coding và tile coding theo độ tổng quát hóa và khả năng phân biệt."
  - "Tính giá trị xấp xỉ từ các đặc trưng đang hoạt động và cập nhật trọng số bằng SGD."
  - "Đánh giá khi nào dùng tile coding và nhận diện giới hạn do số chiều, đặc trưng và bước học."
prerequisites:
  - "Mục tiêu của TD và TD tuyến tính"
assessment: true
---

# Phương pháp tuyến tính: coarse coding và tile coding
> [!SUMMARY] Tóm tắt nhanh
> Bài này cho thấy cách biểu diễn trạng thái bằng đặc trưng để mô hình tuyến tính khái quát từ trải nghiệm đã gặp sang trạng thái lân cận. Coarse coding và tile coding tạo ra những mẫu kích hoạt khác nhau, giúp cân bằng tốc độ học với độ phân biệt.

## 1. Tổng quan
Trong [Mục tiêu của TD và TD tuyến tính](./03-muc-tieu-cua-td-va-td-tuyen-tinh.md), ta đã thấy dự đoán có thể được biểu diễn bằng trọng số và đặc trưng. Bài này tập trung vào cách chọn đặc trưng để một cập nhật không chỉ tác động lên đúng một trạng thái. Trọng tâm là coarse coding và tile coding, đồng thời đặt chúng cạnh gộp trạng thái và các cơ sở khác như đa thức, Fourier. Cách biểu diễn quyết định mô hình học nhanh đến đâu và phân biệt các trạng thái gần nhau tốt đến mức nào.

## 2. Mục tiêu học tập
- [ ] Giải thích cách véc-tơ đặc trưng và trọng số tạo thành xấp xỉ tuyến tính của hàm giá trị.
- [ ] So sánh gộp trạng thái, coarse coding và tile coding theo độ tổng quát hóa và khả năng phân biệt.
- [ ] Tính giá trị xấp xỉ từ các đặc trưng đang hoạt động và cập nhật trọng số bằng SGD.
- [ ] Đánh giá khi nào dùng tile coding và nhận diện giới hạn do số chiều, đặc trưng và bước học.

## 3. Kiến thức cần chuẩn bị
Đọc trước [Mục tiêu của TD và TD tuyến tính](./03-muc-tieu-cua-td-va-td-tuyen-tinh.md). Cần nhớ rằng giá trị trạng thái $V^\pi(s)$ là kỳ vọng tổng phần thưởng chiết khấu khi theo chính sách $\pi$, và TD dùng mục tiêu từ phần thưởng cùng ước lượng ở trạng thái kế tiếp. Véc-tơ đặc trưng chỉ là một cách mã hóa trạng thái thành số để mô hình có thể tính toán.

## 4. Thử đoán trước
1. Nếu một trạng thái kích hoạt nhiều đặc trưng, một lần cập nhật sẽ ảnh hưởng đến những trạng thái nào?
2. Vì sao dùng các ô lớn thường khái quát tốt nhưng phân biệt kém?
3. Nhiều lưới chồng và dịch nhẹ có thể giúp mô hình phân biệt vị trí ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình tuyến tính và đặc trưng
Với trạng thái $s$, **feature vector** (véc-tơ đặc trưng) là $x(s)=(x_1(s),\ldots,x_d(s))$. Mỗi **basis function** (hàm cơ sở) $x_i(s)$ đo một khía cạnh trạng thái và ánh xạ từ tập trạng thái $\mathcal S$ sang số thực. Mô hình giá trị tuyến tính là

$$\hat v(s,w)=w^T x(s)=\sum_{i=1}^{d} w_i x_i(s).$$

Các thành phần $w_i$ là trọng số học được. “Tuyến tính” nói về tính tuyến tính theo trọng số, không bắt buộc trạng thái đầu vào phải xuất hiện tuyến tính: ta có thể đưa $s_1s_2$, bình phương, hay hàm cosine vào đặc trưng.

### 5.2. SGD và cập nhật TD bán gradient
Với mục tiêu vô hướng $U_t$, **stochastic gradient descent** (SGD, hạ gradient ngẫu nhiên) cập nhật

$$w_{t+1}=w_t+\alpha\bigl(U_t-\hat v(S_t,w_t)\bigr)x(S_t).$$

Sai số dự đoán nhân với véc-tơ đặc trưng điều chỉnh những trọng số đang góp phần tạo dự đoán. Với semi-gradient TD nhiều bước, thay $U_t$ bằng mục tiêu $G_{\tau:\tau+n}$ và dùng gradient của mô hình:

$$w\leftarrow w+\alpha\bigl[G_{\tau:\tau+n}-v(S_\tau,w)\bigr]\nabla v(S_\tau,w).$$

Ở đây $G$ cộng các phần thưởng từ thời điểm $\tau$ đến trước $\min(\tau+n,T)$, chiết khấu lần lượt; nếu $\tau+n<T$ thì cộng thêm $\gamma^n v(S_{\tau+n},w)$. Tập chạy kết thúc ở $T$, trạng thái kết thúc có giá trị bằng không. Trong một episode, thuật toán chỉ cập nhật khi $\tau=t-n+1\ge0$ và dừng sau khi $\tau=T-1$. SGD đơn giản, thuận tiện cho phân tích; nhiều kết quả hội tụ hữu ích của học máy áp dụng cho xấp xỉ tuyến tính. Tuy nhiên, điều đó không bảo đảm mọi bài toán TD hay mọi cách chọn bước đều hội tụ.

### 5.3. Đặc trưng đa thức và Fourier
Với hai biến trạng thái $s_1,s_2$, đặc trưng $(s_1,s_2)$ không thể biểu diễn tương tác tích giữa hai chiều. Có thể dùng $(1,s_1,s_2,s_1s_2)$: hằng số 1 cho phép hàm affine, còn tích nắm bắt tương tác. Một tập đặc trưng bậc cao có thể gồm $(1,s_1,s_2,s_1s_2,s_1^2,s_2^2,s_1s_2^2,s_1^2s_2,s_1^2s_2^2)$ để biểu diễn các tổ hợp bậc hai. Tổng quát, với $k$ chiều và số mũ $c_{i,j}\in\{0,1,\ldots,n\}$, đặc trưng dạng tích là $\prod_{j=1}^{k}s_j^{c_{i,j}}$; lấy đủ tổ hợp cho $(n+1)^k$ đặc trưng. Số lượng tăng theo hàm mũ, nên thường chỉ chọn tập con phù hợp với bài toán. Đa thức đơn giản, dễ hiểu nhưng có thể kém hiệu quả cho RL; đặc trưng tốt cần phản ánh không gian trạng thái và khái quát được sang dữ liệu mới.

**Fourier basis** (cơ sở Fourier) biểu diễn hàm tuần hoàn bằng tổng sine và cosine với các tần số khác nhau. Hàm tuần hoàn thỏa $f(x)=f(x+T)$; sine và cosine có chu kỳ $2\pi$. Nếu biết trước hàm, hệ số cơ sở có thể tính; đủ nhiều thành phần có thể xấp xỉ hàm tuần hoàn, và về lý thuyết số thành phần vô hạn cho xấp xỉ chính xác trong điều kiện thích hợp. Trong RL, hàm giá trị/chính sách thường chưa biết; Fourier có thể mô tả đặc tính toàn cục và được dùng trong xấp xỉ tuyến tính. Với miền một chiều $[0,1]$, cơ sở cosine bậc $n$ có $x_i(s)=\cos(i\pi s)$, $i=0,\ldots,n$ (liên hệ chu kỳ 2). Nhiều chiều: $x_i(s)=\cos(\pi s^T c_i)$, với mỗi thành phần $c_{i,j}\in\{0,\ldots,n\}$. $c=(0,0)$ là hằng; $(c_1,0)$ chỉ biến đổi theo chiều một; hai thành phần khác không tạo thành phần tương tác. Fourier cosine mô tả toàn cục tốt nhưng có thể rung gần điểm gián đoạn và kém ở đặc tính cục bộ nhanh. Số cơ sở cũng tăng theo hàm mũ theo chiều; ghi chú khóa học nêu rằng với $k\le5$ có thể cân nhắc dùng đủ tập bậc đã chọn, còn chiều cao hơn nên chọn tập con. Kiến thức miền có thể giới hạn tần số cao để giảm nhiễu.

### 5.4. Gộp trạng thái và coarse coding
**State aggregation** (gộp trạng thái) gán các trạng thái gần nhau vào một nhóm chung, như một ô vuông; thông thường các vùng phủ kín không gian và không chồng nhau, nhưng hình dạng nhóm có thể khác nhau. Đây là trường hợp đặc biệt của đặc trưng nhị phân: mỗi trạng thái bật một đặc trưng duy nhất. **Coarse coding** (mã hóa thô) tổng quát hóa ý tưởng đó bằng các vùng đặc trưng có thể chồng lấn. **Receptive field** (trường thụ cảm) của một đặc trưng là tập vị trí làm đặc trưng ấy hoạt động.

| Cách biểu diễn | Đặc trưng hoạt động tại một trạng thái | Tác động của cập nhật | Hệ quả |
|---|---|---|---|
| Gộp trạng thái | Một đặc trưng nhóm | Các trạng thái cùng nhóm đổi cùng nhau | Đơn giản, phân biệt thô |
| Coarse coding | Một hoặc nhiều trường thụ cảm | Mọi trạng thái chung đặc trưng hoạt động bị ảnh hưởng | Vùng chồng lấn tạo khái quát hóa linh hoạt |
| Tile coding | Một ô trong mỗi lớp lưới | Mẫu ô giao nhau xác định trạng thái | Tính nhanh, nhiều giao điểm tăng phân biệt |

Các vùng coarse coding có thể là tròn, elip hay vuông, không chỉ trong 2D. Trạng thái gần nhau thường chia sẻ đặc trưng; trong ví dụ minh họa của khóa học, số đặc trưng kích hoạt nằm từ một đến ba. Hợp các trường thụ cảm càng lớn thì cập nhật lan rộng, tổng quát hóa nhiều; vùng nhỏ hơn giúp phân biệt tốt hơn. Vòng tròn lớn lan đều theo nhiều hướng, còn elip dọc lan chủ yếu theo chiều dọc. Vì hai trạng thái có thể chia sẻ một số đặc trưng, không thể thay đổi giá trị một trạng thái mà không ảnh hưởng trạng thái khác.

### 5.5. Tile coding
**Tile coding** (mã hóa ô) là một dạng coarse coding: mỗi **tiling** (lớp phủ lưới) chia không gian thành các ô, và nhiều lưới được dịch nhẹ rồi chồng lên nhau. Mỗi trạng thái kích hoạt một ô trong mỗi lớp. Kích thước ô lớn tăng tổng quát hóa; nhiều lớp dịch nhẹ tạo nhiều giao điểm, tăng khả năng phân biệt. Ô chữ nhật thay vì vuông cho phép co giãn theo chiều, kiểm soát mức tổng quát hóa riêng từng chiều. Dịch chuyển ngẫu nhiên có thể làm mức tổng quát hóa đồng đều và gần dạng cầu hơn; các lưới đều dễ tra ô nhanh.

## 6. Giải thích chi tiết
Một cập nhật ở $s$ đổi $w_i$ chỉ với những $i$ mà $x_i(s)\ne0$. Vì dự đoán của trạng thái khác $s'$ cũng dùng các trọng số ấy, $\hat v(s')$ đổi nếu $x(s')$ chia sẻ đặc trưng hoạt động. Đây là cơ chế tổng quát hóa, đồng thời là nguồn gây mất khả năng phân biệt. Hình dạng, kích thước, vị trí và mức chồng lấn quyết định mức độ lan truyền. Thêm nhiều đặc trưng nhỏ thường tăng phân biệt nhưng cần nhiều tham số và dữ liệu.

> [!TIP] Chọn hình học
> Nếu sai số thay đổi chủ yếu theo một chiều, hãy cân nhắc ô chữ nhật hoặc co giãn miền theo chiều đó. Nếu chưa có kiến thức miền, nhiều tiling dịch nhẹ là điểm khởi đầu thực dụng trong không gian ít chiều.

Tile coding có nhiều tham số hơn gộp trạng thái nhưng vẫn có thể học nhanh: mỗi mẫu chỉ kích hoạt một số đặc trưng cố định, nhỏ hơn tổng số ô. Với véc-tơ nhị phân, tích vô hướng chỉ cần cộng trọng số của ô đang hoạt động. Ghi chú khóa học đưa ví dụ hai bộ mã hóa, mỗi bộ có bốn ô; con cá giao ô số 1 màu tím và ô số 4 màu cam, tổng trọng số hoạt động cho giá trị 2. Đây là phép cộng trọng số của các ô giao nhau; không cần duyệt mọi ô.

> [!WARNING] Chiều cao
> Lưới đầy đủ tạo số ô tăng theo hàm mũ theo số chiều. Tile coding hợp hơn với môi trường ít chiều; khi chiều cao, cần chọn đặc trưng, phân rã hoặc biểu diễn khác thay vì mặc định tạo toàn bộ tổ hợp.

Bước học $\alpha$ điều khiển độ lớn cập nhật. Lý thuyết xấp xỉ ngẫu nhiên có điều kiện cho dãy bước giảm chậm để hội tụ, nhưng học có thể chậm. Quy tắc cổ điển $\alpha_t=1/t$ không phù hợp nói chung với TD, bài toán phi trạng thái ổn định hay xấp xỉ hàm. Bình phương tối thiểu tuyến tính có thể cần quá nhiều tham số ở bài toán lớn. Một quy tắc gợi ý cho SGD tuyến tính là chọn bước tỷ lệ nghịch với kỳ vọng bình phương chuẩn đặc trưng, $\alpha\propto1/\mathbb E[\|x\|^2]$; nó hợp lý khi độ dài véc-tơ đặc trưng ổn định. Đây không phải công thức phổ quát đảm bảo hội tụ. Thực tế, bước học thường vẫn phải chọn thủ công và đánh giá.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ký hiệu quy tắc bước trong tài liệu khóa học bị thiếu/nhầm phần bình phương và chuẩn của véc-tơ. Dạng chuẩn hóa thường dùng có dạng tỷ lệ nghịch với $\mathbb E[\|x\|^2]$; đây là gợi ý thực hành, không phải bảo đảm hội tụ cho mọi bài toán. Mệnh đề “phương pháp tuyến tính thường đảm bảo tối ưu” cũng cần giới hạn: tính chất hội tụ phụ thuộc thuật toán, mục tiêu, dữ liệu và điều kiện bước học.

## 7. Ví dụ minh họa
Giả sử robot cân bằng một cột, trạng thái gồm góc nghiêng $s_1$ và vận tốc góc $s_2$. Đặc trưng chỉ gồm $(s_1,s_2)$ khiến mô hình không thể biểu diễn riêng rằng vận tốc cao có thể tốt ở góc nhỏ nhưng xấu ở góc lớn. Thêm tích $s_1s_2$ cho phép biểu diễn tương tác.

Giả sử dùng hai tiling nhị phân và trạng thái hiện tại kích hoạt hai đặc trưng có trọng số lần lượt $0.7$ và $1.3$. Các đặc trưng khác bằng 0. Khi đó $\hat v(s)=0.7+1.3=2$ (tính tay). Nếu mục tiêu $U=3$ và $\alpha=0.1$, sai số là $1$, nên mỗi trọng số đang hoạt động tăng $0.1$ theo cập nhật SGD; trạng thái lân cận dùng chung một ô cũng đổi giá trị. Lý do dùng hai lưới dịch là để các trạng thái lân cận đôi khi chia sẻ một ô nhưng một vị trí khác có thể nhận mẫu giao ô riêng, cải thiện phân biệt.

## 8. Thực hành
Một trạng thái trong môi trường 2D kích hoạt ba đặc trưng nhị phân có trọng số $0.4$, $-0.2$, $0.8$. Mục tiêu dự đoán là $1.5$ và $\alpha=0.1$. Hãy tính giá trị hiện tại, sai số và trọng số mới của ba đặc trưng hoạt động theo SGD; sau đó nêu vì sao trạng thái khác dùng chung một đặc trưng bị ảnh hưởng.

- [ ] Tính tích vô hướng giữa trọng số và véc-tơ đặc trưng.
- [ ] Tính sai số mục tiêu trừ dự đoán.
- [ ] Cập nhật từng trọng số đang hoạt động.
- [ ] Giải thích tác động lên trạng thái lân cận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giá trị hiện tại là $0.4-0.2+0.8=1.0$. Sai số là $1.5-1.0=0.5$. Mỗi đặc trưng đang hoạt động có giá trị 1 nên trọng số tăng $0.1\times0.5=0.05$; trọng số mới lần lượt là $0.45$, $-0.15$, $0.85$. Trạng thái lân cận chia sẻ một đặc trưng dùng trọng số vừa đổi, nên dự đoán của nó cũng đổi.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tuyến tính theo trọng số với tuyến tính theo trạng thái** — mô hình tuyến tính vẫn dùng được tích, bình phương hay cosine làm đặc trưng.
- **Nhầm tổng quát hóa với độ chính xác** — lan cập nhật rộng giúp học từ trạng thái lân cận nhưng có thể làm mờ khác biệt thật.
- **Nhầm coarse coding với gộp trạng thái** — coarse coding cho phép receptive field chồng lấn, còn gộp thường tạo các nhóm rời nhau.
- **Nhầm nhiều tiling với nhiều ô hoạt động tùy ý** — mỗi lớp lưới thường bật một ô; số đặc trưng hoạt động cố định theo số lớp.

## 10. Giải thích bằng lời của bạn
1. Vì sao một đặc trưng có thể làm nhiều trạng thái thay đổi sau cập nhật?
2. Coarse coding khác gộp trạng thái ở điểm cốt lõi nào?
3. Tile coding tạo thêm khả năng phân biệt bằng cách nào?
4. Khi nào kích thước ô lớn là lựa chọn có rủi ro?

## 11. Câu hỏi ôn tập

### Câu 1
Trong mô hình tuyến tính $\hat v(s,w)=w^Tx(s)$, điều gì làm dự đoán thay đổi khi cập nhật tại $s$?

A. Mọi trọng số đều luôn đổi cùng lượng, bất kể đặc trưng nào hoạt động.  
B. Các trọng số gắn với đặc trưng khác không tại $s$ được điều chỉnh theo sai số.  
C. Chỉ tọa độ trạng thái đầu tiên được thay, còn véc-tơ trọng số giữ nguyên.  
D. Mô hình phải tính lại toàn bộ trạng thái trong không gian trước khi cập nhật.  

**Đáp án:** B. **Giải thích:** gradient theo trọng số là véc-tơ đặc trưng; các thành phần bằng không không nhận cập nhật trong quy tắc này.

### Câu 2
Một hàm giá trị phụ thuộc tương tác giữa góc và vận tốc góc. Bộ đặc trưng nào trực tiếp thêm thành phần tương tác?

A. $(s_1,s_2)$, vì hai biến đã xuất hiện riêng lẻ.  
B. $(1,s_1,s_2,s_1s_2)$, vì tích biểu diễn kết hợp hai biến.  
C. $(1,s_1,s_2)$, vì hằng số tự tạo ra tích giữa hai chiều.  
D. $(s_1^2,s_2^2)$, vì bình phương luôn tương đương tích chéo.  

**Đáp án:** B. **Giải thích:** thành phần $s_1s_2$ biểu diễn tương tác; các thành phần riêng lẻ hay bình phương không thay thế trực tiếp nó.

### Câu 3
Điều nào mô tả đúng coarse coding?

A. Mỗi trạng thái bật đúng một đặc trưng và các nhóm luôn rời nhau.  
B. Mỗi đặc trưng đại diện duy nhất một giá trị vô hướng của phần thưởng.  
C. Các trường thụ cảm có thể chồng lấn và trạng thái kích hoạt nhiều đặc trưng.  
D. Mô hình lưu một bảng giá trị đầy đủ, không dùng trọng số.  

**Đáp án:** C. **Giải thích:** vùng chồng lấn tạo mẫu đặc trưng chung cho trạng thái lân cận, khác gộp rời nhau.

### Câu 4
Tile coding có các lớp lưới dịch nhẹ. Hai lợi ích trực tiếp nào có thể đạt được? (chọn nhiều)

A. Tạo các giao điểm nhỏ giúp phân biệt một số trạng thái gần nhau tốt hơn.  
B. Loại bỏ hoàn toàn ảnh hưởng giữa các trạng thái dùng chung ô.  
C. Giữ số đặc trưng hoạt động cố định theo số lớp lưới.  
D. Đảm bảo hàm giá trị chính xác cho mọi không gian trạng thái.  

**Đáp án:** A, C. **Giải thích:** các lớp tạo mẫu giao ô phong phú hơn, mỗi lớp bật một ô; chia sẻ đặc trưng và giới hạn xấp xỉ vẫn còn.

### Câu 5
Đúng hay sai: cơ sở đa thức đầy đủ bậc n trên k chiều có thể cần $(n+1)^k$ đặc trưng, nên số chiều làm số lượng tăng nhanh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** mỗi chiều có n+1 lựa chọn số mũ trong tập đặc trưng tích đầy đủ, tạo tăng trưởng theo hàm mũ.

### Câu 6
Điều nào là giới hạn cần nhớ khi dùng Fourier cosine?

A. Nó chỉ biểu diễn được hàm hằng, không có tần số.  
B. Nó không thể được dùng trong xấp xỉ tuyến tính.  
C. Nó có thể khó biểu diễn đặc tính cục bộ nhanh và rung gần điểm gián đoạn.  
D. Số cơ sở giảm khi số chiều trạng thái tăng.  

**Đáp án:** C. **Giải thích:** Fourier mô tả cấu trúc toàn cục tốt, nhưng điểm nhảy và đặc tính cục bộ khó hơn; số cơ sở tăng nhanh theo chiều.

### Câu 7
Vì sao quy tắc $\alpha_t=1/t$ không phải lựa chọn phổ quát cho TD với xấp xỉ hàm?

A. Bước luôn tăng quá nhanh và làm mọi trọng số bằng không ngay lập tức.  
B. Điều kiện lý thuyết tổng quát không bảo đảm phù hợp với TD hay bài toán phi trạng thái ổn định.  
C. TD không sử dụng phần thưởng nên không có sai số để tối ưu.  
D. Bước học chỉ có ý nghĩa khi mọi trạng thái đều có đặc trưng một-hot.  

**Đáp án:** B. **Giải thích:** điều kiện giảm bước của xấp xỉ ngẫu nhiên không tự động giải quyết tính chất của TD và môi trường phi trạng thái ổn định.

### Câu 8
Nêu mối đánh đổi chính khi tăng kích thước trường thụ cảm của đặc trưng trong coarse coding.

**Đáp án:** Trường thụ cảm lớn làm cập nhật lan tới nhiều trạng thái, nên tăng tổng quát hóa và thường giảm khả năng phân biệt. Trường nhỏ giúp phân biệt trạng thái tốt hơn nhưng khái quát ít hơn.

## 12. Tóm tắt kiến thức
- Mô hình tuyến tính tính giá trị bằng tích vô hướng giữa trọng số và véc-tơ đặc trưng; đặc trưng quyết định khả năng biểu diễn và tổng quát hóa.
- Gộp trạng thái dùng nhóm rời nhau; coarse coding cho phép các trường thụ cảm chồng lấn.
- Tile coding chồng nhiều lưới dịch nhẹ, tính nhanh nhờ chỉ xét các ô hoạt động và tăng khả năng phân biệt.
- Đặc trưng đa thức nắm bắt tương tác nhưng tăng theo hàm mũ theo chiều; Fourier mô tả toàn cục và có hạn chế với điểm gián đoạn, đặc tính cục bộ.
- Kích thước vùng và bước học cần phù hợp bài toán; không có lựa chọn phổ quát bảo đảm mọi trường hợp.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án.
- Reinforcement Learning: An Introduction
- Linear Methods, State Aggregation, Coarse Coding và Tile Coding
- Stochastic Approximation

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Dự đoán với xấp xỉ hàm](./05-on-tap-du-doan-voi-xap-xi-ham.md) để củng cố cách chọn biểu diễn và đọc các phép cập nhật trước khi chuyển sang mạng nơ-ron.
