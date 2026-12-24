---
id: "ml-sml--12"
title: "Chuẩn hóa đặc trưng, kiểm tra hội tụ và chọn learning rate"
description: "Giải thích cách đưa đặc trưng về thang đo phù hợp, nhận biết hội tụ và chọn learning rate bằng các lần thử có hệ thống."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "chuan-hoa", "gradient-descent"]
objectives:
  - "Giải thích vì sao khác biệt thang đo có thể làm gradient descent hội tụ chậm."
  - "So sánh phép chia cho giá trị lớn nhất, chuẩn hóa trung bình và z-score."
  - "Nhận biết hội tụ hoặc phân kỳ qua đường học và ngưỡng hội tụ."
  - "Vận dụng quy trình thử learning rate theo các bội số 3."
prerequisites:
  - "Gradient descent cho hồi quy nhiều biến"
assessment: true
---

# Chuẩn hóa đặc trưng, kiểm tra hội tụ và chọn learning rate

> [!SUMMARY] Tóm tắt nhanh
> Đưa các đặc trưng về thang đo tương thích giúp gradient descent tiến về nghiệm hiệu quả hơn. Theo dõi hàm chi phí và thử learning rate có hệ thống giúp phân biệt tiến bộ, hội tụ và phân kỳ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong hồi quy nhiều biến, mỗi đặc trưng có thể dùng một đơn vị và độ lớn khác nhau. Chẳng hạn, diện tích nhà có thể tính bằng hàng trăm mét vuông, còn số phòng chỉ ở mức vài đơn vị. Sự chênh lệch này khiến bề mặt hàm chi phí có hình dạng khó tối ưu và gradient descent có thể phải đi những bước ngoằn ngoèo. Bài này nối tiếp [Gradient descent cho hồi quy nhiều biến](./02-gradient-descent-cho-hoi-quy-nhieu-bien.md), tập trung vào chuẩn hóa, theo dõi chi phí và lựa chọn learning rate.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao khác biệt thang đo có thể làm gradient descent hội tụ chậm.
- [ ] So sánh phép chia cho giá trị lớn nhất, chuẩn hóa trung bình và z-score.
- [ ] Nhận biết hội tụ hoặc phân kỳ qua đường học và ngưỡng hội tụ.
- [ ] Vận dụng quy trình thử learning rate theo các bội số 3.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ mô hình hồi quy nhiều biến dự đoán bằng cách kết hợp các đặc trưng với trọng số $w_j$ và hệ số chặn $b$. Gradient descent cập nhật các tham số dựa trên gradient của hàm chi phí; **learning rate** (tốc độ học) ký hiệu là $\alpha$, quyết định độ lớn mỗi bước cập nhật. Có thể xem lại [Gradient descent cho hồi quy nhiều biến](./02-gradient-descent-cho-hoi-quy-nhieu-bien.md).

## 4. Thử đoán trước

1. Nếu một đặc trưng có giá trị lớn hơn đặc trưng khác rất nhiều, điều gì có thể xảy ra với đường đi của gradient descent?
2. Nếu hàm chi phí tăng mạnh sau một lần cập nhật, nên nghi ngờ điều gì?
3. Chuẩn hóa có làm thay đổi đơn vị ban đầu của dữ liệu không?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao khác thang đo làm việc học chậm

Gradient descent cập nhật mỗi trọng số theo thành phần gradient tương ứng. Khi một đặc trưng có độ lớn rất lớn, thay đổi nhỏ của trọng số liên quan có thể làm dự đoán và hàm chi phí thay đổi mạnh. Một đặc trưng khác có độ lớn nhỏ hơn nhiều lại tạo ra hướng gradient có tỷ lệ khác.

Hình dung các đường đồng mức của hàm chi phí như những vòng elip dài và hẹp. Nếu các trục có tỷ lệ rất khác nhau, bước cập nhật có thể liên tục vượt qua thung lũng hẹp rồi quay ngược lại. Ta thường phải chọn learning rate nhỏ để tránh dao động, nhưng khi đó tiến triển dọc theo hướng còn lại rất chậm. Chuẩn hóa làm các trục cân bằng hơn, khiến đường đi thường thẳng và hiệu quả hơn.

### 5.2. Ba cách đưa đặc trưng về thang đo

Với một đặc trưng $x_j$, có thể biến đổi giá trị trước khi huấn luyện. Mỗi cách phù hợp với một mục đích:

| Cách | Công thức | Ý nghĩa và lưu ý |
|---|---|---|
| Chia cho giá trị lớn nhất | $x'_j = x_j / \max(x_j)$ | Đưa giá trị về thang gần $[0,1]$ nếu dữ liệu không âm; giá trị lớn nhất thành 1. |
| Chuẩn hóa trung bình | $x'_j = (x_j - \mu_j) / (\max(x_j)-\min(x_j))$ | Trừ trung bình rồi chia cho khoảng biến thiên; dữ liệu được dịch quanh 0 và co giãn theo khoảng. |
| **z-score** (chuẩn hóa điểm z) | $x'_j = (x_j - \mu_j) / \sigma_j$ | Trừ trung bình và chia độ lệch chuẩn; dữ liệu có trung bình 0 và độ lệch chuẩn 1 trên tập dùng để tính. |

Ở đây, $\mu_j$ là trung bình, $\sigma_j$ là độ lệch chuẩn; cực đại và cực tiểu tính trên dữ liệu huấn luyện. Không có một cách duy nhất tốt nhất cho mọi dữ liệu. Chia cho giá trị lớn nhất đơn giản, nhưng không phù hợp nếu giá trị có dấu âm hoặc có điểm ngoại lệ lớn. Chuẩn hóa trung bình sử dụng khoảng biến thiên nên cũng nhạy với ngoại lệ. Z-score phổ biến khi muốn biểu diễn độ lệch so với trung bình theo đơn vị độ lệch chuẩn.

### 5.3. Đường học và dấu hiệu hội tụ

**Đường học** (learning curve) trong ngữ cảnh này là đồ thị hàm chi phí theo số lần lặp cập nhật. Khi gradient descent hoạt động ổn, chi phí thường giảm qua các bước. Nếu chi phí tăng liên tục hoặc dao động lớn, learning rate có thể quá cao. Nếu chi phí giảm nhưng gần như đứng yên, learning rate có thể quá thấp, hoặc thuật toán đang tiến gần vùng tối ưu.

**Hội tụ** (convergence) là trạng thái các cập nhật không còn làm giảm đáng kể hàm chi phí. Có thể đặt một ngưỡng hội tụ $\epsilon$: nếu mức giảm chi phí giữa các lần lặp nhỏ hơn ngưỡng trong cách kiểm tra đã chọn, xem như đã hội tụ. Ngưỡng cần được cân nhắc theo độ lớn chi phí và yêu cầu bài toán; nó không phải một con số dùng chung cho mọi bài.

### 5.4. Thử learning rate theo bội số 3

Thay vì thay đổi tùy tiện, bắt đầu với một giá trị thử rồi khảo sát các giá trị cách nhau theo bội số 3, chẳng hạn $\alpha$, $3\alpha$, $9\alpha$ hoặc $\alpha/3$, $\alpha/9$. So sánh đường học để tìm vùng mà chi phí giảm ổn định. Nếu một giá trị gây tăng hoặc dao động, lùi về mức thấp hơn; nếu chi phí giảm rất chậm, thử mức cao hơn một cách thận trọng.

Sơ đồ quy trình:

```mermaid
flowchart TD
 A["Chọn learning rate thử"] --> B["Chạy gradient descent"]
 B --> C["Theo dõi hàm chi phí"]
 C --> D["Chi phí giảm ổn định"]
 C --> E["Chi phí tăng hoặc dao động"]
 D --> F["Thử mức cao hơn nếu còn chậm"]
 E --> G["Thử mức thấp hơn"]
 F --> B
 G --> B
```

## 6. Giải thích chi tiết

Chuẩn hóa không làm mất đi quan hệ giữa đặc trưng và mục tiêu nếu được áp dụng nhất quán; nó thay đổi cách biểu diễn đầu vào để việc tối ưu thuận lợi hơn. Trọng số sau khi huấn luyện trên đặc trưng đã chuẩn hóa tương ứng với thang đo mới. Vì vậy, không nên diễn giải trực tiếp chúng như thể chúng vẫn là trọng số trên đơn vị ban đầu.

Để đưa ra dự đoán sau huấn luyện, phải áp dụng đúng các thống kê đã tính từ tập huấn luyện. Không tính lại trung bình, độ lệch chuẩn hay cực đại từ một mẫu riêng lẻ. Khi đánh giá mô hình, tuyệt đối không tính tham số chuẩn hóa từ tập kiểm tra rồi dùng chúng để biến đổi dữ liệu huấn luyện; như vậy thông tin kiểm tra có thể lọt vào quy trình huấn luyện.

> [!TIP] Đọc đường học
> Ghi lại chi phí sau mỗi lần lặp hoặc theo chu kỳ cố định. Quan sát xu hướng tổng thể, không kết luận chỉ từ một dao động nhỏ.

> [!WARNING] Learning rate quá cao
> Chi phí có thể tăng, dao động hoặc trở nên rất lớn vì bước cập nhật vượt qua vùng tối ưu. Hãy giảm learning rate và kiểm tra lại dữ liệu, công thức gradient cùng phép chuẩn hóa.

Ngưỡng hội tụ chỉ là quy tắc dừng thực dụng. Nếu ngưỡng quá rộng, thuật toán có thể dừng sớm; nếu quá chặt, ta có thể tiếp tục tính toán mà cải thiện gần như không đáng kể. Ngoài ngưỡng giảm chi phí, có thể đặt giới hạn số lần lặp để tránh chạy vô hạn. Hội tụ cũng không tự chứng minh mô hình phù hợp dữ liệu; nó chỉ nói rằng tối ưu hóa đã ổn định theo tiêu chí đang dùng.

## 7. Ví dụ minh họa

Giả sử một mô hình dự đoán giá nhà dùng diện tích tính bằng mét vuông và số phòng. Trong tập huấn luyện, diện tích nằm từ 50 đến 200, còn số phòng nằm từ 1 đến 5. Đây là ví dụ minh họa, các con số chỉ để tính tay.

1. **Chọn biến đổi.** Ta dùng chuẩn hóa trung bình theo khoảng biến thiên cho cả hai đặc trưng.
2. **Tính diện tích đã chuẩn hóa.** Với diện tích 125, trung bình đơn giản của hai đầu mút là 125; khoảng biến thiên là $200-50=150$. Giá trị mới là $(125-125)/150=0$.
3. **Tính số phòng đã chuẩn hóa.** Với 3 phòng, trung bình hai đầu mút là 3; khoảng là $5-1=4$. Giá trị mới là $(3-3)/4=0$.
4. **Huấn luyện và quan sát.** Chạy gradient descent rồi ghi lại hàm chi phí. Nếu chi phí giảm ổn định nhưng chậm, thử learning rate lớn gấp 3. Nếu chi phí tăng hoặc dao động mạnh, thử giảm learning rate xuống một phần 3.
5. **Dừng có căn cứ.** Khi mức giảm chi phí nhỏ hơn ngưỡng hội tụ đã chọn qua nhiều lần kiểm tra, dừng và xem lại đường học. Các con số chi phí không thể suy ra nếu chưa biết mục tiêu và tham số mô hình.

## 8. Thực hành

Một mô hình dùng hai đặc trưng: quãng đường đi làm tính bằng kilômét và số ngày làm việc tại văn phòng mỗi tuần. Hãy đề xuất cách chuẩn hóa, mô tả cách lưu các thống kê biến đổi, rồi nêu cách chọn learning rate và nhận biết khi nào cần giảm nó.

- [ ] Chọn ít nhất một phép chuẩn hóa và giải thích lý do.
- [ ] Ghi rõ thống kê nào tính trên tập huấn luyện.
- [ ] Mô tả cách so sánh đường học ở các learning rate theo bội số 3.
- [ ] Nêu một dấu hiệu hội tụ và một dấu hiệu learning rate quá cao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng z-score cho từng đặc trưng, tính trung bình và độ lệch chuẩn riêng trên tập huấn luyện rồi lưu lại để biến đổi dữ liệu mới. Bắt đầu với một learning rate thử, so sánh các mức nhân hoặc chia 3 bằng đường chi phí. Chi phí giảm ổn định và mức giảm nhỏ dần là dấu hiệu tiến gần hội tụ; chi phí tăng hoặc dao động lớn gợi ý learning rate quá cao, nên giảm xuống. Cũng cần kiểm tra công thức cập nhật nếu xu hướng bất thường vẫn tiếp diễn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chuẩn hóa với xóa đặc trưng** — chuẩn hóa đổi thang đo; nó không tự loại bỏ cột dữ liệu.
- **Nhầm hội tụ với mô hình tốt** — hội tụ nói về tối ưu hóa, còn độ phù hợp cần đánh giá bằng dữ liệu và mục tiêu thích hợp.
- **Nhầm chi phí giảm chậm với phân kỳ** — giảm chậm có thể do learning rate nhỏ; phân kỳ thường thể hiện qua chi phí tăng hoặc dao động mạnh.
- **Nhầm thống kê tập kiểm tra với tập huấn luyện** — hãy dùng thống kê của tập huấn luyện cho cả dữ liệu mới để tránh rò rỉ thông tin.

## 10. Giải thích bằng lời của bạn

1. Vì sao đặc trưng có thang đo rất khác nhau có thể khiến gradient descent đi chậm?
2. Ba cách chuẩn hóa trong bài khác nhau ở điểm nào?
3. Đường học cho biết điều gì về lựa chọn learning rate?
4. Vì sao phải lưu các thống kê chuẩn hóa từ tập huấn luyện?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao khác biệt lớn về thang đo giữa các đặc trưng có thể làm gradient descent hội tụ chậm?

A. Nó có thể làm các hướng cập nhật mất cân bằng và khiến thuật toán đi ngoằn ngoèo.  
B. Nó khiến số lượng đặc trưng tự động tăng sau mỗi lần lặp.  
C. Nó đảm bảo hàm chi phí luôn có nhiều nghiệm tối ưu khác nhau.  
D. Nó buộc mô hình bỏ qua hệ số chặn trong mọi lần cập nhật.  

**Đáp án:** A. **Giải thích:** Tỷ lệ thang đo khác nhau làm các hướng gradient mất cân bằng; các lựa chọn khác không phải hệ quả tất yếu.

### Câu 2

Phép biến đổi nào đưa đặc trưng về trung bình 0 và độ lệch chuẩn 1 trên tập dùng để tính thống kê?

A. Chia cho giá trị lớn nhất  
B. Chuẩn hóa trung bình theo khoảng biến thiên  
C. Z-score  
D. Nhân tất cả giá trị với cực tiểu  

**Đáp án:** C. **Giải thích:** Z-score trừ trung bình rồi chia độ lệch chuẩn; các phép còn lại không đảm bảo hai tính chất đó.

### Câu 3

Nếu hàm chi phí tăng rõ rệt và dao động mạnh qua các lần lặp, hành động nào hợp lý nhất để thử trước?

A. Tăng learning rate thêm một bội số 3  
B. Giảm learning rate và kiểm tra đường học  
C. Bỏ qua hàm chi phí vì trọng số vẫn cập nhật  
D. Tính lại thống kê chuẩn hóa trên từng mẫu kiểm tra  

**Đáp án:** B. **Giải thích:** Dấu hiệu này phù hợp với learning rate quá cao; giảm nó là phép thử hợp lý, đồng thời cần kiểm tra quy trình.

### Câu 4

Cách dùng ngưỡng hội tụ nào là hợp lý? (chọn nhiều)

A. Xem như hội tụ khi mức giảm chi phí đủ nhỏ theo tiêu chí đã đặt.  
B. Dùng một ngưỡng duy nhất cho mọi hàm chi phí mà không xét quy mô.  
C. Kết hợp tiêu chí ngưỡng với giới hạn số lần lặp khi cần.  
D. Kết luận mô hình dự đoán tốt chỉ vì đã hội tụ.  

**Đáp án:** A, C. **Giải thích:** Ngưỡng là tiêu chí dừng cần cân nhắc, và giới hạn vòng lặp có thể hữu ích; B bỏ qua quy mô, D nhầm tối ưu hóa với chất lượng mô hình.

### Câu 5

Đúng hay sai: Sau khi chuẩn hóa tập huấn luyện, với dữ liệu mới cần dùng lại thống kê đã tính trên tập huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dùng lại cùng thống kê giữ phép biến đổi nhất quán và tránh rò rỉ thông tin từ dữ liệu đánh giá.

### Câu 6

Cách thử learning rate theo bội số 3 có mục đích gì?

A. Đảm bảo mọi lần chạy đều hội tụ sau cùng một số bước.  
B. Loại bỏ nhu cầu theo dõi hàm chi phí.  
C. Tìm vùng giá trị cho tiến triển ổn định bằng các mức thử cách nhau có hệ thống.  
D. Chứng minh một learning rate là tối ưu cho mọi tập dữ liệu.  

**Đáp án:** C. **Giải thích:** Các mức nhân hoặc chia 3 giúp khảo sát có hệ thống; kết quả vẫn phụ thuộc dữ liệu và mô hình.

### Câu 7

Nêu hai dấu hiệu trên đường học có thể giúp phân biệt learning rate quá cao với tiến triển chậm do learning rate nhỏ.

**Đáp án:** Learning rate quá cao có thể làm chi phí tăng hoặc dao động mạnh. Learning rate nhỏ thường khiến chi phí giảm ổn định nhưng rất chậm.

## 12. Tóm tắt kiến thức

- Thang đo rất khác nhau có thể làm các hướng cập nhật mất cân bằng và khiến gradient descent tiến chậm.
- Chia cho giá trị lớn nhất, chuẩn hóa trung bình và z-score có công thức cùng giới hạn khác nhau.
- Lưu thống kê chuẩn hóa từ tập huấn luyện và dùng lại chúng cho dữ liệu mới.
- Đường học cho thấy chi phí thay đổi theo lần lặp; tăng hoặc dao động mạnh có thể báo learning rate quá cao.
- Có thể thử learning rate theo bội số 3 và dùng ngưỡng hội tụ như một tiêu chí dừng thực dụng.

## 13. Tài liệu tham khảo

- Supervised Machine Learning: Regression and Classification (DeepLearning.AI, Stanford Online)
- Feature Scaling
- Gradient Descent
- Standard Score

## 14. Bài học tiếp theo

Tiếp tục với [Feature engineering và hồi quy đa thức](./04-feature-engineering-va-hoi-quy-da-thuc.md) để học cách tạo đặc trưng mới và biểu diễn các quan hệ phi tuyến bằng hồi quy tuyến tính.
