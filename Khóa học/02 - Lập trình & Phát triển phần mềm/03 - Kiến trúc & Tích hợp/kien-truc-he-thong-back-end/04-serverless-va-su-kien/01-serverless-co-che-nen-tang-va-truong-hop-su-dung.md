---
id: "kientruc-backend--14"
title: "Serverless, cơ chế, nền tảng và trường hợp sử dụng"
description: "Giải thích cơ chế serverless, so sánh lợi ích và giới hạn, rồi chọn được tình huống phù hợp để áp dụng."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "serverless", "cloud", "event-driven"]
objectives:
  - "Giải thích serverless và luồng kích hoạt hàm theo sự kiện."
  - "So sánh lợi ích, giới hạn và cách tính phí thường gặp của serverless."
  - "Liệt kê các nền tảng và dịch vụ thường dùng trong kiến trúc serverless."
  - "Vận dụng tiêu chí tải, vận hành và kiểm soát hạ tầng để chọn trường hợp phù hợp."
prerequisites:
  - "Ôn tập: Kiến trúc dịch vụ và tích hợp"
assessment: true
---

# Serverless, cơ chế, nền tảng và trường hợp sử dụng
> [!SUMMARY] Tóm tắt nhanh
> Serverless giúp đội phát triển triển khai logic ứng dụng mà không trực tiếp quản lý máy chủ; nhà cung cấp cloud vận hành phần hạ tầng. Bài học giải thích cơ chế kích hoạt, mở rộng và tính phí, đồng thời giúp nhận ra khi nào mô hình này phù hợp hoặc gây thêm chi phí và độ phức tạp.

## 1. Tổng quan
Một back-end cần nơi chạy mã, kết nối dữ liệu, tiếp nhận yêu cầu và xử lý lúc lưu lượng tăng. Với cách triển khai truyền thống, đội ngũ thường phải cấp phát và vận hành máy chủ; serverless chuyển phần lớn việc đó cho nhà cung cấp cloud. Tên gọi không có nghĩa là hệ thống không có máy chủ: máy chủ vẫn tồn tại, nhưng được quản lý ở phía nhà cung cấp. Đây là điểm mở đầu của Module 4; bài tiếp theo đi sâu vào giao tiếp bất đồng bộ và xử lý sự kiện.

## 2. Mục tiêu học tập
- [ ] Giải thích serverless và luồng kích hoạt hàm theo sự kiện.
- [ ] So sánh lợi ích, giới hạn và cách tính phí thường gặp của serverless.
- [ ] Liệt kê các nền tảng và dịch vụ thường dùng trong kiến trúc serverless.
- [ ] Vận dụng tiêu chí tải, vận hành và kiểm soát hạ tầng để chọn trường hợp phù hợp.

## 3. Kiến thức cần chuẩn bị
Đọc [Ôn tập: Kiến trúc dịch vụ và tích hợp](../03-dich-vu-va-tich-hop/05-on-tap-kien-truc-dich-vu-va-tich-hop.md) để nhớ rằng một hệ thống có thể gồm nhiều thành phần giao tiếp với nhau.

Hai ý cần nhớ: API nhận yêu cầu từ ứng dụng khách; cơ sở dữ liệu lưu trạng thái bền vững. Serverless thay đổi cách vận hành phần compute, không tự động thay thế API, dữ liệu hay thiết kế nghiệp vụ.

## 4. Thử đoán trước
1. Nếu serverless vẫn có máy chủ, điều gì thực sự được “ẩn” khỏi đội phát triển?
2. Một tác vụ chỉ chạy khi có ảnh mới tải lên có thể tận dụng đặc điểm nào của serverless?
3. Nếu hệ thống chạy liên tục với tải ổn định, trả tiền theo mức dùng có luôn rẻ hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Serverless là mô hình vận hành
**Serverless** (điện toán không máy chủ theo góc nhìn người phát triển) là mô hình cloud trong đó nhà cung cấp chịu trách nhiệm phần lớn việc cấp phát, vá hệ thống và mở rộng hạ tầng chạy ứng dụng. Nhóm phát triển tập trung viết và triển khai chức năng nghiệp vụ thay vì trực tiếp cài máy chủ hay cấu hình hệ điều hành.

“Không máy chủ” là cách gọi dễ nhớ nhưng dễ gây hiểu nhầm. Vẫn có server vật lý hoặc ảo phía dưới. Khác biệt nằm ở ranh giới trách nhiệm: nhà cung cấp vận hành server, còn nhóm ứng dụng cấu hình dịch vụ, mã, quyền truy cập và cách xử lý lỗi.

### 5.2. Hàm được gọi khi có sự kiện
Trong nhiều nền tảng serverless, ứng dụng được chia thành **function** (hàm) hoặc dịch vụ nhỏ, được gọi khi có **event** (sự kiện). Sự kiện có thể là request API, file mới được tải lên, bản ghi mới trong database, message mới trong hàng đợi hoặc thời điểm đến theo lịch.

Luồng đơn giản:

```mermaid
flowchart LR
A["Sự kiện phát sinh"] --> B["Nền tảng nhận trigger"]
B --> C["Chạy hàm phù hợp"]
C --> D["Đọc hoặc ghi dữ liệu"]
D --> E["Trả kết quả hoặc hoàn tất tác vụ"]
```

Nền tảng có thể tạo thêm năng lực xử lý khi tải tăng và giảm tài nguyên khi tải hạ. Vì vậy mô hình thường được mô tả là **event-driven** (hướng sự kiện) và **pay-as-you-go** (trả theo mức dùng). Cụ thể tính theo lượt gọi, thời gian xử lý hoặc tài nguyên tiêu thụ tùy dịch vụ và cấu hình.

### 5.3. Những gì đội phát triển bớt phải quản lý
Đội ứng dụng thường không phải tự cài máy chủ, cấu hình hệ điều hành, vá lỗi hệ thống, cân bằng tải thủ công hay tự cấp thêm máy khi lưu lượng tăng. Nhà cung cấp đảm nhận phần lớn các tác vụ này. Điều đó giúp nhóm dành thời gian cho logic nghiệp vụ và cải thiện sản phẩm.

Tuy vậy, đội vẫn phải quản lý mã nguồn, cấu hình, quyền, dữ liệu, giới hạn dịch vụ, quan sát lỗi và chi phí. Serverless giảm trách nhiệm vận hành máy chủ, chứ không loại bỏ trách nhiệm kỹ thuật.

### 5.4. Nền tảng và dịch vụ thường gặp
Các nền tảng hàm phổ biến gồm AWS Lambda, Google Cloud Functions và Azure Functions. Trong hệ sinh thái AWS, kiến trúc có thể kết hợp nhiều dịch vụ:

| Dịch vụ | Vai trò thường gặp |
|---|---|
| Amazon API Gateway | Tạo điểm vào API cho ứng dụng |
| Amazon EventBridge | Định tuyến và xử lý sự kiện |
| AWS Step Functions | Điều phối workflow qua nhiều bước |
| Amazon SQS | Hàng đợi message |
| Amazon SNS | Gửi thông báo hoặc phân phối message |
| AWS AppSync | Cung cấp GraphQL API |
| AWS Fargate | Chạy container mà không phải quản lý server ở tầng container |

Fargate là lựa chọn compute được quản lý, nhưng không đồng nghĩa với function serverless. Nó thường phù hợp khi muốn đóng gói và chạy container. Cần phân biệt tên sản phẩm với đặc tính kiến trúc: “serverless” có thể mô tả mức độ quản lý hạ tầng, còn cách đóng gói workload có thể là hàm hoặc container.

### 5.5. Lợi ích và giới hạn ở mức khái quát
Serverless có thể giúp làm MVP hoặc thử nghiệm tính năng nhanh, giảm chi phí vận hành với workload ngắt quãng, thích nghi khi tải thay đổi và hỗ trợ web app, xử lý dữ liệu, batch processing, event ingestion, backend mobile app cùng workflow tự động hóa.

Đổi lại, dùng sâu dịch vụ riêng của một cloud có thể làm tăng **vendor lock-in** (phụ thuộc nhà cung cấp), khiến việc chuyển nền tảng khó hơn. Một số hàm ít được gọi có thể gặp độ trễ khởi động. Khả năng tinh chỉnh hệ điều hành, mạng hoặc runtime ở mức thấp có thể hạn chế. Khi function, trigger và dịch vụ phụ trợ nhiều lên, theo dõi, debug và quản trị cũng phức tạp hơn.

## 6. Giải thích chi tiết

### Chi phí phụ thuộc hình dạng tải
Nếu ứng dụng chỉ thỉnh thoảng xử lý yêu cầu, trả theo lượt chạy và thời gian dùng có thể tránh phải duy trì máy chủ chạy liên tục. Nhưng nếu workload chạy liên tục với tải lớn, ổn định, khoản dùng tích lũy có thể không có lợi so với phương án compute được cấp trước. Không thể kết luận rẻ hay đắt chỉ từ nhãn serverless; cần ước lượng tần suất, thời lượng xử lý, tài nguyên, lưu lượng dữ liệu và các dịch vụ liên quan.

### Tự mở rộng không xóa bỏ giới hạn
Tự scale giúp ứng dụng thích nghi khi request tăng, nhưng vẫn có giới hạn đồng thời, quota, kết nối cơ sở dữ liệu và khả năng của dịch vụ phụ trợ. Một hàm có thể được gọi nhiều lần cùng lúc; thiết kế cần an toàn khi xử lý đồng thời và tránh tạo tải vượt sức chịu của database. Các chi tiết về message, retry và xử lý trùng sẽ được học ở bài Giao tiếp bất đồng bộ và xử lý sự kiện.

> [!TIP] Tách trách nhiệm
> Hãy xác định rõ sự kiện đầu vào, việc hàm chịu trách nhiệm và kết quả đầu ra. Hàm nhỏ với ranh giới rõ thường dễ triển khai và kiểm tra hơn một hàm làm nhiều nghiệp vụ không liên quan.

### Độ trễ khởi động và trải nghiệm
Một hàm không chạy thường xuyên có thể cần khởi tạo môi trường trước khi xử lý request đầu tiên. Độ trễ này thường được gọi là **cold start** (khởi động lạnh). Mức ảnh hưởng phụ thuộc nền tảng, runtime, cấu hình và mẫu tải; không nên giả định mọi hàm đều gặp độ trễ giống nhau. Với tác vụ nền, người dùng có thể không nhận thấy; với API tương tác trực tiếp, cần đo trong môi trường thực tế.

> [!WARNING] Quan sát hệ thống
> Khi logic được chia ra nhiều hàm và trigger, một yêu cầu nghiệp vụ có thể đi qua nhiều thành phần. Cần lưu dấu vết tương quan, log và metric phù hợp để tìm lỗi xuyên suốt; việc nhà cung cấp vận hành server không tự động làm luồng ứng dụng dễ debug.

### Chọn mô hình theo yêu cầu
Serverless đáng cân nhắc khi cần MVP nhanh, tải không ổn định, ứng dụng dựa trên sự kiện, muốn giảm quản trị hạ tầng hoặc có tác vụ nhỏ độc lập với đầu vào và đầu ra rõ. Mô hình ít phù hợp hơn nếu ứng dụng chạy liên tục ở tải lớn ổn định, cần kiểm soát hạ tầng rất chi tiết hoặc yêu cầu runtime và cấu hình đặc biệt.

Một cách đánh giá thực tế là hỏi: tải có biến động không; phần nào có thể kích hoạt bằng sự kiện; độ trễ khởi động có chấp nhận được không; nhóm có cần kiểm soát sâu hệ điều hành và mạng không; chi phí của cả chuỗi dịch vụ được ước lượng ra sao; và đội có đủ khả năng quan sát nhiều thành phần không. Đây là quyết định kiến trúc theo bối cảnh, không phải quy tắc dùng một công nghệ cho mọi hệ thống.

## 7. Ví dụ minh họa
Giả sử một nhóm làm ứng dụng to-do list cho web. Nhóm muốn thử MVP trước khi biết rõ lượng người dùng.

1. Frontend gửi yêu cầu tạo, sửa hoặc xóa công việc đến Amazon API Gateway. Đây là điểm vào API, giúp giao diện không gọi trực tiếp hàm nội bộ.
2. API Gateway gọi AWS Lambda tương ứng. Mỗi hàm xử lý một thao tác nghiệp vụ cụ thể; nhóm không tự dựng máy chủ web riêng cho phần xử lý này.
3. Lambda kiểm tra dữ liệu đầu vào rồi đọc hoặc ghi công việc trong DynamoDB. Cơ sở dữ liệu vẫn là thành phần lưu trạng thái; serverless không làm dữ liệu tự biến mất hay tự nhất quán.
4. Giao diện web được cung cấp qua dịch vụ host tĩnh. Các thành phần cùng tạo nên backend nhưng mỗi thành phần có vai trò riêng.
5. Khi ít người dùng, các hàm ít được gọi; khi nhiều request đến, nền tảng có thể mở rộng số năng lực xử lý theo cấu hình và giới hạn dịch vụ. Nhóm trả phí theo mức dùng của các dịch vụ thay vì thuê máy chủ xử lý luôn chạy, nhưng vẫn phải theo dõi tổng chi phí.

Ví dụ minh họa khác: khi ảnh mới được tải lên cloud storage, sự kiện tải lên kích hoạt function. Function resize ảnh hoặc trích xuất metadata, rồi lưu ảnh dẫn xuất hoặc metadata vào storage hay database. Đây là tác vụ rõ đầu vào, đầu ra và chỉ chạy khi có sự kiện nên thường hợp với serverless. Nhóm vẫn cần xử lý lỗi nếu lưu ảnh thành công nhưng bước trích xuất thất bại.

## 8. Thực hành
Thiết kế sơ bộ một dịch vụ xử lý hóa đơn tải lên. Dịch vụ nhận file, trích xuất metadata cơ bản và lưu kết quả. Hãy ghi ra điểm vào, sự kiện kích hoạt, trách nhiệm của function, nơi lưu dữ liệu, hai lợi ích và hai giới hạn cần đánh giá.

- [ ] Chọn trigger phù hợp với lúc file xuất hiện.
- [ ] Nêu rõ function làm gì và dữ liệu nào được lưu.
- [ ] Nêu một lý do serverless phù hợp với tải ngắt quãng.
- [ ] Nêu một rủi ro vận hành và một rủi ro về độ trễ hoặc phụ thuộc nền tảng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể lưu file vào cloud storage và dùng sự kiện file mới làm trigger. Function đọc file, trích metadata rồi ghi kết quả vào database hoặc storage. Mô hình phù hợp nếu hóa đơn đến không đều, vì compute có thể được gọi theo sự kiện và nhóm giảm việc quản lý máy chủ. Cần theo dõi lỗi giữa các bước và quyền truy cập file; nếu người dùng chờ kết quả tức thời, cần đánh giá độ trễ khởi động. Dùng nhiều dịch vụ riêng của một cloud cũng làm việc chuyển nền tảng khó hơn.

</details>

## 9. Những lỗi thường gặp
- **Nhầm serverless với không có server** — server vẫn tồn tại; nhà cung cấp quản lý hạ tầng máy chủ thay cho đội ứng dụng.
- **Nhầm tự động scale với không giới hạn** — quota, năng lực database và cấu hình vẫn giới hạn hệ thống.
- **Nhầm trả theo mức dùng với luôn rẻ hơn** — workload liên tục, tải ổn định có thể cần so sánh với compute được cấp trước.
- **Nhầm giảm quản trị hạ tầng với hết việc vận hành** — đội vẫn phải quản lý bảo mật, dữ liệu, quan sát, lỗi, cấu hình và chi phí.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả serverless bằng một ví dụ có server nhưng đội phát triển không trực tiếp quản lý server.
2. Hãy kể lại luồng từ một sự kiện đến khi function hoàn tất xử lý.
3. Hãy giải thích vì sao tải ngắt quãng có thể hợp với trả phí theo mức dùng.
4. Hãy nêu một trường hợp bạn sẽ tránh serverless và lý do dựa trên yêu cầu cụ thể.

## 11. Câu hỏi ôn tập

### Câu 1
Điều gì mô tả đúng nhất serverless?

A. Ứng dụng không cần máy chủ vật lý hoặc máy chủ ảo để chạy  
B. Nhà cung cấp quản lý phần lớn hạ tầng máy chủ, còn nhóm tập trung vào mã và cấu hình ứng dụng  
C. Mọi chức năng nghiệp vụ phải đặt trong một tiến trình duy nhất  
D. Đội phát triển không còn cần quản lý dữ liệu hay quyền truy cập  

**Đáp án:** B. **Giải thích:** Máy chủ vẫn tồn tại nhưng nhà cung cấp quản lý phần lớn việc vận hành. Serverless không bắt buộc monolith và không xóa trách nhiệm dữ liệu hay bảo mật.

### Câu 2
Sự kiện nào có thể kích hoạt một function serverless?

A. Chỉ thao tác nhấn nút trên giao diện web  
B. Chỉ khi quản trị viên đăng nhập vào cloud console  
C. Chỉ khi máy chủ được khởi động lại thủ công  
D. Request API, file mới, bản ghi mới, message hoặc thời điểm theo lịch  

**Đáp án:** D. **Giải thích:** Function có thể được kích hoạt bởi nhiều loại sự kiện, gồm request, thay đổi dữ liệu, message, file và lịch. Các lựa chọn còn lại giới hạn sai loại trigger.

### Câu 3
Vì sao serverless có thể giảm chi phí cho workload ngắt quãng?

A. Có thể tránh duy trì compute chạy liên tục và tính phí theo mức dùng của dịch vụ  
B. Mọi dịch vụ đi kèm đều miễn phí khi function không chạy  
C. Database tự động không phát sinh chi phí lưu trữ  
D. Nhà cung cấp cam kết chi phí cố định không phụ thuộc tải  

**Đáp án:** A. **Giải thích:** Khi workload không đều, trả theo lần chạy hoặc tài nguyên tiêu thụ có thể tránh tiền thuê compute nhàn rỗi. Tổng phí vẫn gồm các dịch vụ dùng kèm và phụ thuộc mức sử dụng.

### Câu 4
Giả sử một hệ thống chạy liên tục với tải lớn, ổn định và cần tinh chỉnh sâu hệ điều hành. Nhận định nào phù hợp nhất?

A. Serverless chắc chắn tối ưu vì mọi tải đều tự scale  
B. Chỉ cần dùng nhiều function hơn để có quyền kiểm soát hệ điều hành  
C. Nên so sánh với phương án compute khác vì tải ổn định và yêu cầu kiểm soát sâu có thể không hợp  
D. Thêm API Gateway sẽ loại bỏ giới hạn runtime  

**Đáp án:** C. **Giải thích:** Tải lớn ổn định và yêu cầu tinh chỉnh thấp tầng là các dấu hiệu cần cân nhắc phương án khác. Tự scale không bảo đảm tối ưu chi phí hay quyền kiểm soát sâu.

### Câu 5
Những giới hạn nào có thể xuất hiện khi ứng dụng serverless lớn dần? (chọn nhiều)

A. Phụ thuộc dịch vụ của một nhà cung cấp có thể làm chuyển nền tảng khó hơn  
B. Đội phát triển không còn cần log hoặc theo dõi lỗi  
C. Số function và trigger tăng khiến debug, theo dõi và quản trị phức tạp hơn  
D. Hệ điều hành luôn có thể được tinh chỉnh sâu hơn cách triển khai truyền thống  

**Đáp án:** A, C. **Giải thích:** Vendor lock-in có thể tăng khi dùng sâu dịch vụ riêng; nhiều function và trigger khiến quan sát luồng khó hơn. Serverless không bỏ nhu cầu log và thường hạn chế quyền kiểm soát hạ tầng thấp tầng.

### Câu 6
Đúng hay sai: serverless có nghĩa là nhà cung cấp cloud tự quản lý cả logic nghiệp vụ, dữ liệu và quyền truy cập của ứng dụng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhà cung cấp quản lý phần lớn hạ tầng máy chủ, còn đội ứng dụng vẫn chịu trách nhiệm về logic, dữ liệu, cấu hình và quyền truy cập.

### Câu 7
Một nhóm xây backend cho mobile app, tải biến động và muốn giảm việc quản lý máy chủ. Nêu cách serverless có thể hỗ trợ và một giới hạn nhóm cần đánh giá.

**Đáp án:** Nhóm có thể đặt API trước các function để xử lý yêu cầu mobile, rồi dùng database lưu dữ liệu; nền tảng có thể điều chỉnh năng lực xử lý theo tải. Nhóm cần đánh giá độ trễ khởi động, giới hạn dịch vụ, chi phí tổng thể hoặc mức phụ thuộc vào nhà cung cấp.

## 12. Tóm tắt kiến thức
- Serverless là mô hình cloud trong đó nhà cung cấp quản lý phần lớn hạ tầng máy chủ; server vẫn tồn tại.
- Hàm hoặc dịch vụ thường được kích hoạt bởi request, file, bản ghi, message hay lịch; compute có thể mở rộng theo tải.
- Chi phí thường gắn với số lần chạy, thời gian xử lý hoặc tài nguyên sử dụng, nên có thể hợp với workload ngắt quãng.
- AWS Lambda, Google Cloud Functions và Azure Functions là các nền tảng tiêu biểu; nhiều dịch vụ API, sự kiện, hàng đợi và workflow có thể phối hợp cùng chúng.
- Serverless hỗ trợ phát triển nhanh và giảm việc vận hành máy chủ, nhưng có thể gặp phụ thuộc nhà cung cấp, độ trễ khởi động, hạn chế kiểm soát sâu và khó quan sát khi lớn dần.
- Chọn serverless theo hình dạng tải, yêu cầu runtime, độ trễ, chi phí và năng lực vận hành của nhóm.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Kiến trúc hệ thống back-end.
- Serverless computing.
- AWS Lambda, Google Cloud Functions và Azure Functions.
- Event-driven architecture.

## 14. Bài học tiếp theo
Đọc [Giao tiếp bất đồng bộ và xử lý sự kiện](./02-giao-tiep-bat-dong-bo-va-xu-ly-su-kien.md) để tìm hiểu cách các thành phần trao đổi message và xử lý sự kiện trong hệ thống phân tán.
