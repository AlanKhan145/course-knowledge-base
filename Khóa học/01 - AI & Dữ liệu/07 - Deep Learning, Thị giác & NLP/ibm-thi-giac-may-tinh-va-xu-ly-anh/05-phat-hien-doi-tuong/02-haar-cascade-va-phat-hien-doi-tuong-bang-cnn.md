---
id: "ibm-cv--26"
title: "Haar Cascade và phát hiện đối tượng bằng CNN"
description: "Giải thích cách Haar Cascade lọc vùng ảnh, cách CNN dự đoán lớp và hộp giới hạn, cùng mục tiêu huấn luyện bộ phát hiện."
order: 2
duration: 28
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "haar-cascade", "cnn"]
objectives:
  - "Giải thích vai trò của đặc trưng Haar, ảnh tích phân, AdaBoost và cascade."
  - "Mô tả cách CNN dự đoán lớp và tọa độ bounding box."
  - "Phân biệt mục tiêu phân loại, hồi quy hộp và hàm mất mát đa nhiệm."
  - "So sánh nhóm Region-Based với nhóm Single-Stage theo tốc độ và độ chính xác thường gặp."
prerequisites:
  - "Bài toán phát hiện đối tượng, sliding window và bounding box"
assessment: true
---

# Haar Cascade và phát hiện đối tượng bằng CNN
> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày hai cách tiếp cận phát hiện: Haar Cascade lọc nhanh các vùng ảnh bằng đặc trưng thủ công, còn CNN học đặc trưng và dự đoán lớp cùng vị trí. Hiểu mục tiêu và giới hạn của từng cách giúp chọn hướng phù hợp trước khi học SSD, YOLO và Faster R-CNN.

## 1. Tổng quan
Ở bài [Bài toán phát hiện đối tượng, sliding window và bounding box](./01-bai-toan-phat-hien-doi-tuong-sliding-window-va.md), ta đã biết hệ thống cần xác định cả vật thể lẫn vị trí của nó trong ảnh. Bài này đi sâu vào Haar Cascade, một phương pháp cổ điển, và cách dùng mạng nơ-ron tích chập cho phát hiện. Hai phương pháp khác nhau ở cách tạo đặc trưng và cách ra quyết định, nhưng đều phải xử lý nhiều vùng có thể chứa đối tượng. Cuối bài, ta nối các ý đó với các nhóm mô hình hiện đại sẽ học tiếp.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của đặc trưng Haar, ảnh tích phân, AdaBoost và cascade.
- [ ] Mô tả cách CNN dự đoán lớp và tọa độ bounding box.
- [ ] Phân biệt mục tiêu phân loại, hồi quy hộp và hàm mất mát đa nhiệm.
- [ ] So sánh nhóm Region-Based với nhóm Single-Stage theo tốc độ và độ chính xác thường gặp.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Bài toán phát hiện đối tượng, sliding window và bounding box](./01-bai-toan-phat-hien-doi-tuong-sliding-window-va.md). Cần nhớ rằng bounding box thường được biểu diễn bằng hai góc đối diện, chẳng hạn $(x_{min}, y_{min})$ và $(x_{max}, y_{max})$, trong đó tọa độ ảnh thường tăng sang phải và xuống dưới. Cũng cần phân biệt phân loại một ảnh với phát hiện: phát hiện phải trả về vị trí của từng đối tượng.

## 4. Thử đoán trước
1. Vì sao bộ phát hiện có thể loại bỏ một vùng ảnh sớm thay vì phân tích mọi vùng thật sâu?
2. Nếu mô hình đoán đúng “chó” nhưng hộp nằm lệch khỏi con chó, kết quả đã tốt chưa?
3. Một mô hình nên học điều gì từ ví dụ có cả nhãn lớp và hộp thật?

## 5. Kiến thức cốt lõi

### 5.1. Haar Cascade: đặc trưng đơn giản, lọc theo tầng
**Haar Cascade** (bộ phân loại tầng dùng đặc trưng kiểu Haar) được đề xuất bởi P. Viola và M. Jones năm 2001. Cách tiếp cận này từng được dùng cho các đối tượng có mẫu hình tương đối ổn định; về nguyên tắc, nó có thể được huấn luyện để nhận diện xe, đèn giao thông, người đi bộ và nhiều đối tượng khác.

Mỗi cửa sổ ảnh được mô tả bằng các **Haar-like features** (đặc trưng kiểu Haar): hiệu giữa tổng độ sáng ở các vùng chữ nhật sáng và tối. Chúng phản ánh mẫu cạnh, đường hoặc tương phản theo hướng chéo. Chẳng hạn, một đặc trưng có thể kiểm tra xem vùng giữa hai mắt tối hơn vùng trán hay không. Đây không phải là đọc từng pixel như một nhãn độc lập; nó tóm tắt tương phản cục bộ.

**Integral image** (ảnh tích phân) giúp tính nhanh tổng điểm ảnh trong hình chữ nhật. Với ảnh tích phân $I$, mỗi vị trí lưu tổng các pixel từ góc trên trái đến vị trí đó. Tổng trong một hình chữ nhật có thể lấy từ bốn giá trị góc: $S = I(D)-I(B)-I(C)+I(A)$. Nhờ vậy, khi thay đổi kích thước hoặc vị trí cửa sổ, việc tính tổng vùng không cần cộng lại mọi pixel bên trong.

**AdaBoost** (tăng cường thích nghi) chọn những đặc trưng hữu ích và kết hợp nhiều bộ phân loại yếu thành một bộ phân loại mạnh hơn. Một bộ phân loại yếu có thể chỉ đưa ra quyết định sơ bộ dựa trên một đặc trưng; kết hợp nhiều quyết định sẽ tạo bộ lọc hiệu quả hơn.

**Cascade of classifiers** (chuỗi bộ phân loại) sắp các bộ lọc thành nhiều tầng. Tầng đầu loại nhanh vùng rõ ràng không phù hợp; vùng còn lại mới đi qua các tầng sau. Sơ đồ tổng quát:

```mermaid
flowchart LR
A["Cửa sổ ảnh"] --> B["Đặc trưng Haar"]
B --> C["Tầng lọc sớm"]
C -->|"Bị loại"| D["Bỏ vùng"]
C -->|"Còn khả năng"| E["Các tầng tiếp theo"]
E --> F["Ứng viên đối tượng"]
```

### 5.2. CNN dự đoán vị trí và lớp
**Convolutional Neural Network (CNN)** (mạng nơ-ron tích chập) học đặc trưng trực tiếp từ ảnh qua các lớp tích chập. Một thiết kế có thể khởi đầu từ kiến trúc phổ biến như ResNet hoặc VGG đã được huấn luyện trên ImageNet, rồi điều chỉnh phần đầu ra cho bài toán phát hiện.

Trong mô hình minh họa đơn giản, một nhánh dự đoán lớp và một nhánh dự đoán hộp. Nhánh lớp dùng **softmax** để đổi điểm số thành phân bố xác suất trên các lớp như chó, mèo, chim và background (nền, không có đối tượng). Lớp có xác suất cao nhất được chọn. Nhánh hộp có bốn đầu ra thực, biểu diễn $(\hat{x}_{min}, \hat{y}_{min}, \hat{x}_{max}, \hat{y}_{max})$.

Dự đoán lớp trả lời “đây là gì?”, còn hồi quy hộp trả lời “nó ở đâu?”. Hai đầu ra phải được đánh giá cùng nhau. Trong hệ thống thực tế có nhiều đối tượng, kiến trúc thường dự đoán nhiều hộp hoặc nhiều ứng viên; ví dụ bốn đầu ra nói trên là cách diễn giải cho một hộp, không phải khuôn bắt buộc của mọi detector.

### 5.3. Mục tiêu huấn luyện và hàm mất mát
**Regression** (hồi quy) học tọa độ hộp sao cho gần hộp thật. **Classification** (phân loại) học nhãn lớp đúng. Vì cần cả hai, quá trình huấn luyện thường tối ưu một hàm mất mát đa nhiệm.

**L2 loss** (mất mát L2) đo sai số bình phương giữa tọa độ dự đoán và tọa độ thật. Với một tọa độ, nếu thật là 10 và dự đoán là 12 thì sai số bình phương là $(12-10)^2=4$ (tính tay). **Cross-entropy** (entropy chéo) đo mức không phù hợp giữa xác suất dự đoán và nhãn lớp. Có thể kết hợp chúng thành $L_{total}=L_{box}+L_{class}$; trong hệ thống thực tế, trọng số hoặc dạng mất mát hộp có thể thay đổi tùy thiết kế.

### 5.4. Hai họ mô hình phát hiện
| Họ mô hình | Ví dụ | Đặc điểm thường gặp |
|---|---|---|
| Region-Based (dựa trên vùng) | R-CNN, Fast R-CNN, Faster R-CNN | Thường ưu tiên độ chính xác cao; có thể chậm hơn do xử lý vùng ứng viên và các bước liên quan. |
| Single-Stage (một giai đoạn) | SSD (Single Shot Detector), YOLO (You Only Look Once) | Thường ưu tiên tốc độ; trong so sánh khái quát có thể kém chính xác hơn nhóm dựa trên vùng. |

Đây là xu hướng tổng quát, không phải bảo đảm cho mọi phiên bản hay dữ liệu. Những bài sau sẽ xem kỹ hơn cách từng kiến trúc tạo dự đoán.

## 6. Giải thích chi tiết

### Vì sao cascade tiết kiệm công sức?
Một ảnh lớn có thể tạo ra rất nhiều cửa sổ trượt. Nếu mọi cửa sổ đều phải qua toàn bộ phép tính, chi phí tăng lên. Cascade tận dụng sự thật rằng phần lớn cửa sổ không chứa đối tượng: tầng đầu dùng phép kiểm tra rẻ để loại chúng. Chỉ số ít vùng vượt qua mới được kiểm tra kỹ hơn. Cách này hợp lý khi mẫu đối tượng có thể mô tả bằng đặc trưng Haar và detector được cấu hình cho phạm vi kích thước, tỉ lệ phù hợp.

> [!TIP] Đọc cascade
> Hãy hình dung cổng kiểm tra nhiều bước. Một vùng bị loại ở tầng đầu không cần đi qua các tầng sau; vùng vượt qua chỉ là ứng viên, chưa chắc chắn là đối tượng.

### Tại sao CNN có hai nhiệm vụ?
Nếu chỉ dự đoán lớp, mạng có thể biết ảnh có chó nhưng không chỉ ra con chó nằm ở đâu. Nếu chỉ dự đoán tọa độ, mạng có thể tạo một hình chữ nhật mà không biết đó là chó hay mèo. Nhãn lớp và tọa độ cùng cung cấp tín hiệu huấn luyện: cross-entropy sửa quyết định lớp, còn mất mát hộp sửa vị trí.

> [!WARNING] Hộp hợp lệ
> Cần bảo đảm $x_{min}<x_{max}$ và $y_{min}<y_{max}$, đồng thời dùng cùng quy ước tọa độ và kích thước ảnh khi mã hóa nhãn, dự đoán và tính mất mát. Nếu quy ước lệch nhau, mô hình có thể học mục tiêu sai dù công thức nhìn hợp lý.

Haar Cascade và CNN cũng khác nhau về nguồn đặc trưng. Haar Cascade kiểm tra các tương phản đã được định nghĩa trước, rồi AdaBoost chọn tổ hợp hữu ích. CNN học bộ lọc từ dữ liệu, nên có khả năng biểu diễn mẫu phức tạp hơn nhưng cần dữ liệu gán nhãn và huấn luyện phù hợp. Không nên kết luận CNN luôn tốt hơn trong mọi tình huống: mục tiêu, dữ liệu, tài nguyên và yêu cầu vận hành đều ảnh hưởng lựa chọn.

> [!NOTE] Hiệu chỉnh thuật ngữ
> Tên chính xác thường dùng là “Haar-like features” (đặc trưng kiểu Haar), không phải Haar wavelet features. Cascade Viola–Jones cổ điển thường kết hợp đặc trưng kiểu Haar, ảnh tích phân và AdaBoost; “wavelet” dễ khiến người học nhầm với phép biến đổi wavelet tổng quát.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn phát hiện người đi bộ trong ảnh đường phố và đang cân nhắc hai cách tiếp cận.

1. **Xác định đầu ra.** Mỗi phát hiện cần nhãn “người đi bộ” cùng hộp $(x_{min},y_{min},x_{max},y_{max})$. Chỉ trả về nhãn không đủ vì nhóm cần biết vị trí.
2. **Nếu dùng Haar Cascade.** Quét cửa sổ qua ảnh. Tính nhanh các tổng vùng bằng ảnh tích phân, lấy hiệu để tạo đặc trưng tương phản. AdaBoost kết hợp các phép thử có ích. Cascade loại các cửa sổ không giống mẫu người đi bộ ngay ở tầng đầu hoặc tầng giữa.
3. **Nếu dùng CNN.** Đưa ảnh hoặc vùng ứng viên qua mạng. Nhánh phân loại tính xác suất cho người đi bộ và background; nhánh hồi quy dự đoán bốn tọa độ. Lớp và hộp được học đồng thời từ nhãn đã gán.
4. **Chọn cách đánh giá.** So sánh không chỉ nhãn đúng mà cả độ khớp giữa hộp dự đoán và hộp thật. Nếu nhãn đúng nhưng hộp lệch nhiều, hệ thống chưa hoàn thành mục tiêu phát hiện.
5. **Chọn hướng thử nghiệm.** Với yêu cầu đơn giản và mẫu hình ổn định, Haar Cascade có thể là phương án gọn. Với cảnh đa dạng và cần học đặc trưng phức tạp, CNN là hướng phù hợp để khảo sát; cần chuẩn bị dữ liệu và kiểm tra chi phí triển khai.

Lý do của từng bước là phát hiện luôn ghép hai câu hỏi: “có vật thể nào?” và “vật thể ở đâu?”.

## 8. Thực hành
Tự thiết kế bộ phát hiện cho ảnh có một con mèo hoặc không có con mèo. Viết câu trả lời ngắn cho checklist:

- [ ] Nêu các lớp mà nhánh phân loại cần dự đoán, kể cả lớp nền.
- [ ] Viết bốn tọa độ của một hộp theo thứ tự quy ước.
- [ ] Mô tả Haar Cascade sẽ loại một cửa sổ không phù hợp như thế nào.
- [ ] Nêu phần mất mát dùng để sửa lớp và phần dùng để sửa hộp.
- [ ] Đưa ra một lý do thực tế để cân nhắc CNN thay cho cascade.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Có thể dùng hai lớp: mèo và background.
- Hộp có dạng $(x_{min},y_{min},x_{max},y_{max})$, với min nhỏ hơn max theo từng trục.
- Tầng cascade kiểm tra đặc trưng nhanh; cửa sổ không vượt qua bị loại và không cần qua tầng sau.
- Cross-entropy huấn luyện lớp; L2 loss trong ví dụ đơn giản huấn luyện tọa độ hộp. Hai phần có thể được kết hợp thành mất mát đa nhiệm.
- CNN có thể học đặc trưng phong phú từ ảnh, hữu ích nếu hình dạng và bối cảnh mèo đa dạng; quyết định vẫn phụ thuộc dữ liệu và yêu cầu triển khai.

</details>

## 9. Những lỗi thường gặp
- **Nhầm đặc trưng Haar với phân loại cuối cùng** — đặc trưng chỉ mô tả tương phản vùng ảnh; bộ phân loại mới dùng chúng để quyết định.
- **Nhầm ứng viên vượt cascade với phát hiện chắc chắn** — vượt qua các tầng nghĩa là còn đáng xét, không đảm bảo đúng đối tượng.
- **Nhầm softmax với dự đoán hộp** — softmax tạo xác suất lớp; tọa độ hộp đến từ nhánh hồi quy.
- **Nhầm L2 loss với cross-entropy** — L2 thường đo sai lệch tọa độ trong ví dụ này; cross-entropy đo dự đoán lớp.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích ảnh tích phân giúp Haar Cascade tính tổng vùng nhanh ra sao.
2. Hãy mô tả cách AdaBoost và cascade cùng tham gia lọc cửa sổ.
3. Hãy giải thích vì sao một detector CNN cần dự đoán cả lớp lẫn hộp.
4. Hãy nêu khác biệt thường gặp giữa Region-Based và Single-Stage, kèm một lưu ý về tính tổng quát của so sánh.

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò chính của ảnh tích phân trong Haar Cascade là gì?

A. Tính nhanh tổng pixel trong vùng chữ nhật từ các giá trị góc.  
B. Biến nhãn lớp thành xác suất bằng softmax.  
C. Tự tạo hộp giới hạn cho mọi vật thể trong ảnh.  
D. Kết hợp các mạng CNN đã huấn luyện trên ImageNet.  

**Đáp án:** A. **Giải thích:** Ảnh tích phân cho phép tính tổng vùng chữ nhật hiệu quả. Softmax xử lý điểm lớp, còn ảnh tích phân không tự tạo hộp hay kết hợp CNN.

### Câu 2
AdaBoost có vai trò nào trong cách tiếp cận Haar Cascade?

A. Chỉ chuẩn hóa tọa độ hộp về khoảng cố định.  
B. Chọn đặc trưng hữu ích và kết hợp các bộ phân loại yếu.  
C. Tạo ảnh tích phân từ đầu ra softmax.  
D. Chỉ làm tăng số lượng lớp cần nhận diện.  

**Đáp án:** B. **Giải thích:** AdaBoost giúp chọn đặc trưng và ghép nhiều bộ phân loại yếu thành bộ mạnh hơn; các phương án còn lại mô tả nhiệm vụ khác.

### Câu 3
Trong mô hình CNN minh họa có một hộp, bốn đầu ra hồi quy thường biểu diễn gì?

A. Xác suất của chó, mèo, chim và background.  
B. Tổng pixel của bốn vùng trong ảnh tích phân.  
C. $x_{min}, y_{min}, x_{max}, y_{max}$ của hộp.  
D. Bốn tầng lọc của một cascade.  

**Đáp án:** C. **Giải thích:** Bốn giá trị thực mô tả hai góc của hộp; xác suất lớp là đầu ra phân loại, không phải tọa độ.

### Câu 4
Phát biểu nào đúng về mất mát đa nhiệm cho detector CNN đơn giản? (chọn nhiều)

A. Cross-entropy có thể đánh giá dự đoán lớp.  
B. L2 loss có thể đo sai số bình phương tọa độ hộp.  
C. Chỉ cần tối ưu phân loại thì vị trí hộp tự động đúng.  
D. Có thể kết hợp mất mát lớp và mất mát hộp.  

**Đáp án:** A, B, D. **Giải thích:** Cross-entropy phục vụ phân loại, L2 có thể dùng cho hồi quy hộp, và tổng hai phần tạo mục tiêu đa nhiệm đơn giản. Phân loại đúng không bảo đảm hộp đúng.

### Câu 5
Đúng hay sai: Một cửa sổ vượt qua các tầng của cascade chắc chắn chứa đúng đối tượng cần tìm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cửa sổ vượt qua chỉ là ứng viên còn phù hợp để kiểm tra, vẫn có thể là phát hiện nhầm.

### Câu 6
So sánh khái quát nào phù hợp với hai họ detector hiện đại?

A. Region-Based luôn nhanh nhất, còn Single-Stage luôn chính xác nhất.  
B. Cả hai họ đều chỉ dùng Haar features và AdaBoost.  
C. Single-Stage không dự đoán tọa độ bounding box.  
D. Region-Based thường ưu tiên độ chính xác; Single-Stage thường ưu tiên tốc độ.  

**Đáp án:** D. **Giải thích:** Đây là xu hướng thường gặp; kết quả thực tế tùy kiến trúc, dữ liệu và thiết lập. Ba lựa chọn kia đưa ra khẳng định sai hoặc tuyệt đối hóa.

### Câu 7
Vì sao detector cần cả dự đoán lớp và bounding box, và có thể dùng loại mất mát nào cho mỗi phần? **Đáp án:** Detector cần lớp để cho biết đối tượng là gì và bounding box để cho biết đối tượng ở đâu. Cross-entropy có thể huấn luyện phần phân loại, còn L2 loss trong ví dụ đơn giản có thể huấn luyện tọa độ hộp.

## 12. Tóm tắt kiến thức
- Haar Cascade dùng đặc trưng tương phản kiểu Haar, ảnh tích phân, AdaBoost và các tầng lọc dần cửa sổ.
- CNN có thể dựa trên kiến trúc như ResNet hoặc VGG đã huấn luyện trước, rồi điều chỉnh đầu ra cho phát hiện.
- Softmax dự đoán lớp; nhánh hồi quy dự đoán các tọa độ bounding box.
- Huấn luyện detector ghép mục tiêu phân loại và hồi quy hộp, thường bằng mất mát đa nhiệm.
- Region-Based thường ưu tiên độ chính xác, còn Single-Stage thường ưu tiên tốc độ; đây là xu hướng tổng quát.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM) trên Coursera.
- Viola–Jones Object Detection Framework
- Integral Image
- AdaBoost
- Convolutional Neural Network và Object Detection

## 14. Bài học tiếp theo
Tiếp tục với [SSD, YOLO và Faster R-CNN](./03-ssd-yolo-va-faster-r-cnn.md) để tìm hiểu cách các kiến trúc phát hiện hiện đại tổ chức dự đoán và cân bằng tốc độ với độ chính xác.
