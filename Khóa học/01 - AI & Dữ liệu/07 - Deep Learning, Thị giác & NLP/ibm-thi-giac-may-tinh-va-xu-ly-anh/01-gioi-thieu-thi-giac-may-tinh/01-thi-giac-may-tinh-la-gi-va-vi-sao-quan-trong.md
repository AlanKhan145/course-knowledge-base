---
id: "ibm-cv--01"
title: "Thị giác máy tính là gì và vì sao quan trọng"
description: "Giải thích thị giác máy tính, phân biệt cách máy và người hiểu ảnh, và nhận diện giá trị cùng giới hạn của các ứng dụng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "ung-dung", "ai", "xu-ly-anh"]
objectives:
  - "Giải thích thị giác máy tính và các nhiệm vụ cơ bản của lĩnh vực."
  - "So sánh cách con người và máy tính nhận diện, diễn giải hình ảnh."
  - "Liệt kê các lợi ích, ngành ứng dụng và giới hạn cần cân nhắc."
  - "Phân tích một tình huống ứng dụng theo đầu vào, nhiệm vụ và lợi ích."
prerequisites:
  - "Khuyến nghị biết Python cơ bản và đại số tuyến tính sơ lược"
assessment: true
---

# Thị giác máy tính là gì và vì sao quan trọng

> [!SUMMARY] Tóm tắt nhanh
> Máy tính không tự hiểu nội dung ảnh như con người; thị giác máy tính giúp hệ thống phân tích hình ảnh và video để hỗ trợ quyết định hoặc tự động hóa. Bài này giới thiệu khái niệm, giá trị và các ví dụ ứng dụng để bạn có khung nhìn trước khi học xử lý ảnh và mô hình.

## 1. Tổng quan

Mỗi ngày, camera tạo ra nhiều ảnh và video trong điện thoại, nhà máy, phương tiện và cơ sở y tế. Con người thường nhận ra vật thể hoặc tình huống rất nhanh, nhưng máy tính cần dữ liệu, thuật toán và cách biểu diễn rõ ràng để làm việc đó. **Computer vision** (thị giác máy tính) là lĩnh vực giúp máy tính trích xuất thông tin có ý nghĩa từ ảnh và video. Đây là bài mở đầu; các bài sau sẽ đi từ xử lý ảnh, phân loại đến mạng nơ-ron và phát hiện đối tượng.

## 2. Mục tiêu học tập

- [ ] Giải thích thị giác máy tính và các nhiệm vụ cơ bản của lĩnh vực.
- [ ] So sánh cách con người và máy tính nhận diện, diễn giải hình ảnh.
- [ ] Liệt kê các lợi ích, ngành ứng dụng và giới hạn cần cân nhắc.
- [ ] Phân tích một tình huống ứng dụng theo đầu vào, nhiệm vụ và lợi ích.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Biết Python cơ bản và đại số tuyến tính sơ lược sẽ hữu ích, nhưng không bắt buộc: bài giải thích đủ để bạn học độc lập.

Hai ý cần nhớ:

- Ảnh số có thể xem như một lưới giá trị pixel; mỗi giá trị biểu diễn độ sáng hoặc màu tại một vị trí.
- Mô hình là một chương trình được điều chỉnh để nhận ra mẫu trong dữ liệu. Nó không có trực giác hay hiểu biết đời sống như con người.

## 4. Thử đoán trước

1. Vì sao máy tính không thể chỉ “nhìn” một bức ảnh rồi tự biết đó là gì?
2. Nếu một hệ thống tìm vùng có lỗi trên sản phẩm, nó đang làm nhiệm vụ gì?
3. Tự động hóa bằng thị giác máy tính luôn đảm bảo an toàn hơn con người không?

## 5. Kiến thức cốt lõi

### 5.1. Người và máy tiếp nhận hình ảnh khác nhau

Con người thường nhận diện và diễn giải hình ảnh gần như ngay lập tức. Ta kết hợp kinh nghiệm, trực giác và bối cảnh: một chiếc cốc đặt cạnh đĩa có thể được hiểu là đồ dùng trên bàn ăn, dù ảnh bị thiếu sáng hoặc một phần bị che.

Máy tính không tự động hiểu ảnh. Nó nhận các giá trị số và cần được lập trình hoặc huấn luyện bằng dữ liệu cùng mô hình. Hệ thống có thể học rằng một số mẫu pixel thường đi cùng một nhãn, nhưng điều đó không đồng nghĩa với hiểu bối cảnh theo cách con người hiểu.

### 5.2. Thị giác máy tính làm gì?

Thị giác máy tính trao cho máy khả năng “nhìn” theo nghĩa kỹ thuật: xử lý ảnh hoặc video để nhận diện, phân loại, phát hiện và phân tích nội dung.

- **Nhận diện**: xác định nội dung hoặc danh tính phù hợp, chẳng hạn đọc một biển báo.
- **Phân loại**: gán nhãn cho toàn ảnh, chẳng hạn “ảnh có mèo”.
- **Phát hiện**: tìm vật thể và vị trí của chúng trong ảnh.
- **Phân tích**: rút ra thông tin rộng hơn từ hình ảnh hoặc chuỗi video, chẳng hạn theo dõi thay đổi theo thời gian.

Các nhiệm vụ có thể kết hợp. Một hệ thống kiểm tra sản phẩm có thể phát hiện vùng lỗi rồi phân loại kiểu lỗi.

### 5.3. Vì sao lĩnh vực này quan trọng?

Công nghệ có thể biến quy trình chậm thành nhanh, đắt thành rẻ, thủ công thành tự động, khó thành dễ, bất tiện thành tiện lợi, và quy trình khó mở rộng thành quy trình có thể mở rộng. Giá trị cụ thể tùy bài toán, dữ liệu và cách triển khai; tự động hóa không tự động làm mọi quy trình tốt hơn.

Xe tự lái là ví dụ nổi bật. Hệ thống thị giác có thể hỗ trợ nhận biết làn đường, phương tiện và người đi bộ để phục vụ việc di chuyển tự động. Mục tiêu là giảm gánh nặng thao tác, giúp hành khách tiết kiệm thời gian và góp phần tăng an toàn, giảm tai nạn do con người gây ra. Tuy nhiên, cần đánh giá tình huống khó, lỗi cảm biến và cách hệ thống xử lý khi không chắc chắn.

### 5.4. Các ngành có thể ứng dụng

| Ngành | Ví dụ nhiệm vụ |
|---|---|
| Ô tô | Hỗ trợ lái xe, xe tự lái |
| Sản xuất | Kiểm tra lỗi sản phẩm, giám sát dây chuyền |
| Nhân sự (HR) | Phân tích hành vi ứng viên qua video |
| Bảo hiểm | Đánh giá tổn thất từ ảnh |
| Y tế | Hỗ trợ chẩn đoán bệnh từ ảnh y học |
| Nông nghiệp, logistics, bán lẻ | Theo dõi cây trồng, hàng hóa hoặc hoạt động cửa hàng |

Mỗi ví dụ cần được xem xét theo mục đích, chất lượng dữ liệu, sai số và tác động tới con người. Chẳng hạn, một công cụ hỗ trợ bác sĩ không nên được hiểu là thay thế toàn bộ đánh giá chuyên môn.

### 5.5. Hai ví dụ ứng dụng được nêu

Trong ngành dầu khí, ghi chú khóa học nêu Công ty ADNOC tại UAE sản xuất 3 triệu thùng dầu mỗi ngày và 10.5 tỷ feet khối khí mỗi ngày. Trước đây, việc phân tích mẫu đá được thực hiện thủ công. Sau đó, công ty dùng IBM Watson để phân tích ảnh lát mỏng đá, phân loại 25.000 ảnh mỗi ngày, giảm tải cho chuyên gia địa chất và rút ngắn xử lý hồ chứa xuống vài phút. Đây là các con số theo tài liệu khóa học; chúng mô tả ví dụ được trình bày, không phải cam kết hiệu năng áp dụng cho mọi hệ thống.

Trong tuyển dụng, Công ty Knockri ở Canada phát triển công cụ đánh giá kỹ năng mềm qua video bằng AI, thị giác máy tính và học máy. Công cụ được mô tả là giúp tự động hóa đánh giá ứng viên, hỗ trợ doanh nghiệp lọc ứng viên tiềm năng và định lượng kỹ năng mềm một cách khách quan. Tuy vậy, “định lượng” không tự đảm bảo công bằng: dữ liệu và tiêu chí có thể mang thiên lệch, nên kết quả cần được kiểm tra và sử dụng thận trọng.

### 5.6. Thị giác máy tính trong đời sống

Thị giác máy tính hiện diện trong điện thoại, camera, ô tô và hệ thống bảo mật. Nó tự động hóa quy trình từ sản xuất đến hành chính và kiểm tra chất lượng. Khi được thiết kế phù hợp, hệ thống có thể tăng hiệu quả và độ chính xác, giảm lỗi do con người, tiết kiệm chi phí và cải thiện trải nghiệm. Những lợi ích này không phải bảo đảm tuyệt đối; chúng phụ thuộc vào bài toán, dữ liệu, điều kiện vận hành và cách con người giám sát.

## 6. Giải thích chi tiết

Một hệ thống thị giác máy tính thường bắt đầu bằng ảnh hoặc video, biến chúng thành dữ liệu số, rồi dùng thuật toán hoặc mô hình để tạo ra kết quả như nhãn, vị trí hay cảnh báo. Kết quả được chuyển tới một người hoặc quy trình khác để hành động.

```mermaid
flowchart LR
A["Ảnh hoặc video"] --> B["Xử lý dữ liệu"]
B --> C["Mô hình phân tích"]
C --> D["Nhãn, vị trí hoặc cảnh báo"]
D --> E["Người hoặc quy trình hành động"]
```

Điều quan trọng là chọn đúng nhiệm vụ. Nếu chỉ cần quyết định ảnh thuộc loại nào, phân loại có thể đủ. Nếu cần biết vật thể nằm ở đâu, cần phát hiện. Đầu ra phải gắn với quyết định thực tế: cảnh báo lỗi, yêu cầu kiểm tra thêm hay lưu lại để phân tích.

> [!TIP] Mẹo
> Khi gặp một ứng dụng, hãy hỏi: hệ thống nhận ảnh gì, cần trả lời câu hỏi nào, và ai sẽ dùng kết quả? Ba câu hỏi này giúp phân biệt nhiệm vụ kỹ thuật với mục tiêu nghiệp vụ.

Giá trị đến từ việc xử lý khối lượng lớn, lặp lại hoặc cần phản hồi nhanh. Chẳng hạn, kiểm tra từng sản phẩm bằng mắt có thể tốn công; mô hình có thể sàng lọc ảnh để nhân viên tập trung vào trường hợp đáng ngờ. “Tự động” ở đây có thể là hỗ trợ quy trình, không nhất thiết là loại bỏ con người.

> [!WARNING] Cảnh báo
> Đầu ra của mô hình có thể sai khi ảnh mờ, góc chụp khác, ánh sáng thay đổi hoặc dữ liệu huấn luyện không đại diện. Với tuyển dụng hay y tế, quyết định ảnh hưởng lớn tới con người cần có kiểm tra, tiêu chí rõ ràng và cơ chế xử lý khi mô hình không chắc chắn.

Một giới hạn khác là bối cảnh. Con người có thể suy ra ý nghĩa từ kiến thức đời thường; máy thường chỉ dựa vào những mẫu đã học. Nếu nền ảnh vô tình tương quan với nhãn, mô hình có thể dựa vào nền thay vì vật thể. Vì thế, kết quả tốt trên một tập ảnh không đảm bảo hoạt động tốt trong môi trường khác.

## 7. Ví dụ minh họa

Giả sử một nhà máy muốn dùng camera để hỗ trợ kiểm tra sản phẩm trên dây chuyền.

1. **Xác định đầu vào:** camera chụp ảnh sản phẩm. Lý do: hệ thống cần dữ liệu quan sát để phân tích.
2. **Xác định câu hỏi:** “Sản phẩm có dấu hiệu lỗi nhìn thấy được không?” Lý do: câu hỏi cụ thể giúp chọn nhãn và tiêu chí.
3. **Chọn nhiệm vụ:** phân loại ảnh thành “cần kiểm tra” hoặc “chưa thấy lỗi”; nếu cần chỉ vị trí vết xước, thêm nhiệm vụ phát hiện. Lý do: phân loại trả lời loại nào, phát hiện trả lời ở đâu.
4. **Đưa kết quả vào quy trình:** ảnh đáng ngờ được chuyển cho nhân viên xem lại. Lý do: mô hình hỗ trợ sàng lọc, còn người xử lý trường hợp cần phán đoán.
5. **Theo dõi điều kiện:** kiểm tra ảnh trong ánh sáng và góc chụp thực tế. Lý do: điều kiện vận hành khác dữ liệu phát triển có thể làm kết quả kém tin cậy.

## 8. Thực hành

Chọn một ứng dụng trong điện thoại, y tế, ô tô, sản xuất, bảo hiểm hoặc bán lẻ. Viết ngắn theo checklist:

- [ ] Nêu ảnh hoặc video mà hệ thống nhận.
- [ ] Viết câu hỏi hệ thống cần trả lời.
- [ ] Chọn nhiệm vụ: nhận diện, phân loại, phát hiện hoặc phân tích.
- [ ] Nêu một lợi ích có thể có và một rủi ro hoặc giới hạn.
- [ ] Nói ai cần xem hoặc sử dụng kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ minh họa: hệ thống kiểm tra ảnh sản phẩm trên dây chuyền nhận ảnh chụp sản phẩm; câu hỏi là ảnh có dấu hiệu lỗi hay không. Nhiệm vụ ban đầu là phân loại ảnh. Lợi ích có thể là hỗ trợ sàng lọc nhanh các ảnh cần xem; giới hạn là ảnh thiếu sáng có thể gây nhầm. Nhân viên kiểm tra dùng kết quả để quyết định xem lại sản phẩm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phân loại với phát hiện** — phân loại gán nhãn cho ảnh; phát hiện còn xác định vị trí vật thể.
- **Nhầm xử lý tự động với hiểu như con người** — mô hình tìm mẫu từ dữ liệu, không mặc nhiên có trực giác hay hiểu bối cảnh.
- **Nhầm lợi ích dự kiến với bảo đảm** — tăng tốc hoặc giảm lỗi là mục tiêu có thể đạt, nhưng phải kiểm chứng trong điều kiện thật.
- **Nhầm điểm số với tính khách quan** — một kết quả được biểu diễn bằng số vẫn có thể chịu ảnh hưởng của dữ liệu và tiêu chí thiên lệch.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Thị giác máy tính là gì, và nó nhận đầu vào nào?
2. Vì sao con người thường diễn giải ảnh khác máy tính?
3. Nêu hai cách thị giác máy tính có thể cải tiến quy trình.
4. Một hệ thống phân tích video tuyển dụng cần được kiểm tra những giới hạn nào?

## 11. Câu hỏi ôn tập

### Câu 1

Thị giác máy tính chủ yếu làm gì?

A. Tạo ảnh bằng cách vẽ thủ công từng pixel  
B. Trích xuất thông tin có ý nghĩa từ ảnh hoặc video  
C. Thay mọi quyết định của chuyên gia bằng một quy tắc cố định  
D. Lưu trữ ảnh mà không phân tích nội dung  

**Đáp án:** B. **Giải thích:** Thị giác máy tính phân tích hình ảnh hoặc video để nhận diện, phân loại, phát hiện hay rút ra thông tin; các lựa chọn khác mô tả việc khác hoặc khẳng định quá mức.

### Câu 2

Hệ thống gán toàn bộ ảnh một nhãn như “có mèo” đang thực hiện nhiệm vụ nào?

A. Phân loại  
B. Phát hiện vị trí  
C. Nén dữ liệu  
D. Theo dõi chuyển động  

**Đáp án:** A. **Giải thích:** Phân loại gán nhãn cho ảnh. Phát hiện còn chỉ vị trí; các lựa chọn còn lại không phải nhiệm vụ được mô tả.

### Câu 3

Hệ thống cần tìm vị trí vết xước trên sản phẩm. Nhiệm vụ nào phù hợp nhất?

A. Chỉ lưu ảnh vào kho  
B. Gán một nhãn chung cho cả dây chuyền  
C. Phát hiện vùng có vết xước  
D. Tăng độ sáng cho mọi ảnh  

**Đáp án:** C. **Giải thích:** Phát hiện xác định vật thể hoặc vùng quan tâm ở đâu; lưu trữ, gán nhãn chung và chỉnh sáng không trả lời vị trí vết xước.

### Câu 4

Điều gì có thể giúp thị giác máy tính cải tiến quy trình? (chọn nhiều)

A. Tự động hóa công việc thủ công lặp lại  
B. Làm quy trình khó mở rộng trở nên dễ mở rộng hơn  
C. Đảm bảo mọi đầu ra luôn chính xác trong mọi điều kiện  
D. Hỗ trợ giảm thời gian xử lý hoặc chi phí  

**Đáp án:** A, B, D. **Giải thích:** Tự động hóa, khả năng mở rộng và giảm thời gian hoặc chi phí là các hướng cải tiến được nêu. Không có hệ thống nào được đảm bảo luôn chính xác trong mọi điều kiện.

### Câu 5

Đúng hay sai: Máy tính tự động hiểu nội dung ảnh nhờ trực giác và bối cảnh giống con người.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Máy tính cần được lập trình hoặc huấn luyện bằng dữ liệu và mô hình; nó không tự có trực giác như con người.

### Câu 6

Trong ví dụ dầu khí, theo tài liệu khóa học, hệ thống IBM Watson được mô tả là làm gì?

A. Phân loại ảnh lát mỏng đá, xử lý 25.000 ảnh mỗi ngày và giảm tải cho chuyên gia địa chất  
B. Điều khiển phương tiện tự lái để vận chuyển dầu khí  
C. Đánh giá kỹ năng mềm của ứng viên qua video  
D. Thay chuyên gia địa chất trong mọi quyết định về hồ chứa  

**Đáp án:** A. **Giải thích:** Ví dụ nêu phân tích ảnh đá mỏng, phân loại 25.000 ảnh mỗi ngày, giảm tải cho chuyên gia và rút ngắn xử lý hồ chứa. Các lựa chọn khác gán nhầm ứng dụng hoặc phóng đại vai trò.

### Câu 7

Vì sao kết quả từ công cụ phân tích video tuyển dụng cần được kiểm tra thận trọng?

**Đáp án:** Dữ liệu và tiêu chí đánh giá có thể mang thiên lệch, nên kết quả được biểu diễn bằng số chưa tự đảm bảo công bằng. Cần kiểm tra cách sử dụng kết quả và duy trì đánh giá phù hợp của con người.

## 12. Tóm tắt kiến thức

- Thị giác máy tính phân tích ảnh và video để trích xuất thông tin hữu ích.
- Con người dùng kinh nghiệm và bối cảnh; máy cần dữ liệu, thuật toán và mô hình.
- Nhận diện, phân loại, phát hiện và phân tích là các nhiệm vụ cơ bản, có thể kết hợp.
- Ứng dụng trải rộng từ ô tô, sản xuất, nhân sự, bảo hiểm, y tế đến nông nghiệp, logistics và bán lẻ.
- Tự động hóa có thể cải thiện tốc độ, chi phí, khả năng mở rộng và trải nghiệm, nhưng kết quả phụ thuộc điều kiện và cần được kiểm tra.

## 13. Tài liệu tham khảo

- Introduction to Computer Vision and Image Processing (IBM)
- Computer Vision
- Image Processing
- Machine Learning

## 14. Bài học tiếp theo

Tiếp tục với [Ứng dụng thực tế trong công nghiệp](./02-ung-dung-thuc-te-trong-cong-nghiep.md) để xem các nhiệm vụ thị giác máy tính được đặt vào quy trình công nghiệp cụ thể như thế nào.
