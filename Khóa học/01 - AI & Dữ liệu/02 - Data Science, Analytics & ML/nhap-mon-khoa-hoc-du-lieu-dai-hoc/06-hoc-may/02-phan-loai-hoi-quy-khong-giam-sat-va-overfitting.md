---
id: "nmkhdl--24"
title: "Phân loại, hồi quy, không giám sát và overfitting"
description: "Phân biệt các dạng bài toán học máy, chọn cách biểu diễn phù hợp và nhận diện nguy cơ overfitting để hướng tới dự đoán tốt trên dữ liệu mới."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "phan-loai", "hoi-quy"]
objectives:
  - "Giải thích và phân biệt phân loại nhiều lớp, phân loại đa nhãn, hồi quy và học không giám sát."
  - "Liệt kê các quyết định chính khi thiết kế một hệ thống học máy."
  - "Giải thích tổng quát hóa, overfitting và giới hạn của việc chọn thuật toán."
  - "Vận dụng cách hạn chế không gian hàm để giảm nguy cơ overfitting."
prerequisites:
  - "Học máy là gì và biểu diễn bài toán"
assessment: true
---

# Phân loại, hồi quy, không giám sát và overfitting

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp nhận diện dữ liệu cần dự đoán nhãn, giá trị số hay cấu trúc chưa có nhãn, đồng thời hiểu vì sao mô hình phải làm tốt trên dữ liệu tương lai. Những lựa chọn về dữ liệu, mô hình và thuật toán cùng quyết định khả năng đó.

## 1. Tổng quan

Sau khi biểu diễn được một bài toán học máy, ta cần xác định đầu ra cần học là loại nào và dữ liệu có nhãn hay không. Phân loại dự đoán nhãn, hồi quy dự đoán giá trị số, còn học không giám sát tìm cấu trúc trong dữ liệu chưa gắn nhãn. Dù mô hình khớp dữ liệu học rất tốt, điều đó chưa đảm bảo nó hoạt động tốt với tình huống mới. Bài này nối tiếp [Học máy là gì và biểu diễn bài toán](./01-hoc-may-la-gi-va-bieu-dien-bai-toan.md) và chuẩn bị cho phần ôn tập học máy.

## 2. Mục tiêu học tập

- [ ] Giải thích và phân biệt phân loại nhiều lớp, phân loại đa nhãn, hồi quy và học không giám sát.
- [ ] Liệt kê các quyết định chính khi thiết kế một hệ thống học máy.
- [ ] Giải thích tổng quát hóa, overfitting và giới hạn của việc chọn thuật toán.
- [ ] Vận dụng cách hạn chế không gian hàm để giảm nguy cơ overfitting.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Học máy là gì và biểu diễn bài toán](./01-hoc-may-la-gi-va-bieu-dien-bai-toan.md). Cần nhớ rằng một quan sát có thể biểu diễn bằng đầu vào $x$, còn nhãn hoặc giá trị cần dự đoán là $y$. Tập huấn luyện dùng để học; dữ liệu tương lai là những trường hợp mô hình sẽ gặp khi vận hành.

## 4. Thử đoán trước

1. Hệ thống gắn cùng lúc các nhãn “chim”, “tổ” và “cây” cho một bức ảnh là phân loại nhiều lớp hay đa nhãn?
2. Nếu mô hình nhớ rất tốt các ví dụ huấn luyện nhưng dự đoán kém với dữ liệu mới, vấn đề có thể là gì?
3. Khi không có nhãn, ta vẫn có thể tìm kiểu cấu trúc nào trong dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại nhiều lớp và đa nhãn

**Classification** (phân loại) là bài toán có đầu ra thuộc một hoặc nhiều lớp đã định nghĩa. Với **multi-class classification** (phân loại nhiều lớp), mỗi quan sát chỉ thuộc đúng một lớp trong tập lớp $\{c_1,c_2,\ldots,c_L\}$. Chẳng hạn, lọc thư có thể gán “spam” hoặc “bình thường”; ước lượng rủi ro tài chính có thể gán “cao”, “bình thường” hoặc “thấp”. Hệ thống phát hiện tấn công mạng cũng có thể chọn một lớp tương ứng với loại tấn công.

Với **multi-label classification** (phân loại đa nhãn), một quan sát có thể đồng thời nhận nhiều nhãn. Ví dụ minh họa: một hệ thống gắn thẻ ảnh có thể trả về tập nhãn {chim, tổ, cây}. Khác biệt cốt lõi không nằm ở số tên lớp trong toàn hệ thống, mà nằm ở việc mỗi đầu ra được phép chọn một lớp duy nhất hay một tập lớp.

Phân tích cảm xúc có thể dùng các nhãn “tích cực”, “tiêu cực”, “trung lập”. Nếu mục tiêu là chọn một trạng thái chính, đó là dạng nhiều lớp. Nếu cho phép ghi nhận nhiều cảm xúc đồng thời, đó là đa nhãn. Cần xác định rõ quy ước đầu ra trước khi chọn mô hình.

### 5.2. Hồi quy và học không giám sát

**Regression** (hồi quy) dự đoán một giá trị số, thường biểu diễn bằng $F: X \rightarrow \mathbb{R}$. Ví dụ, dự đoán giá trị của chỉ số chứng khoán trong tương lai dựa trên các yếu tố tác động. Kết quả là con số, không phải tên một lớp. Giá trị dự đoán vẫn có thể sai; việc chọn biến đầu vào và dữ liệu đại diện cho tương lai là quan trọng.

**Unsupervised learning** (học không giám sát) làm việc với dữ liệu không có nhãn mục tiêu đã cho. **Clustering** (gom cụm) tìm các nhóm có đặc điểm tương tự, chẳng hạn nhóm khách hàng phục vụ marketing. Phát hiện cộng đồng tìm các nhóm người dùng liên kết qua tương tác trong mạng xã hội. Phát hiện xu hướng có thể nhận ra nhu cầu, sở thích trực tuyến hoặc xu hướng mua sắm thay đổi theo thời gian, nhằm gợi ý nhu cầu tương lai. Kết quả thường cần con người diễn giải; một cụm không tự động mang ý nghĩa kinh doanh rõ ràng.

| Dạng bài toán | Nhãn có sẵn? | Dạng đầu ra | Ví dụ |
|---|---|---|---|
| Phân loại nhiều lớp | Có | Một lớp trong nhiều lớp | Rủi ro cao, bình thường hoặc thấp |
| Phân loại đa nhãn | Có | Một tập nhãn | Ảnh có chim, tổ và cây |
| Hồi quy | Có giá trị mục tiêu | Giá trị số | Giá trị chỉ số chứng khoán |
| Học không giám sát | Không có nhãn mục tiêu | Cụm, cộng đồng hoặc xu hướng | Nhóm khách hàng tương tự |

### 5.3. Thiết kế hệ thống học

Thiết kế bắt đầu từ dữ liệu. Cần xem liệu có thể thu thập nhãn cho dữ liệu huấn luyện hay không, và các ví dụ huấn luyện có đại diện cho những tình huống hệ thống sẽ gặp trong tương lai hay không. Tập học ảnh hưởng đáng kể đến hiệu quả: nếu thiếu các kiểu trường hợp quan trọng, mô hình khó học được quan hệ hữu ích.

Tiếp đó, xác định loại bài toán. Với phân loại nhị phân, đầu ra có thể được viết $F: X \rightarrow \{0,1\}$. Với hồi quy, $F: X \rightarrow \mathbb{R}$. Với phân cụm, mục tiêu là tìm nhóm mà không dựa vào nhãn mục tiêu có sẵn.

Sau đó chọn dạng hàm hoặc mô hình để xấp xỉ hàm mục tiêu: hàm đa thức, tập luật, cây quyết định hoặc mạng nơ-ron nhân tạo. Cuối cùng chọn thuật toán có thể học mô hình đã chọn, ví dụ Ridge regression (hồi quy Ridge), lan truyền ngược (back-propagation) hoặc **stochastic gradient descent** (SGD, hạ gradient ngẫu nhiên). Đây là các lựa chọn thuộc những vai trò khác nhau: mô hình quy định cách biểu diễn quan hệ; thuật toán quy định cách tìm tham số hay cấu trúc phù hợp.

### 5.4. Thuật toán và giới hạn học

Khi chọn **learning algorithm** (thuật toán học), có nhiều câu hỏi: thuật toán nào có thể xấp xỉ hàm mục tiêu cần học? Với điều kiện nào nó hội tụ đến nghiệm phù hợp? Trong một lĩnh vực và cách biểu diễn ví dụ cụ thể, thuật toán nào hoạt động tốt hơn? Câu trả lời phụ thuộc vào dữ liệu, mục tiêu và giả định của mô hình.

Định lý **No-free-lunch** (không có bữa trưa miễn phí) của Wolpert và Macready (1997) diễn đạt ý rằng thuật toán hoạt động tốt trên một nhóm bài toán phải trả giá bằng hiệu năng kém hơn trên tập bài toán còn lại. Vì vậy không có thuật toán luôn tốt nhất trên mọi miền ứng dụng. Cần lựa chọn và đánh giá theo bài toán cụ thể, thay vì tìm một thuật toán “tốt nhất” trong mọi hoàn cảnh.

**Learnability** (khả năng học) liên quan đến hàm mục tiêu nào cần học, cách biểu diễn hàm đó và giới hạn của thuật toán. Biểu diễn tuyến tính có thể đơn giản và dễ học hơn, nhưng không thể nắm mọi quan hệ phi tuyến. Mô hình linh hoạt hơn có thể biểu diễn nhiều dạng quan hệ, song làm tăng độ phức tạp của thuật toán và quá trình học. Một câu hỏi thiết kế quan trọng là hệ thống có thể tự thay đổi biểu diễn hoặc cấu trúc bên trong hay không.

### 5.5. Tổng quát hóa và overfitting

**Generalization** (tổng quát hóa) là khả năng mô hình làm việc chính xác với mẫu dữ liệu tương lai, thay vì chỉ khớp các ví dụ đã học. Đây là mục tiêu chính của học máy. **Overfitting** (quá khớp) xảy ra khi mô hình khớp tập huấn luyện rất tốt nhưng dự đoán kém trên tập thử nghiệm hoặc dữ liệu tương lai.

Có thể mô tả bằng hai hàm: nếu tồn tại hàm $g$ kém hơn hàm $h$ trên tập huấn luyện nhưng tốt hơn $h$ trên dữ liệu tương lai, thì $h$ đang overfit so với $g$. Nói cách khác, thành tích trên tập học không phải bằng chứng đủ để kết luận mô hình sẽ hữu ích khi triển khai.

## 6. Giải thích chi tiết

Overfitting thường xuất hiện khi mô hình quá linh hoạt so với lượng thông tin hữu ích trong dữ liệu, khi dữ liệu nhiễu, hoặc khi tập học không đại diện cho môi trường sử dụng. Mô hình có thể học cả những chi tiết ngẫu nhiên chỉ có ở tập huấn luyện. Vì vậy, tăng độ khớp trên dữ liệu đã thấy đôi khi làm khả năng dự đoán dữ liệu mới kém đi.

Một cách kiểm soát là hạn chế **hypothesis space** (không gian hàm ứng viên) mà mô hình được phép chọn. Chẳng hạn, chọn mô hình đơn giản hơn, giới hạn bậc đa thức hoặc dùng điều chuẩn. Hạn chế này có thể giảm khả năng khớp nhiễu và cải thiện tổng quát hóa, nhưng giới hạn quá mạnh cũng khiến mô hình không nắm được quan hệ thực sự. Cần cân bằng độ linh hoạt với bằng chứng trong dữ liệu.

> [!TIP] Chọn dữ liệu
> Hãy hỏi liệu ví dụ huấn luyện có giống các trường hợp tương lai về nhóm đối tượng, thời điểm và cách đo hay không. Tập lớn nhưng lệch khỏi môi trường sử dụng vẫn có thể dẫn đến dự đoán kém.

Số lượng ví dụ cần thiết không có một đáp án chung. Kích thước tập học ảnh hưởng đến độ chính xác của hàm mục tiêu đã học, nhưng mức ảnh hưởng còn tùy độ phức tạp bài toán, chất lượng nhãn và độ đa dạng của dữ liệu. Ví dụ nhiễu và thuộc tính thiếu giá trị cũng có thể làm giảm độ chính xác. Cách xử lý cần phù hợp với nguyên nhân: kiểm tra lỗi đo, xử lý giá trị thiếu và xem xét cách thu thập nhãn.

Quá trình học còn đặt ra câu hỏi về thứ tự sử dụng ví dụ, chiến lược chọn mẫu, độ phức tạp tính toán và việc dùng tri thức chuyên môn ngoài dữ liệu. Thứ tự hoặc chiến lược chọn ví dụ có thể ảnh hưởng đến quá trình tối ưu; tri thức miền có thể giúp xác định biến hữu ích hoặc loại trừ quan hệ không hợp lý. Tuy nhiên, các giả định đó cũng cần được kiểm tra.

> [!WARNING] Đừng tin điểm huấn luyện
> Mô hình có thể đạt kết quả rất tốt trên chính dữ liệu dùng để điều chỉnh nó mà vẫn thất bại ở thực tế. Hãy đánh giá trên dữ liệu chưa dùng trong quá trình học; việc chia dữ liệu và đánh giá chi tiết sẽ được học ở module đánh giá kết quả phân tích.

## 7. Ví dụ minh họa

Giả sử một nhóm marketing có dữ liệu khách hàng gồm tần suất mua, danh mục sản phẩm đã xem và tương tác với thông báo, nhưng chưa gắn nhãn “nhóm khách hàng”. Nhóm muốn tìm các kiểu hành vi tương tự để thiết kế thông điệp phù hợp.

1. **Xác định đầu ra:** nhóm không cần dự đoán một số như doanh thu hay chọn một nhãn đã biết. Mục tiêu là khám phá nhóm hành vi.
2. **Chọn dạng bài toán:** vì chưa có nhãn mục tiêu, đây là học không giám sát; gom cụm là hướng phù hợp.
3. **Chuẩn bị ví dụ:** kiểm tra dữ liệu có đại diện cho khách hàng sẽ được phân tích sau này không. Nếu phần lớn dữ liệu chỉ gồm khách hàng mua một danh mục, cụm tạo ra có thể bỏ sót kiểu hành vi khác.
4. **Chọn biểu diễn và thuật toán:** có thể dùng một mô hình gom cụm phù hợp với thuộc tính đã chuẩn bị. Cần xử lý thang đo và dữ liệu thiếu một cách nhất quán; lựa chọn cụ thể phụ thuộc dạng biến và mục tiêu.
5. **Diễn giải và kiểm tra:** xem các nhóm có đặc điểm dễ mô tả và hữu ích không. Không nên xem tên cụm là sự thật tự nhiên; đó là cấu trúc do dữ liệu và cách mô hình hóa tạo ra.

Nếu sau đó nhóm có nhãn “đã mua” hoặc “chưa mua” cho các chiến dịch trước, họ có thể chuyển sang phân loại để dự đoán một trong hai lớp. Nếu cần dự đoán số tiền mua, mục tiêu chuyển thành hồi quy.

## 8. Thực hành

Một nền tảng có ba yêu cầu: dự đoán thư là spam hay bình thường; gắn đồng thời nhiều chủ đề cho một bài viết; tìm nhóm người dùng có hành vi tương tự khi chưa có nhãn. Hãy phân loại từng yêu cầu và đề xuất một biện pháp giảm nguy cơ overfitting cho một mô hình trong số đó.

- [ ] Xác định đầu ra là một lớp, nhiều nhãn hay cấu trúc chưa gắn nhãn.
- [ ] Nêu tên dạng bài toán cho cả ba yêu cầu.
- [ ] Đề xuất cách làm cho ví dụ huấn luyện đại diện hơn hoặc hạn chế độ phức tạp mô hình.
- [ ] Giải thích vì sao điểm trên tập huấn luyện chưa đủ để khẳng định mô hình tổng quát hóa tốt.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Spam hay bình thường là phân loại nhiều lớp (trường hợp nhị phân, mỗi thư nhận một nhãn).
- Gắn nhiều chủ đề đồng thời là phân loại đa nhãn.
- Tìm nhóm hành vi chưa có nhãn là học không giám sát, có thể dùng gom cụm.
- Có thể chọn mô hình ít phức tạp hơn hoặc hạn chế không gian hàm; đồng thời bảo đảm dữ liệu học đại diện cho trường hợp tương lai. Cần đánh giá trên dữ liệu chưa dùng để học vì độ khớp tập huấn luyện không cho biết chắc khả năng dự đoán dữ liệu mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phân loại nhiều lớp với phân loại đa nhãn** — nhiều lớp vẫn chỉ chọn một nhãn cho mỗi quan sát; đa nhãn cho phép một quan sát nhận nhiều nhãn cùng lúc.
- **Nhầm hồi quy với phân loại** — hồi quy dự đoán giá trị số; phân loại chọn nhãn thuộc một tập lớp.
- **Nhầm gom cụm với phân loại** — gom cụm tìm nhóm khi chưa có nhãn mục tiêu; phân loại học từ các ví dụ đã có nhãn.
- **Nhầm khớp tập huấn luyện với tổng quát hóa** — kết quả tốt trên dữ liệu đã học không bảo đảm kết quả tốt trên mẫu tương lai.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích khác biệt giữa phân loại nhiều lớp và phân loại đa nhãn bằng một ví dụ tự chọn.
2. Khi nào nên dùng hồi quy thay vì phân loại?
3. Vì sao không tồn tại thuật toán tốt nhất cho mọi bài toán?
4. Hãy mô tả overfitting và cách hạn chế không gian hàm có thể giúp giảm rủi ro đó.

## 11. Câu hỏi ôn tập

### Câu 1

Một hệ thống chỉ gán mỗi giao dịch vào đúng một mức rủi ro: cao, bình thường hoặc thấp. Đây là dạng bài toán nào?

A. Phân loại nhiều lớp  
B. Phân loại đa nhãn  
C. Hồi quy  
D. Gom cụm  

**Đáp án:** A. **Giải thích:** Mỗi giao dịch nhận đúng một nhãn trong nhiều lớp; đa nhãn cho phép nhiều nhãn đồng thời, hồi quy cho giá trị số, còn gom cụm tìm nhóm không dựa trên nhãn mục tiêu.

### Câu 2

Một công cụ có thể gắn cùng lúc nhãn “chim”, “tổ” và “cây” cho một bức ảnh. Nên biểu diễn đây là bài toán nào?

A. Phân loại nhị phân  
B. Hồi quy  
C. Phân loại đa nhãn  
D. Gom cụm  

**Đáp án:** C. **Giải thích:** Một ảnh có thể nhận một tập gồm nhiều nhãn, đúng với phân loại đa nhãn.

### Câu 3

Muốn dự đoán giá trị số của một chỉ số chứng khoán trong tương lai dựa trên các yếu tố tác động, nên bắt đầu bằng dạng bài toán nào?

A. Gom cụm  
B. Hồi quy  
C. Phân loại đa nhãn  
D. Phát hiện cộng đồng  

**Đáp án:** B. **Giải thích:** Mục tiêu là một giá trị số nên đây là hồi quy; gom cụm và phát hiện cộng đồng khám phá cấu trúc, còn phân loại trả về nhãn.

### Câu 4

Khi chưa có nhãn mục tiêu, hệ thống cần tìm các nhóm khách hàng có đặc điểm tương tự. (chọn nhiều) Những hướng nào phù hợp với mục tiêu khám phá cấu trúc dữ liệu?

A. Gom cụm khách hàng theo đặc điểm tương tự  
B. Hồi quy giá trị số đã được gán làm mục tiêu  
C. Phân loại nhiều lớp bằng các nhãn đã biết trước  
D. Phát hiện cộng đồng người dùng qua hành vi tương tác  

**Đáp án:** A, D. **Giải thích:** Gom cụm và phát hiện cộng đồng có thể tìm cấu trúc trong dữ liệu không nhãn; hồi quy và phân loại cần một mục tiêu có nhãn hoặc giá trị đã xác định.

### Câu 5

Đúng hay sai: Một thuật toán học máy hoạt động tốt trên một nhóm bài toán nhất định sẽ luôn là lựa chọn tốt nhất cho mọi miền ứng dụng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Định lý No-free-lunch nêu rằng không có thuật toán luôn hiệu quả nhất trên mọi miền; ưu thế trên một nhóm bài toán không đảm bảo ưu thế ở tất cả bài toán còn lại.

### Câu 6

Nhận định nào mô tả đúng overfitting?

A. Mô hình dự đoán giá trị số thay vì nhãn lớp.  
B. Mô hình tìm nhóm trong dữ liệu chưa gắn nhãn.  
C. Mô hình có thể khớp kém hơn trên tập học nhưng tốt hơn trên dữ liệu tương lai so với một mô hình khác.  
D. Mô hình đạt kết quả tốt trên tập huấn luyện nhưng kém trên dữ liệu tương lai.  

**Đáp án:** D. **Giải thích:** Overfitting là khớp tốt tập huấn luyện nhưng tổng quát hóa kém. Mô tả ở C nêu phép so sánh minh họa giữa mô hình quá khớp và một hàm khác có thể dự đoán tương lai tốt hơn.

### Câu 7

Vì sao cần hạn chế không gian hàm ứng viên khi xây dựng mô hình?

**Đáp án:** Hạn chế không gian hàm có thể ngăn mô hình quá linh hoạt khớp cả nhiễu trong tập huấn luyện, từ đó cải thiện khả năng tổng quát hóa. Tuy nhiên, giới hạn quá mạnh có thể khiến mô hình bỏ lỡ quan hệ thực sự trong dữ liệu.

## 12. Tóm tắt kiến thức

- Phân loại nhiều lớp chọn một nhãn; phân loại đa nhãn cho phép nhiều nhãn trên cùng một quan sát.
- Hồi quy dự đoán giá trị số; học không giám sát tìm cụm, cộng đồng hoặc xu hướng mà không có nhãn mục tiêu.
- Thiết kế hệ thống cần xét dữ liệu, loại bài toán, dạng mô hình và thuật toán học.
- No-free-lunch nhắc rằng không có thuật toán tốt nhất cho mọi lĩnh vực và cách biểu diễn.
- Tổng quát hóa là mục tiêu dự đoán tốt trên dữ liệu tương lai; overfitting là dấu hiệu mô hình khớp tập học nhưng hoạt động kém với dữ liệu mới.
- Hạn chế không gian hàm có thể giảm overfitting, nhưng cần cân bằng để mô hình vẫn biểu diễn được quan hệ cần học.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Định lý No-free-lunch của Wolpert và Macready.
- Học có giám sát, học không giám sát và tổng quát hóa trong học máy.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Học máy](./03-on-tap-hoc-may.md) để củng cố cách phân biệt dạng bài toán và nhận diện các quyết định thiết kế mô hình.
