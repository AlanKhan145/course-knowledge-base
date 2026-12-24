---
id: "blockchain--22"
title: "Chọn nơi blockchain tạo giá trị"
description: "Đánh giá khi nào blockchain hữu ích và khi nào cơ sở dữ liệu thông thường phù hợp hơn."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "danh-gia", "so-cai-bat-bien"]
objectives:
  - "Giải thích các điều kiện giúp blockchain tạo giá trị trong một quy trình nhiều bên."
  - "So sánh blockchain với cơ sở dữ liệu thông thường theo tin cậy, quyền riêng tư, quản trị và chi phí."
  - "Vận dụng khung đánh giá để phân tích tình huống theo dõi tài sản và chuỗi cung ứng."
  - "Liệt kê trường hợp không nên dùng blockchain và đề xuất phương án phù hợp."
prerequisites:
  - "Khả năng mở rộng và kiến trúc nhiều lớp"
assessment: true
---

# Chọn nơi blockchain tạo giá trị
> [!SUMMARY] Tóm tắt nhanh
> Bài này đưa ra khung để chọn blockchain khi nhiều bên cần phối hợp mà không muốn phụ thuộc hoàn toàn vào một bên giữ sổ cái. Đánh giá cả dữ liệu, quyền riêng tư, quản trị và chi phí giúp tránh dùng công nghệ khi cơ sở dữ liệu thông thường đã đủ.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Blockchain có thể giúp nhiều tổ chức cùng xem một lịch sử sự kiện và kiểm tra việc ghi nhận mà không giao toàn quyền cho một đơn vị. Điều đó không tự động làm dữ liệu đầu vào đúng, cũng không xóa bỏ nhu cầu về quy trình pháp lý và quản trị. Sau khi tìm hiểu kiến trúc nhiều lớp, bài này chuyển sang câu hỏi lựa chọn: vấn đề nào thật sự cần blockchain? Ta sẽ cân nhắc lợi ích cùng giới hạn, rồi áp dụng khung đó vào tình huống tài sản và chuỗi cung ứng.

## 2. Mục tiêu học tập
- [ ] Giải thích các điều kiện giúp blockchain tạo giá trị trong một quy trình nhiều bên.
- [ ] So sánh blockchain với cơ sở dữ liệu thông thường theo tin cậy, quyền riêng tư, quản trị và chi phí.
- [ ] Vận dụng khung đánh giá để phân tích tình huống theo dõi tài sản và chuỗi cung ứng.
- [ ] Liệt kê trường hợp không nên dùng blockchain và đề xuất phương án phù hợp.

## 3. Kiến thức cần chuẩn bị
Đọc [Khả năng mở rộng và kiến trúc nhiều lớp](./02-kha-nang-mo-rong-va-kien-truc-nhieu-lop.md). Hai ý cần nhớ: blockchain là sổ cái được nhiều nút duy trì theo quy tắc chung; khả năng ghi và xử lý của hệ thống có giới hạn, nên lựa chọn kiến trúc kéo theo đánh đổi về hiệu năng, chi phí và mức phân quyền.

## 4. Thử đoán trước
1. Nếu mọi bên đều tin một đơn vị vận hành, blockchain có còn là lựa chọn mặc định không?
2. Ghi dấu thời gian lên blockchain có chứng minh món hàng được khai thác ở nơi đã khai báo không?
3. Dữ liệu nào nên giữ ngoài chuỗi nếu có thông tin cá nhân hoặc bí mật kinh doanh?

## 5. Kiến thức cốt lõi

### 5.1. Giá trị đến từ phối hợp, không phải từ nhãn công nghệ
**Blockchain** (chuỗi khối) là một dạng sổ cái chia sẻ, nơi các bên tuân theo cơ chế chung để ghi và xác nhận sự kiện. Nó đáng cân nhắc khi có nhiều tổ chức độc lập, cần một lịch sử có thể kiểm tra, nhưng không có một bên nào được mọi người chấp nhận làm người ghi sổ duy nhất. Nếu một công ty tự quản lý dữ liệu nội bộ và chịu trách nhiệm về nó, cơ sở dữ liệu tập trung thường đơn giản hơn.

**Immutable ledger** (sổ cái khó sửa đổi) làm cho việc thay đổi lịch sử đã xác nhận trở nên khó khăn và dễ bị phát hiện theo thiết kế. “Khó sửa” không có nghĩa dữ liệu chắc chắn đúng: nếu người nhập khai sai, hệ thống có thể lưu sai một cách bền vững. Cần quy trình xác minh đầu vào, cơ chế sửa sai có dấu vết, và cách xử lý tranh chấp.

### 5.2. Khung đánh giá nhiều chiều
| Câu hỏi | Dấu hiệu blockchain có thể phù hợp | Dấu hiệu cơ sở dữ liệu thường phù hợp |
|---|---|---|
| Nhiều bên | Nhiều tổ chức độc lập cùng ghi hoặc kiểm tra | Một tổ chức chịu trách nhiệm và kiểm soát quy trình |
| Tin cậy | Các bên không muốn trao quyền ghi sổ tuyệt đối cho một bên | Có đơn vị vận hành được các bên tin cậy và chịu trách nhiệm |
| Dữ liệu | Cần lịch sử chia sẻ, kiểm toán được | Cần cập nhật, xóa hoặc sửa linh hoạt trong phạm vi quản trị rõ |
| Riêng tư | Chỉ chia sẻ dữ liệu tối thiểu, có thể công khai phần kiểm chứng | Dữ liệu nhạy cảm cần quyền truy cập chi tiết, thay đổi thường xuyên |
| Quản trị | Có quy tắc chung và cách xử lý nâng cấp, lỗi, thành viên | Một chủ thể có thẩm quyền quyết định và chịu trách nhiệm |
| Chi phí | Lợi ích phối hợp và giảm đối soát bù được chi phí vận hành | Cần giao dịch nhanh, rẻ, hỗ trợ khách hàng và khôi phục đơn giản |

### 5.3. Dữ liệu, quyền riêng tư và quản trị
**Data governance** (quản trị dữ liệu) là tập hợp quy tắc xác định ai được nhập, xem, xác minh và sửa dữ liệu, cũng như cách giải quyết mâu thuẫn. Blockchain không thay thế thỏa thuận giữa các bên. Cần xác định ai vận hành nút, tiêu chuẩn dữ liệu nào được dùng, cách thêm hoặc loại thành viên, quy trình nâng cấp và trách nhiệm khi có lỗi.

**Privacy** (quyền riêng tư) cần được thiết kế từ đầu. Dữ liệu cá nhân hay bí mật thương mại thường không nên ghi trực tiếp lên sổ cái khó thay đổi. Có thể lưu dữ liệu chi tiết trong hệ thống có kiểm soát truy cập, còn trên chuỗi chỉ ghi mã tham chiếu hoặc dấu kiểm chứng cần thiết. Mã tham chiếu cũng có thể tiết lộ thông tin nếu liên kết được với danh tính, nên phải đánh giá nguy cơ tái nhận dạng.

### 5.4. Vật thật và dữ liệu số
Blockchain có thể ghi ai chuyển giao quyền sở hữu theo quy trình đã thống nhất, nhưng bản thân nó không nhìn thấy viên kim cương hay kiện hàng. Cần gắn sự kiện vật lý với dữ liệu số bằng kiểm định, mã định danh, niêm phong, cảm biến hoặc bên xác nhận. Mỗi phương thức đều có điểm yếu: nhãn có thể bị tráo, cảm biến có thể sai, và bên kiểm định có thể mắc lỗi hoặc có xung đột lợi ích.

### 5.5. Quy trình quyết định
```mermaid
flowchart TD
A["Nhiều bên độc lập?"] --> B["Cần lịch sử chia sẻ?"]
A --> C["Một đơn vị đáng tin cậy?"]
B --> D["Đánh giá blockchain"]
C --> E["Ưu tiên cơ sở dữ liệu"]
D --> F["Kiểm tra riêng tư và chi phí"]
F --> G["Chọn phương án phù hợp"]
```

## 6. Giải thích chi tiết
Trước hết, xác định vấn đề vận hành thay vì bắt đầu bằng câu “đưa lên blockchain”. Có thể các bên đang nhập cùng dữ liệu vào nhiều hệ thống, đối soát tốn công, không thống nhất thứ tự sự kiện hoặc tranh cãi về lịch sử. Nếu chỉ cần một giao diện tra cứu tốt hơn, API và cơ sở dữ liệu dùng chung có thể giải quyết vấn đề với ít phức tạp hơn.

Tiếp theo, hỏi liệu các bên có thực sự độc lập và bất đồng về quyền kiểm soát hay không. Nhiều phòng ban trong một công ty không nhất thiết cần mạng blockchain: họ vẫn có thể dùng phân quyền, nhật ký kiểm toán và sao lưu trong một hệ thống tập trung. Ngược lại, nếu các tổ chức cạnh tranh cần cùng ghi nhận chuyển giao, cơ chế chia sẻ có thể giảm phụ thuộc vào người trung gian. Tuy nhiên, mạng permissioned (mạng có cấp quyền) vẫn cần đơn vị quản trị thành viên và quy tắc tham gia.

Đánh giá dữ liệu trước khi chọn nơi lưu. Hỏi dữ liệu có cần xóa theo yêu cầu, cập nhật khi phát hiện sai, giữ bí mật hay chỉ cần xác nhận rằng một bản ghi không bị đổi. Dữ liệu nhạy cảm nên được hạn chế và lưu ở nơi có quyền truy cập phù hợp; blockchain có thể giữ dấu kiểm chứng, nhưng dấu này không đảm bảo nội dung gốc trung thực.

Cuối cùng, tính tổng chi phí: phát triển, vận hành nút, tích hợp hệ thống, quản trị khóa, kiểm toán, hỗ trợ người dùng, xử lý tranh chấp và nâng cấp. Chi phí không chỉ là phí giao dịch. So sánh với phương án cơ sở dữ liệu có kiểm soát truy cập, nhật ký bất biến và quy trình đối soát. Chỉ chọn blockchain nếu lợi ích phối hợp cụ thể đáng giá phần phức tạp tăng thêm.

> [!TIP] Mẹo đánh giá
> Hãy nêu rõ một quy trình hiện tại đang thất bại ở đâu, ai chịu thiệt hại, và blockchain thay đổi bước nào. Nếu không chỉ ra được thay đổi cụ thể, hãy thử phương án cơ sở dữ liệu trước.

> [!WARNING] Dữ liệu đầu vào
> Sổ cái bền vững không xác thực sự kiện ngoài đời. Với nhà đất, kim cương hay hàng hóa, cần bằng chứng pháp lý hoặc quy trình kiểm định gắn với từng sự kiện.

> [!NOTE] Không nên dùng
> Tránh blockchain khi chỉ có một chủ sở hữu dữ liệu; khi cần sửa hoặc xóa thường xuyên; khi dữ liệu cần giữ bí mật nhưng không có thiết kế bảo vệ phù hợp; hoặc khi các bên chưa thống nhất quản trị. Cũng không nên dùng nếu hệ thống tập trung rẻ, đủ tin cậy và đáp ứng yêu cầu hiệu năng.

## 7. Ví dụ minh họa
Giả sử một nhóm nhà bán lẻ, đơn vị vận chuyển và nhà cung cấp muốn theo dõi lô hàng cà phê từ kho đến cửa hàng. Hiện mỗi bên giữ bảng tính riêng, nên lúc hàng bị chậm, các bên tranh cãi về thời điểm bàn giao.

1. **Xác định các bên:** nhà cung cấp, vận chuyển và nhà bán lẻ là các tổ chức độc lập; mỗi bên có thể ghi nhận một lần nhận hoặc giao.
2. **Đánh giá tin cậy:** không bên nào muốn một đối thủ tự sửa lịch sử chung. Sổ cái chia sẻ có thể giúp mọi bên kiểm tra trình tự sự kiện.
3. **Xác định dữ liệu:** ghi mã lô, thời điểm, bên bàn giao và mã tham chiếu chứng từ. Giá hợp đồng, thông tin cá nhân tài xế và chi tiết thương mại được giữ trong hệ thống hạn chế truy cập.
4. **Kiểm tra liên kết vật lý:** dùng mã lô và quy trình quét khi bàn giao; kiểm tra ngẫu nhiên để giảm khả năng tráo nhãn. Bản ghi vẫn không tự chứng minh nguồn gốc nếu khâu đầu vào gian lận.
5. **So sánh chi phí:** thử nghiệm quy trình và ước lượng chi phí vận hành, tích hợp, xử lý sai lệch. Nếu một đơn vị logistics đã được mọi bên tin cậy và có thể cung cấp nhật ký kiểm toán, cơ sở dữ liệu do đơn vị đó quản lý có thể phù hợp hơn.

Kết luận: blockchain chỉ có lý do rõ ràng nếu các bên cần cùng ghi và kiểm tra lịch sử mà không trao toàn quyền cho một bên. Quyết định cuối cùng phụ thuộc vào quy tắc quản trị và chi phí thực tế.

## 8. Thực hành
**Đề:** Giả sử một phòng khám muốn quản lý lịch hẹn và hồ sơ bệnh nhân. Hãy chọn blockchain hoặc cơ sở dữ liệu thông thường, rồi nêu lý do theo các tiêu chí: số bên, tin cậy, riêng tư, sửa dữ liệu, quản trị và chi phí.

- [ ] Xác định ai sở hữu và nhập dữ liệu.
- [ ] Nêu dữ liệu nào cần giữ bí mật hoặc sửa được.
- [ ] So sánh ít nhất hai phương án.
- [ ] Đưa ra lựa chọn cùng một điều kiện có thể làm lựa chọn thay đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Phương án mặc định hợp lý là cơ sở dữ liệu có kiểm soát truy cập do phòng khám quản lý, vì đây là dữ liệu nhạy cảm, cần quyền truy cập theo vai trò và có thể cần cập nhật khi hồ sơ sai. Phòng khám có thể dùng nhật ký kiểm toán và sao lưu. Nếu nhiều cơ sở độc lập cần cùng xác minh một số sự kiện mà không có đơn vị quản trị chung, có thể đánh giá sổ cái chia sẻ cho dữ liệu tối thiểu; hồ sơ chi tiết vẫn cần được bảo vệ ngoài chuỗi. Cần có quy trình đồng thuận, phân quyền và xử lý sai sót trước khi triển khai.

</details>

## 9. Những lỗi thường gặp
- **Nhầm khó sửa với đúng:** sổ cái khiến thay đổi dễ bị phát hiện; nó không xác minh sự thật đầu vào.
- **Nhầm nhiều người dùng với nhiều bên độc lập:** nhiều tài khoản trong một tổ chức vẫn có thể do một đơn vị quản trị.
- **Nhầm minh bạch với công khai mọi dữ liệu:** chia sẻ lịch sử không đồng nghĩa đăng thông tin nhạy cảm lên mạng.
- **Nhầm giảm trung gian với không cần quản trị:** mạng vẫn cần quy tắc thành viên, nâng cấp và xử lý tranh chấp.

## 10. Giải thích bằng lời của bạn
1. Vì sao số lượng người dùng không đủ để kết luận cần blockchain?
2. Khi nào lịch sử khó sửa có ích cho nhiều tổ chức?
3. Vì sao dấu kiểm chứng trên chuỗi không bảo đảm dữ liệu vật lý đúng?
4. Hãy nêu một lý do khiến cơ sở dữ liệu thường phù hợp hơn.

## 11. Câu hỏi ôn tập

### Câu 1

Tình huống nào là lý do rõ nhất để cân nhắc blockchain?

A. Một nhóm tổ chức độc lập cần cùng ghi nhận chuyển giao và không muốn một bên tự kiểm soát lịch sử  
B. Một cá nhân muốn lưu danh sách việc cần làm riêng trên điện thoại  
C. Một cửa hàng cần đổi màu giao diện quản lý kho  
D. Một công ty muốn tăng dung lượng ổ cứng máy chủ  

**Đáp án:** A. **Giải thích:** Nhiều bên độc lập cần lịch sử chung mà không trao quyền tuyệt đối cho một bên là trường hợp có thể tạo giá trị. Các lựa chọn còn lại không đòi hỏi cơ chế sổ cái chia sẻ.

### Câu 2

Điều nào đúng về dữ liệu đầu vào của sổ cái blockchain?

A. Dữ liệu được ghi lên chuỗi tự động trở thành sự thật pháp lý  
B. Tính khó sửa giúp bảo vệ lịch sử, nhưng không tự xác minh sự kiện ngoài đời  
C. Dữ liệu sai sẽ tự được mạng lưới phát hiện trong mọi trường hợp  
D. Dấu thời gian thay thế được mọi kiểm định vật lý  

**Đáp án:** B. **Giải thích:** Cơ chế sổ cái bảo vệ và cho phép kiểm tra bản ghi theo quy tắc mạng; độ đúng của sự kiện cần quy trình xác minh riêng. Các phương án khác gán cho blockchain năng lực tự xác thực không có.

### Câu 3

Một tổ chức duy nhất quản lý dữ liệu nội bộ, cần sửa bản ghi theo quy trình và chịu trách nhiệm với người dùng. Phương án nào thường phù hợp hơn?

A. Sổ cái công khai cho mọi bản ghi nội bộ  
B. Mạng nhiều nút không có quy tắc thành viên  
C. Cơ sở dữ liệu có phân quyền và nhật ký kiểm toán  
D. Ghi mọi thay đổi lên nhiều blockchain khác nhau  

**Đáp án:** C. **Giải thích:** Một chủ thể chịu trách nhiệm có thể dùng cơ sở dữ liệu và nhật ký kiểm toán để đáp ứng nhu cầu với ít phức tạp hơn. Các lựa chọn còn lại không giải quyết nhu cầu được nêu.

### Câu 4

Vì sao thông tin cá nhân hoặc bí mật thương mại thường không nên ghi trực tiếp lên sổ cái khó sửa đổi?

A. Vì blockchain không thể lưu văn bản  
B. Vì mọi dữ liệu trên mạng đều tự bị xóa sau khi xác nhận  
C. Vì dữ liệu ngoài chuỗi không thể được kiểm chứng  
D. Vì việc sửa hoặc hạn chế truy cập về sau có thể khó, còn dữ liệu có thể bị lộ hoặc liên kết lại  

**Đáp án:** D. **Giải thích:** Sổ cái khó sửa đổi làm phức tạp việc thay đổi và kiểm soát dữ liệu nhạy cảm. Cần tối thiểu hóa dữ liệu công khai và đánh giá cả nguy cơ liên kết mã tham chiếu với danh tính.

### Câu 5

Khi đánh giá blockchain, chi phí vận hành nút và tích hợp hệ thống là các yếu tố cần tính đến. (chọn nhiều)

A. Cần tính công sức quản trị khóa và hỗ trợ người dùng  
B. Chỉ cần so sánh phí giao dịch, mọi chi phí khác không liên quan  
C. Cần cân nhắc kiểm toán, nâng cấp và xử lý tranh chấp  
D. Nên so sánh với cơ sở dữ liệu có nhật ký kiểm toán  

**Đáp án:** A, C, D. **Giải thích:** Chi phí toàn phần gồm vận hành, bảo mật, kiểm toán, hỗ trợ, nâng cấp và giải quyết tranh chấp; đối chiếu với phương án cơ sở dữ liệu giúp đánh giá lợi ích thực. B bỏ qua nhiều khoản đáng kể.

### Câu 6

Đúng hay sai: Dùng blockchain để theo dõi lô hàng tự nó chứng minh hàng hóa được sản xuất đúng nơi đã khai báo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Blockchain ghi nhận thông tin được cung cấp theo quy trình, nhưng không tự xác thực nơi sản xuất. Cần kiểm định hoặc cơ chế xác nhận gắn dữ liệu với hàng hóa vật lý.

### Câu 7

Nêu hai điều kiện khiến cơ sở dữ liệu thông thường có thể phù hợp hơn blockchain.

**Đáp án:** Cơ sở dữ liệu thường phù hợp khi một tổ chức đáng tin cậy chịu trách nhiệm quản lý, hoặc khi dữ liệu nhạy cảm cần quyền truy cập chi tiết và thường xuyên được sửa. Nó cũng có thể phù hợp khi lợi ích phối hợp của blockchain không bù được chi phí và độ phức tạp tăng thêm.

## 12. Tóm tắt kiến thức
- Blockchain có thể tạo giá trị khi nhiều bên độc lập cần cùng kiểm tra lịch sử mà không trao toàn quyền cho một bên.
- Sổ cái khó sửa không làm cho dữ liệu đầu vào tự động đúng.
- Quyền riêng tư, quản trị thành viên, xử lý sai sót và nâng cấp cần được thiết kế rõ.
- So sánh tổng chi phí và lợi ích với cơ sở dữ liệu có phân quyền, nhật ký kiểm toán.
- Khi một chủ thể đáng tin cậy kiểm soát quy trình, dữ liệu cần sửa linh hoạt hoặc yêu cầu riêng tư cao, cơ sở dữ liệu thường là lựa chọn phù hợp.

## 13. Tài liệu tham khảo
- Nền tảng Blockchain và Web3
- Distributed Ledger Technology: Beyond Blockchain
- Database Systems: The Complete Book
- Data Governance
- Privacy by Design

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Mở rộng và đánh giá](./04-on-tap-mo-rong-va-danh-gia.md) để hệ thống hóa cách xem xét kiến trúc, ứng dụng và đánh đổi trước khi chọn giải pháp.
