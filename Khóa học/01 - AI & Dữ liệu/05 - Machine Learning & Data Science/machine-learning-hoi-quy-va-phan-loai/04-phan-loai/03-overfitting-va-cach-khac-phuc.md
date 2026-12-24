---
id: "ml-sml--17"
title: "Overfitting và cách khắc phục"
description: "Phân biệt underfitting, mô hình phù hợp và overfitting; chọn cách cải thiện khả năng khái quát hóa của mô hình phân loại."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy-logistic", "overfitting", "regularization"]
objectives:
  - "Giải thích underfitting, overfitting và khả năng khái quát hóa."
  - "So sánh sai số trên tập huấn luyện và tập dữ liệu chưa dùng để huấn luyện."
  - "Liệt kê và vận dụng các cách giảm overfitting phù hợp."
  - "Nhận diện giới hạn của việc thêm dữ liệu, bỏ đặc trưng và regularization."
prerequisites:
  - "Hàm mất mát logistic và gradient descent"
assessment: true
---

# Overfitting và cách khắc phục
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp nhận ra khi mô hình quá đơn giản hoặc quá bám dữ liệu huấn luyện, và chọn cách cải thiện khả năng dự đoán trên dữ liệu mới.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở bài trước, ta dùng hàm mất mát logistic và gradient descent để học các tham số của bộ phân loại. Nhưng tối ưu tốt trên dữ liệu đã thấy chưa đảm bảo mô hình dự đoán tốt cho ví dụ mới. Một mô hình có thể quá đơn giản, vừa đủ, hoặc quá phức tạp so với lượng và đặc điểm dữ liệu. Bài này tập trung vào cách nhận diện những trường hợp ấy và ba hướng xử lý: thu thập thêm dữ liệu, chọn bớt đặc trưng, và regularization.

## 2. Mục tiêu học tập
- [ ] Giải thích underfitting, overfitting và khả năng khái quát hóa.
- [ ] So sánh sai số trên tập huấn luyện và tập dữ liệu chưa dùng để huấn luyện.
- [ ] Liệt kê và vận dụng các cách giảm overfitting phù hợp.
- [ ] Nhận diện giới hạn của việc thêm dữ liệu, bỏ đặc trưng và regularization.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Hàm mất mát logistic và gradient descent](./02-ham-mat-mat-logistic-va-gradient-descent.md). Cần nhớ rằng mô hình logistic biến tổng có trọng số của các đặc trưng thành xác suất qua hàm sigmoid; thuật toán học tham số bằng cách giảm hàm mất mát. Đường biên quyết định phụ thuộc vào các tham số đã học.

## 4. Thử đoán trước
1. Nếu một mô hình gần như nhớ từng ví dụ huấn luyện, điều gì có thể xảy ra khi gặp dữ liệu mới?
2. Sai số huấn luyện thấp có đủ chứng minh mô hình hữu ích không?
3. Nếu mô hình bỏ qua một xu hướng rõ ràng của dữ liệu, nên nghi ngờ vấn đề nào?

## 5. Kiến thức cốt lõi

### 5.1. Khả năng khái quát hóa
**Generalization** (khả năng khái quát hóa) là khả năng dùng điều đã học từ dữ liệu huấn luyện để dự đoán đúng trên dữ liệu mới cùng bài toán. Mục tiêu không phải ghi nhớ các ví dụ cũ, mà là nắm được quy luật có ích cho các ví dụ chưa gặp.

Để ước lượng khả năng này, thường giữ một phần dữ liệu riêng làm tập kiểm tra hoặc tập xác thực. Mô hình không được dùng nhãn của phần dữ liệu đó để cập nhật tham số. Sai số trên dữ liệu giữ riêng cung cấp góc nhìn khác với sai số huấn luyện, dù nó không bảo đảm mọi dữ liệu tương lai đều giống hệt.

### 5.2. Underfit, vừa đủ và overfit
**Underfitting** (khớp thiếu) xảy ra khi mô hình quá đơn giản hoặc chưa học đủ để nắm quy luật quan trọng. Sai số thường cao cả trên tập huấn luyện lẫn dữ liệu chưa dùng.

Mô hình **just right** (vừa đủ) nắm được cấu trúc có ích mà không chạy theo những chi tiết ngẫu nhiên. Sai số huấn luyện và sai số trên dữ liệu giữ riêng đều hợp lý, và chênh lệch giữa chúng không quá lớn.

**Overfitting** (khớp quá mức) xảy ra khi mô hình bám quá sát những chi tiết riêng của tập huấn luyện, kể cả nhiễu hoặc ngoại lệ. Sai số huấn luyện có thể rất thấp, nhưng sai số trên dữ liệu mới cao hơn rõ rệt. Mô hình đã học cả những chi tiết không lặp lại thay vì chỉ học quy luật chung.

| Trạng thái | Tập huấn luyện | Dữ liệu chưa dùng | Dấu hiệu thường gặp |
|---|---|---|---|
| Underfit | Sai số cao | Sai số cao | Mô hình bỏ sót quy luật |
| Vừa đủ | Sai số thấp hợp lý | Sai số thấp hợp lý | Dự đoán ổn định hơn |
| Overfit | Sai số rất thấp | Sai số cao hơn rõ | Mô hình bám cả nhiễu |

### 5.3. Sơ đồ chẩn đoán
```mermaid
flowchart TD
A["Đối chiếu sai số huấn luyện và dữ liệu giữ riêng"] --> B["Cả hai đều cao"]
A --> C["Huấn luyện thấp, dữ liệu giữ riêng cao"]
A --> D["Cả hai hợp lý và gần nhau"]
B --> E["Nghi underfitting"]
C --> F["Nghi overfitting"]
D --> G["Mô hình có vẻ vừa đủ"]
```

Đây là dấu hiệu chẩn đoán, không phải phép kết luận tự động. Chênh lệch có thể do tập dữ liệu giữ riêng nhỏ, dữ liệu phân bố khác nhau, hoặc cách đo sai số không phù hợp. Với phân loại, cần xem cách tính mất mát và cả tác động của ngưỡng dự đoán; không nên chỉ nhìn một con số tách khỏi mục tiêu ứng dụng.

### 5.4. Ba hướng giảm overfitting
Có thể **thu thập thêm dữ liệu** đại diện cho tình huống mô hình sẽ gặp. Nhiều ví dụ đa dạng giúp mô hình khó ghi nhớ một số ít trường hợp riêng lẻ. Dữ liệu lặp lại hoặc không đại diện có thể không giúp nhiều.

Có thể **chọn bớt đặc trưng** nếu một số đầu vào không liên quan, trùng lặp, hoặc làm mô hình bám nhiễu. Việc bỏ đặc trưng cần dựa trên hiểu biết bài toán và đánh giá có kiểm soát; bỏ nhầm một tín hiệu quan trọng có thể gây khớp thiếu.

Có thể dùng **regularization** (điều chuẩn) để phạt các tham số quá lớn, khiến mô hình ưu tiên nghiệm đơn giản hơn. Ý tưởng này áp dụng cho logistic regression và sẽ được trình bày riêng trong bài tiếp theo. Điều chuẩn không tự động giải quyết dữ liệu lỗi, lệch hoặc chọn sai đặc trưng.

## 6. Giải thích chi tiết

### Vì sao mô hình quá phức tạp lại thất bại?
Hãy tưởng tượng dữ liệu phân loại email có một xu hướng thật: thư có một số dấu hiệu nội dung thường là quảng cáo. Nhưng tập huấn luyện hữu hạn cũng chứa những chi tiết tình cờ, chẳng hạn một từ xuất hiện trong vài thư quảng cáo nhưng không có quan hệ bền vững với nhãn. Nếu mô hình có quá nhiều tự do, nó có thể gán trọng số lớn cho các dấu hiệu tình cờ ấy. Trên tập cũ, lựa chọn đó làm dự đoán trông rất tốt; trên thư mới, dấu hiệu không còn đúng và dự đoán sai.

Trong hồi quy logistic, các đặc trưng được kết hợp thành $z = w_1x_1 + \cdots + w_nx_n + b$, rồi sigmoid chuyển $z$ thành xác suất. Khi có nhiều đặc trưng không hữu ích hoặc các đặc trưng được biến đổi để biểu diễn ranh giới phức tạp, mô hình có thêm cách uốn theo ví dụ huấn luyện. Phức tạp không đồng nghĩa với tốt hơn: độ phù hợp cần được đánh giá trên dữ liệu chưa dùng.

### Đọc sai số một cách cẩn thận
Nếu cả sai số huấn luyện và sai số giữ riêng đều cao, mô hình có thể đang khớp thiếu. Khi đó, chỉ phạt tham số mạnh hơn thường làm tình hình tệ thêm. Nếu sai số huấn luyện thấp nhưng sai số giữ riêng cao, overfitting là khả năng đáng xem xét; có thể kiểm tra đặc trưng, thêm dữ liệu phù hợp hoặc điều chuẩn.

**Training set** (tập huấn luyện) dùng để điều chỉnh tham số. **Validation set** (tập xác thực) giúp so sánh lựa chọn mô hình và siêu tham số. **Test set** (tập kiểm tra) nên được giữ cho đánh giá cuối cùng. Nếu liên tục thử nhiều phương án trên cùng tập kiểm tra rồi chọn phương án tốt nhất, ta đã gián tiếp tối ưu theo tập đó; kết quả cuối có thể lạc quan quá mức.

> [!TIP] Đọc hai sai số
> Hãy hỏi lần lượt: mô hình có học được quy luật trong dữ liệu huấn luyện không, rồi khoảng cách giữa kết quả huấn luyện và dữ liệu giữ riêng lớn đến đâu? Hai câu hỏi này giúp phân biệt khớp thiếu với khớp quá mức.

> [!WARNING] Dữ liệu đại diện
> Thêm nhiều ví dụ không bảo đảm cải thiện nếu các ví dụ mới lặp lại cùng một kiểu hoặc khác xa môi trường triển khai. Dữ liệu cần phù hợp với những trường hợp mô hình sẽ dự đoán.

### Chọn cách xử lý theo dấu hiệu
Với underfitting, mô hình có thể cần biểu diễn đủ sức nắm quan hệ thật hoặc cần huấn luyện phù hợp hơn. Ba cách trong bài—thêm dữ liệu, chọn bớt đặc trưng, điều chuẩn—nhắm chủ yếu tới overfitting và không phải thuốc chữa chung cho mọi lỗi. Nếu chọn bớt đặc trưng trong khi mô hình vốn đã thiếu tín hiệu, ta có thể làm sai số cao hơn.

Với overfitting, xem xét trước tính hữu ích và chất lượng của đặc trưng. Nếu có thể thu thêm ví dụ đa dạng, dữ liệu giúp phân biệt quy luật lặp lại với chi tiết tình cờ. Khi dữ liệu khó bổ sung hoặc mô hình còn quá linh hoạt, regularization tạo một đánh đổi: mô hình chấp nhận khớp tập huấn luyện kém hoàn hảo hơn để có thể dự đoán ổn định hơn. Cường độ điều chuẩn phải được chọn bằng dữ liệu xác thực, không theo cảm giác.

> [!NOTE] Không có bảo đảm
> Cả sai số thấp lẫn một cách xử lý quen thuộc đều không bảo đảm hiệu quả ngoài thực tế. Hãy kiểm tra chất lượng nhãn, sự khác biệt giữa dữ liệu huấn luyện và dữ liệu triển khai, và chi phí của từng loại lỗi.

## 7. Ví dụ minh họa
Giả sử một nhóm xây bộ phân loại hồ sơ để dự đoán ứng viên có hoàn thành khóa đào tạo hay không. Nhóm có đặc trưng về thời lượng học, số bài đã hoàn thành và một mã hồ sơ nội bộ. Mã hồ sơ có thể vô tình gắn với nhãn trong tập hiện có nhưng không mang ý nghĩa dự đoán ổn định.

1. Nhóm huấn luyện mô hình và thấy sai số huấn luyện thấp. Đây mới chỉ là bằng chứng rằng mô hình khớp được các hồ sơ đã thấy.
2. Nhóm đánh giá trên hồ sơ giữ riêng và thấy sai số cao hơn rõ. Mẫu hình này gợi ý overfitting, dù cần kiểm tra thêm cách chia dữ liệu và chất lượng nhãn.
3. Nhóm xem xét đặc trưng. Mã hồ sơ không mô tả hành vi học tập; bỏ nó là lựa chọn hợp lý để tránh học quan hệ ngẫu nhiên. Nhóm phải đánh giá lại trên tập xác thực.
4. Nếu có thể, nhóm thu thập thêm hồ sơ từ các nhóm học viên và giai đoạn khác nhau để dữ liệu huấn luyện phản ánh đa dạng tình huống. Không dùng nhãn tập kiểm tra để tinh chỉnh.
5. Nếu khoảng cách sai số vẫn lớn, nhóm thử regularization và so sánh các mức bằng tập xác thực. Nhóm chọn mô hình có kết quả phù hợp với mục tiêu, rồi chỉ dùng tập kiểm tra cho đánh giá cuối.

Lý do của từng bước là giảm cơ hội ghi nhớ tín hiệu tình cờ trong khi vẫn giữ thông tin thật. Nếu cả sai số huấn luyện lẫn xác thực đều cao, cần xem lại khả năng biểu diễn hoặc dữ liệu thay vì tiếp tục làm mô hình đơn giản hơn.

## 8. Thực hành
Một mô hình phân loại tin nhắn có sai số huấn luyện thấp nhưng sai số trên dữ liệu xác thực cao. Mô hình dùng nhiều đặc trưng, trong đó có một mã ngẫu nhiên gắn với mỗi tin nhắn. Hãy viết ra chẩn đoán ban đầu và kế hoạch xử lý theo thứ tự; nêu một giới hạn cần theo dõi.

- [ ] Nêu trạng thái khớp có khả năng xảy ra và lý do.
- [ ] Đề xuất ít nhất hai cách xử lý phù hợp.
- [ ] Nêu cách đánh giá các lựa chọn mà không dùng sai tập dữ liệu.
- [ ] Giải thích vì sao một giới hạn có thể làm cách xử lý thất bại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dấu hiệu gợi ý overfitting vì mô hình khớp tập huấn luyện tốt nhưng tổng quát hóa kém trên tập xác thực. Có thể kiểm tra và bỏ mã ngẫu nhiên nếu nó không có ý nghĩa dự đoán, thu thêm tin nhắn đa dạng, rồi thử regularization. Dùng tập xác thực để so sánh các lựa chọn và giữ tập kiểm tra cho đánh giá cuối. Nếu dữ liệu mới không đại diện cho tin nhắn thực tế hoặc nhãn sai, các thay đổi này vẫn có thể không cải thiện kết quả.

</details>

## 9. Những lỗi thường gặp
- **Nhầm sai số huấn luyện thấp với mô hình tốt** — cần đối chiếu dữ liệu chưa dùng; thấp trên dữ liệu cũ có thể là dấu hiệu ghi nhớ.
- **Nhầm overfitting với underfitting** — overfitting thường có khoảng cách lớn giữa huấn luyện và xác thực; underfitting thường kém trên cả hai.
- **Nhầm thêm dữ liệu với thêm bản sao** — dữ liệu hữu ích cần đa dạng và đại diện, không chỉ tăng số dòng.
- **Nhầm bỏ đặc trưng với luôn làm mô hình tốt hơn** — bỏ tín hiệu liên quan có thể làm mô hình khớp thiếu.

## 10. Giải thích bằng lời của bạn
1. Hãy định nghĩa khả năng khái quát hóa bằng lời của bạn.
2. Vì sao mô hình có sai số huấn luyện thấp vẫn có thể dự đoán kém?
3. Bạn sẽ phân biệt underfitting và overfitting bằng những dấu hiệu nào?
4. Trong một bài toán quen thuộc với bạn, dữ liệu, đặc trưng hoặc regularization có thể giúp ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Mô tả nào phù hợp nhất với overfitting?

A. Sai số cao ở cả dữ liệu huấn luyện và dữ liệu giữ riêng  
B. Sai số thấp ở huấn luyện nhưng cao hơn rõ trên dữ liệu giữ riêng  
C. Sai số tương tự và hợp lý trên cả hai tập  
D. Mô hình chưa cập nhật tham số lần nào  

**Đáp án:** B. **Giải thích:** Mô hình bám quá sát tập huấn luyện nên thường kém trên dữ liệu chưa thấy; A gợi ý khớp thiếu, C gợi ý phù hợp hơn, D không mô tả dấu hiệu overfitting.

### Câu 2
Nếu sai số huấn luyện và xác thực đều cao, chẩn đoán ban đầu nào hợp lý nhất?

A. Có thể mô hình đang khớp thiếu và chưa nắm quy luật  
B. Chắc chắn dữ liệu xác thực có nhãn trùng lặp  
C. Mô hình đã ghi nhớ hoàn hảo tập huấn luyện  
D. Regularization chắc chắn đang quá yếu  

**Đáp án:** A. **Giải thích:** Sai số cao trên cả hai tập thường gợi ý underfitting; các phương án khác khẳng định nguyên nhân không suy ra được từ dấu hiệu này.

### Câu 3
Vì sao nên giữ tập kiểm tra cho đánh giá cuối cùng?

A. Để dùng nhãn tập kiểm tra cập nhật trọng số sau mỗi vòng  
B. Để tăng số đặc trưng mà không cần đánh giá lại  
C. Để ước lượng kết quả cuối mà ít bị ảnh hưởng bởi việc chọn mô hình  
D. Để thay thế hoàn toàn tập huấn luyện và xác thực  

**Đáp án:** C. **Giải thích:** Dùng tập kiểm tra lặp đi lặp lại để chọn mô hình khiến quyết định thích nghi với tập đó; A, B và D không phải mục đích của tập kiểm tra.

### Câu 4
Những hành động nào có thể giúp giảm overfitting khi được áp dụng hợp lý? (chọn nhiều)

A. Thu thập thêm ví dụ đa dạng, phù hợp  
B. Bỏ mọi đặc trưng có giá trị số lớn mà không kiểm tra  
C. Chọn bớt đặc trưng không hữu ích hoặc gây nhiễu  
D. Thử regularization và chọn mức bằng tập xác thực  

**Đáp án:** A, C, D. **Giải thích:** Dữ liệu đa dạng, chọn đặc trưng có căn cứ và điều chuẩn có thể giảm overfitting; loại đặc trưng chỉ vì thang đo lớn không có cơ sở.

### Câu 5
Đúng hay sai: thêm thật nhiều bản sao của cùng một ví dụ luôn bảo đảm mô hình khái quát hóa tốt hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bản sao không bổ sung nhiều tình huống mới; dữ liệu cần đại diện và đa dạng, và không có cách nào bảo đảm kết quả chỉ từ số lượng.

### Câu 6
Giả sử mô hình phân loại hồ sơ dùng một mã định danh vô nghĩa và có sai số huấn luyện thấp hơn nhiều so với xác thực. Hành động nào hợp lý nhất để thử trước?

A. Giữ mã và chỉ báo cáo sai số huấn luyện  
B. Xóa toàn bộ đặc trưng còn lại  
C. Dùng tập kiểm tra để tinh chỉnh đến khi sai số thấp  
D. Đánh giá việc bỏ mã, rồi so sánh trên tập xác thực  

**Đáp án:** D. **Giải thích:** Mã vô nghĩa có thể là tín hiệu tình cờ; thử bỏ có căn cứ và đánh giá trên xác thực. A che giấu vấn đề, B loại thông tin tùy tiện, C làm rò rỉ tập kiểm tra vào quy trình chọn mô hình.

### Câu 7
Nêu ngắn gọn sự khác nhau giữa underfitting và overfitting, cùng một dấu hiệu giúp phân biệt chúng.

**Đáp án:** Underfitting là khi mô hình quá đơn giản hoặc học chưa đủ, nên thường sai nhiều trên cả tập huấn luyện lẫn dữ liệu giữ riêng. Overfitting là khi mô hình bám quá sát dữ liệu huấn luyện, thường thể hiện qua sai số huấn luyện thấp nhưng sai số dữ liệu giữ riêng cao hơn rõ.

## 12. Tóm tắt kiến thức
- Khả năng khái quát hóa là dự đoán tốt trên dữ liệu mới, không chỉ khớp dữ liệu huấn luyện.
- Underfitting thường có sai số cao trên cả hai tập; overfitting thường tạo khoảng cách lớn giữa chúng.
- Thu thập dữ liệu đa dạng, chọn bớt đặc trưng không hữu ích và regularization là các cách có thể giảm overfitting.
- Dùng tập xác thực để chọn phương án; giữ tập kiểm tra cho đánh giá cuối.
- Mọi biện pháp đều phụ thuộc chất lượng dữ liệu và mục tiêu ứng dụng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Supervised Machine Learning: Regression and Classification (DeepLearning.AI, Stanford Online)
- Bias-Variance Tradeoff
- Regularization in Machine Learning
- Training, Validation, and Test Sets

## 14. Bài học tiếp theo
Học tiếp [Regularization cho hồi quy tuyến tính và logistic](./04-regularization-cho-hoi-quy-tuyen-tinh-va-logistic.md) để tìm hiểu cách điều chuẩn được đưa vào hàm mục tiêu và cách nó tác động đến tham số mô hình.
