---
id: "flutter-dart--06"
title: "Ôn tập: Nền tảng Flutter và Dart"
description: "Ôn lại vai trò của Flutter và Dart, nền tảng được hỗ trợ, công cụ build và giới hạn theo hệ điều hành."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["flutter", "dart", "nen-tang", "on-tap"]
objectives:
  - "Giải thích vai trò của Flutter và Dart khi tạo ứng dụng đa nền tảng."
  - "Phân biệt viết mã nguồn chung với build ứng dụng cho từng hệ điều hành."
  - "Liệt kê các nền tảng Flutter hỗ trợ và giới hạn build cơ bản."
  - "Vận dụng kiến thức nền tảng để chọn môi trường phát triển phù hợp."
prerequisites:
  - "Dart căn bản cho người mới"
assessment: true
---

# Ôn tập: Nền tảng Flutter và Dart

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại Flutter, Dart, nền tảng đích và quá trình build. Nắm chắc các ý này giúp bạn chọn đúng công cụ và hiểu vì sao một mã nguồn chung vẫn cần được chuẩn bị cho từng nền tảng.

## 1. Tổng quan

Module nền tảng giới thiệu Flutter là gì, Dart phối hợp với Flutter ra sao, những nền tảng nào được hỗ trợ và cách bắt đầu dự án. Bạn cũng đã làm quen với cú pháp Dart cơ bản. Bài ôn tập gom các ý đó thành một bản đồ, một bảng thuật ngữ và bộ câu hỏi tự kiểm tra.

Điểm cần nhớ là “viết một lần, dùng cho nhiều nền tảng” không có nghĩa là mọi thiết bị đều chạy nguyên xi cùng một tệp. Bạn viết phần lớn logic và giao diện bằng Dart, sau đó công cụ Flutter tạo sản phẩm phù hợp với nền tảng đích. Khả năng build còn phụ thuộc hệ điều hành và bộ công cụ có sẵn trên máy.

## 2. Mục tiêu học tập

- [ ] Giải thích Flutter là framework giao diện và Dart là ngôn ngữ lập trình được dùng để viết ứng dụng Flutter.
- [ ] Mô tả vai trò của codebase chung và công cụ build trong phát triển đa nền tảng.
- [ ] So sánh khả năng hỗ trợ mobile, web và desktop với giới hạn build theo hệ điều hành.
- [ ] Chọn được môi trường build phù hợp cho một nền tảng đích trong tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

- [Flutter là gì và mô hình phát triển đa nền tảng](./01-flutter-la-gi-va-mo-hinh-phat-trien-da-nen-tang.md)
- [Flutter và Dart: framework, ngôn ngữ và cách phối hợp](./02-flutter-va-dart-framework-ngon-ngu-va-cach-phoi-hop.md)
- [Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành](./03-nen-tang-flutter-ho-tro-va-gioi-han-build-theo-he.md)
- [Dart căn bản cho người mới](./05-dart-can-ban-cho-nguoi-moi.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Flutter là framework"] --> B["Widget và thành phần giao diện"]
C["Dart là ngôn ngữ"] --> D["Mã nguồn ứng dụng"]
B --> D
D --> E["Flutter tools và build"]
E --> F["Android và iOS"]
E --> G["Web và desktop"]
H["Hệ điều hành máy phát triển"] --> E
```

Flutter cung cấp khung và thành phần để dựng giao diện; Dart là ngôn ngữ diễn đạt logic và cấu trúc ứng dụng. Các công cụ Flutter nhận mã nguồn cùng cấu hình đích để tạo ứng dụng chạy trên nền tảng tương ứng. Android và iOS là trọng tâm của khóa học, dù Flutter cũng hỗ trợ web và desktop. Mã nguồn dùng chung giúp giảm phần phải viết lặp, nhưng không xóa bỏ yêu cầu công cụ riêng của từng nền tảng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Flutter** (framework Flutter) | Bộ khung phát triển ứng dụng, nổi bật với khả năng xây dựng giao diện đa nền tảng; cung cấp widget, package và công cụ. | Dùng widget để dựng nút bấm. |
| **UI framework** (framework giao diện người dùng) | Bộ khung có sẵn thành phần và cách thức để tạo giao diện ứng dụng. | Sắp xếp các thành phần trên màn hình. |
| **Dart** (ngôn ngữ Dart) | Ngôn ngữ lập trình dùng để viết ứng dụng Flutter; cũng có thể dùng ngoài Flutter. | Viết biến, hàm và logic ứng dụng. |
| **Framework** (bộ khung phát triển) | Tập hợp thành phần, tiện ích, chức năng dựng sẵn và công cụ hỗ trợ lập trình. | Tái sử dụng chức năng có sẵn thay vì tự xây mọi thứ. |
| **Widget** (thành phần giao diện) | Khối cấu tạo giao diện trong Flutter, có thể biểu diễn nội dung hoặc cách bố trí. | Một nút hoặc vùng chứa nội dung. |
| **Package** (gói mã) | Đơn vị mã có thể bổ sung chức năng cho dự án. | Dự án sử dụng một gói để thêm khả năng cần thiết. |
| **Codebase** (cơ sở mã nguồn) | Tập hợp mã nguồn của dự án được duy trì và phát triển. | Một dự án Dart tạo bản cho Android và iOS. |
| **Flutter tools** (bộ công cụ Flutter) | Các công cụ hỗ trợ tạo, chạy, kiểm tra và build ứng dụng Flutter cho đích phù hợp. | Chọn đích Android khi build. |
| **Build** (quá trình tạo ứng dụng) | Quá trình biến dự án và cấu hình thành sản phẩm có thể chạy trên nền tảng đích. | Build ứng dụng Android từ mã Dart. |
| **Mã máy** (machine code) | Dạng lệnh ở mức thấp mà thiết bị hoặc môi trường chạy có thể thực thi; cách đóng gói cụ thể tùy nền tảng và chế độ chạy. | Mã đã được biên dịch phù hợp với đích. |
| **Nền tảng đích** (target platform) | Hệ điều hành hoặc môi trường mà ứng dụng được tạo để chạy. | Android, iOS, web hoặc Windows. |

## 6. Ví dụ minh họa

**Câu tình huống về Flutter và Dart:** Giả sử một bạn nói “Flutter là ngôn ngữ dùng để viết câu lệnh, còn Dart chỉ là bộ công cụ dựng giao diện”. Cách sửa đúng là: Dart là ngôn ngữ lập trình; Flutter là framework và hệ sinh thái công cụ được dùng cùng Dart để xây dựng ứng dụng. Không chọn phương án đảo ngược hai vai trò, vì widget và công cụ giao diện thuộc Flutter, còn cú pháp chương trình là Dart.

**Câu tình huống về build iOS:** Giả sử nhóm viết ứng dụng Flutter trên máy Windows và muốn phát hành bản iOS. Nhóm có thể viết phần mã nguồn chung trên Windows, nhưng theo giới hạn môi trường học trong module, cần máy macOS để build và chạy ứng dụng iOS. Phương án “một codebase nên build iOS trên mọi hệ điều hành” nhầm khả năng dùng chung mã với khả năng build sản phẩm đích.

**Câu chọn nhiều về nền tảng:** Khi chọn Android và web, máy macOS, Windows hoặc Linux đều có thể dùng để viết và build theo nội dung module. Phương án loại Android hoặc web vì cho rằng chúng cần máy Mac đã áp dụng nhầm giới hạn của iOS/macOS. Với desktop, nhớ rằng Windows app, macOS app và Linux app có giới hạn build theo hệ điều hành tương ứng.

## 7. Những lỗi thường gặp

- **Flutter và Dart:** Flutter không phải ngôn ngữ lập trình. Dart đảm nhiệm phần ngôn ngữ; Flutter cung cấp framework, widget và công cụ.
- **Viết mã nguồn và build:** Có thể viết codebase chung trên nhiều máy không đồng nghĩa có thể build mọi nền tảng trên mọi máy.
- **Framework và công cụ build:** Framework hỗ trợ cấu tạo ứng dụng, đặc biệt là giao diện; công cụ build tạo sản phẩm phù hợp nền tảng đích. Hai vai trò liên quan nhưng không đồng nhất.
- **Hỗ trợ nền tảng và trọng tâm học:** Flutter hỗ trợ mobile, web và desktop; khóa học tập trung chủ yếu vào ứng dụng di động, nhất là Android và iOS.
- **Một codebase và một sản phẩm duy nhất:** Mã nguồn có thể dùng chung, nhưng cấu hình, phụ thuộc và bước build có thể thay đổi theo nền tảng.
- **Dart chỉ dùng với Flutter:** Dart có thể được dùng ngoài Flutter, dù Flutter là trường hợp sử dụng phổ biến được học ở đây.

## 8. Câu hỏi ôn tập

### Câu 1

Flutter được mô tả chính xác nhất là gì?

A. Một ngôn ngữ lập trình thay thế Dart  
B. Một framework và hệ sinh thái công cụ để xây dựng ứng dụng  
C. Một hệ điều hành dành cho điện thoại  
D. Một kho mã chỉ chứa các ứng dụng hoàn chỉnh  

**Đáp án:** B. **Giải thích:** Flutter cung cấp framework giao diện và công cụ phát triển. Dart mới là ngôn ngữ; Flutter không phải hệ điều hành hay kho ứng dụng.

### Câu 2

Ngôn ngữ nào được dùng để viết mã ứng dụng Flutter?

A. Dart  
B. Flutter  
C. Android  
D. Widget  

**Đáp án:** A. **Giải thích:** Dart là ngôn ngữ lập trình. Flutter là framework, Android là nền tảng và widget là thành phần giao diện.

### Câu 3

Đâu là ví dụ về lợi ích của framework giao diện?

A. Framework tự loại bỏ mọi khác biệt giữa các hệ điều hành  
B. Framework bảo đảm ứng dụng không cần build  
C. Framework cung cấp thành phần dựng sẵn như nút bấm để tạo giao diện  
D. Framework biến mọi máy tính thành máy Mac  

**Đáp án:** C. **Giải thích:** Thành phần dựng sẵn giúp tạo giao diện thuận tiện. Framework không xóa giới hạn hệ điều hành và ứng dụng vẫn cần được chạy hoặc build phù hợp.

### Câu 4

Đúng hay sai: Dart chỉ có thể được sử dụng trong Flutter. Nhận định này đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dart không chỉ dùng với Flutter, dù Flutter là trường hợp sử dụng phổ biến của Dart.

### Câu 5

Những nền tảng nào nằm trong phạm vi Flutter có thể hỗ trợ? (chọn nhiều)

A. Android và iOS  
B. Web trên trình duyệt hiện đại  
C. Windows, macOS và Linux  
D. Chỉ các thiết bị Android  

**Đáp án:** A, B, C. **Giải thích:** Module nêu mobile, web và desktop gồm các nền tảng trên. Flutter không chỉ hỗ trợ Android.

### Câu 6

Giả sử Lan đang dùng máy Windows và viết ứng dụng Flutter hướng tới iPhone. Kết luận nào phù hợp?

A. Lan không thể viết bất kỳ mã Flutter nào trên Windows  
B. Lan có thể viết mã, nhưng cần máy macOS để build ứng dụng iOS theo giới hạn đã học  
C. Lan chỉ cần đổi Dart thành ngôn ngữ Flutter  
D. Lan có thể build iOS trên Windows vì codebase dùng chung  

**Đáp án:** B. **Giải thích:** Viết mã nguồn chung có thể thực hiện trên máy Windows, nhưng build và chạy ứng dụng iOS cần macOS trong phạm vi module. Codebase chung không xóa yêu cầu này.

### Câu 7

Đúng hay sai: Windows app chỉ có thể build và chạy trên máy Windows; macOS app chỉ có thể build và chạy trên máy macOS; Linux app chỉ có thể build và chạy trên máy Linux. Nhận định này đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là các giới hạn build được nêu cho ứng dụng desktop trong module.

### Câu 8

Điều gì mô tả đúng vai trò của Flutter tools?

A. Thay người học chọn tên biến Dart  
B. Thay thế hoàn toàn codebase của dự án  
C. Chuyển mã và build ứng dụng phù hợp với nền tảng đích  
D. Chỉ dùng để vẽ sơ đồ giao diện trên giấy  

**Đáp án:** C. **Giải thích:** Flutter tools hỗ trợ chuyển đổi và build để tạo ứng dụng cho đích cụ thể. Chúng không thay thế mã nguồn hay quyết định mọi chi tiết chương trình.

### Câu 9

Khóa học tập trung chủ yếu vào nền tảng nào?

A. Chỉ web  
B. Chỉ Linux desktop  
C. Web và mọi loại desktop, không học mobile  
D. Ứng dụng di động, đặc biệt Android và iOS  

**Đáp án:** D. **Giải thích:** Flutter có thể hỗ trợ web và desktop, nhưng trọng tâm khóa học là phát triển ứng dụng di động.

### Câu 10

Đúng hay sai: Một codebase chung có nghĩa là không cần quan tâm đến nền tảng đích khi build. Nhận định này đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mã nguồn dùng chung giúp tái sử dụng, nhưng build vẫn cần chọn nền tảng và đáp ứng yêu cầu hệ điều hành tương ứng.

### Câu 11

Giả sử nhóm cần build ứng dụng Android và web, nhưng các thành viên dùng macOS, Windows và Linux. Theo nội dung module, nhận định nào hợp lý?

A. Android và web có thể build trên cả ba hệ điều hành phổ biến này  
B. Chỉ macOS mới build được Android và web  
C. Windows chỉ build được web, Linux chỉ build được Android  
D. Không thể dùng codebase Flutter chung cho hai đích  

**Đáp án:** A. **Giải thích:** Android và web có thể build trên macOS, Windows hoặc Linux theo nội dung module. Hai đích vẫn có thể dùng chung codebase.

### Câu 12

Nêu ngắn gọn hai nhóm thành phần chính Flutter cung cấp.

**Đáp án:** Flutter cung cấp các thành phần dùng trong mã như package, widget và công cụ tạo giao diện; đồng thời cung cấp công cụ biên dịch, build và tạo gói ứng dụng phù hợp nền tảng.

### Câu 13

Vì sao nói học Flutter đồng thời cũng cần học Dart?

**Đáp án:** Vì lập trình viên viết mã ứng dụng bằng Dart và sử dụng các tính năng của Flutter trong mã đó. Muốn xây dựng ứng dụng Flutter, cần hiểu cả ngôn ngữ Dart lẫn framework Flutter.

### Câu 14

Nêu một lợi ích và một giới hạn cần nhớ khi dùng một codebase cho nhiều nền tảng.

**Đáp án:** Codebase chung giúp giảm việc viết lặp và dễ bảo trì hơn. Tuy vậy, build ứng dụng vẫn phụ thuộc nền tảng đích và hệ điều hành của máy phát triển.

## 9. Tóm tắt kiến thức

- Flutter là framework và bộ công cụ phát triển; Dart là ngôn ngữ lập trình dùng để viết ứng dụng.
- Flutter cung cấp widget, package, thành phần giao diện và công cụ hỗ trợ build.
- Codebase chung có thể phục vụ Android, iOS, web và desktop, nhưng sản phẩm phải phù hợp nền tảng đích.
- Android và iOS là trọng tâm của khóa học; Flutter cũng hỗ trợ web, Windows, macOS và Linux.
- Theo giới hạn đã học, build iOS/macOS cần máy macOS; Windows app cần Windows; Linux app cần Linux.
- Android và web có thể build trên macOS, Windows hoặc Linux.

## 10. Bài học tiếp theo

Tiếp tục với [Điều kiện, vòng lặp và hàm trong Dart](../02-dart-va-kien-truc-ung-dung/01-dieu-kien-vong-lap-va-ham-trong-dart.md) để dùng Dart điều khiển luồng chương trình và gom logic thành hàm.
