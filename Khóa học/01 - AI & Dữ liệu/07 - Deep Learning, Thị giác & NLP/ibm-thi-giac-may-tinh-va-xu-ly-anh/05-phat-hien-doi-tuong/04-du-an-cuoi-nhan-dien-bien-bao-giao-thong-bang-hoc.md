---
id: "ibm-cv--28"
title: "Dự án cuối: nhận diện biển báo giao thông bằng học chuyển tiếp"
description: "Thiết kế một bộ phân loại biển báo giao thông bằng học chuyển tiếp, đánh giá lỗi và giải thích các giới hạn khi dùng trong xe."
order: 4
duration: 35
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "hoc-chuyen-tiep", "phan-loai-anh", "bien-bao-giao-thong"]
objectives:
  - "Giải thích cách xác định bài toán và tổ chức dữ liệu ảnh biển báo."
  - "Mô tả quy trình dùng học chuyển tiếp với mạng đã huấn luyện trong torchvision."
  - "Đọc ma trận nhầm lẫn và đề xuất cách phân tích lỗi."
  - "Liệt kê giới hạn an toàn khi đưa bộ nhận diện vào xe."
prerequisites:
  - "SSD, YOLO và Faster R-CNN"
assessment: true
---

# Dự án cuối: nhận diện biển báo giao thông bằng học chuyển tiếp

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn biến bài toán nhận diện biển báo thành một dự án phân loại ảnh có thể huấn luyện và đánh giá. Quy trình đúng giúp phát hiện lỗi dữ liệu và tránh xem mô hình thử nghiệm như một hệ thống đủ an toàn để điều khiển xe.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một chiếc xe cần nhận ra biển báo trong ảnh để hỗ trợ người lái hoặc một hệ thống điều khiển. Dự án ở đây giới hạn phạm vi vào phân loại ảnh biển báo đã được cắt riêng: mỗi ảnh đầu vào chứa một biển báo chính và mô hình dự đoán loại biển báo đó. Đây không phải toàn bộ bài toán phát hiện đối tượng, vì dự án chưa tìm nhiều biển báo và vị trí của chúng trong ảnh đường phố. Ta sẽ tổ chức dữ liệu, điều chỉnh một mạng đã học trước, rồi đánh giá bằng ma trận nhầm lẫn và phân tích lỗi. Kết quả là một nguyên mẫu học tập, chưa đủ điều kiện để tự điều khiển xe.

## 2. Mục tiêu học tập

- [ ] Giải thích cách xác định bài toán và tổ chức dữ liệu ảnh biển báo.
- [ ] Mô tả quy trình dùng học chuyển tiếp với mạng đã huấn luyện trong torchvision.
- [ ] Đọc ma trận nhầm lẫn và đề xuất cách phân tích lỗi.
- [ ] Liệt kê giới hạn an toàn khi đưa bộ nhận diện vào xe.

## 3. Kiến thức cần chuẩn bị

Bài trước là [SSD, YOLO và Faster R-CNN](./03-ssd-yolo-va-faster-r-cnn.md). Bài đó phân biệt các hướng phát hiện đối tượng; dự án này tập trung vào phân loại ảnh biển báo sau khi đã có ảnh cắt chứa biển.

Cần nhớ **classification** (phân loại) dự đoán lớp của ảnh, còn **object detection** (phát hiện đối tượng) dự đoán lớp và vị trí cho một hoặc nhiều đối tượng. **Bounding box** (hộp giới hạn) thường được biểu diễn bằng hai góc hoặc bằng một góc cùng chiều rộng và chiều cao. Mô hình phân loại trong dự án không tự tìm hộp nếu đầu vào là ảnh đường phố nguyên vẹn.

## 4. Thử đoán trước

1. Nếu ảnh cùng một biển báo xuất hiện ở cả tập huấn luyện và tập kiểm tra, kết quả đánh giá có thể bị ảnh hưởng thế nào?
2. Vì sao chỉ nhìn độ chính xác tổng thể có thể bỏ sót một lỗi nguy hiểm?
3. Một mạng đã học trên ảnh tổng quát có thể giúp ích gì khi dữ liệu biển báo còn hạn chế?

## 5. Kiến thức cốt lõi

### 5.1. Xác định phạm vi bài toán

Trước khi thu thập ảnh, hãy quyết định đầu ra cần là gì. Một dự án phân loại có thể nhận ảnh đã cắt và trả về một lớp như “cấm rẽ trái”, “giới hạn tốc độ” hoặc “không có biển báo phù hợp”. Nếu cần tìm biển báo trên ảnh rộng, phải thêm bước phát hiện vị trí hoặc dùng mô hình phát hiện đối tượng. Hai nhiệm vụ có thể kết hợp, nhưng nhãn và cách đánh giá khác nhau.

Danh sách lớp cần rõ nghĩa và không chồng lấn. Nếu hai lớp gần nhau về hình dạng hoặc ý nghĩa, hãy viết quy tắc gán nhãn để người gắn nhãn xử lý nhất quán. Cũng cần xác định cách xử lý ảnh mờ, biển bị che, ảnh không có biển hoặc biển không thuộc danh sách lớp.

### 5.2. Thu thập và chia dữ liệu

**Dataset** (tập dữ liệu) gồm ảnh và nhãn tương ứng. Mỗi ảnh cần được gắn đúng lớp; ảnh hỏng, nhãn sai hoặc quy ước không nhất quán có thể khiến mô hình học sai. Nên lưu nhãn theo tên lớp ổn định, đồng thời ghi lại nguồn gốc hoặc nhóm chụp để kiểm tra trùng lặp.

Chia dữ liệu thành tập huấn luyện, kiểm định và kiểm tra. Tập huấn luyện dùng để cập nhật mô hình; tập kiểm định giúp chọn cấu hình; tập kiểm tra dành cho đánh giá cuối. Chia theo ảnh độc lập có thể gây rò rỉ nếu nhiều khung hình gần như giống nhau đến từ cùng một video. Khi đó, hãy chia theo chuyến đi, địa điểm hoặc nhóm chụp để các ảnh tương tự không rơi vào cả hai phía.

**Data augmentation** (tăng cường dữ liệu) tạo biến thể hợp lý từ ảnh huấn luyện, chẳng hạn thay đổi nhẹ độ sáng hoặc dịch chuyển nhỏ. Mục đích là giúp mô hình chịu được biến đổi thực tế. Không áp dụng phép biến đổi làm thay đổi ý nghĩa biển: lật ngang có thể biến ký hiệu hoặc hướng thành nội dung khác. Không tăng cường tập kiểm tra; tập đó cần phản ánh ảnh đánh giá cố định.

### 5.3. Học chuyển tiếp với torchvision

**Transfer learning** (học chuyển tiếp) bắt đầu từ mạng đã huấn luyện trên một tập dữ liệu lớn, rồi điều chỉnh để giải quyết nhiệm vụ mới. Các lớp đầu thường đã học được đặc trưng hữu ích như cạnh, màu và hình dạng. Ta thay phần phân loại cuối để số đầu ra bằng số lớp biển báo, sau đó huấn luyện phần đầu mới; nếu dữ liệu đủ và có lý do, có thể mở khóa thêm một số lớp để tinh chỉnh.

Thư viện **torchvision** cung cấp kiến trúc, trọng số tiền huấn luyện và các phép biến đổi ảnh tương thích với PyTorch. Khi dùng trọng số có sẵn, cần áp dụng đúng kích thước, chuẩn hóa và tiền xử lý mà trọng số đó yêu cầu. Tên tham số và cách tải trọng số có thể thay đổi theo phiên bản thư viện, nên cần kiểm tra tài liệu phiên bản đang sử dụng.

Quy trình khái quát:

```mermaid
flowchart TD
  A["Xác định lớp và phạm vi"] --> B["Thu thập ảnh và gắn nhãn"]
  B --> C["Chia tập theo nhóm ảnh"]
  C --> D["Tăng cường tập huấn luyện"]
  D --> E["Thay đầu phân loại và huấn luyện"]
  E --> F["Đánh giá trên tập kiểm tra"]
  F --> G["Phân tích lỗi và giới hạn sử dụng"]
```

Khi huấn luyện, mỗi ảnh được biến đổi thành tensor theo đúng chuẩn đầu vào của mạng. Hàm mất mát so sánh dự đoán với nhãn thật; bộ tối ưu cập nhật tham số. Theo dõi kết quả trên tập huấn luyện và kiểm định để nhận ra **overfitting** (quá khớp): mô hình làm tốt trên ảnh đã thấy nhưng kém trên ảnh mới.

### 5.4. Đánh giá và ma trận nhầm lẫn

**Confusion matrix** (ma trận nhầm lẫn) đếm số ví dụ theo lớp thật và lớp mô hình dự đoán. Với mỗi hàng là lớp thật và mỗi cột là lớp dự đoán, các ô trên đường chéo là dự đoán đúng. Ô ngoài đường chéo cho biết mô hình nhầm lớp nào thành lớp nào. Cần ghi rõ quy ước hàng và cột; một số công cụ hiển thị theo chiều ngược lại.

| Công cụ đánh giá | Câu hỏi trả lời | Hạn chế |
|---|---|---|
| Accuracy (độ chính xác tổng thể) | Tỷ lệ dự đoán đúng trên toàn bộ mẫu là bao nhiêu? | Có thể che lỗi ở lớp ít mẫu |
| Ma trận nhầm lẫn | Những cặp lớp nào bị nhầm? | Cần đọc theo quy ước hàng và cột |
| Precision (độ chính xác dự đoán dương) | Trong các lần dự đoán một lớp, bao nhiêu lần đúng? | Không cho biết hết mẫu lớp đó bị bỏ sót |
| Recall (độ bao phủ) | Trong các mẫu thật thuộc lớp, bao nhiêu mẫu được tìm đúng? | Có thể tăng bằng cách dự đoán lớp quá rộng |

Không nên chỉ báo cáo một con số. Xem lỗi theo từng lớp, theo điều kiện ánh sáng, độ mờ, góc chụp và mức che khuất. Hãy kiểm tra cả ảnh bị đoán sai lẫn nhãn gốc để phân biệt lỗi mô hình với lỗi gắn nhãn.

### 5.5. Liên hệ với phát hiện đối tượng và an toàn

Một hệ thống trên xe có thể cần phát hiện biển trong cảnh, theo dõi qua nhiều khung hình, kết hợp vị trí xe và đưa ra quyết định. Bộ phân loại ảnh cắt không xử lý các bước đó. Ngay cả khi phân loại đúng trên tập kiểm tra, điều đó không chứng minh an toàn trong mưa, ban đêm, biển hư hỏng hay điều kiện chưa có trong dữ liệu.

## 6. Giải thích chi tiết

Điểm quan trọng nhất của dự án là phạm vi dữ liệu quyết định điều mô hình có thể học. Nếu chỉ thu ảnh biển sạch, chính diện và đủ sáng, mô hình có thể học rất tốt dấu hiệu trong loại ảnh đó nhưng thất bại khi biển nhỏ, bị cây che hoặc phản sáng. Vì vậy, dữ liệu nên phản ánh các điều kiện dự kiến, và các nhóm ảnh tương tự cần được tách đúng khi chia tập.

Mạng tiền huấn luyện có lợi vì không bắt đầu từ các tham số ngẫu nhiên hoàn toàn. Với tập ảnh nhỏ, đóng băng phần lớn mạng và huấn luyện đầu phân loại mới thường là điểm khởi đầu dễ kiểm soát. Nếu đầu phân loại mới chưa đủ, có thể tinh chỉnh thêm một phần mạng với tốc độ học phù hợp. Cấu hình tốt cần được chọn bằng tập kiểm định, không dựa vào tập kiểm tra.

> [!TIP] Kiểm tra dữ liệu
> Trước khi huấn luyện, mở mẫu ảnh từ từng lớp và kiểm tra nhãn, kích thước, màu sắc cùng các ảnh trùng hoặc gần trùng. Một lỗi nhãn lặp lại có thể tạo ra mẫu nhầm lẫn giả mà mô hình không thể tự sửa.

Ma trận nhầm lẫn giúp biến câu “mô hình chưa tốt” thành câu hỏi cụ thể. Ví dụ, nếu một lớp biển cấm thường bị nhầm với biển chỉ dẫn có hình gần giống, hãy xem các ảnh tương ứng và xác định khác biệt nằm ở chi tiết nhỏ, độ phân giải hay quy tắc gán nhãn. Sau đó có thể bổ sung ảnh phù hợp, cải thiện cắt ảnh hoặc làm rõ lớp. Không nên chỉnh dữ liệu chỉ để làm đẹp một chỉ số; mỗi thay đổi cần được đánh giá lại trên dữ liệu tách biệt.

> [!WARNING] Giới hạn an toàn
> Mô hình học tập không nên điều khiển xe thật. Sai nhãn, ảnh ngoài điều kiện huấn luyện, độ trễ, lỗi cảm biến và dự đoán thiếu chắc chắn đều có thể gây hậu quả nghiêm trọng. Cần kiểm thử an toàn độc lập, giám sát con người và cơ chế xử lý khi mô hình không chắc trước mọi ứng dụng thực tế.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn phân loại ba loại biển báo từ ảnh đã cắt: biển cấm rẽ, biển giới hạn tốc độ và biển cảnh báo. Họ có ảnh chụp trong nhiều chuyến đi.

1. **Chốt đầu vào và đầu ra.** Mỗi ảnh cần có một biển chính; đầu ra là một trong ba lớp. Ảnh đường phố rộng không thuộc phạm vi phân loại này vì mô hình chưa dự đoán vị trí.
2. **Gắn nhãn và chia nhóm.** Nhóm rà soát ảnh, sửa nhãn không nhất quán rồi chia theo chuyến đi. Như vậy, các khung hình liên tiếp từ cùng chuyến không tạo ra cảm giác đánh giá tốt giả tạo.
3. **Thiết lập mạng.** Họ tải một mạng phân loại có trọng số tiền huấn luyện trong torchvision, thay lớp cuối thành ba đầu ra và bắt đầu bằng cách huấn luyện phần mới. Ảnh được chuẩn hóa đúng yêu cầu của trọng số.
4. **Tăng khả năng chịu biến đổi.** Chỉ trên tập huấn luyện, họ dùng biến đổi nhẹ về độ sáng và dịch chuyển nhỏ. Họ không lật biển nếu thao tác đó làm đổi nội dung hoặc hướng.
5. **Đọc lỗi.** Trên tập kiểm tra, ma trận nhầm lẫn cho thấy biển cảnh báo bị đoán thành giới hạn tốc độ. Nhóm xem lại các ảnh: nếu biển bị mờ, cần bổ sung ví dụ mờ hợp lý; nếu nhãn sai, cần sửa quy trình gắn nhãn. Sau thay đổi, họ đánh giá lại trên tập kiểm tra được giữ riêng.
6. **Giới hạn kết luận.** Kết quả chỉ mô tả khả năng phân loại trong phạm vi dữ liệu. Nó chưa chứng minh hệ thống phát hiện được biển trong cảnh, hoạt động ổn định ngoài trời hoặc đủ an toàn cho xe.

## 8. Thực hành

Thiết kế kế hoạch cho một bộ phân loại ảnh gồm ba lớp biển báo do bạn chọn. Không cần chạy huấn luyện; hãy viết ra quyết định dữ liệu và cách kiểm tra.

- [ ] Nêu ba lớp và mô tả rõ mỗi lớp.
- [ ] Mô tả cách thu ảnh và một cách tránh ảnh gần trùng lọt vào nhiều tập.
- [ ] Chọn một phép tăng cường hợp lý và một phép biến đổi cần tránh, giải thích lý do.
- [ ] Mô tả cách thay đầu ra của mạng tiền huấn luyện trong torchvision.
- [ ] Nêu cách đọc một ô ngoài đường chéo trong ma trận nhầm lẫn.
- [ ] Viết hai điều kiện thực tế mà nguyên mẫu chưa được phép xử lý tự động.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án là chọn biển giới hạn tốc độ, biển cấm rẽ và biển cảnh báo. Thu ảnh theo chuyến đi, gắn nhãn theo quy tắc thống nhất và chia trọn chuyến vào một tập để tránh khung hình gần trùng xuất hiện ở hai tập. Có thể thay đổi nhẹ độ sáng trong tập huấn luyện; cần tránh lật ngang nếu làm thay đổi hướng hoặc ý nghĩa ký hiệu. Dùng mạng đã huấn luyện, thay đầu phân loại thành ba đầu ra, rồi huấn luyện đầu mới trước khi cân nhắc tinh chỉnh thêm. Ô ngoài đường chéo cho biết một lớp thật bị dự đoán thành lớp khác. Nguyên mẫu cần kiểm thử thêm với biển bị che và điều kiện ánh sáng khác trước khi cân nhắc bất kỳ ứng dụng nào; nó không tự chứng minh an toàn vận hành.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phân loại ảnh với phát hiện đối tượng** — phân loại trả lớp cho ảnh; phát hiện còn phải tìm vị trí các đối tượng.
- **Nhầm tập kiểm tra với tập kiểm định** — tập kiểm định hỗ trợ chọn cấu hình; tập kiểm tra dành cho đánh giá cuối, không nên dùng lặp đi lặp lại để điều chỉnh.
- **Nhầm tăng cường với tạo thêm bằng chứng độc lập** — biến thể từ một ảnh không thay thế được ảnh mới chụp trong điều kiện khác.
- **Nhầm độ chính xác cao với an toàn** — điểm tổng thể không đảm bảo mọi lớp và mọi điều kiện đều được xử lý đáng tin cậy.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:

1. Vì sao cần chia dữ liệu theo nhóm ảnh hoặc chuyến đi?
2. Học chuyển tiếp tiết kiệm công sức huấn luyện ở điểm nào?
3. Ma trận nhầm lẫn cho biết điều gì mà accuracy không cho biết rõ?
4. Vì sao một nguyên mẫu phân loại biển báo chưa thể tự điều khiển xe?

## 11. Câu hỏi ôn tập

### Câu 1

Trong dự án chỉ phân loại ảnh biển báo đã cắt, đầu ra trực tiếp của mô hình là gì?

A. Lớp biển báo được dự đoán cho ảnh  
B. Tọa độ của mọi biển báo trong toàn cảnh  
C. Lộ trình xe cần đi qua ngã tư  
D. Tốc độ tối đa được bảo đảm an toàn  

**Đáp án:** A. **Giải thích:** Mô hình phân loại ảnh trả về lớp; dự đoán vị trí trong cảnh thuộc bài toán phát hiện đối tượng.

### Câu 2

Cách chia dữ liệu nào giúp giảm rò rỉ giữa tập huấn luyện và tập kiểm tra khi có nhiều khung hình liên tiếp?

A. Chia ngẫu nhiên từng khung hình mà không xét nguồn  
B. Chia theo chuyến đi hoặc nhóm chụp  
C. Đưa mọi ảnh sáng vào tập kiểm tra  
D. Đưa ảnh khó vào huấn luyện và bỏ phần còn lại  

**Đáp án:** B. **Giải thích:** Chia theo nhóm nguồn giúp ảnh gần trùng không xuất hiện ở cả hai tập, làm đánh giá phản ánh tốt hơn dữ liệu mới.

### Câu 3

Phát biểu nào mô tả đúng học chuyển tiếp với mạng đã huấn luyện trong torchvision?

A. Luôn huấn luyện từ đầu để tránh dùng đặc trưng cũ  
B. Dùng mạng có sẵn và điều chỉnh đầu phân loại cho các lớp mới  
C. Chỉ thay nhãn ảnh, không cần huấn luyện lại  
D. Dùng trọng số tiền huấn luyện đồng nghĩa mô hình đã hiểu mọi biển báo  

**Đáp án:** B. **Giải thích:** Học chuyển tiếp tận dụng đặc trưng đã học và điều chỉnh mô hình cho nhiệm vụ mới; trọng số có sẵn không đảm bảo nhận diện đúng lớp biển báo mới.

### Câu 4

Ma trận nhầm lẫn được dùng để làm gì?

A. Đo kích thước tệp ảnh trước khi tải  
B. Ghi lại thời gian chụp từng ảnh  
C. Thể hiện số dự đoán đúng và các cặp lớp bị nhầm  
D. Tự động sửa các nhãn sai trong tập dữ liệu  

**Đáp án:** C. **Giải thích:** Ma trận đếm kết quả theo lớp thật và lớp dự đoán, giúp xem lỗi tập trung ở cặp lớp nào; nó không tự sửa dữ liệu.

### Câu 5

Chọn các nhận định đúng về tăng cường dữ liệu trong dự án phân loại biển báo (chọn nhiều).

A. Có thể thay đổi nhẹ độ sáng của ảnh huấn luyện  
B. Nên áp dụng phép biến đổi làm đổi ý nghĩa biển để tăng đa dạng  
C. Tập kiểm tra nên được tăng cường mỗi lần đánh giá để dễ đạt điểm cao  
D. Phép biến đổi cần giữ nguyên nhãn và ý nghĩa của ảnh  

**Đáp án:** A, D. **Giải thích:** Biến đổi hợp lý làm đa dạng ảnh huấn luyện mà vẫn giữ nhãn. Biến đổi đổi ý nghĩa tạo nhãn sai, còn tập kiểm tra cần giữ ổn định để so sánh công bằng.

### Câu 6

Đúng hay sai: Độ chính xác tổng thể cao đủ để chứng minh bộ nhận diện biển báo an toàn khi dùng điều khiển xe.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Accuracy có thể che lỗi theo lớp và không bao phủ điều kiện ngoài dữ liệu; đánh giá cao không chứng minh an toàn vận hành.

### Câu 7

Hãy giải thích ngắn gọn vì sao cần xem ảnh bị phân loại sai thay vì chỉ đọc một con số accuracy.

**Đáp án:** Ảnh bị phân loại sai giúp xác định lỗi đến từ nhãn, chất lượng ảnh, lớp gần giống hay điều kiện chụp. Accuracy tổng thể không cho biết rõ lỗi tập trung ở đâu hoặc có ảnh hưởng đến lớp quan trọng nào.

## 12. Tóm tắt kiến thức

- Xác định rõ phân loại ảnh hay phát hiện đối tượng trước khi thiết kế đầu ra và dữ liệu.
- Chia ảnh theo nhóm nguồn để giảm rò rỉ từ các ảnh gần trùng; chỉ tăng cường dữ liệu huấn luyện bằng biến đổi giữ nguyên ý nghĩa.
- Học chuyển tiếp dùng mạng tiền huấn luyện, thay đầu phân loại và huấn luyện phù hợp với số lớp mới.
- Ma trận nhầm lẫn cho thấy các lớp bị nhầm; cần xem ảnh lỗi và kiểm tra cả nhãn lẫn điều kiện chụp.
- Một nguyên mẫu học tập không phải hệ thống đủ an toàn để tự điều khiển xe.

## 13. Tài liệu tham khảo

- Introduction to Computer Vision and Image Processing (IBM)
- PyTorch: Transfer Learning for Computer Vision
- torchvision Models
- Confusion Matrix
- ImageNet

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Phát hiện đối tượng và dự án cuối](./05-on-tap-phat-hien-doi-tuong-va-du-an-cuoi.md) để củng cố sự khác nhau giữa phân loại, định vị và phát hiện, đồng thời hệ thống hóa quy trình đánh giá dự án.
