---
id: "ibm-cv--04"
title: "Ôn tập: Giới thiệu thị giác máy tính"
description: "Hệ thống hóa khái niệm, ứng dụng và cách xác định bài toán thị giác máy tính qua câu hỏi ôn tập."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "ung-dung", "nhan-dien-anh"]
objectives:
  - "Giải thích vai trò của thị giác máy tính và phân biệt các nhiệm vụ cơ bản."
  - "So sánh cách ứng dụng thị giác máy tính trong một số ngành."
  - "Liệt kê các hướng nghiên cứu và quy trình phân tích ảnh minh họa."
  - "Vận dụng cách bắt đầu từ vấn đề để đề xuất ý tưởng ứng dụng."
prerequisites:
  - "Hướng nghiên cứu mới và cách nghĩ ra ý tưởng ứng dụng"
assessment: true
---

# Ôn tập: Giới thiệu thị giác máy tính

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khái niệm, ứng dụng công nghiệp, hướng nghiên cứu và cách tìm ý tưởng thành một bản đồ ôn tập. Qua câu hỏi, bạn sẽ luyện phân biệt nhiệm vụ và chọn cách tiếp cận phù hợp với vấn đề thực tế.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module mở đầu bằng câu hỏi máy tính có thể “nhìn” như con người hay không. Con người thường nhận ra vật thể và ngữ cảnh rất nhanh nhờ kinh nghiệm; máy tính cần dữ liệu, cách biểu diễn và mô hình để rút ra thông tin từ ảnh hoặc video. Thị giác máy tính hướng tới các nhiệm vụ như nhận diện, phân loại, phát hiện và phân tích nội dung.

Các ví dụ cho thấy công nghệ có thể làm quy trình nhanh hơn, ít thủ công hơn, dễ mở rộng và thuận tiện hơn. Từ xe tự lái, kiểm tra sản phẩm, ảnh y học đến tìm kiếm video, mỗi ứng dụng bắt đầu từ dữ liệu hình ảnh và một nhu cầu cụ thể. Bài ôn này giúp bạn gom những ý đó lại, nhận biết giới hạn giữa các nhiệm vụ, rồi tự kiểm tra mức độ hiểu.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vì sao máy tính cần dữ liệu và mô hình để phân tích ảnh.
- [ ] Phân biệt phân loại ảnh, phát hiện đối tượng và chuyển đổi ảnh.
- [ ] Mô tả quy trình dùng ảnh để kiểm tra kết cấu hoặc đánh giá tổn thất.
- [ ] Đề xuất một bài toán bắt đầu từ nhu cầu của người dùng hoặc ngành nghề.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [Thị giác máy tính là gì và vì sao quan trọng](./01-thi-giac-may-tinh-la-gi-va-vi-sao-quan-trong.md), [Ứng dụng thực tế trong công nghiệp](./02-ung-dung-thuc-te-trong-cong-nghiep.md) và [Hướng nghiên cứu mới và cách nghĩ ra ý tưởng ứng dụng](./03-huong-nghien-cuu-moi-va-cach-nghi-ra-y-tuong-ung.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Ảnh và video"] --> B["Nhận diện và phân loại"]
A --> C["Phát hiện đối tượng"]
B --> D["Ứng dụng theo ngành"]
C --> D
D --> E["Tự động hóa quy trình"]
A --> F["Chuyển đổi ảnh và chuyển động"]
G["Nhu cầu thực tế"] --> H["Ý tưởng ứng dụng"]
H --> D
```

Ảnh và video là đầu vào, nhưng nhiệm vụ cần xác định rõ: gán nhãn cho toàn ảnh hay tìm vị trí của vật thể. Phân tích có thể hỗ trợ một quy trình như kiểm tra chất lượng hoặc tìm cảnh đáng chú ý. Nghiên cứu cũng mở rộng sang chuyển đổi phong cách ảnh và chuyển động giữa người. Khi nghĩ ứng dụng mới, hãy bắt đầu từ nhu cầu có thật rồi chọn nhiệm vụ phù hợp.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Computer vision** (thị giác máy tính) | Lĩnh vực giúp máy tính trích xuất và diễn giải thông tin từ ảnh hoặc video. | Nhận ra ảnh có xe. |
| **Image classification** (phân loại ảnh) | Gán một hoặc nhiều nhãn cho ảnh hoặc vùng ảnh theo nội dung. | Phân loại ảnh sản phẩm đạt hay lỗi. |
| **Object detection** (phát hiện đối tượng) | Tìm đối tượng trong ảnh và xác định vị trí của chúng, thường bằng khung bao. | Tìm xe và người trong khung hình. |
| **Image-to-image translation** (chuyển đổi ảnh sang ảnh) | Biến đổi ảnh từ dạng biểu diễn hoặc miền hình ảnh này sang dạng khác. | Chuyển phong cảnh mùa hè thành mùa đông. |
| **Heatmap** (bản đồ nhiệt) | Lớp hiển thị bằng màu để chỉ vị trí hoặc mức độ của một hiện tượng trên ảnh. | Tô vùng rỉ sét trên kết cấu. |
| **Self-driving car** (xe tự lái) | Xe dùng cảm biến và hệ thống xử lý để nhận biết môi trường, hỗ trợ hoặc tự thực hiện việc lái. | Phát hiện chướng ngại vật từ camera. |
| **Training data** (dữ liệu huấn luyện) | Ví dụ dùng để điều chỉnh mô hình học cách thực hiện nhiệm vụ. | Ảnh được gắn nhãn kim loại hoặc vật liệu khác. |
| **Classifier** (bộ phân loại) | Mô hình quyết định đầu vào thuộc lớp nào trong các lớp đã định nghĩa. | Phân biệt vùng kim loại và vùng không phải kim loại. |
| **Real-time analysis** (phân tích thời gian thực) | Xử lý dữ liệu đủ nhanh để kết quả hữu ích ngay trong lúc sự kiện diễn ra. | Cảnh báo khi phát hiện dấu hiệu mất tập trung. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu về phân loại và phát hiện:** Nếu hệ thống chỉ trả lời “ảnh có xe”, đó là phân loại. Nếu hệ thống còn đánh dấu xe nằm ở đâu trong ảnh, đó là phát hiện đối tượng. Không chọn “chuyển đổi ảnh”, vì nhiệm vụ này tạo biểu diễn ảnh khác, chẳng hạn biến mùa hè thành mùa đông.

**Câu về kiểm tra kết cấu:** Quy trình hợp lý bắt đầu bằng ảnh nhiều góc, chia ảnh thành vùng, xác định vùng kim loại, rồi đánh giá mức rỉ theo cấp độ. Bản đồ nhiệt giúp người xem định vị vùng hư hại. Không thể suy ra mức độ rỉ chỉ từ việc chia lưới; đó mới là bước chuẩn bị dữ liệu.

**Câu về ý tưởng ứng dụng:** Nêu “muốn nhận diện món ăn” mới mô tả một kỹ thuật. Tình huống người khiếm thị khó nhận biết thực phẩm trong siêu thị nêu rõ người dùng và trở ngại. Từ đó mới chọn nhiệm vụ nhận diện phù hợp và cân nhắc cách trình bày kết quả dễ tiếp cận.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Phân loại và phát hiện:** phân loại cho biết lớp; phát hiện còn xác định vị trí từng đối tượng. Một hệ thống có thể kết hợp cả hai.
- **Ảnh và video:** video là chuỗi khung hình theo thời gian. Tìm cảnh của video có thể cần gắn thẻ cho nhiều khung hình hoặc đoạn cảnh, không chỉ một ảnh đơn.
- **Bản đồ nhiệt và ảnh gốc:** bản đồ nhiệt là lớp trực quan hóa kết quả, không tự nó chứng minh nguyên nhân hư hỏng.
- **Tự động hóa và quyết định hoàn toàn:** mô hình có thể hỗ trợ sàng lọc hoặc đánh giá nhất quán; những quyết định quan trọng vẫn cần quy trình kiểm tra phù hợp.
- **Ý tưởng kỹ thuật và vấn đề người dùng:** bắt đầu từ một mô hình muốn thử dễ dẫn tới giải pháp không có nhu cầu rõ. Hãy mô tả ai gặp khó khăn, trong hoàn cảnh nào.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Điều gì mô tả đúng nhất khác biệt giữa con người và máy tính khi hiểu ảnh?

A. Con người dựa vào kinh nghiệm và bối cảnh; máy tính cần dữ liệu và mô hình.  
B. Con người chỉ nhận biết ảnh sau khi được huấn luyện bằng nhãn.  
C. Máy tính tự hiểu mọi ảnh ngay khi ảnh được lưu thành tệp.  
D. Máy tính không thể xử lý nội dung video.  

**Đáp án:** A. **Giải thích:** Con người dùng kinh nghiệm và ngữ cảnh; máy tính cần được lập trình hoặc huấn luyện. B, C và D đều khẳng định sai về khả năng hoặc yêu cầu của hai bên.

### Câu 2

Nhiệm vụ nào tìm vị trí của nhiều đối tượng trong một ảnh?

A. Chuyển đổi ảnh sang ảnh  
B. Phát hiện đối tượng  
C. Nén tệp ảnh  
D. Cân bằng màu thủ công  

**Đáp án:** B. **Giải thích:** Phát hiện đối tượng vừa nhận diện vừa xác định vị trí. Các lựa chọn còn lại không phải nhiệm vụ tìm vật thể.

### Câu 3

Giả sử một công ty bảo vệ muốn tìm cảnh có nghi phạm trong chiếc xe van màu xanh giữa hàng giờ camera giám sát. Cách hỗ trợ phù hợp nhất là gì?

A. Tăng độ sáng cho mọi khung hình rồi xem lại thủ công toàn bộ.  
B. Chuyển mọi cảnh thành phong cách mùa đông.  
C. Gắn thẻ cảnh theo đối tượng và lọc cảnh phù hợp để nhân viên rà soát.  
D. Chỉ phân loại toàn bộ video thành “dài” hoặc “ngắn”.  

**Đáp án:** C. **Giải thích:** Gắn thẻ theo nội dung giúp tìm các cảnh có xe hoặc người liên quan. A không giảm đáng kể việc tìm kiếm, B không giải quyết nhu cầu, D dùng nhãn không liên quan.

### Câu 4

Trong ví dụ phân tích ảnh đá mỏng của ADNOC, hệ thống được mô tả là phân loại bao nhiêu ảnh mỗi ngày?

A. 2.500 ảnh  
B. 25.000 ảnh  
C. 250.000 ảnh  
D. 3 triệu ảnh  

**Đáp án:** B. **Giải thích:** Theo tài liệu khóa học, con số là 25.000 ảnh mỗi ngày. Các con số còn lại không phải số lượng ảnh được nêu cho tác vụ này.

### Câu 5

Công ty Knockri được nêu với ứng dụng nào?

A. Đánh giá kỹ năng mềm qua video bằng AI, thị giác máy tính và học máy.  
B. Đo độ rỉ của tháp điện bằng ảnh drone.  
C. Chuyển ảnh ngựa thành ngựa vằn cho nghiên cứu phong cách.  
D. Phân loại ảnh đá mỏng phục vụ phân tích hồ chứa.  

**Đáp án:** A. **Giải thích:** Knockri phát triển công cụ đánh giá kỹ năng mềm qua video. B là ví dụ bảo trì, C là chuyển đổi ảnh, D gắn với ví dụ ADNOC.

### Câu 6

Trong kiểm tra tháp điện bằng ảnh, trình tự nào hợp lý?

A. Tạo bản đồ nhiệt, bỏ ảnh gốc, rồi đoán vật liệu.  
B. Đánh giá rỉ sét trước, sau đó mới chụp ảnh kết cấu.  
C. Chụp nhiều góc, chia vùng, nhận diện vùng kim loại, rồi phân loại mức rỉ.  
D. Chỉ chụp một góc và gán mọi vùng cùng một cấp rỉ.  

**Đáp án:** C. **Giải thích:** Quy trình cần ảnh, vùng phân tích, bộ phân loại vật liệu và bộ phân loại mức rỉ. A, B đảo hoặc bỏ bước cần thiết; D làm mất thông tin không gian và mức độ.

### Câu 7

Bản đồ nhiệt trong ứng dụng kiểm tra kết cấu giúp gì?

A. Thay thế hoàn toàn dữ liệu ảnh và nhãn.  
B. Hiển thị trực quan vị trí và mức độ vùng rỉ hoặc hư hại.  
C. Tự sửa kết cấu đang bị hỏng.  
D. Bảo đảm mọi đánh giá đều đúng mà không cần kiểm tra.  

**Đáp án:** B. **Giải thích:** Bản đồ nhiệt biểu diễn kết quả trên ảnh để người xem thấy vùng vấn đề. Nó không sửa vật thể hay bảo đảm độ đúng tuyệt đối.

### Câu 8

Phát biểu nào đúng về ứng dụng thị giác máy tính trong xe tự lái?

A. Camera chỉ lưu video, không cần phân tích chướng ngại vật.  
B. Hệ thống chỉ cần nhận biết màu sơn của xe mình.  
C. Xe cần phân tích cảnh để phát hiện chướng ngại vật và hỗ trợ tránh va chạm.  
D. Xe tự lái không dùng thông tin hình ảnh.  

**Đáp án:** C. **Giải thích:** Nhận biết môi trường từ dữ liệu camera hỗ trợ phát hiện vật cản và an toàn. A, B và D thu hẹp hoặc phủ nhận sai vai trò này.

### Câu 9

Chọn tất cả mô tả đúng về chuyển đổi ảnh sang ảnh (chọn nhiều).

A. Có thể biến phong cảnh mùa hè thành mùa đông.  
B. Luôn chỉ trả về vị trí khung bao của vật thể.  
C. Có thể biến ảnh con ngựa thành hình ảnh ngựa vằn.  
D. Là tên gọi khác của việc tua video bằng tay.  

**Đáp án:** A, C. **Giải thích:** Hai ví dụ đều thay đổi miền hoặc cách biểu diễn hình ảnh. B mô tả phát hiện đối tượng; D không phải xử lý chuyển đổi ảnh.

### Câu 10

Phát biểu sau đúng hay sai: “Phân loại ảnh và phát hiện đối tượng luôn có cùng đầu ra, vì cả hai chỉ gán một nhãn cho toàn ảnh.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phân loại thường gán nhãn cho ảnh hoặc vùng; phát hiện còn trả vị trí các đối tượng và có thể có nhiều đối tượng.

### Câu 11

Giả sử dây chuyền sản xuất cần kiểm tra nhiều sản phẩm và phát hiện lỗi đồng đều. Nhiệm vụ nào phù hợp nhất?

A. Dùng hệ thống thị giác để phân tích ảnh sản phẩm và đánh dấu trường hợp nghi lỗi.  
B. Chuyển mọi ảnh sản phẩm thành phong cảnh mùa đông.  
C. Tìm người lái xe mất tập trung trong camera nhà máy.  
D. Gắn nhãn video theo độ dài mà không xem sản phẩm.  

**Đáp án:** A. **Giải thích:** Phân tích ảnh hỗ trợ kiểm tra lỗi và giám sát dây chuyền. B, C và D không đáp ứng mục tiêu kiểm tra sản phẩm.

### Câu 12

Nêu hai bước để biến một ý tưởng kỹ thuật chung thành bài toán ứng dụng rõ ràng.

**Đáp án:** Xác định người hoặc ngành đang gặp khó khăn và mô tả tình huống cụ thể. Sau đó chọn nhiệm vụ thị giác máy tính có thể hỗ trợ, chẳng hạn phân loại, phát hiện hoặc phân tích ảnh.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Máy tính cần dữ liệu và mô hình để rút ra thông tin từ ảnh, khác với cách con người dựa vào kinh nghiệm và ngữ cảnh.
- Phân loại gán nhãn; phát hiện đối tượng còn xác định vị trí.
- Thị giác máy tính được dùng trong xe, sản xuất, y tế, bảo hiểm, tuyển dụng và giám sát.
- Quy trình kiểm tra kết cấu có thể gồm chụp ảnh, chia vùng, nhận diện vật liệu và đánh giá mức rỉ.
- Bản đồ nhiệt giúp xem vị trí vùng vấn đề một cách trực quan.
- Nghiên cứu có thể chuyển đổi ảnh giữa các miền hoặc chuyển động giữa người.
- Ý tưởng ứng dụng vững chắc bắt đầu bằng nhu cầu cụ thể của con người.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học sâu hơn về CNN, phát hiện và phân đoạn đối tượng).

Tiếp tục với [Ảnh số, định dạng ảnh, Pillow và OpenCV](../02-xu-ly-anh/01-anh-so-dinh-dang-anh-pillow-va-opencv.md) để tìm hiểu cách biểu diễn và thao tác ảnh trong chương trình.
