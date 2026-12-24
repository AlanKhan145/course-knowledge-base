---
id: "ibm-keras--19"
title: "Dự án cuối: phân loại và chú thích ảnh"
description: "Thiết kế và đánh giá một quy trình phân loại ảnh bằng transfer learning và tạo chú thích ảnh bằng mô hình thị giác-ngôn ngữ có sẵn."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "computer-vision", "transfer-learning"]
objectives:
  - "Giải thích được hai phần của dự án phân loại và chú thích ảnh."
  - "Mô tả được quy trình transfer learning để phân loại ảnh với Keras."
  - "So sánh được các cách đánh giá và nhận diện lỗi của bộ phân loại ảnh."
  - "Liệt kê được các bước tạo chú thích bằng mô hình thị giác-ngôn ngữ huấn luyện sẵn và lập báo cáo kết quả."
prerequisites:
  - "Ôn tập: Các mô hình học sâu"
assessment: true
---

# Dự án cuối: phân loại và chú thích ảnh
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn ghép bộ phân loại ảnh với hệ thống tạo chú thích ảnh thành một quy trình có thể kiểm tra và báo cáo. Hai phần giúp phân biệt quyết định theo nhãn với mô tả bằng ngôn ngữ tự nhiên.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Dự án cuối khóa gồm hai bài toán thị giác máy tính liên quan nhưng không giống nhau. Phần thứ nhất dùng **transfer learning** (học chuyển giao) để phân loại ảnh, chẳng hạn ảnh bê tông có vết nứt hay không, hoặc ảnh mèo và chó. Phần thứ hai dùng một **vision-language model** (mô hình thị giác-ngôn ngữ) đã huấn luyện sẵn để sinh câu mô tả ảnh. Ta sẽ xem dữ liệu, mô hình, cách đánh giá và các lỗi cần rà soát. Mục tiêu không chỉ là tạo ra dự đoán, mà còn biết dự đoán nào có thể tin cậy và báo cáo chúng ra sao.

## 2. Mục tiêu học tập
- [ ] Giải thích được hai phần của dự án phân loại và chú thích ảnh.
- [ ] Mô tả được quy trình transfer learning để phân loại ảnh với Keras.
- [ ] So sánh được các cách đánh giá và nhận diện lỗi của bộ phân loại ảnh.
- [ ] Liệt kê được các bước tạo chú thích bằng mô hình thị giác-ngôn ngữ huấn luyện sẵn và lập báo cáo kết quả.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Ôn tập: Các mô hình học sâu](../04-cac-mo-hinh-hoc-sau/07-on-tap-cac-mo-hinh-hoc-sau.md). Cần nhớ CNN học đặc trưng không gian của ảnh; mô hình huấn luyện sẵn đã học biểu diễn từ dữ liệu trước đó. Khi chuyển mô hình sang dữ liệu mới, phải giữ cách tiền xử lý phù hợp với kiến trúc đã chọn.

## 4. Thử đoán trước
1. Vì sao dùng một CNN đã huấn luyện sẵn có thể hữu ích khi bộ ảnh mới không lớn?
2. Một bộ phân loại có độ chính xác tổng thể cao có thể vẫn bỏ sót loại lỗi nào?
3. Câu mô tả ảnh trôi chảy có đảm bảo mọi chi tiết trong ảnh đều đúng không?

## 5. Kiến thức cốt lõi

### 5.1. Hai đầu ra khác nhau
**Image classification** (phân loại ảnh) ánh xạ ảnh sang một hoặc nhiều nhãn đã định nghĩa. Ví dụ, một ảnh được dự đoán là “nứt” hoặc “không nứt”. **Image captioning** (chú thích ảnh) tạo một câu mô tả tự do, chẳng hạn “Một con chó đang chạy trên bãi cỏ”. Bộ phân loại trả lời “thuộc lớp nào”; mô hình chú thích cố gắng trả lời “có gì và đang diễn ra điều gì”. Hai hệ thống có thể hỗ trợ nhau, nhưng câu chú thích không thay thế nhãn chuẩn trong một tác vụ cần quyết định rõ ràng.

```mermaid
flowchart LR
A["Ảnh đầu vào"] --> B["Phần 1: Keras và transfer learning"]
B --> C["Nhãn phân loại"]
A --> D["Phần 2: mô hình thị giác-ngôn ngữ"]
D --> E["Câu chú thích"]
C --> F["Đánh giá và báo cáo"]
E --> F
```

### 5.2. Phân loại bằng transfer learning
Một CNN huấn luyện sẵn thường có phần trích xuất đặc trưng và phần phân loại cuối. Có thể bỏ đầu phân loại cũ, giữ phần trích xuất đặc trưng, rồi gắn một đầu ra mới phù hợp số lớp của dự án. Ban đầu thường đóng băng các lớp nền để chỉ huấn luyện đầu mới. Nếu dữ liệu đủ và có lý do, có thể mở một số lớp cuối để tinh chỉnh với tốc độ học nhỏ. Đây là **fine-tuning** (tinh chỉnh).

Quy trình tổng quát: xác định nhãn và tiêu chí thành công; chia ảnh thành tập huấn luyện, xác thực và kiểm tra; áp dụng tiền xử lý nhất quán; nạp mô hình nền tương thích; thay đầu phân loại; huấn luyện; chọn cấu hình dựa trên tập xác thực; đánh giá cuối cùng trên tập kiểm tra chưa dùng để chọn mô hình.

### 5.3. Đánh giá bộ phân loại
**Accuracy** (độ chính xác tổng thể) là tỷ lệ dự đoán đúng trên toàn bộ mẫu. Chỉ số này dễ hiểu nhưng có thể che giấu lỗi ở lớp hiếm. **Precision** (độ chính xác dự đoán dương) cho biết trong các mẫu được dự đoán là dương, bao nhiêu mẫu thực sự dương. **Recall** (độ bao phủ) cho biết trong các mẫu dương thật, mô hình tìm được bao nhiêu. **Confusion matrix** (ma trận nhầm lẫn) đếm dự đoán theo lớp thật và lớp dự đoán, giúp nhận ra mô hình thường nhầm cặp lớp nào.

| Cách đánh giá | Câu hỏi trả lời | Khi hữu ích |
|---|---|---|
| Accuracy | Bao nhiêu dự đoán đúng trên tổng số? | Các lớp tương đối cân bằng và chi phí lỗi tương tự |
| Precision | Trong cảnh báo dương, bao nhiêu cảnh báo đúng? | Báo động nhầm gây tốn công xử lý |
| Recall | Bao nhiêu trường hợp dương thật được phát hiện? | Bỏ sót trường hợp dương gây hậu quả đáng kể |
| Ma trận nhầm lẫn | Mô hình nhầm nhãn nào với nhãn nào? | Soát lỗi theo từng lớp |

### 5.4. Sinh chú thích bằng mô hình có sẵn
Có thể dùng **BLIP** (Bootstrapping Language-Image Pre-training), một họ mô hình thị giác-ngôn ngữ, thông qua thư viện và trọng số huấn luyện sẵn, chẳng hạn hệ sinh thái Hugging Face. Cách làm ở mức khái niệm: chọn mô hình phù hợp giấy phép và tác vụ; chuẩn bị ảnh theo yêu cầu tiền xử lý; gửi ảnh vào mô hình sinh; nhận câu chú thích; lưu ảnh, đầu ra và thông tin cấu hình để rà soát. Đây không phải huấn luyện mô hình BLIP từ đầu. Câu được sinh có thể bỏ sót vật thể, nhầm thuộc tính hoặc mô tả quá tự tin; cần đối chiếu ảnh gốc.

### 5.5. Chia dữ liệu và tránh rò rỉ
Các ảnh gần như trùng nhau, chụp cùng một bề mặt hoặc cùng một phiên có thể làm kết quả kiểm tra quá lạc quan nếu bị chia sang cả huấn luyện lẫn kiểm tra. Nên chia dựa trên xuất xứ ảnh hoặc nhóm đối tượng khi điều đó phản ánh cách dùng thực tế. Tập kiểm tra chỉ nên dùng để đánh giá cuối, không chọn ngưỡng hay cấu hình. Việc tăng cường dữ liệu chỉ áp dụng cho tập huấn luyện và phải giữ nguyên ý nghĩa nhãn.

## 6. Giải thích chi tiết
Transfer learning hữu ích vì các lớp đầu của CNN thường học đặc trưng hình ảnh tổng quát như cạnh, kết cấu và hình dạng. Bộ dữ liệu dự án có thể tận dụng biểu diễn đó thay vì khởi tạo mọi tham số ngẫu nhiên. Tuy nhiên, lợi ích phụ thuộc mức tương đồng giữa dữ liệu nền và ảnh mục tiêu. Ảnh bê tông chụp trong điều kiện khác xa ảnh tự nhiên có thể cần tiền xử lý, dữ liệu đại diện và đánh giá cẩn thận hơn.

Keras giúp định nghĩa pipeline dữ liệu, mô hình, hàm mất mát và cách huấn luyện. Dù API cụ thể thay đổi theo phiên bản, các quyết định cốt lõi vẫn là: đầu vào có đúng kích thước và miền giá trị không; nhãn có khớp đầu ra không; lớp cuối dùng phù hợp phân loại nhị phân hay nhiều lớp không; và tập xác thực có được tách khỏi tập kiểm tra không. Không nên chọn mô hình chỉ vì đường cong huấn luyện đẹp.

> [!TIP] Chọn chỉ số
> Hãy xác định trước loại lỗi đáng ngại. Với kiểm tra vết nứt, bỏ sót vết nứt có thể cần chú ý đến recall của lớp “nứt”; với một quy trình rà soát tốn kém, precision cũng quan trọng vì cảnh báo nhầm tiêu tốn thời gian.

Mô hình chú thích ảnh tạo ngôn ngữ, không phải bản kiểm kê đầy đủ. Nó có thể mô tả vật thể nổi bật mà bỏ qua chi tiết nhỏ. Nếu dùng trong báo cáo, giữ nguyên ảnh gốc và coi câu sinh là đầu ra cần xem xét, đặc biệt khi mô tả sẽ ảnh hưởng đến quyết định.

> [!WARNING] Tránh rò rỉ
> Không đưa ảnh kiểm tra vào huấn luyện, chọn siêu tham số hoặc chỉnh ngưỡng. Nếu ảnh gần trùng xuất hiện ở cả hai tập, điểm đánh giá có thể không phản ánh khả năng tổng quát hóa.

> [!NOTE] Kiểm tra có trách nhiệm
> Xem xét quyền sử dụng ảnh, dữ liệu nhạy cảm và giấy phép mô hình. Ghi rõ khi chú thích được tạo tự động; không trình bày câu sinh như sự thật đã được con người xác minh.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn nhận diện ảnh bê tông nứt/không nứt và tạo mô tả ngắn cho kho ảnh.

1. **Định nghĩa nhãn.** Nhóm thống nhất hai nhãn và quy tắc xử lý ảnh mơ hồ, chẳng hạn ảnh quá tối được đưa vào hàng chờ rà soát thay vì gán tùy tiện.
2. **Chia dữ liệu.** Nhóm gom ảnh theo cấu kiện hoặc lần chụp rồi chia các nhóm vào tập huấn luyện, xác thực và kiểm tra. Cách này hạn chế ảnh gần trùng nằm ở hai tập khác nhau.
3. **Dựng bộ phân loại.** Nhóm dùng CNN huấn luyện sẵn làm phần nền, thay đầu ra bằng hai lớp. Đầu tiên đóng băng phần nền, huấn luyện đầu mới, rồi chỉ cân nhắc tinh chỉnh lớp cuối nếu kết quả xác thực cho thấy còn cải thiện.
4. **Đọc kết quả.** Nhóm xem ma trận nhầm lẫn và precision/recall theo từng lớp. Nếu nhiều ảnh nứt bị dự đoán là không nứt, họ kiểm tra độ đa dạng của ảnh nứt, chất lượng nhãn và tiền xử lý trước khi kết luận.
5. **Tạo chú thích.** Nhóm gửi ảnh qua mô hình BLIP đã huấn luyện sẵn và lưu câu sinh. Người rà soát so câu với ảnh, đánh dấu vật thể hoặc thuộc tính bị bịa hay bỏ sót.
6. **Báo cáo.** Nhóm nêu cách chia dữ liệu, mô hình và tiền xử lý, chỉ số theo lớp, các lỗi tiêu biểu, giới hạn, cùng ví dụ chú thích đã rà soát. Không suy rộng kết quả ngoài phạm vi dữ liệu đã kiểm tra.

## 8. Thực hành
**Đề bài:** Thiết kế kế hoạch cho bộ ảnh mèo và chó có thể lệch số lượng giữa hai lớp. Viết ngắn gọn cách chia dữ liệu, cách dùng transfer learning, chỉ số cần báo cáo và quy trình kiểm tra chú thích do BLIP sinh. Không cần huấn luyện mô hình.

- [ ] Nêu cách tránh ảnh trùng hoặc gần trùng giữa các tập.
- [ ] Mô tả đầu vào, mô hình nền và đầu phân loại mới.
- [ ] Chọn ít nhất hai chỉ số và giải thích lý do.
- [ ] Nêu ba điểm cần kiểm tra trong câu chú thích.
- [ ] Ghi các mục chính của báo cáo cuối.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Chia ảnh dựa trên phiên chụp hoặc nhóm ảnh gần trùng thành tập huấn luyện, xác thực và kiểm tra. Dùng CNN huấn luyện sẵn, thay đầu ra thành hai lớp mèo/chó; huấn luyện đầu mới trước, sau đó chỉ tinh chỉnh nếu cần. Vì số lượng lớp có thể lệch, báo cáo ma trận nhầm lẫn, precision và recall theo từng lớp bên cạnh accuracy. Với BLIP, đối chiếu câu sinh với ảnh để kiểm tra đúng vật thể, thuộc tính và hành động; ghi nhận câu sai hoặc bỏ sót. Báo cáo cần nêu dữ liệu và cách chia, tiền xử lý, mô hình, chỉ số, lỗi tiêu biểu và giới hạn.

</details>

## 9. Những lỗi thường gặp
- **Nhầm accuracy với chất lượng cân bằng —** accuracy có thể cao dù lớp ít gặp bị bỏ sót; xem precision, recall và ma trận nhầm lẫn theo lớp.
- **Nhầm xác thực với kiểm tra —** tập xác thực hỗ trợ lựa chọn cấu hình; tập kiểm tra dành cho đánh giá cuối cùng.
- **Nhầm chú thích trôi chảy với chú thích đúng —** câu văn tự nhiên vẫn có thể nêu sai vật thể hoặc thuộc tính; phải kiểm tra ảnh.
- **Nhầm đóng băng với tinh chỉnh —** đóng băng giữ nguyên trọng số phần nền; tinh chỉnh cập nhật một phần trọng số nền trên dữ liệu mục tiêu.

## 10. Giải thích bằng lời của bạn
1. Vì sao dự án cần cả phân loại ảnh và chú thích ảnh?
2. Transfer learning tận dụng tri thức đã học như thế nào?
3. Trong tình huống nào recall đáng quan tâm hơn accuracy?
4. Bạn sẽ rà soát một câu chú thích tự động bằng những bước nào?

## 11. Câu hỏi ôn tập

### Câu 1
Transfer learning trong phân loại ảnh thường tận dụng điều gì?

A. Đặc trưng đã học của mô hình nền rồi thay đầu phân loại cho nhãn mới  
B. Tên tệp ảnh để tự quyết định nhãn mà không cần huấn luyện  
C. Tập kiểm tra để cập nhật trọng số ở mọi vòng huấn luyện  
D. Câu chú thích sinh ra để thay thế toàn bộ nhãn huấn luyện  

**Đáp án:** A. **Giải thích:** mô hình nền cung cấp biểu diễn đã học, còn đầu ra được điều chỉnh cho tác vụ mới; các lựa chọn khác không mô tả transfer learning đúng.

### Câu 2
Khi mục tiêu là giảm số trường hợp nứt thật bị bỏ sót, chỉ số nào cần được theo dõi đặc biệt?

A. Accuracy của toàn bộ ảnh, không phân tách lớp  
B. Recall của lớp “nứt”  
C. Số epoch đã chạy  
D. Kích thước tệp mô hình  

**Đáp án:** B. **Giải thích:** recall đo tỷ lệ trường hợp dương thật được phát hiện; ba lựa chọn còn lại không trực tiếp đo mức bỏ sót lớp nứt.

### Câu 3
Vai trò phù hợp của tập kiểm tra là gì?

A. Dùng để tăng cường ảnh mỗi epoch  
B. Dùng thay cho nhãn chuẩn khi tập dữ liệu nhỏ  
C. Dùng đánh giá cuối sau khi đã chọn cấu hình bằng dữ liệu khác  
D. Dùng chọn ngưỡng liên tục cho đến khi kết quả tốt nhất  

**Đáp án:** C. **Giải thích:** tập kiểm tra cần được giữ riêng để ước lượng khả năng tổng quát hóa cuối cùng; dùng nó để lựa chọn lặp lại gây rò rỉ thông tin.

### Câu 4
Mô hình chú thích ảnh BLIP đã huấn luyện sẵn tạo ra một câu rất trôi chảy. Chọn các nhận định đúng (chọn nhiều).

A. Câu đó vẫn cần được so với ảnh gốc  
B. Câu đó chứng minh mô hình nhận diện đúng mọi vật thể nhỏ  
C. Câu đó có thể bỏ sót chi tiết hoặc nhầm thuộc tính  
D. Có thể ghi nhận cấu hình mô hình cùng đầu ra để rà soát  

**Đáp án:** A, C, D. **Giải thích:** độ trôi chảy không bảo đảm độ chính xác; rà ảnh và lưu cấu hình giúp đánh giá đầu ra có căn cứ.

### Câu 5
Đúng hay sai: Có thể đưa ảnh gần trùng vào cả tập huấn luyện và tập kiểm tra mà không ảnh hưởng đến đánh giá.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** ảnh gần trùng khiến đánh giá có thể quá lạc quan vì mô hình đã gặp nội dung rất giống trong huấn luyện.

### Câu 6
Ma trận nhầm lẫn giúp người làm dự án hiểu điều gì?

A. Câu nào trong chú thích có ngữ pháp tốt nhất  
B. Mô hình nhầm nhãn nào với nhãn nào và số lượng tương ứng  
C. Lớp nào có tên tệp dài nhất  
D. Mô hình đã dùng bao nhiêu bộ nhớ khi suy luận  

**Đáp án:** B. **Giải thích:** ma trận nhầm lẫn đối chiếu lớp thật với lớp dự đoán, cho thấy kiểu nhầm lẫn theo lớp.

### Câu 7
Nêu các thành phần chính cần có trong báo cáo dự án phân loại và chú thích ảnh. **Đáp án:** Báo cáo nên mô tả dữ liệu và cách chia tập, tiền xử lý, mô hình và cấu hình chính, chỉ số đánh giá theo lớp, lỗi tiêu biểu, kết quả rà soát chú thích và các giới hạn của hệ thống.

## 12. Tóm tắt kiến thức
- Dự án có hai đầu ra: nhãn phân loại và câu chú thích tự do.
- Transfer learning dùng biểu diễn từ CNN huấn luyện sẵn và thay đầu phân loại cho nhãn mới.
- Đánh giá cần kết hợp accuracy, precision, recall và ma trận nhầm lẫn theo mục tiêu.
- Tập kiểm tra phải tách khỏi quá trình lựa chọn mô hình; ảnh gần trùng có thể làm kết quả sai lệch.
- Chú thích từ mô hình thị giác-ngôn ngữ như BLIP cần được đối chiếu với ảnh.
- Báo cáo nên trình bày quy trình, chỉ số, lỗi quan sát được và giới hạn.

## 13. Tài liệu tham khảo
- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Deep Learning for Vision Systems
- Transfer Learning
- Image Captioning
- Confusion Matrix, Precision và Recall

## 14. Bài học tiếp theo
Học tiếp [Ôn tập: Dự án cuối khóa](./02-on-tap-du-an-cuoi-khoa.md) để hệ thống hóa quy trình và tự kiểm tra các khái niệm chính của dự án.
