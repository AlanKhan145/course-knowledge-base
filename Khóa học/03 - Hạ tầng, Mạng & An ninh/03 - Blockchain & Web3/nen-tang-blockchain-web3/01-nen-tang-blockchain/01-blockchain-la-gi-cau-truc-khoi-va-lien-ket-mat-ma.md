---
id: "blockchain--01"
title: "Blockchain là gì, cấu trúc khối và liên kết mật mã"
description: "Giải thích blockchain, cấu tạo khối và cách liên kết bằng mã băm giúp phát hiện dữ liệu bị sửa đổi."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "ma-bam", "cau-truc-khoi"]
objectives:
  - "Giải thích blockchain và vai trò của dấu thời gian trong lịch sử hình thành."
  - "Liệt kê các thành phần của một khối và mô tả cách chúng liên kết."
  - "So sánh dữ liệu gốc với mã băm và nêu giới hạn của mã băm."
  - "Vận dụng cấu trúc chuỗi khối để giải thích cách phát hiện sửa đổi."
prerequisites:
  - "Không yêu cầu kiến thức lập trình; nên quen với Internet, tài khoản số và khái niệm cơ bản về dữ liệu"
assessment: true
---

# Blockchain là gì, cấu trúc khối và liên kết mật mã
> [!SUMMARY] Tóm tắt nhanh
> Blockchain tổ chức dữ liệu thành các khối nối tiếp bằng mã băm, tạo dấu vết để phát hiện thay đổi. Hiểu cấu trúc này là nền tảng trước khi học sâu về SHA-256, đồng thuận và mạng blockchain.

## 1. Tổng quan
Dữ liệu số có thể bị sửa mà không để lại dấu vết rõ ràng nếu chỉ lưu trong một tệp thông thường. Blockchain đưa ra cách sắp xếp các bản ghi thành những khối liên kết bằng mật mã. Ý tưởng về đóng dấu thời gian cho tài liệu số đã được Stuart Haber và W. Scott Stornetta đề xuất năm 1991, trước khi thuật ngữ blockchain phổ biến. Bài này đặt nền móng cho các chủ đề kế tiếp: mã băm, sổ cái, mạng ngang hàng và đồng thuận.

## 2. Mục tiêu học tập
- [ ] Giải thích blockchain và vai trò của dấu thời gian trong lịch sử hình thành.
- [ ] Liệt kê các thành phần của một khối và mô tả cách chúng liên kết.
- [ ] So sánh dữ liệu gốc với mã băm và nêu giới hạn của mã băm.
- [ ] Vận dụng cấu trúc chuỗi khối để giải thích cách phát hiện sửa đổi.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa; không yêu cầu kiến thức lập trình. Nên quen với Internet, tài khoản số và khái niệm cơ bản về dữ liệu, nhưng nội dung dưới đây đủ để học độc lập.

Hai ý cần nhớ: dữ liệu là thông tin được lưu hoặc xử lý; một chuỗi là các phần tử có thứ tự, trong đó phần tử sau có thể tham chiếu phần tử trước.

## 4. Thử đoán trước
1. Nếu sửa một ký tự trong dữ liệu của khối thứ hai, điều gì có thể thay đổi?
2. Vì sao khối đầu tiên không cần liên kết tới một khối trước nó?
3. Mã băm có cho biết trực tiếp nội dung ban đầu hay không?

## 5. Kiến thức cốt lõi

### 5.1. Từ dấu thời gian đến blockchain
Năm 1991, Stuart Haber và W. Scott Stornetta công bố công trình “How to Time-Stamp a Digital Document”. Họ không dùng thuật ngữ blockchain. Ý tưởng cốt lõi là kết hợp dấu thời gian với kỹ thuật mật mã để xác thực tính toàn vẹn của dữ liệu theo thời gian. Cách tiếp cận đó trở thành một tiền đề cho blockchain hiện đại: nếu bản ghi mới gắn với dấu vết mật mã của bản ghi trước, việc sửa lịch sử sẽ để lại dấu hiệu.

### 5.2. Định nghĩa và cấu trúc khối
**Blockchain** (chuỗi khối) là danh sách các bản ghi phát triển liên tục, được chia thành các **block** (khối), liên kết và bảo vệ bằng mật mã. “Danh sách” nhấn mạnh thứ tự phát triển theo thời gian; “chuỗi” nhấn mạnh khối sau tham chiếu khối trước.

Một **block** (khối) thường có:

| Thành phần | Ý nghĩa | Vai trò |
|---|---|---|
| **Data** (dữ liệu) | Nội dung được lưu, chẳng hạn văn bản “Hello world!” | Ghi bản ghi hoặc giao dịch |
| **Previous hash** (mã băm khối trước) | Mã băm đại diện cho khối liền trước | Tạo liên kết ngược |
| **Hash** (mã băm hiện tại) | Dấu vân tay tính từ nội dung khối | Cho phép kiểm tra nội dung và liên kết |

Cách tính hash chính xác tùy thiết kế giao thức. Trong mô hình đơn giản, hash hiện tại được tính từ dữ liệu và previous hash (cùng các trường khác nếu giao thức quy định).

### 5.3. Mã băm là dấu vân tay
**Hash** (mã băm) là đầu ra của hàm băm, biểu diễn dữ liệu đầu vào bằng một chuỗi có độ dài cố định. Với SHA-256, đầu ra thường được viết thành 64 ký tự hệ thập lục phân. Một thay đổi nhỏ ở dữ liệu thường làm đầu ra khác biệt lớn; trực giác này thường được gọi là hiệu ứng bươm bướm.

Hàm băm mật mã được thiết kế để khó suy ra dữ liệu đầu vào chỉ từ đầu ra. Điều đó không đồng nghĩa dữ liệu không thể bị đoán: nếu đầu vào dễ đoán, kẻ khác có thể thử các giá trị khả dĩ rồi so sánh hash. SHA-256 và các đặc tính của nó sẽ được học riêng ở bài tiếp theo.

### 5.4. Khối gốc và liên kết
**Genesis block** (khối gốc) là khối đầu tiên trong một blockchain. Vì không có khối đứng trước, trường previous hash thường dùng giá trị quy ước, chẳng hạn chuỗi toàn số 0. Khối gốc vẫn có hash riêng và luôn đứng ở vị trí nền tảng của chuỗi.

```mermaid
flowchart LR
A["Genesis block: dữ liệu và hash riêng"] --> B["Block 2: previous hash trỏ tới A"]
B --> C["Block 3: previous hash trỏ tới B"]
```

Mỗi khối tiếp theo chứa dữ liệu riêng, hash riêng và mã băm của khối ngay trước. Vì thế, thay đổi nội dung khối trước làm hash của nó đổi; trường previous hash trong khối sau khi đó không còn khớp.

### 5.5. Toàn vẹn và khả năng phát hiện sửa đổi
**Cryptographic linking** (liên kết mật mã) là cách dùng mã băm để mỗi khối gắn với khối trước. Nếu dữ liệu trong một khối bị sửa, hash tính lại sẽ khác. Khối sau vẫn lưu previous hash cũ, nên sự không khớp làm lộ dấu hiệu giả mạo và ảnh hưởng tính nhất quán của các khối tiếp theo.

## 6. Giải thích chi tiết
Một blockchain giống một cuốn sổ có đánh số trang, nhưng mỗi trang còn ghi dấu vân tay của trang trước. Nếu ai đó lén sửa một trang cũ, dấu vân tay trên trang sau không còn khớp. Người kiểm tra có thể nhận ra điểm đứt gãy bằng cách tính lại hash và đối chiếu liên kết.

Từ đây có thể hiểu vì sao blockchain thường được mô tả là có tính toàn vẹn và khó sửa đổi. “Bất biến” không có nghĩa dữ liệu vật lý không thể bị thay đổi trong mọi hoàn cảnh. Nó có nghĩa thay đổi sẽ phá vỡ các kiểm tra mật mã và thường cần được mạng lưới chấp nhận theo quy tắc của hệ thống. Việc các nút lưu bản sao, cơ chế đồng thuận, hay chi phí sửa chuỗi thuộc các chủ đề khác; chỉ có liên kết hash chưa đủ để đảm bảo mọi khía cạnh bảo mật.

> [!TIP] Mẹo
> Khi đọc cấu trúc khối, lần theo mũi tên từ khối sau về hash của khối trước. Đó là liên kết giúp kiểm tra thứ tự và tính nhất quán.

> [!WARNING] Cảnh báo
> Hash không mã hóa dữ liệu và không che giấu nội dung. Nếu dữ liệu được lưu công khai, người đọc có thể xem dữ liệu; hash chủ yếu hỗ trợ kiểm tra dấu vết, không thay thế quyền riêng tư.

> [!NOTE] Ghi nhớ
> Hash thường được gọi là dấu vân tay, nhưng không bảo đảm toán học rằng mọi đầu vào đều có đầu ra duy nhất: đầu ra có độ dài cố định nên va chạm là khả dĩ về lý thuyết. Hàm băm mật mã được thiết kế để tìm va chạm thực tế là rất khó.

## 7. Ví dụ minh họa
Giả sử một nhóm lưu các mốc bàn giao hàng hóa thành ba khối.

1. Khối 1 ghi “đã tạo đơn” và có hash riêng. Vì đây là khối đầu, previous hash dùng giá trị quy ước.
2. Khối 2 ghi “đã đóng gói”, đồng thời lưu hash của khối 1 trong trường previous hash. Hash khối 2 được tính từ nội dung cùng trường liên kết.
3. Khối 3 ghi “đã giao cho đơn vị vận chuyển” và lưu hash của khối 2.
4. Nếu ai sửa khối 2 thành “chưa đóng gói”, hash tính lại của khối 2 đổi. Khối 3 vẫn chứa hash cũ, nên phép đối chiếu phát hiện mối liên kết bị đứt.

Lý do chuỗi dễ phát hiện sửa đổi là từng khối sau mang dấu vết của khối trước. Đây là cơ chế kiểm tra toàn vẹn, chưa tự nó chứng minh rằng thông tin “đã đóng gói” là đúng ngoài đời.

## 8. Thực hành
Một sổ ghi ba bản ghi theo thứ tự: “mở hồ sơ”, “duyệt hồ sơ”, “đóng hồ sơ”. Hãy mô tả cấu tạo khối thứ hai và nêu điều xảy ra nếu sửa nội dung khối thứ nhất.

- [ ] Ghi tên dữ liệu trong khối thứ hai.
- [ ] Nêu previous hash của khối thứ hai tham chiếu tới đâu.
- [ ] Giải thích ảnh hưởng của việc sửa khối thứ nhất tới liên kết sau đó.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Khối thứ hai chứa dữ liệu “duyệt hồ sơ”, previous hash bằng hash của khối thứ nhất, và có hash riêng. Nếu sửa khối thứ nhất, hash mới không khớp với previous hash đang lưu trong khối thứ hai, nên có thể phát hiện liên kết bị phá vỡ.
</details>

## 9. Những lỗi thường gặp
- **Nhầm hash với mã hóa** — hash tạo dấu vân tay để kiểm tra; mã hóa biến đổi dữ liệu nhằm hạn chế người không có khóa đọc nội dung.
- **Nhầm hash hiện tại với previous hash** — hash hiện tại đại diện cho chính khối; previous hash trỏ tới khối liền trước.
- **Nhầm khó sửa với không thể sửa** — sửa dữ liệu có thể xảy ra, nhưng làm sai lệch kiểm tra liên kết và cần xử lý theo quy tắc mạng.
- **Nhầm hash là bằng chứng dữ liệu đúng ngoài đời** — hash giúp nhận biết dữ liệu có đổi so với dấu vết; nó không xác minh sự kiện thực tế có thật hay không.

## 10. Giải thích bằng lời của bạn
1. Blockchain là gì, và vì sao tên gọi gợi đến các khối có thứ tự?
2. Ba thành phần chính của một khối làm nhiệm vụ gì?
3. Vì sao sửa một khối có thể làm lộ dấu hiệu ở khối tiếp theo?
4. Hash hỗ trợ kiểm tra điều gì, và không đảm bảo điều gì?

## 11. Câu hỏi ôn tập

### Câu 1
Ai đề xuất cách dùng dấu thời gian và mật mã để xác thực tính toàn vẹn của tài liệu số trong công trình năm 1991?

A. Stuart Haber và W. Scott Stornetta  
B. Hai nhà phát triển Bitcoin  
C. Một nhóm vận hành mạng ngang hàng  
D. Các nhà thiết kế SHA-256  

**Đáp án:** A. **Giải thích:** Haber và Stornetta công bố “How to Time-Stamp a Digital Document” năm 1991.

### Câu 2
Thành phần nào trong một khối tham chiếu tới hash của khối đứng liền trước?

A. Data  
B. Previous hash  
C. Genesis hash  
D. Dấu thời gian  

**Đáp án:** B. **Giải thích:** Previous hash lưu mã băm đại diện cho khối trước.

### Câu 3
Đặc điểm nào mô tả đúng đầu ra SHA-256 ở cách viết hệ thập lục phân thông dụng?

A. Độ dài thay đổi theo nội dung  
B. Luôn là một đoạn văn có thể đọc  
C. Thường gồm 64 ký tự  
D. Có cùng độ dài với dữ liệu gốc  

**Đáp án:** C. **Giải thích:** SHA-256 tạo đầu ra cố định dài 256 bit, thường biểu diễn thành 64 ký tự hệ thập lục phân.

### Câu 4
Điều gì có thể xảy ra nếu nội dung một khối đã nối chuỗi bị sửa? (chọn nhiều)

A. Hash tính lại của khối đó có thể đổi  
B. Previous hash của khối trước tự động được viết lại  
C. Liên kết ở khối tiếp theo có thể không còn khớp  
D. Việc sửa được hash chứng minh dữ liệu mới đúng ngoài đời  

**Đáp án:** A, C. **Giải thích:** Thay đổi đầu vào thường làm hash đổi, khiến khối sau lưu dấu vết không khớp; điều này không tự xác nhận sự thật ngoài đời.

### Câu 5
Đúng hay sai: Genesis block không có khối trước để tham chiếu và thường dùng giá trị quy ước cho previous hash.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khối gốc đứng đầu chuỗi; giá trị quy ước có thể là chuỗi toàn số 0.

### Câu 6
Hash có vai trò nào phù hợp nhất trong blockchain?

A. Che giấu nội dung khỏi mọi người đọc  
B. Tự xác nhận giao dịch là hợp pháp  
C. Thay thế toàn bộ cơ chế đồng thuận  
D. Tạo dấu vết để kiểm tra nội dung và liên kết  

**Đáp án:** D. **Giải thích:** Hash hỗ trợ kiểm tra thay đổi và liên kết giữa khối, nhưng không mã hóa dữ liệu hay thay thế đồng thuận.

### Câu 7
Vì sao liên kết bằng hash giúp phát hiện sửa đổi trong chuỗi khối?

**Đáp án:** Vì hash của khối được tạo từ nội dung của nó và thông tin liên kết. Khi dữ liệu đổi, hash tính lại thường khác, nên trường previous hash mà khối sau lưu không còn khớp và dấu hiệu sửa đổi có thể được phát hiện.

## 12. Tóm tắt kiến thức
- Blockchain là danh sách các bản ghi chia thành khối, phát triển theo thứ tự và liên kết bằng mật mã.
- Khối thường có dữ liệu, hash riêng và previous hash trỏ tới khối trước.
- Genesis block đứng đầu chuỗi, không có khối trước và có hash riêng.
- Thay đổi dữ liệu thường làm hash đổi, khiến liên kết kế tiếp không khớp.
- Hash hỗ trợ kiểm tra toàn vẹn nhưng không mã hóa dữ liệu, xác minh sự thật ngoài đời hay tự bảo đảm an toàn toàn hệ thống.

## 13. Tài liệu tham khảo
- Tài liệu khóa học Blockchain A-Z
- How to Time-Stamp a Digital Document
- SHA-256
- Hàm băm mật mã

## 14. Bài học tiếp theo
Tiếp tục với [Mật mã học và các đặc tính của SHA-256](./02-mat-ma-hoc-va-cac-dac-tinh-cua-sha-256.md) để hiểu sâu hơn cách mã băm tạo dấu vân tay dữ liệu và những đặc tính bảo mật liên quan.
