---
id: "blockchain--05"
title: "Ôn tập: Nền tảng blockchain"
description: "Hệ thống hóa nền tảng blockchain, phân biệt các thuật ngữ cốt lõi và tự kiểm tra mức độ hiểu qua câu hỏi tình huống."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "mat-ma-hoc", "so-cai"]
objectives:
  - "Giải thích cấu trúc khối và cách các khối liên kết bằng mã băm."
  - "Phân biệt các đặc tính chính của hàm băm và vai trò của SHA-256."
  - "So sánh sổ cái tập trung với sổ cái blockchain được sao chép trên mạng ngang hàng."
  - "Vận dụng kiến thức để nhận diện dấu hiệu dữ liệu bị sửa đổi và giới hạn của tính bất biến."
prerequisites:
  - "Phi tập trung và mạng ngang hàng"
assessment: true
---

# Ôn tập: Nền tảng blockchain

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn này kết nối cấu trúc khối, mã băm, tính toàn vẹn, sổ cái bất biến và mạng ngang hàng thành một mô hình thống nhất. Nắm được các mối liên hệ này giúp bạn đọc và đánh giá những tuyên bố cơ bản về blockchain.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module nền tảng đưa ta từ cách dữ liệu được xếp thành khối đến cách nhiều máy tính lưu và kiểm tra các bản sao của sổ cái. Khối mang dữ liệu, mã băm của chính nó và mã băm tham chiếu tới khối trước. Hàm băm giúp tạo dấu vân tay dữ liệu; nếu dữ liệu đổi, dấu vân tay thường đổi mạnh. Các liên kết ấy khiến sửa lịch sử dễ bị phát hiện.

Tuy vậy, một chuỗi mã băm không tự chứng minh dữ liệu ban đầu là đúng. Blockchain cũng không đồng nghĩa với việc dữ liệu tuyệt đối không thể thay đổi trong mọi hoàn cảnh. Tính bất biến là tính chất thực tế được củng cố bởi liên kết mật mã, các bản sao phân tán và quy tắc của mạng. Bài ôn giúp bạn nhớ cấu trúc, phân biệt thuật ngữ gần nhau và áp dụng vào tình huống ghi nhận quyền sở hữu.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Mô tả được dữ liệu, mã băm hiện tại và mã băm khối trước trong một khối.
- [ ] Phân biệt tính quyết định, tính một chiều, hiệu ứng tuyết lở và khả năng chống va chạm.
- [ ] Giải thích vì sao liên kết khối và các bản sao ngang hàng giúp phát hiện sửa đổi.
- [ ] Đánh giá được điều blockchain hỗ trợ và điều nó không tự bảo đảm.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [Blockchain là gì, cấu trúc khối và liên kết mật mã](./01-blockchain-la-gi-cau-truc-khoi-va-lien-ket-mat-ma.md), [Mật mã học và các đặc tính của SHA-256](./02-mat-ma-hoc-va-cac-dac-tinh-cua-sha-256.md), và [Sổ cái bất biến, sao chép dữ liệu và khả năng chống sửa đổi](./03-so-cai-bat-bien-sao-chep-du-lieu-va-kha-nang-chong.md). Bài liền trước là [Phi tập trung và mạng ngang hàng](./04-phi-tap-trung-va-mang-ngang-hang.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Dữ liệu"] --> B["Khối"]
C["SHA-256"] --> D["Mã băm"]
B --> D
D --> E["Liên kết với khối trước"]
E --> F["Chuỗi khối"]
F --> G["Sổ cái"]
G --> H["Bản sao ngang hàng"]
H --> I["Phát hiện sửa đổi"]
```

Dữ liệu được đóng gói trong khối, còn hàm băm tạo một chuỗi đại diện có độ dài cố định. Mỗi khối sau tham chiếu mã băm của khối trước để hình thành chuỗi. Một thay đổi làm mã băm không còn khớp với liên kết kế tiếp, nên có thể bị phát hiện. Khi nhiều nút giữ bản sao, việc âm thầm thay một bản đơn lẻ không đủ để thay đổi những gì toàn mạng chấp nhận.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Blockchain** (chuỗi khối) | Cấu trúc dữ liệu gồm các khối liên kết tuần tự bằng mã băm; các mạng blockchain có thể sao chép sổ cái qua nhiều nút. | Khối mới tham chiếu mã băm khối ngay trước. |
| **Block** (khối) | Đơn vị chứa dữ liệu cùng thông tin mã băm dùng để nhận diện và liên kết. | Khối ghi một giao dịch và mã băm trước đó. |
| **Genesis block** (khối khởi nguyên) | Khối đầu tiên của một chuỗi; không có khối trước để tham chiếu. | Trường mã băm trước có thể dùng giá trị quy ước. |
| **Hash** (mã băm) | Kết quả có độ dài xác định được tính từ dữ liệu bằng hàm băm; dùng như dấu vân tay dữ liệu. | SHA-256 biểu diễn kết quả bằng 64 ký tự thập lục phân. |
| **Previous hash** (mã băm khối trước) | Mã băm khối liền trước được ghi trong khối hiện tại để nối chuỗi. | Khối 3 lưu mã băm của khối 2. |
| **Cryptography** (mật mã học) | Lĩnh vực kỹ thuật bảo vệ thông tin, gồm các công cụ như hàm băm và chữ ký số. | Hàm băm giúp kiểm tra dữ liệu có đổi hay không. |
| **SHA-256** (thuật toán băm an toàn 256 bit) | Hàm băm thuộc họ SHA, cho đầu ra 256 bit, thường viết thành 64 chữ số hệ thập lục phân. | Cùng đầu vào văn bản cho cùng kết quả. |
| **One-way** (một chiều) | Tính chất khiến việc suy ngược dữ liệu đầu vào từ mã băm là không khả thi về mặt tính toán. | Không thể giải mã mã băm thành nguyên văn bản ban đầu. |
| **Deterministic** (tính quyết định) | Cùng một đầu vào luôn cho cùng một đầu ra khi dùng cùng thuật toán. | Băm cùng một tệp hai lần cho kết quả giống nhau. |
| **Fast computation** (tính toán nhanh) | Hàm băm có thể tính hiệu quả để xử lý dữ liệu trong các hệ thống thực tế. | Nút tính mã băm của khối để kiểm tra liên kết. |
| **Avalanche effect** (hiệu ứng tuyết lở) | Thay đổi nhỏ ở đầu vào thường làm đầu ra thay đổi mạnh và khó dự đoán. | Đổi một ký tự có thể làm nhiều ký tự mã băm khác đi. |
| **Collision resistance** (khả năng chống va chạm) | Khó tìm hai đầu vào khác nhau cho cùng một mã băm; va chạm vẫn tồn tại về mặt toán học với đầu ra hữu hạn. | Khó tạo tài liệu khác nhưng giữ nguyên mã băm đã công bố. |
| **Immutable ledger** (sổ cái bất biến) | Sổ cái mà lịch sử đã ghi khó sửa âm thầm; thay đổi phải vượt qua kiểm tra và quy tắc của hệ thống. | Sửa dữ liệu cũ làm liên kết mã băm không khớp. |
| **Peer-to-peer** (mạng ngang hàng) | Mô hình các nút trao đổi dữ liệu trực tiếp và có thể giữ các bản sao sổ cái. | Nhiều nút lưu và kiểm tra cùng chuỗi khối. |

Các con số độ dài ở đây mô tả cách biểu diễn SHA-256, không phải số lượng dữ liệu đầu vào. Bất kỳ dữ liệu lớn hay nhỏ nào cũng được ánh xạ thành đầu ra 256 bit. Khả năng chống va chạm là mục tiêu bảo mật thực tế, không phải khẳng định rằng va chạm không thể tồn tại.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

Câu 4 kiểm tra phân biệt tính quyết định với hiệu ứng tuyết lở. Nếu nhập đúng cùng một chuỗi hai lần và dùng cùng SHA-256, đầu ra phải giữ nguyên; đó là tính quyết định. Nếu đổi một ký tự mà đầu ra thay đổi mạnh, đó là hiệu ứng tuyết lở. Vì vậy phương án nói đổi dữ liệu mà mã băm vẫn phải giống nhau bị loại; phương án cho rằng cùng dữ liệu sinh mã khác nhau cũng sai.

Câu 7 yêu cầu suy luận khi dữ liệu khối 2 bị sửa. Trước tiên, mã băm mới của khối 2 không còn bằng mã băm mà khối 3 đang lưu làm mã băm trước. Tiếp theo, liên kết bị phát hiện là không khớp. Điều này không tự động cho biết dữ liệu đúng ban đầu là gì, cũng không có nghĩa mọi nút lập tức viết lại lịch sử; các nút kiểm tra theo quy tắc mạng.

Câu 10 phân biệt ghi nhận dữ liệu với xác minh sự thật ngoài đời. Mã băm có thể giúp nhận ra hồ sơ đã thay đổi sau khi được ghi nhận. Nó không tự chứng minh người nộp hồ sơ là chủ sở hữu hợp pháp hoặc thông tin ban đầu chính xác. Do đó, lựa chọn cho rằng blockchain tự bảo đảm tính đúng đắn của mọi dữ liệu đầu vào bị loại.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Mã hóa** và **băm**: mã hóa thường có thể giải mã bằng khóa phù hợp; hàm băm không được thiết kế để khôi phục đầu vào.
- **Tính quyết định** và **hiệu ứng tuyết lở**: tính quyết định nói về cùng đầu vào; hiệu ứng tuyết lở nói về đầu vào đổi rất nhỏ.
- **Mã băm** và **mã băm khối trước**: mã băm nhận diện khối hiện tại; trường mã băm trước nối khối hiện tại với khối liền trước.
- **Phát hiện sửa đổi** và **ngăn mọi sửa đổi**: liên kết làm thay đổi dễ lộ; không có nghĩa dữ liệu vật lý hay mọi bản sao không thể bị tác động.
- **Sao chép phân tán** và **đúng sự thật**: nhiều bản sao giúp đối chiếu trạng thái mạng, nhưng không xác minh tự động tính đúng của dữ liệu được nhập ban đầu.
- **Blockchain** và **một cơ sở dữ liệu bất kỳ**: blockchain là một cách tổ chức, kiểm tra và chia sẻ dữ liệu theo quy tắc; không phải cứ dữ liệu số là blockchain.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Một khối thông thường trong chuỗi blockchain có những thành phần cốt lõi nào? (chọn một)

A. Dữ liệu, mã băm của khối và mã băm khối trước  
B. Tên chủ sở hữu, mật khẩu và khóa giải mã  
C. Bản sao của toàn bộ Internet và chữ ký của mọi nút  
D. Chỉ dữ liệu giao dịch, không có thông tin liên kết  

**Đáp án:** A. **Giải thích:** Khối gắn dữ liệu với mã băm của chính nó và mã băm khối trước; các lựa chọn khác mô tả thành phần không bắt buộc hoặc bỏ mất liên kết.

### Câu 2

Khối khởi nguyên khác các khối tiếp theo ở điểm nào? (chọn một)

A. Nó không có dữ liệu và không có mã băm riêng.  
B. Nó là khối đầu tiên nên không tham chiếu khối trước.  
C. Nó được tạo lại mỗi khi thêm một khối mới.  
D. Nó luôn chứa bản sao của mọi khối tương lai.  

**Đáp án:** B. **Giải thích:** Khối khởi nguyên đứng đầu chuỗi nên không có khối trước; nó vẫn có dữ liệu hoặc thông tin cấu hình tùy hệ thống và có mã băm riêng.

### Câu 3

SHA-256 tạo đầu ra có kích thước bao nhiêu bit và thường được biểu diễn bằng bao nhiêu ký tự thập lục phân? (chọn một)

A. 64 bit và 16 ký tự  
B. 128 bit và 32 ký tự  
C. 256 bit và 64 ký tự  
D. 512 bit và 128 ký tự  

**Đáp án:** C. **Giải thích:** Đầu ra là 256 bit; một chữ số thập lục phân biểu diễn 4 bit nên cần 64 ký tự.

### Câu 4

Cùng một văn bản được đưa vào cùng thuật toán SHA-256 hai lần. Đầu ra giống nhau; sau khi đổi một ký tự, đầu ra thay đổi mạnh. Hai tính chất được minh họa lần lượt là gì? (chọn một)

A. Một chiều và tính toán nhanh  
B. Chống va chạm và sao chép ngang hàng  
C. Hiệu ứng tuyết lở và tính quyết định  
D. Tính quyết định và hiệu ứng tuyết lở  

**Đáp án:** D. **Giải thích:** Cùng đầu vào cho cùng đầu ra là tính quyết định; thay đổi nhỏ làm đầu ra đổi mạnh là hiệu ứng tuyết lở. A và B không mô tả hai quan sát này; C đảo thứ tự.

### Câu 5

Đặc tính nào nói rằng không khả thi về mặt tính toán để suy ra dữ liệu gốc chỉ từ mã băm? (chọn một)

A. Tính một chiều  
B. Tính quyết định  
C. Tính toán nhanh  
D. Hiệu ứng tuyết lở  

**Đáp án:** A. **Giải thích:** Tính một chiều nói về việc khó khôi phục đầu vào. Tính quyết định nói về đầu ra ổn định, tính toán nhanh nói về hiệu quả, còn hiệu ứng tuyết lở nói về độ nhạy với thay đổi nhỏ.

### Câu 6

Hai dữ liệu khác nhau tạo ra cùng một mã băm được gọi là gì? (chọn một)

A. Khởi tạo  
B. Va chạm  
C. Sao chép  
D. Liên kết  

**Đáp án:** B. **Giải thích:** Va chạm là trường hợp hai đầu vào khác nhau cho cùng đầu ra băm. Ba lựa chọn còn lại không phải tên hiện tượng này.

### Câu 7

Giả sử dữ liệu trong khối 2 bị sửa nhưng khối 3 vẫn giữ nguyên trường mã băm khối trước. Hệ quả trực tiếp nào có thể được kiểm tra? (chọn một)

A. Mã băm khối 3 tự xóa dữ liệu khối 2.  
B. Mã băm khối 2 không đổi vì khối đã được ghi.  
C. Mã băm mới của khối 2 không khớp trường mã băm trước trong khối 3.  
D. Khối khởi nguyên tự chuyển xuống cuối chuỗi.  

**Đáp án:** C. **Giải thích:** Dữ liệu khối 2 đổi thì mã băm tính từ khối đó đổi, làm liên kết được khối 3 lưu không khớp. Việc ghi vào chuỗi không làm mã băm bất biến về mặt phép tính; hai lựa chọn còn lại không liên quan.

### Câu 8

Đâu là vai trò phù hợp của mạng ngang hàng khi các nút giữ bản sao sổ cái? (chọn nhiều)

A. Cho phép đối chiếu dữ liệu giữa nhiều bản sao.  
B. Làm cho mọi dữ liệu đầu vào tự động đúng sự thật.  
C. Khiến việc sửa một bản sao đơn lẻ dễ bị các bản sao khác phát hiện.  
D. Loại bỏ hoàn toàn nhu cầu về quy tắc mạng.  

**Đáp án:** A, C. **Giải thích:** Các bản sao hỗ trợ đối chiếu và phát hiện khác biệt. Chúng không bảo đảm dữ liệu đầu vào đúng và vẫn cần quy tắc để các nút xác định trạng thái được chấp nhận.

### Câu 9

Đúng hay sai: Vì đầu ra SHA-256 luôn có độ dài cố định, dữ liệu đầu vào cũng phải có cùng độ dài.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dữ liệu đầu vào có thể dài ngắn khác nhau; SHA-256 vẫn tạo đầu ra 256 bit.

### Câu 10

Giả sử cơ quan ghi hồ sơ quyền sở hữu lên blockchain. Điều nào blockchain không tự bảo đảm chỉ bằng việc ghi và băm hồ sơ? (chọn một)

A. Có thể kiểm tra xem dữ liệu ghi nhận có bị thay đổi hay không.  
B. Các nút có thể lưu bản sao theo quy tắc mạng.  
C. Mã băm có thể giúp liên kết hồ sơ với dữ liệu đã ghi.  
D. Người khai báo chắc chắn là chủ sở hữu hợp pháp ngoài đời.  

**Đáp án:** D. **Giải thích:** Blockchain có thể hỗ trợ kiểm tra tính toàn vẹn của dữ liệu đã ghi, nhưng không tự xác minh sự thật hoặc thẩm quyền của người nhập thông tin ngoài đời.

### Câu 11

Nêu ngắn gọn vì sao sửa dữ liệu ở một khối cũ có thể làm lộ sự không nhất quán trong chuỗi.

**Đáp án:** Dữ liệu đổi làm mã băm của khối đổi. Khối tiếp theo vẫn tham chiếu mã băm cũ, nên liên kết không còn khớp và có thể bị phát hiện.

### Câu 12

Đúng hay sai: Có thể xảy ra va chạm giữa các đầu vào của một hàm băm có đầu ra hữu hạn, nhưng thuật toán tốt cần làm việc tìm va chạm trở nên rất khó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với số lượng đầu vào không giới hạn và đầu ra hữu hạn, va chạm tồn tại theo nguyên lý pigeonhole. Khả năng chống va chạm nhằm khiến việc tìm va chạm không khả thi trong thực tế.

### Câu 13

Nêu hai cách blockchain có thể giúp bảo vệ lịch sử ghi nhận so với một tệp bảng tính đơn lẻ.

**Đáp án:** Các khối liên kết bằng mã băm nên sửa dữ liệu làm lộ liên kết không khớp. Mạng có thể lưu nhiều bản sao để các nút đối chiếu thay đổi.

### Câu 14

Đúng hay sai: Nếu dữ liệu được ghi trong blockchain thì không thể có bất kỳ ai sửa được nó trong mọi hoàn cảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tính bất biến là mức độ khó sửa âm thầm, được củng cố bởi liên kết, bản sao và quy tắc mạng; không phải lời bảo đảm tuyệt đối cho mọi hoàn cảnh.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Khối chứa dữ liệu, mã băm của khối và tham chiếu mã băm khối trước; khối đầu tiên không có khối trước.
- SHA-256 tạo đầu ra 256 bit, thường viết bằng 64 ký tự thập lục phân.
- Hàm băm tốt có tính một chiều, quyết định, tính toán nhanh, hiệu ứng tuyết lở và khả năng chống va chạm.
- Dữ liệu đổi làm mã băm đổi; liên kết giữa khối sau với khối trước vì vậy có thể không còn khớp.
- Bản sao trên mạng ngang hàng giúp đối chiếu và làm việc sửa một bản đơn lẻ dễ bị phát hiện hơn.
- Tính bất biến không đồng nghĩa với bảo đảm rằng dữ liệu đầu vào đúng hoặc không thể bị thay đổi trong mọi hoàn cảnh.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Tìm hiểu sâu một hệ sinh thái blockchain hoặc phân tích một ứng dụng Web3 theo mô hình đe dọa và lợi ích).

Tiếp theo là [Đồng thuận và bài toán Byzantine](../02-mang-va-dong-thuan/01-dong-thuan-va-bai-toan-byzantine.md), nơi bạn sẽ tìm hiểu cách các nút phối hợp để thống nhất trạng thái sổ cái.
