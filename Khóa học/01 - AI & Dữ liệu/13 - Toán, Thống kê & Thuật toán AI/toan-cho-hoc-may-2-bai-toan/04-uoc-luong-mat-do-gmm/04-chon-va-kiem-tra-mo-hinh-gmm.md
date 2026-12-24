---
id: "toan-hoc-may-2--19"
title: "Chọn và kiểm tra mô hình GMM"
description: "So sánh số thành phần và cấu trúc hiệp phương sai, đồng thời chẩn đoán hội tụ và suy biến để chọn GMM phù hợp."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "gmm", "density-estimation", "model-selection"]
objectives:
  - "Giải thích cách chọn số thành phần GMM bằng kiểm định chéo và tiêu chí thông tin."
  - "So sánh cấu trúc hiệp phương sai và cách khởi tạo khi khớp GMM."
  - "Nhận biết hội tụ kém và ma trận hiệp phương sai suy biến qua log hợp lý và cấu trúc tham số."
  - "Phân biệt phân cụm xác suất với phân cụm cứng và so sánh GMM với mật độ phi tham số."
prerequisites:
  - "EM dưới góc nhìn biến ẩn và ước lượng mật độ"
assessment: true
---

# Chọn và kiểm tra mô hình GMM
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách chọn số thành phần, kiểm tra độ ổn định và phát hiện các vấn đề thường gặp khi khớp GMM. Những kiểm tra này giúp ta chọn một mô hình vừa mô tả dữ liệu tốt vừa có khả năng khái quát.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
GMM có thể biểu diễn mật độ nhiều đỉnh bằng cách kết hợp các Gaussian, nhưng số thành phần và độ linh hoạt của từng Gaussian đều phải được lựa chọn. Tăng số thành phần thường làm mô hình khớp dữ liệu huấn luyện tốt hơn, song cũng có thể khiến mô hình bám sát nhiễu hoặc tạo thành phần gần như không có dữ liệu. Thuật toán EM còn phụ thuộc khởi tạo và có thể dừng ở nghiệm cục bộ. Vì vậy, sau khi học cách EM cập nhật tham số trong [EM dưới góc nhìn biến ẩn và ước lượng mật độ](./03-em-duoi-goc-nhin-bien-an-va-uoc-luong-mat-do.md), ta cần đánh giá cả chất lượng dự báo mật độ lẫn sức khỏe của quá trình khớp.

## 2. Mục tiêu học tập
- [ ] Giải thích cách chọn số thành phần GMM bằng kiểm định chéo và tiêu chí thông tin.
- [ ] So sánh cấu trúc hiệp phương sai và cách khởi tạo khi khớp GMM.
- [ ] Nhận biết hội tụ kém và ma trận hiệp phương sai suy biến qua log hợp lý và cấu trúc tham số.
- [ ] Phân biệt phân cụm xác suất với phân cụm cứng và so sánh GMM với mật độ phi tham số.

## 3. Kiến thức cần chuẩn bị
Bài trước là [EM dưới góc nhìn biến ẩn và ước lượng mật độ](./03-em-duoi-goc-nhin-bien-an-va-uoc-luong-mat-do.md). Cần nhớ rằng GMM có trọng số $pi_k$, trung bình $mu_k$ và hiệp phương sai $Sigma_k$ cho mỗi thành phần; trách nhiệm $r_{nk}$ là xác suất hậu nghiệm thành phần $k$ đã sinh điểm $x_n$. Trong bước M, tổng trách nhiệm $N_k=sum_n r_{nk}$ quyết định mức ảnh hưởng của dữ liệu lên tham số thành phần đó.

## 4. Thử đoán trước
1. Nếu thêm thành phần mà log hợp lý trên tập huấn luyện tăng, điều đó có đủ để kết luận mô hình tốt hơn không?
2. Vì sao một Gaussian có hiệp phương sai rất nhỏ quanh một điểm có thể làm mô hình trở nên đáng ngờ?
3. Khi một điểm có trách nhiệm gần như chia đều giữa hai thành phần, ta có nên ép nó vào một cụm duy nhất ngay lập tức không?

## 5. Kiến thức cốt lõi

### 5.1. Chọn số thành phần
Ký hiệu $K$ là số Gaussian trong hỗn hợp. Với $K$ lớn hơn, mô hình có thêm tham số và có thể đạt log hợp lý huấn luyện cao hơn. Nhưng mục tiêu là mô tả dữ liệu mới, không chỉ dữ liệu đã dùng để ước lượng. Ta có thể chọn $K$ bằng **cross-validation** (kiểm định chéo): chia dữ liệu thành các phần, khớp trên một số phần và tính log mật độ trên phần giữ lại, rồi tổng hợp kết quả. Điểm đánh giá là tổng log mật độ hoặc trung bình log mật độ; giá trị cao hơn thường tốt hơn trên dữ liệu giữ lại.

Một cách khác là **Bayesian information criterion** (BIC, tiêu chí thông tin Bayes), cân bằng độ khớp và độ phức tạp. Với log hợp lý cực đại $ell$, số tham số tự do $q$, và số điểm $N$, định nghĩa thường dùng là
$$\mathrm{BIC}=-2\ell+q\log N.$$
BIC thấp hơn được ưu tiên. Công thức phạt mô hình nhiều tham số; đó là một tiêu chí xấp xỉ, không phải bảo đảm mô hình được chọn là chân lý. Với GMM, cách tính $q$ phụ thuộc số chiều và cấu trúc hiệp phương sai.

### 5.2. Khởi tạo và nghiệm cục bộ
EM cải thiện mục tiêu theo các vòng lặp nhưng không đảm bảo tìm cực đại toàn cục. Khởi tạo trung bình, trọng số và hiệp phương sai khác nhau có thể đưa thuật toán tới các nghiệm khác nhau. **Multiple initializations** (nhiều khởi tạo) là chạy EM từ nhiều bộ khởi tạo hợp lệ, sau đó so sánh log hợp lý trên cùng tập huấn luyện và các chẩn đoán. Cách này giảm rủi ro mắc ở nghiệm kém, nhưng không chứng minh đã tìm được nghiệm toàn cục.

### 5.3. Cấu trúc hiệp phương sai
Hiệp phương sai đầy đủ cho phép mỗi thành phần có hình dạng elip và hướng riêng; nó linh hoạt nhưng có nhiều tham số. Hiệp phương sai đường chéo giả định các trục tọa độ không tương quan trong từng thành phần. Dạng cầu chỉ cho phép độ phân tán bằng nhau theo mọi hướng trong mỗi thành phần. Có thể dùng một ma trận chung cho mọi thành phần để giảm tham số. Chọn cấu trúc là cân bằng giữa độ linh hoạt và lượng dữ liệu sẵn có.

| Cấu trúc | Hình dạng mỗi thành phần | Độ linh hoạt và đánh đổi |
|---|---|---|
| Đầy đủ, riêng | Elip có hướng riêng | Linh hoạt cao, nhiều tham số, dễ khó ước lượng khi dữ liệu ít |
| Đường chéo, riêng | Elip song song trục tọa độ | Ít tham số hơn, bỏ qua tương quan nội bộ |
| Cầu, riêng | Hình cầu, bán kính riêng | Gọn hơn, không mô tả hướng kéo dài |
| Dùng chung | Cùng ma trận giữa các thành phần | Chia sẻ thông tin, hạn chế hình dạng hoặc độ lớn khác nhau tùy biến thể |

### 5.4. Mật độ tham số và phi tham số
GMM là mô hình mật độ **parametric** (tham số): số lượng tham số hữu hạn được quy định bởi $K$, chiều dữ liệu và cấu trúc hiệp phương sai. **Nonparametric density estimation** (ước lượng mật độ phi tham số), chẳng hạn ước lượng mật độ nhân, không cố định trước một họ hữu hạn với số thành phần như GMM; thay vào đó, hình dạng ước lượng phụ thuộc dữ liệu và lựa chọn như băng thông. Phi tham số không có nghĩa là không có lựa chọn điều chỉnh. GMM thường gọn và thuận tiện để lấy mẫu từ thành phần; cách phi tham số có thể thích ứng hình dạng đa dạng, nhưng có thể nhạy với băng thông và số chiều.

### 5.5. Xác suất thành phần và nhãn cứng
GMM cho phân cụm xác suất qua véc-tơ trách nhiệm $(r_{n1},\ldots,r_{nK})$. Mỗi phần tử không âm và tổng bằng một. Nếu cần nhãn đơn, ta có thể gán $\arg\max_k r_{nk}$; đây là bước hậu xử lý làm mất thông tin bất định. Phân cụm cứng chỉ giữ nhãn thành phần, còn GMM vẫn cho biết một điểm có thể phù hợp với nhiều thành phần ở mức độ nào.

## 6. Giải thích chi tiết
### Đánh giá trên dữ liệu giữ lại
Trong mỗi lượt kiểm định chéo, các tham số chỉ được ước lượng từ phần huấn luyện của lượt đó. Sau đó, với từng điểm giữ lại $x_n$, tính $\log p(x_n\mid\hat\theta)$ bằng log của tổng các mật độ Gaussian có trọng số. Cộng các giá trị này để đo khả năng mô hình gán mật độ cho dữ liệu chưa dùng khi khớp. Cần dùng cùng quy trình chia dữ liệu và cách tiền xử lý cho các lựa chọn $K$ để so sánh công bằng. Nếu dữ liệu có cấu trúc nhóm hoặc thứ tự thời gian, cách chia cũng cần giữ đúng cấu trúc đó.

BIC thuận tiện khi muốn xem một thước đo tổng hợp có phạt độ phức tạp. Tuy vậy, BIC và kiểm định chéo có thể xếp hạng mô hình khác nhau: kiểm định chéo trực tiếp kiểm tra dự báo trên phần giữ lại, còn BIC dùng một xấp xỉ có phạt theo số tham số và cỡ mẫu. Khi khác biệt nhỏ, nên xem thêm độ ổn định của nghiệm, trách nhiệm, kích thước thành phần và mục tiêu ứng dụng.

### Kiểm tra hội tụ
Theo dõi log hợp lý của dữ liệu huấn luyện ở mỗi vòng EM. Nó thường không giảm khi bước EM được thực hiện đúng; thay đổi rất nhỏ có thể là dấu hiệu dừng theo ngưỡng hội tụ. Cũng có thể kiểm tra độ thay đổi tham số giữa hai vòng. Cần phân biệt “đã dừng” với “đã tìm nghiệm tốt”: thuật toán có thể hội tụ vào cực đại cục bộ, và một đường log hợp lý gần như phẳng không đảm bảo mô hình phù hợp dữ liệu.

> [!TIP] Đọc đường mục tiêu
> Theo dõi log hợp lý cùng điều kiện dừng và kết quả từ nhiều khởi tạo. So sánh các lượt chạy bằng cùng dữ liệu và cùng định nghĩa mục tiêu.

### Hiệp phương sai suy biến
Trong mô hình Gaussian, một thành phần có thể co rất hẹp quanh một vài điểm. Khi trị riêng của hiệp phương sai tiến sát không, ma trận gần suy biến; định thức tiến sát không và mật độ tại điểm nằm gần trung bình có thể tăng rất lớn. Khi ấy log hợp lý huấn luyện có thể tăng bất thường, dù mô hình không mô tả tốt phân bố tổng quát. Dấu hiệu cần chú ý gồm thành phần có $N_k$ rất nhỏ, hiệp phương sai gần mất hạng, hoặc tham số và mục tiêu thay đổi cực đoan giữa khởi tạo.

Các biện pháp thường dùng là đặt ngưỡng dưới cho phương sai hoặc trị riêng, thêm lượng nhỏ vào đường chéo hiệp phương sai, giới hạn cấu trúc hiệp phương sai, hoặc khởi tạo và kiểm tra dữ liệu cẩn thận. Đây là quy tắc ổn định số và mô hình hóa; mức điều chỉnh cần được báo cáo, không nên âm thầm coi như một kết quả tự nhiên của dữ liệu.

> [!WARNING] Cẩn thận suy biến
> Log hợp lý huấn luyện rất cao không tự nó chứng minh mô hình tốt. Kiểm tra hiệp phương sai và điểm giữ lại để phát hiện thành phần co vào rất ít quan sát.

### Phân cụm không đồng nghĩa với mật độ
GMM được học để mô hình hóa mật độ chung. Diễn giải các thành phần như cụm có thể hữu ích, nhưng một Gaussian không nhất thiết tương ứng với một nhóm có ý nghĩa sẵn trong thực tế. Hai thành phần có thể chồng lấp, nên trách nhiệm gần nhau là kết quả hợp lệ chứ không phải lỗi thuật toán. Nếu ứng dụng đòi hỏi nhãn cứng, hãy biến trách nhiệm thành nhãn bằng quy tắc rõ ràng và vẫn giữ trách nhiệm để đánh giá độ chắc chắn.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích có dữ liệu hai chiều gồm các vùng đậm nhạt chồng lấn và cần chọn GMM để gán mức phù hợp cho điểm mới.

1. **Đặt các lựa chọn.** Thử một dãy giá trị $K$ và hai cấu trúc hiệp phương sai: đầy đủ riêng và đường chéo riêng. Đây là các lựa chọn mô hình, chưa phải kết luận về số cụm thật.
2. **Chia dữ liệu.** Dùng cùng các phần kiểm định chéo cho mọi tổ hợp. Ở mỗi lượt, khớp trên phần huấn luyện và tính tổng log mật độ trên phần giữ lại.
3. **Chạy nhiều khởi tạo.** Với mỗi tổ hợp, khớp nhiều lần từ các điểm bắt đầu khác nhau. Lưu log hợp lý theo vòng, kết quả cuối, trọng số và hiệp phương sai.
4. **Sàng lọc nghiệm.** Loại hoặc điều tra lượt chạy có thành phần gần như rỗng hay ma trận hiệp phương sai gần suy biến. Không chọn chỉ vì log hợp lý huấn luyện cao bất thường.
5. **So sánh và diễn giải.** Chọn cấu hình có hiệu năng giữ lại tốt và ổn định. Với điểm có trách nhiệm $(0.52,0.46,0.02)$, nhãn cứng theo cực đại là thành phần thứ nhất, nhưng xác suất cho thấy thành phần thứ hai cũng giải thích điểm đáng kể. Các số trong véc-tơ này là ví dụ minh họa, không phải kết quả thực nghiệm.

Lý do quy trình này có ích là nó kiểm tra đồng thời khả năng dự báo, độ nhạy khởi tạo và tính hợp lệ số học. Nếu ưu tiên BIC, có thể tính BIC cho mỗi cấu hình trên cùng tập huấn luyện; vẫn cần kiểm tra nghiệm suy biến và mục tiêu sử dụng.

## 8. Thực hành
Một bộ dữ liệu có một số điểm sát nhau và một số điểm xa hơn. Bạn cần so sánh GMM với các giá trị $K$ khác nhau, rồi dùng mô hình để mô tả bất định thành viên.

- [ ] Chọn cách chia dữ liệu để đánh giá log mật độ trên phần giữ lại.
- [ ] Nêu cách dùng BIC để cân bằng độ khớp với số tham số.
- [ ] Mô tả cách dùng nhiều khởi tạo và thông tin cần lưu trong mỗi lượt.
- [ ] Nêu hai dấu hiệu hiệp phương sai suy biến và một biện pháp hạn chế.
- [ ] Giải thích cách chuyển trách nhiệm thành nhãn cứng mà không làm mất kết quả xác suất ban đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng các phần kiểm định chéo giống nhau cho từng $K$ và so sánh log mật độ trên phần giữ lại. BIC thấp hơn được ưu tiên trong các mô hình so sánh theo cùng quy ước; nó phạt số tham số qua $q\log N$. Chạy EM từ nhiều khởi tạo, ghi log hợp lý theo vòng, tham số cuối và các thành phần có tổng trách nhiệm nhỏ. Hiệp phương sai có trị riêng gần không hoặc thành phần co quanh rất ít điểm là dấu hiệu đáng ngờ; có thể thêm ngưỡng phương sai hoặc lượng nhỏ vào đường chéo. Gán nhãn cứng bằng thành phần có trách nhiệm lớn nhất, đồng thời giữ véc-tơ trách nhiệm để biểu diễn bất định.

</details>

## 9. Những lỗi thường gặp
- **Nhầm log hợp lý huấn luyện cao với dự báo tốt** — đánh giá thêm mật độ trên dữ liệu giữ lại và kiểm tra dấu hiệu suy biến.
- **Nhầm hội tụ với tối ưu toàn cục** — EM có thể dừng ở nghiệm cục bộ; so sánh nhiều khởi tạo.
- **Nhầm trách nhiệm với nhãn cứng** — trách nhiệm là phân phối xác suất; nhãn cứng chỉ là lựa chọn thành phần có xác suất lớn nhất.
- **Nhầm cấu trúc đơn giản là luôn kém** — ít tham số hơn có thể giúp ước lượng ổn định khi dữ liệu hạn chế, dù giảm độ linh hoạt.

## 10. Giải thích bằng lời của bạn
1. Vì sao cần đánh giá mật độ trên phần dữ liệu không dùng để khớp?
2. BIC cân bằng độ khớp và độ phức tạp bằng cách nào?
3. Vì sao nhiều khởi tạo hữu ích nhưng không bảo đảm tìm cực đại toàn cục?
4. Trách nhiệm chứa thông tin gì mà nhãn cứng bỏ đi?

## 11. Câu hỏi ôn tập

### Câu 1
Khi so sánh các giá trị $K$ bằng kiểm định chéo cho GMM, đại lượng nào trực tiếp đánh giá khả năng mô hình hóa điểm giữ lại?

A. Tổng log mật độ của các điểm giữ lại theo mô hình đã khớp  
B. Tổng số vòng EM đã chạy trên tập huấn luyện  
C. Số thành phần có trọng số lớn nhất trong mô hình cuối  
D. Log hợp lý của dữ liệu huấn luyện trước khi cập nhật tham số  

**Đáp án:** A. **Giải thích:** Log mật độ trên điểm giữ lại đo khả năng gán mật độ cho dữ liệu không dùng khi khớp; các lựa chọn còn lại không đo trực tiếp khả năng dự báo đó.

### Câu 2
BIC thường được diễn giải thế nào khi so sánh các GMM trên cùng dữ liệu?

A. Chọn mô hình có nhiều thành phần nhất vì mô hình linh hoạt hơn  
B. Chọn mô hình có BIC thấp hơn, xét độ khớp cùng hình phạt độ phức tạp  
C. Chọn mô hình có số vòng EM thấp hơn bất kể độ khớp  
D. Chọn mô hình có hiệp phương sai lớn nhất để tránh mọi dạng quá khớp  

**Đáp án:** B. **Giải thích:** Với quy ước $\mathrm{BIC}=-2\ell+q\log N$, giá trị thấp hơn được ưu tiên; các tiêu chí ở A, C và D không phải quy tắc BIC.

### Câu 3
Vì sao nên thử nhiều khởi tạo khi khớp GMM bằng EM?

A. Vì mỗi khởi tạo làm số thành phần tự tăng cho đến khi vừa dữ liệu  
B. Vì EM chỉ có thể hội tụ khi mọi trọng số ban đầu bằng nhau  
C. Vì nghiệm cuối có thể phụ thuộc điểm bắt đầu do EM có thể dừng ở cực đại cục bộ  
D. Vì nhiều lượt chạy biến trách nhiệm xác suất thành nhãn đúng tuyệt đối  

**Đáp án:** C. **Giải thích:** EM là thuật toán lặp có thể đạt các nghiệm cục bộ khác nhau từ các điểm bắt đầu khác nhau; chạy nhiều lần giúp so sánh nghiệm, không loại bỏ mọi rủi ro.

### Câu 4
Đúng hay sai: Nếu log hợp lý huấn luyện tăng rất mạnh, GMM chắc chắn tổng quát hóa tốt hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình có thể tăng log hợp lý bằng cách co một thành phần quanh rất ít điểm, gây hiệp phương sai gần suy biến; cần kiểm tra dữ liệu giữ lại và tham số.

### Câu 5
Chọn nhiều phát biểu đúng về trách nhiệm trong GMM (chọn nhiều).

A. Với mỗi điểm, các trách nhiệm không âm và tổng bằng một.  
B. Mọi điểm phải có trách nhiệm bằng một ở đúng một thành phần.  
C. Gán thành phần có trách nhiệm lớn nhất tạo ra nhãn cứng.  
D. Hai thành phần có trách nhiệm gần nhau cho một điểm chứng tỏ EM chưa hội tụ.  

**Đáp án:** A, C. **Giải thích:** Trách nhiệm là phân phối xác suất chuẩn hóa, nên A đúng; chọn cực đại tạo nhãn đơn nên C đúng. B mô tả phân công cứng, còn D không đúng vì chồng lấn thành phần có thể là đặc tính hợp lệ của dữ liệu.

### Câu 6
Một nhóm muốn giảm số tham số và chấp nhận giả định các trục tọa độ không tương quan trong từng thành phần. Cấu trúc nào phù hợp nhất?

A. Hiệp phương sai đầy đủ riêng cho mọi thành phần  
B. Hiệp phương sai đường chéo cho từng thành phần  
C. Một hiệp phương sai đầy đủ khác nhau cho từng điểm dữ liệu  
D. Bỏ hiệp phương sai và chỉ ước lượng các trọng số hỗn hợp  

**Đáp án:** B. **Giải thích:** Ma trận đường chéo loại bỏ các hiệp phương sai chéo trong mỗi thành phần, giảm tham số so với dạng đầy đủ; các lựa chọn còn lại không đáp ứng giả định đã nêu.

### Câu 7
Nêu một quy trình ngắn để chọn và kiểm tra GMM khi số thành phần chưa biết. (Tự luận ngắn)

**Đáp án:** So sánh một số giá trị $K$ bằng kiểm định chéo hoặc BIC, đồng thời thử nhiều khởi tạo cho từng cấu hình. Theo dõi log hợp lý và điều kiện dừng, kiểm tra các thành phần nhỏ hoặc hiệp phương sai gần suy biến, rồi diễn giải trách nhiệm thay vì chỉ nhìn nhãn cứng.

## 12. Tóm tắt kiến thức
- Chọn $K$ bằng kiểm định chéo hoặc tiêu chí thông tin như BIC để cân bằng độ khớp và độ phức tạp.
- Nhiều khởi tạo giúp giảm rủi ro chọn phải nghiệm cục bộ kém; cần theo dõi log hợp lý và điều kiện hội tụ.
- Hiệp phương sai gần suy biến có thể làm log hợp lý huấn luyện tăng bất thường mà không giúp dự báo.
- Cấu trúc hiệp phương sai điều chỉnh mức linh hoạt và số tham số cần ước lượng.
- GMM cung cấp trách nhiệm xác suất; nhãn cứng là một bước rút gọn có thể làm mất thông tin bất định.
- So sánh với mật độ phi tham số giúp cân nhắc giả định mô hình và lựa chọn điều chỉnh phù hợp dữ liệu.

## 13. Tài liệu tham khảo
- Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning.
- Gaussian Mixture Models and the EM Algorithm.
- Bayesian Information Criterion.
- Kernel Density Estimation.

## 14. Bài học tiếp theo
Học tiếp [Ôn tập: Ước lượng mật độ bằng GMM](./05-on-tap-uoc-luong-mat-do-bang-gmm.md) để hệ thống hóa cách biểu diễn hỗn hợp, ước lượng bằng EM và kiểm tra mô hình.
