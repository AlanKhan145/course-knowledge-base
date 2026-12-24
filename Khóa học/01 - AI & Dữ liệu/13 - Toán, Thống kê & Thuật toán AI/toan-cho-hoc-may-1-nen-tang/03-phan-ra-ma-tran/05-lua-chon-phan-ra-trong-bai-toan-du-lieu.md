---
id: "toan-hoc-may--16"
title: "Lựa chọn phân rã trong bài toán dữ liệu"
description: "So sánh điều kiện và đầu ra của chéo hóa, Cholesky, SVD để chọn cách phân tích hoặc nén ma trận phù hợp."
order: 5
duration: 28
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "phan-ra-ma-tran", "svd", "du-lieu"]
objectives:
  - "So sánh điều kiện áp dụng và đầu ra của chéo hóa, Cholesky và SVD."
  - "Giải thích cách đọc các thành phần trong từng phân rã."
  - "Vận dụng SVD để mô tả xấp xỉ hạng thấp và nén dữ liệu."
  - "Nhận diện giới hạn khi diễn giải trị riêng và kết quả phân rã."
prerequisites:
  - "Phân rã giá trị kỳ dị và xấp xỉ hạng thấp"
assessment: true
---

# Lựa chọn phân rã trong bài toán dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp chọn phân rã dựa trên dạng ma trận, cấu trúc cần có và mục tiêu phân tích. Chọn đúng cách phân rã giúp tính toán có ý nghĩa hơn, nhưng không biến các con số thành kết luận thống kê nếu dữ liệu và mô hình chưa hỗ trợ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong bài toán học máy, bảng dữ liệu thường được biểu diễn thành ma trận: hàng có thể là đối tượng, cột là đặc trưng. Phân rã ma trận thay một ma trận bằng tích của các ma trận có cấu trúc đơn giản hơn, qua đó làm lộ ra hướng biến đổi, mức co giãn hoặc quan hệ giữa các chiều. Bài trước đã giới thiệu SVD và xấp xỉ hạng thấp; ở đây ta đặt SVD cạnh chéo hóa và Cholesky để biết khi nào dùng mỗi phương pháp. Trọng tâm là lựa chọn theo câu hỏi cần trả lời, không phải ghi nhớ tên phân rã như một công thức dùng cho mọi dữ liệu.

## 2. Mục tiêu học tập

- [ ] So sánh điều kiện áp dụng và đầu ra của chéo hóa, Cholesky và SVD.
- [ ] Giải thích cách đọc các thành phần trong từng phân rã.
- [ ] Vận dụng SVD để mô tả xấp xỉ hạng thấp và nén dữ liệu.
- [ ] Nhận diện giới hạn khi diễn giải trị riêng và kết quả phân rã.

## 3. Kiến thức cần chuẩn bị

Đọc [Phân rã giá trị kỳ dị và xấp xỉ hạng thấp](./04-phan-ra-gia-tri-ky-di-va-xap-xi-hang-thap.md) trước. Cần nhớ hạng của ma trận là số chiều độc lập được mô tả bởi các cột (tương đương các hàng), và véc-tơ trực chuẩn là các véc-tơ vuông góc, mỗi véc-tơ có độ dài 1. Ma trận vuông có cùng số hàng và cột; ma trận đối xứng thỏa $A=A^\top$.

## 4. Thử đoán trước

1. Nếu ma trận dữ liệu có số hàng khác số cột, phương pháp nào trong ba phương pháp luôn có thể áp dụng?
2. Ma trận hiệp phương sai đối xứng xác định dương thường gợi ý dùng phân rã nào?
3. Một trị riêng lớn có đủ để kết luận rằng một đặc trưng “quan trọng” trong dữ liệu thực tế không?

## 5. Kiến thức cốt lõi

### 5.1. Ba cách phân rã, ba câu hỏi

**Eigendecomposition** (chéo hóa hay phân rã trị riêng) biểu diễn ma trận vuông $A$ dưới dạng $A=PDP^{-1}$ nếu ma trận có đủ véc-tơ riêng độc lập để tạo thành một cơ sở. Các cột của $P$ là véc-tơ riêng; các phần tử đường chéo của $D$ là trị riêng. Với ma trận đối xứng thực, có thể chọn cơ sở véc-tơ riêng trực chuẩn và viết $A=PDP^\top$.

**Cholesky decomposition** (phân rã Cholesky) viết ma trận đối xứng xác định dương thành $A=LL^\top$, với $L$ tam giác dưới và đường chéo dương. Nó nhắm tới tính toán hiệu quả với ma trận có cấu trúc này, chứ không nhằm mô tả mọi ma trận vuông.

**Singular value decomposition**, viết tắt **SVD** (phân rã giá trị kỳ dị), viết mọi ma trận thực $A\in\mathbb R^{m\times n}$ thành $A=U\Sigma V^\top$. Hai ma trận $U,V$ trực giao; $Sigma$ chứa các giá trị kỳ dị không âm. SVD dùng được cho ma trận chữ nhật và luôn tồn tại.

| Phương pháp | Điều kiện áp dụng | Đầu ra | Cách đọc chính |
|---|---|---|---|
| Chéo hóa | Ma trận vuông có đủ véc-tơ riêng độc lập; ma trận đối xứng thực luôn chéo hóa được | $P,D,P^{-1}$; trường hợp đối xứng có $P^\top$ | Trục riêng và hệ số co giãn trên từng trục |
| Cholesky | Ma trận đối xứng xác định dương | $L,L^\top$ với $A=LL^\top$ | Một nhân tử tam giác để giải hệ hoặc tính toán với ma trận xác định dương |
| SVD | Mọi ma trận thực chữ nhật hoặc vuông | $U,\Sigma,V^\top$ | Hướng đầu vào, độ co giãn, hướng đầu ra |

### 5.2. Nhìn các phân rã như chuỗi thao tác

Trong chéo hóa, $P^{-1}$ đổi tọa độ sang cơ sở véc-tơ riêng, $D$ co giãn từng trục, rồi $P$ đưa kết quả về tọa độ ban đầu. Với ma trận đối xứng, hai lần đổi cơ sở dùng phép quay hoặc phản xạ trực giao.

Trong Cholesky, $L^\top$ rồi $L$ ghép lại đúng phép biến đổi do $A$ tạo ra. Không nên đọc cột của $L$ như các véc-tơ riêng: chúng là nhân tử tam giác, không phải trục riêng nói chung.

Trong SVD, $V^\top$ đổi tọa độ đầu vào, $\Sigma$ co giãn và có thể tăng hoặc giảm số chiều, rồi $U$ định hướng kết quả trong không gian đầu ra. $v_i$ là véc-tơ kỳ dị phải, $u_i$ là véc-tơ kỳ dị trái; chúng liên hệ qua $Av_i=\sigma_i u_i$. Giá trị kỳ dị lớn biểu thị hướng đầu vào mà phép biến đổi khuếch đại mạnh.

### 5.3. Liên hệ giữa trị riêng và giá trị kỳ dị

Với ma trận $A$, các véc-tơ kỳ dị phải là véc-tơ riêng của $A^\top A$, còn véc-tơ kỳ dị trái là véc-tơ riêng của $AA^\top$. Giá trị kỳ dị khác không là căn bậc hai của các trị riêng khác không của hai ma trận này. Vì vậy SVD có thể tận dụng cấu trúc phổ của ma trận đối xứng, nhưng không đồng nhất với chéo hóa của $A$ trong trường hợp tổng quát. Riêng ma trận đối xứng xác định dương, SVD và phân rã trị riêng có thể chọn cùng cơ sở trực chuẩn; các giá trị kỳ dị bằng trị riêng dương.

### 5.4. Chọn theo mục tiêu

```mermaid
flowchart TD
A["Ma trận và mục tiêu"] --> B["Vuông, cần hướng riêng"]
A --> C["Đối xứng xác định dương"]
A --> D["Bất kỳ hình dạng, cần cấu trúc"]
B --> E["Xem xét chéo hóa"]
C --> F["Xem xét Cholesky"]
D --> G["Xem xét SVD"]
G --> H["Xấp xỉ hạng thấp hoặc phân tích hướng"]
```

## 6. Giải thích chi tiết

### 6.1. Khi nào chéo hóa hữu ích?

Chéo hóa phù hợp khi câu hỏi xoay quanh cách một phép biến đổi vuông tác động theo các hướng riêng. Nếu $A=PDP^{-1}$, phép tính lũy thừa trở nên dễ đọc: $A^q=PD^qP^{-1}$ với số nguyên dương $q$. Nếu $D$ có trị riêng lớn về độ lớn, thành phần theo hướng riêng tương ứng có thể tăng mạnh qua các lần áp dụng; trị riêng gần 0 làm thành phần đó suy giảm.

Điều kiện “đủ véc-tơ riêng độc lập” quan trọng. Một ma trận vuông có thể không chéo hóa được, dù vẫn khả nghịch. Chẳng hạn phép quay trong mặt phẳng có thể không có véc-tơ riêng thực nào. Khi ma trận đối xứng thực, định lý phổ đảm bảo có cơ sở trực chuẩn véc-tơ riêng, nên việc diễn giải sạch hơn. Dù vậy, việc tìm trị riêng không tự trả lời câu hỏi về chất lượng dữ liệu hay ý nghĩa thực tiễn của từng hướng.

### 6.2. Khi nào Cholesky hữu ích?

Cholesky là lựa chọn tự nhiên nếu ma trận đối xứng xác định dương. Ví dụ quen thuộc là ma trận hiệp phương sai trong mô hình Gaussian không suy biến. Có thể dùng nhân tử tam giác để giải hệ tuyến tính mà không cần tạo nghịch đảo tường minh; trong mô phỏng, nhân tử cũng giúp biến đổi nhiễu độc lập thành véc-tơ có cấu trúc hiệp phương sai mong muốn.

Phân rã tồn tại duy nhất với quy ước $L$ tam giác dưới có đường chéo dương. Nếu ma trận chỉ bán xác định dương, suy biến hoặc không đối xứng, dạng Cholesky chuẩn này có thể không áp dụng trực tiếp. Sai số làm tròn cũng có thể khiến một ma trận vốn gần xác định dương bị đánh giá không phù hợp; khi đó cần kiểm tra cách tạo ma trận và phương pháp số đang dùng. Không nên dùng Cholesky chỉ vì ma trận “trông gần đối xứng”.

### 6.3. SVD cho dữ liệu và nén

SVD đặc biệt hữu ích khi bảng dữ liệu chữ nhật. Nếu giữ $k$ thành phần đầu, ta được $A_{(k)}=\sum_{i=1}^{k}\sigma_i u_i v_i^\top$. Mỗi số hạng là ma trận hạng một; cộng $k$ số hạng tạo xấp xỉ có hạng không quá $k$. Theo định lý Eckart–Young, đây là xấp xỉ hạng không quá $k$ tốt nhất theo chuẩn phổ. Sai số chuẩn phổ bằng $\sigma_{k+1}$, nếu còn giá trị kỳ dị tiếp theo.

Cách lưu đầy đủ ma trận cần $mn$ số. Dạng rút gọn hạng $k$ cần khoảng $k(m+n+1)$ số để lưu véc-tơ trái, véc-tơ phải và giá trị kỳ dị. Khi con số này nhỏ hơn $mn$, lưu xấp xỉ có thể tiết kiệm bộ nhớ. Đổi lại, dữ liệu bị mất một phần thông tin; chọn $k$ cần gắn với mức sai số chấp nhận được và mục tiêu sử dụng.

SVD cũng thường ổn định hơn các cách dựa trên nghịch đảo trực tiếp trong một số bài toán số, nhưng không có nghĩa mọi cách triển khai SVD đều miễn nhiễm với sai số. Tính SVD đầy đủ có thể tốn kém với ma trận lớn; bài toán thực tế có thể dùng thuật toán SVD rút gọn hoặc ngẫu nhiên. Hiệu năng phụ thuộc kích thước, cấu trúc dữ liệu, thư viện và phần cứng.

> [!TIP] Mẹo chọn
> Trước hết hỏi ma trận có vuông không, có đối xứng xác định dương không, rồi hỏi cần giải hệ, đọc hướng riêng hay nén dữ liệu. Ba câu hỏi này thường thu hẹp lựa chọn nhanh hơn việc bắt đầu từ tên thuật toán.

> [!WARNING] Cẩn trọng
> Trị riêng lớn không mặc nhiên là “đặc trưng quan trọng”, “nguyên nhân” hay tín hiệu có ý nghĩa thống kê. Ý nghĩa phụ thuộc ma trận đang xét, cách chuẩn hóa dữ liệu, đơn vị đo, nhiễu, mẫu quan sát và câu hỏi nghiên cứu. Với ma trận chuyển vị không đối xứng, trị riêng thậm chí có thể phức; cần biết cấu trúc và ngữ cảnh trước khi diễn giải.

## 7. Ví dụ minh họa

Giả sử nhóm phân tích có ma trận $X$ gồm nhiều người ở hàng và các thuộc tính đo được ở cột; số người khác số thuộc tính. Mục tiêu là tạo bản lưu gọn hơn mà vẫn giữ mẫu hình chính. Ta chọn SVD vì $X$ chữ nhật và mục tiêu là nén, không phải phân tích một phép biến đổi vuông.

Các bước:

1. Viết $X=U\Sigma V^\top$. Các giá trị kỳ dị được sắp giảm dần; những số đầu tiên đại diện cho các thành phần co giãn mạnh nhất.
2. Chọn một số thành phần $k$ nhỏ hơn hạng đầy đủ, dựa trên sai số chấp nhận được và mục đích downstream. Không chọn chỉ vì một con số trông thuận tiện.
3. Tạo $X_{(k)}=\sum_{i=1}^{k}\sigma_i u_i v_i^\top$. Mỗi thành phần bổ sung một mẫu kết hợp giữa phía hàng và phía cột.
4. Lưu các thành phần đã giữ thay vì từng phần tử của $X$. Có thể so sánh kích thước lưu trữ theo $mn$ và $k(m+n+1)$; đây là phép đếm số ô cần lưu, không phải cam kết về tỷ lệ nén thực tế.
5. Kiểm tra sai số tái tạo và xem xấp xỉ có còn hữu ích cho tác vụ không. Một xấp xỉ tốt theo chuẩn phổ không nhất thiết giữ mọi chi tiết quan trọng cho từng ứng dụng.

Nếu thay mục tiêu thành giải hệ với ma trận hiệp phương sai đối xứng xác định dương, Cholesky có thể phù hợp hơn. Nếu cần hiểu trục riêng của một ma trận vuông đối xứng, chéo hóa trực chuẩn là cách đọc trực tiếp.

## 8. Thực hành

Giả sử một nhóm lưu bảng $X\in\mathbb R^{p\times q}$, với $p\ne q$, và muốn giảm bộ nhớ bằng cách giữ các mẫu hình nổi bật. Họ cũng có ma trận $C$ đối xứng xác định dương dùng trong một phép giải hệ.

- [ ] Chọn phân rã phù hợp cho $X$ và nêu lý do.
- [ ] Viết dạng xấp xỉ hạng $k$.
- [ ] Nêu công thức đếm số số cần lưu trong biểu diễn hạng $k$.
- [ ] Chọn phân rã phù hợp cho $C$ và nêu điều kiện đã dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với $X$ chữ nhật và mục tiêu nén, dùng SVD: $X=U\Sigma V^\top$, rồi giữ $X_{(k)}=\sum_{i=1}^{k}\sigma_i u_i v_i^\top$. Biểu diễn rút gọn lưu $k(p+q+1)$ số, so với $pq$ số ban đầu. Với $C$, Cholesky phù hợp vì đề đã cho $C$ đối xứng xác định dương, nên có $C=LL^\top$ với $L$ tam giác dưới và đường chéo dương.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Cholesky với chéo hóa** — Cholesky tạo nhân tử tam giác cho ma trận đối xứng xác định dương; chéo hóa dùng véc-tơ riêng và ma trận đường chéo.
- **Nhầm SVD với phân rã trị riêng của $A$** — SVD áp dụng cả ma trận chữ nhật; các véc-tơ riêng liên quan trực tiếp là của $A^\top A$ và $AA^\top$.
- **Nhầm giá trị kỳ dị với trị riêng có dấu** — Giá trị kỳ dị luôn không âm; trị riêng có thể âm hoặc phức tùy ma trận.
- **Nhầm xấp xỉ tốt với dữ liệu không mất mát** — Giữ ít thành phần làm giảm số lưu nhưng bỏ phần dư, nên cần đánh giá sai số và tác dụng.

## 10. Giải thích bằng lời của bạn

1. Hãy nêu một đặc điểm của ma trận khiến bạn cân nhắc Cholesky.
2. Vì sao SVD phù hợp với bảng chữ nhật hơn chéo hóa thông thường?
3. Xấp xỉ hạng thấp đánh đổi điều gì để tiết kiệm bộ nhớ?
4. Cần thêm thông tin nào trước khi diễn giải trị riêng là có ý nghĩa thống kê?

## 11. Câu hỏi ôn tập

### Câu 1

Một ma trận thực chữ nhật bất kỳ cần được phân rã tổng quát. Phương pháp nào luôn tồn tại?

A. Cholesky với mọi ma trận chữ nhật  
B. Chéo hóa với mọi ma trận vuông  
C. SVD với mọi ma trận thực  
D. Cholesky sau khi đổi thứ tự các hàng  

**Đáp án:** C. **Giải thích:** SVD tồn tại với mọi ma trận thực, kể cả chữ nhật; Cholesky cần đối xứng xác định dương và chéo hóa cần ma trận vuông cùng đủ véc-tơ riêng độc lập.

### Câu 2

Một ma trận đối xứng xác định dương $C$ cần được phân tích để giải hệ tuyến tính. Lựa chọn nào thường phù hợp?

A. Cholesky, với $C=LL^\top$  
B. SVD chỉ vì $C$ có đường chéo  
C. Chéo hóa không cần kiểm tra cấu trúc  
D. Phép chiếu lên một ma trận hạng một  

**Đáp án:** A. **Giải thích:** Điều kiện của Cholesky được thỏa mãn và nhân tử tam giác hỗ trợ giải hệ hiệu quả; các lựa chọn khác không tận dụng điều kiện đã cho.

### Câu 3

Trong SVD $A=U\Sigma V^\top$, giữ $k$ thành phần đầu tạo ra biểu thức nào?

A. $U+\Sigma+V^\top$  
B. $\sum_{i=1}^{k}\sigma_i u_i v_i^\top$  
C. $PDP^{-1}$ với mọi ma trận chữ nhật  
D. $A^{-1}$ nếu $k$ nhỏ hơn hạng  

**Đáp án:** B. **Giải thích:** Mỗi thành phần là một tích ngoài hạng một được nhân với giá trị kỳ dị; tổng $k$ thành phần là xấp xỉ hạng không quá $k$.

### Câu 4

Khi nào chéo hóa một ma trận vuông thực là khả thi theo dạng $A=PDP^{-1}$?

A. Khi mọi phần tử ngoài đường chéo bằng 0  
B. Khi định thức khác 0, bất kể véc-tơ riêng  
C. Khi ma trận có đủ véc-tơ riêng độc lập  
D. Khi ma trận có kích thước lớn hơn một  

**Đáp án:** C. **Giải thích:** Các véc-tơ riêng phải tạo thành một cơ sở. Khả nghịch hay kích thước không tự bảo đảm điều kiện đó.

### Câu 5

SVD và chéo hóa có các tính chất nào sau đây? (chọn nhiều)

A. SVD dùng được cho ma trận chữ nhật.  
B. SVD có các véc-tơ kỳ dị trực chuẩn ở hai phía.  
C. Chéo hóa luôn tồn tại với mọi ma trận vuông.  
D. Trong SVD, các giá trị kỳ dị không âm.  

**Đáp án:** A, B, D. **Giải thích:** SVD áp dụng tổng quát, hai ma trận véc-tơ kỳ dị là trực giao và giá trị kỳ dị không âm. Chéo hóa không tồn tại cho mọi ma trận vuông.

### Câu 6

Đúng hay sai: Chỉ cần một ma trận có trị riêng lớn thì có thể kết luận đặc trưng tương ứng có ý nghĩa thống kê và gây ra kết quả quan sát.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trị riêng là thuộc tính đại số của ma trận; kết luận thống kê hoặc nhân quả cần mô hình, cách chuẩn hóa, dữ liệu và bằng chứng thích hợp.

### Câu 7

Nêu ngắn gọn một lợi ích và một giới hạn của xấp xỉ hạng thấp bằng SVD khi lưu bảng dữ liệu.

**Đáp án:** Xấp xỉ hạng thấp có thể giảm số lượng giá trị cần lưu và giữ các thành phần biến đổi mạnh nhất. Đổi lại, phần bị loại bỏ gây sai số, nên cần chọn hạng theo mục tiêu và kiểm tra chất lượng tái tạo.

## 12. Tóm tắt kiến thức

- Chéo hóa cần ma trận vuông có đủ véc-tơ riêng độc lập; ma trận đối xứng thực luôn chéo hóa được bằng cơ sở trực chuẩn.
- Cholesky dành cho ma trận đối xứng xác định dương và tạo tích $LL^\top$ với $L$ tam giác dưới.
- SVD tồn tại cho mọi ma trận thực, kể cả chữ nhật, và tách hướng đầu vào, co giãn và hướng đầu ra.
- Giữ $k$ thành phần SVD cho xấp xỉ hạng thấp tối ưu theo chuẩn phổ; nén tiết kiệm bộ nhớ nhưng có mất mát.
- Trị riêng tự thân không chứng minh ý nghĩa thống kê, quan hệ nhân quả hay tầm quan trọng thực tiễn.

## 13. Tài liệu tham khảo

- Toán cho học máy I: Nền tảng
- Mathematics for Machine Learning
- Đại số tuyến tính số
- Định lý Eckart–Young

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Phân rã ma trận](./06-on-tap-phan-ra-ma-tran.md) để hệ thống hóa điều kiện áp dụng và cách diễn giải các phân rã đã học.
