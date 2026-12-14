---
id: "gai-ess--22"
title: "Quyền riêng tư và bảo mật khi dùng AI"
description: "Phân biệt quyền riêng tư với bảo mật và áp dụng cách xử lý dữ liệu an toàn trước, trong và sau khi dùng AI."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "quyen-rieng-tu", "bao-mat"]
objectives:
  - "Giải thích quyền riêng tư, bảo mật và các rủi ro dữ liệu khi dùng AI."
  - "Phân loại dữ liệu theo mức độ phù hợp để nhập vào công cụ AI."
  - "Vận dụng các bước kiểm tra trước, trong và sau khi dùng AI."
prerequisites:
  - "Năm loại tác hại của AI"
assessment: true
---

# Quyền riêng tư và bảo mật khi dùng AI
> [!SUMMARY] Tóm tắt nhanh
> Dùng AI hiệu quả cần đi cùng quyết định đúng về dữ liệu: thông tin nào được thu thập, lưu trữ, sử dụng và ai có thể truy cập. Bài này giúp bạn nhận diện dữ liệu nhạy cảm và giảm rủi ro trước, trong và sau khi dùng công cụ AI.

## 1. Tổng quan

AI có thể hữu ích hơn khi nhận được bối cảnh cụ thể, nhưng bối cảnh ấy đôi khi chứa thông tin cá nhân hoặc bí mật công việc. Một prompt về dự án, khách hàng hay đối tác có thể vô tình đưa dữ liệu ra khỏi phạm vi dự định. Quyền riêng tư và bảo mật có liên quan nhưng không đồng nghĩa: một khái niệm nói về quyền kiểm soát dữ liệu, khái niệm kia nói về cách bảo vệ dữ liệu khỏi truy cập trái phép. Trong Module 4, bài này nối tiếp việc nhận diện tác hại của AI và chuẩn bị cho việc xem xét sai lệch, giới hạn kiến thức cùng cách giảm thiểu rủi ro.

## 2. Mục tiêu học tập

- [ ] Giải thích quyền riêng tư, bảo mật và các rủi ro dữ liệu khi dùng AI.
- [ ] Phân loại dữ liệu theo mức độ phù hợp để nhập vào công cụ AI.
- [ ] Vận dụng các bước kiểm tra trước, trong và sau khi dùng AI.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Năm loại tác hại của AI](./03-nam-loai-tac-hai-cua-ai.md). Hai ý cần nhớ: tác hại có thể xuất hiện từ cách AI được dùng, và con người cần đánh giá rủi ro trước khi giao dữ liệu hoặc quyết định cho công cụ.

## 4. Thử đoán trước

1. Nếu một công cụ có biện pháp bảo mật tốt, điều đó có tự động cho bạn quyền nhập dữ liệu khách hàng vào không?
2. Thông tin nào trong một bản tóm tắt dự án có thể nhận diện khách hàng dù không ghi tên?
3. Bạn nên kiểm tra điều gì trước khi đưa tài liệu công việc vào AI?

## 5. Kiến thức cốt lõi

### 5.1. Quyền riêng tư là quyền kiểm soát dữ liệu

**Privacy** (quyền riêng tư) là quyền kiểm soát thông tin cá nhân, bao gồm cách dữ liệu được thu thập, lưu trữ và sử dụng. Khi cân nhắc một công cụ AI, hãy hỏi: công cụ lấy dữ liệu nào, giữ dữ liệu ra sao và dùng dữ liệu vào việc gì? Câu trả lời giúp bạn hiểu phạm vi kiểm soát của mình.

Dữ liệu AI có thể thu thập không chỉ là thông tin người dùng chủ động điền vào biểu mẫu. Nó có thể bao gồm:

- Thông tin cá nhân như họ tên, địa chỉ.
- Hồ sơ y tế như bệnh án và lịch sử khám chữa bệnh.
- Thông tin tài chính như số thẻ tín dụng và lịch sử giao dịch.
- Dữ liệu do người dùng cung cấp, chẳng hạn nội dung nhập vào khi sử dụng AI.

### 5.2. Bảo mật là hành động bảo vệ dữ liệu

**Security** (bảo mật) là hành động bảo vệ thông tin cá nhân khỏi bị truy cập trái phép. Một tổ chức có thể có quy tắc quyền riêng tư rõ ràng nhưng vẫn cần biện pháp kỹ thuật và quy trình để bảo vệ dữ liệu. Ngược lại, hệ thống được bảo vệ tốt cũng không tự quyết định thay bạn rằng việc thu thập hay sử dụng dữ liệu đó là phù hợp.

Giả sử bạn gửi một bản kế hoạch có tên khách hàng cho công cụ AI. Quyền riêng tư đặt câu hỏi liệu việc thu thập, lưu trữ và sử dụng tên đó có phù hợp với quyền kiểm soát và chính sách hay không. Bảo mật đặt câu hỏi liệu người không được phép có thể truy cập bản kế hoạch hay không. Đây là hai góc nhìn bổ sung cho nhau.

### 5.3. Rủi ro khi đưa dữ liệu công việc vào AI

Ở nơi làm việc, bạn có thể muốn nhập thông tin dự án, khách hàng hoặc đối tác để nhận kết quả sát yêu cầu hơn. Nhưng dữ liệu có thể bị rò rỉ, tức người không được phép truy cập; hoặc bị truy cập, lưu trữ hay chia sẻ ngoài ý muốn mà người dùng không biết. AI tạo sinh cũng có thể đem đến những rủi ro bảo mật mới. Vì vậy, trước khi triển khai AI, tổ chức nên áp dụng các biện pháp bảo mật nâng cao.

| Mức xử lý | Ví dụ giả định | Cách cân nhắc |
|---|---|---|
| Có thể nhập | Yêu cầu chung như “đề xuất dàn ý cho buổi họp nhóm”, không có dữ liệu nội bộ | Vẫn kiểm tra điều khoản và chính sách của công cụ |
| Cần ẩn danh hoặc bỏ | Bản nháp báo cáo có tên dự án, chức danh hiếm gặp hoặc chi tiết có thể nhận diện khách hàng | Thay thông tin nhận diện bằng mô tả chung; bỏ chi tiết không cần thiết |
| Không bao giờ nhập | Mật khẩu, số thẻ tín dụng, bệnh án hoặc thông tin bí mật chưa được phép chia sẻ | Không đưa vào công cụ AI; dùng quy trình được tổ chức cho phép |

Ví dụ trong bảng đều là giả định, không phải dữ liệu thật. Ẩn tên chưa chắc đã đủ: địa điểm, thời điểm và vai trò kết hợp với nhau đôi khi vẫn nhận diện được một người hoặc tổ chức.

### 5.4. Ba giai đoạn sử dụng có trách nhiệm

| Giai đoạn | Việc cần làm |
|---|---|
| Trước khi dùng | Đọc điều khoản sử dụng, chính sách bảo mật và rủi ro liên quan; xem công cụ minh bạch ra sao về việc thu thập dữ liệu; cân nhắc năng lực của nhóm bảo mật |
| Trong khi dùng | Không nhập thông tin cá nhân, dữ liệu nhạy cảm hoặc thông tin bí mật; chỉ cung cấp bối cảnh tối thiểu cần thiết |
| Theo dõi sau đó | Cập nhật về công cụ AI mới và chiến lược bảo mật; đọc báo chí công nghệ, ấn phẩm khoa học và ý kiến chuyên gia đáng tin cậy |

Theo tài liệu khóa học của Google, AI đáng tin cậy thường có nhóm bảo mật mạnh để bảo vệ quyền riêng tư người dùng. Đây là dấu hiệu cần xem xét, không phải bảo đảm tuyệt đối; hãy kiểm tra thông tin và quy định phù hợp với tổ chức của bạn.

## 6. Giải thích chi tiết

### Vì sao cần kiểm tra trước khi nhập?

Khi gửi nội dung vào AI, bạn không thể chỉ dựa vào ý định của mình để biết dữ liệu sẽ được xử lý thế nào. Điều khoản sử dụng và chính sách bảo mật giúp làm rõ cách thu thập, lưu trữ và sử dụng dữ liệu. Mức độ minh bạch cũng quan trọng: nếu bạn không hiểu công cụ xử lý dữ liệu ra sao, hãy tránh đưa nội dung nhạy cảm vào đó và hỏi bộ phận phụ trách trong tổ chức.

> [!TIP] Giảm dữ liệu
> Trước khi viết prompt, bỏ tên, địa chỉ, thông tin liên hệ và chi tiết nội bộ không cần thiết. Hãy mô tả vấn đề ở mức khái quát đủ để AI hỗ trợ.

### Vì sao không nên nhập bí mật?

Một thông tin có vẻ vô hại khi đứng riêng có thể trở nên nhạy cảm khi ghép với nội dung khác. Bản mô tả “khách hàng lớn ở quận X, vừa ký hợp đồng vào ngày Y” có thể tiết lộ danh tính dù không ghi tên. Mật khẩu, dữ liệu tài chính, hồ sơ y tế và bí mật dự án cần được xử lý theo quy định của tổ chức, không nên đưa vào công cụ AI thông thường.

> [!WARNING] Dừng trước khi gửi
> Nếu bạn không chắc mình có quyền chia sẻ dữ liệu hoặc không rõ công cụ lưu và dùng dữ liệu thế nào, đừng nhập dữ liệu đó. Hãy tìm hướng dẫn nội bộ hoặc thay bằng tình huống giả định đã loại bỏ yếu tố nhận diện.

### Theo dõi cũng là một phần của bảo vệ

Công cụ và chiến lược bảo mật thay đổi. Việc đọc các nguồn đáng tin như báo chí công nghệ, ấn phẩm khoa học và chuyên gia giúp bạn cập nhật rủi ro mới. Tổ chức cũng cần xem xét biện pháp bảo mật trước khi triển khai, thay vì chỉ nhắc nhân viên cẩn thận sau khi công cụ đã được đưa vào quy trình.

## 7. Ví dụ minh họa

Giả sử Linh làm ở một nhóm dịch vụ và muốn nhờ AI viết email cập nhật tiến độ. Bản nháp có tên khách hàng, địa chỉ, mốc bàn giao và chi tiết về một trở ngại chưa công bố.

1. **Nhận diện dữ liệu.** Linh thấy tên và địa chỉ là thông tin cá nhân; mốc bàn giao và trở ngại có thể là thông tin dự án bí mật. Nhập nguyên văn chỉ để email cụ thể hơn có thể tạo rủi ro.
2. **Kiểm tra quyền sử dụng.** Linh đọc điều khoản và chính sách bảo mật, xem công cụ nói rõ thế nào về thu thập và lưu trữ dữ liệu. Nếu chưa rõ, Linh hỏi hướng dẫn của tổ chức thay vì đoán.
3. **Giảm dữ liệu.** Linh loại tên, địa chỉ và chi tiết nhận diện, rồi chuyển nội dung thành tình huống giả định chung: cần một email lịch sự báo rằng tiến độ có thể thay đổi, không nêu khách hàng hay nguyên nhân bí mật.
4. **Đánh giá đầu ra.** Linh xem bản nháp có vô tình thêm thông tin không đúng hoặc tiết lộ chi tiết nào không. Linh chỉnh sửa trước khi dùng và chỉ gửi qua quy trình được phép.

Cách làm này không bảo đảm mọi rủi ro biến mất. Nó giảm lượng dữ liệu được chia sẻ và giúp Linh quyết định dựa trên chính sách, thay vì mặc định rằng AI sẽ giữ kín nội dung.

## 8. Thực hành

**Đề bài:** Giả sử bạn cần nhờ AI rút gọn một ghi chú họp có tên khách hàng, địa chỉ, doanh thu, mật khẩu truy cập và yêu cầu chung về việc làm rõ các đầu việc. Hãy lập kế hoạch xử lý trước khi dùng AI.

- [ ] Đánh dấu thông tin cá nhân, tài chính và bí mật.
- [ ] Chọn nội dung có thể bỏ hoặc thay bằng mô tả chung.
- [ ] Nêu điều cần kiểm tra trong điều khoản và chính sách bảo mật.
- [ ] Viết lại yêu cầu sao cho không chứa dữ liệu nhạy cảm.
- [ ] Chỉ ra việc cần làm nếu bạn chưa rõ công cụ lưu dữ liệu thế nào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Không nhập nguyên ghi chú. Bỏ tên và địa chỉ, không đưa doanh thu cụ thể hoặc mật khẩu; mật khẩu tuyệt đối không dùng làm đầu vào. Chỉ giữ yêu cầu chung như cần rút gọn danh sách đầu việc thành các gạch đầu dòng. Trước đó, kiểm tra điều khoản sử dụng, chính sách bảo mật và mức minh bạch về thu thập dữ liệu. Nếu chưa rõ hoặc chưa được tổ chức cho phép, hỏi bộ phận phụ trách và dùng quy trình đã được phê duyệt.

</details>

## 9. Những lỗi thường gặp

- **Nhầm quyền riêng tư với bảo mật** — quyền riêng tư liên quan đến kiểm soát việc thu thập, lưu trữ, sử dụng; bảo mật là bảo vệ khỏi truy cập trái phép.
- **Nhầm bỏ tên với ẩn danh hoàn toàn** — các chi tiết kết hợp vẫn có thể nhận diện người hoặc dự án; hãy bỏ cả thông tin gián tiếp không cần thiết.
- **Nhầm công cụ đáng tin với công cụ không có rủi ro** — nhóm bảo mật mạnh là dấu hiệu tích cực, không thay thế việc đọc chính sách và làm theo quy định.
- **Nhầm dữ liệu mình nhập là dữ liệu không đáng kể** — nội dung prompt cũng là dữ liệu người dùng cung cấp và cần được cân nhắc.

## 10. Giải thích bằng lời của bạn

1. Quyền riêng tư có nghĩa gì khi bạn dùng một công cụ AI?
2. Bảo mật bảo vệ dữ liệu khỏi điều gì?
3. Nêu một ví dụ dữ liệu không nên nhập và giải thích lý do.
4. Bạn sẽ kiểm tra, thay đổi thói quen nào trước, trong hoặc sau khi dùng AI?

## 11. Câu hỏi ôn tập

### Câu 1

Quyền riêng tư khi dùng AI chủ yếu nói về điều gì?

A. Tốc độ công cụ tạo câu trả lời  
B. Quyền kiểm soát cách thông tin cá nhân được thu thập, lưu trữ và sử dụng  
C. Khả năng AI tạo nhiều định dạng nội dung  
D. Số lượng người dùng công cụ  

**Đáp án:** B. **Giải thích:** Quyền riêng tư liên quan đến việc kiểm soát dữ liệu cá nhân. Tốc độ, định dạng và số người dùng không định nghĩa quyền riêng tư.

### Câu 2

Bảo mật có nghĩa là gì?

A. Bảo vệ thông tin khỏi truy cập trái phép  
B. Xóa mọi dữ liệu người dùng ngay khi nhập  
C. Cho phép mọi nhân viên xem cùng dữ liệu  
D. Dùng AI để xác minh mọi câu trả lời  

**Đáp án:** A. **Giải thích:** Bảo mật là hành động bảo vệ dữ liệu khỏi truy cập trái phép. Các lựa chọn còn lại không phải định nghĩa bảo mật.

### Câu 3

Giả sử một nhân viên muốn AI tóm tắt hồ sơ có tên, địa chỉ và lịch sử khám chữa bệnh. Cách xử lý phù hợp nhất là gì?

A. Gửi nguyên hồ sơ vì chỉ yêu cầu tóm tắt  
B. Chỉ bỏ địa chỉ nhưng giữ tên và bệnh án  
C. Không nhập hồ sơ; dùng quy trình được phép hoặc nội dung giả định đã loại bỏ dữ liệu nhạy cảm  
D. Gửi hồ sơ rồi xóa prompt khỏi thiết bị cá nhân  

**Đáp án:** C. **Giải thích:** Hồ sơ y tế và thông tin nhận diện nhạy cảm không nên nhập. Xóa khỏi thiết bị không giải quyết việc dữ liệu có thể đã được xử lý hay lưu trữ.

### Câu 4

Giả sử một nhóm chuẩn bị triển khai AI cho công việc. Việc nào nên thực hiện trước khi triển khai?

A. Chỉ chọn công cụ có nhiều định dạng đầu ra  
B. Cho mọi nhân viên thử với dữ liệu khách hàng  
C. Bỏ qua chính sách nếu công cụ dễ sử dụng  
D. Xem xét rủi ro và áp dụng biện pháp bảo mật nâng cao  

**Đáp án:** D. **Giải thích:** AI tạo sinh có thể đem lại rủi ro bảo mật mới, nên tổ chức cần chuẩn bị biện pháp bảo mật trước khi triển khai.

### Câu 5

Đúng hay sai: Giả sử bạn không ghi tên khách hàng nhưng prompt có địa điểm, thời điểm và vai trò rất đặc thù. Việc đó vẫn có thể làm lộ danh tính.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nhiều chi tiết gián tiếp có thể kết hợp để nhận diện một người hoặc tổ chức, dù tên đã bị bỏ.

### Câu 6

Những việc nào giúp bảo vệ quyền riêng tư và bảo mật khi dùng AI? (chọn nhiều)

A. Đọc điều khoản sử dụng và chính sách bảo mật  
B. Cân nhắc mức minh bạch về việc thu thập dữ liệu  
C. Nhập thông tin bí mật nếu cần câu trả lời chính xác hơn  
D. Theo dõi nguồn đáng tin về công cụ AI và chiến lược bảo mật  

**Đáp án:** A, B, D. **Giải thích:** Đọc chính sách, xem mức minh bạch và cập nhật thông tin đều giúp đưa ra quyết định tốt hơn. Không nên nhập thông tin bí mật chỉ để tăng độ cụ thể.

### Câu 7

Giả sử bạn cần nhờ AI hỗ trợ một email dự án nhưng chưa biết công cụ lưu dữ liệu ra sao. Hãy nêu cách xử lý và lý do. (Tự luận ngắn)

**Đáp án:** Tôi sẽ không nhập thông tin dự án, khách hàng hoặc dữ liệu bí mật cho đến khi kiểm tra điều khoản, chính sách bảo mật và hướng dẫn của tổ chức. Nếu vẫn chưa rõ, tôi sẽ dùng nội dung giả định đã bỏ thông tin nhận diện hoặc hỏi bộ phận phụ trách, vì dữ liệu có thể bị lưu trữ hay chia sẻ ngoài ý muốn.

## 12. Tóm tắt kiến thức

- Quyền riêng tư là quyền kiểm soát cách thông tin cá nhân được thu thập, lưu trữ và sử dụng.
- Bảo mật là hành động bảo vệ thông tin khỏi truy cập trái phép.
- Dữ liệu người dùng nhập vào AI cũng có thể chứa thông tin cá nhân, y tế, tài chính hoặc bí mật công việc.
- Trước khi dùng, hãy đọc điều khoản, chính sách bảo mật và đánh giá mức minh bạch về thu thập dữ liệu.
- Trong khi dùng, không nhập thông tin cá nhân, dữ liệu nhạy cảm hay bí mật; theo dõi nguồn đáng tin để cập nhật sau đó.

## 13. Tài liệu tham khảo

- Google AI Essentials (ghi chú tiếng Việt)
- Quyền riêng tư
- Bảo mật
- Ẩn danh hóa dữ liệu
- Chính sách bảo mật

## 14. Bài học tiếp theo

Tiếp tục với [Sai lệch (drift), giới hạn kiến thức và cách giảm thiểu rủi ro](./05-sai-lech-gioi-han-kien-thuc-va-cach-giam-thieu.md) để tìm hiểu cách rủi ro còn có thể xuất hiện khi chất lượng và bối cảnh của AI thay đổi.
