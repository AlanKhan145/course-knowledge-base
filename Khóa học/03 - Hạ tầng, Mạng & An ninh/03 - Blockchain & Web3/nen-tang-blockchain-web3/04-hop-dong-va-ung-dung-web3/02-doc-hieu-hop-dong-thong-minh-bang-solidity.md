---
id: "blockchain--16"
title: "Đọc hiểu hợp đồng thông minh bằng Solidity"
description: "Nhận diện cấu trúc Solidity, lần theo quyền và luồng tài sản, và đánh giá giới hạn của việc kiểm toán hợp đồng."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "solidity", "smart-contract"]
objectives:
  - "Giải thích vai trò của state variable, function, visibility, event và modifier trong Solidity."
  - "Lần theo luồng tài sản và quyền hạn qua một đoạn hợp đồng ngắn."
  - "Phân biệt dữ liệu trạng thái, lời gọi hàm và nhật ký sự kiện."
  - "Nêu giới hạn của kiểm toán và các bước thận trọng trước khi tương tác với hợp đồng."
prerequisites:
  - "Hợp đồng thông minh và máy ảo"
assessment: true
---

# Đọc hiểu hợp đồng thông minh bằng Solidity

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn đọc một đoạn Solidity để biết dữ liệu nào được lưu, ai có thể gọi chức năng, và tài sản đi đâu. Kỹ năng này giúp đặt câu hỏi đúng trước khi tương tác với hợp đồng, nhưng không thay thế kiểm toán chuyên môn.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Hợp đồng thông minh và máy ảo](./01-hop-dong-thong-minh-va-may-ao.md), bạn đã gặp hợp đồng như chương trình được thực thi trên mạng blockchain. Bài này chuyển từ khái niệm sang cách đọc các thành phần thường thấy trong Solidity, ngôn ngữ phổ biến trên các mạng tương thích Ethereum. Mục tiêu không phải tự viết hay triển khai hợp đồng, mà là hiểu cấu trúc, quyền hạn và tác động có thể xảy ra khi hàm được gọi. Cách đọc có hệ thống cũng giúp bạn nhận ra điều mã không thể bảo đảm, chẳng hạn dữ liệu bên ngoài có đúng hay không.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của state variable, function, visibility, event và modifier trong Solidity.
- [ ] Lần theo luồng tài sản và quyền hạn qua một đoạn hợp đồng ngắn.
- [ ] Phân biệt dữ liệu trạng thái, lời gọi hàm và nhật ký sự kiện.
- [ ] Nêu giới hạn của kiểm toán và các bước thận trọng trước khi tương tác với hợp đồng.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Hợp đồng thông minh và máy ảo](./01-hop-dong-thong-minh-va-may-ao.md) nếu bạn cần ôn khái niệm chương trình được thực thi bởi máy ảo blockchain. Hai ý cần nhớ: hợp đồng có trạng thái được lưu trên chuỗi, và một giao dịch gọi hàm có thể làm thay đổi trạng thái hoặc chuyển tài sản. Mã Solidity chỉ là phần mô tả quy tắc; kết quả thực tế còn phụ thuộc dữ liệu đầu vào, quyền gọi, trạng thái hiện tại và các hợp đồng được gọi tiếp.

## 4. Thử đoán trước

1. Nếu một biến được khai báo `private`, điều đó có làm nội dung lưu trên blockchain bí mật không?
2. Một `event` có tự chuyển token từ người này sang người khác không?
3. Nếu hợp đồng đã được kiểm toán, có thể kết luận mọi giao dịch tương lai đều an toàn không?

## 5. Kiến thức cốt lõi

### 5.1. Khung của một hợp đồng

Trong Solidity, `contract` gom dữ liệu và các hàm liên quan vào một đơn vị. Một **state variable** (biến trạng thái) lưu giá trị thuộc trạng thái của hợp đồng giữa các lần gọi. **Function** (hàm) mô tả thao tác có thể được yêu cầu thực hiện. Có hàm chỉ đọc trạng thái, có hàm cập nhật trạng thái, và có hàm gọi hợp đồng khác hoặc chuyển tài sản.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleVault {
    address public owner;
    mapping(address => uint256) public credit;

    event Deposited(address indexed user, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    function deposit() external payable {
        credit[msg.sender] += msg.value;
        emit Deposited(msg.sender, msg.value);
    }
}
```

Đây là đoạn đọc minh họa, không phải hướng dẫn triển khai. `owner` và `credit` là biến trạng thái. `deposit` là hàm. `msg.sender` là địa chỉ gọi trong ngữ cảnh thực thi hiện tại; `msg.value` là lượng tài sản gốc gửi kèm lời gọi, tính theo đơn vị nhỏ nhất của đồng tiền gốc trên mạng đó. `payable` cho phép hàm nhận tài sản gốc. Cộng vào `credit` ghi nhận khoản gửi trong trạng thái hợp đồng; dòng `emit` phát nhật ký sự kiện để phần mềm ngoài chuỗi có thể theo dõi.

### 5.2. Visibility: ai được gọi hoặc đọc?

**Visibility** (phạm vi truy cập) mô tả khả năng gọi hàm và truy cập thành phần từ mã Solidity. `public` cho phép gọi từ bên ngoài và từ bên trong hợp đồng; biến `public` thường có hàm đọc tự sinh. `external` chủ yếu dành cho lời gọi từ bên ngoài. `internal` dùng trong hợp đồng và hợp đồng kế thừa. `private` chỉ dùng trong chính hợp đồng khai báo.

`private` không có nghĩa là bí mật. Dữ liệu trạng thái trên blockchain có thể được quan sát qua dữ liệu chuỗi hoặc công cụ phù hợp; visibility chủ yếu là quy tắc truy cập ở cấp mã. Đừng đặt khóa bí mật, mật khẩu hay dữ liệu cá nhân vào biến với suy nghĩ rằng gắn nhãn `private` sẽ che giấu chúng.

### 5.3. Event: dấu vết cho hệ thống ngoài chuỗi

**Event** (sự kiện) tạo nhật ký gắn với giao dịch. Ứng dụng, dịch vụ lập chỉ mục hoặc người quan sát có thể đọc nhật ký để biết hợp đồng đã phát thông tin nào. Từ khóa `indexed` giúp lọc một số trường trong log hiệu quả hơn.

Event không phải biến trạng thái và không tự tạo ra chuyển khoản. Trong ví dụ, `Deposited` là dấu vết rằng hàm đã phát sự kiện với địa chỉ và lượng gửi. Muốn xác định tài sản thật sự di chuyển thế nào, hãy tìm lệnh chuyển tài sản hoặc lời gọi hợp đồng token, đồng thời xem điều kiện và kết quả của lời gọi đó.

### 5.4. Modifier: điều kiện bao quanh hàm

**Modifier** (bộ bổ trợ hàm) chứa các điều kiện hoặc đoạn xử lý được áp dụng khi gọi hàm. Một mẫu quen thuộc là kiểm tra quyền quản trị trước khi cho phép thay đổi cấu hình. Dấu `_` trong modifier đánh dấu vị trí thân hàm gốc được thực thi.

```solidity
modifier onlyOwner() {
    require(msg.sender == owner, "not owner");
    _;
}

function setOwner(address next) external onlyOwner {
    owner = next;
}
```

Khi đọc `setOwner`, đừng dừng ở tên hàm. Hãy xem modifier nào áp dụng, điều kiện nào phải đúng, và thân hàm thay đổi điều gì. Cũng cần xác định ai có thể trở thành `owner` và liệu có cách khôi phục quyền nếu địa chỉ đó mất khóa hay không.

### 5.5. Lần theo luồng tài sản và quyền

Một cách đọc hữu ích là lần theo ba câu hỏi: tài sản vào từ đâu, điều kiện nào cho phép di chuyển, và đích đến là ai hoặc hợp đồng nào. Với quyền, hãy tìm nơi quyền được gán, nơi được kiểm tra và mọi đường đi có thể thay đổi quyền. Lệnh chuyển có thể nằm trong hàm hiện tại hoặc trong hợp đồng khác được gọi.

```mermaid
flowchart TD
    A["Người gọi và dữ liệu gửi kèm"] --> B["Visibility và modifier"]
    B --> C["Điều kiện và thay đổi trạng thái"]
    C --> D["Lệnh chuyển hoặc lời gọi hợp đồng"]
    D --> E["Kết quả giao dịch và event"]
```

Sơ đồ là khung rà soát, không phải mọi hàm đều đi qua đúng các bước này. Một hàm đọc đơn thuần có thể không chuyển tài sản; một lời gọi khác có thể tiếp tục chạy logic phức tạp.

## 6. Giải thích chi tiết

### Đọc theo thứ tự từ khai báo tới tác động

Trước tiên, tìm biến trạng thái để hiểu hợp đồng ghi nhớ điều gì: chủ sở hữu, số dư, hạn mức hay trạng thái tạm dừng. Sau đó, đọc từng hàm và ghi lại visibility, tham số, modifier, điều kiện `require`, các dòng ghi biến và các lời gọi ra ngoài. Cuối cùng, tìm event để hiểu hợp đồng công bố dấu vết nào. Event hữu ích cho việc theo dõi, nhưng không phải bằng chứng đầy đủ rằng toàn bộ ý định kinh doanh đã được thực hiện đúng.

### Phân biệt tài sản gốc và token

Trong Solidity, một hàm `payable` có thể nhận đồng tiền gốc của mạng qua `msg.value`. Token thường là hợp đồng riêng; việc di chuyển token thường diễn ra qua lời gọi như `transfer` hoặc `transferFrom` trên hợp đồng token. Khi lần theo đường đi, hãy kiểm tra địa chỉ hợp đồng token, người gọi, người nhận, lượng token, quyền cho phép trước đó và cách xử lý khi lời gọi thất bại. Tên biến hay tên hàm không đảm bảo hành vi khớp với tên gọi.

> [!TIP] Lập bảng đọc
> Với mỗi hàm, ghi bốn mục: ai gọi được, điều kiện cần, trạng thái bị đổi, tài sản có thể đi đâu. Bảng nhỏ này giúp phát hiện hàm có quyền mạnh hoặc luồng tài sản khó nhìn thấy.

### Giới hạn của kiểm toán

**Audit** (kiểm toán bảo mật) là hoạt động rà soát mã và thiết kế để tìm rủi ro trong phạm vi đã xác định. Kiểm toán không phải chứng nhận rằng mã không có lỗi. Phạm vi có thể chỉ gồm một phiên bản mã, một cấu hình, một tập giả định và một thời điểm nhất định. Thay đổi mã sau đó, phụ thuộc bên ngoài, lỗi vận hành, khóa quản trị bị lộ hoặc dữ liệu ngoài chuỗi sai đều có thể tạo rủi ro khác.

Một báo cáo kiểm toán cần được hiểu cùng phạm vi, phiên bản, giả định và các phát hiện chưa xử lý. Người đọc phổ thông có thể dùng nó để đặt câu hỏi, nhưng không nên suy từ việc “đã kiểm toán” thành “an toàn tuyệt đối”. Mã nguồn dễ đọc cũng chưa chắc là mã đang chạy tại địa chỉ hợp đồng mà ứng dụng đang dùng.

> [!WARNING] Không triển khai
> Các đoạn mã trong bài chỉ để nhận diện cấu trúc. Không sao chép, biên dịch rồi đưa lên mạng thật; một lỗi nhỏ trong quyền hoặc luồng tài sản có thể gây hậu quả không thể đảo ngược.

## 7. Ví dụ minh họa

Giả sử một câu lạc bộ dùng hợp đồng kho để nhận đồng tiền gốc và cho thành viên rút khoản đã ghi có. Khi đọc một hàm `withdraw(amount)`, hãy làm lần lượt:

1. Xem visibility: nếu là `external`, thành viên có thể gọi từ ngoài, nhưng điều đó chưa nói mọi người đều được rút mọi khoản.
2. Xem modifier và điều kiện: `require(credit[msg.sender] >= amount)` giới hạn người gọi trong phần ghi có của chính họ; điều kiện sai thì giao dịch bị hoàn tác.
3. Theo dõi trạng thái: nếu mã trừ `amount` khỏi `credit[msg.sender]`, đây là thay đổi số dư nội bộ. Kiểm tra thời điểm trừ để xem lỗi chuyển tiền có thể khiến trạng thái không nhất quán hay không.
4. Theo dõi tài sản: tìm lệnh gửi đến `msg.sender` hoặc lời gọi hợp đồng liên quan. Xác định lượng chuyển lấy từ tham số hay từ trạng thái và kiểm tra cách xử lý khi thất bại.
5. Xem event: event `Withdrawn` có thể giúp giao diện hiển thị hoạt động, nhưng không thay thế việc kiểm tra lệnh chuyển và trạng thái cuối.

Lý do của thứ tự này là quyền gọi, điều kiện, cập nhật trạng thái và chuyển tài sản là các lớp khác nhau. Đọc riêng tên `withdraw` hoặc một event không đủ để xác nhận toàn bộ hành vi.

## 8. Thực hành

Đọc đoạn trích sau như một bài tập trên giấy. Không biên dịch hoặc triển khai.

```solidity
contract ClubVault {
    address public manager;
    mapping(address => uint256) public credit;
    event Added(address indexed member, uint256 amount);

    modifier onlyManager() {
        require(msg.sender == manager, "manager only");
        _;
    }

    function addCredit(address member) external payable onlyManager {
        credit[member] += msg.value;
        emit Added(member, msg.value);
    }
}
```

- [ ] Chỉ ra hai biến trạng thái và nêu chúng lưu gì.
- [ ] Nêu ai được gọi `addCredit` theo visibility và modifier.
- [ ] Xác định tài sản nào có thể đi vào hàm, và biến nào được tăng.
- [ ] Nêu vai trò của `Added` và một điều nó không chứng minh.
- [ ] Giải thích vì sao `manager` là `public` không làm lộ khóa riêng, cũng không tự xác thực danh tính ngoài logic địa chỉ gọi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

`manager` lưu địa chỉ quản lý; `credit` ánh xạ địa chỉ thành lượng ghi có. `addCredit` có visibility `external`, nhưng modifier chỉ cho phép địa chỉ bằng `manager` tiếp tục vào thân hàm. Hàm có thể nhận tài sản gốc vì khai báo `payable`; `msg.value` được cộng vào khoản ghi có của `member`. `Added` phát nhật ký về thành viên và lượng gửi, nhưng riêng event không chứng minh người nhận đã rút được tiền hay hệ thống ngoài chuỗi hiển thị đúng. `public` cho phép đọc giá trị qua hàm đọc tự sinh; nó không tiết lộ khóa riêng của địa chỉ đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `private` với bí mật** — `private` hạn chế truy cập từ mã Solidity khác; dữ liệu blockchain vẫn có thể quan sát.
- **Nhầm event với chuyển tài sản** — event là nhật ký; phải tìm lệnh chuyển hoặc lời gọi hợp đồng.
- **Nhầm tên hàm với bảo đảm hành vi** — đọc điều kiện, cập nhật trạng thái và đích đến thực tế.
- **Nhầm kiểm toán với bảo đảm an toàn tuyệt đối** — kiểm toán có phạm vi và giả định; rủi ro ngoài phạm vi vẫn tồn tại.

## 10. Giải thích bằng lời của bạn

1. State variable khác biến cục bộ trong một lần gọi hàm ở điểm nào?
2. Visibility và modifier trả lời hai câu hỏi khác nhau nào?
3. Bạn sẽ lần theo tài sản từ tham số hoặc giá trị gửi vào tới đích như thế nào?
4. Vì sao một cuộc kiểm toán không thể đảm bảo hợp đồng luôn an toàn?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Solidity, `state variable` chủ yếu có vai trò nào?

A. Lưu dữ liệu thuộc trạng thái hợp đồng qua các lần gọi  
B. Tạo giao diện cho ứng dụng ngoài chuỗi  
C. Chỉ ghi lại sự kiện của giao dịch  
D. Mã hóa khóa riêng của người gọi  

**Đáp án:** A. **Giải thích:** Biến trạng thái lưu dữ liệu của hợp đồng; các lựa chọn còn lại mô tả việc khác hoặc không phải chức năng của biến.

### Câu 2

Một hàm có modifier `onlyOwner` kiểm tra `msg.sender == owner`. Điều gì mô tả đúng nhất vai trò của modifier?

A. Nó mã hóa mọi dữ liệu của hàm trước khi ghi lên chuỗi  
B. Nó đặt điều kiện phải qua trước khi thân hàm chạy  
C. Nó thay thế visibility và tự làm hàm thành `private`  
D. Nó phát event sau mỗi giao dịch, kể cả khi điều kiện sai  

**Đáp án:** B. **Giải thích:** Modifier bao quanh thân hàm và có thể chặn thực thi khi điều kiện không đạt; nó không tự mã hóa, đổi visibility hay bảo đảm phát event.

### Câu 3

Một biến Solidity được khai báo `private`. Kết luận nào chính xác?

A. Chỉ chủ hợp đồng xem được nội dung trên blockchain  
B. Dữ liệu biến tự hết hạn sau khi giao dịch hoàn tất  
C. Mã Solidity khác bị hạn chế truy cập trực tiếp, nhưng dữ liệu không mặc nhiên bí mật  
D. Biến không thể được đọc bởi bất kỳ công cụ nào  

**Đáp án:** C. **Giải thích:** `private` là quy tắc truy cập ở cấp mã, không phải cơ chế bảo mật dữ liệu trên chuỗi.

### Câu 4

Một hàm phát `TransferLogged(from, to, amount)`. Chọn tất cả kết luận hợp lý (chọn nhiều).

A. Hợp đồng đã phát nhật ký với các trường nêu trong event  
B. Nhật ký tự chứng minh người nhận có thể sử dụng tài sản  
C. Cần kiểm tra thêm lệnh chuyển và trạng thái liên quan  
D. Event tự thực hiện chuyển token mà không cần logic khác  

**Đáp án:** A, C. **Giải thích:** Event tạo dấu vết cho hệ thống ngoài chuỗi; nó không tự chuyển tài sản và không chứng minh mọi hệ quả sau đó.

### Câu 5

Đúng hay sai: Hàm `payable` có thể nhận đồng tiền gốc của mạng khi lời gọi gửi kèm giá trị phù hợp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `payable` cho phép hàm nhận giá trị gốc gửi kèm; nó không tự đảm bảo logic kế tiếp an toàn.

### Câu 6

Giả sử hàm `withdraw` trừ số dư nội bộ rồi gọi một hợp đồng khác để gửi tài sản. Bạn nên kiểm tra điều gì để lần theo luồng tài sản?

A. Chỉ kiểm tra tên hàm và event vì chúng tóm tắt mọi hành vi  
B. Chỉ kiểm tra visibility vì nó cho biết đích đến của tài sản  
C. Chỉ kiểm tra địa chỉ người triển khai hợp đồng  
D. Điều kiện, trạng thái bị đổi, đích gọi, lượng chuyển và xử lý khi lời gọi thất bại  

**Đáp án:** D. **Giải thích:** Luồng tài sản phụ thuộc cả điều kiện, cập nhật trạng thái, hợp đồng nhận lời gọi, lượng chuyển và cách xử lý kết quả.

### Câu 7

Kiểm toán bảo mật một phiên bản hợp đồng cho phép kết luận nào?

A. Mọi phiên bản tương lai của hợp đồng đều an toàn  
B. Không thể còn lỗi trong phạm vi đã kiểm tra  
C. Kết quả có ý nghĩa trong phạm vi và giả định được rà soát, nhưng không đảm bảo an toàn tuyệt đối  
D. Mọi dữ liệu bên ngoài mà hợp đồng dùng đều chính xác  

**Đáp án:** C. **Giải thích:** Kiểm toán là rà soát có phạm vi; thay đổi mã, phụ thuộc, vận hành và dữ liệu bên ngoài vẫn có thể tạo rủi ro.

### Câu 8

Nêu hai lý do vì sao một cuộc kiểm toán hợp đồng thông minh không thể bảo đảm mọi giao dịch tương lai đều an toàn.

**Đáp án:** Kiểm toán chỉ rà soát phạm vi, phiên bản và giả định đã xác định nên lỗi ngoài phạm vi có thể chưa được phát hiện. Mã, cấu hình, phụ thuộc, vận hành hoặc dữ liệu bên ngoài có thể thay đổi và tạo ra rủi ro mới.
### Câu 8

Nêu hai lý do vì sao một cuộc kiểm toán hợp đồng thông minh không thể bảo đảm mọi giao dịch tương lai đều an toàn.

**Đáp án:** Kiểm toán chỉ rà soát phạm vi, phiên bản và giả định đã xác định nên lỗi ngoài phạm vi có thể chưa được phát hiện. Mã, cấu hình, phụ thuộc, vận hành hoặc dữ liệu bên ngoài có thể thay đổi và tạo ra rủi ro mới.

## 12. Tóm tắt kiến thức

- State variable lưu trạng thái; function quy định thao tác; visibility giới hạn cách mã có thể gọi hoặc đọc thành phần.
- Modifier áp dụng điều kiện hoặc xử lý quanh hàm; cần lần theo nơi quyền được cấp và kiểm tra.
- Event là nhật ký cho hệ thống ngoài chuỗi, không tự chứng minh hay thực hiện chuyển tài sản.
- Lần theo tài sản bằng cách kiểm tra đầu vào, điều kiện, cập nhật trạng thái, lời gọi ra ngoài và cách xử lý thất bại.
- Kiểm toán hữu ích trong phạm vi xác định nhưng không bảo đảm mã luôn an toàn; không triển khai các đoạn minh họa.

## 13. Tài liệu tham khảo

- Nền tảng Blockchain và Web3
- Solidity Documentation: Contracts
- Solidity Documentation: Visibility and Getters
- Ethereum Smart Contract Security Best Practices

## 14. Bài học tiếp theo

Học [Ứng dụng Web3 và oracle](./03-ung-dung-web3-va-oracle.md) để hiểu ứng dụng kết nối hợp đồng thông minh với dữ liệu và dịch vụ bên ngoài.
