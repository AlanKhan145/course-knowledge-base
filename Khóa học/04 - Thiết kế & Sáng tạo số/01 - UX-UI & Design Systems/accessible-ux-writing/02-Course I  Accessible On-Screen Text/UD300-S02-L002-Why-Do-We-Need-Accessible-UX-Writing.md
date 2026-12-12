---
id: accessible-ux-writing--002
title: "Why Do We Need Accessible UX Writing?"
description: "Giải thích vì sao câu chữ dễ tiếp cận giúp người dùng hiểu thông tin, thực hiện tác vụ và phục hồi khi gặp lỗi."
order: 2
difficulty: beginner
language: vi
tags: [ux-writing, accessibility, microcopy, wcag, inclusive-design]
objectives:
  - Phân biệt Accessible UX Writing với UX Writing và Usability.
  - Nhận diện rào cản câu chữ trong giao diện.
  - Viết lại nhãn, hướng dẫn, liên kết và thông báo lỗi.
  - Đề xuất cách kiểm chứng hiệu quả của nội dung.
assessment: true
---

# Why Do We Need Accessible UX Writing?

**Tại sao chúng ta cần UX Writing dễ tiếp cận?**

| Thông tin | Chi tiết |
|---|---|
| Khóa học | Accessible UX Writing |
| Module 02 | Course I: Accessible On-Screen Text |
| Bài | 002 |
| Loại mục Udemy | VIDEO_LECTURE |
| Thời lượng video (metadata) | 8,4 phút |
| Trình độ bài bổ trợ | Cơ bản |
| Trang khóa học | [Accessible UX Writing – Udemy](https://www.udemy.com/course/accessible-ux-writing) |

> [!SUMMARY] Tóm tắt
> Accessible UX Writing giúp người dùng tiếp nhận, hiểu và sử dụng nội dung giao diện, kể cả khi họ có những khả năng, công cụ hỗ trợ hoặc hoàn cảnh sử dụng khác nhau. Câu chữ tốt không chỉ làm giao diện dễ đọc mà còn giúp người dùng biết cần làm gì, điều gì vừa xảy ra và cách tiếp tục khi gặp lỗi.

> [!NOTE] Phạm vi
> Bài học bổ trợ tự biên soạn bằng tiếng Việt dựa trên đề cương và nội dung bài được cung cấp, mở rộng bằng hướng dẫn công khai của W3C/WAI, WCAG 2.2 và GOV.UK. Không phải bản chép lời video. Ví dụ giao diện và dữ liệu mô phỏng do bài học xây dựng; thời lượng 8,4 phút là của video, không phải thời gian đọc bài này.

## 1. Tổng quan

Hãy tưởng tượng bạn đang đăng ký tài khoản trên điện thoại. Sau khi điền thông tin, giao diện chỉ hiện một dòng chữ: **“Lỗi 422”**. Một ô nhập được viền đỏ, nhưng hệ thống không giải thích dữ liệu nào sai hay cách sửa.

Ngay cả khi ứng dụng hoạt động đúng về mặt kỹ thuật, bạn vẫn có thể không hoàn thành được việc đăng ký. Với người không phân biệt được màu đỏ, người dùng trình đọc màn hình hoặc người chưa quen thuật ngữ kỹ thuật, rào cản này có thể nghiêm trọng hơn.

Vấn đề không nằm riêng ở màu sắc, bố cục hoặc mã nguồn. Nó còn nằm ở cách sản phẩm giao tiếp với con người. UX Writing dễ tiếp cận giải quyết phần rào cản đến từ ngôn ngữ, cấu trúc và cách truyền đạt thông tin, phối hợp với thiết kế và lập trình để người dùng có thể hành động độc lập.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Giải thích được Accessible UX Writing là gì và vì sao nó cần thiết.
- [ ] Phân biệt accessibility, usability và plain language.
- [ ] Nhận diện ít nhất ba rào cản do nội dung giao diện gây ra.
- [ ] Viết lại nhãn trường nhập, nút, liên kết, hướng dẫn và thông báo lỗi.
- [ ] Liên hệ một số tiêu chí WCAG 2.2 với nội dung giao diện.
- [ ] Thiết kế một phép kiểm tra UX Writing và giải thích giới hạn của kết quả.

## 3. Kiến thức cần chuẩn bị

Không yêu cầu biết lập trình hoặc đã học WCAG. Cần phân biệt các thuật ngữ cơ bản:

| Thuật ngữ | Ý nghĩa |
|---|---|
| UI (User Interface) | Giao diện để người dùng tương tác với sản phẩm. |
| UX (User Experience) | Trải nghiệm của người dùng khi sử dụng sản phẩm. |
| UX Writing | Viết nội dung hướng dẫn tương tác trong sản phẩm số. |
| Microcopy | Những đoạn chữ ngắn như nhãn nút, hướng dẫn, thông báo lỗi. |
| Screen reader | Công nghệ hỗ trợ trình bày nội dung và ngữ nghĩa giao diện bằng giọng nói hoặc thiết bị chữ nổi tương thích. |
| Assistive technology | Công nghệ hỗ trợ, chẳng hạn trình đọc màn hình hoặc phần mềm điều khiển bằng giọng nói. |

Tham khảo: [W3C – Introduction to Web Accessibility](https://www.w3.org/WAI/fundamentals/accessibility-intro/).

## 4. Thử đoán trước

Trước khi đọc tiếp, hãy tự trả lời:

1. Nếu một nút chỉ ghi “OK”, liệu người dùng có biết bấm vào sẽ lưu hay xóa dữ liệu không?
2. Nếu một thông báo lỗi chỉ xuất hiện dưới dạng viền đỏ, ai có thể bỏ lỡ thông tin đó?
3. Một câu ngắn hơn có phải luôn dễ tiếp cận hơn không?
4. Nếu công cụ kiểm tra tự động không phát hiện lỗi, liệu có thể kết luận mọi người đều sử dụng được giao diện?

Ghi lại câu trả lời ban đầu và đối chiếu sau khi học xong.

## 5. Kiến thức cốt lõi

### 5.1. Accessible UX Writing là gì?

**Accessible UX Writing** (UX Writing dễ tiếp cận) là việc xây dựng nội dung giao diện sao cho người dùng với những khả năng và phương thức tương tác khác nhau có thể tiếp nhận, hiểu và sử dụng thông tin cần thiết để đạt mục tiêu.

Nội dung không chỉ bao gồm phần chữ hiện trên màn hình. Tùy thành phần, nó còn bao gồm tên có thể tiếp cận của nút, văn bản thay thế cho hình ảnh, tiêu đề có cấu trúc và thông tin trạng thái được công nghệ hỗ trợ nhận biết.

| Khái niệm | Câu hỏi trọng tâm | Ví dụ |
|---|---|---|
| UX Writing | Nên nói gì để hỗ trợ tác vụ? | Nút ghi “Tạo tài khoản”. |
| Accessible UX Writing | Những người có phương thức tương tác khác nhau có nhận và hiểu được nội dung không? | Nút có tên rõ ràng, trình đọc màn hình cũng nhận được tên đó. |
| Usability | Người dùng có đạt mục tiêu hiệu quả, ít khó khăn không? | Hoàn thành đăng ký mà không phải thử lại nhiều lần. |
| Plain language | Câu chữ có phù hợp khả năng đọc và vốn từ của đối tượng không? | “Nhập lại mật khẩu” thay vì thuật ngữ xác thực phức tạp. |

Các khái niệm có liên quan nhưng không đồng nhất. Một giao diện dễ dùng với nhóm thử nghiệm nhỏ chưa chắc đã dễ tiếp cận với người khuyết tật; câu chữ đơn giản cũng không khắc phục được nút không có tên hoặc không thể thao tác bằng bàn phím.

### 5.2. Vì sao câu chữ tạo ra hoặc loại bỏ rào cản?

Mỗi tác vụ số đòi hỏi người dùng trải qua một chuỗi bước: nhận ra thông tin, hiểu ý nghĩa, quyết định, thực hiện và nhận phản hồi. Khi một mắt xích bị thiếu, người dùng có thể chọn sai, bị mắc kẹt hoặc bỏ cuộc.

```mermaid
flowchart TD
    A["Mục tiêu của người dùng"] --> B["Tiếp nhận thông tin"]
    B --> C["Hiểu ý nghĩa và yêu cầu"]
    C --> D["Chọn và thực hiện hành động"]
    D --> E{"Nhận được phản hồi rõ ràng?"}
    E -->|Có, thành công| F["Hoàn thành tác vụ"]
    E -->|Có, gặp lỗi| G["Hiểu lỗi và biết cách sửa"]
    G --> D
    E -->|Không| H["Bối rối, thử lại hoặc bỏ cuộc"]
    classDef step fill:#E0F2FE,stroke:#075985,color:#0C4A6E,stroke-width:1.5px;
    classDef success fill:#DCFCE7,stroke:#166534,color:#14532D,stroke-width:1.5px;
    classDef barrier fill:#FEE2E2,stroke:#991B1B,color:#7F1D1D,stroke-width:1.5px;
    classDef decision fill:#FEF3C7,stroke:#92400E,color:#78350F,stroke-width:1.5px;
    class A,B,C,D,G step;
    class F success;
    class H barrier;
    class E decision;
```

**Cách đọc sơ đồ:** người dùng cần hiểu thông tin trước khi quyết định. Nếu thao tác thất bại, thông báo rõ ràng giúp họ quay lại sửa lỗi; phản hồi mơ hồ có thể làm gián đoạn toàn bộ tác vụ.

### 5.3. Ai cần nội dung dễ tiếp cận?

Không nên thiết kế dựa trên giả định rằng tất cả người dùng đều nhìn rõ, đọc nhanh, quen thuật ngữ chuyên môn và sử dụng chuột. Nhu cầu tiếp cận khác nhau giữa từng cá nhân, đồng thời có thể thay đổi theo thời gian hoặc môi trường.

| Hoàn cảnh hoặc nhu cầu | Rào cản có thể gặp | Giải pháp nội dung |
|---|---|---|
| Người mù sử dụng screen reader | Nút biểu tượng không có tên; liên kết mơ hồ | Tên nút có ý nghĩa, liên kết mô tả đích đến. |
| Người có thị lực kém | Hướng dẫn dựa vào vị trí hoặc màu sắc | Gọi tên thành phần cần thao tác. |
| Người gặp khó khăn khi đọc hoặc ghi nhớ | Câu dài, nhiều yêu cầu dồn vào một đoạn | Chia nhỏ thông tin, dùng từ quen thuộc. |
| Người tạm thời bị hạn chế khả năng tương tác | Khó thực hiện lại các bước nhập dài | Hướng dẫn trước, thông báo lỗi cụ thể. |
| Người đang vội hoặc mất tập trung | Bỏ sót điều kiện quan trọng | Đưa thông tin thiết yếu tới vị trí cần dùng. |
| Người chưa thành thạo ngôn ngữ giao diện | Thành ngữ, chữ viết tắt, tiếng lóng | Dùng từ trực tiếp, giải thích thuật ngữ khi cần. |

```mermaid
flowchart TB
    U["Nhu cầu tiếp cận đa dạng"] --> P["Lâu dài"]
    U --> T["Tạm thời"]
    U --> S["Theo tình huống"]
    P --> P1["Người dùng trình đọc màn hình"]
    T --> T1["Người đang hồi phục sau chấn thương"]
    S --> S1["Người dùng điện thoại khi đang vội"]
    P1 --> R["Thông tin rõ ràng và nhiều cách tiếp nhận"]
    T1 --> R
    S1 --> R
    classDef root fill:#1E3A8A,stroke:#172554,color:#FFFFFF;
    classDef group fill:#E0E7FF,stroke:#4338CA,color:#312E81;
    classDef example fill:#F8FAFC,stroke:#64748B,color:#0F172A;
    classDef result fill:#CCFBF1,stroke:#0F766E,color:#134E4A;
    class U root;
    class P,T,S group;
    class P1,T1,S1 example;
    class R result;
```

Ba nhóm trên là những hoàn cảnh minh họa, không phải cách phân loại cứng nhắc con người. Cùng một giải pháp có thể hỗ trợ nhiều nhóm, nhưng lợi ích với người không khuyết tật không thay thế mục tiêu bảo đảm quyền tiếp cận của người khuyết tật.

Đọc thêm: [W3C/WAI – Diverse Abilities and Barriers](https://www.w3.org/WAI/people-use-web/abilities-barriers/).

### 5.4. Quy mô của vấn đề

Báo cáo toàn cầu của WHO năm 2022 ước tính khoảng **1,3 tỷ người**, tương đương **16% dân số thế giới**, sống với tình trạng khuyết tật đáng kể.

```mermaid
pie showData
    title Ước tính tỷ lệ dân số toàn cầu theo WHO (2022, %)
    "Có tình trạng khuyết tật đáng kể" : 16
    "Phần dân số còn lại" : 84
```

| Nhóm | Tỷ lệ ước tính |
|---|---:|
| Có tình trạng khuyết tật đáng kể | 16% |
| Phần dân số còn lại | 84% |

**Ý nghĩa:** Accessibility không phải yêu cầu dành cho một nhóm cực nhỏ. Tuy nhiên, 16% không phải tỷ lệ người sử dụng screen reader, không phải tỷ lệ khách hàng sẽ rời ứng dụng, và cũng không phải giới hạn tối đa của nhóm được hưởng lợi từ thiết kế dễ tiếp cận.

Nguồn số liệu: [WHO – Global report on health equity for persons with disabilities (2022)](https://www.who.int/publications/i/item/9789240063600). Biểu đồ tự dựng bằng Mermaid; 84% được tính bằng 100% trừ 16%.

### 5.5. Sáu nguyên tắc viết nội dung dễ tiếp cận

| Nguyên tắc | Cách thực hiện | Tránh |
|---|---|---|
| Rõ ràng | Nêu đúng đối tượng và hành động | “Xử lý tiếp” khi không rõ xử lý gì |
| Dễ hiểu | Dùng từ phù hợp đối tượng, giải thích thuật ngữ | “Token authentication failed” |
| Có cấu trúc | Tiêu đề có ý nghĩa, chia nội dung hợp lý | Dồn nhiều ý vào một khối chữ |
| Cụ thể | Nêu yêu cầu đầu vào và cách khắc phục | “Dữ liệu không hợp lệ” |
| Nhất quán | Gọi cùng một chức năng bằng cùng một tên | Đổi “Giỏ hàng” thành “Túi đồ” tùy màn hình |
| Không phụ thuộc một tín hiệu | Gọi tên nút hoặc trường, bổ sung văn bản | “Bấm nút màu xanh ở bên phải” |

> [!TIP] Ngắn gọn không đồng nghĩa với dễ tiếp cận
> “Lỗi” chỉ có một từ nhưng gần như không giúp người dùng sửa gì. “Nhập email theo dạng ten@example.com” dài hơn nhưng hữu ích trong trường hợp người dùng nhập sai định dạng.

Tham khảo: [W3C/WAI – Clear and Understandable Content](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o3-clear-content/).

## 6. Giải thích chi tiết

### 6.1. Nhãn, nút và liên kết

**Nhãn (label)** cho người dùng biết dữ liệu cần nhập. **Nút (button)** biểu thị hành động, còn **liên kết (link)** thường đưa người dùng đến nội dung hoặc địa điểm khác. Tên của chúng cần phản ánh chức năng thực tế.

| Thành phần | Khó tiếp cận | Cải thiện |
|---|---|---|
| Nhãn | Chỉ có placeholder “Email” | Nhãn “Email” luôn hiển thị. |
| Nút | OK | Lưu thay đổi (nếu thực sự là thao tác lưu). |
| Liên kết | Xem tại đây | Xem hướng dẫn tạo tài khoản. |
| Nút xóa | Có | Xóa tài khoản (khi xác nhận đúng hành động này). |
| Biểu tượng kính lúp | Không có tên | Tên có thể tiếp cận “Tìm kiếm”. |

Khi nhãn hiển thị là “Tạo tài khoản”, tên mà công nghệ hỗ trợ nhận được cũng cần chứa chính cụm từ đó. Điều này có ích khi điều khiển giao diện bằng giọng nói hoặc sử dụng trình đọc màn hình.

### 6.2. Tiêu đề và cấu trúc thông tin

Một trang có thể trông đẹp nhưng vẫn khó tìm thông tin nếu tiêu đề chỉ được tạo bằng cách tăng cỡ chữ hoặc in đậm. Tiêu đề cần có ngữ nghĩa phù hợp trong mã nguồn để công nghệ hỗ trợ nhận biết được cấu trúc.

![Trang minh họa của W3C: văn bản có tiêu đề chính nhưng các đoạn bên dưới thiếu tiêu đề phân chia nội dung](https://www.w3.org/WAI/content-images/tips/headings-poor.png "Ví dụ nội dung thiếu cấu trúc tiêu đề – W3C/WAI")

*Nguồn ảnh: [W3C/WAI – Writing for Web Accessibility](https://www.w3.org/WAI/tips/writing/#use-headings-to-convey-meaning-and-structure), ảnh nguyên bản. © W3C; [điều kiện sử dụng tài liệu WAI](https://www.w3.org/WAI/about/using-wai-material/).*

Ví dụ trên khó quét nhanh vì không có các tiêu đề phụ để định hướng. Một cấu trúc trang rõ ràng có thể được tổ chức như sau:

```mermaid
flowchart TD
    H1["H1: Tạo tài khoản"] --> H2A["H2: Thông tin đăng nhập"]
    H1 --> H2B["H2: Điều khoản sử dụng"]
    H2A --> H3A["H3: Email"]
    H2A --> H3B["H3: Mật khẩu"]
    classDef main fill:#1E3A8A,stroke:#172554,color:#FFFFFF;
    classDef sub fill:#DBEAFE,stroke:#1D4ED8,color:#1E3A8A;
    classDef leaf fill:#F1F5F9,stroke:#64748B,color:#0F172A;
    class H1 main;
    class H2A,H2B sub;
    class H3A,H3B leaf;
```

Sơ đồ minh họa cấp tiêu đề của một trang hướng dẫn đăng ký. Trong biểu mẫu thực tế, email và mật khẩu thường là nhãn trường nhập, không nhất thiết phải trở thành heading; chỉ dùng H3 nếu chúng thật sự là các phần nội dung.

### 6.3. Văn bản thay thế cho hình ảnh (alt text)

Alt text cần truyền đạt mục đích hoặc thông tin quan trọng của hình ảnh trong ngữ cảnh sử dụng, thay vì liệt kê máy móc mọi thứ nhìn thấy.

![Dây sạc nối từ củ sạc trên ổ điện đến cổng ở cạnh dưới điện thoại](https://www.w3.org/WAI/content-images/tips/phone_charging.png "Ví dụ hình hướng dẫn sạc điện thoại – W3C/WAI")

*Nguồn ảnh: [W3C/WAI – Writing for Web Accessibility](https://www.w3.org/WAI/tips/writing/#write-meaningful-text-alternatives-for-images), ảnh nguyên bản. © W3C.*

Trong một hướng dẫn sạc, alt text “Điện thoại” không truyền đạt được vị trí cắm dây. Cách viết hữu ích hơn là “Cắm dây sạc vào cổng ở cạnh dưới điện thoại”. Nếu ảnh chỉ trang trí, dùng `alt=""` trong HTML để công nghệ hỗ trợ có thể bỏ qua ảnh đó. Với biểu đồ phức tạp, nên bổ sung bảng hoặc mô tả dữ liệu bằng văn bản.

```mermaid
flowchart TD
    A{"Ảnh có truyền đạt thông tin hoặc chức năng?"}
    A -->|Không, chỉ trang trí| B["Alt rỗng"]
    A -->|Có| C{"Ảnh là thành phần tương tác?"}
    C -->|Có| D["Mô tả hành động hoặc đích đến"]
    C -->|Không| E{"Thông tin có phức tạp không?"}
    E -->|Không| F["Alt ngắn, đúng ngữ cảnh"]
    E -->|Có| G["Alt tóm tắt và mô tả hoặc bảng dữ liệu"]
    classDef decision fill:#FEF3C7,stroke:#92400E,color:#78350F;
    classDef action fill:#E0F2FE,stroke:#075985,color:#0C4A6E;
    class A,C,E decision;
    class B,D,F,G action;
```

Đây là sơ đồ rút gọn: cần xem xét thông tin đã có trong văn bản lân cận để tránh lặp lại, và trường hợp ảnh chứa chữ. Xem cây quyết định đầy đủ tại [W3C/WAI – An alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/).

### 6.4. Hướng dẫn, lỗi và phản hồi hệ thống

Một thông báo có ích cần cung cấp đủ thông tin mà hệ thống thực sự biết: vấn đề là gì, xảy ra ở đâu, và cách tiếp tục nếu có thể đưa ra hướng dẫn chính xác.

| Tình huống | Câu chữ chưa tốt | Câu chữ đề xuất |
|---|---|---|
| Email trống | Trường bắt buộc | Nhập email của bạn. |
| Email sai định dạng | Invalid input | Nhập email theo dạng ten@example.com. |
| Mật khẩu quá ngắn | Lỗi mật khẩu | Mật khẩu cần ít nhất 8 ký tự. |
| Đang gửi | Chờ... | Đang tạo tài khoản… |
| Lỗi kết nối | Error 500 | Chưa thể tạo tài khoản. Hãy thử lại sau. |
| Hoàn thành | OK | Đã tạo tài khoản thành công. |

Ví dụ quy tắc 8 ký tự là giả định của sản phẩm thực hành, không phải yêu cầu chung của WCAG. Không đưa ra nguyên nhân hay hứa hẹn dữ liệu đã được lưu nếu hệ thống chưa xác nhận.

Tham khảo [GOV.UK Design System – Error message](https://design-system.service.gov.uk/components/error-message/) để xem ví dụ giao diện đang chạy và cách triển khai thông báo lỗi.

### 6.5. Mối liên hệ với WCAG 2.2

**WCAG (Web Content Accessibility Guidelines)** là bộ hướng dẫn khả năng tiếp cận nội dung web. Bốn nguyên tắc nền tảng gọi tắt là POUR: Perceivable, Operable, Understandable, Robust.

```mermaid
flowchart TB
    W["WCAG 2.2 — POUR"] --> P["Perceivable: Tiếp nhận được"]
    W --> O["Operable: Thao tác được"]
    W --> U["Understandable: Hiểu được"]
    W --> R["Robust: Tương thích vững chắc"]
    P --> A["Alt text và thông tin không chỉ dựa vào màu"]
    O --> B["Liên kết, tiêu đề và tên nút rõ ràng"]
    U --> C["Hướng dẫn nhập và thông báo lỗi"]
    R --> D["Tên, vai trò, trạng thái có thể nhận biết"]
    classDef root fill:#1E3A8A,stroke:#172554,color:#FFFFFF;
    classDef group fill:#E0F2FE,stroke:#0369A1,color:#0C4A6E;
    classDef example fill:#F8FAFC,stroke:#64748B,color:#0F172A;
    class W root;
    class P,O,U,R group;
    class A,B,C,D example;
```

Sơ đồ cho thấy UX Writer có thể đóng góp vào cả bốn nguyên tắc, không chỉ Understandable. Một số tiêu chí liên quan trực tiếp:

| Tiêu chí WCAG 2.2 | Mức | Ý nghĩa thực hành |
|---|---|---|
| [1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) | A | Có phương án văn bản tương đương phù hợp cho nội dung phi văn bản, theo các ngoại lệ của tiêu chí. |
| [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) | A | Cấu trúc và quan hệ thông tin được biểu diễn bằng ngữ nghĩa hoặc văn bản. |
| [1.3.3 Sensory Characteristics](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html) | A | Hướng dẫn không chỉ dựa vào hình dạng, vị trí hoặc đặc điểm cảm giác. |
| [1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | A | Không dùng màu làm phương tiện duy nhất truyền tải thông tin. |
| [2.4.4 Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) | A | Mục đích liên kết xác định được từ nội dung liên kết hoặc ngữ cảnh có thể xác định bằng chương trình, trừ ngoại lệ của tiêu chí. |
| [2.4.6 Headings and Labels](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html) | AA | Tiêu đề và nhãn mô tả chủ đề hoặc mục đích. |
| [2.5.3 Label in Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) | A | Tên có thể tiếp cận chứa chữ trong nhãn hiển thị đối với thành phần thuộc phạm vi tiêu chí. |
| [3.3.1 Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) | A | Khi tự động phát hiện lỗi nhập liệu, chỉ ra mục bị lỗi và mô tả lỗi bằng chữ. |
| [3.3.2 Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) | A | Có nhãn hoặc hướng dẫn khi yêu cầu người dùng nhập thông tin. |
| [3.3.3 Error Suggestion](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) | AA | Đề xuất sửa lỗi nếu hệ thống biết cách sửa, trừ khi gây ảnh hưởng bảo mật hoặc mục đích nội dung. |
| [4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | AA | Thông điệp trạng thái trong nội dung markup được xác định bằng vai trò hoặc thuộc tính để công nghệ hỗ trợ nhận mà không cần chuyển focus. |

> [!WARNING] Phạm vi của WCAG
> Không phải mọi lời khuyên về plain language đều là một yêu cầu mức AA. Ví dụ, tiêu chí 3.1.5 Reading Level thuộc mức AAA. Các bảng trên là bản diễn giải nhập môn, không thay cho việc đọc tiêu chí đầy đủ. Viết tốt không tự bảo đảm tuân thủ WCAG; còn cần kiểm tra code, bàn phím, focus, tương phản, bố cục, kích thước vùng chạm và các yêu cầu có liên quan.

### 6.6. Vì sao điều này có giá trị đối với sản phẩm?

- **Người dùng:** giảm sự phụ thuộc vào người khác và tăng khả năng tự thực hiện tác vụ.
- **Sản phẩm:** nội dung rõ ràng có thể giảm lỗi nhập và bỏ dở tác vụ; mức cải thiện cần được đo, không thể mặc định.
- **Đội phát triển:** thiết kế nội dung ngay từ đầu giúp xác định các trạng thái cần triển khai và giảm nguy cơ phải sửa lại sau khi sản phẩm hoàn thành.

```mermaid
flowchart LR
    A["Nội dung rõ ràng"] --> B["Hiểu yêu cầu"]
    B --> C["Ít nhầm lẫn hơn"]
    C --> D["Có cơ hội hoàn thành tác vụ tốt hơn"]
    D --> E["Đo lường và kiểm chứng"]
    E -. Điều chỉnh .-> A
```

Đây là chuỗi giả thuyết thiết kế, không phải bằng chứng cho một mức tăng chuyển đổi cố định.

## 7. Ví dụ minh họa

### 7.1. Bài toán: cải thiện màn hình đăng ký

**Ngữ cảnh:** Ứng dụng yêu cầu email và mật khẩu tối thiểu 8 ký tự. Người dùng có thể thao tác trên điện thoại, máy tính hoặc trình đọc màn hình. Họ cần biết yêu cầu trước khi gửi và có thể sửa lỗi nếu nhập thiếu.

| Trước khi cải thiện | Sau khi cải thiện |
|---|---|
| Tiêu đề: Bắt đầu | Tiêu đề: Tạo tài khoản |
| Placeholder: Email | Nhãn: Email |
| Placeholder: Password | Nhãn: Mật khẩu; hướng dẫn: Ít nhất 8 ký tự |
| Nút: OK | Nút: Tạo tài khoản |
| Viền đỏ và chữ Error | Nhập email theo dạng ten@example.com (khi sai định dạng) |

```mermaid
flowchart TB
    subgraph BEFORE["A — Nội dung ban đầu"]
        direction TB
        A1["Bắt đầu"] --> A2["Email (placeholder)"]
        A2 --> A3["Password (placeholder)"]
        A3 --> A4["OK"]
        A4 --> A5["Error 422"]
    end
    subgraph AFTER["B — Nội dung cải thiện"]
        direction TB
        B1["Tạo tài khoản"] --> B2["Nhãn: Email"]
        B2 --> B3["Nhãn: Mật khẩu — ít nhất 8 ký tự"]
        B3 --> B4["Tạo tài khoản"]
        B4 --> B5["Lỗi: Nhập email theo dạng ten@example.com"]
    end
    classDef bad fill:#FFF1F2,stroke:#BE123C,color:#881337;
    classDef good fill:#F0FDFA,stroke:#0F766E,color:#134E4A;
    class A1,A2,A3,A4,A5 bad;
    class B1,B2,B3,B4,B5 good;
```

Sơ đồ là bản phác nội dung, không phải bố cục pixel của giao diện. Phương án B làm rõ mục tiêu, yêu cầu và cách sửa lỗi. Trong màn hình thật, lỗi email cần đặt cạnh trường email và được liên kết với trường đó.

### 7.2. Chuyển nội dung sang HTML có ngữ nghĩa

Ví dụ dưới đây minh họa trạng thái sau khi người dùng gửi email sai định dạng. Không phải một biểu mẫu đăng ký hoàn chỉnh.

```html
<label for="email">Email</label>
<p id="email-error">Lỗi: Nhập email theo dạng ten@example.com.</p>
<input id="email" name="email" type="email"
       value="an.example.com" required
       aria-invalid="true" aria-describedby="email-error">

<label for="password">Mật khẩu</label>
<p id="password-hint">Ít nhất 8 ký tự.</p>
<input id="password" name="password" type="password"
       minlength="8" required aria-describedby="password-hint">

<button type="submit">Tạo tài khoản</button>
```

- `label` liên kết với trường nhập thông qua `for` và `id`.
- `aria-describedby` liên kết thông tin bổ sung hoặc lỗi với trường tương ứng.
- `aria-invalid="true"` biểu thị trạng thái trường không hợp lệ; cần cập nhật khi trạng thái thay đổi.
- Tên nút đến từ chính văn bản hiển thị.

Để đưa vào sản phẩm, cần form, xử lý validation, quản lý focus hoặc thông báo động phù hợp, CSS và kiểm thử bằng công nghệ hỗ trợ. Ví dụ tĩnh này không tự thông báo lỗi mới xuất hiện và không chứng minh trang đã đạt WCAG.

### 7.3. Kiểm chứng bằng thử nghiệm nhỏ

Giả sử nhóm thiết kế so sánh hai phương án nội dung trên cùng một luồng đăng ký, giữ nguyên quy tắc nhập và chức năng. Các chỉ số nên gồm tỷ lệ hoàn thành độc lập, số người phải nhờ trợ giúp, số lần sửa lỗi và thời gian hoàn thành. Quan sát cả những người bỏ cuộc, không chỉ những người thành công.

$$
\text{Tỷ lệ hoàn thành} = \frac{\text{Số người hoàn thành độc lập}}{\text{Tổng số người được giao tác vụ}} \times 100\%
$$

**Dữ liệu mô phỏng để học cách phân tích — không phải kết quả nghiên cứu thực tế:**

| Chỉ số | A: ban đầu | B: cải thiện |
|---|---:|---:|
| Số người được giao tác vụ | 10 | 10 |
| Hoàn thành độc lập | 6 | 9 |
| Không hoàn thành độc lập | 4 | 1 |
| Tỷ lệ hoàn thành | 60% | 90% |

```mermaid
xychart-beta
    title "Tỷ lệ hoàn thành độc lập — dữ liệu mô phỏng"
    x-axis ["A: Ban đầu", "B: Cải thiện"]
    y-axis "Tỷ lệ (%)" 0 --> 100
    bar [60, 90]
```

Biểu đồ cho thấy trong ví dụ giả định, phương án B đạt 90% so với 60% của A, chênh lệch 30 điểm phần trăm. Không được diễn giải thành “Accessible UX Writing luôn tăng tỷ lệ hoàn thành 30%”.

> [!NOTE] Giới hạn kiểm chứng
> Mẫu 10 người mỗi nhóm quá nhỏ để khẳng định hiệu quả chung. Nếu nhóm B có nhiều người quen ứng dụng hơn hoặc đã thực hiện tác vụ ở nhóm A, kết quả có thể bị ảnh hưởng bởi kinh nghiệm trước đó. Cần nhóm tương đương, phân bổ phù hợp, nhiệm vụ nhất quán và người tham gia có nhu cầu tiếp cận đa dạng. Kết hợp kiểm thử người dùng với đánh giá WCAG.

Đọc thêm: [W3C/WAI – Involving Users in Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/involving-users/).

## 8. Thực hành

**Bài tự làm: cải thiện màn hình đặt lại mật khẩu.** Giao diện hiện có tiêu đề “Hỗ trợ”, trường chỉ có placeholder “User”, nút “OK” và thông báo “Request failed”. Sau khi gửi hợp lệ, hệ thống gửi hướng dẫn đặt lại mật khẩu nếu tài khoản tương ứng tồn tại.

- [ ] Mô tả người dùng, mục tiêu, thiết bị và một nhu cầu tiếp cận có thể gặp.
- [ ] Chỉ ra ít nhất ba điểm câu chữ tạo rào cản.
- [ ] Phác hai phương án nội dung, chọn một và giải thích lý do.
- [ ] Viết tiêu đề, nhãn email, nút, lỗi định dạng, lỗi hệ thống và phản hồi gửi yêu cầu thành công.
- [ ] Đọc thử nội dung theo thứ tự bằng lời nói, kiểm tra tên nút và hướng dẫn.
- [ ] Thử với người dùng và ghi lại vị trí họ vướng; kiểm tra thêm bàn phím, tương phản, vùng chạm khi có prototype.

<details>
<summary>Xem lời giải gợi ý sau khi đã tự làm</summary>

| Thành phần | Nội dung đề xuất |
|---|---|
| Tiêu đề | Đặt lại mật khẩu |
| Nhãn | Email |
| Hướng dẫn | Nhập email bạn đã dùng để đăng ký. |
| Nút | Gửi hướng dẫn đặt lại mật khẩu |
| Lỗi trống | Nhập email của bạn. |
| Lỗi định dạng | Nhập email theo dạng ten@example.com. |
| Lỗi hệ thống | Chưa thể gửi yêu cầu. Hãy thử lại sau. |
| Phản hồi | Nếu email này đã được đăng ký, bạn sẽ nhận được hướng dẫn đặt lại mật khẩu. |

Thông báo cuối không khẳng định một tài khoản có tồn tại hay không. Nếu dùng màn hình thực tế, cần kiểm tra hành vi phía máy chủ để tránh tiết lộ sự tồn tại của tài khoản qua những khác biệt khác trong phản hồi.

**Lý do:** nội dung mô tả chính xác tác vụ, cho biết dữ liệu đầu vào và hỗ trợ sửa lỗi. Nhãn phải luôn có thể nhận biết, lỗi phải gắn với đúng trường và phản hồi cần được thông báo cho công nghệ hỗ trợ theo cách phù hợp.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Hậu quả | Cách tránh |
|---|---|---|
| Ưu tiên câu chữ thật ngắn | Thiếu thông tin để quyết định | Giữ đủ yêu cầu thiết yếu. |
| Dùng thuật ngữ nội bộ | Người dùng không hiểu hệ thống muốn gì | Viết theo ngôn ngữ của người dùng. |
| Dựa duy nhất vào màu hoặc vị trí | Một số người không nhận được hướng dẫn | Gọi tên thành phần, thêm chữ mô tả. |
| Chỉ viết trạng thái thành công | Người dùng bị bỏ rơi khi gặp lỗi | Thiết kế nội dung cho lỗi, tải, rỗng và thử lại. |
| Placeholder thay label | Yêu cầu có thể biến mất khi nhập | Giữ nhãn rõ ràng, liên kết đúng trường. |
| Mô tả hình ảnh không đúng chức năng | Người dùng công nghệ hỗ trợ bỏ lỡ ý nghĩa | Viết alt text theo ngữ cảnh. |
| Chỉ kiểm tra tự động | Không phát hiện hết lỗi ngữ nghĩa và mức độ dễ hiểu | Kết hợp kiểm tra thủ công và người dùng. |
| Thay nhiều yếu tố cùng lúc rồi quy mọi cải thiện cho câu chữ | Không biết yếu tố nào tạo ra khác biệt | Kiểm soát biến và ghi lại thay đổi. |

## 10. Giải thích bằng lời của bạn

Không nhìn lại phần kiến thức, hãy viết 3–5 câu trả lời vào ghi chú cá nhân:

- Accessible UX Writing giải quyết vấn đề nào?
- Vì sao một nút có thể đẹp, dễ thấy nhưng vẫn khó tiếp cận?
- Khi nào một câu dài hơn lại tốt hơn một câu ngắn?
- Một ví dụ bạn từng gặp trong ứng dụng thực tế và cách sửa.
- Bạn sẽ kiểm tra cách sửa đó như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của Accessible UX Writing là gì?

A. Giảm mọi đoạn chữ xuống số từ ít nhất có thể.  
B. Giúp người dùng với các nhu cầu và phương thức tương tác khác nhau tiếp nhận, hiểu và sử dụng nội dung.  
C. Thay thế hoàn toàn công việc accessibility của lập trình viên.  
D. Chỉ cải thiện tỷ lệ chuyển đổi.

**Đáp án:** B. **Giải thích:** B bao quát khả năng tiếp cận và thực hiện tác vụ. A bỏ qua ý nghĩa, C nhầm phạm vi trách nhiệm, D thu hẹp mục tiêu thành chỉ số kinh doanh.

### Câu 2

Một nút mở trang hướng dẫn đặt lại mật khẩu nên có nội dung nào?

A. Xem hướng dẫn đặt lại mật khẩu.  
B. Bấm vào đây.  
C. Xem thêm.  
D. Tiếp tục.

**Đáp án:** A. **Giải thích:** A xác định đích đến và mục đích; B, C và D không cung cấp đủ thông tin khi đọc riêng.

### Câu 3

Ứng dụng biết mật khẩu người dùng nhập có 5 ký tự, trong khi yêu cầu tối thiểu 8 ký tự. Thông báo nào hữu ích nhất?

A. Có lỗi xảy ra.  
B. Mật khẩu không hợp lệ.  
C. Mật khẩu cần ít nhất 8 ký tự.  
D. Kiểm tra ô màu đỏ.

**Đáp án:** C. **Giải thích:** C nêu trường và yêu cầu sửa chính xác. A và B mơ hồ; D phụ thuộc vào màu và không cho biết điều kiện.

### Câu 4

Một hình chỉ có tác dụng trang trí, không bổ sung thông tin hoặc chức năng. Cách xử lý HTML phù hợp là gì?

A. Bỏ thuộc tính alt trong mọi trường hợp.  
B. Đặt alt thành tên tệp ảnh.  
C. Mô tả toàn bộ màu sắc và hình dạng.  
D. Dùng `alt=""`.

**Đáp án:** D. **Giải thích:** Alt rỗng giúp công nghệ hỗ trợ bỏ qua ảnh trang trí. B và C tạo nội dung không cần thiết; A có thể khiến tên tệp bị đọc.

### Câu 5

Nút có nhãn hiển thị “Tạo tài khoản” nhưng accessible name là “Submit”. Vấn đề nào đáng chú ý nhất?

A. Cả hai tên đều ngắn nên không có vấn đề.  
B. Tên có thể tiếp cận không chứa nhãn hiển thị, gây khó khăn cho tương tác bằng giọng nói.  
C. Chỉ cần đổi màu nút.  
D. Tên hiển thị phải luôn bằng tiếng Anh.

**Đáp án:** B. **Giải thích:** WCAG 2.5.3 yêu cầu tên chứa phần chữ của nhãn hiển thị đối với thành phần thuộc phạm vi tiêu chí. A, C, D không giải quyết sự không khớp.

### Câu 6

Cách nào kiểm chứng một thay đổi UX Writing đáng tin cậy hơn?

A. Chỉ hỏi người thiết kế thích phương án nào.  
B. So sánh hai nhóm có mức độ quen thuộc rất khác nhau và bỏ qua sự khác biệt.  
C. Giao tác vụ tương đương, kiểm soát yếu tố gây nhiễu và quan sát người dùng có nhu cầu tiếp cận đa dạng.  
D. Chỉ đếm số ký tự trong mỗi giao diện.

**Đáp án:** C. **Giải thích:** C kết hợp quan sát và kiểm soát điều kiện. A chủ quan, B có yếu tố gây nhiễu, D không đo khả năng hoàn thành nhiệm vụ.

### Câu 7

Trong ví dụ mô phỏng, tỷ lệ hoàn thành tăng từ 60% lên 90%. Chênh lệch tuyệt đối là bao nhiêu?

A. 30 điểm phần trăm.  
B. 50 điểm phần trăm.  
C. 90 điểm phần trăm.  
D. 3 điểm phần trăm.

**Đáp án:** A. **Giải thích:** 90% − 60% = 30 điểm phần trăm. 50% là mức tăng tương đối so với tỷ lệ ban đầu, không phải chênh lệch tuyệt đối.

### Câu 8

Điều nào sau đây là kết luận phù hợp từ số liệu WHO ước tính 16% dân số có tình trạng khuyết tật đáng kể?

A. 16% dân số sử dụng screen reader.  
B. Chỉ 16% dân số hưởng lợi từ accessibility.  
C. Mỗi ứng dụng sẽ mất đúng 16% khách hàng nếu không sửa nội dung.  
D. Khuyết tật có quy mô đáng kể trong dân số; số liệu không trực tiếp dự báo hành vi sử dụng một ứng dụng.

**Đáp án:** D. **Giải thích:** WHO đo quy mô khuyết tật, không đo tỷ lệ dùng công nghệ hỗ trợ, tỷ lệ chuyển đổi hay phạm vi hưởng lợi từ UX Writing.

### Câu 9

Phát biểu sau đúng hay sai: “Nội dung càng ngắn thì càng dễ tiếp cận trong mọi tình huống.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Câu quá ngắn có thể thiếu điều kiện, ngữ cảnh và hướng dẫn sửa lỗi. Mục tiêu là rõ ràng và đủ thông tin, không phải ít từ nhất.

### Câu 10

Phát biểu sau đúng hay sai: “Người không khuyết tật cũng có thể được hưởng lợi từ nội dung dễ tiếp cận.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Khi đang vội, mất tập trung hoặc chưa quen ngôn ngữ, nội dung rõ ràng vẫn giúp người dùng hiểu và thực hiện tác vụ.

### Câu 11

Phát biểu sau đúng hay sai: “Một công cụ kiểm tra tự động không báo lỗi đủ để chứng minh giao diện đã đạt toàn bộ WCAG.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Nhiều yêu cầu cần đánh giá thủ công và xem xét ngữ cảnh. Công cụ tự động không thể kiểm tra toàn bộ các tiêu chí hoặc mọi trải nghiệm người dùng.

### Câu 12

Phát biểu sau đúng hay sai: “Thông báo lỗi nên cung cấp cách sửa nếu hệ thống biết cách sửa và việc cung cấp không gây ảnh hưởng bảo mật hoặc mục đích nội dung.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Đây là tinh thần tiêu chí WCAG 3.3.3, đồng thời giúp người dùng phục hồi thay vì phải đoán.

## 12. Luyện thêm

```quiz
title: Luyện tập vận dụng Accessible UX Writing
questions:
  - type: matching
    prompt: "Ghép mỗi thành phần với mục đích chính"
    pairs:
      - { left: "Label", right: "Cho biết trường yêu cầu dữ liệu gì" }
      - { left: "Alt text", right: "Truyền đạt thông tin hoặc chức năng của ảnh" }
      - { left: "Error message", right: "Mô tả lỗi và hỗ trợ khắc phục" }
      - { left: "Status message", right: "Thông báo trạng thái hoặc kết quả" }
  - type: ordering
    prompt: "Sắp xếp quy trình cải thiện nội dung giao diện"
    items: ["Xác định người dùng và mục tiêu", "Nhận diện rào cản", "Viết phương án thay thế", "Kiểm thử với người dùng", "Điều chỉnh theo kết quả"]
  - type: fill_blank
    prompt: "Tỷ lệ hoàn thành 9 trên 10 người tương ứng ___ phần trăm."
    blanks: [["90", "90%"]]
    explanation: "9 chia 10 nhân 100 bằng 90 phần trăm."
    difficulty: easy
  - type: single
    prompt: "Đoạn HTML đang sử dụng thuộc tính nào để liên kết thông báo lỗi với trường nhập?"
    code: '<input id="email" aria-describedby="email-error" aria-invalid="true">'
    codeLanguage: html
    options:
      - { id: A, text: "id" }
      - { id: B, text: "aria-invalid" }
      - { id: C, text: "aria-describedby" }
      - { id: D, text: "type" }
    answer: C
    explanation: "aria-describedby tham chiếu ID của phần mô tả; aria-invalid biểu thị trạng thái không hợp lệ."
```

## 13. Tóm tắt kiến thức

| Câu hỏi | Kiến thức cần nhớ |
|---|---|
| Vì sao cần? | Câu chữ có thể tạo hoặc loại bỏ rào cản trong quá trình thực hiện tác vụ. |
| Ai cần? | Đặc biệt là người khuyết tật, đồng thời còn hỗ trợ người gặp hạn chế tạm thời hoặc theo tình huống. |
| Viết thế nào? | Rõ mục đích, đủ hướng dẫn, có cấu trúc, nhất quán và không dựa duy nhất vào màu hoặc vị trí. |
| Khi có lỗi? | Nêu lỗi bằng chữ, chỉ ra nơi cần sửa và cách tiếp tục khi có thể. |
| Kiểm chứng ra sao? | Kết hợp đánh giá tiêu chí WCAG, kiểm thử công nghệ hỗ trợ và quan sát người dùng. |

> [!SUMMARY] Ghi nhớ
> Câu chữ dễ tiếp cận không phải câu chữ ngắn nhất. Đó là câu chữ truyền đạt đúng thông tin cần thiết, vào đúng thời điểm, bằng cách người dùng có thể tiếp nhận và sử dụng được.

## 14. Tài liệu tham khảo

1. [W3C/WAI – Writing for Web Accessibility](https://www.w3.org/WAI/tips/writing/) — hướng dẫn viết tiêu đề, liên kết, alt text, hướng dẫn và nội dung dễ hiểu; nguồn hai ảnh minh họa trong bài.
2. [WCAG 2.2 – W3C Recommendation](https://www.w3.org/TR/WCAG22/) — tiêu chuẩn và mức độ A, AA, AAA.
3. [W3C/WAI – Diverse Abilities and Barriers](https://www.w3.org/WAI/people-use-web/abilities-barriers/) — khả năng và hoàn cảnh tương tác khác nhau.
4. [W3C/WAI – Clear and Understandable Content](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o3-clear-content/) — hướng dẫn bổ trợ về khả năng hiểu nội dung.
5. [W3C/WAI – Images Tutorial](https://www.w3.org/WAI/tutorials/images/) — văn bản thay thế theo loại hình ảnh.
6. [GOV.UK – Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces) — viết microcopy thực tế cho dịch vụ số.
7. [GOV.UK Design System – Error message](https://design-system.service.gov.uk/components/error-message/) — mẫu lỗi nhập liệu và code tương ứng.
8. [WHO – Global report on health equity for persons with disabilities](https://www.who.int/publications/i/item/9789240063600) — báo cáo năm 2022, nguồn số liệu biểu đồ tròn.
9. [W3C/WAI – Involving Users in Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/involving-users/) — cách kết hợp đánh giá khả năng tiếp cận và người dùng.
10. [W3C/WAI – Understandable Content](https://www.w3.org/WAI/perspective-videos/understandable/) — video ngắn minh họa lợi ích của nội dung dễ hiểu.
11. [Mermaid – XY Chart](https://mermaid.js.org/syntax/xyChart.html) — cú pháp biểu đồ cột và đường.

> [!NOTE] Hiển thị tài liệu
> Tất cả sơ đồ, biểu đồ và câu hỏi được lưu trong cùng file Markdown. Ảnh minh họa sử dụng URL từ W3C và cần kết nối mạng; các đoạn văn và bảng kèm theo giữ ý nghĩa bài học ngay cả khi ảnh không tải. Biểu đồ `xychart-beta` cần phiên bản Mermaid hỗ trợ XY chart; nếu CourseFlow không hỗ trợ, bảng số liệu ngay phía trên cung cấp thông tin tương đương. Chưa kiểm thử trực tiếp trên phiên bản CourseFlow đang chạy của bạn. Không tạo liên kết tương đối đến bài tiếp theo khi chưa có tên tệp chính xác.
