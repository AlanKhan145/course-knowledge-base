---
id: "kientruc-backend--16"
title: "Ôn tập: Serverless và kiến trúc hướng sự kiện"
description: "Hệ thống hóa cách Serverless và xử lý sự kiện vận hành, đồng thời giúp bạn chọn mô hình phù hợp qua câu hỏi ôn tập."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "serverless", "event-driven"]
objectives:
  - "Giải thích cơ chế kích hoạt, mở rộng và tính phí của Serverless."
  - "Phân biệt lợi ích, giới hạn và trường hợp phù hợp của Serverless."
  - "Mô tả luồng xử lý sự kiện qua hàm và dịch vụ phụ trợ."
  - "Vận dụng kiến thức để chọn phương án kiến trúc cho tình huống cụ thể."
prerequisites:
  - "Bài trước: Giao tiếp bất đồng bộ và xử lý sự kiện"
assessment: true
---

# Ôn tập: Serverless và kiến trúc hướng sự kiện

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối cách Serverless vận hành với luồng xử lý sự kiện, giúp bạn nhận diện lợi ích, chi phí vận hành và giới hạn trước khi chọn kiến trúc.

## 1. Tổng quan

Module này giới thiệu Serverless như một mô hình cloud trong đó nhà cung cấp quản lý hạ tầng máy chủ, còn nhóm phát triển tập trung vào mã và chức năng nghiệp vụ. Ứng dụng thường được chia thành các hàm hoặc dịch vụ nhỏ, được kích hoạt bởi request, tệp mới, bản ghi mới, message hoặc lịch chạy. Nền tảng có thể tự mở rộng và tính phí theo mức sử dụng.

Kiến trúc hướng sự kiện là cách tổ chức luồng xử lý quanh những sự kiện có ý nghĩa. Một thành phần phát sự kiện, hạ tầng chuyển sự kiện, rồi một hoặc nhiều thành phần tiêu thụ thực hiện công việc. Serverless thường kết hợp tốt với cách tổ chức này, nhưng hai khái niệm không đồng nghĩa: xử lý sự kiện cũng có thể chạy trên máy chủ hoặc container do đội vận hành quản lý.

Bài ôn tập giúp bạn nhớ thuật ngữ, lần theo luồng xử lý, cân nhắc khi nào Serverless hợp lý và tự kiểm tra khả năng áp dụng kiến thức vào tình huống.

## 2. Mục tiêu học tập

- [ ] Giải thích được Serverless vẫn sử dụng máy chủ nhưng nhà cung cấp cloud quản lý chúng.
- [ ] Liệt kê được các loại sự kiện kích hoạt hàm và các lợi ích, hạn chế chính.
- [ ] So sánh được Serverless với cách triển khai cần quản lý hạ tầng trực tiếp.
- [ ] Chọn được hướng triển khai phù hợp với đặc điểm tải và yêu cầu kiểm soát.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Serverless, cơ chế, nền tảng và trường hợp sử dụng](./01-serverless-co-che-nen-tang-va-truong-hop-su-dung.md) để nhớ cách nền tảng kích hoạt hàm, tự mở rộng và tính phí. Sau đó xem [Giao tiếp bất đồng bộ và xử lý sự kiện](./02-giao-tiep-bat-dong-bo-va-xu-ly-su-kien.md) để ôn vai trò của sự kiện và thành phần tiêu thụ. Đây là nội dung nền cho bài hiện tại.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Nguồn sự kiện"] --> B["Nền tảng cloud"]
    B --> C["Hàm hoặc dịch vụ nhỏ"]
    C --> D["Dữ liệu hoặc kết quả"]
    B --> E["Tự mở rộng"]
    B --> F["Tính phí theo sử dụng"]
    G["Lợi ích và giới hạn"] --> H["Quyết định áp dụng"]
    C --> H
```

Request API, tệp tải lên, bản ghi cơ sở dữ liệu, message hàng đợi và lịch định kỳ đều có thể làm nguồn kích hoạt. Nền tảng cloud nhận sự kiện và gọi phần xử lý tương ứng. Kết quả có thể được lưu vào kho dữ liệu hoặc chuyển tiếp tới dịch vụ khác. Tự mở rộng và tính phí theo sử dụng là đặc điểm vận hành thường gặp, nhưng không xóa bỏ các giới hạn như độ trễ khởi động hoặc phụ thuộc nhà cung cấp. Quyết định áp dụng cần dựa trên tải, yêu cầu kiểm soát và độ phức tạp tổng thể.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Serverless** (điện toán không máy chủ theo nghĩa quản lý) | Mô hình cloud để xây dựng và chạy ứng dụng mà đội phát triển không trực tiếp cấp phát, vá lỗi hay mở rộng máy chủ. Máy chủ vẫn tồn tại, do nhà cung cấp quản lý. | Triển khai hàm xử lý yêu cầu tạo công việc mà không tự cấu hình máy chủ web. |
| **Event-driven** (hướng sự kiện) | Cách tổ chức trong đó một sự kiện xảy ra sẽ kích hoạt một hoặc nhiều bước xử lý. | Tệp ảnh mới được tải lên kích hoạt bước tạo ảnh thu nhỏ. |
| **Pay-as-you-go** (trả theo mức sử dụng) | Cách tính phí dựa trên số lần chạy, thời gian xử lý hoặc tài nguyên thực dùng thay vì luôn thuê sẵn máy chủ chạy liên tục. | Tác vụ chỉ chạy khi có dữ liệu cần xử lý. |
| **Function** (hàm xử lý) | Đơn vị mã nhỏ được nền tảng gọi khi có sự kiện hoặc yêu cầu phù hợp. | Hàm nhận dữ liệu tạo task rồi ghi vào cơ sở dữ liệu. |
| **Trigger** (tác nhân kích hoạt) | Sự kiện hoặc điều kiện khiến hàm hay workflow bắt đầu chạy. | Một message mới trong hàng đợi. |
| **Cold start** (độ trễ khởi động) | Khoảng chờ có thể xuất hiện khi một hàm ít chạy cần được khởi tạo trước khi xử lý yêu cầu đầu tiên sau thời gian nhàn rỗi. | Request đầu tiên sau một quãng không hoạt động có thể phải chờ môi trường chạy sẵn sàng. |
| **MVP** (sản phẩm khả dụng tối thiểu) | Phiên bản nhỏ nhất đủ để thử nghiệm một ý tưởng hoặc chức năng với người dùng. | Dùng một số hàm cloud để kiểm tra luồng tạo và xem công việc. |
| **Batch processing** (xử lý theo lô) | Xử lý một tập dữ liệu theo đợt thay vì phản hồi riêng cho từng yêu cầu tương tác. | Hàm chạy theo lịch để xử lý các tệp đang chờ. |
| **Event ingestion** (tiếp nhận sự kiện) | Thu nhận sự kiện từ nguồn phát để chuyển vào luồng xử lý. | Nhận thông báo về tệp mới từ kho lưu trữ. |
| **Workflow** (luồng công việc) | Chuỗi bước có thứ tự hoặc điều kiện, được điều phối để hoàn thành một quy trình. | Điều phối xác thực, xử lý và lưu kết quả. |
| **GraphQL** (ngôn ngữ truy vấn API) | Cách thiết kế API cho phép phía gọi yêu cầu dữ liệu theo cấu trúc truy vấn được hỗ trợ. | AWS AppSync có thể dùng để xây dựng GraphQL API. |
| **Fargate** (dịch vụ compute cho container) | Lựa chọn compute trong hệ sinh thái AWS giúp chạy container mà không phải tự quản lý máy chủ ở tầng container. | Chạy workload đóng gói container khi cần môi trường container. |

Các dịch vụ trong hệ sinh thái AWS có thể ghép thành hệ thống: Amazon API Gateway nhận API; Amazon EventBridge tiếp nhận và định tuyến sự kiện; AWS Step Functions điều phối workflow; Amazon SQS và Amazon SNS hỗ trợ hàng đợi và nhắn tin; AWS AppSync hỗ trợ GraphQL API. AWS Lambda là dịch vụ hàm; Google Cloud Functions và Azure Functions là các nền tảng hàm phổ biến khác. AWS Fargate là một lựa chọn compute không cần quản lý server ở tầng container, không nên nhầm với mô hình hàm được kích hoạt theo sự kiện.

## 6. Ví dụ minh họa

**Giả sử** một nhóm làm ứng dụng to-do list. Frontend gửi yêu cầu tạo task tới API Gateway, dịch vụ này chuyển yêu cầu tới AWS Lambda. Hàm kiểm tra dữ liệu rồi ghi task vào DynamoDB; giao diện có thể được lưu trữ tĩnh. Nhóm không phải tự quản lý máy chủ web riêng cho luồng này. Tuy nhiên, họ vẫn cần thiết kế dữ liệu, xử lý lỗi và quan sát các thành phần.

**Giả sử** người dùng tải ảnh lên cloud storage. Sự kiện tải lên kích hoạt function; function resize ảnh hoặc trích xuất metadata, rồi lưu kết quả vào storage hoặc database. Đây là tác vụ có đầu vào và đầu ra rõ, chạy khi có sự kiện nên hợp với Serverless.

Khi phân tích câu hỏi về tải ổn định, hãy tách hai yếu tố: tải có liên tục hay không, và đội có cần tinh chỉnh hệ điều hành, mạng hoặc runtime sâu hay không. Nếu tải ngắt quãng và ưu tiên giảm việc quản trị, Serverless có thể phù hợp. Nếu hệ thống chạy liên tục với tải lớn ổn định hoặc cần kiểm soát hạ tầng chi tiết, triển khai truyền thống hay container có thể đáng cân nhắc. Không thể kết luận chỉ từ việc hệ thống có nhiều request; phải xem cách tải phân bố và yêu cầu vận hành.

## 7. Những lỗi thường gặp

- **Serverless và không có server:** Serverless vẫn chạy trên máy chủ; khác biệt nằm ở bên chịu trách nhiệm quản lý.
- **Serverless và event-driven:** Serverless thường được kích hoạt bởi sự kiện, nhưng xử lý sự kiện không bắt buộc phải dùng Serverless.
- **Tự mở rộng và không giới hạn:** Nền tảng tự điều chỉnh tài nguyên, nhưng ứng dụng vẫn chịu giới hạn cấu hình, chi phí và dịch vụ phụ trợ.
- **Trả theo mức dùng và luôn rẻ hơn:** Cách tính phí có thể có lợi với workload ngắt quãng; với tải lớn, liên tục, cần so sánh chi phí thực tế theo cấu hình và mức dùng.
- **Ít quản lý máy chủ và không cần vận hành:** Nhóm vẫn phải theo dõi lỗi, bảo mật, quyền truy cập, cấu hình và độ phức tạp giữa function cùng trigger.
- **AWS Fargate và AWS Lambda:** Cả hai giảm việc quản lý server, nhưng Fargate chạy container còn Lambda là dịch vụ hàm.
- **MVP và kiến trúc tự động tối ưu:** Serverless giúp thử nghiệm nhanh, nhưng lựa chọn vẫn cần xét yêu cầu runtime, độ trễ khởi động và phụ thuộc nền tảng.

## 8. Câu hỏi ôn tập

### Câu 1

Serverless mô tả điều gì chính xác nhất?

A. Ứng dụng chạy mà không cần bất kỳ máy chủ vật lý nào  
B. Nhà cung cấp cloud quản lý hạ tầng máy chủ thay cho nhóm phát triển  
C. Mọi thành phần ứng dụng đều phải chạy trong trình duyệt  
D. Nhóm phát triển không cần triển khai hay vận hành mã  

**Đáp án:** B. **Giải thích:** Server vẫn tồn tại nhưng do nhà cung cấp quản lý; các lựa chọn khác diễn giải sai hoặc khẳng định quá mức.

### Câu 2

Tình huống nào có thể là trigger cho một hàm Serverless?

A. Chỉ một nhân viên đăng nhập vào máy chủ để chạy lệnh  
B. Chỉ một lần cài hệ điều hành mới  
C. Chỉ yêu cầu gửi qua giao thức không được hỗ trợ  
D. Có message mới xuất hiện trong hàng đợi  

**Đáp án:** D. **Giải thích:** Message mới trong hàng đợi là một sự kiện có thể kích hoạt hàm; các lựa chọn khác không phải ví dụ trigger đã nêu.

### Câu 3

Vì sao Serverless thường được gọi là mô hình pay-as-you-go?

A. Chi phí thường gắn với số lần chạy, thời gian xử lý hoặc tài nguyên thực dùng  
B. Mọi ứng dụng đều được miễn phí khi không có người dùng  
C. Nhóm chỉ thanh toán khi tự vá hệ điều hành  
D. Chi phí luôn cố định bất kể workload  

**Đáp án:** A. **Giải thích:** Phí thường dựa trên mức sử dụng thực tế; mô hình không đảm bảo miễn phí hay chi phí cố định.

### Câu 4

(Giả sử) một nhóm cần làm MVP cho tính năng xử lý ảnh, lưu lượng dự kiến không ổn định và mỗi ảnh có thể xử lý độc lập sau khi tải lên. Hướng nào phù hợp nhất để thử nghiệm?

A. Duy trì máy chủ chạy liên tục và tự cân bằng tải thủ công ngay từ đầu  
B. Dồn xử lý vào một quy trình thủ công không nhận sự kiện  
C. Dùng sự kiện tải ảnh để kích hoạt hàm xử lý và lưu kết quả  
D. Tránh lưu kết quả để không cần thành phần dữ liệu  

**Đáp án:** C. **Giải thích:** Sự kiện tải lên cùng tác vụ độc lập và tải không ổn định phù hợp với hàm Serverless. Các phương án khác bỏ qua lợi thế kích hoạt theo sự kiện hoặc không hoàn thành yêu cầu xử lý.

### Câu 5

Chọn các thành phần có thể tham gia kiến trúc Serverless trong hệ sinh thái AWS (chọn nhiều).

A. Amazon API Gateway để tạo API  
B. AWS Step Functions để điều phối workflow  
C. Amazon SQS và Amazon SNS cho hàng đợi, nhắn tin  
D. AWS Lambda chỉ dùng để lưu trữ giao diện tĩnh  

**Đáp án:** A, B, C. **Giải thích:** Ba lựa chọn đầu mô tả đúng vai trò dịch vụ; Lambda là dịch vụ hàm, không phải dịch vụ lưu trữ giao diện tĩnh.

### Câu 6

Một hàm ít được gọi có thể gặp cold start. Nhận định này đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hàm ít chạy có thể cần khởi tạo trước khi xử lý yêu cầu đầu tiên sau thời gian nhàn rỗi.

### Câu 7

Điểm đánh đổi nào thường đi cùng việc dùng sâu các dịch vụ của một nhà cung cấp cloud?

A. Không thể tự động mở rộng bất kỳ hàm nào  
B. Bắt buộc mọi dữ liệu phải nằm trong một function  
C. Ứng dụng không thể nhận request API  
D. Việc chuyển sang nền tảng khác có thể khó hơn  

**Đáp án:** D. **Giải thích:** Phụ thuộc dịch vụ và cách tích hợp của nhà cung cấp có thể làm tăng công sức chuyển đổi.

### Câu 8

(Giả sử) một ứng dụng có tải lớn ổn định cả ngày và cần tinh chỉnh sâu hệ điều hành cùng mạng. Nhận định nào hợp lý nhất?

A. Serverless luôn là lựa chọn tốt nhất vì không có máy chủ  
B. Serverless có thể kém phù hợp; nên cân nhắc mô hình cho phép kiểm soát hạ tầng sâu hơn  
C. Chỉ cần dùng nhiều trigger là giải quyết được mọi yêu cầu  
D. AWS AppSync sẽ thay thế nhu cầu kiểm soát hệ điều hành  

**Đáp án:** B. **Giải thích:** Tải ổn định lớn và yêu cầu kiểm soát thấp tầng là các điều kiện Serverless có thể không phù hợp; các lựa chọn còn lại không xử lý đúng yêu cầu.

### Câu 9

AWS Fargate là lựa chọn compute không cần quản lý server ở tầng container. Nhận định này đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Fargate hỗ trợ chạy container mà không phải tự quản lý máy chủ ở tầng container; nó khác với Lambda là dịch vụ hàm.

### Câu 10

(Giả sử) số lượng function, trigger và dịch vụ phụ trợ trong một hệ thống tăng lên. Rủi ro nào cần được tính đến?

A. Hệ thống chắc chắn không thể tiếp nhận sự kiện nữa  
B. Nền tảng sẽ tự thiết kế lại ranh giới nghiệp vụ  
C. Theo dõi, debug và quản trị có thể phức tạp hơn  
D. Mọi thành phần sẽ tự chuyển sang một nhà cung cấp khác  

**Đáp án:** C. **Giải thích:** Khi thành phần tăng, việc hiểu luồng, tìm lỗi và quản trị quan hệ giữa chúng có thể khó hơn.

### Câu 11

Nêu hai ví dụ về sự kiện có thể kích hoạt hàm Serverless.

**Đáp án:** Ví dụ: người dùng gửi request API và có tệp mới được tải lên. Cũng có thể là bản ghi mới trong database, message mới trong hàng đợi hoặc đến lịch chạy.

### Câu 12

Vì sao không nên kết luận Serverless luôn rẻ hơn cách triển khai truyền thống?

**Đáp án:** Serverless tính phí theo mức sử dụng và có thể giảm chi phí khi workload ngắt quãng. Với tải lớn, ổn định, chi phí thực tế cần được so sánh theo cấu hình và mức dùng, không thể khẳng định luôn rẻ hơn.

## 9. Tóm tắt kiến thức

- Serverless vẫn có máy chủ; nhà cung cấp cloud quản lý phần lớn hạ tầng máy chủ.
- Hàm hoặc dịch vụ nhỏ có thể được kích hoạt bởi request, tệp, bản ghi, message hay lịch chạy.
- Nền tảng có thể tự mở rộng và tính phí theo mức sử dụng thực tế.
- Mô hình này hỗ trợ phát triển nhanh, MVP, workload ngắt quãng và tác vụ dựa trên sự kiện.
- Độ trễ khởi động, phụ thuộc nhà cung cấp, khả năng kiểm soát hạn chế và độ phức tạp khi hệ thống lớn dần là các điểm cần cân nhắc.
- Chọn kiến trúc dựa trên phân bố tải, yêu cầu runtime và mức kiểm soát hạ tầng cần thiết.

## 10. Bài học tiếp theo

Tiếp tục với [Service Mesh, thành phần, tính năng, lợi ích và thách thức](../05-van-hanh-va-giao-tiep-noi-bo/01-service-mesh-thanh-phan-tinh-nang-loi-ich-va-thach.md) để tìm hiểu cách hỗ trợ giao tiếp và vận hành giữa các dịch vụ.
