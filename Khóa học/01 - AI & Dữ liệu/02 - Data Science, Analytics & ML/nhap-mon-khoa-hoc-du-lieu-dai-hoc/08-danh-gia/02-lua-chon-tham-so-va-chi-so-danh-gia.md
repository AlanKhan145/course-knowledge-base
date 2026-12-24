---
id: "nmkhdl--31"
title: "Lựa chọn tham số và chỉ số đánh giá"
description: "Giải thích cách chọn siêu tham số, đánh giá mô hình bằng tập validation và test, cùng các chỉ số phân loại và tiêu chí triển khai."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "danh-gia-mo-hinh", "chi-so"]
objectives:
  - "Giải thích vai trò của siêu tham số và quy trình lựa chọn bằng tập validation."
  - "So sánh cách dùng tập validation và tập test trong đánh giá mô hình."
  - "Tính precision, recall và F1 từ ma trận nhầm lẫn."
  - "Lựa chọn chỉ số đánh giá phù hợp với mục tiêu và ràng buộc của bài toán."
prerequisites:
  - "Hold-out, cross-validation và bootstrap"
assessment: true
---

# Lựa chọn tham số và chỉ số đánh giá

> [!SUMMARY] Tóm tắt nhanh
> Siêu tham số điều khiển cách mô hình học và cần được chọn bằng dữ liệu validation. Chỉ số đánh giá phải phản ánh đúng loại lỗi và mục tiêu sử dụng; tập test được giữ riêng để ước lượng chất lượng cuối cùng.

## 1. Tổng quan

Một mô hình học máy không chỉ phụ thuộc vào dữ liệu mà còn phụ thuộc vào những lựa chọn đặt trước khi huấn luyện. Chọn các giá trị đó bằng cách thử trên tập validation giúp so sánh mô hình có quy tắc rõ ràng. Sau khi chọn xong, cần đánh giá cuối cùng trên dữ liệu chưa dùng để lựa chọn. Bài này nối tiếp [Hold-out, cross-validation và bootstrap](./01-hold-out-cross-validation-va-bootstrap.md), tập trung vào cách chọn tham số và đọc các chỉ số đánh giá.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của siêu tham số và quy trình lựa chọn bằng tập validation.
- [ ] So sánh cách dùng tập validation và tập test trong đánh giá mô hình.
- [ ] Tính precision, recall và F1 từ ma trận nhầm lẫn.
- [ ] Lựa chọn chỉ số đánh giá phù hợp với mục tiêu và ràng buộc của bài toán.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Hold-out, cross-validation và bootstrap](./01-hold-out-cross-validation-va-bootstrap.md), giới thiệu cách chia dữ liệu để ước lượng hiệu năng. Hãy nhớ rằng tập huấn luyện dùng để khớp mô hình, còn tập validation dùng để so sánh lựa chọn. Một chỉ số tốt cần phù hợp với loại bài toán; chẳng hạn accuracy thường dùng cho phân loại, còn MAE hoặc MSE dùng cho hồi quy.

## 4. Thử đoán trước

1. Vì sao không nên dùng tập test để thử hàng loạt giá trị tham số?
2. Trong bài toán phát hiện bệnh, nên quan tâm đến lỗi bỏ sót hay báo động nhầm?
3. Nếu precision cao nhưng recall thấp, mô hình đang gặp vấn đề gì?

## 5. Kiến thức cốt lõi

### 5.1. Siêu tham số và lựa chọn tham số

**Hyperparameter** (siêu tham số) là giá trị người dùng đặt trước hoặc chọn ngoài quá trình khớp các tham số nội tại từ dữ liệu. Chẳng hạn, **Ridge regression** (hồi quy Ridge) dùng $λ$ để điều chỉnh mức phạt độ lớn hệ số; $λ$ lớn thường khiến hệ số bị co mạnh hơn. **Linear SVM** (máy véc-tơ hỗ trợ tuyến tính) có siêu tham số $C$ điều chỉnh mức đánh đổi giữa biên phân tách rộng và việc phạt lỗi huấn luyện.

**Hyperparameter tuning** (lựa chọn siêu tham số) là tìm bộ giá trị thích hợp cho thuật toán học máy, để đạt hiệu quả tốt theo tiêu chí đã xác định. Không có một giá trị luôn tốt nhất với mọi dữ liệu. Vì thế, ta tạo một tập hữu hạn $S$ gồm các giá trị ứng viên, ví dụ $λ$ từ 0.01 đến 100, rồi so sánh chúng trên dữ liệu chưa dùng để huấn luyện.

### 5.2. Tập validation và hold-out

**Validation set** (tập validation, hay tập tối ưu) là phần dữ liệu tách từ tập dữ liệu ban đầu để lựa chọn tham số. Với mỗi giá trị $λ$ trong $S$, ta huấn luyện mô hình trên $D_{train}$ rồi đo hiệu năng trên $T_{validation}$. Nếu chỉ số là lỗi thì chọn giá trị thấp hơn; nếu là điểm mà càng cao càng tốt, chọn giá trị cao hơn. Ký hiệu $P_λ$ là kết quả đo ứng với giá trị đó.

Quy trình hold-out có thể tóm tắt như sau:

```mermaid
flowchart TD
 A["Tập dữ liệu D"] --> B["Dtrain: huấn luyện từng ứng viên"]
 A --> C["Tvalidation: so sánh ứng viên"]
 B --> D["Chọn tham số lambda*"]
 C --> D
 D --> E["Huấn luyện lại trên Dtrain hợp Tvalidation"]
 E --> F["Đánh giá cuối trên Ttest"]
```

Bản hold-out đơn giản chỉ có train và validation cũng có thể dùng để lựa chọn, sau đó huấn luyện lại trên toàn bộ dữ liệu sẵn có với tham số đã chọn. Tuy nhiên, nếu cần một ước lượng cuối cùng đáng tin cậy về dữ liệu mới, phải giữ một tập test riêng.

### 5.3. Tách lựa chọn khỏi đánh giá cuối

**Test set** (tập test, tập kiểm tra) chỉ dùng sau khi đã chốt tham số và quy trình. Trong quy trình ba tập, mô hình được huấn luyện ứng với từng $λ$ trên $D_{train}$; validation giúp chọn $λ^*$. Sau đó huấn luyện lại trên $D_{train} \cup T_{validation}$ với $λ^*$, rồi đo một lần trên $T_{test}$. Việc dùng test để lựa chọn lặp đi lặp lại khiến ta vô tình tối ưu theo test, làm kết quả cuối lạc quan.

| Thành phần | Vai trò | Dùng để chọn tham số? |
|---|---|---|
| $D_{train}$ | Học quy tắc từ dữ liệu | Không trực tiếp |
| $T_{validation}$ | So sánh ứng viên và lựa chọn | Có |
| $T_{test}$ | Ước lượng chất lượng cuối cùng | Không |

Hold-out không phải cách duy nhất. **Cross-validation** (kiểm định chéo) chia dữ liệu thành nhiều phần và lần lượt dùng phần khác nhau để đánh giá, giúp tận dụng dữ liệu tốt hơn khi số mẫu hạn chế. Các cách lấy mẫu khác cũng có thể thay hold-out, miễn quy trình không làm rò rỉ thông tin giữa các phần dữ liệu.

### 5.4. Chọn tiêu chí đánh giá

**Metric** (chỉ số đánh giá) biến chất lượng mô hình thành đại lượng có thể so sánh. Với phân loại, **accuracy** (độ chính xác) là tỷ lệ dự đoán đúng trên tổng số dự đoán. Với hồi quy, có thể dùng **MAE** (sai số tuyệt đối trung bình), là trung bình độ lớn sai lệch giữa giá trị dự đoán và thực tế, hoặc **MSE** (sai số bình phương trung bình), trung bình bình phương sai lệch. MSE phạt sai số lớn mạnh hơn MAE.

Đánh giá mô hình còn có các chiều khác ngoài điểm dự đoán: **efficiency** (hiệu quả về tài nguyên) đo thời gian và bộ nhớ khi huấn luyện, kiểm thử; **robustness** (độ vững) nói về khả năng chịu lỗi, dữ liệu thiếu hoặc nhiễu; **scalability** (khả năng mở rộng) phản ánh khả năng xử lý dữ liệu lớn hơn; **interpretability** (khả năng diễn giải) là mức độ con người hiểu được kết quả; **complexity** (độ phức tạp) gồm số lượng tham số và phép toán. Một mô hình điểm số tốt nhưng quá chậm hoặc khó giải thích có thể không phù hợp triển khai.

### 5.5. Ma trận nhầm lẫn, precision và recall

**Confusion matrix** (ma trận nhầm lẫn) đếm kết quả đúng và sai của bộ phân loại. Xét một lớp được coi là lớp dương: **TP** (true positive, dương tính thật) là mẫu thuộc lớp và được dự đoán đúng vào lớp đó; **FP** (false positive, dương tính giả) là mẫu không thuộc lớp nhưng bị gán vào lớp; **FN** (false negative, âm tính giả) là mẫu thuộc lớp nhưng bị dự đoán sang lớp khác. (TN, âm tính thật, là mẫu ngoài lớp được dự đoán ngoài lớp.)

**Precision** (độ chính xác dương) hỏi: trong các dự đoán gán vào lớp, bao nhiêu dự đoán đúng? Công thức là $Precision = TP / (TP + FP)$. **Recall** (độ bao phủ) hỏi: trong tất cả mẫu thực sự thuộc lớp, mô hình nhận diện được bao nhiêu? Công thức là $Recall = TP / (TP + FN)$. Với bài toán nhiều lớp, các đại lượng này có thể tính riêng cho từng lớp $c_i$.

### 5.6. F1 và đánh đổi giữa hai loại lỗi

**F1 score** (điểm F1) là trung bình điều hòa của precision và recall: $F1 = 2 \times Precision \times Recall / (Precision + Recall)$. Trung bình điều hòa khiến F1 thấp nếu một trong hai thành phần thấp, nên hữu ích khi muốn cân bằng việc hạn chế FP và FN. F1 không tính trực tiếp TN và không thay thế được mọi mục tiêu: nếu chi phí hai loại lỗi khác nhau, cần cân nhắc chỉ số và ngưỡng phù hợp.

## 6. Giải thích chi tiết

Việc chọn tham số là một phần của quá trình học, dù mô hình không cập nhật siêu tham số từ từng quan sát như các hệ số nội tại. Nếu thử nhiều giá trị trên validation, một ứng viên có thể thắng nhờ tình cờ hợp với tập đó. Cross-validation có thể làm kết quả lựa chọn ổn định hơn bằng cách lấy trung bình qua các lượt chia, nhưng vẫn không biến test thành dữ liệu được phép dùng để tinh chỉnh.

> [!TIP] Chọn theo lỗi
> Hãy mô tả trước hậu quả của FP và FN. Sau đó mới chọn chỉ số và hướng tối ưu. Điều này tránh chọn accuracy chỉ vì nó quen thuộc.

> [!WARNING] Giữ riêng test
> Mỗi lần thay tham số sau khi xem điểm test đều làm test tham gia vào lựa chọn. Khi đó, điểm test không còn là ước lượng độc lập cho quy trình đã chọn.

> [!NOTE] Nhiều tiêu chí
> Hiệu năng không chỉ là điểm số dự đoán. Với hệ thống thực tế, thời gian, bộ nhớ, độ vững, khả năng mở rộng và khả năng diễn giải có thể ảnh hưởng trực tiếp đến việc chọn mô hình.

Trường hợp mẫu thuộc nhiều nhóm hoặc có phân bố lớp mất cân bằng cần đọc kỹ từng lớp. Accuracy có thể cao dù mô hình bỏ sót phần lớn lớp hiếm. Precision thấp nghĩa là nhiều dự đoán dương là báo động nhầm; recall thấp nghĩa là nhiều mẫu dương thực tế bị bỏ lọt. Không có một chỉ số nào thay cho hiểu biết về mục tiêu.

## 7. Ví dụ minh họa

Giả sử một nhóm xây bộ phân loại để gắn cờ giao dịch cần rà soát. Họ cân nhắc một số giá trị $λ$ cho Ridge regression dùng trong một bước phân loại, và quyết định chọn tham số theo F1 vì muốn cân bằng cảnh báo đúng với khả năng tìm ra giao dịch đáng ngờ.

Bước 1: Chia dữ liệu thành train, validation và test. Bước 2: Với từng $λ$ thuộc tập ứng viên, huấn luyện trên train rồi tính precision, recall, F1 trên validation. Bước 3: Chọn $λ^*$ có F1 validation cao nhất, miễn là cách đo và dữ liệu chia đã được xác định trước. Bước 4: Huấn luyện lại trên train hợp validation bằng $λ^*$, rồi dùng test để báo cáo đánh giá cuối.

Để hiểu chỉ số, giả sử trên một lượt đánh giá, tính tay có $TP=8$, $FP=2$, $FN=4$. Precision bằng $8/(8+2)=0.8$; recall bằng $8/(8+4)=2/3$; F1 bằng $2 \times 0.8 \times (2/3)/(0.8+2/3)$, xấp xỉ $0.727$. Precision cao hơn recall: khi đã gắn cờ, mô hình thường đúng, nhưng vẫn bỏ sót một số giao dịch đáng ngờ. Nếu mục tiêu là giảm bỏ sót, nhóm cần chú ý recall và đánh đổi có thể chấp nhận nhiều FP hơn.

## 8. Thực hành

Giả sử một bộ phân loại email có $TP=12$, $FP=3$, $FN=5$. Hãy tính precision, recall và F1; sau đó nêu ý nghĩa của việc precision cao hơn recall. Cuối cùng, giải thích vì sao không dùng tập test để chọn tham số.

- [ ] Tính precision từ TP và FP.
- [ ] Tính recall từ TP và FN.
- [ ] Tính F1 từ hai kết quả trên.
- [ ] Mô tả ngắn vai trò của test.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Precision tính tay là $12/(12+3)=0.8$. Recall là $12/(12+5)=12/17$, xấp xỉ $0.706$. F1 là $2 \times 0.8 \times (12/17)/(0.8+12/17)$, xấp xỉ $0.75$. Precision cao hơn recall cho thấy trong số email bị gắn cờ, tỷ lệ đúng khá cao, nhưng còn bỏ sót một phần email thuộc lớp cần tìm. Tập test cần được giữ lại để ước lượng cuối; dùng nó để chọn tham số sẽ khiến đánh giá bị ảnh hưởng bởi quyết định lựa chọn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm siêu tham số với hệ số đã học** — siêu tham số như $λ$ hoặc $C$ được lựa chọn trước/ngoài bước khớp; hệ số mô hình được ước lượng từ dữ liệu huấn luyện.
- **Nhầm validation với test** — validation phục vụ so sánh và chọn; test dành cho đánh giá cuối cùng.
- **Nhầm precision với recall** — precision xét các dự đoán dương; recall xét các mẫu thực sự dương.
- **Nhầm accuracy với chất lượng toàn diện** — accuracy không đo thời gian, bộ nhớ, độ vững, khả năng diễn giải hay mức độ bỏ sót của từng lớp.

## 10. Giải thích bằng lời của bạn

1. Vì sao một siêu tham số tốt trên dữ liệu này chưa chắc tốt trên dữ liệu khác?
2. Hãy tự diễn đạt sự khác nhau giữa tập validation và tập test.
3. Trong một tình huống bạn quan tâm, FP và FN gây hậu quả khác nhau thế nào?
4. Khi nào F1 hữu ích, và nó bỏ qua thông tin nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trong lựa chọn tham số bằng hold-out, vai trò chính của tập validation là gì?

A. Chọn giữa các giá trị tham số dựa trên hiệu năng đo được  
B. Lưu các nhãn để mô hình dùng làm dự đoán đầu ra  
C. Thay thế hoàn toàn bước huấn luyện mô hình  
D. Đảm bảo mô hình luôn đúng trên mọi dữ liệu mới  

**Đáp án:** A. **Giải thích:** Validation so sánh ứng viên; nó không thay huấn luyện và không bảo đảm đúng tuyệt đối.

### Câu 2

Một dự đoán được tính là FP khi nào?

A. Mẫu thuộc lớp và được gán đúng lớp  
B. Mẫu không thuộc lớp nhưng bị gán vào lớp đó  
C. Mẫu thuộc lớp nhưng bị gán sang lớp khác  
D. Mẫu không thuộc lớp và được gán ra ngoài lớp  

**Đáp án:** B. **Giải thích:** FP là dương tính giả; C mô tả FN.

### Câu 3

Chỉ số nào là trung bình điều hòa giữa precision và recall?

A. Accuracy  
B. MSE  
C. F1  
D. MAE  

**Đáp án:** C. **Giải thích:** F1 kết hợp precision và recall bằng trung bình điều hòa.

### Câu 4

Đâu là lý do nên giữ tập test riêng sau khi chọn tham số? (chọn nhiều)

A. Để tham số được chọn dựa trên test nhiều lần  
B. Để có đánh giá cuối ít bị ảnh hưởng bởi các lựa chọn tinh chỉnh  
C. Để test thay thế hoàn toàn tập huấn luyện  
D. Để ước lượng chất lượng trên dữ liệu chưa dùng trong lựa chọn  

**Đáp án:** B, D. **Giải thích:** Test cần tách khỏi lựa chọn để đánh giá cuối có ý nghĩa; nó không phải dữ liệu thay thế train.

### Câu 5

Đúng hay sai: MSE phạt sai số lớn mạnh hơn MAE vì sai lệch được bình phương.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bình phương làm sai lệch lớn đóng góp lớn hơn vào MSE.

### Câu 6

Một mô hình có recall thấp thường gặp vấn đề nào?

A. Nhiều mẫu dương thực tế bị bỏ sót  
B. Nhiều dự đoán dương là đúng  
C. Mô hình dùng quá ít bộ nhớ  
D. Mọi dự đoán âm đều là FP  

**Đáp án:** A. **Giải thích:** Recall dựa trên TP và FN; recall thấp thường đi cùng tỷ lệ bỏ sót cao.

### Câu 7

Nêu ngắn gọn một quy trình chọn tham số và đánh giá mô hình sao cho tập test không tham gia lựa chọn.

**Đáp án:** Chia dữ liệu thành train, validation và test; huấn luyện các ứng viên trên train rồi chọn tham số theo validation. Huấn luyện lại với tham số đã chọn trên train hợp validation, sau đó đánh giá cuối trên test.

## 12. Tóm tắt kiến thức

- Siêu tham số như $λ$ của Ridge hoặc $C$ của Linear SVM cần được lựa chọn phù hợp với dữ liệu và mục tiêu.
- Dùng train để huấn luyện, validation để chọn tham số, và test để đánh giá cuối sau khi đã chốt quy trình.
- Accuracy, MAE, MSE, precision, recall và F1 trả lời các câu hỏi khác nhau; cần chọn theo loại bài toán và hậu quả của lỗi.
- Đánh giá mô hình còn xét hiệu quả tài nguyên, độ vững, khả năng mở rộng, khả năng diễn giải và độ phức tạp.
- Precision liên quan FP, recall liên quan FN; F1 cân bằng precision và recall.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Khái niệm: regularization, confusion matrix, precision, recall, F1 score, cross-validation

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Đánh giá kết quả phân tích](./03-on-tap-danh-gia-ket-qua-phan-tich.md) để luyện cách chọn quy trình và chỉ số trong các tình huống khác nhau.
