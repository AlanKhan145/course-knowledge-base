---
id: "blockchain--15"
title: "Hợp đồng thông minh và máy ảo"
description: "Giải thích được hợp đồng thông minh thay đổi trạng thái ra sao, máy ảo thực thi thế nào và vì sao giao dịch bị giới hạn bởi phí cùng dữ liệu ngoài chuỗi."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "hop-dong-thong-minh", "may-ao"]
objectives:
  - "Giải thích hợp đồng thông minh và trạng thái trên blockchain."
  - "Mô tả cách giao dịch gọi hàm được thực thi bởi máy ảo."
  - "So sánh tính xác định với việc đọc dữ liệu ngoài chuỗi."
  - "Phân tích vai trò của phí thực thi và giới hạn của hợp đồng thông minh."
prerequisites:
  - "Ôn tập: Tiền mã hóa và giao dịch"
assessment: true
---

# Hợp đồng thông minh và máy ảo
> [!SUMMARY] Tóm tắt nhanh
> Hợp đồng thông minh là chương trình chạy theo quy tắc của blockchain, có thể cập nhật trạng thái khi nhận giao dịch hợp lệ. Hiểu máy ảo, phí và giới hạn dữ liệu giúp bạn biết chương trình có thể làm gì, cũng như điều gì cần nguồn dữ liệu bên ngoài.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Blockchain có thể lưu và xác minh giao dịch; một số mạng còn cho phép giao dịch kích hoạt chương trình. Chương trình ấy thường được gọi là hợp đồng thông minh, dù nó không nhất thiết là hợp đồng pháp lý hay tự hiểu ý định của con người. Khi nhiều người cùng gửi yêu cầu lên mạng, các nút cần thực thi chúng theo một quy tắc thống nhất. Bài này nối kiến thức về giao dịch với cách chương trình và máy ảo xử lý trạng thái; bài kế tiếp sẽ đọc cấu trúc hợp đồng bằng Solidity.

## 2. Mục tiêu học tập
- [ ] Giải thích hợp đồng thông minh và trạng thái trên blockchain.
- [ ] Mô tả cách giao dịch gọi hàm được thực thi bởi máy ảo.
- [ ] So sánh tính xác định với việc đọc dữ liệu ngoài chuỗi.
- [ ] Phân tích vai trò của phí thực thi và giới hạn của hợp đồng thông minh.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Ôn tập: Tiền mã hóa và giao dịch](../03-tien-ma-hoa-va-giao-dich/05-on-tap-tien-ma-hoa-va-giao-dich.md). Hai ý cần nhớ là giao dịch được ký để thể hiện sự cho phép của người gửi, và mạng cần đạt đồng thuận về thứ tự cũng như kết quả giao dịch. Bài này không đòi hỏi bạn biết lập trình.

## 4. Thử đoán trước
1. Nếu một hàm trong hợp đồng chỉ đọc dữ liệu, liệu mọi lần gọi đều cần cập nhật blockchain?
2. Vì sao các nút phải nhận cùng một kết quả khi xử lý một giao dịch?
3. Hợp đồng có thể tự biết nhiệt độ ngoài đời thực đang là bao nhiêu không?

## 5. Kiến thức cốt lõi

### 5.1. Hợp đồng thông minh là chương trình theo quy tắc giao thức
**Smart contract** (hợp đồng thông minh) là chương trình được triển khai lên blockchain và được thực thi theo quy tắc của giao thức. Chương trình có mã, dữ liệu lưu trữ và các hàm để người dùng hoặc chương trình khác yêu cầu xử lý. “Thông minh” không có nghĩa là có trí tuệ: hợp đồng chỉ làm điều mà mã và trạng thái cho phép.

Hợp đồng cũng không tự chạy chỉ vì thời gian trôi qua. Thông thường, một giao dịch phải gọi hàm hoặc kích hoạt một đường thực thi thì mạng mới xử lý. Một giao dịch có thể thất bại nếu điều kiện trong mã không thỏa, chẳng hạn người gọi không có quyền hoặc số dư không đủ.

### 5.2. Trạng thái là dữ liệu được chương trình duy trì
**State** (trạng thái) là dữ liệu hiện tại mà giao thức ghi nhận cho hợp đồng hoặc tài khoản. Ví dụ, hợp đồng có thể lưu số dư từng địa chỉ, chủ sở hữu một vật phẩm số hoặc trạng thái “đang mở/đã đóng” của một quy trình. Khi giao dịch hợp lệ làm thay đổi dữ liệu này, kết quả được phản ánh vào trạng thái mới của blockchain.

Có thể hình dung một hàm như phép biến đổi: nhận trạng thái hiện tại và dữ liệu giao dịch, kiểm tra điều kiện, rồi trả về trạng thái tiếp theo cùng kết quả thực thi. Giao dịch đọc mà không ghi thường không tạo thay đổi trạng thái; cách gọi và cách mạng thu phí phụ thuộc giao thức.

### 5.3. Giao dịch gọi hàm và máy ảo
**Transaction** (giao dịch) có thể chứa địa chỉ hợp đồng, dữ liệu chỉ định hàm cùng các tham số. Người gửi ký giao dịch, phát tán nó lên mạng; sau khi được đưa vào quá trình xử lý, máy thực thi của mạng kiểm tra và chạy mã tương ứng.

**Virtual machine** (máy ảo) là môi trường thực thi có quy tắc xác định, được các nút triển khai để chạy mã hợp đồng. Chẳng hạn, Ethereum dùng Ethereum Virtual Machine (EVM). Mã Solidity thường được biên dịch thành mã máy ảo; các nút thực thi mã đó theo cùng quy tắc giao thức, chứ không cần chạy một ứng dụng desktop giống nhau.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Counter {
    uint256 public count;

    function increment() external {
        count += 1;
    }
}
```

Trong ví dụ, `count` là dữ liệu trạng thái. Giao dịch gọi `increment` yêu cầu cập nhật nó. Nếu giao dịch được chấp nhận và thực thi thành công, giá trị sẽ tăng một đơn vị; việc gửi giao dịch không đồng nghĩa chắc chắn với thành công.

### 5.4. Tính xác định cho phép các nút thống nhất
**Deterministic execution** (thực thi xác định) nghĩa là cùng mã, trạng thái ban đầu và đầu vào theo giao thức sẽ cho cùng kết quả. Nếu mỗi nút tự lấy một kết quả ngẫu nhiên hoặc dữ liệu cục bộ khác nhau, chúng có thể tạo ra trạng thái không đồng nhất và không thể cùng duy trì sổ cái.

Tính xác định không có nghĩa là mọi giao dịch thành công. Nó nghĩa là các nút xử lý cùng điều kiện theo cùng quy tắc, bao gồm cả kết quả lỗi hoặc hoàn tác trạng thái khi giao dịch thất bại. Thứ tự giao dịch cũng có thể ảnh hưởng trạng thái, nên thứ tự được giao thức đưa vào khối là một phần của đầu vào thực thi.

### 5.5. Phí giới hạn lượng tính toán
**Execution fee** (phí thực thi) là khoản chi phí gắn với việc dùng tài nguyên mạng để xử lý giao dịch. Trên một số mạng, đơn vị đo lượng thao tác thường được gọi là gas. Phí giúp hạn chế việc gửi yêu cầu tính toán vô hạn và bù đắp tài nguyên của mạng; quy tắc cụ thể khác nhau tùy blockchain.

| Khía cạnh | Tác động khi thực thi |
|---|---|
| Đọc dữ liệu | Có thể ít tốn tài nguyên hơn ghi, tùy giao thức |
| Ghi trạng thái | Cần cập nhật dữ liệu được mạng duy trì |
| Vòng lặp hoặc tính toán lớn | Có thể vượt giới hạn tài nguyên hoặc làm phí tăng |
| Giao dịch lỗi | Có thể vẫn tiêu hao tài nguyên và phát sinh phí |

### 5.6. Dữ liệu ngoài chuỗi cần một cầu nối
**Off-chain data** (dữ liệu ngoài chuỗi) là thông tin không được blockchain trực tiếp duy trì trong trạng thái của hợp đồng. Một hợp đồng không thể tự mở kết nối Internet tùy ý rồi tin vào câu trả lời của một website: các nút phải chạy cùng đầu vào để đạt kết quả xác định. Dữ liệu thời tiết, giá thị trường hoặc kết quả sự kiện thường cần một thành phần trung gian cung cấp dữ liệu, như oracle; chủ đề này sẽ được học sau.

```mermaid
flowchart LR
A["Người dùng ký giao dịch"] --> B["Mạng tiếp nhận giao dịch"]
B --> C["Máy ảo thực thi mã"]
C --> D["Kiểm tra điều kiện và phí"]
D --> E["Cập nhật trạng thái"]
```

## 6. Giải thích chi tiết
Máy ảo tạo ra một cách hiểu chung về chương trình. Nếu hợp đồng chạy trên máy tính của một công ty, công ty đó có thể kiểm soát máy chủ và dữ liệu. Khi chương trình được thực thi theo giao thức blockchain, nhiều nút có thể kiểm tra cùng một kết quả. Điều này hữu ích cho quy tắc cần được nhiều bên xác minh, nhưng không làm biến mất lỗi mã, lỗi thiết kế hay tranh chấp ngoài đời thực.

Phí thực thi cũng là một phần thiết kế. Một hợp đồng chỉ cần vài phép kiểm tra thường dễ dự đoán chi phí hơn hợp đồng xử lý dữ liệu lớn hoặc chạy vòng lặp dài. Người viết cần cân nhắc lượng thao tác, dữ liệu lưu lâu dài và khả năng chặn giao dịch. Người dùng cần kiểm tra điều kiện gọi hàm, phí dự kiến và kết quả mà giao dịch có thể tạo ra.

> [!TIP] Đọc luồng xử lý
> Khi xem một hàm, hãy lần lượt tìm đầu vào, điều kiện kiểm tra, dữ liệu trạng thái được đọc hoặc ghi, rồi xem giao dịch có thể thất bại ở đâu.

Một hợp đồng có thể lưu dấu vết hoặc cam kết về dữ liệu, nhưng điều đó không chứng minh dữ liệu ngoài đời là đúng. Ví dụ, ghi nhận “lô hàng đã giao” chỉ có ý nghĩa nếu quy trình nhận thông tin đáng tin cậy. Mạng có thể xác minh giao dịch ghi nhận sự kiện, nhưng không tự quan sát xe tải.

> [!WARNING] Giới hạn dữ liệu
> Blockchain không tự xác nhận sự thật ngoài chuỗi. Nếu hợp đồng phụ thuộc dữ liệu do bên ngoài cung cấp, cần đánh giá nguồn dữ liệu, cơ chế cập nhật và rủi ro khi nguồn sai hoặc ngừng hoạt động.

## 7. Ví dụ minh họa
Giả sử một câu lạc bộ muốn dùng hợp đồng để ghi nhận thành viên đã đăng ký hay chưa.

1. Hợp đồng lưu trạng thái đăng ký theo địa chỉ ví. Đây là dữ liệu mà mạng có thể cùng duy trì.
2. Thành viên ký giao dịch gọi hàm `register`. Chữ ký thể hiện giao dịch được gửi từ khóa tương ứng; nó không chứng minh danh tính ngoài đời.
3. Máy ảo chạy mã với trạng thái hiện tại và đầu vào. Hàm kiểm tra địa chỉ đã đăng ký chưa.
4. Nếu chưa, hợp đồng ghi trạng thái đăng ký. Nếu đã có, hàm có thể từ chối theo điều kiện lập trình.
5. Mạng tính tài nguyên thực thi và áp dụng quy tắc phí. Khi giao dịch được xác nhận, các nút cùng ghi nhận kết quả trạng thái.

Lý do mô hình này hữu ích là nhiều bên có thể kiểm tra cùng quy tắc và lịch sử. Giới hạn là hợp đồng chỉ biết địa chỉ ví và dữ liệu được đưa vào; nó không tự biết người cầm ví có phải thành viên thật hay không. Cần một quy trình xác minh phù hợp nếu danh tính có ý nghĩa.

## 8. Thực hành
Hãy mô tả bằng lời một hợp đồng lưu trạng thái “phiếu đã dùng” cho một sự kiện. Nêu giao dịch gọi hàm, điều kiện kiểm tra, dữ liệu được thay đổi, vai trò của máy ảo, một giới hạn về dữ liệu ngoài chuỗi.

- [ ] Xác định trạng thái ban đầu và trạng thái sau khi dùng phiếu.
- [ ] Nêu đầu vào giao dịch và điều kiện để chấp nhận.
- [ ] Giải thích vì sao các nút cần cùng kết quả thực thi.
- [ ] Nêu một yếu tố có thể khiến giao dịch thất bại hoặc tốn phí.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hợp đồng có thể lưu một cờ cho biết mã phiếu đã dùng hay chưa. Giao dịch gọi hàm gửi mã phiếu; hàm kiểm tra mã hợp lệ và chưa được dùng, sau đó đổi cờ sang đã dùng. Máy ảo giúp các nút thực thi cùng mã trên cùng trạng thái và đầu vào. Giao dịch có thể thất bại nếu mã đã dùng hoặc không hợp lệ, và vẫn có thể tiêu hao tài nguyên thực thi. Nếu việc xác nhận người dự sự kiện dựa vào danh sách ngoài chuỗi, hợp đồng cần một cách nhận dữ liệu đáng tin cậy.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hợp đồng thông minh với hợp đồng pháp lý** — hợp đồng thông minh là chương trình theo giao thức; hiệu lực pháp lý phụ thuộc bối cảnh và quy định liên quan.
- **Nhầm gửi giao dịch với giao dịch thành công** — giao dịch còn phải được mạng xử lý; điều kiện không thỏa có thể khiến thực thi thất bại.
- **Nhầm trạng thái blockchain với sự thật ngoài đời** — trạng thái phản ánh dữ liệu được ghi nhận, không tự bảo đảm dữ liệu ban đầu chính xác.
- **Nhầm máy ảo với một máy chủ duy nhất** — máy ảo là môi trường thực thi theo quy tắc; các nút có thể thực thi để kiểm tra kết quả.

## 10. Giải thích bằng lời của bạn
1. Hợp đồng thông minh là gì, và vì sao tên gọi “thông minh” có thể gây hiểu lầm?
2. Một giao dịch gọi hàm đi qua những bước chính nào?
3. Vì sao tính xác định quan trọng với các nút blockchain?
4. Hãy nêu một loại dữ liệu ngoài chuỗi và lý do hợp đồng không thể tự xác nhận nó.

## 11. Câu hỏi ôn tập

### Câu 1
Hợp đồng thông minh được hiểu chính xác nhất là gì?

A. Chương trình được thực thi theo quy tắc của blockchain  
B. Văn bản pháp lý tự động có hiệu lực tại mọi quốc gia  
C. Máy chủ riêng lưu trữ tài khoản người dùng  
D. Tài sản số luôn có giá trị cố định  

**Đáp án:** A. **Giải thích:** Hợp đồng thông minh là chương trình chạy theo quy tắc giao thức; các phương án khác mô tả những thứ không được bảo đảm bởi định nghĩa này.

### Câu 2
Trong một hợp đồng, “trạng thái” thường chỉ điều gì?

A. Danh sách máy tính đang chạy ứng dụng ví  
B. Dữ liệu hiện tại mà giao thức duy trì cho tài khoản hoặc hợp đồng  
C. Mọi thông tin trên Internet tại thời điểm giao dịch  
D. Mật khẩu bí mật của người triển khai  

**Đáp án:** B. **Giải thích:** Trạng thái là dữ liệu hiện tại được mạng duy trì; nó không phải toàn bộ Internet, máy tính người dùng hay mật khẩu.

### Câu 3
Vì sao thực thi hợp đồng cần tính xác định?

A. Để mọi giao dịch đều thành công  
B. Để không cần lưu trạng thái  
C. Để các nút dùng cùng đầu vào và quy tắc có thể thống nhất kết quả  
D. Để hợp đồng tự đọc website bên ngoài  

**Đáp án:** C. **Giải thích:** Tính xác định cho phép các nút đồng thuận về kết quả; nó không đảm bảo giao dịch thành công và không cấp quyền truy cập dữ liệu ngoài.

### Câu 4
Phí thực thi chủ yếu liên quan đến điều gì? (chọn nhiều)

A. Giới hạn tài nguyên tính toán mà giao dịch sử dụng  
B. Bảo đảm mã hợp đồng không có lỗi  
C. Chi phí xử lý và duy trì hoạt động của mạng  
D. Xác minh danh tính ngoài đời của mọi địa chỉ  

**Đáp án:** A, C. **Giải thích:** Phí gắn với tài nguyên thực thi và cơ chế vận hành mạng; nó không kiểm chứng chất lượng mã hay danh tính đời thực.

### Câu 5
Đúng hay sai: Hợp đồng thông minh có thể tự truy cập Internet tùy ý và mọi nút vẫn chắc chắn nhận cùng kết quả.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Truy cập dữ liệu bên ngoài tùy ý có thể khiến các nút nhận đầu vào khác nhau; cần cơ chế đưa dữ liệu vào theo cách phù hợp với giao thức.

### Câu 6
Máy ảo có vai trò nào trong thực thi hợp đồng?

A. Tạo khóa riêng cho mọi người dùng  
B. Tự quyết định giá trị tài sản ngoài đời  
C. Thay thế cơ chế đồng thuận của blockchain  
D. Cung cấp môi trường thực thi mã theo quy tắc chung  

**Đáp án:** D. **Giải thích:** Máy ảo thực thi mã hợp đồng theo quy tắc giao thức; nó không tạo khóa, định giá tài sản hay thay thế đồng thuận.

### Câu 7
Giả sử một hợp đồng lưu kết quả kiểm tra nhiệt độ do một thiết bị gửi lên. Điều gì hợp đồng không thể tự kết luận chỉ từ việc dữ liệu đã được ghi vào blockchain? **Đáp án:** Hợp đồng không thể tự kết luận phép đo phản ánh đúng nhiệt độ ngoài đời. Blockchain có thể duy trì dữ liệu đã ghi, nhưng độ tin cậy còn phụ thuộc thiết bị và quy trình cung cấp dữ liệu.

## 12. Tóm tắt kiến thức
- Hợp đồng thông minh là chương trình được thực thi theo quy tắc của blockchain.
- Giao dịch gọi hàm cung cấp đầu vào; hợp đồng đọc hoặc thay đổi trạng thái theo điều kiện trong mã.
- Máy ảo tạo môi trường thực thi chung, còn tính xác định giúp các nút thống nhất kết quả.
- Phí thực thi gắn với tài nguyên mạng và giới hạn lượng tính toán.
- Hợp đồng không tự xác nhận sự thật ngoài chuỗi; dữ liệu bên ngoài cần được đưa vào qua cơ chế phù hợp.

## 13. Tài liệu tham khảo
- Nền tảng Blockchain và Web3
- Ethereum Yellow Paper
- Solidity Documentation
- Khái niệm máy trạng thái xác định

## 14. Bài học tiếp theo
Tiếp tục với [Đọc hiểu hợp đồng thông minh bằng Solidity](./02-doc-hieu-hop-dong-thong-minh-bang-solidity.md) để nhận diện trạng thái, hàm và điều kiện trong mã hợp đồng.
