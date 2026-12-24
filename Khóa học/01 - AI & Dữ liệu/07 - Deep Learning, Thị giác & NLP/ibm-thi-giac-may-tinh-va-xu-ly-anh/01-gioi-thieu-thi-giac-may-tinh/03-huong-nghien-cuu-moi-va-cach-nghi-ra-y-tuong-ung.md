---
id: "ibm-cv--03"
title: "Hướng nghiên cứu mới và cách nghĩ ra ý tưởng ứng dụng"
description: "Giải thích một số hướng nghiên cứu thị giác máy tính và vận dụng cách bắt đầu từ vấn đề để đề xuất ý tưởng ứng dụng phù hợp."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "nhan-dien-doi-tuong", "ung-dung", "y-tuong"]
objectives:
  - "Giải thích vai trò của nhận diện đối tượng, dịch chuyển ảnh và chuyển động giữa người trong các hướng nghiên cứu được nêu."
  - "So sánh cách bắt đầu từ công nghệ với cách bắt đầu từ vấn đề thực tế."
  - "Liệt kê cơ hội ứng dụng thị giác máy tính trong các ngành và đời sống cá nhân."
  - "Vận dụng quy trình xác định vấn đề, người dùng và đầu ra để phác thảo một ý tưởng ứng dụng."
prerequisites:
  - "Ứng dụng thực tế trong công nghiệp"
assessment: true
---

# Hướng nghiên cứu mới và cách nghĩ ra ý tưởng ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Bài học giới thiệu các hướng nghiên cứu như nhận diện đối tượng, chuyển đổi ảnh và tái tạo chuyển động, rồi chỉ cách tìm ứng dụng từ một vấn đề cụ thể. Bắt đầu từ nhu cầu của người dùng giúp ta đặt mục tiêu rõ ràng và chọn đúng vai trò cho thị giác máy tính.

## 1. Tổng quan

Thị giác máy tính đang được nghiên cứu theo nhiều hướng: máy tìm đối tượng trong ảnh, biến đổi phong cách hình ảnh, hoặc chuyển chuyển động giữa người với người. Những kỹ thuật này có thể giải quyết nhu cầu trong xe tự lái, y tế, an ninh, sản xuất và sinh hoạt. Tuy nhiên, một ý tưởng ứng dụng tốt không bắt đầu bằng việc chọn một kỹ thuật thật hấp dẫn. Nó bắt đầu bằng việc xác định ai đang gặp khó khăn, trong hoàn cảnh nào, và kết quả nào sẽ giúp ích. Bài này nối phần ứng dụng công nghiệp với bước tiếp theo của khóa: ôn lại các ý chính về thị giác máy tính.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của nhận diện đối tượng, dịch chuyển ảnh và chuyển động giữa người trong các hướng nghiên cứu được nêu.
- [ ] So sánh cách bắt đầu từ công nghệ với cách bắt đầu từ vấn đề thực tế.
- [ ] Liệt kê cơ hội ứng dụng thị giác máy tính trong các ngành và đời sống cá nhân.
- [ ] Vận dụng quy trình xác định vấn đề, người dùng và đầu ra để phác thảo một ý tưởng ứng dụng.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ bài [Ứng dụng thực tế trong công nghiệp](./02-ung-dung-thuc-te-trong-cong-nghiep.md): camera cung cấp dữ liệu hình ảnh, còn hệ thống thị giác máy tính phân tích dữ liệu đó để hỗ trợ một nhiệm vụ. Một hệ thống hữu ích cần được đánh giá trong bối cảnh vận hành thực tế, chứ không chỉ dựa vào việc nó có thể xử lý ảnh.

Hai khái niệm cần nhớ là **đối tượng** (vật hoặc người cần tìm trong ảnh) và **đầu ra** (thông tin hệ thống trả về, chẳng hạn vị trí, nhãn hoặc cảnh báo). Phân biệt được chúng sẽ giúp mô tả bài toán chính xác hơn.

## 4. Thử đoán trước

1. Vì sao một chiếc xe tự lái cần phát hiện đối tượng liên tục qua video?
2. Ý tưởng “nhận diện món ăn” còn thiếu thông tin gì để trở thành một ứng dụng cụ thể?
3. Nếu muốn kiểm tra công nhân có đội mũ bảo hộ, ảnh đầu vào và kết quả đầu ra có thể là gì?

## 5. Kiến thức cốt lõi

### 5.1. Nhận diện đối tượng là nền tảng để hiểu ảnh

**Object detection** (nhận diện và định vị đối tượng) là nhiệm vụ tìm đối tượng nào xuất hiện và ở đâu trong ảnh. Đầu ra thường gồm nhãn như “người” hoặc “xe đạp” cùng vị trí của đối tượng. Một bộ phân loại ảnh có thể nói ảnh có xe đạp, nhưng chưa chắc chỉ ra xe nằm ở đâu; nhận diện đối tượng bổ sung thông tin vị trí.

Theo tài liệu khóa học, Facebook AI tập trung phát triển kỹ thuật nhận diện đối tượng. Nhận diện đúng và nhanh là bước đầu để hệ thống rút thông tin có ý nghĩa từ ảnh hoặc video. Nó có thể hỗ trợ các bước sau như theo dõi, đếm hoặc cảnh báo. Nhưng phát hiện được vật thể không đồng nghĩa với hiểu toàn bộ tình huống: hệ thống vẫn cần biết ngữ cảnh và xử lý các trường hợp khó như vật bị che khuất.

### 5.2. Video thời gian thực trong xe tự lái

Xe tự lái làm tăng nhu cầu nhận diện đối tượng trên video **thời gian thực** (xử lý liên tục đủ nhanh để thông tin còn hữu ích khi tình huống đang diễn ra). Xe cần phân tích dữ liệu camera để phát hiện chướng ngại vật, tránh va chạm và góp phần bảo đảm an toàn giao thông. Nếu một người đi bộ xuất hiện phía trước, chỉ nhận ra họ sau khi tình huống đã qua thì kết quả không còn giúp xe phản ứng kịp.

Vì vậy, bài toán có nhiều yêu cầu cùng lúc: nhận diện đúng, xử lý nhanh và hoạt động ổn định khi ánh sáng, thời tiết hay góc nhìn thay đổi. Hệ thống thị giác máy tính là một phần của hệ thống xe; quyết định an toàn không nên được hiểu là chỉ dựa vào một mô hình ảnh riêng lẻ.

### 5.3. Chuyển ảnh từ dạng này sang dạng khác

**Image-to-image translation** (chuyển đổi ảnh sang ảnh) là quá trình biến một hình ảnh từ dạng biểu diễn này sang dạng khác. Ví dụ, hệ thống có thể biến ảnh con ngựa thành ngựa vằn, hoặc chuyển phong cảnh mùa hè thành mùa đông. Theo tài liệu khóa học, một nhóm nghiên cứu tại Đại học UC Berkeley phát triển công nghệ theo hướng này.

Tùy ứng dụng, sự biến đổi có thể nhắm tới phong cách hình ảnh hoặc một miền biểu diễn khác. Cần phân biệt ảnh trông hợp lý với ảnh giữ đúng thông tin cần thiết. Nếu dùng để mô phỏng tuyết phủ, hệ thống có thể thay đổi màu và bề mặt; nếu dùng ảnh y tế, thay đổi sai cấu trúc có thể gây hiểu lầm nghiêm trọng.

### 5.4. Chuyển chuyển động giữa hai người

Dự án “Everybody Dance Now” minh họa mục tiêu chuyển chuyển động nhảy múa của một người sang người khác. Hệ thống nhận video người đang nhảy, phân tích chuyển động, rồi tái tạo chuyển động đó trên một người mới, chẳng hạn người không biết nhảy. Điểm chính là chuyển mẫu chuyển động, không phải yêu cầu người thứ hai tự thực hiện động tác.

Hướng này kết hợp phân tích tư thế theo thời gian với việc tạo hình ảnh đầu ra. Kết quả phụ thuộc vào chất lượng video và mức độ hệ thống xử lý được khác biệt về hình thể, trang phục, góc quay. Ứng dụng tạo nội dung cần cân nhắc quyền riêng tư và sự đồng ý của người xuất hiện.

### 5.5. Bắt đầu từ vấn đề thay vì chọn công nghệ trước

Một cách đặt ý tưởng chưa hiệu quả là: “Tôi muốn dùng thị giác máy tính để nhận diện món ăn.” Câu này nói về công nghệ và tác vụ, nhưng chưa cho biết ai cần nó, cần trong tình huống nào, hay nhận diện để làm gì.

Cách tiếp cận hiệu quả hơn là: “Người khiếm thị gặp khó khăn khi nhận biết thực phẩm trong siêu thị. Làm sao tôi có thể giúp họ bằng thị giác máy tính?” Câu hỏi đã nêu người dùng và vấn đề. Tiếp đó có thể thu hẹp phạm vi theo ngành nghề, địa điểm, loại thực phẩm và cách người dùng nhận kết quả. Thị giác máy tính chỉ nên được đưa vào khi hình ảnh thực sự giúp giải quyết một phần của khó khăn.

| Bắt đầu từ công nghệ | Bắt đầu từ vấn đề |
|---|---|
| Muốn nhận diện món ăn | Người khiếm thị cần phân biệt thực phẩm khi mua sắm |
| Chưa rõ người dùng và mục đích | Có nhóm người dùng và hoàn cảnh cụ thể |
| Dễ làm mô hình nhưng khó biết nó hữu ích ra sao | Có thể xác định đầu ra cần thiết và cách đánh giá |

### 5.6. Cơ hội theo ngành và trong đời sống

Trong **y tế**, huấn luyện bác sĩ phát hiện ung thư chính xác là nhiệm vụ khó và tốn thời gian. Thị giác máy tính có thể hỗ trợ chẩn đoán hình ảnh, tăng tốc quá trình đào tạo và hỗ trợ chuyên môn. Đây là hỗ trợ cho chuyên gia, không phải lý do để mặc định thay thế chẩn đoán của bác sĩ.

Trong **lái xe**, người lái không thể quan sát mọi thứ cùng lúc. Mất tập trung có thể gây tai nạn nghiêm trọng; tài xế đường dài còn có nguy cơ buồn ngủ và thiếu tỉnh táo. Hệ thống có thể giám sát mắt và tư thế lái, rồi cảnh báo sớm khi có dấu hiệu mất tập trung. Cảnh báo cần được thiết kế để không làm người lái phân tâm thêm.

Trong **an ninh và giám sát**, việc tìm nghi phạm có thể đòi hỏi xem hàng giờ cảnh quay. Hệ thống có thể nhận diện và lọc những cảnh có đối tượng đáng chú ý để người phụ trách xem xét. Ở sân bay, ảnh X-quang khó đọc và bỏ sót hàng hóa nguy hiểm có thể gây rủi ro an ninh; thị giác máy tính có thể hỗ trợ phát hiện vũ khí hoặc vật cấm. Kết quả tự động vẫn cần quy trình kiểm tra phù hợp.

Trong **sản xuất công nghiệp**, hàng ngàn sản phẩm có thể được làm ra mỗi ngày. Kiểm tra thủ công tốn nhân lực và khó duy trì tính đồng đều. Hệ thống có thể phát hiện lỗi tự động và giám sát dây chuyền theo thời gian thực.

Trong **an toàn lao động và bảo hiểm**, camera công trình có thể phát hiện người không đội mũ bảo hộ hoặc không mặc áo phản quang. Với tai nạn ô tô, đánh giá thiệt hại cần kiến thức về hãng, đời xe và phụ tùng; thị giác máy tính có thể nhận diện mức độ hư hỏng để hỗ trợ ước tính chi phí sửa chữa.

Ý tưởng cũng có thể đến từ công việc, gia đình và rắc rối nhỏ hằng ngày. Chẳng hạn, người dùng hay làm mất hóa đơn nên không đổi hàng được; người làm vườn không biết cây nào đang mọc hoặc muốn theo dõi cây phát triển qua thời gian; gia đình gặp vấn đề với chuột trong nhà; hoặc gấu mèo phá thùng rác, như tình huống được nêu ở Toronto, Canada. Mỗi vấn đề cần xem ảnh có giúp nhận biết, theo dõi hay cảnh báo hay không.

Sơ đồ sau tóm tắt cách biến một quan sát thành ý tưởng có thể khảo sát:

```mermaid
flowchart TD
    A["Quan sát khó khăn"] --> B["Xác định người dùng"]
    B --> C["Mô tả hoàn cảnh"]
    C --> D["Chọn thông tin ảnh cần nhận"]
    D --> E["Đề xuất đầu ra hữu ích"]
    E --> F["Kiểm tra giới hạn và rủi ro"]
```

## 6. Giải thích chi tiết

Một ý tưởng ứng dụng nên được mô tả qua sáu câu hỏi: ai gặp vấn đề, vấn đề xuất hiện ở đâu và khi nào, hình ảnh nào có sẵn, hệ thống cần nhận ra điều gì, cần trả kết quả ra sao, và ai sẽ hành động dựa trên kết quả. Ví dụ “phát hiện lỗi sản phẩm” chưa đủ: lỗi nào, quan sát từ góc nào, và sản phẩm lỗi sẽ bị giữ lại hay chỉ được đánh dấu để kiểm tra?

Đầu ra cũng cần phù hợp với hành động. Người khiếm thị có thể cần thông báo bằng giọng nói hoặc phản hồi dễ tiếp cận thay vì chỉ nhìn khung chữ trên màn hình. Nhân viên kiểm tra chất lượng có thể cần vị trí lỗi được đánh dấu để kiểm tra lại. Một nhãn dự đoán đơn lẻ đôi khi không đủ.

> [!TIP] Thu hẹp phạm vi
> Chọn một nhóm người dùng, một tình huống và một kết quả mong muốn trước. Sau đó mới quyết định cần phân loại ảnh, nhận diện đối tượng hay theo dõi thay đổi theo thời gian.

> [!WARNING] Cảnh báo giới hạn
> Nhận diện sai có thể gây hậu quả khác nhau tùy lĩnh vực. Cảnh báo an toàn, hỗ trợ y tế và kiểm tra an ninh cần quy trình xem xét của con người, dữ liệu phù hợp và cách xử lý khi hệ thống không chắc chắn.

> [!NOTE] Tách vấn đề
> Không phải khó khăn nào cũng cần thị giác máy tính. Nếu thông tin đã có trong hóa đơn điện tử hoặc biểu mẫu, đọc ảnh có thể không phải giải pháp tốt nhất. Hãy kiểm tra xem dữ liệu hình ảnh có thực sự mang lại thông tin cần thiết không.

## 7. Ví dụ minh họa

Giả sử một cửa hàng nhỏ thường khó tìm hóa đơn khi khách muốn đổi hàng. Ta thử biến khó khăn này thành một ý tưởng có phạm vi rõ.

1. **Xác định người gặp vấn đề:** khách hàng và nhân viên quầy đều mất thời gian tìm hóa đơn.
2. **Mô tả hoàn cảnh:** khách đưa hóa đơn giấy bị nhàu hoặc ảnh chụp hóa đơn trên điện thoại.
3. **Kiểm tra vai trò của ảnh:** hệ thống có thể đọc ngày mua và mã sản phẩm từ ảnh. Nếu cửa hàng đã có hóa đơn điện tử có thể tìm bằng mã giao dịch, ảnh có thể không cần thiết.
4. **Chọn đầu ra:** trích xuất thông tin để nhân viên xác nhận giao dịch, thay vì tự động quyết định có cho đổi hàng hay không.
5. **Nêu giới hạn:** ảnh mờ, hóa đơn rách hoặc ký tự khó đọc có thể dẫn đến sai; trường hợp không chắc cần chuyển cho nhân viên.

Ý tưởng lúc này không còn là “dùng AI đọc giấy” chung chung. Nó là hỗ trợ tra cứu thông tin trên hóa đơn trong quy trình đổi hàng. Ta có thể khảo sát xem dữ liệu nào xuất hiện ổn định trên hóa đơn và nhân viên cần xác nhận những gì trước khi thiết kế hệ thống.

## 8. Thực hành

Chọn một vấn đề trong công việc, gia đình hoặc sinh hoạt cá nhân. Có thể chọn mất hóa đơn, nhận biết cây trong vườn, theo dõi cây lớn lên, chuột trong nhà hoặc gấu mèo phá thùng rác. Viết một ý tưởng ứng dụng bằng cách điền các mục sau:

- [ ] Nêu người gặp vấn đề và tình huống cụ thể.
- [ ] Mô tả ảnh hoặc video có thể thu thập.
- [ ] Ghi rõ hệ thống cần nhận biết hoặc theo dõi điều gì.
- [ ] Chọn đầu ra giúp người dùng hành động.
- [ ] Nêu một giới hạn hoặc trường hợp cần con người kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ minh họa: người làm vườn không biết cây trong luống nào đang phát triển chậm. Có thể chụp ảnh từng luống theo lịch chăm sóc, nhận diện vị trí cây và so sánh dấu hiệu như kích thước tán lá qua các ảnh. Đầu ra là danh sách luống cần kiểm tra, không phải kết luận chắc chắn cây mắc bệnh. Góc chụp và ánh sáng khác nhau có thể làm so sánh sai, nên người làm vườn cần kiểm tra thực tế.

</details>

## 9. Những lỗi thường gặp

- **Nhầm nhận diện đối tượng với phân loại ảnh** — phân loại có thể gán nhãn cho cả ảnh; nhận diện đối tượng còn chỉ ra vị trí từng đối tượng.
- **Nhầm xử lý thời gian thực với chỉ cần có kết quả** — trong xe tự lái, kết quả đến quá muộn có thể không còn giúp tránh chướng ngại vật.
- **Nhầm ý tưởng công nghệ với ý tưởng ứng dụng** — “dùng AI nhận diện món ăn” chưa nêu người dùng, hoàn cảnh và mục đích.
- **Nhầm dự đoán với quyết định cuối cùng** — hệ thống có thể hỗ trợ bác sĩ, nhân viên an ninh hoặc người kiểm tra, nhưng quyết định cần quy trình phù hợp.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Nhận diện đối tượng cung cấp những thông tin nào về một ảnh?
2. Vì sao xe tự lái cần xử lý video kịp thời?
3. Hãy mô tả một ví dụ chuyển đổi ảnh và một ví dụ chuyển chuyển động giữa người.
4. Nêu một vấn đề bạn quan sát được và giải thích vì sao hình ảnh có thể giúp giải quyết vấn đề đó.

## 11. Câu hỏi ôn tập

### Câu 1

Nhận diện đối tượng trong ảnh thường bổ sung loại thông tin nào ngoài nhãn đối tượng?

A. Vị trí của đối tượng trong ảnh  
B. Lịch sử hoạt động của máy ảnh  
C. Tên người chụp ảnh  
D. Nội dung âm thanh đi kèm  

**Đáp án:** A. **Giải thích:** Nhận diện đối tượng thường xác định cả nhãn và vị trí. Ba lựa chọn còn lại không phải thông tin không gian được suy ra từ nhiệm vụ này.

### Câu 2

Vì sao xe tự lái cần nhận diện đối tượng trên video thời gian thực?

A. Để lưu mọi khung hình mà không cần phân tích  
B. Để phát hiện chướng ngại vật kịp thời và hỗ trợ tránh va chạm  
C. Để thay đổi màu sắc cảnh đường cho dễ nhìn  
D. Để bỏ qua dữ liệu từ camera khi trời tối  

**Đáp án:** B. **Giải thích:** Xe cần thông tin kịp thời để phản ứng với chướng ngại vật và hỗ trợ an toàn. Các lựa chọn khác không đáp ứng mục tiêu đó.

### Câu 3

Đâu là mô tả đúng về chuyển đổi ảnh sang ảnh?

A. Gắn một nhãn duy nhất vào cả video  
B. Đếm số khung hình có trong một thư mục  
C. Biến ảnh từ một dạng biểu diễn sang dạng khác, như mùa hè thành mùa đông  
D. Chuyển âm thanh thành văn bản mà không dùng ảnh  

**Đáp án:** C. **Giải thích:** Chuyển đổi ảnh sang ảnh tạo một ảnh đầu ra theo dạng khác. Các lựa chọn kia mô tả tác vụ khác hoặc không xử lý ảnh theo cách này.

### Câu 4

Một nhóm muốn hỗ trợ người khiếm thị nhận biết thực phẩm trong siêu thị. Họ cần cân nhắc gì? (chọn nhiều)

A. Chỉ cần chọn mô hình phổ biến mà không cần khảo sát người dùng  
B. Xác định thực phẩm cần nhận biết và cách người dùng nhận kết quả  
C. Bảo đảm hệ thống luôn tự quyết định thay người dùng  
D. Xem xét hoàn cảnh sử dụng và trường hợp hệ thống nhận diện không chắc chắn  

**Đáp án:** B, D. **Giải thích:** Cần xác định đầu ra hữu ích trong hoàn cảnh thực tế và cách xử lý sự không chắc chắn. Chọn mô hình trước khi hiểu nhu cầu hoặc để hệ thống tự quyết định mọi việc đều không phù hợp.

### Câu 5

Đúng hay sai: “Everybody Dance Now” phân tích chuyển động của một người đang nhảy rồi tái tạo chuyển động đó trên một người mới.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là mục tiêu được mô tả cho dự án; hệ thống chuyển mẫu chuyển động sang người khác.

### Câu 6

Trong kiểm tra sản phẩm, thị giác máy tính có thể hỗ trợ điều gì?

A. Bỏ qua việc theo dõi dây chuyền vì sản phẩm được làm hàng loạt  
B. Tự đặt tiêu chuẩn chất lượng mà không cần định nghĩa lỗi  
C. Thay đổi thiết kế sản phẩm sau khi chụp ảnh  
D. Phát hiện lỗi tự động và giám sát sản xuất theo thời gian thực  

**Đáp án:** D. **Giải thích:** Phát hiện lỗi và giám sát dây chuyền là các ứng dụng được nêu. Hệ thống vẫn cần tiêu chí kiểm tra đã xác định.

### Câu 7

Vì sao nên bắt đầu nghĩ ý tưởng ứng dụng từ một vấn đề cụ thể thay vì chỉ nói “muốn dùng thị giác máy tính”?

**Đáp án:** Bắt đầu từ vấn đề giúp xác định ai cần hỗ trợ, trong tình huống nào và kết quả nào hữu ích. Từ đó ta mới biết hình ảnh có vai trò gì và nên chọn tác vụ thị giác máy tính nào.

## 12. Tóm tắt kiến thức

- Nhận diện đối tượng tìm nhãn và vị trí; trong xe tự lái, thông tin video cần đến đủ kịp thời để hỗ trợ phát hiện chướng ngại vật.
- Chuyển đổi ảnh sang ảnh biến đổi hình ảnh giữa các dạng; chuyển động giữa người phân tích rồi tái tạo chuyển động trên người mới.
- Ý tưởng ứng dụng nên bắt đầu từ người dùng và khó khăn cụ thể, rồi mới chọn tác vụ thị giác máy tính.
- Y tế, lái xe, an ninh, sản xuất, an toàn lao động, bảo hiểm và sinh hoạt đều có vấn đề có thể khảo sát.
- Đầu ra cần phù hợp với hành động; trường hợp rủi ro hoặc không chắc chắn cần được xử lý cẩn trọng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM)
- Object Detection
- Image-to-Image Translation
- Everybody Dance Now
- Human-Centered Design

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Giới thiệu thị giác máy tính](./04-on-tap-gioi-thieu-thi-giac-may-tinh.md) để củng cố các khái niệm và ứng dụng trước khi chuyển sang xử lý ảnh bằng công cụ.
