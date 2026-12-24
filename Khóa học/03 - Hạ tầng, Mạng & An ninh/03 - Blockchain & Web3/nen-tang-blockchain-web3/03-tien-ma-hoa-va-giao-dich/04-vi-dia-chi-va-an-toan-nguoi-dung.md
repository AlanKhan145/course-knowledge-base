---
id: "blockchain--13"
title: "Ví, địa chỉ và an toàn người dùng"
description: "Giải thích cách ví, địa chỉ và quyền ký hoạt động, đồng thời vận dụng các bước bảo vệ tài sản và nhận diện rủi ro phổ biến."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "vi-dien-tu", "an-toan"]
objectives:
  - "Giải thích sự khác nhau giữa ví và tài sản được ghi nhận trên chuỗi."
  - "So sánh ví nóng, ví lạnh, ví lưu ký và ví tự lưu ký."
  - "Vận dụng quy trình kiểm tra mạng, địa chỉ và quyền phê duyệt trước khi ký."
  - "Liệt kê cách sao lưu, khôi phục ví và nhận diện dấu hiệu lừa đảo."
prerequisites:
  - "Vòng đời giao dịch trên blockchain"
assessment: true
---

# Ví, địa chỉ và an toàn người dùng
> [!SUMMARY] Tóm tắt nhanh
> Ví giúp người dùng quản lý khóa và tạo chữ ký để sử dụng tài sản được ghi nhận trên blockchain. Hiểu cách kiểm tra địa chỉ, mạng và quyền phê duyệt giúp giảm nguy cơ gửi nhầm, mất quyền kiểm soát hoặc bị lừa ký giao dịch.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở bài [Vòng đời giao dịch trên blockchain](./03-vong-doi-giao-dich-tren-blockchain.md), bạn đã theo dõi một giao dịch từ lúc tạo đến khi được mạng xác nhận. Bài này tập trung vào phần người dùng trực tiếp quản lý: ví, địa chỉ và thao tác ký. Ví không phải chiếc hộp chứa đồng tiền như ví vật lý; tài sản được ghi nhận trong trạng thái của blockchain, còn ví giữ hoặc sử dụng thông tin mật mã để chứng minh quyền kiểm soát. Vì giao dịch thường khó đảo ngược, thói quen kiểm tra trước khi ký quan trọng ngang với việc bảo vệ khóa.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa ví và tài sản được ghi nhận trên chuỗi.
- [ ] So sánh ví nóng, ví lạnh, ví lưu ký và ví tự lưu ký.
- [ ] Vận dụng quy trình kiểm tra mạng, địa chỉ và quyền phê duyệt trước khi ký.
- [ ] Liệt kê cách sao lưu, khôi phục ví và nhận diện dấu hiệu lừa đảo.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Vòng đời giao dịch trên blockchain](./03-vong-doi-giao-dich-tren-blockchain.md). Hai ý cần nhớ: khóa riêng tạo chữ ký chứng minh quyền kiểm soát; giao dịch đã phát tán và được xác nhận thường không thể đơn giản thu hồi. Địa chỉ công khai có thể chia sẻ để nhận tài sản, nhưng khóa riêng và cụm từ khôi phục phải được giữ kín.

## 4. Thử đoán trước
1. Nếu xóa ứng dụng ví khỏi điện thoại, tài sản trên blockchain có bị xóa theo không?
2. Vì sao cùng một địa chỉ nhìn có vẻ hợp lệ vẫn có thể dẫn đến gửi nhầm?
3. Khi một trang yêu cầu “approve” để nhận quà miễn phí, bạn cần kiểm tra điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Ví quản lý khóa, không chứa tài sản
**Wallet** (ví) là phần mềm hoặc thiết bị giúp tạo, lưu trữ hoặc sử dụng khóa mật mã, xem dữ liệu trên mạng và ký thông điệp hay giao dịch. Số dư token được mạng ghi nhận theo địa chỉ hoặc tài khoản; ví đọc trạng thái đó và giúp người dùng hành động. Xóa ứng dụng không tự xóa tài sản, nhưng nếu mất khóa và không có bản sao khôi phục, người dùng có thể mất khả năng truy cập.

**Address** (địa chỉ) là định danh công khai dùng để nhận tài sản hoặc tương tác trên một mạng. Địa chỉ thường được suy ra từ khóa công khai hoặc cấu trúc tài khoản theo quy tắc của mạng. Địa chỉ có thể chia sẻ; nó không phải mật khẩu. **Private key** (khóa riêng) là bí mật cho phép ký, còn cụm từ khôi phục là cách biểu diễn hoặc tái tạo tập khóa trong một số chuẩn ví. Ai có quyền kiểm soát khóa có thể có quyền kiểm soát tài sản tương ứng.

```mermaid
flowchart LR
A["Người dùng"] --> B["Ví quản lý khóa"]
B --> C["Tạo chữ ký"]
C --> D["Mạng xác minh"]
D --> E["Cập nhật trạng thái tài sản"]
```

### 5.2. Ví nóng và ví lạnh
**Hot wallet** (ví nóng) là ví có khóa được sử dụng trên thiết bị kết nối Internet, như điện thoại hoặc máy tính. Ví nóng thuận tiện cho thao tác thường xuyên nhưng thiết bị, phần mềm độc hại, trang web giả và thao tác lừa ký có thể làm tăng rủi ro.

**Cold wallet** (ví lạnh) giữ khóa tách khỏi môi trường trực tuyến trong phần lớn thời gian. Ví phần cứng là một ví dụ thường gặp; thiết bị ký giao dịch nhưng khóa không cần rời thiết bị. Ví lạnh giảm một số nguy cơ trực tuyến, nhưng không tự ngăn người dùng xác nhận sai nội dung, mất thiết bị, làm lộ cụm từ khôi phục hoặc dùng thiết bị giả mạo. “Lạnh” mô tả cách giữ khóa, không bảo đảm an toàn tuyệt đối.

### 5.3. Lưu ký và tự lưu ký
**Custodial wallet** (ví lưu ký) do một bên thứ ba kiểm soát khóa hoặc thay mặt người dùng quản lý quyền truy cập. Người dùng thường đăng nhập tài khoản dịch vụ; việc khôi phục có thể dựa vào quy trình của đơn vị đó. Đổi lại, người dùng phụ thuộc vào tính sẵn sàng, chính sách, bảo mật và khả năng thanh toán của bên lưu ký.

**Self-custody** (tự lưu ký) nghĩa là người dùng trực tiếp kiểm soát khóa hoặc cụm từ khôi phục. Người dùng tự quyết định giao dịch và không cần bên lưu ký phê duyệt, nhưng cũng tự chịu trách nhiệm sao lưu và tránh ký nhầm. Đây là khác biệt về quyền kiểm soát, không phải phân loại theo việc ví nằm trên điện thoại hay thiết bị phần cứng.

| Cách phân loại | Câu hỏi chính | Điểm thuận tiện | Trách nhiệm hoặc rủi ro |
|---|---|---|---|
| Ví nóng | Khóa có được dùng trong môi trường trực tuyến không? | Dễ thao tác thường xuyên | Thiết bị và tương tác trực tuyến có thể bị tấn công |
| Ví lạnh | Khóa có được tách khỏi môi trường trực tuyến phần lớn thời gian không? | Giảm một số nguy cơ trực tuyến | Cần bảo vệ thiết bị và bản sao khôi phục |
| Ví lưu ký | Ai kiểm soát khóa hoặc quyền truy cập? | Có thể có hỗ trợ khôi phục tài khoản | Phụ thuộc bên thứ ba và quy trình của họ |
| Ví tự lưu ký | Người dùng có trực tiếp kiểm soát khóa không? | Tự chủ khi ký giao dịch | Tự chịu trách nhiệm với khóa, sao lưu và thao tác |

Hai cặp phân loại này độc lập. Một ví tự lưu ký có thể là nóng hoặc lạnh. Một dịch vụ lưu ký có thể cung cấp giao diện trên thiết bị trực tuyến nhưng người dùng không trực tiếp nắm khóa.

### 5.4. Mạng, địa chỉ và nội dung cần kiểm tra
**Network** (mạng) là blockchain hoặc môi trường mà giao dịch được gửi tới. Một ứng dụng có thể hiển thị nhiều mạng; địa chỉ hoặc tài sản trên mạng này không mặc nhiên tương đương với mạng khác. Trước khi gửi, kiểm tra tên mạng ở cả ví và nơi nhận, loại tài sản, địa chỉ nhận, số lượng và khoản phí. Khi nhận, xác nhận người gửi chọn đúng mạng mà bạn có thể truy cập.

Địa chỉ dài khó đọc nên người dùng hay sao chép-dán. Phần mềm độc hại có thể thay địa chỉ trong bộ nhớ tạm; kẻ lừa đảo cũng có thể gửi địa chỉ gần giống. Hãy so khớp địa chỉ sau khi dán, đặc biệt phần đầu và cuối, và đối chiếu qua kênh tin cậy nếu số tiền đáng kể. Đừng chỉ dựa vào tên hiển thị trong một trang web.

### 5.5. Quyền phê duyệt và chữ ký
**Approval** (quyền phê duyệt) thường cho phép một hợp đồng thông minh sử dụng một token thay mặt địa chỉ của bạn, trong phạm vi và điều kiện được ghi trong giao dịch. Phê duyệt không giống với gửi token ngay lập tức, nhưng quyền quá rộng hoặc cấp cho hợp đồng độc hại có thể khiến tài sản bị chuyển về sau. Đọc tài sản nào, bên nhận quyền nào, giới hạn bao nhiêu và mục đích gì. Chỉ ký nếu bạn hiểu hành động đó và tin cậy ứng dụng, hợp đồng.

Chữ ký không phải lúc nào cũng là giao dịch chuyển tiền đơn giản. Nó có thể đăng nhập, xác nhận thông điệp, tạo lệnh hoặc cấp quyền. Hãy đọc nội dung trên ví và kiểm tra miền ứng dụng độc lập; đừng cho rằng mọi cửa sổ ký đều vô hại vì không thấy phí.

## 6. Giải thích chi tiết
Tự lưu ký đem lại quyền chủ động nhưng chuyển trách nhiệm vận hành sang người dùng. Cụm từ khôi phục thường có thể tái tạo nhiều khóa của ví. Ai nhìn thấy hoặc chụp được cụm từ có thể nhập nó vào ví khác; vì vậy, không gửi qua chat, email, biểu mẫu hỗ trợ hay ảnh chụp màn hình. Không có bộ phận hỗ trợ đáng tin cậy nào cần cụm từ đó để “xác minh” tài khoản.

Sao lưu cần chống cả mất mát lẫn lộ lọt. Ghi lại đúng thứ tự và chính tả theo hướng dẫn của ví, kiểm tra khả năng khôi phục theo quy trình an toàn của nhà cung cấp, rồi cất bản sao ở nơi riêng tư, bền vững và hạn chế người tiếp cận. Không lưu duy nhất trên thiết bị có thể hỏng hoặc bị xâm nhập. Nếu dùng nhiều bản sao, mỗi bản làm tăng số nơi có thể bị lộ. Với ví lưu ký, bật các biện pháp bảo vệ tài khoản mà dịch vụ cung cấp và hiểu cách khôi phục, nhưng nhớ rằng tài khoản dịch vụ không đồng nghĩa với quyền kiểm soát khóa.

> [!TIP] Kiểm tra trước ký
> Dừng lại và đọc lại mạng, địa chỉ, tài sản, số lượng, phí cùng nội dung quyền được yêu cầu. Nếu thông tin không khớp mục đích, hủy thao tác và tự mở lại ứng dụng qua dấu trang hoặc địa chỉ đã xác minh.

> [!WARNING] Cụm từ khôi phục
> Không nhập cụm từ vào trang web, biểu mẫu nhận thưởng hoặc cửa sổ hỗ trợ. Chỉ khôi phục trong phần mềm ví đáng tin cậy mà bạn chủ động mở và xác minh.

Dấu hiệu lừa đảo thường gồm lời hứa thưởng gấp, thúc ép “xác minh ví”, yêu cầu gửi tài sản để mở khóa khoản nhận, đường dẫn giả mạo, tài khoản hỗ trợ chủ động nhắn riêng, hoặc yêu cầu ký nội dung không liên quan. Kẻ lừa đảo có thể mạo danh dự án hoặc dùng giao diện rất giống thật. Một giao dịch không thể bị đảo ngược chỉ vì người nhận hứa sẽ hoàn tiền. Khi nghi ngờ, không kết nối hoặc ký; kiểm tra thông báo qua kênh chính thức đã biết và hỏi người có chuyên môn độc lập.

## 7. Ví dụ minh họa
Giả sử An muốn gửi token cho Bình. Bình gửi địa chỉ, nhưng không nói rõ mạng. An làm theo từng bước:

1. An hỏi Bình xác nhận mạng và loại token cần nhận. Lý do: cùng một tài sản hoặc địa chỉ có thể được hiểu khác nhau giữa các mạng.
2. An chọn mạng đã xác nhận trong ví, rồi dán địa chỉ. An so khớp phần đầu và cuối với địa chỉ Bình gửi qua kênh tin cậy. Lý do: tránh chọn nhầm mạng hoặc bị thay nội dung sao chép.
3. An kiểm tra tài sản, số lượng và phí trên màn hình xác nhận. Nếu giao diện yêu cầu cấp quyền cho một hợp đồng trong khi mục đích chỉ là gửi token, An dừng lại để tìm hiểu. Lý do: phê duyệt có thể cho phép hợp đồng sử dụng token thay mặt An.
4. Sau khi mọi chi tiết khớp, An ký và lưu mã giao dịch để theo dõi. An không chia sẻ khóa riêng hoặc cụm từ khôi phục với Bình. Lý do: người nhận chỉ cần địa chỉ công khai, không cần bí mật kiểm soát ví.

## 8. Thực hành
Bạn nhận được tin nhắn nói rằng ví của bạn trúng token thưởng. Trang yêu cầu kết nối ví, nhập cụm từ khôi phục để “xác minh” và ký một quyền phê duyệt không nêu giới hạn. Hãy viết kế hoạch xử lý gồm ít nhất bốn hành động.

- [ ] Nêu rõ việc đầu tiên bạn sẽ làm với trang và yêu cầu ký.
- [ ] Nêu thông tin nào tuyệt đối không được cung cấp.
- [ ] Nêu cách kiểm tra thông báo mà không dùng đường dẫn trong tin nhắn.
- [ ] Nêu cách xử lý nếu bạn đã nhập cụm từ hoặc ký quyền đáng ngờ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Không nhập cụm từ và không ký; đóng trang, không kết nối ví. Tự mở kênh chính thức đã biết để kiểm tra thông tin thưởng, thay vì bấm liên kết trong tin nhắn. Nếu đã lộ cụm từ, xem khóa đó là bị xâm phạm và dùng thiết bị, ví an toàn để chuyển tài sản còn kiểm soát được sang ví mới có khóa mới; không tiếp tục nhập cụm từ cũ. Nếu chỉ ký phê duyệt đáng ngờ, kiểm tra quyền trên mạng và thu hồi bằng công cụ đáng tin cậy, đồng thời lưu ý việc thu hồi thường cần một giao dịch và không thể đảo ngược tài sản đã bị chuyển đi.
</details>

## 9. Những lỗi thường gặp
- **Nhầm ví với nơi chứa tài sản** — ví quản lý khóa và đọc trạng thái; tài sản được ghi nhận trên blockchain.
- **Nhầm địa chỉ với khóa riêng** — địa chỉ có thể chia sẻ để nhận; khóa riêng phải giữ bí mật.
- **Nhầm ví lạnh với bảo đảm an toàn tuyệt đối** — ví lạnh giảm một số rủi ro trực tuyến nhưng không ngăn lộ cụm từ hay ký sai.
- **Nhầm phê duyệt với chuyển token ngay lập tức** — phê duyệt có thể cấp quyền sử dụng token về sau; cần đọc phạm vi và bên nhận quyền.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích ví làm gì và tài sản được ghi nhận ở đâu.
2. Hãy so sánh ví nóng, ví lạnh, ví lưu ký và ví tự lưu ký.
3. Hãy mô tả các bước kiểm tra trước khi gửi tài sản hoặc ký phê duyệt.
4. Hãy nêu cách sao lưu và một dấu hiệu lừa đảo mà bạn sẽ cảnh giác.

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò chính của ví trong blockchain là gì?

A. Lưu mọi token bên trong một tệp trên điện thoại  
B. Quản lý khóa và hỗ trợ tạo chữ ký để tương tác với mạng  
C. Bảo đảm mọi giao dịch có thể hoàn tiền  
D. Thay thế blockchain trong việc lưu trạng thái tài khoản  

**Đáp án:** B. **Giải thích:** Ví quản lý hoặc sử dụng khóa để ký; trạng thái tài sản được ghi nhận trên mạng, còn giao dịch đã xác nhận thường không thể tự ý hoàn tiền.

### Câu 2
Điều nào phân biệt ví lưu ký với ví tự lưu ký?

A. Ví lưu ký luôn là ví lạnh, còn ví tự lưu ký luôn là ví nóng  
B. Ví lưu ký chỉ dùng để nhận, còn ví tự lưu ký chỉ dùng để gửi  
C. Ví lưu ký do bên thứ ba kiểm soát khóa hoặc quyền truy cập; ví tự lưu ký do người dùng trực tiếp kiểm soát  
D. Ví lưu ký dùng địa chỉ công khai, còn ví tự lưu ký không có địa chỉ  

**Đáp án:** C. **Giải thích:** Điểm phân biệt là ai kiểm soát khóa hoặc quyền truy cập; nóng/lạnh mô tả cách khóa được giữ và là trục phân loại khác.

### Câu 3
Trước khi gửi token, hành động nào giúp giảm rủi ro gửi sai?

A. Kiểm tra mạng, địa chỉ, loại tài sản, số lượng và phí  
B. Chỉ kiểm tra tên người nhận hiển thị trong ứng dụng  
C. Gửi khóa riêng cho người nhận để họ đối chiếu  
D. Bỏ qua màn hình xác nhận nếu địa chỉ đã được sao chép  

**Đáp án:** A. **Giải thích:** Cần đối chiếu toàn bộ chi tiết; tên hiển thị có thể bị giả, khóa riêng không được chia sẻ và nội dung sao chép cần được kiểm tra.

### Câu 4
Chọn các phát biểu đúng về ví nóng và ví lạnh (chọn nhiều).

A. Ví nóng thường thuận tiện khi thao tác thường xuyên  
B. Ví lạnh khiến mọi giao dịch sai không thể xảy ra  
C. Ví lạnh thường tách khóa khỏi môi trường trực tuyến phần lớn thời gian  
D. Ví tự lưu ký luôn là ví lạnh  

**Đáp án:** A, C. **Giải thích:** Ví nóng thường tiện dụng; ví lạnh tách khóa khỏi môi trường trực tuyến phần lớn thời gian. Không loại nào loại bỏ mọi lỗi, và tự lưu ký có thể nóng hoặc lạnh.

### Câu 5
Đúng hay sai: Cụm từ khôi phục có thể chia sẻ với nhân viên hỗ trợ nếu họ nói cần xác minh ví.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cụm từ có thể khôi phục quyền kiểm soát khóa; người khác có nó có thể chiếm quyền truy cập. Không nhập hoặc gửi cho bộ phận hỗ trợ.

### Câu 6
Một ứng dụng yêu cầu phê duyệt token. Bạn nên xem xét điều gì trước khi ký?

A. Chỉ xem logo của ứng dụng có quen hay không  
B. Xác nhận phê duyệt không mất phí nên chắc chắn vô hại  
C. Chỉ kiểm tra số dư hiện tại rồi ký ngay  
D. Kiểm tra tài sản, hợp đồng nhận quyền, phạm vi quyền và mục đích yêu cầu  

**Đáp án:** D. **Giải thích:** Phê duyệt có thể cấp quyền sử dụng token về sau; cần hiểu chính xác quyền nào được cấp và cho ai.

### Câu 7
Vì sao xóa ứng dụng ví không nhất thiết làm tài sản trên blockchain biến mất?

**Đáp án:** Ứng dụng ví là công cụ quản lý khóa và xem trạng thái mạng. Tài sản được ghi nhận trên blockchain; nếu còn khóa hoặc bản sao khôi phục hợp lệ, người dùng có thể khôi phục quyền truy cập bằng ví tương thích.

## 12. Tóm tắt kiến thức
- Ví quản lý khóa và hỗ trợ ký; tài sản được ghi nhận trên trạng thái blockchain.
- Địa chỉ công khai dùng để nhận, còn khóa riêng và cụm từ khôi phục phải giữ kín.
- Ví nóng/lạnh nói về cách giữ khóa; ví lưu ký/tự lưu ký nói về ai kiểm soát khóa.
- Trước khi gửi hoặc ký, kiểm tra mạng, địa chỉ, tài sản, số lượng, phí và quyền được yêu cầu.
- Sao lưu an toàn, xác minh thông tin qua kênh tin cậy và cảnh giác với yêu cầu khẩn cấp hay đòi cụm từ khôi phục.

## 13. Tài liệu tham khảo
- Nền tảng Blockchain và Web3
- Bitcoin: A Peer-to-Peer Electronic Cash System
- Ethereum Accounts
- Ethereum Security and Scam Prevention
- BIP-39: Mnemonic Code for Generating Deterministic Keys

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Tiền mã hóa và giao dịch](./05-on-tap-tien-ma-hoa-va-giao-dich.md) để củng cố cách tài sản, khóa và giao dịch phối hợp trong một quy trình hoàn chỉnh.
