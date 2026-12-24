---
id: "flutter-dart--03"
title: "Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành"
description: "Phân biệt các nền tảng Flutter hỗ trợ với khả năng build, kiểm thử và chạy ứng dụng trên từng hệ điều hành."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["flutter", "dart", "nen-tang", "build-da-nen-tang"]
objectives:
  - "Liệt kê các nhóm nền tảng Flutter hỗ trợ và xác định trọng tâm của khóa học."
  - "Giải thích cách một code base có thể được dùng cho nhiều nền tảng."
  - "So sánh giới hạn build ứng dụng iOS, macOS, Windows, Linux, Android và web theo hệ điều hành máy phát triển."
  - "Vận dụng thông tin về nền tảng để chọn môi trường phát triển phù hợp."
prerequisites:
  - "Flutter và Dart: framework, ngôn ngữ và cách phối hợp"
assessment: true
---

# Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành
> [!SUMMARY] Tóm tắt nhanh
> Flutter có thể dùng một code base để phát triển ứng dụng cho di động, web và desktop. Tuy nhiên, viết được mã dùng chung không đồng nghĩa máy nào cũng có thể build, kiểm thử và chạy mọi nền tảng.

## 1. Tổng quan
Flutter giúp phát triển ứng dụng cho nhiều nền tảng từ một code base (cơ sở mã nguồn) chung. Các nền tảng chính gồm iOS, Android, web, Windows, macOS và Linux. Khả năng dùng chung mã giúp giảm việc lặp lại, nhưng từng nền tảng vẫn có công cụ build và điều kiện chạy riêng. Bài này nối kiến thức về Flutter và Dart với việc chọn máy phát triển; khóa học tập trung vào ứng dụng di động, đặc biệt là iOS và Android.

## 2. Mục tiêu học tập
- [ ] Liệt kê các nhóm nền tảng Flutter hỗ trợ và xác định trọng tâm của khóa học.
- [ ] Giải thích cách một code base có thể được dùng cho nhiều nền tảng.
- [ ] So sánh giới hạn build ứng dụng iOS, macOS, Windows, Linux, Android và web theo hệ điều hành máy phát triển.
- [ ] Vận dụng thông tin về nền tảng để chọn môi trường phát triển phù hợp.

## 3. Kiến thức cần chuẩn bị
Đọc [Flutter và Dart: framework, ngôn ngữ và cách phối hợp](./02-flutter-va-dart-framework-ngon-ngu-va-cach-phoi-hop.md) để nhớ Flutter là framework còn Dart là ngôn ngữ thường dùng để viết ứng dụng Flutter.

Hai khái niệm cần nhớ: **code base** (cơ sở mã nguồn) là phần mã của dự án được duy trì và phát triển; **build** (biên dịch, đóng gói) là quá trình chuyển mã dự án thành ứng dụng có thể chạy trên một nền tảng đích. Mã nguồn và sản phẩm build là hai thứ liên quan nhưng không đồng nhất.

## 4. Thử đoán trước
1. Nếu cùng một màn hình Flutter được viết trên Windows, bạn có thể bắt đầu viết phần giao diện iPhone không?
2. Viết được mã cho iOS có đồng nghĩa build được ứng dụng iOS trên Windows không?
3. Kể tên một nhóm nền tảng ngoài di động mà Flutter có thể hướng tới.

## 5. Kiến thức cốt lõi

### 5.1. Flutter hướng tới nhiều nhóm nền tảng
Flutter hỗ trợ phát triển ứng dụng di động cho iOS và Android; ứng dụng web chạy trên trình duyệt hiện đại; và ứng dụng desktop cho Windows, macOS, Linux. Một dự án có thể chia sẻ nhiều phần mã giữa các đích này, nhưng giao diện, tính năng, plugin hoặc cấu hình có thể cần điều chỉnh theo môi trường.

### 5.2. Trọng tâm di động
Flutter ban đầu chủ yếu tập trung vào ứng dụng di động iOS và Android. Đây vẫn là hai nền tảng được hỗ trợ tốt nhất và cũng là trọng tâm của khóa học. Vì vậy, ví dụ trong các phần sau ưu tiên tư duy xây dựng ứng dụng di động. Những kiến thức nền như Dart, widget, trạng thái và dữ liệu vẫn có thể hữu ích khi làm web hoặc desktop, dù cách đóng gói và tích hợp nền tảng có thể khác.

### 5.3. Một code base, nhiều bản build
Dùng chung code base có nghĩa là nhóm phát triển có thể tái sử dụng logic và phần giao diện phù hợp thay vì viết lại toàn bộ ứng dụng riêng cho mỗi thiết bị. Chẳng hạn, quy tắc tính tổng đơn hàng có thể dùng chung trên điện thoại và web. Tuy vậy, điều đó không buộc mọi nền tảng phải có giao diện giống hệt nhau: màn hình nhỏ, thao tác chuột, bàn phím hay quy ước của hệ điều hành có thể khiến ta cần điều chỉnh.

```mermaid
flowchart LR
  A["Code base Flutter"] --> B["Ứng dụng iOS"]
  A --> C["Ứng dụng Android"]
  A --> D["Ứng dụng web"]
  A --> E["Ứng dụng desktop"]
```

### 5.4. Hệ điều hành máy phát triển đặt giới hạn
Có thể viết mã Flutter dùng chung trên các máy phổ biến, nhưng build, kiểm thử và chạy ứng dụng thực tế còn phụ thuộc đích đến và công cụ nền tảng. Theo phạm vi của tài liệu khóa học, các giới hạn tổng quát được tóm tắt như sau:

| Nền tảng đích | Hệ điều hành máy build theo tài liệu khóa học | Ghi nhớ |
|---|---|---|
| iOS | macOS | Windows vẫn viết được mã, nhưng không build ứng dụng iOS để đưa lên App Store ngay trên Windows. |
| macOS | macOS | Cần máy Mac để build và chạy ứng dụng macOS. |
| Windows | Windows | Cần máy Windows để build và chạy ứng dụng Windows. |
| Linux | Linux | Cần máy Linux để build và chạy ứng dụng Linux. |
| Android | macOS, Windows hoặc Linux | Có thể phát triển và build trên các hệ điều hành phổ biến này. |
| Web | macOS, Windows hoặc Linux | Có thể phát triển và build trên các hệ điều hành phổ biến này. |

## 6. Giải thích chi tiết
Hãy tách công việc thành ba việc. Thứ nhất là viết mã: tạo các tệp Dart và cấu trúc ứng dụng. Thứ hai là build: dùng bộ công cụ phù hợp để tạo gói ứng dụng cho một nền tảng. Thứ ba là kiểm thử và chạy: xem ứng dụng hoạt động ra sao trên trình duyệt, thiết bị hoặc máy tính mục tiêu. Có thể hoàn thành phần đầu trên một máy, nhưng hai việc sau có thể cần môi trường khác.

Ví dụ, người học dùng Windows có thể tạo màn hình Flutter, viết logic và tổ chức dự án theo hướng dùng chung. Khi muốn tạo và kiểm thử ứng dụng iOS theo quy trình của tài liệu khóa học, cần chuyển dự án sang máy Mac. Code base vẫn là dự án đó; điều thay đổi là môi trường dùng để build và chạy.

> [!TIP] Chọn đích sớm
> Khi bắt đầu dự án, ghi rõ ứng dụng cần chạy ở đâu. Nếu mục tiêu là Android và web, máy Windows, macOS hoặc Linux đều có thể là điểm bắt đầu theo phạm vi bài này. Nếu mục tiêu gồm iOS hoặc macOS, hãy tính đến máy Mac trong kế hoạch build.

Một code base chung cũng không bảo đảm mọi tính năng đều hoạt động tự động trên mọi nền tảng. Tích hợp thiết bị, plugin, giao diện thích ứng và hành vi hệ điều hành có thể cần phần triển khai riêng. Các chủ đề đó sẽ được học sâu hơn ở những bài về giao diện, quyền thiết bị và phát hành. Ở đây, điều cần nắm là tái sử dụng mã giúp tiết kiệm công sức và dễ bảo trì hơn, nhưng không xóa bỏ khác biệt của nền tảng.

> [!WARNING] Đừng đánh đồng
> Có thể viết mã cho một nền tảng không có nghĩa bạn có thể tạo gói cài đặt, chạy thử và phát hành nền tảng đó ngay trên máy hiện tại. Hãy kiểm tra riêng điều kiện build của đích đến.

Theo tài liệu khóa học, Android và web có thể build trên macOS, Windows hoặc Linux mà không có giới hạn đặc biệt như iOS. Còn iOS và macOS gắn với máy Mac; Windows app gắn với máy Windows; Linux app gắn với máy Linux. Đây là quy tắc định hướng để lập kế hoạch trong khóa học; công cụ và yêu cầu cụ thể có thể thay đổi theo phiên bản nền tảng, nên khi bước vào quy trình phát hành thực tế cần kiểm tra tài liệu công cụ tương ứng.

## 7. Ví dụ minh họa
Giả sử An đang dùng máy Windows và muốn làm ứng dụng ghi chú cho Android, iPhone và web. An đã viết phần nhập tiêu đề ghi chú cùng quy tắc kiểm tra tiêu đề không được để trống.

1. An giữ logic kiểm tra tiêu đề trong code base Flutter chung. Lý do: quy tắc này không phụ thuộc riêng vào hệ điều hành.
2. An xác định ba đích: Android, iOS và web. Việc viết phần chung có thể tiếp tục trên máy Windows.
3. An có thể build và chạy thử Android, đồng thời build web trên Windows theo phạm vi bài học.
4. Để build và kiểm thử ứng dụng iOS, An chuyển dự án sang máy Mac. Mã đã viết vẫn được dùng lại, nhưng máy Windows không thay thế môi trường build iOS.
5. An kiểm tra giao diện trên từng đích và chỉnh những điểm khác biệt cần thiết. Chẳng hạn, trải nghiệm trên trình duyệt có thể cần bố cục rộng hơn màn hình điện thoại.

Kết luận: một code base hỗ trợ tái sử dụng, còn khả năng tạo và chạy bản ứng dụng phụ thuộc nền tảng đích và hệ điều hành máy build.

## 8. Thực hành
Bạn đang dùng máy Linux và được giao lập kế hoạch cho một ứng dụng Flutter cần Android, web, Windows và iOS. Hãy hoàn thành checklist sau, dựa trên bảng ở mục 5.3:

- [ ] Ghi rõ phần nào có thể viết trong code base chung.
- [ ] Xác định những đích nào có thể build trên máy Linux theo phạm vi bài học.
- [ ] Nêu nền tảng nào cần đổi sang hệ điều hành khác để build.
- [ ] Viết một câu giải thích vì sao “viết được mã” chưa đồng nghĩa “build được ứng dụng”.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Có thể viết phần mã dùng chung cho cả bốn đích trên dự án Flutter. Theo phạm vi bài học, máy Linux có thể dùng để build Android và web, cũng như ứng dụng Linux nếu đó là đích cần thiết. Để build Windows app, cần máy Windows; để build iOS, cần máy Mac. Viết mã chỉ tạo ra code base; build cần công cụ và hệ điều hành phù hợp với nền tảng đích.

</details>

## 9. Những lỗi thường gặp
- **Nhầm viết mã với build ứng dụng** — viết tệp Dart chưa tạo ra gói chạy được; cần build bằng công cụ phù hợp đích đến.
- **Nhầm code base chung với giao diện giống hệt** — có thể tái sử dụng nhiều mã nhưng vẫn cần điều chỉnh trải nghiệm theo thiết bị.
- **Nhầm nền tảng hỗ trợ với máy nào cũng build được** — Flutter hỗ trợ nhiều đích, còn máy build bị ràng buộc theo hệ điều hành.
- **Nhầm trọng tâm khóa học với toàn bộ khả năng Flutter** — khóa học ưu tiên mobile dù Flutter còn hỗ trợ web và desktop.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả code base chung bằng một ví dụ ứng dụng quen thuộc.
2. Phân biệt viết mã, build và chạy thử bằng lời của bạn.
3. Giải thích vì sao người dùng Windows có thể viết ứng dụng iOS nhưng vẫn cần máy Mac để build iOS theo phạm vi bài học.
4. Nêu cách chọn hệ điều hành máy phát triển khi mục tiêu có Android, web và một nền tảng desktop.

## 11. Câu hỏi ôn tập

### Câu 1
Nhóm nào liệt kê đúng các nền tảng Flutter có thể hướng tới?

A. iOS, Android, web, Windows, macOS và Linux  
B. Chỉ iOS và Android, không có web hoặc desktop  
C. Android và Linux, không hỗ trợ trình duyệt  
D. Chỉ web và Windows, không hỗ trợ di động  

**Đáp án:** A. **Giải thích:** Flutter hướng tới di động, web và desktop; các nền tảng nêu trong A đều thuộc các nhóm đó.

### Câu 2
Trọng tâm chính của khóa học này là gì?

A. Xây dựng trò chơi desktop cho Linux  
B. Xây dựng ứng dụng di động cho iOS và Android  
C. Tạo trang web tĩnh không dùng Flutter  
D. Viết công cụ dòng lệnh cho Windows  

**Đáp án:** B. **Giải thích:** Khóa học tập trung vào ứng dụng mobile, đặc biệt là iOS và Android; web và desktop không phải trọng tâm chính.

### Câu 3
Giả sử một người học dùng Windows và viết phần logic dùng chung cho ứng dụng iPhone. Điều nào mô tả đúng giới hạn build theo phạm vi bài học?

A. Không thể viết bất kỳ mã nào liên quan đến iOS trên Windows  
B. Có thể build iOS trên Windows nếu code base chỉ có một tệp  
C. Có thể viết mã, nhưng cần máy Mac để build ứng dụng iOS  
D. Mọi ứng dụng Flutter phải build trên Linux  

**Đáp án:** C. **Giải thích:** Có thể viết mã Flutter trên Windows, nhưng build ứng dụng iOS cần máy Mac theo phạm vi khóa học.

### Câu 4
Đâu là ý nghĩa phù hợp nhất của việc dùng một code base cho nhiều nền tảng? (chọn nhiều)

A. Có thể tái sử dụng logic phù hợp giữa các đích  
B. Không cần kiểm thử ứng dụng trên từng nền tảng  
C. Luôn có giao diện giống hệt trên mọi thiết bị  
D. Có thể giảm phần mã phải viết lặp lại  

**Đáp án:** A, D. **Giải thích:** Dùng chung mã giúp tái sử dụng logic và giảm lặp lại. Mỗi nền tảng vẫn cần được kiểm thử và có thể cần điều chỉnh giao diện.

### Câu 5
Đúng hay sai: Flutter hỗ trợ web và desktop, nhưng khóa học này vẫn tập trung vào ứng dụng di động.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Flutter có thể hướng tới web và desktop, còn nội dung khóa học ưu tiên xây dựng ứng dụng mobile.

### Câu 6
Theo phạm vi bài học, cặp đích và máy build nào phù hợp?

A. Windows app — máy Linux  
B. iOS app — máy Windows  
C. Linux app — máy Mac  
D. Android app — máy Windows  

**Đáp án:** D. **Giải thích:** Android có thể build trên Windows, macOS hoặc Linux theo tài liệu khóa học. Windows app, iOS app và Linux app lần lượt cần Windows, Mac và Linux.

### Câu 7
Vì sao biết danh sách nền tảng Flutter hỗ trợ vẫn chưa đủ để lập kế hoạch dự án?

**Đáp án:** Vì danh sách nền tảng chỉ cho biết các đích có thể hướng tới. Nhóm phát triển còn phải xác định hệ điều hành có thể build, kiểm thử và chạy ứng dụng cho từng đích, chẳng hạn iOS cần máy Mac theo phạm vi khóa học.

## 12. Tóm tắt kiến thức
- Flutter hỗ trợ ứng dụng di động, web và desktop.
- iOS và Android là hai nền tảng được hỗ trợ tốt nhất và là trọng tâm của khóa học.
- Một code base giúp tái sử dụng mã, tiết kiệm công sức và dễ bảo trì hơn.
- Viết mã chung không đồng nghĩa máy nào cũng build được mọi nền tảng.
- Theo phạm vi bài học, iOS và macOS cần máy Mac; Windows app cần Windows; Linux app cần Linux.
- Android và web có thể build trên macOS, Windows hoặc Linux theo tài liệu khóa học.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart
- Flutter và Dart; Flutter multi-platform development; Flutter build and deployment

## 14. Bài học tiếp theo
[Bắt đầu dự án Flutter và công cụ phát triển](./04-bat-dau-du-an-flutter-va-cong-cu-phat-trien.md) sẽ giúp bạn chuyển từ hiểu nền tảng sang chuẩn bị dự án và môi trường làm việc cụ thể.
