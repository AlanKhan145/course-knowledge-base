---
id: "flutter-dart--22"
title: "Ôn tập: Trạng thái và dữ liệu"
description: "Hệ thống hóa cách quản lý trạng thái, tải dữ liệu mạng và lưu dữ liệu cục bộ để chọn hướng xử lý phù hợp cho ứng dụng Flutter."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "state-management", "api", "offline"]
objectives:
  - "Phân biệt trạng thái cục bộ, trạng thái dùng chung và luồng dữ liệu một chiều."
  - "Mô tả chu trình gọi API, giải mã JSON và xử lý lỗi qua repository."
  - "Chọn trạng thái giao diện và cách lưu trữ phù hợp với tình huống."
  - "Vận dụng kiến thức module để phân tích các tình huống tải và đồng bộ dữ liệu."
prerequisites:
  - "Lưu trữ cục bộ và tùy chọn ngoại tuyến"
assessment: true
---

# Ôn tập: Trạng thái và dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối quản lý trạng thái, dữ liệu mạng và lưu trữ cục bộ thành một luồng xử lý thống nhất. Nắm được luồng đó giúp giao diện phản ánh đúng dữ liệu và vẫn có cách ứng xử rõ ràng khi mạng chậm hoặc mất kết nối.

## 1. Tổng quan

Trong một ứng dụng di động, người dùng chạm nút, ứng dụng thay đổi dữ liệu, gửi yêu cầu lên máy chủ hoặc đọc dữ liệu đã lưu. Giao diện cần thể hiện những thay đổi này mà không làm các màn hình phụ thuộc bị lệch nhau. Module đã đi từ trạng thái trong giao diện, qua giao tiếp HTTP và tải dữ liệu bất đồng bộ, đến lưu trữ trên thiết bị.

Bài ôn tập giúp bạn nhìn các phần như một chuỗi: sự kiện người dùng khởi tạo thay đổi; nơi quản lý trạng thái cập nhật; repository cung cấp hoặc ghi dữ liệu; giao diện chuyển giữa loading, success, empty và error. Với dữ liệu ngoại tuyến, ứng dụng có thể đọc bản lưu hoặc bộ nhớ đệm, sau đó đồng bộ khi có mạng.

## 2. Mục tiêu học tập

- [ ] Phân biệt trạng thái cục bộ với trạng thái dùng chung và giải thích khi nào nâng trạng thái lên widget cha.
- [ ] Mô tả request, response, mã trạng thái HTTP, giải mã JSON và vai trò của repository.
- [ ] Chọn cách biểu diễn trạng thái tải và cách lưu trữ phù hợp với dữ liệu.
- [ ] Phân tích cách làm mới, phân trang, chống gửi lặp và cập nhật giao diện an toàn.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Quản lý trạng thái trong ứng dụng](./01-quan-ly-trang-thai-trong-ung-dung.md), [Gọi API và xử lý dữ liệu mạng](./02-goi-api-va-xu-ly-du-lieu-mang.md), và [Tải dữ liệu và phản hồi giao diện](./03-tai-du-lieu-va-phan-hoi-giao-dien.md). Bài ngay trước là [Lưu trữ cục bộ và tùy chọn ngoại tuyến](./04-luu-tru-cuc-bo-va-tuy-chon-ngoai-tuyen.md).

Bạn nên nhớ Dart cơ bản, widget và cách một hàm bất đồng bộ trả về Future. Những nền tảng này giúp đọc các ví dụ về request và cập nhật giao diện dễ hơn.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["Sự kiện người dùng"] --> B["Trạng thái giao diện"]
  B --> C["Repository"]
  C --> D["HTTP request"]
  D --> E["Response và JSON"]
  E --> C
  C --> F["Lưu cục bộ và bộ nhớ đệm"]
  F --> B
  B --> G["Loading success empty error"]
```

Người dùng tạo ra sự kiện, còn giao diện phản ứng theo trạng thái hiện tại. Widget nhỏ có thể tự quản lý trạng thái; khi nhiều widget cần cùng dữ liệu, hãy đặt trạng thái tại widget cha phù hợp hoặc dùng giải pháp quản lý trạng thái đáp ứng độ phức tạp.

Repository gom logic lấy và ghi dữ liệu, giúp giao diện không phải tự xử lý chi tiết HTTP. Phản hồi máy chủ thường cần kiểm tra mã trạng thái và giải mã JSON thành mô hình dữ liệu trước khi hiển thị.

Dữ liệu có thể đến từ mạng hoặc bộ nhớ đệm cục bộ. Dù nguồn nào được dùng, giao diện nên biểu diễn rõ đang tải, có dữ liệu, không có kết quả hay gặp lỗi.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **state** (trạng thái) | Dữ liệu có thể thay đổi và ảnh hưởng đến giao diện hoặc hành vi ứng dụng. | Số mục trong giỏ hàng. |
| **local state** (trạng thái cục bộ) | Trạng thái chỉ cần thiết trong một widget hoặc một vùng giao diện nhỏ. | Trạng thái bật/tắt một ô chọn. |
| **shared state** (trạng thái dùng chung) | Trạng thái được nhiều widget hoặc màn hình cần đọc hay cập nhật. | Danh sách mục yêu thích hiện ở nhiều nơi. |
| **setState** (cập nhật trạng thái của StatefulWidget) | Cách báo cho Flutter rằng trạng thái bên trong StatefulWidget đã đổi để widget được dựng lại. | Tăng biến đếm trong callback nút. |
| **one-way data flow** (luồng dữ liệu một chiều) | Dữ liệu đi theo hướng có tổ chức từ nơi sở hữu trạng thái đến giao diện con; sự kiện được gửi ngược lên để yêu cầu thay đổi. | Widget con gọi callback khi người dùng chọn mục. |
| **state lifting** (nâng trạng thái lên widget cha) | Chuyển trạng thái lên widget tổ tiên chung để nhiều widget con cùng nhận một giá trị nhất quán. | Cha giữ bộ lọc mà hai vùng nội dung cùng dùng. |
| **HTTP** (giao thức truyền tải siêu văn bản) | Giao thức phổ biến để client gửi request và nhận response từ máy chủ. | Ứng dụng gửi yêu cầu lấy danh sách. |
| **REST** (kiểu thiết kế dịch vụ web REST) | Cách tổ chức API quanh tài nguyên và các thao tác HTTP; chi tiết endpoint tùy dịch vụ. | Client yêu cầu tài nguyên bài viết. |
| **request** (yêu cầu) | Thông điệp client gửi, thường gồm phương thức, địa chỉ, tiêu đề và có thể có phần thân. | Gửi dữ liệu biểu mẫu bằng POST. |
| **response** (phản hồi) | Thông điệp máy chủ trả về, thường có mã trạng thái, tiêu đề và dữ liệu. | Nhận JSON cùng mã trạng thái. |
| **status code** (mã trạng thái) | Số trong response cho biết kết quả xử lý request ở mức HTTP. | Kiểm tra mã để phân biệt phản hồi thành công với lỗi. |
| **JSON** (định dạng dữ liệu JSON) | Định dạng văn bản thường dùng để trao đổi dữ liệu có cấu trúc giữa client và máy chủ. | Một object có khóa và giá trị. |
| **repository** (lớp truy cập dữ liệu) | Thành phần gom cách lấy và ghi dữ liệu, che chi tiết nguồn dữ liệu khỏi phần giao diện. | Repository gọi API rồi trả về danh sách mô hình. |
| **loading** (đang tải) | Trạng thái cho biết thao tác lấy dữ liệu chưa hoàn tất. | Hiện chỉ báo tải khi chờ phản hồi. |
| **success** (thành công) | Trạng thái thao tác hoàn tất và có dữ liệu để trình bày. | Hiện các mục nhận được. |
| **empty** (không có dữ liệu) | Trạng thái thao tác hợp lệ nhưng kết quả không có mục nào. | Hiện lời nhắc khi danh sách rỗng. |
| **error** (lỗi) | Trạng thái thao tác không hoàn tất như mong đợi và cần thông báo hoặc cách thử lại. | Hiện thông báo khi kết nối thất bại. |
| **pagination** (phân trang) | Cách tải dữ liệu theo từng phần thay vì lấy toàn bộ danh sách trong một lần. | Tải thêm trang khi người dùng cuộn. |
| **timeout** (hết thời gian chờ) | Giới hạn thời gian chờ thao tác; khi vượt quá giới hạn, thao tác có thể kết thúc bằng lỗi. | Báo request không phản hồi kịp. |
| **shared_preferences** (lưu tùy chọn đơn giản) | Cơ chế lưu các giá trị nhỏ, đơn giản như tùy chọn người dùng trên thiết bị. | Lưu lựa chọn giao diện. |
| **local database** (cơ sở dữ liệu cục bộ) | Kho dữ liệu trên thiết bị phù hợp với dữ liệu có cấu trúc và cần truy vấn hoặc cập nhật. | Lưu các bản ghi cần hiển thị ngoại tuyến. |
| **cache** (bộ nhớ đệm) | Bản dữ liệu được giữ lại để truy cập nhanh hoặc hỗ trợ hiển thị khi nguồn chính chưa sẵn sàng. | Hiện dữ liệu đã lưu trong khi tải mới. |
| **offline synchronization** (đồng bộ ngoại tuyến) | Cách phối hợp dữ liệu cục bộ và dữ liệu máy chủ khi thiết bị mất rồi có lại kết nối. | Ghi thay đổi cục bộ và gửi lên khi mạng trở lại. |

## 6. Ví dụ minh họa

**Câu 4: chọn nơi đặt trạng thái.** Giả sử một trang có hai widget cần hiển thị cùng bộ lọc danh sách. Nếu mỗi widget tự giữ một bản, chúng có thể không đồng bộ sau khi người dùng đổi bộ lọc. Nâng trạng thái lên widget cha chung tạo một nơi sở hữu giá trị; widget con nhận dữ liệu và gửi sự kiện qua callback. Vì vậy chọn phương án đặt trạng thái ở cha chung, không phải nhân đôi local state hoặc cho mỗi widget tự gọi API.

**Câu 7: phân biệt empty và error.** Danh sách rỗng sau một response hợp lệ là empty: thao tác thành công nhưng không có mục. Mất mạng khiến request thất bại là error. Cả hai không nên bị gộp thành một màn hình trống, vì người dùng cần cách xử lý khác nhau: empty có thể gợi ý thêm dữ liệu hoặc đổi bộ lọc; error có thể cho thử lại.

**Câu 10: chọn nơi lưu.** Giả sử ứng dụng cần nhớ lựa chọn bật thông báo và lưu danh sách công việc có trường tiêu đề, hạn hoàn thành, trạng thái. shared_preferences phù hợp với tùy chọn nhỏ; danh sách có cấu trúc cần cơ sở dữ liệu cục bộ. Chọn cơ chế theo hình dạng và cách truy cập dữ liệu, không chỉ vì cả hai đều lưu trên thiết bị.

## 7. Những lỗi thường gặp

- **Local state và shared state:** trạng thái dùng trong một vùng nhỏ có thể giữ tại widget; dữ liệu nhiều widget cùng cần nên có chủ sở hữu chung. Dùng trạng thái toàn ứng dụng cho mọi chi tiết nhỏ khiến việc theo dõi thay đổi khó hơn.
- **Widget con và widget cha:** dữ liệu đi xuống, sự kiện yêu cầu thay đổi đi lên. Tránh để nhiều widget giữ các bản sao có thể lệch nhau.
- **Empty và error:** empty là kết quả hợp lệ không có mục; error là thao tác thất bại. Không dùng cùng một phản hồi khiến người dùng không biết có cần thử lại.
- **HTTP response và dữ liệu ứng dụng:** nhận được response chưa đồng nghĩa dữ liệu đã sẵn sàng để hiển thị. Cần xem mã trạng thái, giải mã JSON và chuyển đổi kiểu dữ liệu phù hợp.
- **Timeout và response lỗi:** timeout thường là vấn đề chờ kết nối hoặc xử lý quá lâu; mã trạng thái lỗi là phản hồi mà máy chủ đã gửi. Cách chẩn đoán và thông báo có thể khác nhau.
- **Cache và dữ liệu mới:** cache hỗ trợ truy cập nhanh hoặc ngoại tuyến nhưng có thể cũ. Cần có chiến lược làm mới và đồng bộ đơn giản phù hợp.
- **shared_preferences và cơ sở dữ liệu:** tùy chọn đơn giản không thay thế kho dữ liệu có cấu trúc cần truy vấn, cập nhật nhiều bản ghi.
- **Tác vụ bất đồng bộ và vòng đời giao diện:** khi request hoàn tất, kiểm tra widget còn tồn tại trước khi cập nhật state để tránh cập nhật UI không còn gắn với cây widget.

## 8. Câu hỏi ôn tập

### Câu 1

Trạng thái cục bộ phù hợp nhất với tình huống nào?

A. Hai màn hình độc lập cùng cần giỏ hàng  
B. Một ô chọn chỉ ảnh hưởng đến chính widget chứa nó  
C. Danh sách cần dùng chung trong toàn ứng dụng  
D. Dữ liệu cần đồng bộ với máy chủ  

**Đáp án:** B. **Giải thích:** Trạng thái chỉ phục vụ một widget là local state; các lựa chọn khác cần chia sẻ hoặc giao tiếp dữ liệu rộng hơn.

### Câu 2

Khi hai widget con cần dùng chung một bộ lọc, cách tổ chức nào hợp lý?

A. Mỗi widget giữ bản sao riêng và tự sửa  
B. Đặt bộ lọc trong callback của nút bất kỳ  
C. Nâng trạng thái lên widget cha chung rồi truyền dữ liệu và callback xuống  
D. Lưu bộ lọc trong cơ sở dữ liệu trước mỗi lần dựng giao diện  

**Đáp án:** C. **Giải thích:** Widget cha chung có thể sở hữu trạng thái và cung cấp cùng một giá trị cho các con. Bản sao riêng dễ lệch nhau; lưu bền vững không cần thiết chỉ để chia sẻ trạng thái giao diện.

### Câu 3

Phát biểu nào mô tả đúng luồng dữ liệu một chiều?

A. Dữ liệu từ nơi sở hữu trạng thái truyền xuống; sự kiện từ con báo ngược lên  
B. Mọi widget đều tự gọi API để tìm dữ liệu mới nhất  
C. Widget cha luôn đọc trực tiếp biến nội bộ của widget con  
D. Dữ liệu chỉ được truyền khi màn hình đóng  

**Đáp án:** A. **Giải thích:** Mô hình này làm rõ nơi sở hữu dữ liệu và cách yêu cầu thay đổi. Các cách còn lại làm luồng phụ thuộc khó theo dõi hoặc sai thời điểm.

### Câu 4

Giả sử hai phần giao diện trên cùng một màn hình cùng lọc danh sách. Người dùng đổi bộ lọc ở phần thứ nhất nhưng phần thứ hai không đổi. Cách sửa phù hợp nhất là gì?

A. Thêm một bộ lọc độc lập vào phần thứ hai  
B. Gọi lại ứng dụng từ đầu sau mỗi lần chạm  
C. Chuyển dữ liệu vào tiêu đề HTTP  
D. Đặt trạng thái bộ lọc ở widget cha chung và dựng lại các phần liên quan  

**Đáp án:** D. **Giải thích:** Widget cha chung có thể cung cấp một giá trị nhất quán. Nhân đôi trạng thái không giải quyết đồng bộ; HTTP và khởi động lại không liên quan đến chia sẻ state giao diện.

### Câu 5

Một request HTTP thường nhận kết quả dữ liệu từ đâu?

A. Response do máy chủ gửi về  
B. Tên class của widget  
C. Callback dựng giao diện  
D. Tệp cấu hình chủ đề  

**Đáp án:** A. **Giải thích:** Client gửi request và máy chủ trả response. Các lựa chọn khác không phải nơi chứa phản hồi HTTP.

### Câu 6

(chọn nhiều) Khi xử lý response của API, những việc nào có thể cần thiết trước khi hiển thị dữ liệu?

A. Bỏ qua mã trạng thái vì body luôn hợp lệ  
B. Kiểm tra mã trạng thái  
C. Giải mã JSON và chuyển thành mô hình phù hợp  
D. Đảm bảo mọi response đều là danh sách không rỗng  

**Đáp án:** B, C. **Giải thích:** Mã trạng thái giúp hiểu kết quả HTTP, còn JSON cần được giải mã để ứng dụng sử dụng. Body có thể không hợp lệ hoặc dữ liệu rỗng, nên A và D không đúng.

### Câu 7

Đúng hay sai: Một response hợp lệ chứa danh sách rỗng nên được xem là error vì không có mục để hiển thị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Danh sách rỗng sau thao tác thành công là empty; error biểu thị thao tác thất bại hoặc không thể hoàn tất như mong đợi.

### Câu 8

Vai trò chính của repository trong ứng dụng là gì?

A. Vẽ chỉ báo đang tải cho mọi widget  
B. Lưu duy nhất màu sắc của chủ đề  
C. Gom logic lấy và ghi dữ liệu, che chi tiết nguồn khỏi giao diện  
D. Thay thế hoàn toàn HTTP và cơ sở dữ liệu  

**Đáp án:** C. **Giải thích:** Repository làm ranh giới truy cập dữ liệu, có thể phối hợp nguồn mạng và cục bộ. Nó không thay thế các cơ chế bên dưới hay chịu trách nhiệm vẽ giao diện.

### Câu 9

Giao diện nên làm gì khi đang chờ request lấy danh sách hoàn tất?

A. Hiển thị trạng thái loading phù hợp  
B. Hiển thị empty ngay lập tức  
C. Xem như request đã thành công  
D. Gửi lặp request liên tục cho đến khi có dữ liệu  

**Đáp án:** A. **Giải thích:** Loading cho biết thao tác đang diễn ra. Empty chỉ phù hợp khi đã có kết quả rỗng; gửi lặp có thể gây tải thừa và hành vi không mong muốn.

### Câu 10

Giả sử một ứng dụng cần lưu tùy chọn bật thông báo và danh sách công việc có nhiều trường. Chọn cách lưu nào hợp lý?

A. Lưu cả hai dưới dạng một biến trạng thái của widget  
B. Dùng shared_preferences cho tùy chọn đơn giản và cơ sở dữ liệu cục bộ cho danh sách có cấu trúc  
C. Chỉ dùng bộ nhớ đệm trong RAM cho mọi trường hợp  
D. Chỉ lưu trên máy chủ để ứng dụng luôn dùng được ngoại tuyến  

**Đáp án:** B. **Giải thích:** shared_preferences hợp với tùy chọn nhỏ; cơ sở dữ liệu cục bộ hợp với tập dữ liệu có cấu trúc. RAM không bền qua lần chạy, còn chỉ lưu máy chủ không hỗ trợ truy cập khi mất kết nối.

### Câu 11

Phân trang cơ bản giải quyết vấn đề nào?

A. Xóa hoàn toàn lỗi mạng  
B. Đảm bảo response có mã thành công  
C. Thay JSON bằng trạng thái widget  
D. Tải dữ liệu theo từng phần thay vì lấy toàn bộ trong một lần  

**Đáp án:** D. **Giải thích:** Phân trang chia dữ liệu thành các phần được tải dần. Nó không đảm bảo mạng hoặc mã trạng thái và không thay đổi định dạng JSON.

### Câu 12

Vì sao cần chống gửi lặp khi người dùng khởi tạo thao tác tải hoặc gửi dữ liệu?

A. Để mọi response trở thành empty  
B. Để bỏ qua bước kiểm tra lỗi  
C. Để tránh nhiều thao tác trùng nhau khi thao tác trước chưa hoàn tất  
D. Để thay thế việc hiển thị loading  

**Đáp án:** C. **Giải thích:** Khóa nút hoặc theo dõi thao tác đang chạy có thể ngăn request trùng. Việc này không thay thế xử lý lỗi hay phản hồi loading.

### Câu 13

Đúng hay sai: Sau tác vụ bất đồng bộ, một StatefulWidget có thể kiểm tra mounted trước khi gọi setState để tránh cập nhật giao diện đã bị gỡ khỏi cây widget.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kiểm tra mounted trước khi cập nhật giúp tránh gọi setState trên State không còn gắn với giao diện.

### Câu 14

Giả sử thiết bị mất mạng nhưng đã có bản dữ liệu trong cache. Mô tả nào phù hợp nhất?

A. Cache luôn mới hơn dữ liệu máy chủ  
B. Ứng dụng có thể hiển thị bản lưu và cần xử lý làm mới hoặc đồng bộ khi mạng trở lại  
C. Phải xóa dữ liệu cục bộ khi mất mạng  
D. shared_preferences tự biến thành máy chủ REST  

**Đáp án:** B. **Giải thích:** Cache có thể giúp truy cập khi offline, nhưng có thể cũ nên cần chính sách làm mới hoặc đồng bộ. Các phương án còn lại gán cho cache hay shared_preferences khả năng không có.

### Câu 15

Nêu một khác biệt giữa timeout và lỗi có mã trạng thái HTTP.

**Đáp án:** Timeout là thao tác vượt quá giới hạn chờ mà không hoàn tất kịp; lỗi có mã trạng thái là response đã nhận nhưng cho biết kết quả HTTP không thành công. Ứng dụng nên phân biệt để thông báo và xử lý phù hợp.

### Câu 16

Kể tên bốn trạng thái giao diện thường dùng khi tải dữ liệu và nêu ngắn ý nghĩa của từng trạng thái.

**Đáp án:** Loading là đang tải; success là tải thành công và có dữ liệu; empty là thao tác thành công nhưng không có mục; error là thao tác thất bại hoặc không hoàn tất như mong đợi.

## 9. Tóm tắt kiến thức

- Local state thuộc phạm vi nhỏ; shared state nên có nơi sở hữu rõ ràng khi nhiều widget cùng dùng.
- Luồng dữ liệu một chiều giúp truyền dữ liệu xuống và đưa sự kiện yêu cầu thay đổi lên.
- HTTP request nhận response; cần xem mã trạng thái và giải mã JSON trước khi dùng dữ liệu.
- Repository gom cách truy cập dữ liệu, giúp giao diện tách khỏi chi tiết mạng và lưu trữ.
- Loading, success, empty và error diễn tả các kết quả khác nhau; làm mới, phân trang và chống gửi lặp hỗ trợ trải nghiệm ổn định.
- shared_preferences phù hợp với tùy chọn đơn giản; cơ sở dữ liệu cục bộ phù hợp với dữ liệu có cấu trúc.
- Cache và đồng bộ ngoại tuyến giúp ứng dụng xử lý khi mất kết nối; dữ liệu cục bộ có thể cần làm mới khi mạng trở lại.

## 10. Bài học tiếp theo

Tiếp tục với [Kiểm thử ứng dụng Flutter](../05-hoan-thien-kiem-thu-va-phat-hanh/01-kiem-thu-ung-dung-flutter.md) để kiểm tra các luồng trạng thái, dữ liệu và tương tác trước khi hoàn thiện ứng dụng.
