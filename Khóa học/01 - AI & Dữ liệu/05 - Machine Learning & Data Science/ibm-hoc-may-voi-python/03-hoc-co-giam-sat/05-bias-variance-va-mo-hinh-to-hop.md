---
id: "ibm-ml--13"
title: "Bias, variance và mô hình tổ hợp"
description: "Giải thích bias, variance, đánh đổi độ phức tạp và cách bagging, boosting kết hợp mô hình để cải thiện dự đoán."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "bias-variance", "ensemble"]
objectives:
  - "Giải thích bias, variance và prediction bias, prediction variance bằng ví dụ."
  - "So sánh underfitting, overfitting và cán cân bias–variance."
  - "Mô tả cách bagging và boosting kết hợp mô hình, cùng mục tiêu của từng phương pháp."
  - "Chọn hướng tổ hợp phù hợp khi mô hình có dấu hiệu variance hoặc bias cao."
prerequisites:
  - "Thuật toán K láng giềng gần nhất (KNN)"
assessment: true
---

# Bias, variance và mô hình tổ hợp

> [!SUMMARY] Tóm tắt nhanh
> Bài học phân biệt sai lệch có hệ thống với độ dao động do dữ liệu huấn luyện, rồi chỉ ra cách bagging và boosting kết hợp nhiều mô hình. Hiểu hai nguồn sai số này giúp chọn độ phức tạp và phương pháp tổ hợp phù hợp.

## 1. Tổng quan

Trong học có giám sát, một mô hình có thể dự đoán kém vì quá đơn giản hoặc vì học quá sát những chi tiết ngẫu nhiên của dữ liệu. Hai hiện tượng này liên quan đến **bias** (độ lệch) và **variance** (phương sai). KNN, cây quyết định, SVM hay mô hình hồi quy đều có thể gặp sự đánh đổi này khi ta thay đổi độ phức tạp hoặc cách huấn luyện. Bài học nối tiếp KNN và giới thiệu **ensemble models** (mô hình tổ hợp), tức kết hợp nhiều mô hình để tạo dự đoán chung ổn định hoặc chính xác hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích bias, variance và prediction bias, prediction variance bằng ví dụ.
- [ ] So sánh underfitting, overfitting và cán cân bias–variance.
- [ ] Mô tả cách bagging và boosting kết hợp mô hình, cùng mục tiêu của từng phương pháp.
- [ ] Chọn hướng tổ hợp phù hợp khi mô hình có dấu hiệu variance hoặc bias cao.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách KNN dùng các láng giềng gần nhất để dự đoán và vì sao đặc trưng cần được đưa về thang đo phù hợp: [Thuật toán K láng giềng gần nhất (KNN)](./04-thuat-toan-k-lang-gieng-gan-nhat-knn.md).

Hai ý cần nhớ: tập huấn luyện dùng để khớp mô hình; tập kiểm tra giúp ước lượng khả năng dự đoán trên dữ liệu chưa thấy. Dự đoán có thể lệch khỏi mục tiêu thật, và hai lần huấn luyện trên mẫu khác nhau có thể cho kết quả khác nhau.

## 4. Thử đoán trước

1. Nếu mô hình luôn bỏ lỡ một xu hướng rõ ràng dù dữ liệu huấn luyện thay đổi, vấn đề nghiêng về bias hay variance?
2. Nếu hai mô hình cùng loại khớp trên hai mẫu huấn luyện khác nhau cho đường cong rất khác nhau, điều gì đang cao?
3. Khi muốn giảm tác động của một cây quá nhạy với mẫu dữ liệu, nên cân nhắc bagging hay boosting?

## 5. Kiến thức cốt lõi

### 5.1. Bias và variance nhìn từ dự đoán

Bias đo khoảng cách có hệ thống giữa dự đoán trung bình của mô hình và giá trị mục tiêu thật. Bias cao nghĩa là mô hình thường dự đoán lệch khỏi mục tiêu; thường gặp khi mô hình quá đơn giản và dẫn đến **underfitting** (khớp thiếu). Bias thấp cho thấy dự đoán trung bình gần mục tiêu hơn, nhưng tự nó chưa đảm bảo mô hình tổng quát tốt.

Variance đo mức độ dự đoán thay đổi khi huấn luyện lại mô hình trên các mẫu khác nhau lấy từ cùng một tập dữ liệu. Variance cao nghĩa là mô hình nhạy với thành phần cụ thể của mẫu huấn luyện, kể cả nhiễu, và dễ **overfitting** (quá khớp). Variance thấp thường gắn với dự đoán ổn định hơn giữa các lần huấn luyện.

### 5.2. Prediction bias và prediction variance

**Prediction bias** (độ lệch dự đoán) là sai số trung bình giữa dự đoán và giá trị thật, có thể hình dung như khoảng cách trung bình có hướng. Ví dụ theo tài liệu khóa học: một đường hồi quy màu xanh có bias xấp xỉ 0,22; một đường màu đỏ lệch xuống 4 đơn vị có bias xấp xỉ 4,22. Màu chỉ là cách nhận diện hai đường trong ví dụ; điều cần chú ý là đường lệch xuống xa hơn thì bias lớn hơn.

**Prediction variance** (phương sai dự đoán) là độ biến động của dự đoán khi mô hình được huấn luyện lại trên các mẫu khác nhau của cùng tập dữ liệu. Nếu nhiều đường cong khớp các mẫu khác nhau nhưng tách xa nhau ở hai đầu miền dữ liệu, chúng biểu hiện variance đáng kể. Dự đoán tại vùng dữ liệu ít quan sát thường đặc biệt nhạy với mẫu huấn luyện.

### 5.3. Cán cân bias–variance

Khi tăng độ phức tạp, mô hình thường linh hoạt hơn: bias có thể giảm vì mô hình học được nhiều chi tiết, nhưng variance có thể tăng vì nó nhạy hơn với dữ liệu và nhiễu. Mô hình quá đơn giản thường có bias cao, variance thấp; mô hình quá phức tạp thường có bias thấp, variance cao. Mục tiêu là chọn điểm cân bằng cho sai số dự đoán trên dữ liệu mới, chứ không phải làm một trong hai đại lượng bằng không. Dữ liệu còn có sai số ngẫu nhiên vốn không thể loại bỏ hoàn toàn.

| Trạng thái | Bias | Variance | Dấu hiệu thường gặp |
|---|---|---|---|
| Underfitting | Cao | Thấp | Không nắm được cấu trúc chính, sai cả trên dữ liệu huấn luyện |
| Cân bằng phù hợp | Vừa phải | Vừa phải | Học được cấu trúc và dự đoán tương đối ổn định |
| Overfitting | Thấp | Cao | Khớp sát dữ liệu huấn luyện nhưng nhạy với mẫu |

### 5.4. Weak learners và strong learners

**Weak learner** (mô hình học yếu) là mô hình chỉ nhỉnh hơn đoán ngẫu nhiên trong bài toán tương ứng. Cách gọi này thường dùng trong boosting. Một mô hình đơn giản có thể có bias cao, variance thấp và underfit. Tuy nhiên, “yếu” không có nghĩa là vô dụng: nhiều mô hình yếu có thể được kết hợp tuần tự để cải thiện dự đoán.

**Strong learner** (mô hình học mạnh) là mô hình có khả năng dự đoán tốt hơn trong bối cảnh đang xét. Một mô hình phức tạp có thể có bias thấp nhưng variance cao, nên vẫn dễ overfit. Mạnh không đồng nghĩa với luôn tổng quát hóa tốt; cần đánh giá trên dữ liệu chưa dùng để huấn luyện.

### 5.5. Bagging: kết hợp các mô hình song song

**Bagging** (bootstrap aggregating, kết hợp lấy mẫu bootstrap) tạo nhiều tập huấn luyện bootstrap bằng cách lấy mẫu có hoàn lại từ dữ liệu, rồi huấn luyện các mô hình cùng loại trên các tập đó. Các mô hình có thể được huấn luyện độc lập. Với hồi quy, dự đoán thường được lấy trung bình; với phân loại, thường dùng bỏ phiếu đa số.

Mục tiêu chính là giảm variance mà không làm bias tăng đáng kể. **Random Forest** (rừng ngẫu nhiên) là ví dụ phổ biến: nó kết hợp nhiều cây quyết định, thường giúp dự đoán ổn định hơn một cây đơn lẻ vốn dễ nhạy với dữ liệu. Mô tả “cây nông” có thể áp dụng ở một số thiết lập, nhưng rừng ngẫu nhiên không bắt buộc mọi cây đều nông.

### 5.6. Boosting: sửa lỗi theo lượt

**Boosting** (tăng cường) huấn luyện mô hình theo tuần tự. Mỗi mô hình tiếp theo tập trung vào phần mô hình trước còn dự đoán sai. Với AdaBoost, trọng số của mẫu phân loại sai được tăng lên, còn mẫu phân loại đúng có trọng số tương đối giảm. Các dự đoán được kết hợp để tạo mô hình mạnh hơn.

Boosting thường hướng đến giảm bias và cải thiện dự đoán, nhưng nếu đẩy quá mạnh hoặc dữ liệu nhiễu, nó cũng có thể overfit. Các thuật toán phổ biến gồm **AdaBoost**, **Gradient Boosting** và **XGBoost**. Cách mỗi thuật toán cập nhật mô hình khác nhau; không phải tất cả đều dùng đúng một cơ chế trọng số mẫu như AdaBoost.

### 5.7. So sánh bagging và boosting

| Tiêu chí | Bagging | Boosting |
|---|---|---|
| Mục tiêu thường hướng tới | Giảm variance | Giảm bias |
| Cách huấn luyện | Nhiều mô hình độc lập, có thể song song | Tuần tự; mô hình sau tập trung phần còn sai |
| Cách xử lý dữ liệu | Tạo các mẫu bootstrap có hoàn lại | Thường cập nhật trọng số mẫu hoặc tối ưu phần dư/gradient |
| Mô hình con thường gặp | Mô hình nhạy, variance tương đối cao | Mô hình yếu, bias tương đối cao |
| Tình huống nên cân nhắc | Mô hình dễ overfit, kết quả dao động | Mô hình chưa học đủ cấu trúc, còn bias cao |

## 6. Giải thích chi tiết

### Vì sao trung bình giúp giảm variance?

Giả sử nhiều mô hình cùng dự đoán một giá trị nhưng sai số của mỗi mô hình dao động theo các hướng khác nhau. Lấy trung bình sẽ làm một phần dao động triệt tiêu nhau. Điều này hiệu quả nhất khi các mô hình không mắc cùng một sai số theo cùng cách. Bootstrap tạo ra những biến thể dữ liệu để các cây trong rừng không hoàn toàn giống nhau; Random Forest còn dùng ngẫu nhiên hóa đặc trưng khi xây cây. Nếu tất cả mô hình giống hệt và sai cùng hướng, chỉ tăng số lượng không tự động giải quyết vấn đề.

### Vì sao boosting có thể giảm bias?

Mô hình đầu tiên có thể bỏ sót một số vùng hoặc mẫu. Boosting đặt trọng tâm vào phần còn sai để mô hình tiếp theo bổ sung năng lực dự đoán. Lặp lại có kiểm soát có thể làm mô hình tổng hợp nắm được cấu trúc mà một mô hình yếu chưa học được. Đổi lại, chuỗi phụ thuộc tuần tự và có thể nhạy với nhiễu hoặc ngoại lệ.

### Chẩn đoán bằng sai số huấn luyện và kiểm tra

Nếu sai số huấn luyện và kiểm tra đều cao, mô hình có thể quá đơn giản hoặc đặc trưng chưa đủ hữu ích, tức bias cao. Nếu sai số huấn luyện thấp nhưng sai số kiểm tra cao, khoảng cách này gợi ý overfitting và variance cao. Đây là dấu hiệu thực hành, không phải phép đo trực tiếp duy nhất của bias và variance; cần dùng cách chia dữ liệu phù hợp và đánh giá nhất quán.

> [!TIP] Chẩn đoán trước
> Trước khi tăng độ phức tạp, hãy so sánh kết quả huấn luyện với kết quả trên dữ liệu chưa thấy. Khoảng cách lớn gợi ý variance; cả hai cùng kém gợi ý bias hoặc dữ liệu đầu vào chưa đủ thông tin.

> [!WARNING] Nhiễu vẫn còn
> Không có cách tổ hợp nào bảo đảm loại bỏ sai số ngẫu nhiên. Boosting quá nhiều lượt có thể học cả nhiễu; bagging cũng không sửa được một nguồn bias chung mà mọi mô hình đều mắc phải.

> [!NOTE] Thuật ngữ có ngữ cảnh
> “Weak” và “strong” mô tả năng lực tương đối trong một bài toán. Chúng không phải nhãn tuyệt đối cho mọi dữ liệu, và một mô hình mạnh vẫn có thể có variance cao.

## 7. Ví dụ minh họa

Giả sử một nhóm dự đoán giá thuê nhà từ diện tích. Một đường thẳng đơn giản dự đoán gần như cùng mức tăng cho mọi căn, trong khi dữ liệu thực tế có một đoạn tăng nhanh ở nhóm diện tích lớn.

1. Nhóm thấy sai số của mô hình còn cao cả trên tập huấn luyện lẫn tập kiểm tra. Điều này gợi ý mô hình chưa học đủ dạng quan hệ, nên bias có thể cao.
2. Nhóm thử mô hình linh hoạt hơn. Sai số huấn luyện giảm, nhưng khi đổi mẫu huấn luyện, đường cong ở vùng diện tích lớn thay đổi mạnh. Đó là dấu hiệu variance tăng.
3. Nếu chọn một cây quyết định nhạy với mẫu, nhóm có thể thử bagging: lấy nhiều mẫu bootstrap, huấn luyện các cây độc lập rồi lấy trung bình dự đoán giá thuê. Lý do là trung bình các cây khác nhau có thể làm giảm dao động.
4. Nếu mô hình đơn giản liên tục bỏ sót cấu trúc, nhóm có thể thử boosting: huấn luyện các mô hình nối tiếp để tập trung vào phần dự đoán còn sai. Cần theo dõi khả năng dự đoán trên dữ liệu chưa thấy để tránh học nhiễu.

Trong ví dụ tính tay theo tài liệu khóa học, bias của đường xanh khoảng 0,22. Nếu đường đỏ lệch xuống thêm 4 đơn vị theo cùng quy ước đo, bias khoảng $0{,}22 + 4 = 4{,}22$. Phép cộng minh họa vì sao dịch đường dự đoán xa mục tiêu làm sai lệch trung bình tăng.

## 8. Thực hành

Một mô hình cây duy nhất cho sai số huấn luyện thấp, nhưng kết quả trên tập kiểm tra thay đổi nhiều khi thay mẫu huấn luyện. Hãy ghi ra: dấu hiệu bias hay variance; phương pháp tổ hợp nên thử trước; và cách phương pháp đó tạo dự đoán chung.

- [ ] Nêu hiện tượng được gợi ý bởi độ dao động giữa các mẫu.
- [ ] Chọn bagging hoặc boosting và giải thích lựa chọn.
- [ ] Mô tả cách tạo dự đoán cuối cho bài toán hồi quy.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Độ dao động cao giữa các mẫu gợi ý variance cao và nguy cơ overfitting. Nên thử bagging vì huấn luyện nhiều cây trên các mẫu bootstrap để giảm sự phụ thuộc vào một mẫu cụ thể. Với hồi quy, lấy trung bình dự đoán của các cây.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bias với variance** — bias là độ lệch có hệ thống của dự đoán trung bình; variance là mức dự đoán thay đổi giữa các lần huấn luyện.
- **Nhầm mô hình phức tạp với mô hình tốt** — phức tạp có thể giảm bias nhưng cũng tăng variance và overfit.
- **Nhầm bagging với boosting** — bagging kết hợp các mô hình độc lập; boosting xây mô hình tuần tự để xử lý phần sai.
- **Nhầm weak learner với mô hình vô dụng** — weak learner chỉ nhỉnh hơn đoán ngẫu nhiên; nó có thể hữu ích khi được kết hợp đúng cách.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bias bằng cách mô tả một dự đoán thường lệch cùng hướng khỏi mục tiêu.
2. Hãy giải thích variance bằng cách nói điều gì xảy ra khi thay mẫu huấn luyện.
3. Vì sao tăng độ phức tạp có thể vừa giảm bias vừa tăng variance?
4. Hãy mô tả khác biệt giữa bagging và boosting bằng hai câu ngắn.

## 11. Câu hỏi ôn tập

### Câu 1

Tham số $k$ trong thuật toán KNN biểu thị điều gì?

A. Khoảng cách được dùng để đo tương đồng giữa các điểm  
B. Số lượng đặc trưng được đưa vào mô hình  
C. Số lượng lớp mục tiêu cần dự đoán  
D. Số láng giềng gần nhất được dùng khi dự đoán  

**Đáp án:** D. **Giải thích:** $k$ là số láng giềng được xét. A nói về thước đo khoảng cách; B là số đặc trưng; C là số lớp.

### Câu 2

Mục đích chính của việc chuẩn hóa đặc trưng trước khi áp dụng KNN là gì?

A. Để các đặc trưng đóng góp công bằng hơn vào phép đo khoảng cách  
B. Để loại bỏ các đặc trưng không liên quan khỏi dữ liệu  
C. Để biến bài toán phân loại thành bài toán hồi quy  
D. Để làm số lượng lớp mục tiêu giảm xuống  

**Đáp án:** A. **Giải thích:** KNN dựa vào khoảng cách nên thang đo lớn có thể chi phối kết quả nếu không chuẩn hóa. Chuẩn hóa không tự loại đặc trưng, đổi loại bài toán hay giảm số lớp.

### Câu 3

Mục tiêu chính của SVM trong phân loại nhị phân là gì?

A. Tìm một đường đi qua phần lớn điểm dữ liệu  
B. Tạo siêu phẳng phân tách với lề lớn nhất có thể  
C. Giảm số chiều của dữ liệu về một chiều  
D. Dùng bỏ phiếu của các láng giềng gần nhất  

**Đáp án:** B. **Giải thích:** SVM tìm ranh giới phân tách với lề lớn, có xét sai số theo thiết lập. A không mô tả mục tiêu tối ưu; C là giảm chiều; D là cách dự đoán kiểu KNN.

### Câu 4

Trong SVM, tham số $C$ chủ yếu điều chỉnh điều gì?

A. Số lượng lớp đầu ra  
B. Loại khoảng cách mà KNN sử dụng  
C. Đánh đổi giữa lề rộng và mức phạt cho các điểm phân loại sai  
D. Số đặc trưng được lấy mẫu trong mỗi cây  

**Đáp án:** C. **Giải thích:** $C$ điều chỉnh mức phạt sai số, ảnh hưởng đến đánh đổi giữa lề rộng và việc phân loại đúng dữ liệu huấn luyện. Các lựa chọn khác thuộc khái niệm không liên quan.

### Câu 5

Khi thay đổi mẫu huấn luyện, các dự đoán của một mô hình thay đổi rất mạnh. Nhận định nào phù hợp nhất?

A. Bias chắc chắn bằng không  
B. Variance có thể cao, mô hình nhạy với dữ liệu  
C. Mô hình chắc chắn underfit vì quá đơn giản  
D. Sai số ngẫu nhiên của dữ liệu đã biến mất  

**Đáp án:** B. **Giải thích:** Độ dao động giữa các lần huấn luyện là dấu hiệu của variance cao. Điều đó không chứng minh bias bằng không hay mô hình underfit; sai số ngẫu nhiên cũng không tự biến mất.

### Câu 6

Chọn nhiều: Đặc điểm nào thường gắn với bagging?

A. Huấn luyện các mô hình độc lập trên những mẫu bootstrap  
B. Mô hình sau luôn tập trung sửa lỗi của mô hình trước  
C. Dùng trung bình cho hồi quy hoặc bỏ phiếu cho phân loại  
D. Chủ yếu nhắm giảm variance  

**Đáp án:** A, C, D. **Giải thích:** Bagging lấy mẫu bootstrap, kết hợp dự đoán bằng trung bình hoặc bỏ phiếu và thường nhắm giảm variance. B mô tả đặc trưng của boosting.

### Câu 7

Đúng hay sai: Boosting huấn luyện các mô hình theo tuần tự, và mỗi mô hình tiếp theo có thể tập trung vào phần dự đoán còn sai.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Boosting tạo chuỗi mô hình, mỗi lượt hướng vào phần còn sai theo cơ chế của thuật toán. Bagging thường huấn luyện các mô hình độc lập.

### Câu 8

Hãy nêu một khác biệt giữa bagging và boosting, đồng thời giải thích khi nào có thể cân nhắc từng phương pháp.

**Đáp án:** Bagging huấn luyện các mô hình độc lập trên mẫu bootstrap và thường được cân nhắc khi dự đoán dao động, variance cao. Boosting huấn luyện tuần tự để mô hình sau tập trung vào phần còn sai, thường được cân nhắc khi mô hình còn bias cao.

## 12. Tóm tắt kiến thức

- Bias cao thường gắn với mô hình quá đơn giản và underfitting; variance cao thường gắn với độ nhạy với mẫu và overfitting.
- Prediction bias mô tả sai lệch trung bình khỏi giá trị thật; prediction variance mô tả dự đoán thay đổi khi huấn luyện lại.
- Tăng độ phức tạp có thể giảm bias nhưng tăng variance; dữ liệu vẫn có sai số ngẫu nhiên.
- Weak learner chỉ nhỉnh hơn đoán ngẫu nhiên; nhiều mô hình có thể được kết hợp để tạo dự đoán mạnh hơn.
- Bagging dùng bootstrap và kết hợp mô hình độc lập để thường giảm variance; boosting học tuần tự để thường giảm bias.

## 13. Tài liệu tham khảo

- Machine Learning with Python (IBM) — ghi chú học của khóa.
- Bias–variance tradeoff
- Bootstrap aggregating
- AdaBoost và Gradient Boosting

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Mô hình học có giám sát](./06-on-tap-mo-hinh-hoc-co-giam-sat.md) để củng cố cách chọn và phân biệt các thuật toán đã học trong module.
