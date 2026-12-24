---
id: "flutter-dart--02"
title: "Flutter và Dart: framework, ngôn ngữ và cách phối hợp"
description: "Phân biệt Flutter với Dart, giải thích vai trò của framework và mô tả cách mã Dart cùng Flutter tạo ứng dụng đa nền tảng."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["flutter", "dart", "framework", "da-nen-tang"]
objectives:
  - "Giải thích Flutter là framework và Dart là ngôn ngữ lập trình."
  - "So sánh vai trò của Flutter và Dart trong một ứng dụng."
  - "Mô tả cách mã Dart sử dụng Flutter để tạo ứng dụng cho nhiều nền tảng."
  - "Vận dụng các khái niệm này để đọc cấu trúc một ví dụ giao diện Flutter đơn giản."
prerequisites:
  - "Flutter là gì và mô hình phát triển đa nền tảng"
assessment: true
---

# Flutter và Dart: framework, ngôn ngữ và cách phối hợp
> [!SUMMARY] Tóm tắt nhanh
> Flutter cung cấp bộ công cụ và thành phần để xây dựng giao diện; Dart là ngôn ngữ dùng để viết mã ứng dụng. Hiểu rõ hai vai trò này giúp bạn biết mình đang học gì và cách một code base có thể hướng tới nhiều nền tảng.

## 1. Tổng quan
Ở bài [Flutter là gì và mô hình phát triển đa nền tảng](./01-flutter-la-gi-va-mo-hinh-phat-trien-da-nen-tang.md), bạn đã gặp ý tưởng tạo ứng dụng cho nhiều nền tảng từ một code base. Bài này làm rõ hai thành phần đứng sau cách làm đó: Flutter và Dart. Flutter không phải một ngôn ngữ riêng; nó là framework, còn Dart là ngôn ngữ lập trình được dùng để viết ứng dụng Flutter. Khi hiểu ranh giới và cách phối hợp của chúng, bạn sẽ đọc ví dụ code dễ hơn và học Dart ngay trong quá trình làm giao diện.

## 2. Mục tiêu học tập
- [ ] Giải thích Flutter là framework và Dart là ngôn ngữ lập trình.
- [ ] So sánh vai trò của Flutter và Dart trong một ứng dụng.
- [ ] Mô tả cách mã Dart sử dụng Flutter để tạo ứng dụng cho nhiều nền tảng.
- [ ] Vận dụng các khái niệm này để đọc cấu trúc một ví dụ giao diện Flutter đơn giản.

## 3. Kiến thức cần chuẩn bị
Đọc trước [Flutter là gì và mô hình phát triển đa nền tảng](./01-flutter-la-gi-va-mo-hinh-phat-trien-da-nen-tang.md) để nhớ rằng một dự án có thể nhắm tới nhiều nền tảng từ một code base. Hai khái niệm cần nhớ: **code base** (cơ sở mã) là phần mã nguồn chung của dự án; **nền tảng đích** là môi trường mà ứng dụng hướng tới, chẳng hạn thiết bị di động hoặc web.

## 4. Thử đoán trước
1. Nếu Flutter không phải ngôn ngữ, bạn sẽ viết mã Flutter bằng gì?
2. Framework có thể giúp việc tạo nút bấm nhanh hơn bằng cách nào?
3. Một code base dùng chung có nghĩa là mọi nền tảng luôn cần cấu hình giống hệt nhau không?

## 5. Kiến thức cốt lõi

### 5.1. Flutter dùng để làm gì?
Flutter giúp lập trình viên xây dựng ứng dụng cho nhiều nền tảng. Thay vì viết toàn bộ ứng dụng riêng cho từng nền tảng, nhóm có thể dùng một code base chung và các công cụ Flutter để triển khai tới những nền tảng đích phù hợp. “Một mã nguồn” không có nghĩa là không bao giờ cần phần riêng cho nền tảng; nó nói về khả năng dùng chung phần lớn cách xây dựng ứng dụng.

### 5.2. Flutter là framework, không phải ngôn ngữ
**Framework** (khung làm việc) là tập hợp cấu trúc và thành phần dựng sẵn giúp giải quyết những việc thường gặp khi phát triển phần mềm. Framework có thể bao gồm package, hàm tiện ích, chức năng sẵn có và công cụ hỗ trợ. Lập trình viên kết hợp các thành phần ấy trong mã của mình thay vì tự xây mọi thứ từ đầu.

Flutter là framework tập trung vào việc xây dựng giao diện người dùng và ứng dụng. Vì vậy, khi học Flutter, bạn không học một “ngôn ngữ Flutter”; bạn học cách dùng các API và thành phần Flutter trong chương trình viết bằng Dart.

### 5.3. Dart là ngôn ngữ lập trình
**Dart** là ngôn ngữ lập trình do Google phát triển. Đây là ngôn ngữ bạn dùng để mô tả logic, dữ liệu và cách ứng dụng sử dụng các thành phần giao diện. Dart không chỉ dùng với Flutter, dù Flutter là trường hợp sử dụng phổ biến nhất của Dart trong phạm vi khóa học này.

Có thể hình dung Dart là phương tiện diễn đạt chỉ dẫn cho chương trình, còn Flutter cung cấp nhiều thành phần và quy ước để biến chỉ dẫn đó thành ứng dụng có giao diện. Hai vai trò khác nhau nhưng phối hợp trong cùng dự án.

### 5.4. Flutter cung cấp gì?
Flutter có các đoạn mã và thành phần được xây dựng sẵn. Ví dụ, lập trình viên có thể dùng widget nút bấm thay vì tự vẽ từng pixel và tự xử lý mọi hành vi cơ bản của nút. Thành phần dựng sẵn giúp tạo giao diện nhanh và nhất quán hơn; lập trình viên vẫn quyết định nội dung, cách bố trí và phản ứng của ứng dụng.

**Widget** (thành phần giao diện) là đơn vị cơ bản thường dùng để mô tả giao diện Flutter. Ở các bài sau sẽ học sâu hơn về widget và cây giao diện; hiện tại chỉ cần nhận ra đây là một trong những công cụ Flutter được sử dụng từ mã Dart.

### 5.5. Hai vai trò phối hợp như thế nào?
Lập trình viên viết mã bằng Dart, rồi trong mã đó sử dụng những tính năng và thành phần của Flutter. Bộ công cụ Flutter xử lý mã dự án để tạo ứng dụng chạy trên nền tảng đích. Chi tiết biên dịch và cấu hình thay đổi theo nền tảng; không nên hiểu đây là một bước chuyển đổi đơn giản, giống nhau hoàn toàn ở mọi hệ điều hành.

| Thành phần | Vai trò | Ví dụ dễ nhận ra |
|---|---|---|
| Dart | Ngôn ngữ để viết logic và cấu trúc chương trình | Khai báo biến, gọi hàm, mô tả dữ liệu |
| Flutter | Framework và bộ công cụ để xây dựng ứng dụng | Thành phần giao diện, cách ghép màn hình |
| Code base | Mã nguồn chung được phát triển | Phần giao diện và logic dùng lại giữa các đích |
| Nền tảng đích | Môi trường ứng dụng hướng tới | Android, iOS hoặc web tùy khả năng hỗ trợ và cấu hình |

### 5.6. Sơ đồ phối hợp
```mermaid
flowchart LR
A["Lập trình viên viết mã Dart"] --> B["Mã Dart sử dụng thành phần Flutter"]
B --> C["Bộ công cụ Flutter xử lý dự án"]
C --> D["Ứng dụng cho nền tảng đích"]
```

Sơ đồ cho thấy Flutter không thay thế Dart. Mã Dart gọi và kết hợp các thành phần Flutter; công cụ xử lý dự án để tạo sản phẩm hướng tới nền tảng đã chọn.

### 5.7. Học Flutter cũng là học Dart
Khi học Flutter, bạn đồng thời học Dart vì các ví dụ Flutter được viết bằng Dart. Ban đầu có thể học những cấu trúc Dart vừa đủ để tạo giao diện, sau đó mở rộng dần kiến thức ngôn ngữ. Không cần biết Dart trước khi bắt đầu khóa học: các bài đầu sẽ cung cấp ngữ cảnh, còn phần Dart căn bản sẽ hệ thống hóa cú pháp trước khi đi sâu hơn.

## 6. Giải thích chi tiết
Framework giúp giảm lượng việc lặp lại. Nếu một ứng dụng cần nút, nhãn chữ và vùng bố cục, Flutter đã có các thành phần phổ biến để lập trình viên kết hợp. Người viết vẫn phải quyết định nút làm gì khi được nhấn, chữ nào cần hiện và giao diện được sắp xếp ra sao. Dùng framework không đồng nghĩa với việc ứng dụng tự hoàn thành.

Dart và Flutter cũng không phải hai lựa chọn cạnh tranh. Dart trả lời câu hỏi “mã được viết bằng ngôn ngữ nào?”, còn Flutter trả lời “bộ thành phần và công cụ nào hỗ trợ xây dựng ứng dụng?”. Một dự án Flutter thường có cả mã Dart do nhóm viết và API Flutter mà mã đó sử dụng.

> [!TIP] Mẹo ghi nhớ
> Hãy nhớ cặp câu hỏi: “Dart là gì?” — ngôn ngữ lập trình; “Flutter là gì?” — framework và bộ công cụ để xây dựng ứng dụng.

Có thể dùng Dart ngoài Flutter, nên đừng định nghĩa Dart là “ngôn ngữ của Flutter” theo nghĩa chỉ phục vụ Flutter. Ngược lại, khi làm Flutter, biết Dart là cần thiết vì đó là ngôn ngữ dùng để viết chương trình. Bạn không cần thuộc mọi cú pháp Dart trước ngày đầu tiên; hãy học phần ngôn ngữ cần dùng rồi củng cố qua thực hành.

> [!WARNING] Giới hạn cần nhớ
> Một code base chung không bảo đảm mọi tính năng hoạt động giống nhau trên mọi nền tảng. Nền tảng đích có thể khác về khả năng hỗ trợ, cấu hình và tích hợp. Các giới hạn build theo hệ điều hành sẽ được học riêng trong [Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành](./03-nen-tang-flutter-ho-tro-va-gioi-han-build-theo-he.md).

Khi đọc code, hãy phân biệt phần cú pháp Dart với tên API Flutter. Dấu ngoặc, khai báo lớp và lời gọi hàm tuân theo Dart. Một tên thành phần giao diện như `Text` hoặc `ElevatedButton` là API Flutter được dùng từ mã Dart. Chỉ cần phân biệt vậy ở mức nhập môn; cách tổ chức widget và vòng đời giao diện sẽ được học ở module giao diện.

## 7. Ví dụ minh họa
Giả sử bạn muốn tạo màn hình chào người dùng với dòng chữ và một nút. Hãy xét ví dụ Dart tối giản sau:

```dart
import 'package:flutter/material.dart';

void main() {
  runApp(const MaterialApp(
    home: Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Xin chào'),
            ElevatedButton(
              onPressed: null,
              child: Text('Tiếp tục'),
            ),
          ],
        ),
      ),
    ),
  ));
}
```

Đọc theo từng bước:

1. `import` đưa thư viện Flutter Material vào phạm vi chương trình. Đây là cú pháp Dart để khai báo phụ thuộc; thư viện được nhập cung cấp API Flutter.
2. `main()` là hàm Dart làm điểm bắt đầu chương trình. Các dấu ngoặc và lời gọi hàm thuộc ngôn ngữ Dart.
3. `MaterialApp`, `Scaffold`, `Center`, `Column`, `Text` và `ElevatedButton` là các widget Flutter. Chúng mô tả khung ứng dụng, vùng nội dung, căn giữa, bố cục theo cột, chữ và nút.
4. `children` chứa các widget con. Ở đây cột có dòng chữ và nút. `onPressed: null` làm nút ở trạng thái không khả dụng trong ví dụ; chưa gắn hành động.
5. Flutter dùng các mô tả giao diện này trong ứng dụng. Mã được viết bằng Dart và sử dụng Flutter; bộ công cụ sau đó xử lý dự án cho nền tảng đích được cấu hình.

Ví dụ cho thấy “viết Flutter” thường là viết mã Dart có sử dụng API Flutter. Một ứng dụng thực tế sẽ cần thêm hành vi và cấu hình phù hợp, nhưng cách phân biệt vai trò vẫn như vậy.

## 8. Thực hành
Tự phân loại các mục sau thành **Dart**, **Flutter** hoặc **code base/nền tảng đích**: khai báo hàm `main`; dùng `Text` để hiện chữ; dùng một phần mã chung cho nhiều nền tảng; chọn môi trường mà ứng dụng sẽ được build. Sau đó giải thích bằng hai câu vì sao học Flutter cũng đồng thời học Dart.

Checklist:
- [ ] Phân loại cả bốn mục.
- [ ] Nêu rõ Flutter là framework, không phải ngôn ngữ.
- [ ] Nêu rõ Dart là ngôn ngữ dùng để viết ứng dụng Flutter.
- [ ] Giải thích vai trò của bộ công cụ Flutter ở mức khái quát.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- `main` là cú pháp và hàm của Dart.
- `Text` là widget Flutter được gọi từ mã Dart.
- Phần mã chung thuộc code base; môi trường được chọn là nền tảng đích.
- Học Flutter đồng thời học Dart vì ứng dụng Flutter được viết bằng Dart và mã Dart sử dụng API, widget Flutter để mô tả ứng dụng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Flutter với Dart** — Dart là ngôn ngữ lập trình; Flutter là framework và bộ công cụ được dùng từ mã Dart.
- **Nhầm framework với một ngôn ngữ** — framework cung cấp cấu trúc, thành phần và tiện ích; nó không thay cú pháp của Dart.
- **Nhầm widget dựng sẵn với ứng dụng hoàn chỉnh** — widget giúp tạo phần giao diện, còn lập trình viên vẫn ghép chúng và định nghĩa hành vi.
- **Nhầm một code base với hỗ trợ tuyệt đối mọi nơi** — mã chung giúp tái sử dụng, nhưng khả năng hỗ trợ và cấu hình còn tùy nền tảng đích.

## 10. Giải thích bằng lời của bạn
1. Flutter là gì, và nó giúp lập trình viên ở việc nào?
2. Dart khác Flutter ra sao?
3. Một nút dựng sẵn của Flutter giúp tiết kiệm loại công việc nào?
4. Vì sao người mới có thể bắt đầu học Flutter mà chưa biết Dart trước?

## 11. Câu hỏi ôn tập

### Câu 1
Flutter là gì trong phát triển ứng dụng?

A. Một ngôn ngữ lập trình riêng để viết mọi logic ứng dụng.  
B. Một framework và bộ công cụ hỗ trợ xây dựng ứng dụng.  
C. Một hệ điều hành di động dành cho ứng dụng Dart.  
D. Một định dạng tệp dùng để lưu giao diện người dùng.  

**Đáp án:** B. **Giải thích:** Flutter là framework và bộ công cụ; Dart mới là ngôn ngữ dùng để viết mã ứng dụng.

### Câu 2
Ngôn ngữ nào được dùng để viết mã ứng dụng Flutter?

A. Dart, ngôn ngữ do Google phát triển.  
B. Flutter, ngôn ngữ dành riêng cho widget.  
C. YAML, ngôn ngữ chính cho logic ứng dụng.  
D. SQL, ngôn ngữ tiêu chuẩn để vẽ màn hình.  

**Đáp án:** A. **Giải thích:** Mã ứng dụng Flutter được viết bằng Dart; Flutter cung cấp framework và API được gọi từ mã đó.

### Câu 3
Framework thường cung cấp những gì? (chọn nhiều)

A. Package, hàm tiện ích và chức năng dựng sẵn.  
B. Công cụ hỗ trợ lập trình và thành phần tái sử dụng.  
C. Bảo đảm ứng dụng không cần kiểm thử trên nền tảng đích.  
D. Tự động quyết định toàn bộ nghiệp vụ của ứng dụng.  

**Đáp án:** A, B. **Giải thích:** Framework cung cấp thành phần và công cụ hỗ trợ; nó không thay lập trình viên kiểm thử hay quyết định nghiệp vụ.

### Câu 4
Đúng hay sai: Dart chỉ có thể được dùng để phát triển ứng dụng Flutter.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dart có thể được dùng ngoài Flutter, dù Flutter là trường hợp sử dụng phổ biến của Dart trong bối cảnh khóa học.

### Câu 5
Trong một chương trình dùng `Text` để hiện chữ trên màn hình, nhận định nào đúng?

A. `Text` là cú pháp ngôn ngữ Dart thay cho mọi hàm.  
B. `Text` là widget Flutter được dùng trong mã Dart.  
C. `Text` là tên của nền tảng đích khi build ứng dụng.  
D. `Text` là công cụ chuyển mã máy của Dart.  

**Đáp án:** B. **Giải thích:** `Text` là widget Flutter; chương trình sử dụng widget đó được viết bằng Dart.

### Câu 6
Lập trình viên viết mã Dart có dùng widget Flutter, rồi bộ công cụ Flutter xử lý dự án. Mục đích tổng quát của bước sau là gì?

A. Đổi toàn bộ widget thành một ngôn ngữ Flutter mới.  
B. Xóa khác biệt giữa mọi hệ điều hành và thiết bị.  
C. Tạo ứng dụng hướng tới nền tảng đích đã cấu hình.  
D. Thay mọi phần mã Dart bằng cấu hình YAML.  

**Đáp án:** C. **Giải thích:** Bộ công cụ xử lý dự án để tạo ứng dụng cho nền tảng đích; nó không tạo ngôn ngữ mới hay loại bỏ mọi khác biệt nền tảng.

### Câu 7
Vì sao người mới không cần biết Dart trước khi bắt đầu học Flutter? Trả lời ngắn gọn.

**Đáp án:** Có thể học Dart trong quá trình học Flutter. Mã Flutter được viết bằng Dart, nên khóa học có thể giới thiệu ngôn ngữ từ đầu rồi củng cố qua ví dụ ứng dụng.

## 12. Tóm tắt kiến thức
- Flutter là framework và bộ công cụ hỗ trợ xây dựng giao diện, ứng dụng; Flutter không phải ngôn ngữ lập trình.
- Dart là ngôn ngữ lập trình do Google phát triển, được dùng để viết mã ứng dụng Flutter và không chỉ dùng với Flutter.
- Mã Dart sử dụng thành phần Flutter như widget; framework cung cấp package, hàm tiện ích, chức năng dựng sẵn và công cụ hỗ trợ.
- Một code base có thể hướng tới nhiều nền tảng, nhưng khả năng hỗ trợ và cấu hình còn tùy nền tảng đích.
- Không cần biết Dart từ trước; khi học Flutter, bạn đồng thời học và thực hành Dart.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- Dart Language Tour.
- Flutter architectural overview.

## 14. Bài học tiếp theo
Học tiếp [Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành](./03-nen-tang-flutter-ho-tro-va-gioi-han-build-theo-he.md) để hiểu một code base Flutter có thể hướng tới những nền tảng nào và các giới hạn build cần tính đến.
