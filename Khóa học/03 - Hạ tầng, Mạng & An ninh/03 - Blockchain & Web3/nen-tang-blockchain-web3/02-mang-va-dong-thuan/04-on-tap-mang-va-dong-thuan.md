---
id: "blockchain--09"
title: "Ôn tập: Mạng và đồng thuận"
description: "Hệ thống hóa đồng thuận, PoW, PoS và quản trị giao thức, rồi vận dụng vào các tình huống kiểm tra kiến thức."
order: 4
duration: 28
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "dong-thuan", "proof-of-stake"]
objectives:
  - "Giải thích vai trò của đồng thuận khi các nút không tin cậy nhau."
  - "So sánh Proof of Work và Proof of Stake về xác thực, chi phí và giả định bảo mật."
  - "Phân biệt fork mềm, fork cứng, finality và xác suất đảo ngược."
  - "Vận dụng kiến thức để đánh giá tình huống nâng cấp và bất đồng trong mạng."
prerequisites:
  - "Fork, nâng cấp và quản trị giao thức"
assessment: true
---

# Ôn tập: Mạng và đồng thuận
> [!SUMMARY] Tóm tắt nhanh
> Bài ôn này kết nối cách mạng đạt đồng thuận, cách PoW và PoS bảo vệ việc xác thực khối, cùng cách giao thức thay đổi khi có nâng cấp. Nắm các khái niệm này giúp bạn đọc đúng mức độ chắc chắn của giao dịch và hiểu vì sao các bên có thể bất đồng.

## 1. Tổng quan

Module này đi từ vấn đề phối hợp giữa các nút không tin cậy nhau đến hai cơ chế đồng thuận phổ biến là Proof of Work và Proof of Stake. Sau đó, module xét cách quy tắc được nâng cấp, cũng như điều gì xảy ra khi cộng đồng không cùng chấp nhận thay đổi.

Đồng thuận giúp mạng chọn lịch sử giao dịch hợp lệ dù một số nút có thể lỗi hoặc hành xử ác ý. Tuy vậy, đồng thuận không có nghĩa là mọi rủi ro biến mất: một giao dịch có thể bị đảo ngược trước khi đạt mức finality phù hợp, và tuyên bố “bất biến” luôn phụ thuộc vào giả định bảo mật, quy tắc mạng và hoàn cảnh.

Bài ôn này gom các ý thành bản đồ, bảng thuật ngữ và câu hỏi. Hãy tự trả lời trước khi đọc đáp án để kiểm tra xem mình phân biệt được cơ chế kỹ thuật với quyết định quản trị hay chưa.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của đồng thuận, tính an toàn và tính khả dụng.
- [ ] So sánh được PoW và PoS về cách chọn người đề xuất khối, động lực, chi phí và rủi ro.
- [ ] Phân biệt được fork mềm, fork cứng, finality và xác suất đảo ngược.
- [ ] Phân tích được các bên tham gia và hệ quả khi mạng nâng cấp hoặc bất đồng.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Đồng thuận và bài toán Byzantine](./01-dong-thuan-va-bai-toan-byzantine.md) và [Proof of Work và Proof of Stake](./02-proof-of-work-va-proof-of-stake.md). Bài liền trước là [Fork, nâng cấp và quản trị giao thức](./03-fork-nang-cap-va-quan-tri-giao-thuc.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
A["Nút không tin cậy nhau"] --> B["Đồng thuận"]
B --> C["An toàn và khả dụng"]
B --> D["PoW"]
B --> E["PoS"]
D --> F["Xác thực khối và chi phí"]
E --> G["Validator, staking và slashing"]
F --> H["Fork và finality"]
G --> H
H --> I["Nâng cấp và quản trị"]
```

Đồng thuận là cách các nút phối hợp để thống nhất trạng thái sổ cái theo quy tắc chung. An toàn liên quan đến việc tránh chấp nhận trạng thái sai hoặc mâu thuẫn; khả dụng liên quan đến khả năng mạng tiếp tục xử lý khi có trục trặc.

PoW dùng công việc tính toán để cạnh tranh đề xuất khối, còn PoS dựa vào tài sản stake và vai trò validator. Cả hai đều có động lực và giả định bảo mật riêng; không thể chỉ nhìn một chỉ số để kết luận cơ chế nào phù hợp hơn.

Fork có thể xuất hiện do quy tắc mới hoặc do các nút chưa thống nhất lịch sử. Nâng cấp là thay đổi quy tắc có phối hợp; nhà phát triển, validator và cộng đồng đều có vai trò, nhưng không bên nào tự động đại diện cho toàn bộ mạng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Consensus** (đồng thuận) | Cơ chế để các nút thống nhất trạng thái hoặc thứ tự giao dịch theo quy tắc giao thức, dù không tin cậy lẫn nhau. | Các nút chọn nhánh hợp lệ theo quy tắc chung. |
| **Byzantine fault** (lỗi Byzantine) | Lỗi trong đó một nút có thể hành xử tùy ý, gửi thông tin mâu thuẫn hoặc cố tình gây hại. | Một nút báo hai lịch sử khác nhau cho hai nhóm. |
| **Safety** (tính an toàn) | Thuộc tính ngăn mạng chấp nhận các kết quả mâu thuẫn hoặc không hợp lệ theo mô hình giao thức. | Hai khối xung đột không cùng được coi là trạng thái cuối trong cùng giả định. |
| **Liveness** (tính khả dụng/tiến triển) | Khả năng hệ thống tiếp tục tiến triển và xử lý khi điều kiện mạng cho phép. | Mạng vẫn tạo khối khi một số nút ngừng hoạt động. |
| **Fork** (phân nhánh) | Sự phân kỳ của lịch sử hoặc bộ quy tắc; có thể là tạm thời hoặc do thay đổi giao thức. | Hai nhóm nút tạm thời theo hai nhánh khối. |
| **Finality** (tính chung cuộc) | Mức độ mà một giao dịch hoặc khối được xem là không thể đảo ngược theo cơ chế và giả định của mạng. | Sau khi đạt điều kiện chung cuộc, việc đảo ngược cần vi phạm giả định bảo mật. |
| **Reversal probability** (xác suất đảo ngược) | Khả năng một giao dịch đã được ghi nhận bị thay thế hoặc mất hiệu lực do nhánh khác thắng hoặc do sự kiện giao thức. | Giao dịch mới được xác nhận thường ít chắc chắn hơn giao dịch đã có thêm xác nhận. |
| **Proof of Work (PoW)** (bằng chứng công việc) | Cơ chế trong đó người tham gia tiêu tốn tài nguyên tính toán để cạnh tranh quyền đề xuất khối; mạng kiểm tra lời giải. | Thợ đào tìm lời giải đáp ứng điều kiện của khối. |
| **Proof of Stake (PoS)** (bằng chứng cổ phần) | Cơ chế dùng stake và quy tắc chọn validator để đề xuất hoặc xác nhận khối. | Validator khóa tài sản theo quy tắc giao thức để tham gia. |
| **Validator** (trình xác thực) | Nút được giao vai trò đề xuất hoặc xác nhận khối theo cơ chế đồng thuận. | Validator ký xác nhận cho khối hợp lệ. |
| **Staking** (đặt cọc) | Khóa hoặc cam kết tài sản để tham gia bảo vệ mạng PoS và có thể nhận phần thưởng theo quy tắc. | Người tham gia ủy quyền hoặc vận hành validator tùy thiết kế mạng. |
| **Slashing** (phạt cắt stake) | Hình phạt giao thức làm mất một phần stake khi validator vi phạm điều kiện đã quy định. | Validator ký hai thông điệp xung đột và bị phạt nếu giao thức quy định như vậy. |
| **Soft fork** (fork mềm) | Thay đổi quy tắc tương thích ngược theo cách nút chưa nâng cấp vẫn có thể chấp nhận khối mới trong các điều kiện phù hợp. | Quy tắc mới siết chặt loại khối hợp lệ. |
| **Hard fork** (fork cứng) | Thay đổi quy tắc không tương thích ngược; nút không nâng cấp có thể từ chối khối của nút đã nâng cấp. | Một loại giao dịch mới được chấp nhận theo quy tắc mới nhưng bị quy tắc cũ từ chối. |
| **Protocol governance** (quản trị giao thức) | Quá trình đề xuất, thảo luận, triển khai và chấp nhận thay đổi quy tắc mạng. | Nhà phát triển đề xuất nâng cấp, validator triển khai, cộng đồng đánh giá. |

PoW và PoS khác nhau về nguồn lực dùng để bảo vệ mạng. PoW cần chi phí tính toán và năng lượng; PoS dựa vào stake, hoạt động validator và cơ chế phạt. Hiệu năng và mức độ tập trung còn tùy thiết kế, mức tham gia và điều kiện vận hành.

## 6. Ví dụ minh họa

### Câu 3: Phân biệt safety và liveness

Một mạng ngừng tạo khối khi kết nối giữa các nhóm nút bị gián đoạn. Đây là vấn đề về **liveness**: mạng chưa tiến triển. Nếu mạng vẫn tiếp tục nhưng hai nhóm cùng chấp nhận hai lịch sử mâu thuẫn như trạng thái cuối, đó là vấn đề **safety**. Không nên gọi mọi sự cố là “mất đồng thuận” mà bỏ qua thuộc tính cụ thể bị ảnh hưởng.

### Câu 6: So sánh nguồn lực bảo mật của PoW và PoS

PoW yêu cầu công việc tính toán, còn PoS yêu cầu stake và validator tuân theo quy tắc. Vì vậy, nhận định “PoS hoàn toàn không có chi phí” sai: stake có chi phí cơ hội và hoạt động xác thực cần tài nguyên. Nhận định “PoW chỉ cần sở hữu token” cũng sai vì cơ chế cạnh tranh dựa trên tính toán.

### Câu 10: Xét một nâng cấp không tương thích

Giả sử một nhóm nút cài quy tắc mới cho phép dạng khối mà phần mềm cũ từ chối. Nếu hai nhóm tiếp tục theo quy tắc khác nhau, tình huống này phù hợp với hard fork. Không thể kết luận mọi hard fork chắc chắn tạo hai mạng lâu dài: kết quả còn phụ thuộc việc các bên có phối hợp chuyển đổi hay không.

## 7. Những lỗi thường gặp

- **An toàn và khả dụng:** an toàn nói về tránh kết quả mâu thuẫn hoặc sai; khả dụng nói về tiến triển. Một mạng có thể ưu tiên giữ an toàn bằng cách tạm dừng.
- **Fork tạm thời và fork giao thức:** nhánh khối có thể phân kỳ ngắn hạn trong vận hành; fork mềm/cứng mô tả tính tương thích của thay đổi quy tắc.
- **Xác nhận và finality:** có xác nhận không đồng nghĩa chắc chắn tuyệt đối không thể đảo ngược. Mức chắc chắn phụ thuộc cơ chế và giả định mạng.
- **PoW và PoS:** PoW gắn với công việc tính toán; PoS gắn với stake và validator. Cả hai đều có chi phí và rủi ro tập trung, nhưng biểu hiện khác nhau.
- **Stake và slashing:** stake là tài sản được cam kết; slashing là hình phạt có điều kiện, không phải khoản phạt tự động cho mọi lỗi vận hành.
- **Đề xuất và chấp nhận nâng cấp:** nhà phát triển có thể viết phần mềm, nhưng việc mạng áp dụng còn liên quan đến validator, nhà vận hành nút, người dùng và cộng đồng.

## 8. Câu hỏi ôn tập

### Câu 1

Vai trò chính của đồng thuận trong mạng blockchain là gì?

A. Giúp các nút thống nhất trạng thái theo quy tắc dù không tin cậy nhau  
B. Mã hóa mọi dữ liệu để không ai đọc được giao dịch  
C. Đảm bảo không nút nào từng gặp lỗi hoặc mất kết nối  
D. Thay thế mọi quyết định của người dùng bằng quyết định của nhà phát triển  

**Đáp án:** A. **Giải thích:** Đồng thuận phối hợp trạng thái và thứ tự theo quy tắc. Mã hóa dữ liệu không phải vai trò cốt lõi của đồng thuận; lỗi và mất kết nối vẫn có thể xảy ra; nhà phát triển không thay thế mọi quyết định trong mạng.

### Câu 2

Đúng hay sai: Nếu mạng ngừng tiến triển để tránh chấp nhận hai lịch sử mâu thuẫn, vấn đề trực tiếp thể hiện là liveness.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mạng ngừng tiến triển liên quan đến liveness. Việc tránh chấp nhận hai lịch sử mâu thuẫn hướng đến bảo vệ safety.

### Câu 3

Một mạng tiếp tục tạo khối nhưng hai nhóm nút chấp nhận hai trạng thái cuối mâu thuẫn. Thuộc tính nào bị đe dọa trực tiếp?

A. Khả dụng  
B. Tính an toàn  
C. Tính riêng tư  
D. Khả năng mở rộng  

**Đáp án:** B. **Giải thích:** Hai trạng thái cuối mâu thuẫn là vấn đề safety. Mạng vẫn tiến triển nên không mô tả trực tiếp sự mất liveness; riêng tư và khả năng mở rộng là vấn đề khác.

### Câu 4

Trong Proof of Work, điều gì tạo cơ sở cho cạnh tranh đề xuất khối?

A. Số lượng validator được cộng đồng bầu chọn  
B. Khóa tài sản và nguy cơ bị slashing  
C. Công việc tính toán có thể được mạng kiểm tra  
D. Quyết định của một nhà phát triển duy nhất  

**Đáp án:** C. **Giải thích:** PoW dựa vào công việc tính toán và mạng kiểm tra lời giải. Validator cùng stake, slashing thuộc PoS; nhà phát triển không đơn phương xác thực khối.

### Câu 5

Câu nào mô tả đúng vai trò của slashing trong PoS?

A. Phần thưởng cố định cho mọi người nắm giữ token  
B. Cách đổi stake thành năng lượng tính toán  
C. Quy trình nâng cấp bắt buộc mọi nút  
D. Hình phạt cắt stake khi validator vi phạm điều kiện giao thức  

**Đáp án:** D. **Giải thích:** Slashing là hình phạt theo quy tắc khi có vi phạm thuộc diện bị phạt. Nó không phải phần thưởng, nguồn năng lượng hay quy trình nâng cấp.

### Câu 6

Những nhận định nào đúng về PoW và PoS? (chọn nhiều)

A. PoW gắn với chi phí tính toán và năng lượng  
B. PoS loại bỏ mọi rủi ro tập trung  
C. PoS sử dụng stake và vai trò validator  
D. PoW không cần mạng kiểm tra khối  

**Đáp án:** A, C. **Giải thích:** PoW có chi phí tính toán, PoS dựa vào stake và validator. Cả hai cơ chế đều có thể gặp rủi ro tập trung; khối PoW vẫn phải được kiểm tra theo quy tắc mạng.

### Câu 7

Đúng hay sai: Khi một giao dịch đã được xác nhận, xác suất đảo ngược của nó luôn bằng không trong mọi blockchain.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Xác nhận không đồng nghĩa bảo đảm tuyệt đối. Mức rủi ro phụ thuộc cơ chế, số bước xác nhận hoặc điều kiện finality và các giả định bảo mật.

### Câu 8

Điểm phân biệt quan trọng của hard fork là gì?

A. Nó chỉ xảy ra khi một nút mất kết nối trong thời gian ngắn  
B. Thay đổi quy tắc không tương thích ngược với nút chưa nâng cấp  
C. Nó luôn làm toàn bộ validator bị slashing  
D. Nó chỉ thay đổi giao diện ví mà không tác động quy tắc  

**Đáp án:** B. **Giải thích:** Hard fork là thay đổi không tương thích ngược. Mất kết nối có thể gây phân nhánh tạm thời; slashing và giao diện ví không định nghĩa hard fork.

### Câu 9

Một thay đổi siết chặt quy tắc hợp lệ theo cách nút cũ vẫn có thể chấp nhận khối mới đáp ứng quy tắc. Đây thường là loại fork nào?

A. Fork mềm  
B. Fork cứng  
C. Lỗi Byzantine  
D. Slashing  

**Đáp án:** A. **Giải thích:** Fork mềm là thay đổi tương thích ngược theo điều kiện phù hợp. Fork cứng không tương thích ngược; Byzantine là kiểu lỗi và slashing là hình phạt.

### Câu 10

Giả sử một nhóm validator nâng cấp quy tắc, còn nhóm khác tiếp tục chạy phần mềm cũ và từ chối các khối mới. Điều gì có thể xảy ra?

A. Mọi giao dịch lập tức đạt finality tuyệt đối  
B. PoW tự động thay thế stake của nhóm cũ  
C. Mạng có thể phân nhánh do các nhóm theo quy tắc khác nhau  
D. Các nút cũ bắt buộc tự cập nhật phần mềm  

**Đáp án:** C. **Giải thích:** Khi các nhóm áp dụng quy tắc không tương thích, chúng có thể theo các nhánh khác nhau. Finality không tự động tuyệt đối; PoW không thay stake; phần mềm cũ không tự cập nhật.

### Câu 11

Những bên nào có thể tham gia vào quá trình quản trị và chấp nhận nâng cấp giao thức? (chọn nhiều)

A. Nhà phát triển đề xuất hoặc triển khai phần mềm  
B. Validator vận hành theo quy tắc và tín hiệu nâng cấp  
C. Cộng đồng đánh giá, phối hợp hoặc phản đối thay đổi  
D. Chỉ người viết mã có quyền làm mọi nút đổi quy tắc  

**Đáp án:** A, B, C. **Giải thích:** Nhà phát triển, validator và cộng đồng đều có vai trò khác nhau. Không một người viết mã nào tự động buộc mọi nút thay đổi quy tắc.

### Câu 12

Nêu ngắn gọn một điểm khác nhau giữa an toàn và khả dụng trong đồng thuận.

**Đáp án:** An toàn hướng đến tránh chấp nhận trạng thái sai hoặc mâu thuẫn; khả dụng hướng đến việc mạng tiếp tục tiến triển và xử lý khi điều kiện cho phép.

### Câu 13

Vì sao không nên mô tả blockchain là “bất biến tuyệt đối” mà không nêu điều kiện?

**Đáp án:** Vì lịch sử và giao dịch được bảo vệ theo cơ chế đồng thuận cùng các giả định bảo mật. Trước finality hoặc khi các giả định bị phá vỡ, khả năng đảo ngược hay thay đổi trạng thái không thể bị xem là bằng không trong mọi hoàn cảnh.

## 9. Tóm tắt kiến thức

- Đồng thuận giúp các nút không tin cậy nhau thống nhất trạng thái theo quy tắc chung.
- Safety ngăn kết quả mâu thuẫn; liveness mô tả khả năng hệ thống tiếp tục tiến triển.
- PoW dựa vào công việc tính toán; PoS dựa vào stake, validator và có thể có slashing.
- Cả PoW và PoS đều có chi phí, giả định bảo mật và nguy cơ tập trung riêng.
- Finality biểu thị mức chung cuộc theo cơ chế mạng; xác nhận không luôn đồng nghĩa không thể đảo ngược.
- Fork mềm tương thích ngược theo điều kiện phù hợp; fork cứng thì không.
- Nâng cấp và xử lý bất đồng liên quan đến nhà phát triển, validator và cộng đồng.

## 10. Bài học tiếp theo

Tiếp tục với [Tiền mã hóa, token và mô hình sổ cái](../03-tien-ma-hoa-va-giao-dich/01-tien-ma-hoa-token-va-mo-hinh-so-cai.md) để tìm hiểu tài sản số được biểu diễn và ghi nhận trên sổ cái như thế nào.
