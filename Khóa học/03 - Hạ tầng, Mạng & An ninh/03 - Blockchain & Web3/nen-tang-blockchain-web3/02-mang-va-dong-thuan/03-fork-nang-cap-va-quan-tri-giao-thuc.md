---
id: "blockchain--08"
title: "Fork, nâng cấp và quản trị giao thức"
description: "Giải thích fork mềm, fork cứng và cách các bên đề xuất, triển khai, đánh giá thay đổi quy tắc giao thức."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "fork", "quan-tri-giao-thuc"]
objectives:
  - "Giải thích fork mềm và fork cứng qua tính tương thích của quy tắc."
  - "So sánh cách các bên tham gia đề xuất và triển khai nâng cấp giao thức."
  - "Mô tả cách mạng xử lý bất đồng khi thay đổi quy tắc."
  - "Vận dụng tiêu chí tương thích và phối hợp để phân tích một đề xuất nâng cấp."
prerequisites:
  - "Proof of Work và Proof of Stake"
assessment: true
---

# Fork, nâng cấp và quản trị giao thức
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích vì sao thay đổi quy tắc có thể tạo ra fork, và cách cộng đồng phối hợp để nâng cấp mà vẫn duy trì mạng lưới.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một blockchain vận hành theo các quy tắc mà phần mềm của các nút dùng để kiểm tra dữ liệu và xác định trạng thái hợp lệ. Khi quy tắc được sửa, các phiên bản phần mềm khác nhau có thể đưa ra kết luận khác nhau về cùng một khối hoặc giao dịch. Sự phân nhánh đó gọi là fork, có thể chỉ là tình trạng tạm thời hoặc trở thành hai chuỗi tồn tại song song. Bài này nối tiếp [Proof of Work và Proof of Stake](./02-proof-of-work-va-proof-of-stake.md), chuyển từ cách mạng đạt đồng thuận sang cách mạng thay đổi quy tắc đồng thuận.

## 2. Mục tiêu học tập
- [ ] Giải thích fork mềm và fork cứng qua tính tương thích của quy tắc.
- [ ] So sánh cách các bên tham gia đề xuất và triển khai nâng cấp giao thức.
- [ ] Mô tả cách mạng xử lý bất đồng khi thay đổi quy tắc.
- [ ] Vận dụng tiêu chí tương thích và phối hợp để phân tích một đề xuất nâng cấp.

## 3. Kiến thức cần chuẩn bị
Nên đọc [Proof of Work và Proof of Stake](./02-proof-of-work-va-proof-of-stake.md). Cần nhớ rằng nút mạng tự kiểm tra khối theo quy tắc của phần mềm nó đang chạy; cơ chế đồng thuận giúp các nút thống nhất lịch sử trong phạm vi các quy tắc đó. Một khối được nhiều bên xây dựng không tự động hợp lệ nếu vi phạm quy tắc của nút nhận.

## 4. Thử đoán trước
1. Nếu một phần mềm mới chấp nhận ít loại khối hơn phần mềm cũ, hai nhóm nút có nhất thiết phải tách thành hai chuỗi không?
2. Ai có quyền quyết định một nâng cấp giao thức?
3. Vì sao cần thống nhất thời điểm nâng cấp trước khi cài phần mềm mới?

## 5. Kiến thức cốt lõi

### 5.1. Fork là gì?
**Fork** (phân nhánh) là sự khác biệt trong lịch sử chuỗi hoặc trong bộ quy tắc mà các nút áp dụng. Một fork tự nhiên có thể xảy ra khi hai thợ đào hoặc validator đề xuất các khối khác nhau gần như cùng lúc. Mạng thường chọn một nhánh theo cơ chế đồng thuận; nhánh còn lại có thể bị bỏ lại.

Một fork do nâng cấp xuất hiện khi phần mềm thay đổi cách xác định tính hợp lệ. Nếu mọi người triển khai đồng bộ và cùng hướng, mạng có thể chuyển sang quy tắc mới mà không duy trì hai nhánh lâu dài. Nếu một số người không nâng cấp, bất đồng có thể kéo dài.

### 5.2. Fork mềm và fork cứng
**Fork mềm** (soft fork) là thay đổi làm quy tắc chặt hơn theo cách khối hợp lệ theo quy tắc mới vẫn được phần mềm cũ chấp nhận. Nút cũ có thể tiếp tục theo dõi chuỗi, dù không kiểm tra được đầy đủ hạn chế mới. Đây là tương thích ngược ở mức chấp nhận khối, nhưng nút cũ có thể hiểu sai mức bảo đảm mà quy tắc mới hướng tới.

**Fork cứng** (hard fork) là thay đổi khiến có loại khối hoặc giao dịch mới được phần mềm mới chấp nhận nhưng phần mềm cũ từ chối, hoặc ngược lại. Các nút chưa nâng cấp có thể không công nhận chuỗi của nhóm đã nâng cấp. Nếu hai nhóm tiếp tục tạo khối, hai chuỗi riêng có thể tồn tại.

| Tiêu chí | Fork mềm | Fork cứng |
|---|---|---|
| Quan hệ quy tắc | Quy tắc mới thường chặt hơn | Có thể mở rộng hoặc thay đổi quy tắc theo hướng không tương thích |
| Phần mềm cũ | Có thể chấp nhận khối mới, nhưng không thực thi đầy đủ quy tắc mới | Có thể từ chối khối mà phần mềm mới chấp nhận |
| Nguy cơ phân nhánh lâu dài | Thường thấp hơn nếu triển khai phối hợp | Cao hơn nếu cộng đồng không thống nhất hoặc không nâng cấp đồng bộ |
| Điều cần lưu ý | Nút cũ không bảo đảm đang kiểm tra mọi giới hạn mới | Cần kế hoạch chuyển đổi rõ ràng để tránh hai lịch sử cạnh tranh |

### 5.3. Nâng cấp và đề xuất thay đổi
**Nâng cấp giao thức** (protocol upgrade) là việc thay đổi phần mềm hoặc cấu hình để áp dụng quy tắc mới. Thường quy trình bắt đầu bằng việc nêu vấn đề, mô tả thay đổi và phân tích ảnh hưởng. Đề xuất nên làm rõ mục tiêu, cách tương thích, điều kiện kích hoạt, rủi ro và cách kiểm thử.

**Đề xuất cải tiến** (improvement proposal) là văn bản mô tả một thay đổi để những người liên quan cùng xem xét. Đề xuất không tự biến thành quy tắc mạng chỉ vì được viết ra hoặc được một nhóm ủng hộ. Người vận hành cần triển khai phần mềm; người dùng, validator, thợ đào, ứng dụng và các đơn vị khác có thể lựa chọn có chấp nhận thay đổi hay không.

### 5.4. Ai tham gia quản trị?
**Quản trị giao thức** (protocol governance) là quá trình hình thành, thảo luận, triển khai và chấp nhận các thay đổi của giao thức. Nhà phát triển thường thiết kế đề xuất, viết mã và rà soát kỹ thuật. Validator hoặc thợ đào vận hành hạ tầng, xác nhận hoặc tạo khối theo quy tắc họ chạy. Cộng đồng gồm người dùng, nhà cung cấp dịch vụ, ứng dụng, tổ chức và các bên chịu ảnh hưởng khác có thể góp ý, nâng cấp hoặc tiếp tục dùng phần mềm cũ.

Không bên nào mặc nhiên có toàn quyền quyết định trên mọi blockchain. Quyền lực thực tế phụ thuộc vào khả năng phối hợp, mức độ chấp nhận và việc người dùng chọn chuỗi nào. Có mã phần mềm mới là điều kiện cần cho thay đổi, nhưng không bảo đảm mọi người sẽ chạy mã đó.

### 5.5. Bất đồng và hai nhánh
Khi bất đồng chưa được giải quyết, mỗi nhóm có thể chạy phiên bản phần mềm khác nhau. Nếu quy tắc không tương thích và cả hai bên tiếp tục tạo khối, có thể hình thành hai chuỗi. Mỗi chuỗi có lịch sử, bộ xác nhận và cách diễn giải quy tắc riêng kể từ điểm tách.

```mermaid
flowchart TD
A["Nêu vấn đề"] --> B["Soạn đề xuất"]
B --> C["Thảo luận và rà soát"]
C --> D["Triển khai phần mềm"]
D --> E["Các bên nâng cấp"]
E --> F["Mạng áp dụng quy tắc mới"]
C --> G["Bất đồng kéo dài"]
G --> H["Có thể hình thành hai nhánh"]
```

## 6. Giải thích chi tiết
Khác biệt cốt lõi giữa hai loại fork là quan hệ giữa tập hợp khối được quy tắc cũ chấp nhận và tập hợp khối được quy tắc mới chấp nhận. Fork mềm thường thu hẹp tập hợp hợp lệ: khối mới tuân theo giới hạn chặt hơn nên nút cũ vẫn có thể xem là hợp lệ. Fork cứng phá vỡ quan hệ tương thích đó: một nhánh có thể tạo thứ mà nhánh kia không công nhận.

Tương thích không đồng nghĩa an toàn tuyệt đối. Với fork mềm, nút cũ có thể chấp nhận khối mà nó không biết đã vi phạm quy tắc mới; vì vậy nếu muốn tự xác minh đầy đủ, người vận hành cần nâng cấp. Với fork cứng, nếu không thống nhất hoặc không có kế hoạch chuyển đổi, người dùng và dịch vụ có thể nhầm chuỗi, giao dịch hoặc tài sản giữa các nhánh. Việc một nhánh có nhiều hoạt động hơn không tự chứng minh rằng mọi người đều đồng ý với các quy tắc của nhánh đó.

> [!TIP] Đọc đề xuất
> Hãy hỏi thay đổi giải quyết vấn đề gì, ai phải nâng cấp, phần mềm cũ xử lý khối mới ra sao và nếu triển khai lệch thời điểm thì điều gì xảy ra.

> [!WARNING] Rủi ro phân nhánh
> Khi có hai chuỗi, một giao dịch có thể được nhìn nhận khác nhau trên mỗi nhánh. Người dùng và dịch vụ cần biết rõ mình đang tương tác với quy tắc và chuỗi nào trước khi xử lý tài sản hoặc xác nhận giao dịch.

Một quy trình nâng cấp có trách nhiệm thường gồm thảo luận công khai, rà soát mã, kiểm thử, thông báo điều kiện kích hoạt và chuẩn bị kế hoạch nếu mức tham gia thấp. Validator và thợ đào cần hiểu phần mềm mới làm gì; nhà phát triển cần phản hồi lỗi và giải thích giới hạn; người dùng và ứng dụng cần đánh giá ảnh hưởng tới hoạt động của họ. Mức tham gia cao không thay thế việc kiểm tra kỹ thuật, còn mã được kiểm tra tốt cũng không thay thế đồng thuận xã hội về hướng thay đổi.

## 7. Ví dụ minh họa
Giả sử một mạng muốn cấm một kiểu cấu trúc giao dịch vốn trước đây được chấp nhận, nhằm làm quy tắc kiểm tra chặt hơn. Nhóm phát triển đề xuất thay đổi tương thích với phần mềm cũ theo hướng fork mềm.

1. Nhóm mô tả kiểu giao dịch bị cấm và lý do cần giới hạn. Việc nêu rõ phạm vi giúp người vận hành hiểu điều gì thay đổi.
2. Mã được rà soát và kiểm thử để xác định phần mềm mới từ chối đúng kiểu giao dịch đó. Đây là bước kiểm tra quy tắc, không phải bằng chứng rằng toàn cộng đồng đã đồng ý.
3. Validator, nhà cung cấp dịch vụ và người dùng xem xét nâng cấp. Nút cũ có thể vẫn chấp nhận các khối của chuỗi mới, nhưng không tự kiểm tra giới hạn mới.
4. Nếu phần lớn hạ tầng phối hợp áp dụng quy tắc mới, mạng có thể tiếp tục như một chuỗi. Nếu các nhóm bất đồng và xây dựng theo quy tắc riêng, cần đánh giá nguy cơ phân nhánh.

Kết luận: tên gọi “fork mềm” nói về tính tương thích của quy tắc, không bảo đảm mọi nút đều đã nâng cấp hay đồng thuận xã hội đã hoàn tất.

## 8. Thực hành
Giả sử một đề xuất cho phép một dạng khối mới mà phần mềm hiện tại từ chối. Hãy xác định đây có xu hướng là fork mềm hay fork cứng, nêu hệ quả với nút chưa nâng cấp và viết hai câu hỏi mà người vận hành nên trả lời trước khi triển khai.

- [ ] Xác định quan hệ tương thích giữa quy tắc cũ và mới.
- [ ] Nêu điều phần mềm cũ sẽ làm với khối mới.
- [ ] Nêu câu hỏi về thời điểm nâng cấp và cách xử lý bất đồng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đây có xu hướng là fork cứng vì phần mềm mới chấp nhận khối mà phần mềm cũ từ chối. Nút chưa nâng cấp có thể không theo được chuỗi của nhóm nâng cấp. Người vận hành nên hỏi thời điểm kích hoạt là gì và kế hoạch phối hợp hoặc xử lý nếu hai nhóm tiếp tục chạy quy tắc khác nhau ra sao.

</details>

## 9. Những lỗi thường gặp
- **Nhầm fork với lỗi mạng** — fork có thể là phân nhánh có chủ đích do thay đổi quy tắc; không phải mọi fork đều là sự cố.
- **Nhầm fork mềm với không cần nâng cấp** — nút cũ có thể chấp nhận khối nhưng không kiểm tra đầy đủ quy tắc mới.
- **Nhầm đề xuất với quyết định** — văn bản đề xuất chưa thay đổi mạng cho tới khi phần mềm được triển khai và các bên chấp nhận.
- **Nhầm validator với toàn bộ cộng đồng** — validator quan trọng trong đồng thuận, nhưng người dùng, ứng dụng và đơn vị vận hành cũng ảnh hưởng tới việc chuỗi nào được sử dụng.

## 10. Giải thích bằng lời của bạn
1. Fork là gì và vì sao nó có thể xuất hiện khi nâng cấp?
2. Hãy giải thích sự khác nhau về tương thích giữa fork mềm và fork cứng.
3. Nhà phát triển, validator và cộng đồng góp phần gì vào thay đổi quy tắc?
4. Vì sao đề xuất được viết ra chưa đồng nghĩa mạng đã nâng cấp?

## 11. Câu hỏi ôn tập

### Câu 1
Một thay đổi quy tắc thường được gọi là fork mềm khi nào?

A. Khối theo quy tắc mới vẫn được quy tắc cũ chấp nhận, dù nút cũ không kiểm tra đủ giới hạn mới.  
B. Phần mềm mới và cũ luôn tạo ra hai chuỗi độc lập ngay khi cài đặt.  
C. Mọi người dùng bắt buộc phải chuyển tài sản sang một mạng khác.  
D. Validator ngừng xác minh khối cho tới khi nhà phát triển bỏ đề xuất.  

**Đáp án:** A. **Giải thích:** Fork mềm thường giữ tương thích theo hướng quy tắc mới chặt hơn; B, C và D không phải định nghĩa của fork mềm.

### Câu 2
Điều nào mô tả đúng nhất fork cứng?

A. Quy tắc mới chỉ thay đổi giao diện ví, không ảnh hưởng tính hợp lệ của khối.  
B. Có thể xuất hiện khối được phần mềm mới chấp nhận nhưng phần mềm cũ từ chối.  
C. Mọi khối cũ bị xóa khỏi lịch sử sau khi nâng cấp.  
D. Đây luôn là lỗi tạm thời do hai nút truyền tin chậm.  

**Đáp án:** B. **Giải thích:** Fork cứng có thay đổi không tương thích trong quy tắc; các mô tả khác không xác định fork cứng.

### Câu 3
Ai có thể tham gia vào quá trình quản trị giao thức?

A. Chỉ tác giả đầu tiên của phần mềm, vì họ quyết định mọi bản nâng cấp.  
B. Chỉ người dùng cuối, vì họ tạo giao dịch trong mạng.  
C. Nhà phát triển, validator hoặc thợ đào, người dùng và các đơn vị vận hành chịu ảnh hưởng.  
D. Chỉ một nhóm nắm máy chủ tập trung của blockchain.  

**Đáp án:** C. **Giải thích:** Quản trị là quá trình nhiều bên tham gia; không có một nhóm duy nhất mặc nhiên quyết định mọi mạng.

### Câu 4
Đúng hay sai: Một đề xuất cải tiến giao thức tự nó đã làm các nút áp dụng quy tắc mới. (Đúng hay sai: chọn một.)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đề xuất cần được triển khai trong phần mềm và được các bên lựa chọn chấp nhận; riêng văn bản không đổi quy tắc đang chạy.

### Câu 5
Những việc nào giúp giảm rủi ro khi triển khai nâng cấp không tương thích? (chọn nhiều)

A. Công bố điều kiện kích hoạt và kế hoạch chuyển đổi rõ ràng.  
B. Tránh thảo luận công khai để các nhóm không bị ảnh hưởng bởi ý kiến khác.  
C. Rà soát và kiểm thử thay đổi trước khi triển khai rộng.  
D. Thông báo cho các bên vận hành và chuẩn bị cách xử lý nếu bất đồng kéo dài.  

**Đáp án:** A, C, D. **Giải thích:** Kế hoạch, rà soát và phối hợp giúp các bên chuẩn bị; tránh thảo luận làm giảm khả năng nhận diện bất đồng và rủi ro.

### Câu 6
Giả sử phần mềm mới chấp nhận một loại khối mà phần mềm cũ từ chối. Nếu hai nhóm tiếp tục xây dựng theo mỗi bộ quy tắc, điều gì có thể xảy ra?

A. Mọi nút tự động hợp nhất quy tắc mà không cần nâng cấp.  
B. Chuỗi cũ bị xóa khỏi mọi bản sao của sổ cái.  
C. Không thể có giao dịch nào được xác nhận trên cả hai nhóm.  
D. Hai nhánh có thể tiếp tục tồn tại với cách xác định khối hợp lệ khác nhau.  

**Đáp án:** D. **Giải thích:** Quy tắc không tương thích có thể khiến hai nhóm duy trì hai chuỗi; không có cơ chế tự động hợp nhất bắt buộc.

### Câu 7
Vì sao một nút chạy phần mềm cũ có thể không tự xác minh đầy đủ một fork mềm?

**Đáp án:** Nút cũ có thể chấp nhận khối hợp lệ theo quy tắc cũ nhưng không kiểm tra các giới hạn mới được bổ sung. Do đó, muốn tự xác minh đầy đủ quy tắc mới, người vận hành cần nâng cấp phần mềm.

## 12. Tóm tắt kiến thức
- Fork là sự phân nhánh lịch sử hoặc khác biệt trong quy tắc mà các nút áp dụng.
- Fork mềm thường chặt quy tắc theo cách giữ tương thích với phần mềm cũ ở mức chấp nhận khối.
- Fork cứng tạo thay đổi không tương thích và có thể dẫn tới hai chuỗi nếu bất đồng kéo dài.
- Nhà phát triển, validator, người dùng và đơn vị vận hành đều có vai trò trong đề xuất, triển khai và chấp nhận nâng cấp.
- Nâng cấp cần thảo luận, rà soát, kiểm thử, phối hợp và kế hoạch xử lý bất đồng.

## 13. Tài liệu tham khảo
- Nền tảng Blockchain và Web3
- Bitcoin Improvement Proposals
- Ethereum Improvement Proposals
- Distributed Systems: Principles and Paradigms

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Mạng và đồng thuận](./04-on-tap-mang-va-dong-thuan.md) để củng cố cách đồng thuận và thay đổi quy tắc liên hệ với nhau.
