---
id: "star-shooter--16"
title: "Ôn tập: Build và chia sẻ"
description: "Hệ thống hóa quy trình chọn nền tảng, tạo bản build và chia sẻ trò chơi để người khác có thể chạy thử."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "build", "chia-se"]
objectives:
  - "Giải thích được build game là gì và vì sao phải chọn nền tảng đích."
  - "Liệt kê được các bước chuẩn bị, tạo và kiểm tra bản build."
  - "So sánh được việc chia sẻ dự án Unity với chia sẻ bản build."
  - "Vận dụng checklist để xử lý tình huống phát hành bản chơi thử."
prerequisites:
  - "Build game sang nền tảng mục tiêu và chia sẻ"
assessment: true
---

# Ôn tập: Build và chia sẻ

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn nối các quyết định về nền tảng, cấu hình build, kiểm tra và đóng gói thành một quy trình có thể lặp lại. Làm đúng quy trình giúp người nhận mở được trò chơi và phản hồi trên thiết bị mục tiêu.

## 1. Tổng quan

Module Build và chia sẻ tập trung vào hai việc: đưa trò chơi sang nền tảng mong muốn và chuyển trò chơi đó cho người khác sử dụng. Trong Unity, làm xong cảnh chơi trong Editor chưa có nghĩa là trò chơi đã sẵn sàng cho người nhận. Bạn cần chọn nền tảng đích, kiểm tra thiết lập liên quan, tạo bản build, rồi thử chạy chính bản build ấy.

Bài ôn tập này giúp bạn nhìn quy trình như một chuỗi quyết định. Trước hết, xác định ai sẽ chơi và trên thiết bị nào. Tiếp theo, chuẩn bị dự án và tạo bản build phù hợp. Cuối cùng, chia sẻ đúng các tệp cần thiết kèm hướng dẫn mở hoặc chạy. Mục tiêu không phải ghi nhớ từng nút bấm theo một phiên bản Unity, mà là hiểu vì sao mỗi bước tồn tại và biết kiểm tra kết quả.

Giả sử bạn muốn gửi game bắn phi thuyền cho một người bạn chơi trên máy tính. Bạn cần chọn cấu hình desktop phù hợp với hệ điều hành của bạn ấy, tạo bản build, giải nén hoặc mở gói theo cách thích hợp, rồi tự chạy thử trước khi gửi. Nếu chỉ gửi thư mục dự án Unity, người nhận còn cần Unity và có thể phải xử lý thiết lập dự án; nếu gửi bản build, họ thường chỉ cần các tệp thực thi và dữ liệu đi kèm đúng nền tảng.

## 2. Mục tiêu học tập

- [ ] Giải thích được sự khác nhau giữa dự án Unity và bản build có thể chạy.
- [ ] Liệt kê được các quyết định chính trước khi build sang nền tảng mục tiêu.
- [ ] Nhận biết được các lỗi thường gặp khi kiểm tra và chia sẻ bản build.
- [ ] Chọn được cách đóng gói phù hợp trong một tình huống chia sẻ cụ thể.

## 3. Kiến thức cần chuẩn bị

Bạn có thể ôn lại nền tảng thao tác Editor trong [Khởi tạo dự án Unity 2D và làm quen Editor](../01-nen-tang-unity-csharp/01-khoi-tao-du-an-unity-2d-va-lam-quen-editor.md), và cách hoàn thiện, kiểm tra trò chơi trong [Kiểm thử, sửa lỗi và cân bằng độ khó](../03-hoan-thien-va-kiem-thu/03-kiem-thu-sua-loi-va-can-bang-do-kho.md). Bài này nối trực tiếp với [Build game sang nền tảng mục tiêu và chia sẻ](./01-build-game-sang-nen-tang-muc-tieu-va-chia-se.md).

Khi ôn, hãy phân biệt việc trò chơi chạy trong Editor với việc chạy độc lập sau khi build. Bản build cần được kiểm tra trong điều kiện gần với cách người nhận sẽ sử dụng.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Người chơi và thiết bị"] --> B["Chọn nền tảng đích"]
B --> C["Kiểm tra cấu hình dự án"]
C --> D["Tạo bản build"]
D --> E["Chạy thử bản build"]
E --> F["Đóng gói và chia sẻ"]
F --> G["Nhận phản hồi"]
G --> C
```

Bắt đầu bằng người nhận và thiết bị họ dùng, vì hai yếu tố này định hướng nền tảng đích. Trước khi tạo build, kiểm tra cảnh khởi động, tài nguyên và thiết lập cần thiết của dự án. Sau khi build, chạy thử sản phẩm đầu ra thay vì chỉ bấm Play trong Editor. Khi chia sẻ, chuyển đủ thành phần để trò chơi hoạt động và nói rõ cách mở. Phản hồi từ người chơi có thể dẫn đến chỉnh sửa dự án và tạo một bản build mới.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Build** (bản dựng) | Quá trình Unity chuẩn bị và xuất trò chơi thành các tệp phù hợp với nền tảng đích. | Xuất trò chơi thành ứng dụng chạy trên máy tính. |
| **Target platform** (nền tảng đích) | Nền tảng hoặc môi trường mà bản build được tạo ra để chạy. | Chọn máy tính để bàn làm nơi người nhận chơi. |
| **Build settings** (thiết lập build) | Các lựa chọn điều khiển nền tảng, cảnh và một số cấu hình liên quan khi tạo bản build. Tên mục và cách bố trí có thể khác theo phiên bản Unity. | Kiểm tra nền tảng đang được chọn trước khi xuất. |
| **Build output** (đầu ra build) | Tập hợp tệp được tạo sau khi build; có thể gồm tệp chạy và dữ liệu cần đi kèm. | Gửi cả thư mục đầu ra khi trò chơi cần tệp dữ liệu bên cạnh tệp chạy. |
| **Deployment** (triển khai) | Đưa sản phẩm tới môi trường hoặc người dùng dự kiến để họ có thể cài đặt hay chạy. | Chuyển gói trò chơi cho người thử trên thiết bị đích. |
| **Project** (dự án) | Các cảnh, mã, tài nguyên và thiết lập dùng để phát triển trò chơi trong Unity. | Thư mục dự án mở bằng Unity Editor. |
| **Test build** (bản build thử nghiệm) | Bản build được tạo để xác nhận trò chơi hoạt động trước khi chia sẻ rộng hơn. | Tự mở bản build và chơi qua luồng chính. |

## 6. Ví dụ minh họa

**Câu khó: chọn cách chia sẻ phù hợp.** Giả sử người nhận chỉ muốn chơi thử game trên máy tính, không sửa mã hay cảnh. Hãy ưu tiên gửi build cho đúng nền tảng, đóng gói đủ tệp đầu ra và kèm hướng dẫn chạy. Gửi cả project có thể hữu ích nếu người nhận cần phát triển tiếp, nhưng sẽ buộc họ có môi trường Unity tương thích và không phải cách gọn nhất để chỉ chơi thử.

**Câu khó: xác định lỗi nằm ở đâu.** Nếu game chạy trong Editor nhưng bản build mở lên không vào cảnh chơi, trước tiên kiểm tra cảnh khởi động có nằm trong danh sách cảnh được đưa vào build và các thiết lập liên quan có đúng không. Không kết luận ngay rằng mã gameplay hỏng: khác biệt có thể đến từ cấu hình hoặc nội dung không được đưa vào đầu ra. Chạy thử build giúp phát hiện nhóm lỗi mà Play Mode không thể đại diện đầy đủ.

**Câu khó: chọn nền tảng.** Nếu người nhận dùng một thiết bị khác với thiết bị bạn đang thử trong Editor, chọn nền tảng đích theo thiết bị người nhận, không theo sự tiện lợi hiện tại của bạn. Sau đó kiểm tra bản build trên môi trường đích nếu có thể. Một build cho nền tảng này không mặc nhiên chạy được trên nền tảng khác; mỗi môi trường có yêu cầu và cách đóng gói riêng.

## 7. Những lỗi thường gặp

- **Project và build:** project là nguyên liệu để tiếp tục phát triển; build là đầu ra cho một nền tảng. Gửi project không đồng nghĩa người nhận đã có trò chơi chạy được ngay.
- **Play Mode và chạy build:** Play Mode kiểm tra bên trong Editor; chạy build kiểm tra sản phẩm đã xuất. Kết quả ở một nơi không đảm bảo nơi kia giống hệt.
- **Nền tảng hiện tại và nền tảng đích:** máy bạn đang dùng không nhất thiết là nơi người nhận chơi. Chọn sai đích có thể tạo đầu ra không phù hợp.
- **Tệp chạy và toàn bộ đầu ra:** một số bản build cần thư mục dữ liệu đi kèm. Chỉ gửi riêng tệp chạy có thể khiến trò chơi thiếu nội dung.
- **Build thành công và build đã được xác nhận:** Unity tạo được tệp chưa chứng minh trò chơi mở đúng, hiển thị đúng hoặc chơi được. Hãy chạy thử trước khi chia sẻ.
- **Chia sẻ và triển khai:** chia sẻ là chuyển sản phẩm tới người khác; triển khai còn bao hàm việc đưa sản phẩm vào môi trường sử dụng dự kiến. Cách triển khai phụ thuộc nền tảng và cách người nhận truy cập.

> [!TIP] Checklist ngắn
> Xác định thiết bị người nhận, chọn nền tảng đích, kiểm tra cảnh và cấu hình, tạo build, chạy thử đầu ra, đóng gói đủ tệp, rồi ghi hướng dẫn mở.

## 8. Câu hỏi ôn tập

### Câu 1

Mục đích chính của việc chọn nền tảng đích trước khi build là gì?

A. Để đầu ra phù hợp với môi trường người nhận sẽ chạy trò chơi  
B. Để tự động thay đổi toàn bộ nội dung gameplay  
C. Để xóa các cảnh không liên quan khỏi project gốc  
D. Để bỏ qua bước chạy thử sau khi build  

**Đáp án:** A. **Giải thích:** Nền tảng đích định hướng loại đầu ra cần tạo. Lựa chọn này không tự viết lại gameplay, xóa cảnh khỏi project hay thay thế việc kiểm tra.

### Câu 2

Điều nào mô tả đúng nhất một project Unity?

A. Chỉ là tệp chạy độc lập đã xuất cho người chơi  
B. Tập hợp tài nguyên và thiết lập dùng để phát triển trò chơi  
C. Một bản sao tự động của mọi build đã tạo  
D. Chỉ gồm mã C# mà không có cảnh hoặc tài nguyên  

**Đáp án:** B. **Giải thích:** Project chứa các thành phần phát triển như cảnh, mã, tài nguyên và thiết lập. Tệp chạy không phải toàn bộ project.

### Câu 3

Bạn tạo build thành công. Bước nào xác nhận tốt hơn rằng người nhận có thể chơi?

A. Đổi tên thư mục project cho dễ nhận biết  
B. Mở lại một cảnh trong Editor rồi dừng tại đó  
C. Chạy bản build và thử luồng chơi chính  
D. Xóa các tệp không quen thuộc khỏi đầu ra  

**Đáp án:** C. **Giải thích:** Cần kiểm tra chính đầu ra đã tạo. Đổi tên hoặc mở cảnh trong Editor không kiểm tra cách build hoạt động; xóa tệp có thể làm build hỏng.

### Câu 4

Đúng hay sai: Nhận định sau đúng hay sai: Nếu trò chơi chạy trong Play Mode thì bản build chắc chắn chạy giống hệt trên mọi nền tảng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Play Mode và bản build có thể khác do cấu hình, nền tảng hoặc nội dung được đưa vào đầu ra. Cần kiểm tra build trên môi trường dự kiến.

### Câu 5

Giả sử bạn gửi trò chơi cho một người chỉ muốn chơi thử và không có nhu cầu chỉnh sửa. Nên ưu tiên cách nào?

A. Chỉ gửi một tệp mã C# chứa điều khiển tàu  
B. Gửi ảnh chụp cửa sổ Game trong Editor  
C. Gửi project và yêu cầu người nhận tự tìm cảnh khởi động  
D. Gửi build phù hợp, đủ tệp cần thiết và hướng dẫn chạy  

**Đáp án:** D. **Giải thích:** Build được tạo cho mục đích chạy trò chơi. Mã hoặc ảnh không tạo thành trò chơi hoàn chỉnh; project phù hợp hơn khi người nhận cần tiếp tục phát triển.

### Câu 6

Trước khi tạo build, những việc nào hữu ích? (chọn nhiều)

A. Xác định nền tảng người nhận sẽ dùng  
B. Kiểm tra cảnh khởi động và thiết lập liên quan  
C. Xóa tùy ý các tệp trong thư mục đầu ra cũ  
D. Kiểm tra nội dung cần có trong bản build  

**Đáp án:** A, B, D. **Giải thích:** Nền tảng, cảnh và nội dung cần đóng gói đều ảnh hưởng đến đầu ra. Xóa tệp tùy ý không phải bước chuẩn bị an toàn.

### Câu 7

Nếu build mở được nhưng thiếu một phần nội dung trò chơi, hướng kiểm tra nào hợp lý?

A. Bỏ qua vì Editor đã hiển thị nội dung đó  
B. Kiểm tra cấu hình và các thành phần được đưa vào build  
C. Đổi tên trò chơi rồi gửi lại nguyên gói  
D. Kết luận rằng mọi thiết bị đều thiếu nội dung giống nhau  

**Đáp án:** B. **Giải thích:** Hãy xem nội dung có được đưa vào đầu ra và cấu hình có phù hợp không. Việc Editor hiển thị không đảm bảo nội dung đã nằm trong build; đổi tên không sửa nguyên nhân.

### Câu 8

Đúng hay sai: Nhận định sau đúng hay sai: Một số build cần chia sẻ cả thư mục dữ liệu đi kèm với tệp chạy.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đầu ra có thể gồm nhiều tệp cần thiết. Cần giữ cấu trúc và các thành phần build yêu cầu khi đóng gói.

### Câu 9

Điều gì phân biệt việc chia sẻ project với chia sẻ build?

A. Project chỉ chạy trên điện thoại còn build chỉ chạy trong Editor  
B. Project không chứa tài nguyên còn build luôn chứa toàn bộ mã nguồn  
C. Project phục vụ phát triển; build là đầu ra để chạy trên nền tảng đã chọn  
D. Hai cách giống nhau, chỉ khác tên thư mục  

**Đáp án:** C. **Giải thích:** Project là môi trường làm việc phát triển, còn build là sản phẩm xuất ra để sử dụng. Thành phần cụ thể của build tùy nền tảng.

### Câu 10

Giả sử người nhận dùng hệ điều hành khác với máy bạn. Bạn nên làm gì?

A. Chọn nền tảng phù hợp với người nhận và xác nhận build trên môi trường đó nếu có thể  
B. Gửi build hiện có và cam kết nó chắc chắn tương thích  
C. Chỉ gửi project rồi giả định mọi thiết lập sẽ tự chuyển đổi  
D. Bỏ qua nền tảng vì Unity tự chọn theo người nhận  

**Đáp án:** A. **Giải thích:** Build cần phù hợp nền tảng mục tiêu. Không nên giả định đầu ra hiện có tự chạy ở môi trường khác hoặc Unity tự chọn thay bạn.

### Câu 11

Đúng hay sai: Nhận định sau đúng hay sai: Build tạo thành công đồng nghĩa trò chơi đã được kiểm thử đầy đủ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tạo tệp thành công chỉ cho biết quá trình xuất hoàn tất. Bạn vẫn cần mở build, thử luồng chơi và kiểm tra những phần quan trọng.

### Câu 12

Nêu ngắn gọn một quy trình hợp lý từ lúc chuẩn bị đến lúc chia sẻ game bắn phi thuyền.

**Đáp án:** Xác định nền tảng người nhận, kiểm tra cảnh và cấu hình, tạo build, tự chạy thử đầu ra, rồi đóng gói đủ tệp kèm hướng dẫn mở.

### Câu 13

Vì sao không nên xóa các tệp trong thư mục build chỉ vì tên của chúng không quen thuộc?

**Đáp án:** Một số tệp có thể là dữ liệu hoặc thành phần cần thiết để trò chơi chạy. Chỉ loại bỏ tệp khi đã xác định chắc chắn nó không được build yêu cầu.

### Câu 14

Nêu một lý do nên thử build trên thiết bị hoặc môi trường gần với thiết bị của người nhận.

**Đáp án:** Việc thử gần môi trường sử dụng thật giúp phát hiện vấn đề tương thích hoặc cách chạy mà Play Mode trên máy phát triển có thể không bộc lộ.

## 9. Tóm tắt kiến thức

- Xác định người nhận và nền tảng trước khi tạo đầu ra.
- Project là môi trường phát triển; build là đầu ra phục vụ chạy trò chơi.
- Kiểm tra cảnh, cấu hình và nội dung cần có trước khi build.
- Chạy thử chính bản build, không chỉ dựa vào Play Mode.
- Giữ đủ tệp đầu ra cần thiết khi đóng gói và chia sẻ.
- Ghi rõ cách mở để người nhận bắt đầu chơi được.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo gợi ý là tự mở rộng game với màn chơi, boss, lưu điểm cao hoặc chế độ chơi mới.
