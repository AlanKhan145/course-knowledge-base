---
id: "flutter-dart--01"
title: "Flutter là gì và mô hình phát triển đa nền tảng"
description: "Giải thích vai trò của Flutter, cấu phần chính và cách một codebase được build cho nhiều nền tảng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["flutter", "dart", "da-nen-tang", "build"]
objectives:
  - "Giải thích Flutter là gì và nêu được hai nhóm thành phần chính."
  - "Mô tả luồng từ codebase Flutter đến ứng dụng cho nền tảng đích."
  - "So sánh cách tiếp cận một codebase với các dự án riêng theo nền tảng."
  - "Nhận diện lợi ích và giới hạn của phát triển đa nền tảng."
prerequisites:
  - "Khuyến nghị biết kỹ năng sử dụng máy tính và cài đặt phần mềm cơ bản; chưa cần biết Dart"
assessment: true
---

# Flutter là gì và mô hình phát triển đa nền tảng
> [!SUMMARY] Tóm tắt nhanh
> Flutter cung cấp bộ khung giao diện và công cụ để phát triển ứng dụng từ một codebase cho nhiều nền tảng. Hiểu luồng build giúp bạn biết phần nào được dùng chung và vì sao vẫn cần tạo đầu ra phù hợp cho từng nền tảng.

## 1. Tổng quan
Ứng dụng di động thường cần phục vụ cả Android và iOS, nhưng mỗi nền tảng có hệ sinh thái và yêu cầu build riêng. Flutter giúp nhóm phát triển dùng chung phần lớn mã nguồn để xây dựng giao diện và hành vi ứng dụng. Bài này đặt nền móng cho khóa học bằng cách giải thích Flutter làm gì, gồm những thành phần nào và mã nguồn đi tới thiết bị ra sao. Các bài tiếp theo sẽ lần lượt đi sâu vào Dart, công cụ và cách triển khai.

## 2. Mục tiêu học tập
- [ ] Giải thích Flutter là gì và nêu được hai nhóm thành phần chính.
- [ ] Mô tả luồng từ codebase Flutter đến ứng dụng cho nền tảng đích.
- [ ] So sánh cách tiếp cận một codebase với các dự án riêng theo nền tảng.
- [ ] Nhận diện lợi ích và giới hạn của phát triển đa nền tảng.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết sử dụng máy tính và cài đặt phần mềm cơ bản; chưa cần biết Dart vì bài giải thích đủ để học độc lập. Hai khái niệm cần nhớ: **nền tảng** (platform) là môi trường như Android hoặc iOS nơi ứng dụng chạy; **mã nguồn** (source code) là phần chỉ dẫn lập trình viên viết để tạo ứng dụng.

## 4. Thử đoán trước
1. Nếu cùng một ứng dụng cần chạy trên Android và iOS, phần nào có thể dùng chung?
2. Vì sao một bộ mã nguồn không nhất thiết chạy trực tiếp trên mọi thiết bị?
3. Công cụ tạo giao diện và công cụ tạo gói ứng dụng có phải cùng một vai trò không?

## 5. Kiến thức cốt lõi

### 5.1. Flutter là gì?
**Flutter** là bộ công cụ phát triển giao diện người dùng và ứng dụng đa nền tảng. Nó được tạo ra để lập trình viên xây dựng ứng dụng cho Android, iOS và các nền tảng khác. Nói Flutter là một **UI framework** (framework giao diện người dùng) nghĩa là Flutter cung cấp cấu trúc, thư viện và thành phần để tạo màn hình, đồng thời hỗ trợ cách ứng dụng phản hồi thao tác.

Flutter không chỉ là một bộ nút bấm có sẵn. Hệ sinh thái còn có package (gói mã nguồn có thể tái sử dụng), công cụ phát triển và công cụ build. Các thành phần giao diện trong Flutter thường được gọi là **widget**; bạn sẽ học sâu hơn về chúng trong bài Widget, cây giao diện và vòng đời màn hình.

### 5.2. Mô hình một codebase, nhiều nền tảng
**Codebase** là toàn bộ mã nguồn của một dự án. Với Flutter, nhóm phát triển có thể duy trì một codebase và dùng ngôn ngữ Dart để xây phần lớn trải nghiệm ứng dụng cho nhiều nền tảng. Cách này khác với việc viết toàn bộ ứng dụng Android và iOS thành hai dự án độc lập bằng công nghệ riêng của từng nền tảng.

| Khía cạnh | Dự án riêng theo nền tảng | Flutter đa nền tảng |
|---|---|---|
| Mã giao diện và hành vi chung | Có thể phải triển khai riêng ở từng dự án | Có thể chia sẻ phần lớn trong một codebase |
| Ngôn ngữ | Có thể khác nhau theo nền tảng | Dart cho phần Flutter |
| Build | Mỗi dự án có quy trình riêng | Công cụ Flutter tạo đầu ra theo nền tảng đích |
| Tích hợp đặc thù | Làm trực tiếp theo hệ sinh thái nền tảng | Có thể cần cấu hình hoặc mã tích hợp riêng |

Một codebase không có nghĩa mọi chi tiết đều giống nhau hoặc không bao giờ cần mã riêng. Khi ứng dụng dùng khả năng đặc thù của thiết bị hay hệ điều hành, có thể cần tích hợp tương ứng. Bài Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành sẽ phân tích phần này.

### 5.3. Từ mã nguồn đến ứng dụng
**Build** là quá trình dùng công cụ để biến mã nguồn và tài nguyên thành sản phẩm có thể chạy hoặc phân phối. Flutter tools (các công cụ Flutter) phối hợp việc kiểm tra, biên dịch và đóng gói. Mục tiêu là tạo đầu ra phù hợp với nền tảng đích, chẳng hạn gói ứng dụng Android hoặc ứng dụng iOS.

```mermaid
flowchart LR
    A["Codebase Flutter"] --> B["Flutter tools"]
    B --> C["Build cho Android"]
    B --> D["Build cho iOS"]
    B --> E["Build cho nền tảng khác"]
```

Mã nguồn Flutter không tự biến thành ứng dụng chạy trên mọi thiết bị chỉ vì đã được viết. Công cụ cần xử lý mã và tài nguyên theo cấu hình, công cụ nền tảng và đích build. Có thể hình dung như một bản thiết kế được dùng lại, còn mỗi nhà máy cần quy trình phù hợp để tạo sản phẩm cho môi trường của mình.

### 5.4. Flutter gồm hai nhóm chính
Nhóm thứ nhất là những thứ dùng khi viết ứng dụng: package, widget, thành phần giao diện và công cụ hỗ trợ dựng UI. Nhóm thứ hai là công cụ biên dịch và build, giúp chuyển mã nguồn thành gói phù hợp với nền tảng. Hai nhóm liên quan nhưng không đồng nghĩa: widget giúp mô tả giao diện; công cụ build tạo sản phẩm chạy được.

## 6. Giải thích chi tiết
Lợi ích của cách tiếp cận dùng chung là giảm việc lặp lại mã và công sức duy trì những hành vi giống nhau. Nếu sửa cách hiển thị một màn hình dùng chung, nhóm có thể cập nhật phần code chung thay vì sửa hai bản giao diện độc lập. Việc học một ngôn ngữ cho phần Flutter cũng giúp người mới tập trung vào một nền tảng ngôn ngữ khi bắt đầu.

Tuy nhiên, “viết một lần, chạy nhiều nơi” là cách nói tóm tắt. Nó không đảm bảo giao diện tự động tối ưu mọi kích thước màn hình, mọi yêu cầu truy cập thiết bị hay mọi khác biệt hệ điều hành. Chất lượng vẫn phụ thuộc thiết kế, kiểm thử trên nền tảng đích và cách xử lý các chức năng đặc thù.

> [!TIP] Tách hai vai trò
> Khi đọc mô tả Flutter, hãy hỏi: ý này nói về việc viết giao diện hay về việc build ứng dụng? Cách phân loại này giúp tránh nhầm widget với công cụ biên dịch.

> [!WARNING] Đừng hiểu tuyệt đối
> Một codebase có thể chia sẻ phần lớn logic và giao diện, nhưng một số tích hợp hoặc cấu hình vẫn có thể khác theo nền tảng. Hãy xem “đa nền tảng” là khả năng tái sử dụng có chủ đích, không phải cam kết mọi thứ giống hệt.

> [!NOTE] Ngôn ngữ và framework
> Flutter là framework cùng bộ công cụ; Dart là ngôn ngữ thường dùng để viết ứng dụng Flutter. Bài Flutter và Dart: framework, ngôn ngữ và cách phối hợp sẽ phân biệt hai khái niệm này kỹ hơn.

## 7. Ví dụ minh họa
Giả sử một nhóm làm ứng dụng ghi chú cần chạy trên điện thoại Android và iPhone.

1. Nhóm xác định phần chung: danh sách ghi chú, màn hình tạo ghi chú và quy tắc hiển thị nội dung.
2. Nhóm triển khai phần lớn giao diện và hành vi đó trong một dự án Flutter bằng Dart. Lý do là các màn hình và quy tắc này phục vụ cùng mục đích trên cả hai nền tảng.
3. Khi cần chạy thử Android, nhóm dùng Flutter tools để build đầu ra Android. Khi cần chạy thử iOS, nhóm chọn đích iOS và đáp ứng yêu cầu công cụ của nền tảng đó.
4. Nhóm kiểm tra trên từng môi trường. Nếu một chức năng cần quyền hoặc API đặc thù, nhóm bổ sung cấu hình hay tích hợp phù hợp.

Kết quả là một codebase dùng chung cho phần lớn ứng dụng, nhưng vẫn có bước build và kiểm tra theo nền tảng. Điều này giảm lặp lại mà không loại bỏ nhu cầu hiểu môi trường đích.

## 8. Thực hành
Hãy lập kế hoạch sơ bộ cho ứng dụng danh sách việc cần làm chạy trên Android và iOS. Chưa cần viết code. Ghi phần nào có thể dùng chung và phần nào cần xem xét riêng.

- [ ] Nêu hai màn hình hoặc hành vi có thể dùng chung.
- [ ] Vẽ luồng codebase → công cụ Flutter → hai đầu ra nền tảng.
- [ ] Nêu một lý do cần kiểm tra ứng dụng trên từng nền tảng.
- [ ] Phân loại một ví dụ vào nhóm giao diện hoặc nhóm build.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Danh sách công việc và thao tác đánh dấu hoàn thành có thể dùng chung. Luồng là codebase Flutter → Flutter tools → đầu ra Android và đầu ra iOS. Cần kiểm tra từng nền tảng vì cấu hình, khả năng thiết bị hoặc cách tích hợp có thể khác. Widget thuộc nhóm giao diện; công cụ biên dịch thuộc nhóm build.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Flutter với Dart** — Flutter là framework và bộ công cụ; Dart là ngôn ngữ dùng để viết phần lớn mã Flutter.
- **Nhầm widget với ứng dụng hoàn chỉnh** — widget là thành phần giao diện; ứng dụng còn có logic, dữ liệu và cấu hình.
- **Nhầm một codebase với một gói chạy ở mọi nơi** — mã có thể dùng chung nhưng vẫn cần build theo nền tảng đích.
- **Nhầm đa nền tảng với không cần kiểm thử** — mỗi đích vẫn cần được kiểm tra và có thể cần tích hợp riêng.

## 10. Giải thích bằng lời của bạn
1. Flutter là gì, và nó hỗ trợ lập trình viên ở những việc nào?
2. “Một codebase, nhiều nền tảng” có nghĩa gì trong dự án thực tế?
3. Vì sao cần công cụ build sau khi viết mã nguồn?
4. Nêu một lợi ích và một giới hạn của cách phát triển đa nền tảng.

## 11. Câu hỏi ôn tập
### Câu 1
Flutter chủ yếu được tạo ra để hỗ trợ việc nào?

A. Tạo cơ sở dữ liệu thay cho máy chủ ứng dụng  
B. Xây dựng ứng dụng đa nền tảng với giao diện và công cụ hỗ trợ  
C. Chỉ thiết kế biểu tượng cho điện thoại Android  
D. Thay thế hoàn toàn hệ điều hành trên thiết bị  

**Đáp án:** B. **Giải thích:** Flutter hỗ trợ xây dựng ứng dụng đa nền tảng; các lựa chọn còn lại mô tả việc khác.

### Câu 2
Trong mô hình Flutter, Dart có vai trò nào?

A. Là nền tảng phân phối ứng dụng iOS  
B. Là công cụ đóng gói duy nhất cho Android  
C. Là ngôn ngữ thường dùng để viết mã ứng dụng Flutter  
D. Là tên gọi khác của widget  

**Đáp án:** C. **Giải thích:** Dart là ngôn ngữ lập trình; Flutter là framework và bộ công cụ.

### Câu 3
Vì sao codebase Flutter cần được build cho nền tảng đích?

A. Thiết bị cần đầu ra và cấu hình phù hợp để chạy ứng dụng  
B. Mã nguồn chỉ có thể chứa văn bản tiếng Anh  
C. Mỗi widget phải được viết lại bằng một ngôn ngữ khác  
D. Flutter chỉ hoạt động khi không có thiết bị thật  

**Đáp án:** A. **Giải thích:** Công cụ xử lý mã và tài nguyên để tạo sản phẩm phù hợp với đích chạy.

### Câu 4
Những nội dung nào thuộc hai nhóm thành phần chính được giới thiệu của Flutter? (chọn nhiều)

A. Widget và thành phần giao diện dùng khi viết ứng dụng  
B. Công cụ biên dịch và build tạo gói theo nền tảng  
C. Hệ điều hành của mọi điện thoại người dùng  
D. Dịch vụ lưu trữ dữ liệu bắt buộc cho mọi ứng dụng  

**Đáp án:** A, B. **Giải thích:** Flutter có thành phần phục vụ viết UI và công cụ build; hệ điều hành và dịch vụ lưu trữ không phải hai nhóm đó.

### Câu 5
Đúng hay sai: dùng Flutter đồng nghĩa ứng dụng không bao giờ cần cấu hình hay tích hợp riêng theo nền tảng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phần lớn mã có thể dùng chung, nhưng một số cấu hình và tích hợp có thể phụ thuộc nền tảng.

### Câu 6
Giả sử nhóm phát triển ứng dụng cho Android và iOS bằng Flutter. Nhận định nào phù hợp nhất?

A. Nhóm phải viết toàn bộ ứng dụng bằng hai codebase không liên quan  
B. Nhóm không cần build sau khi viết giao diện  
C. Nhóm có thể chia sẻ phần lớn mã, rồi build và kiểm tra theo từng đích  
D. Nhóm chỉ cần kiểm tra trên một nền tảng vì Dart giống nhau  

**Đáp án:** C. **Giải thích:** Flutter hỗ trợ dùng chung phần lớn mã, nhưng cần tạo và kiểm tra đầu ra phù hợp từng nền tảng.

### Câu 7
Nêu ngắn gọn hai nhóm thành phần chính của Flutter và mô tả nhiệm vụ của mỗi nhóm.

**Đáp án:** Một nhóm gồm package, widget và thành phần hỗ trợ viết giao diện; nhóm còn lại gồm công cụ biên dịch và build để tạo ứng dụng phù hợp với nền tảng đích.

## 12. Tóm tắt kiến thức
- Flutter là framework giao diện và bộ công cụ phát triển ứng dụng đa nền tảng.
- Một codebase Dart có thể chia sẻ phần lớn giao diện và hành vi giữa nhiều nền tảng.
- Flutter gồm thành phần dùng khi viết ứng dụng và công cụ build, biên dịch.
- Mã nguồn cần được xử lý để tạo đầu ra phù hợp Android, iOS hoặc nền tảng khác.
- Dùng chung mã giúp giảm lặp lại nhưng không xóa bỏ khác biệt nền tảng hay nhu cầu kiểm thử.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- Flutter framework
- Dart programming language
- Cross-platform application development

## 14. Bài học tiếp theo
Tiếp tục với [Flutter và Dart: framework, ngôn ngữ và cách phối hợp](./02-flutter-va-dart-framework-ngon-ngu-va-cach-phoi-hop.md) để phân biệt rõ bộ công cụ Flutter với ngôn ngữ Dart.
