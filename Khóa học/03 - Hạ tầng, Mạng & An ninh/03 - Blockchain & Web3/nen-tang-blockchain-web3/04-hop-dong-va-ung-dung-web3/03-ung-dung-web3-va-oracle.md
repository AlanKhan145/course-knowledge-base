---
id: "blockchain--17"
title: "Ứng dụng Web3 và oracle"
description: "Giải thích cách ứng dụng Web3 phối hợp giao diện, hợp đồng thông minh và dữ liệu ngoài chuỗi, đồng thời nhận diện giới hạn của oracle."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "oracle", "dapp"]
objectives:
  - "Giải thích vai trò của DApp và các thành phần chính trong một ứng dụng Web3."
  - "So sánh ở mức khái niệm DeFi, NFT, DAO và token hóa."
  - "Mô tả cách oracle chuyển dữ liệu ngoài chuỗi tới hợp đồng thông minh."
  - "Nhận diện rủi ro từ nguồn dữ liệu, quy trình cập nhật và thiết kế ứng dụng."
prerequisites:
  - "Đọc hiểu hợp đồng thông minh bằng Solidity"
assessment: true
---

# Ứng dụng Web3 và oracle
> [!SUMMARY] Tóm tắt nhanh
> Ứng dụng Web3 kết hợp giao diện, ví, hợp đồng thông minh và đôi khi cả dữ liệu ngoài blockchain. Hiểu oracle giúp ta thấy dữ liệu đưa vào hợp đồng có thể hữu ích nhưng vẫn cần được kiểm tra về nguồn gốc, độ trễ và cách xử lý sai lệch.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Hợp đồng thông minh có thể thực thi quy tắc trên blockchain, nhưng thường không tự truy cập Internet hay tự xác nhận sự kiện ngoài đời. Một ứng dụng Web3 vì thế cần phối hợp nhiều thành phần: người dùng, giao diện, ví, hợp đồng và đôi khi là dịch vụ cung cấp dữ liệu. Các ứng dụng có thể phục vụ trao đổi tài sản, ghi nhận vật phẩm số, phối hợp quản trị hoặc biểu diễn quyền lợi dưới dạng token. Bài này nối kiến thức về hợp đồng Solidity với cách ứng dụng hoạt động trong thực tế và tập trung vào điểm nối giữa blockchain với thế giới bên ngoài: oracle.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của DApp và các thành phần chính trong một ứng dụng Web3.
- [ ] So sánh ở mức khái niệm DeFi, NFT, DAO và token hóa.
- [ ] Mô tả cách oracle chuyển dữ liệu ngoài chuỗi tới hợp đồng thông minh.
- [ ] Nhận diện rủi ro từ nguồn dữ liệu, quy trình cập nhật và thiết kế ứng dụng.

## 3. Kiến thức cần chuẩn bị
Đọc [Đọc hiểu hợp đồng thông minh bằng Solidity](./02-doc-hieu-hop-dong-thong-minh-bang-solidity.md). Hai ý cần nhớ: hợp đồng lưu trạng thái và thực thi quy tắc theo giao dịch; lời gọi làm thay đổi trạng thái thường cần được gửi và xác nhận trên mạng. Giao diện có thể giúp người dùng tương tác, nhưng bản thân giao diện không phải toàn bộ ứng dụng.

## 4. Thử đoán trước
1. Nếu hợp đồng không thể tự mở một trang tin tức, làm sao nó biết giá của một tài sản?
2. Giao diện đẹp có đủ chứng minh rằng ứng dụng Web3 an toàn không?
3. Token đại diện cho quyền biểu quyết có tự động khiến quyết định của DAO công bằng không?

## 5. Kiến thức cốt lõi

### 5.1. DApp và các lớp của ứng dụng
**Decentralized application (DApp, ứng dụng phi tập trung)** là ứng dụng có một phần logic hoặc trạng thái được vận hành bằng hợp đồng trên blockchain. Người dùng thường xem giao diện ở trình duyệt, kết nối ví để đọc dữ liệu hoặc ký giao dịch. Một số phần khác như lưu trữ tệp, máy chủ giao diện hay lập chỉ mục dữ liệu vẫn có thể dựa vào dịch vụ tập trung.

```mermaid
flowchart LR
  A["Người dùng"] --> B["Giao diện"]
  B --> C["Ví và chữ ký"]
  C --> D["Hợp đồng thông minh"]
  D --> E["Trạng thái blockchain"]
  D --> F["Oracle khi cần dữ liệu ngoài"]
```

DApp không đồng nghĩa với việc mọi thành phần đều phi tập trung. Nếu máy chủ giao diện ngừng hoạt động, hợp đồng có thể vẫn tồn tại nhưng nhiều người dùng khó truy cập. Ngược lại, chỉ có một hợp đồng trên chuỗi chưa chắc đã tạo thành ứng dụng dễ dùng.

### 5.2. Một số dạng ứng dụng Web3
**Decentralized finance (DeFi, tài chính phi tập trung)** dùng hợp đồng để thực hiện các quy tắc tài chính như trao đổi token hoặc cho vay. Điều đó không loại bỏ rủi ro: người dùng vẫn có thể chịu lỗi hợp đồng, thanh khoản thấp, dữ liệu giá sai hoặc biến động tài sản.

**Non-fungible token (NFT, token không thể thay thế)** là token có định danh riêng hoặc thuộc tính khiến mỗi đơn vị được phân biệt trong một hệ thống. NFT có thể được dùng để ghi nhận vật phẩm số, vé hoặc chứng nhận. Sở hữu token không mặc nhiên đồng nghĩa với sở hữu bản quyền, quyền sử dụng hay tệp nội dung liên quan; quyền cụ thể phụ thuộc vào quy định và cách thiết kế.

**Decentralized autonomous organization (DAO, tổ chức tự trị phi tập trung)** là cách phối hợp cộng đồng thông qua quy tắc, thường có đề xuất và biểu quyết bằng token hoặc cơ chế khác. Hợp đồng có thể thực thi một số kết quả, nhưng con người vẫn quyết định quy tắc, tham gia quản trị và xử lý tình huống bất thường.

**Tokenization (token hóa)** là biểu diễn một quyền, tài sản hoặc đơn vị giá trị bằng token trên một hệ thống blockchain. Token có thể giúp ghi nhận và chuyển giao trạng thái số; nó không tự tạo ra quyền pháp lý đối với tài sản ngoài đời. Cần xác định ai công nhận quyền đó, dữ liệu nào chứng minh nó và việc thực thi dựa vào cơ chế nào.

### 5.3. Oracle làm cầu nối dữ liệu
**Oracle (bộ cung cấp dữ liệu cho hợp đồng)** là thành phần hoặc quy trình đưa thông tin ngoài chuỗi vào hệ thống blockchain. Dữ liệu có thể là giá, kết quả sự kiện, thời tiết hoặc trạng thái của một quy trình. Oracle không làm cho dữ liệu tự nhiên trở thành đúng; nó chỉ cung cấp một cơ chế để hợp đồng nhận dữ liệu theo định dạng và quy tắc đã định.

Một oracle có thể được vận hành bởi một bên, nhiều bên cùng báo cáo, hoặc dùng dịch vụ tổng hợp dữ liệu. Khi hợp đồng nhận một giá trị, nó thường không thể tự suy ra giá trị ấy có phản ánh thực tế hay không. Vì vậy, thiết kế cần quan tâm nguồn, thời điểm cập nhật, cách phát hiện dữ liệu bất thường và hành động khi dữ liệu không sẵn sàng.

| Thành phần | Việc chính | Giới hạn cần nhớ |
|---|---|---|
| Giao diện DApp | Hiển thị thông tin, tạo yêu cầu tương tác | Có thể lỗi, bị thay đổi hoặc phụ thuộc máy chủ |
| Hợp đồng | Áp dụng quy tắc và cập nhật trạng thái trên chuỗi | Chỉ xử lý dữ liệu nó nhận được |
| Oracle | Đưa dữ liệu ngoài chuỗi tới hợp đồng | Có thể trễ, sai, bị thao túng hoặc ngừng cập nhật |
| Người dùng và quản trị | Ký giao dịch, đặt quy tắc, giám sát | Có thể hiểu nhầm, thao tác sai hoặc tập trung quyền lực |

## 6. Giải thích chi tiết
Oracle tạo ra một điểm tin cậy ở ranh giới giữa hai môi trường. Blockchain có thể giúp nhiều nút kiểm tra rằng một giá trị đã được ghi nhận và hợp đồng xử lý nó theo cùng quy tắc. Tuy nhiên, điều đó không chứng minh dữ liệu ban đầu đúng. Nếu một nguồn báo giá sai, việc ghi giá ấy lên chuỗi vẫn có thể được xác minh là đã xảy ra mà không thể biến nó thành giá thật.

**Data freshness (độ mới của dữ liệu)** quan trọng khi ứng dụng dùng thông tin thay đổi nhanh. Giá cũ có thể khiến hợp đồng tính sai mức thế chấp hoặc điều kiện thanh toán. Ứng dụng nên có quy tắc xác định dữ liệu quá cũ, giá trị ngoài biên hợp lý hoặc nguồn không phản hồi; một hành động an toàn có thể là tạm dừng một chức năng thay vì tiếp tục với dữ liệu không đáng tin.

> [!WARNING] Dữ liệu không tự đúng
> Nhiều nguồn có thể giảm phụ thuộc vào một điểm báo cáo, nhưng không bảo đảm các nguồn độc lập hoặc không cùng mắc lỗi. Cần xem xét cách chọn nguồn, tổng hợp và xử lý bất đồng.

> [!TIP] Lần theo đường dữ liệu
> Khi đánh giá một chức năng, hãy hỏi dữ liệu đến từ đâu, ai cập nhật, cập nhật lúc nào, hợp đồng kiểm tra điều kiện gì và điều gì xảy ra khi dữ liệu thiếu hoặc bất thường.

Ngoài oracle, rủi ro ứng dụng còn nằm ở hợp đồng, quyền quản trị, khóa của người dùng, giao diện và dịch vụ phụ trợ. Chẳng hạn, người dùng có thể ký nhầm giao dịch do giao diện hiển thị thiếu thông tin; hoặc một quản trị viên có quyền nâng cấp hợp đồng có thể thay đổi cách hệ thống hoạt động. Phân quyền, kiểm toán, giám sát và quy trình ứng phó là các lớp giảm rủi ro, không phải lời bảo đảm tuyệt đối.

## 7. Ví dụ minh họa
Giả sử một ứng dụng cho phép hợp đồng tự động thanh toán khi một điều kiện thời tiết được xác nhận tại một địa điểm.

1. Nhà thiết kế xác định sự kiện cần đo, đơn vị, khu vực và thời điểm áp dụng. Lý do: một con số không có ngữ cảnh có thể bị diễn giải sai.
2. Oracle nhận báo cáo từ các nguồn thời tiết đã chọn và chuyển kết quả theo định dạng mà hợp đồng hiểu. Lý do: hợp đồng không tự truy cập các nguồn đó.
3. Hợp đồng kiểm tra rằng dữ liệu cập nhật đủ mới và nằm trong giới hạn hợp lệ. Nếu thiếu dữ liệu, nó có thể chờ hoặc chuyển sang trạng thái cần xử lý thay vì tự suy đoán.
4. Khi điều kiện đạt, hợp đồng áp dụng quy tắc thanh toán đã công bố. Người dùng vẫn cần hiểu điều khoản, nguồn dữ liệu và cách giải quyết tranh chấp.

Ví dụ này cho thấy oracle nối dữ liệu với hành động tự động, đồng thời đặt ra câu hỏi về nguồn tin, thời điểm và trách nhiệm nếu dữ liệu không phản ánh đúng sự kiện.

## 8. Thực hành
Một nhóm đang thiết kế DApp ghi nhận quyền vào một sự kiện bằng NFT và dùng oracle xác nhận sự kiện đã diễn ra để mở một chức năng hậu sự kiện. Hãy tự lập sơ đồ ngắn hoặc ghi câu trả lời cho từng mục:

- [ ] Nêu phần nào nằm trên blockchain và phần nào có thể ở ngoài chuỗi.
- [ ] Chỉ rõ dữ liệu oracle cần cung cấp và ít nhất hai rủi ro của dữ liệu đó.
- [ ] Nêu một cách xử lý khi oracle không cập nhật đúng hạn.
- [ ] Giải thích vì sao NFT không tự chứng minh bản quyền đối với nội dung sự kiện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một thiết kế có thể lưu trạng thái vé hoặc quyền truy cập dưới dạng NFT trên chuỗi, còn giao diện và nội dung sự kiện được lưu ngoài chuỗi. Oracle cần cung cấp xác nhận sự kiện theo định danh và thời điểm đã thống nhất. Rủi ro gồm báo cáo sai, cập nhật trễ hoặc nguồn không sẵn có. Hợp đồng có thể chờ dữ liệu mới hoặc khóa tạm thời chức năng liên quan. NFT ghi nhận token và trạng thái của nó; quyền tác giả hay quyền khai thác nội dung cần được xác định riêng bằng thỏa thuận và quy định áp dụng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm DApp với ứng dụng hoàn toàn phi tập trung** — kiểm tra từng lớp như giao diện, lưu trữ, hợp đồng và quản trị.
- **Nhầm oracle với bằng chứng sự thật** — oracle vận chuyển hoặc tổng hợp dữ liệu; chất lượng còn phụ thuộc nguồn và quy trình.
- **Nhầm NFT với bản quyền** — token có định danh riêng không tự cấp quyền pháp lý đối với nội dung.
- **Nhầm DAO với không có người quản lý** — quy tắc quản trị vẫn do con người thiết kế và có thể tập trung quyền lực.

## 10. Giải thích bằng lời của bạn
1. DApp gồm những thành phần nào, và phần nào có thể vẫn phụ thuộc dịch vụ tập trung?
2. DeFi, NFT, DAO và token hóa giải quyết những nhu cầu khái niệm nào?
3. Vì sao hợp đồng cần oracle khi điều kiện phụ thuộc dữ liệu ngoài chuỗi?
4. Bạn sẽ kiểm tra những gì trước khi tin một dữ liệu oracle?

## 11. Câu hỏi ôn tập

### Câu 1
DApp là gì?

A. Ứng dụng có một phần logic hoặc trạng thái được vận hành bằng hợp đồng trên blockchain  
B. Bất kỳ trang web nào hiển thị địa chỉ ví và giá token  
C. Một blockchain chỉ có một người dùng duy nhất  
D. Một ví điện tử không thể kết nối với hợp đồng  

**Đáp án:** A. **Giải thích:** DApp thường kết hợp giao diện với logic hoặc trạng thái trên chuỗi; chỉ có giao diện liên quan đến ví chưa đủ để định nghĩa ứng dụng.

### Câu 2
Oracle có vai trò nào trong ứng dụng Web3?

A. Bảo đảm mọi hợp đồng không còn lỗi lập trình  
B. Đưa dữ liệu ngoài chuỗi tới hợp đồng theo một cơ chế đã định  
C. Thay thế chữ ký của người dùng trong mọi giao dịch  
D. Khiến dữ liệu sai trở thành đúng sau khi ghi lên blockchain  

**Đáp án:** B. **Giải thích:** Oracle giúp hợp đồng nhận dữ liệu bên ngoài; nó không bảo đảm dữ liệu đúng hoặc loại bỏ lỗi hợp đồng.

### Câu 3
Đúng hay sai: Nhận định sau đúng hay sai: NFT tự động trao bản quyền đối với nội dung được liên kết với token.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** NFT ghi nhận token và thuộc tính trong hệ thống; quyền bản quyền cần được quy định và chuyển giao theo cơ chế riêng.

### Câu 4
Đâu là lý do phù hợp để dùng cơ chế kiểm tra độ mới của dữ liệu oracle?

A. Để bảo đảm không cần kiểm tra hợp đồng nữa  
B. Để cho phép dữ liệu cũ luôn được ưu tiên  
C. Để tránh tiếp tục xử lý dựa trên dữ liệu đã quá cũ  
D. Để biến dữ liệu ngoài chuỗi thành dữ liệu do người dùng ký  

**Đáp án:** C. **Giải thích:** Với dữ liệu thay đổi theo thời gian, giá trị cũ có thể khiến quy tắc hợp đồng được áp dụng sai.

### Câu 5
Những yếu tố nào có thể tạo rủi ro khi ứng dụng Web3 dùng oracle? (chọn nhiều)

A. Một nguồn dữ liệu duy nhất có thể sai hoặc ngừng hoạt động  
B. Nhiều nguồn luôn đồng nghĩa với dữ liệu hoàn toàn chính xác  
C. Dữ liệu có thể cập nhật trễ so với sự kiện cần phản ánh  
D. Quy tắc tổng hợp có thể xử lý bất đồng giữa các nguồn chưa phù hợp  

**Đáp án:** A, C, D. **Giải thích:** Nguồn đơn, độ trễ và cách tổng hợp đều cần đánh giá; nhiều nguồn không bảo đảm chính xác tuyệt đối.

### Câu 6
Đúng hay sai: Nhận định sau đúng hay sai: Một hợp đồng có thể tự xác nhận sự kiện ngoài đời chỉ vì trạng thái của nó được nhiều nút blockchain kiểm tra.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các nút có thể kiểm tra việc thực thi theo dữ liệu hợp đồng nhận được, nhưng điều đó không xác minh sự kiện ngoài đời nếu thiếu cơ chế dữ liệu phù hợp.

### Câu 7
Giả sử một DAO bỏ phiếu bằng token và một nhóm nhỏ nắm phần lớn quyền biểu quyết. Người đánh giá nên rút ra kết luận nào?

A. Cơ chế bỏ phiếu tự động bảo đảm quyền lực được phân bổ đều  
B. DAO không còn cần quy tắc hoặc người tham gia  
C. Token biểu quyết chỉ là vật phẩm sưu tầm, không ảnh hưởng quyết định  
D. Cần xem xét phân bổ quyền lực và quy tắc quản trị, không chỉ tên gọi DAO  

**Đáp án:** D. **Giải thích:** Cách phân bổ token có thể tập trung ảnh hưởng; cần đánh giá cấu trúc quản trị thực tế.

### Câu 8
Vì sao token hóa một tài sản ngoài đời không tự tạo ra quyền pháp lý đối với tài sản đó?

**Đáp án:** Token có thể ghi nhận một trạng thái hoặc quyền trong hệ thống blockchain, nhưng việc ai công nhận quyền đối với tài sản ngoài đời và cách thực thi quyền đó phụ thuộc vào thỏa thuận, quy định và cơ chế liên quan.

## 12. Tóm tắt kiến thức
- DApp thường ghép giao diện, ví, hợp đồng và trạng thái blockchain; một số thành phần vẫn có thể tập trung.
- DeFi, NFT, DAO và token hóa là các cách dùng Web3 với mục tiêu và giới hạn khác nhau.
- Oracle đưa dữ liệu ngoài chuỗi đến hợp đồng, nhưng không tự chứng minh dữ liệu đó đúng.
- Độ mới, nguồn dữ liệu, cách tổng hợp và xử lý khi thiếu dữ liệu đều ảnh hưởng đến kết quả.
- Đánh giá ứng dụng cần xét cả hợp đồng, giao diện, quyền quản trị và trải nghiệm người dùng.

## 13. Tài liệu tham khảo
- Nền tảng Blockchain và Web3
- Ethereum Whitepaper
- Smart Contracts and Decentralized Applications
- Oracle Problem
- Decentralized Finance
- Non-fungible Tokens
- Decentralized Autonomous Organizations
- Tokenization

## 14. Bài học tiếp theo
Học tiếp [Rủi ro bảo mật, pháp lý và trách nhiệm](./04-rui-ro-bao-mat-phap-ly-va-trach-nhiem.md) để xem xét cách rủi ro kỹ thuật và cách thiết kế ứng dụng liên hệ với trách nhiệm của người xây dựng, vận hành và sử dụng.
