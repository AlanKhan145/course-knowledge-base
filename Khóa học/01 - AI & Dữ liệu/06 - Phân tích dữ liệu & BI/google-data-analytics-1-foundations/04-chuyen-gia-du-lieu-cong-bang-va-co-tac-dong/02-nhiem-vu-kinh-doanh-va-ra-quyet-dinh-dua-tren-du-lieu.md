---
id: "gda-foundations--23"
title: "Nhiệm vụ kinh doanh và ra quyết định dựa trên dữ liệu"
description: "Giải thích nhiệm vụ kinh doanh, phân biệt issue, question và problem, rồi vận dụng dữ liệu để hỗ trợ lựa chọn có cân nhắc."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "nhiem-vu-kinh-doanh", "ra-quyet-dinh"]
objectives:
  - "Phân biệt issue, question, problem và business task trong bối cảnh kinh doanh."
  - "Giải thích cách dữ liệu hỗ trợ quyết định và những giới hạn khi diễn giải dữ liệu."
  - "Liệt kê các yêu cầu và trách nhiệm cốt lõi của nhà phân tích dữ liệu."
  - "Vận dụng quy trình đặt câu hỏi và đổi hướng tiếp cận khi phân tích gặp khó khăn."
prerequisites:
  - "Cơ hội việc làm của nhà phân tích dữ liệu"
assessment: true
---

# Nhiệm vụ kinh doanh và ra quyết định dựa trên dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn chuyển từ một chủ đề kinh doanh còn mơ hồ sang câu hỏi và nhiệm vụ có thể phân tích. Hiểu rõ cách dữ liệu hỗ trợ quyết định cũng giúp nhà phân tích trình bày kết quả công bằng, minh bạch và có ích.

## 1. Tổng quan
Nhà phân tích dữ liệu thường nhận được một yêu cầu bắt đầu bằng một chủ đề rộng hoặc một trở ngại chưa rõ nguyên nhân. Để tạo ra kết quả có ích, họ cần làm rõ câu hỏi kinh doanh, xác định vấn đề và thống nhất việc phân tích cần giải đáp điều gì. Dữ liệu giúp mọi người cân nhắc lựa chọn, nhưng bản thân dữ liệu không tự đưa ra quyết định. Bài này nằm trong Module 4, nối kiến thức về cơ hội nghề nghiệp với trách nhiệm phân tích công bằng và có tác động.

## 2. Mục tiêu học tập
- [ ] Phân biệt issue, question, problem và business task trong bối cảnh kinh doanh.
- [ ] Giải thích cách dữ liệu hỗ trợ quyết định và những giới hạn khi diễn giải dữ liệu.
- [ ] Liệt kê các yêu cầu và trách nhiệm cốt lõi của nhà phân tích dữ liệu.
- [ ] Vận dụng quy trình đặt câu hỏi và đổi hướng tiếp cận khi phân tích gặp khó khăn.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Cơ hội việc làm của nhà phân tích dữ liệu](./01-co-hoi-viec-lam-cua-nha-phan-tich-du-lieu.md) trước. Hãy nhớ rằng nhà phân tích làm việc với các bên liên quan để hiểu nhu cầu, đồng thời dùng quy trình phân tích để biến dữ liệu thành thông tin hỗ trợ hành động. Kết quả cần được truyền đạt cho người có thể sử dụng nó.

## 4. Thử đoán trước
1. Một cửa hàng nhận thấy khách thường bỏ giỏ hàng. Đây là chủ đề, câu hỏi hay vấn đề? Cần biết thêm gì để quyết định?
2. Nếu dữ liệu cho thấy một xu hướng, xu hướng đó có tự động chứng minh nguyên nhân không?
3. Khi cách phân tích hiện tại không trả lời được câu hỏi, bạn sẽ làm gì tiếp theo?

## 5. Kiến thức cốt lõi

### 5.1. Từ chủ đề đến câu hỏi và vấn đề
**Issue** (chủ đề cần điều tra) là lĩnh vực hoặc tình huống đang được quan tâm. **Question** (câu hỏi) là cách khám phá thông tin bằng việc đặt vấn đề cụ thể và tìm câu trả lời từ dữ liệu. **Problem** (vấn đề) là trở ngại hoặc tình huống phức tạp cần được giải quyết. Ba khái niệm liên quan nhưng không đồng nghĩa: một issue có thể dẫn đến nhiều câu hỏi; câu trả lời có thể giúp xác định problem cần xử lý.

**Business task** (nhiệm vụ kinh doanh) là câu hỏi hoặc vấn đề mà hoạt động phân tích dữ liệu được giao nhiệm vụ giải đáp cho doanh nghiệp. Nhiệm vụ này nối nhu cầu kinh doanh với công việc phân tích. Nếu nhiệm vụ chỉ nói “xem dữ liệu khách hàng”, phạm vi còn quá rộng. Nếu xác định rõ cần tìm yếu tố liên quan đến việc khách hủy đăng ký để đội chăm sóc cân nhắc biện pháp, nhà phân tích có thể bắt đầu xác định dữ liệu phù hợp.

### 5.2. Đặt nền tảng bằng câu hỏi và problem
Hai việc nền tảng trong các loại nhiệm vụ kinh doanh là đặt câu hỏi về vấn đề kinh doanh và xác định, giải quyết vấn đề thông qua phân tích dữ liệu. Câu hỏi tốt làm rõ điều cần biết. Problem tốt mô tả trở ngại cần thay đổi. Cần tránh đi thẳng từ yêu cầu chung sang truy vấn dữ liệu mà chưa kiểm tra hai điểm này.

Ví dụ, “doanh thu thấp” là một dấu hiệu có thể thuộc issue; câu hỏi có thể là “doanh thu thay đổi theo nhóm sản phẩm và thời gian như thế nào?”; problem chỉ rõ trở ngại cần giải quyết sau khi kiểm tra bối cảnh, chẳng hạn một nhóm sản phẩm giảm đơn hàng. Nhiệm vụ kinh doanh sau đó xác định điều mà phân tích phải làm sáng tỏ để hỗ trợ hành động.

### 5.3. Dữ liệu hỗ trợ quyết định
**Data-driven decision-making** (ra quyết định dựa trên dữ liệu) là việc sử dụng các sự thật được khám phá qua phân tích dữ liệu để định hướng chiến lược kinh doanh. Cách nghĩ đơn giản về quyết định là lựa chọn giữa các hệ quả: hệ quả có thể tốt, xấu hoặc kết hợp cả hai. Do đó, quyết định không chỉ là tìm một con số đẹp; người ra quyết định cần cân nhắc các lựa chọn và điều có thể xảy ra sau mỗi lựa chọn.

| Khái niệm | Câu hỏi kiểm tra | Vai trò trong công việc |
|---|---|---|
| Issue | Chủ đề nào cần điều tra? | Xác định phạm vi quan tâm ban đầu |
| Question | Cần biết điều gì? | Hướng dẫn tìm câu trả lời bằng dữ liệu |
| Problem | Trở ngại nào cần giải quyết? | Nêu tình huống cần thay đổi hoặc xử lý |
| Business task | Phân tích cần giải đáp điều gì cho doanh nghiệp? | Kết nối vấn đề với kết quả công việc |
| Quyết định | Chọn lựa chọn nào, với hệ quả nào? | Dùng kết quả phân tích để định hướng chiến lược |

### 5.4. Nhà phân tích cần làm gì?
Nhà phân tích dữ liệu cần có khả năng đặt đúng câu hỏi, lập kế hoạch thu thập và phân tích dữ liệu, trình bày dữ liệu bằng hình ảnh phù hợp để chia sẻ với mọi người, rồi đưa ra hoặc hỗ trợ quyết định sáng suốt dựa trên dữ liệu. Các bước này liên kết với nhau: một biểu đồ rõ ràng không cứu được câu hỏi sai, còn phân tích chính xác nhưng không được truyền đạt sẽ khó hỗ trợ hành động.

Trách nhiệm xuyên suốt là bảo đảm dữ liệu được thu thập, phân tích và trình bày công bằng, minh bạch với những người mà dữ liệu đại diện. Điều này có nghĩa là không che giấu giới hạn dữ liệu, không phóng đại kết quả và lưu ý ai có thể bị ảnh hưởng bởi quyết định.

### 5.5. Dữ liệu thay đổi và cần được diễn giải
Dữ liệu chỉ là dữ liệu; tự nó chưa có giá trị thực tiễn cho đến khi được phân tích trong một câu hỏi và bối cảnh cụ thể. Dữ liệu cũng có tính thay đổi: cách ghi nhận, tập hợp dữ liệu và tình hình thực tế có thể đổi theo thời gian. Một tập dữ liệu có thể được hiểu theo nhiều cách khác nhau, vì vậy cần nói rõ định nghĩa, phạm vi và giả định khi trình bày kết luận.

Kỹ năng phân tích đặc biệt hữu ích khi có nhiều điểm dữ liệu và việc làm rõ thông tin trở nên quá tải. Nhiều cột, dòng dữ liệu và kiểu dữ liệu khác nhau khiến việc tìm tín hiệu hữu ích khó hơn. Phân tích giúp sắp xếp, kiểm tra và tóm tắt dữ liệu để người dùng hiểu điều gì đang xảy ra. Nhiều dữ liệu không tự động đồng nghĩa với kết luận đáng tin cậy; chất lượng và mức phù hợp của dữ liệu vẫn quan trọng.

### 5.6. Khi hướng tiếp cận hiện tại không hiệu quả
Nếu hướng phân tích hiện tại không giúp trả lời câu hỏi, hãy thử hướng khác. Có thể đặt những câu hỏi khác nhau hoặc nhìn vấn đề từ một góc độ mới. Việc đổi hướng không có nghĩa là chọn kết quả mình muốn; đó là kiểm tra xem câu hỏi, phạm vi, dữ liệu hoặc cách phân nhóm có đang bỏ sót điều gì không. Ghi lại lý do đổi hướng để người khác hiểu cách đi đến kết quả.

## 6. Giải thích chi tiết
Một nhiệm vụ kinh doanh rõ ràng làm giảm nguy cơ tốn công vào một phân tích không liên quan đến quyết định thực tế. Trước khi xử lý dữ liệu, hãy xác nhận người yêu cầu cần đưa ra lựa chọn nào, ai sẽ dùng kết quả, thời gian và nhóm đối tượng nào được xét đến. Sau đó kiểm tra xem dữ liệu hiện có có thể trả lời câu hỏi đến mức nào.

> [!TIP] Mẹo
> Hãy thử viết nhiệm vụ bằng cấu trúc: “Chúng ta cần biết ___ để hỗ trợ ___ quyết định.” Nếu chưa điền được cả hai chỗ, hãy trao đổi thêm với bên liên quan trước khi phân tích.

Dữ liệu có thể hỗ trợ quyết định bằng cách làm rõ xu hướng, khác biệt hoặc mối liên hệ. Tuy nhiên, kết quả phân tích không tự quyết định thay cho doanh nghiệp. Người ra quyết định cần cân nhắc hệ quả, nguồn lực và những người bị ảnh hưởng. Một quyết định có thể đem lại lợi ích cho nhóm này nhưng gây bất lợi cho nhóm khác; vì vậy trách nhiệm công bằng và minh bạch không chỉ nằm ở bước cuối cùng khi trình bày.

> [!WARNING] Cảnh báo
> Đừng xem một mẫu hình trong dữ liệu là bằng chứng chắc chắn về nguyên nhân. Hãy kiểm tra cách thu thập, phạm vi, thời điểm, định nghĩa biến và những yếu tố có thể chưa được ghi nhận.

Dữ liệu “sống” theo nghĩa là nó có thể thay đổi khi hoạt động kinh doanh hoặc cách ghi nhận thay đổi. Một báo cáo cũ có thể không còn đại diện cho hiện tại. Cũng cần phân biệt dữ liệu quan sát được với diễn giải của nhà phân tích: hãy nêu điều dữ liệu cho thấy, điều chưa thể kết luận và câu hỏi cần điều tra tiếp. Khi dữ liệu nhiều hoặc lộn xộn, chia nhỏ câu hỏi và kiểm tra từng bước thường hữu ích hơn việc cố diễn giải mọi cột cùng lúc.

## 7. Ví dụ minh họa
**Giả sử…** một dịch vụ đăng ký thấy số khách rời bỏ có vẻ tăng. Quản lý muốn biết có nên thay đổi quy trình chăm sóc khách hàng hay không.

1. **Làm rõ issue:** chủ đề cần điều tra là tình trạng khách rời bỏ dịch vụ. Đây mới là phạm vi quan tâm, chưa phải nguyên nhân.
2. **Đặt question:** hỏi “Tỷ lệ hủy thay đổi theo thời gian và nhóm khách hàng như thế nào?” Câu hỏi này nêu điều có thể kiểm tra trong dữ liệu.
3. **Xác định problem và nhiệm vụ:** trở ngại là doanh nghiệp chưa hiểu nhóm hoặc giai đoạn nào có dấu hiệu hủy tăng. Business task là phân tích mẫu hủy theo thời gian và nhóm khách để hỗ trợ quản lý đánh giá phương án chăm sóc.
4. **Lập kế hoạch:** xác định định nghĩa “hủy”, khoảng thời gian cần xem, trường dữ liệu liên quan và cách kiểm tra chất lượng. Nếu dữ liệu thiếu nhóm khách hoặc ghi nhận không nhất quán, phải nêu giới hạn.
5. **Phân tích và trình bày:** so sánh các nhóm bằng bảng hoặc biểu đồ dễ đọc, giải thích mẫu hình quan sát được và không khẳng định nguyên nhân nếu dữ liệu chỉ cho thấy mối liên hệ.
6. **Hỗ trợ quyết định:** quản lý cân nhắc lựa chọn và hệ quả. Nhà phân tích trình bày sự thật, bất định và giới hạn một cách minh bạch; quyết định cuối cùng thuộc về người có trách nhiệm kinh doanh.

Nếu cách phân nhóm ban đầu không giải thích được điều quản lý cần biết, nhà phân tích có thể đặt câu hỏi mới, chẳng hạn kiểm tra giai đoạn sử dụng dịch vụ, rồi giải thích vì sao đổi góc nhìn. Việc này mở rộng điều tra có chủ đích, không phải tìm cách làm cho dữ liệu ủng hộ một kết luận định sẵn.

## 8. Thực hành
Một cửa hàng trực tuyến nêu yêu cầu: “Hãy xem dữ liệu để biết vì sao đơn hàng giảm.” Hãy viết một bản định hướng ngắn cho công việc phân tích.

- [ ] Gọi tên issue ban đầu.
- [ ] Viết một question có thể kiểm tra bằng dữ liệu.
- [ ] Mô tả problem cần làm rõ mà không giả định trước nguyên nhân.
- [ ] Viết business task theo hướng kết quả phân tích hỗ trợ quyết định nào.
- [ ] Nêu ít nhất hai việc cần kiểm tra trước khi trình bày kết luận.
- [ ] Nêu cách bạn sẽ đổi hướng nếu câu hỏi đầu tiên không tạo ra thông tin hữu ích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Issue là sự suy giảm đơn hàng. Một question khả thi: “Đơn hàng thay đổi theo thời gian, nhóm sản phẩm và kênh bán như thế nào?” Problem cần làm rõ là doanh nghiệp chưa biết sự giảm tập trung ở đâu và chưa có căn cứ để chọn biện pháp. Business task: phân tích thay đổi đơn hàng theo các nhóm liên quan để hỗ trợ đội kinh doanh quyết định nơi cần điều tra hoặc hành động tiếp.

Trước khi kết luận, cần xác nhận cách định nghĩa đơn hàng và khoảng thời gian so sánh; kiểm tra dữ liệu thiếu, cách ghi nhận và phạm vi nhóm sản phẩm hoặc kênh. Nếu cách phân nhóm đó không trả lời được câu hỏi, hãy xem xét một góc độ khác phù hợp với dữ liệu, đặt câu hỏi mới và ghi lại giới hạn. Không kết luận rằng một yếu tố gây giảm đơn chỉ dựa vào một mẫu hình.

</details>

## 9. Những lỗi thường gặp
- **Nhầm issue với problem** — issue là chủ đề cần điều tra; problem là trở ngại cụ thể cần giải quyết.
- **Nhầm question với business task** — question hỏi điều cần biết; business task xác định câu hỏi hoặc vấn đề mà phân tích phải giải đáp cho doanh nghiệp.
- **Nhầm dữ liệu với kết luận** — dữ liệu cần được phân tích và diễn giải trong bối cảnh; tự nó không quyết định hành động.
- **Nhầm nhiều dữ liệu với nhiều bằng chứng** — nhiều dòng dữ liệu hoặc cột có thể vẫn thiếu đại diện, không nhất quán hoặc không phù hợp với câu hỏi.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích issue, question, problem khác nhau thế nào bằng một tình huống kinh doanh.
2. Hãy viết một business task có nêu kết quả phân tích sẽ hỗ trợ quyết định nào.
3. Hãy giải thích vì sao dữ liệu cần được diễn giải và có thể được hiểu theo nhiều cách.
4. Khi hướng phân tích không hiệu quả, bạn sẽ đổi câu hỏi hoặc góc nhìn ra sao mà vẫn minh bạch?

## 11. Câu hỏi ôn tập

### Câu 1
Khái niệm nào mô tả một chủ đề hoặc đề tài cần điều tra?

A. Problem  
B. Issue  
C. Business task  
D. Quyết định  

**Đáp án:** B. **Giải thích:** Issue là chủ đề cần điều tra; A là trở ngại cần giải quyết, C là nhiệm vụ phân tích phục vụ doanh nghiệp, D là lựa chọn giữa các hệ quả.

### Câu 2
Một nhóm muốn dùng phân tích dữ liệu để biết câu hỏi kinh doanh nào cần được giải đáp. Mô tả nào phù hợp nhất với business task?

A. Một chủ đề rộng đang được quan tâm  
B. Một tập hợp mọi dữ liệu hiện có  
C. Câu hỏi hoặc vấn đề mà phân tích cần giải đáp cho doanh nghiệp  
D. Một biểu đồ đã trình bày xong  

**Đáp án:** C. **Giải thích:** Business task nêu câu hỏi hoặc vấn đề mà phân tích được giao giải đáp. A là issue; B chỉ là dữ liệu; D là một đầu ra có thể có, không phải nhiệm vụ.

### Câu 3
Cách hiểu nào đúng nhất về ra quyết định dựa trên dữ liệu?

A. Dùng sự thật khám phá qua phân tích để định hướng chiến lược kinh doanh  
B. Để dữ liệu tự chọn hành động mà không cần cân nhắc  
C. Chọn biểu đồ đẹp nhất rồi áp dụng kết luận  
D. Chỉ dựa vào trực giác vì dữ liệu luôn thay đổi  

**Đáp án:** A. **Giải thích:** Phân tích cung cấp sự thật để định hướng chiến lược; nó không tự quyết định như B, không chỉ là hình thức như C và không loại bỏ vai trò của dữ liệu như D.

### Câu 4
Trách nhiệm nào thuộc về nhà phân tích dữ liệu? (chọn nhiều)

A. Bảo đảm thu thập dữ liệu công bằng và minh bạch  
B. Trình bày dữ liệu công bằng, minh bạch với người được đại diện  
C. Khẳng định nguyên nhân ngay khi thấy một xu hướng  
D. Bỏ qua giới hạn dữ liệu để quyết định nhanh hơn  

**Đáp án:** A, B. **Giải thích:** Nhà phân tích cần bảo đảm tính công bằng, minh bạch trong thu thập, phân tích và trình bày. C và D khuyến khích diễn giải quá mức và che giấu giới hạn.

### Câu 5
Đúng hay sai: Chỉ cần có nhiều điểm dữ liệu thì kết luận phân tích chắc chắn đáng tin cậy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhiều dữ liệu khiến kỹ năng phân tích hữu ích để làm rõ thông tin, nhưng độ tin cậy còn phụ thuộc vào chất lượng, phạm vi, cách ghi nhận và mức phù hợp với câu hỏi.

### Câu 6
Một nhà phân tích thấy dữ liệu có xu hướng, nhưng câu hỏi ban đầu vẫn chưa được trả lời. Hành động nào phù hợp nhất?

A. Giữ nguyên kết luận vì xu hướng đã đủ  
B. Chọn góc nhìn làm kết quả rõ nhất, không cần giải thích  
C. Dừng phân tích và bỏ qua câu hỏi kinh doanh  
D. Đặt câu hỏi khác hoặc thử tiếp cận vấn đề từ góc độ mới  

**Đáp án:** D. **Giải thích:** Khi hướng hiện tại không hiệu quả, nên thử câu hỏi hoặc góc nhìn khác và ghi rõ lý do. A và B dễ dẫn đến kết luận thiên lệch; C không giải quyết nhiệm vụ.

### Câu 7
Vì sao dữ liệu cần được diễn giải thay vì xem là kết luận tự thân? Trả lời ngắn.

**Đáp án:** Dữ liệu chỉ trở nên hữu ích khi được phân tích theo câu hỏi và bối cảnh. Nó có thể thay đổi và được hiểu theo nhiều cách, nên cần nêu phạm vi, giả định và giới hạn.

## 12. Tóm tắt kiến thức
- Issue là chủ đề điều tra; question là câu hỏi tìm lời giải bằng dữ liệu; problem là trở ngại cần giải quyết.
- Business task xác định câu hỏi hoặc vấn đề mà phân tích cần giải đáp cho doanh nghiệp.
- Dữ liệu hỗ trợ định hướng chiến lược, còn người có trách nhiệm cần cân nhắc lựa chọn và hệ quả.
- Nhà phân tích đặt câu hỏi, lập kế hoạch thu thập và phân tích, trình bày trực quan, hỗ trợ quyết định sáng suốt.
- Dữ liệu thay đổi và cần diễn giải; nhà phân tích phải bảo đảm quá trình công bằng, minh bạch.
- Khi cách tiếp cận không hiệu quả, hãy thử câu hỏi hoặc góc nhìn khác và nói rõ giới hạn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Công bằng trong phân tích dữ liệu](./03-cong-bang-trong-phan-tich-du-lieu.md) để xem xét cách thực hành phân tích có thể ảnh hưởng đến những người được dữ liệu đại diện.
