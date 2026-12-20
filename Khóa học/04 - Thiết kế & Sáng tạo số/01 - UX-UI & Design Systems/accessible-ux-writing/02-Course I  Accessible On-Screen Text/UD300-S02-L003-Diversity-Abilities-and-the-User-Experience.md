---
id: accessible-ux-writing--003-diversity-abilities-and-user-experience
title: "Diversity, Abilities, and the User Experience — Đa dạng khả năng và trải nghiệm người dùng"
description: "Nhận diện rào cản tiếp cận, viết nội dung giao diện bao hàm và kiểm chứng bằng nhiệm vụ thực tế."
order: 3
difficulty: beginner
language: vi
tags: [ux-writing, accessibility, inclusive-design, wcag, user-research]
objectives:
  - Phân biệt khả năng, bối cảnh và rào cản tiếp cận.
  - Viết thông báo lỗi rõ ràng, có hướng khắc phục và không đổ lỗi.
  - Kiểm tra nội dung giao diện bằng công nghệ hỗ trợ và nhiệm vụ thực tế.
assessment: true
---

# Diversity, Abilities, and the User Experience

**Khóa học:** [Accessible UX Writing](https://www.udemy.com/course/accessible-ux-writing)  
**Module 02:** Course I: Accessible On-Screen Text  
**Bài 003** · VIDEO_LECTURE · Thời lượng video theo metadata: 6 phút

> [!SUMMARY] Tóm tắt bài học
> Người dùng không có cùng khả năng nhìn, nghe, đọc, ghi nhớ hay thao tác. UX Writing dễ tiếp cận giúp họ hiểu thông tin và hoàn thành nhiệm vụ bằng cách giảm những rào cản do nội dung và giao diện tạo ra.

> [!NOTE] Phạm vi
> Bài học bổ trợ tự biên soạn bằng tiếng Việt, phát triển từ đề cương và nội dung học tập đã cho, kết hợp tài liệu W3C và Microsoft. Không phải bản chép lời video Udemy. Các ví dụ và bài tập dưới đây là tình huống minh họa tự xây dựng.

## 1. Tổng quan

Hãy hình dung một biểu mẫu đăng ký báo lỗi bằng cách đổi viền ô nhập thành màu đỏ. Người thiết kế có thể nhận ra ngay ô nào sai, nhưng người không phân biệt được màu đó, người sử dụng trình đọc màn hình hoặc người đang nhìn điện thoại dưới ánh nắng có thể không biết điều gì vừa xảy ra.

Nếu biểu mẫu bổ sung câu “Email chưa đúng định dạng. Nhập email theo mẫu ten@example.com”, người dùng có thể xác định vấn đề và biết bước tiếp theo. Tuy nhiên, câu chữ tốt chỉ thực sự phát huy tác dụng khi được trình bày rõ ràng và công nghệ hỗ trợ có thể tiếp cận thông tin đó.

Bài học này đặt nền tảng cho Accessible On-Screen Text: xem xét sự khác biệt giữa người dùng trước khi chọn từ ngữ, cấu trúc, thông báo và cách phản hồi của giao diện.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Giải thích mối quan hệ giữa đa dạng khả năng, bối cảnh sử dụng và rào cản tiếp cận.
- [ ] Phân biệt hạn chế lâu dài, tạm thời và theo tình huống; nhận diện ít nhất năm nhóm nhu cầu.
- [ ] Viết hai phiên bản thông báo lỗi và giải thích vì sao một phiên bản phù hợp hơn.
- [ ] Kiểm tra một luồng nhỏ với bàn phím, trình đọc màn hình, độ tương phản và các trạng thái bất thường.
- [ ] Xác định ít nhất hai nguyên nhân khiến kết luận từ kiểm thử không đáng tin cậy.

## 3. Kiến thức cần chuẩn bị

Không yêu cầu biết lập trình. Cần nắm ba khái niệm cơ bản:

| Thuật ngữ | Ý nghĩa |
|---|---|
| UX (User Experience) | Trải nghiệm của người dùng khi tương tác với sản phẩm. |
| UX Writing | Viết nội dung hướng dẫn, nhãn, nút, thông báo và các đoạn chữ phục vụ tương tác. |
| Microcopy | Các đoạn chữ ngắn trong giao diện, chẳng hạn nhãn trường nhập hoặc thông báo lỗi. |

## 4. Thử đoán trước

Trước khi đọc tiếp, hãy tự trả lời:

1. Một người có thị lực tốt có bao giờ gặp khó khăn khi đọc giao diện không?
2. Nếu tất cả các ô lỗi đều có viền đỏ, người dùng trình đọc màn hình sẽ biết ô nào cần sửa bằng cách nào?
3. Hai người cùng có một dạng khuyết tật có nhất thiết sử dụng cùng một công nghệ hỗ trợ không?
4. Nếu năm đồng nghiệp đều hoàn thành biểu mẫu, có thể kết luận biểu mẫu dễ tiếp cận với tất cả mọi người không?

## 5. Kiến thức cốt lõi

### 5.1. Không tồn tại một kiểu người dùng duy nhất

**Diversity** (sự đa dạng) bao gồm khác biệt về khả năng, ngôn ngữ, tuổi tác, kinh nghiệm, kiến thức, thiết bị và hoàn cảnh. **Abilities** là những khả năng mà con người sử dụng để tiếp nhận, xử lý và tương tác với thông tin. Những khả năng này không đồng nhất giữa các cá nhân và có thể thay đổi theo thời gian.

**Accessibility** (khả năng tiếp cận) hướng tới việc người khuyết tật có thể sử dụng sản phẩm số một cách bình đẳng. **Usability** (tính dễ sử dụng) xem xét mức độ hiệu quả, thuận tiện và hài lòng khi hoàn thành nhiệm vụ. **Inclusive Design** (thiết kế bao hàm) là cách làm chủ động nhận diện sự loại trừ và đưa nhiều góc nhìn vào quá trình thiết kế. Ba khái niệm liên quan chặt chẽ nhưng không thể thay thế cho nhau.

![Minh họa trình phát video có nút phụ đề, liên kết bản chép lời và phiên bản mô tả âm thanh](https://www.w3.org/WAI/content-images/tips/example_media_player.png "Các cách tiếp cận nội dung video — W3C WAI")

*Hình 1. Cùng một nội dung video có nhiều phương thức tiếp cận. Nguồn: [W3C — Designing for Web Accessibility](https://www.w3.org/WAI/tips/designing/#include-image-and-media-alternatives-in-your-design).*

### 5.2. Rào cản hình thành ở đâu?

Một khó khăn không chỉ phụ thuộc vào khả năng của cá nhân mà còn vào yêu cầu của giao diện. Ví dụ, khi nút chỉ có biểu tượng không tên, người dùng trình đọc màn hình thiếu thông tin về chức năng của nút. Thêm tên có ý nghĩa và triển khai đúng ngữ nghĩa có thể loại bỏ rào cản đó.

```mermaid
flowchart TD
    A["Người dùng có mục tiêu"] --> D{"Giao diện đáp ứng nhu cầu?"}
    B["Khả năng và công cụ hỗ trợ"] --> D
    C["Thiết bị và bối cảnh"] --> D
    D -->|Có| E["Hiểu thông tin và hoàn thành tác vụ"]
    D -->|Không| F["Gặp rào cản tiếp cận"]
    F --> G["Điều chỉnh nội dung và tương tác"]
    G --> H["Kiểm thử lại với người dùng"]
    H --> D
    classDef input fill:#e0f2fe,stroke:#0369a1,color:#0c4a6e;
    classDef decision fill:#fef3c7,stroke:#92400e,color:#78350f;
    classDef success fill:#dcfce7,stroke:#166534,color:#14532d;
    classDef barrier fill:#fee2e2,stroke:#b91c1c,color:#7f1d1d;
    class A,B,C,G,H input;
    class D decision;
    class E success;
    class F barrier;
```

*Sơ đồ 1. Mục tiêu, khả năng và hoàn cảnh quyết định nhu cầu. Khi giao diện không đáp ứng nhu cầu, nhóm thiết kế phải sửa và kiểm chứng lại.*

### 5.3. Năm nhóm khả năng cần xem xét

Các nhóm sau là điểm khởi đầu để nhận diện nhu cầu, không phải khuôn mẫu gán cho mọi cá nhân. Một người có thể có nhiều nhu cầu cùng lúc.

| Nhóm | Rào cản minh họa | Hướng cải thiện UX Writing / giao diện |
|---|---|---|
| Thị giác (Visual) | Không thấy chữ nhỏ, màu trạng thái hoặc biểu tượng | Nhãn rõ, alt text phù hợp, không chỉ dùng màu, độ tương phản đủ |
| Thính giác (Auditory) | Không nghe được cảnh báo hoặc lời thoại | Thông báo dạng chữ, phụ đề, bản chép lời |
| Vận động (Physical) | Khó dùng chuột, chạm nút nhỏ hoặc kéo thả | Nhãn hành động rõ, điều khiển bằng bàn phím, vùng bấm phù hợp |
| Nhận thức và học tập (Cognitive and learning) | Khó hiểu thuật ngữ, câu dài, hướng dẫn nhiều bước | Câu ngắn, từ quen thuộc, chia bước, tên gọi nhất quán |
| Lời nói (Speech) | Không thể sử dụng lệnh thoại trong một số trường hợp | Cho phép nhập bằng chữ hoặc phương thức thay thế |

Ngoài ra cần cân nhắc khả năng đọc ngôn ngữ, mức độ quen công nghệ và sự thay đổi khả năng do tuổi tác. Không nên suy đoán người dùng cần hỗ trợ gì chỉ dựa vào một nhãn chẩn đoán.

Đọc thêm: [W3C — Diverse Abilities and Barriers](https://www.w3.org/WAI/people-use-web/abilities-barriers/) và [Stories of Web Users](https://www.w3.org/WAI/people-use-web/user-stories/).

### 5.4. Persona Spectrum: lâu dài, tạm thời và theo tình huống

Microsoft Inclusive Design khuyến khích nhận diện những nhu cầu liên quan trong các hoàn cảnh khác nhau. Ba nhóm dưới đây không có nghĩa mức độ khó khăn hay trải nghiệm của các cá nhân là tương đương.

| Khả năng | Lâu dài (Permanent) | Tạm thời (Temporary) | Theo tình huống (Situational) |
|---|---|---|---|
| Nhìn | Thị lực thấp | Mắt đang hồi phục sau phẫu thuật | Màn hình bị ánh nắng chiếu |
| Nghe | Điếc hoặc khó nghe | Viêm tai làm giảm thính lực | Không gian nhiều tiếng ồn |
| Thao tác | Hạn chế vận động một tay | Cổ tay đang bị chấn thương | Một tay đang bế trẻ |
| Tập trung | Khó duy trì sự chú ý lâu dài | Mệt mỏi sau khi thiếu ngủ | Bị gián đoạn khi làm việc |

```mermaid
flowchart TD
    A["Nhu cầu: nhận thông báo mà không phụ thuộc âm thanh"]
    P["Lâu dài: người điếc"] --> A
    T["Tạm thời: giảm thính lực"] --> A
    S["Tình huống: môi trường ồn"] --> A
    A --> R["Bổ sung thông báo bằng chữ dễ nhận biết"]
    classDef context fill:#e0f2fe,stroke:#0369a1,color:#0c4a6e;
    classDef need fill:#fef3c7,stroke:#92400e,color:#78350f;
    classDef solution fill:#dcfce7,stroke:#166534,color:#14532d;
    class P,T,S context;
    class A need;
    class R solution;
```

*Sơ đồ 2. Một nhu cầu tương tự có thể xuất hiện trong ba hoàn cảnh. Giải pháp bằng chữ hỗ trợ cả ba, nhưng không thay thế toàn bộ các hỗ trợ riêng cần thiết.*

Nguồn khái niệm: [Microsoft Inclusive Design](https://inclusive.microsoft.design/). Bảng và sơ đồ là ví dụ sư phạm tự xây dựng.

### 5.5. Bốn nguyên tắc POUR

WCAG (Web Content Accessibility Guidelines) tổ chức các yêu cầu tiếp cận web thành bốn nguyên tắc. UX Writer cần phối hợp với designer và developer để đáp ứng chúng.

| Nguyên tắc | Câu hỏi kiểm tra | Ví dụ |
|---|---|---|
| Perceivable — Có thể cảm nhận | Người dùng có nhận được thông tin không? | Văn bản thay thế, phụ đề, tương phản |
| Operable — Có thể thao tác | Người dùng có thực hiện được hành động không? | Nút có thể tiếp cận bằng bàn phím |
| Understandable — Có thể hiểu | Người dùng có hiểu nội dung và bước tiếp theo không? | Thông báo lỗi cụ thể, nhãn nhất quán |
| Robust — Tương thích vững chắc | Nội dung có hoạt động với nhiều công nghệ sử dụng, kể cả công nghệ hỗ trợ không? | HTML ngữ nghĩa, tên và trạng thái điều khiển được xác định |

Nguồn: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). POUR là khung tư duy, không phải danh sách kiểm tra đầy đủ để tuyên bố tuân thủ WCAG.

## 6. Giải thích chi tiết

### 6.1. Viết để người dùng hiểu và hành động

Microcopy tốt trả lời đúng câu hỏi tại đúng thời điểm. Khi xảy ra lỗi, hãy cho người dùng biết vấn đề là gì, có thể sửa ở đâu, và nên làm gì tiếp theo nếu có hướng xử lý an toàn. Không quy trách nhiệm cho người dùng hoặc đưa ra nguyên nhân chưa được hệ thống xác nhận.

| Nội dung khó tiếp cận | Nội dung cải thiện | Lý do |
|---|---|---|
| Invalid input | Nhập email theo mẫu ten@example.com. | Nêu yêu cầu cụ thể. |
| Bạn đã nhập sai! | Mật khẩu cần ít nhất 8 ký tự. | Trung tính; mô tả điều kiện thực tế của biểu mẫu giả định. |
| Click here | Xem hướng dẫn đổi mật khẩu | Nêu mục đích liên kết và không giả định dùng chuột. |
| Chọn nút màu xanh | Chọn “Lưu thay đổi”. | Không phụ thuộc vào nhận biết màu. |
| OK | Xóa bản nháp | Nêu hậu quả hành động khi dùng làm nút xác nhận xóa. |

> [!TIP] Mẹo viết lỗi
> Dùng cấu trúc: **Vấn đề → Điều kiện cần đáp ứng → Hành động tiếp theo**. Không phải lỗi nào cũng cần đủ ba câu; ưu tiên thông tin cần thiết và đã được xác nhận.

Nguồn đọc thêm: [W3C — Writing for Web Accessibility](https://www.w3.org/WAI/tips/writing/) và [Understandable Content](https://www.w3.org/WAI/perspective-videos/understandable/).

### 6.2. Nội dung và cách hiển thị phải hỗ trợ nhau

![Trang hướng dẫn W3C trên màn hình rộng, gồm nhiều cột điều hướng và nội dung](https://www.w3.org/WAI/content-images/tips/content_in_browser.png "Bố cục trên màn hình rộng")

![Trang hướng dẫn W3C trên điện thoại, bố cục hẹp hơn và có nút mở điều hướng](https://www.w3.org/WAI/content-images/tips/content_in_phone.png "Bố cục trên màn hình hẹp")

*Hình 2–3. Hai cách bố trí nội dung tùy không gian hiển thị. Nguồn: [W3C — Designing for Web Accessibility](https://www.w3.org/WAI/tips/designing/#create-designs-for-different-viewport-sizes). Đây là hình minh họa bố cục, không phải bằng chứng rằng mọi chi tiết của ảnh đạt WCAG.*

Khi chữ phóng to hoặc màn hình hẹp, nội dung vẫn cần đọc được, thông báo lỗi không bị che và nhãn hành động không mất nghĩa. Component dùng lại giúp duy trì nhãn, kiểu hiển thị và trạng thái nhất quán, nhưng lỗi trong component cũng có thể lan ra nhiều màn hình. Vì vậy cần kiểm thử chính component và các biến thể sử dụng nó.

| Tiêu chí WCAG 2.2 | Mức | Yêu cầu liên quan |
|---|---|---|
| [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color) | A | Không dùng màu làm phương tiện thị giác duy nhất truyền tải thông tin. |
| [1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum) | AA | Chữ thường tối thiểu 4.5:1; chữ lớn tối thiểu 3:1, có các ngoại lệ. |
| [1.4.4 Resize Text](https://www.w3.org/TR/WCAG22/#resize-text) | AA | Có thể tăng kích thước chữ tới 200% không mất nội dung/chức năng, trừ các ngoại lệ của tiêu chí. |
| [2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum) | AA | Vùng mục tiêu thao tác con trỏ tối thiểu 24 × 24 CSS px hoặc đáp ứng ngoại lệ như khoảng cách phù hợp. |
| [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification) | A | Lỗi nhập liệu được phát hiện tự động phải được xác định và mô tả bằng chữ. |
| [3.3.3 Error Suggestion](https://www.w3.org/TR/WCAG22/#error-suggestion) | AA | Đưa gợi ý sửa lỗi nếu biết cách sửa, trừ trường hợp ảnh hưởng bảo mật hoặc mục đích nội dung. |
| [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages) | AA | Thông báo trạng thái phù hợp tiêu chí phải được xác định bằng ngữ nghĩa để công nghệ hỗ trợ có thể trình bày mà không cần nhận focus. |

Chữ lớn theo WCAG là từ 18 pt (khoảng 24 CSS px), hoặc từ 14 pt nếu in đậm (khoảng 18,67 CSS px), với các điều kiện tương đương được nêu trong tiêu chuẩn. Mức AA không đồng nghĩa mọi vấn đề tiếp cận đã được loại bỏ.

### 6.3. Đồ thị: độ tương phản và khả năng đọc

Tỷ lệ tương phản được tính theo độ chói tương đối của hai màu sRGB:

$$
CR = \frac{L_{\text{sáng}} + 0.05}{L_{\text{tối}} + 0.05}
$$

Trong đó $L$ nằm trong khoảng từ 0 đến 1. Tỷ lệ lớn hơn thể hiện chênh lệch độ chói lớn hơn. Ví dụ dưới đây là kết quả tính toán cho chữ xám trên nền trắng, không phải dữ liệu khảo sát người dùng.

| Màu chữ | Nền | Tỷ lệ (xấp xỉ) | Chữ thường AA (4.5:1) |
|---|---|---:|---|
| `#AAAAAA` | `#FFFFFF` | 2.32:1 | Không đạt |
| `#777777` | `#FFFFFF` | 4.48:1 | Không đạt |
| `#595959` | `#FFFFFF` | 7.00:1 | Đạt |
| `#000000` | `#FFFFFF` | 21.00:1 | Đạt |

```mermaid
xychart-beta
    title "Tỷ lệ tương phản chữ trên nền trắng"
    x-axis ["#AAAAAA", "#777777", "#595959", "#000000"]
    y-axis "Tỷ lệ tương phản" 0 --> 21
    bar [2.32, 4.48, 7.00, 21.00]
    line [4.5, 4.5, 4.5, 4.5]
```

*Đồ thị 1. Cột biểu thị tỷ lệ tương phản tính được; đường ngang là ngưỡng 4.5:1 cho chữ thường ở mức AA. Nếu trình Markdown không hỗ trợ `xychart-beta`, dùng bảng trên hoặc chạy Python dưới đây.*

```python
import matplotlib.pyplot as plt


def luminance(hex_color):
    h = hex_color.lstrip("#")
    rgb = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    linear = [v / 12.92 if v <= 0.04045
              else ((v + 0.055) / 1.055) ** 2.4 for v in rgb]
    return sum(v * w for v, w in zip(linear, (0.2126, 0.7152, 0.0722)))


def contrast(a, b):
    dark, light = sorted((luminance(a), luminance(b)))
    return (light + 0.05) / (dark + 0.05)


colors = ["#AAAAAA", "#777777", "#595959", "#000000"]
ratios = [contrast(c, "#FFFFFF") for c in colors]
fig, ax = plt.subplots(figsize=(9, 4.8), layout="constrained")
bars = ax.bar(colors, ratios, color="#2563EB", width=0.55)
ax.axhline(4.5, color="#9A3412", linestyle="--", label="WCAG AA: 4.5:1")
ax.bar_label(bars, labels=[f"{r:.2f}:1\n{'PASS' if r >= 4.5 else 'FAIL'}"
                           for r in ratios], padding=4)
ax.set_ylim(0, 24)
ax.set_ylabel("Contrast ratio")
ax.set_title("Text contrast on white background", loc="left", weight="bold")
ax.spines[["top", "right"]].set_visible(False)
ax.set_axisbelow(True)
ax.grid(axis="y", alpha=0.2)
ax.legend(loc="upper left")
plt.show()
```

Cài `matplotlib` nếu chưa có: `pip install matplotlib`. Code tính tỷ lệ từ màu thực, phân loại trước khi làm tròn và thêm nhãn PASS/FAIL để không chỉ truyền kết quả bằng màu.

> [!WARNING] Không làm tròn để vượt ngưỡng
> `#777777` trên nền trắng có tỷ lệ khoảng 4.48:1, nên vẫn không đạt ngưỡng 4.5:1 cho chữ thường. Tỷ lệ tương phản cũng không thay thế kiểm tra cỡ chữ, bố cục, khả năng đọc và nhu cầu cá nhân.

### 6.4. Trạng thái giao diện và chuyển động

| Trạng thái | Microcopy minh họa | Yêu cầu thiết kế |
|---|---|---|
| Rỗng | Chưa có bản nháp. Tạo bản nháp mới. | Nêu trạng thái và hành động hợp lệ. |
| Đang tải | Đang tải danh sách bản nháp… | Có thông tin trạng thái tiếp cận được. |
| Lỗi | Không tải được bản nháp. Thử lại. | Cung cấp hành động khôi phục nếu có. |
| Thành công | Đã lưu bản nháp. | Phản hồi rõ ràng, không chỉ hiện dấu tích. |

Chuyển động nên giúp giải thích thay đổi trạng thái thay vì gây phân tâm. Hỗ trợ tùy chọn giảm chuyển động của hệ thống; không phụ thuộc vào chuyển động để truyền tải thông tin. WCAG [2.3.3 Animation from Interactions](https://www.w3.org/TR/WCAG22/#animation-from-interactions) ở mức AAA yêu cầu có thể tắt hoạt ảnh chuyển động do tương tác kích hoạt, trừ khi thiết yếu. Một số chuyển động tự chạy thuộc các tiêu chí khác, như [2.2.2 Pause, Stop, Hide](https://www.w3.org/TR/WCAG22/#pause-stop-hide).

### 6.5. Kiểm chứng thay vì suy đoán

```mermaid
flowchart TD
    A["Xác định người dùng, nhiệm vụ, bối cảnh"] --> B["Nhận diện rào cản và đặt giả thuyết"]
    B --> C["Viết phương án A và B, phác wireframe"]
    C --> D["Kiểm tra WCAG và công nghệ hỗ trợ"]
    D --> E["Quan sát người dùng thực hiện nhiệm vụ"]
    E --> F["Ghi lỗi, tỷ lệ hoàn thành và phản hồi"]
    F --> G{"Còn rào cản cần xử lý?"}
    G -->|Có| H["Sửa nội dung hoặc tương tác"]
    H --> D
    G -->|Chưa phát hiện| I["Ghi giới hạn và lên kế hoạch kiểm tra thêm"]
    classDef step fill:#e0f2fe,stroke:#0369a1,color:#0c4a6e;
    classDef decision fill:#fef3c7,stroke:#92400e,color:#78350f;
    classDef outcome fill:#dcfce7,stroke:#166534,color:#14532d;
    class A,B,C,D,E,F,H step;
    class G decision;
    class I outcome;
```

*Sơ đồ 3. Quy trình lặp: đặt giả thuyết, thiết kế, kiểm tra, quan sát, sửa. Không tìm thấy lỗi trong một vòng kiểm thử không có nghĩa đã chứng minh giao diện tiếp cận được với mọi người.*

Khi so sánh hai phiên bản, giữ nhiệm vụ và điều kiện càng tương đương càng tốt. Có thể luân phiên thứ tự A/B giữa người tham gia để hạn chế hiệu ứng học trước. Mời người có các nhu cầu tiếp cận liên quan, thay vì chỉ hỏi đồng nghiệp có cùng kinh nghiệm với designer.

Chỉ số gợi ý:

$$
\text{Tỷ lệ hoàn thành} = \frac{\text{Số người hoàn thành nhiệm vụ}}{\text{Số người tham gia}} \times 100\%
$$

Ghi thêm khả năng giải thích thông báo bằng lời của người dùng, số lần thử lại, nhu cầu trợ giúp và thời gian sửa lỗi. Không dùng thời gian làm chỉ số duy nhất: người dùng công nghệ hỗ trợ có thể thao tác khác nhau. Mẫu nhỏ hữu ích để phát hiện vấn đề, nhưng không đủ để suy rộng kết quả cho toàn bộ người dùng.

Tham khảo: [W3C — Involving Users in Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/involving-users/).

## 7. Ví dụ minh họa

### 7.1. Bài toán: biểu mẫu đăng ký báo email sai định dạng

Giả sử người dùng nhập `an.khanh` vào ô email và chọn nút đăng ký. Hệ thống xác định địa chỉ thiếu phần tên miền. Mục tiêu là giúp người dùng tự sửa địa chỉ và tiếp tục đăng ký.

**Phương án A — khó tiếp cận:**

```text
┌─────────────────────────────────┐
│ Đăng ký                         │
│                                 │
│ Email                           │
│ ┌─────────────────────────────┐ │
│ │ an.khanh                    │ │
│ └─────────────────────────────┘ │
│ Invalid input!                  │
│                                 │
│           [ Tiếp tục ]          │
└─────────────────────────────────┘
```

Viền ô email được đổi thành màu đỏ. Thông báo dùng tiếng Anh trong giao diện tiếng Việt và không cho biết cách sửa. Người dùng phải tự đoán quy tắc định dạng.

**Phương án B — có hướng khắc phục:**

```text
┌─────────────────────────────────┐
│ Tạo tài khoản                   │
│                                 │
│ Email (bắt buộc)                │
│ ┌─────────────────────────────┐ │
│ │ an.khanh                    │ │
│ └─────────────────────────────┘ │
│ Email chưa đúng định dạng.      │
│ Nhập theo mẫu ten@example.com.  │
│                                 │
│          [ Tạo tài khoản ]      │
└─────────────────────────────────┘
```

Phương án B giữ dữ liệu đã nhập, giải thích vấn đề bằng chữ và đưa mẫu hợp lệ. Nhãn nút mô tả hành động. Viền lỗi có thể dùng màu để bổ sung nhận diện, nhưng không được là dấu hiệu duy nhất.

### 7.2. Triển khai mẫu và giải thích

Ví dụ HTML dưới đây minh họa trạng thái lỗi đã xuất hiện, không phải một hệ thống đăng ký hoàn chỉnh.

```html
<form action="/register" method="post" lang="vi">
  <label for="email">Email (bắt buộc)</label>
  <input id="email" name="email" type="email"
         value="an.khanh" required
         aria-invalid="true" aria-describedby="email-error">
  <p id="email-error">
    Email chưa đúng định dạng. Nhập theo mẫu ten@example.com.
  </p>
  <button type="submit">Tạo tài khoản</button>
</form>
```

- `label` kết nối tên trường nhập với điều khiển qua `for` và `id`.
- `aria-invalid` biểu thị trạng thái không hợp lệ sau khi phát hiện lỗi.
- `aria-describedby` liên kết nội dung giải thích lỗi với trường nhập.
- Khi lỗi được sửa, ứng dụng cần cập nhật trạng thái và mô tả tương ứng. Nếu chèn lỗi động, phải kiểm tra cách đưa focus hoặc thông báo lỗi tới công nghệ hỗ trợ; không giả định `aria-describedby` tự động đọc mọi thay đổi.

Tùy cách xác thực, trình duyệt có thể hiển thị thông báo lỗi gốc; lập trình viên cần phối hợp cơ chế kiểm tra phía trình duyệt và máy chủ. Endpoint `/register` chỉ minh họa. Không có yêu cầu xây dựng backend trong bài này.

### 7.3. Kế hoạch kiểm thử hai phương án

1. **Chuẩn bị:** dựng hai wireframe, giữ cùng nhiệm vụ và lỗi định dạng; đặt tên layer, component và trạng thái rõ ràng. Dùng cùng bố cục nếu mục tiêu chỉ đo tác động của câu chữ.
2. **Nhiệm vụ:** yêu cầu người tham gia sửa email bị lỗi rồi hoàn thành đăng ký bằng dữ liệu thử, không dùng email cá nhân thật.
3. **Quan sát:** ghi họ có biết ô nào sai, giải thích được lỗi, tự sửa và hoàn thành hay không. Không gợi ý câu trả lời trước.
4. **Kiểm tra kỹ thuật:** Tab/Shift+Tab, phím Enter, trình đọc màn hình, phóng to chữ, tương phản, màn hình nhỏ và chế độ tối nếu được hỗ trợ.
5. **Ghi nhận:** tổng hợp vấn đề, lựa chọn sửa, kiểm thử lại. Nếu cả câu chữ lẫn bố cục thay đổi, chỉ kết luận về hiệu quả của cả phương án, không quy toàn bộ khác biệt cho microcopy.

Bảng ghi kết quả (mẫu trống, không phải dữ liệu thực nghiệm):

| Chỉ số | A | B |
|---|---|---|
| Số người thử | — | — |
| Số người tự sửa đúng | — | — |
| Số người cần trợ giúp | — | — |
| Lỗi tiếp cận phát hiện | — | — |
| Phản hồi về cách diễn đạt | — | — |

**Kỳ vọng cần kiểm chứng:** phương án B giúp nhiều người hiểu và tự sửa lỗi hơn. Chưa có kết quả quan sát thực tế nên không thể khẳng định mức cải thiện.

## 8. Thực hành

**Bài tự làm:** thiết kế thông báo cho màn hình tải ảnh đại diện. Hệ thống giả định chấp nhận JPG hoặc PNG có kích thước tối đa 5 MB. Người dùng chọn ảnh PNG dung lượng 8 MB. Thông báo hiện tại là “Upload failed!”.

- [ ] Xác định nhiệm vụ, thiết bị, ít nhất ba hoàn cảnh hoặc nhu cầu tiếp cận liên quan.
- [ ] Viết hai cách diễn đạt bằng tiếng Việt và chọn một cách có lý do.
- [ ] Vẽ wireframe; giữ thông báo bằng chữ bên cạnh điều khiển chọn file và chỉ rõ hành động khắc phục.
- [ ] Kiểm tra bằng bàn phím, công nghệ hỗ trợ, độ tương phản và kích thước màn hình khác nhau.
- [ ] Ghi nhận kết quả thử nghiệm và ít nhất hai giới hạn của kết luận.
- [ ] Lưu wireframe, microcopy và ghi chú quyết định thiết kế.

<details>
<summary>Xem gợi ý lời giải sau khi tự làm</summary>

**Cách 1:** Ảnh vượt quá 5 MB. Chọn ảnh nhỏ hơn hoặc bằng 5 MB.

**Cách 2:** Không tải được ảnh vì dung lượng vượt 5 MB. Chọn ảnh JPG hoặc PNG tối đa 5 MB.

Cả hai đều nêu nguyên nhân đã biết và hướng giải quyết; cách 2 nhắc lại cả định dạng được hỗ trợ, hữu ích nếu hướng dẫn cạnh ô nhập chưa rõ. Nút “Chọn ảnh khác” giúp người dùng tiếp tục. Không yêu cầu người dùng đổi định dạng PNG nếu dung lượng mới là nguyên nhân bị từ chối.

Nếu người dùng chỉ được báo lỗi qua màu hoặc âm thanh thì bổ sung chữ có thể đọc được. Dùng tên điều khiển rõ, không yêu cầu kéo thả như phương thức duy nhất, và không buộc người dùng nhập lại những dữ liệu không liên quan. Thử nghiệm với người có nhu cầu phù hợp; một mẫu nhỏ hay một công cụ kiểm tra tự động đều không đủ chứng minh toàn bộ luồng đáp ứng mọi nhu cầu.

</details>

## 9. Những lỗi thường gặp

| Sai lầm | Hậu quả | Cách tránh |
|---|---|---|
| Thiết kế theo sở thích bản thân | Bỏ qua nhu cầu thật | Phỏng vấn và quan sát người dùng làm nhiệm vụ |
| Giả định mọi người khuyết tật giống nhau | Giải pháp không phù hợp với từng người | Hỏi nhu cầu và công cụ hỗ trợ thực tế |
| Chỉ báo lỗi bằng màu hoặc biểu tượng | Có thể không nhận biết được lỗi | Thêm chữ mô tả và liên kết ngữ nghĩa |
| Viết lỗi chung chung hoặc đổ lỗi | Không biết phải sửa gì | Nêu vấn đề và cách khắc phục đã xác nhận |
| Chỉ thiết kế trạng thái lý tưởng | Người dùng mắc kẹt khi có lỗi | Thiết kế cả loading, empty, error, success |
| Chỉ kiểm tra desktop, giao diện sáng | Nội dung vỡ hoặc khó đọc trong điều kiện khác | Kiểm tra màn hình hẹp, zoom, chữ dài, chế độ tối |
| Dùng hoạt ảnh để trang trí hoặc làm tín hiệu duy nhất | Gây khó chịu hoặc bỏ lỡ thông tin | Thêm phản hồi bằng chữ và hỗ trợ giảm chuyển động |
| Chỉ thử với vài đồng nghiệp hoặc chỉ chạy công cụ tự động | Kết luận thiếu tính đại diện | Kết hợp tiêu chuẩn, kiểm tra thủ công và người dùng phù hợp |
| Thay đổi nhiều yếu tố nhưng chỉ quy hiệu quả cho câu chữ | Không xác định được nguyên nhân cải thiện | Kiểm soát biến khi so sánh hoặc giới hạn phạm vi kết luận |

## 10. Giải thích bằng lời của bạn

Không nhìn lại phần lý thuyết, hãy viết một đoạn ngắn trả lời:

- Rào cản tiếp cận hình thành từ đâu?
- Vì sao thông báo có hướng khắc phục tốt hơn thông báo “Có lỗi xảy ra”?
- Hãy lấy một ví dụ về giải pháp giúp cả người khuyết tật và người gặp hạn chế theo tình huống.
- Nếu năm người đều hoàn thành nhiệm vụ, bạn có thể kết luận điều gì và không thể kết luận điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Một ứng dụng báo lỗi biểu mẫu chỉ bằng viền đỏ. Cải thiện nào trực tiếp nhất đối với rào cản thông tin?

A. Tăng độ dày của viền đỏ.  
B. Bổ sung mô tả lỗi bằng chữ và liên kết với trường nhập.  
C. Đổi màu đỏ thành cam.  
D. Thêm hiệu ứng rung cho trường nhập.  

**Đáp án:** B. **Giải thích:** Chữ và liên kết ngữ nghĩa cho biết lỗi ở đâu và là gì. A, C vẫn phụ thuộc vào màu; D không giải thích được lỗi.

### Câu 2

Người đang bế trẻ chỉ có thể thao tác điện thoại bằng một tay. Đây là ví dụ điển hình của loại hạn chế nào trong Persona Spectrum?

A. Hạn chế lâu dài.  
B. Hạn chế do chấn thương tạm thời.  
C. Hạn chế theo tình huống.  
D. Hạn chế thính giác.  

**Đáp án:** C. **Giải thích:** Hoàn cảnh hiện tại giới hạn thao tác. Không có thông tin về khuyết tật lâu dài, chấn thương hay thính giác.

### Câu 3

Một biểu mẫu yêu cầu email hợp lệ. Người dùng nhập `abc` và hệ thống xác định sai định dạng. Thông báo nào hữu ích nhất?

A. Email chưa đúng định dạng. Nhập theo mẫu ten@example.com.  
B. Lỗi 422.  
C. Bạn nhập sai rồi!  
D. Có lỗi xảy ra.  

**Đáp án:** A. **Giải thích:** A xác định trường, vấn đề và cách khắc phục. B dùng mã kỹ thuật, C đổ lỗi, D quá chung chung.

### Câu 4

Chữ thường màu `#777777` trên nền trắng có tỷ lệ tương phản khoảng 4.48:1. Kết luận nào đúng theo WCAG 2.2 AA nếu không có ngoại lệ áp dụng?

A. Đạt vì gần 4.5:1.  
B. Đạt vì màu xám thường dễ đọc.  
C. Không đạt vì mọi văn bản phải đạt 7:1.  
D. Không đạt vì tỷ lệ thực thấp hơn 4.5:1.  

**Đáp án:** D. **Giải thích:** Ngưỡng chữ thường là 4.5:1; không làm tròn tỷ lệ để vượt ngưỡng. 7:1 là ngưỡng tăng cường AAA cho chữ thường, không phải yêu cầu AA chung.

### Câu 5

Để hỗ trợ người sử dụng bàn phím, thiết kế nút nào phù hợp nhất?

A. Nút có thể dùng chuột nhưng không nhận focus.  
B. Nút có nhãn mô tả hành động, nhận focus và kích hoạt bằng bàn phím.  
C. Nút chỉ xuất hiện khi rê chuột.  
D. Nút không tên, chỉ có hình trang trí.  

**Đáp án:** B. **Giải thích:** B hỗ trợ nhận diện và thao tác. A và C phụ thuộc vào chuột, D thiếu tên chức năng.

### Câu 6

Nhóm thiết kế muốn biết cách viết lỗi mới có giúp người dùng tự sửa dữ liệu hay không. Phương pháp nào phù hợp nhất?

A. Chỉ hỏi designer thích phiên bản nào.  
B. Đếm số từ trong thông báo.  
C. Cho người dùng có nhu cầu liên quan thực hiện nhiệm vụ, ghi kết quả và kết hợp kiểm tra tiêu chuẩn.  
D. Chỉ so sánh màu sắc với đối thủ.  

**Đáp án:** C. **Giải thích:** C kết hợp quan sát hành vi với kiểm tra yêu cầu tiếp cận. Các phương án còn lại không chứng minh được người dùng có tự sửa lỗi hay không.

### Câu 7

Nhóm muốn đo riêng ảnh hưởng của câu chữ trong thử nghiệm A/B. Cách chuẩn bị nào hợp lý nhất?

A. Giữ nhiệm vụ và bố cục tương đương, thay câu chữ và cân bằng thứ tự thử nghiệm.  
B. Thay đồng thời màu, bố cục, chức năng và câu chữ.  
C. Cho người dùng thử A với lỗi email và B với lỗi tải ảnh.  
D. Chỉ cho người đã biết đáp án thử B.  

**Đáp án:** A. **Giải thích:** A hạn chế ảnh hưởng của các biến khác. B, C và D làm khó việc xác định nguyên nhân của khác biệt.

### Câu 8

Khi một thông báo lỗi được chèn động vào giao diện, vì sao cần kiểm thử với trình đọc màn hình?

A. Vì văn bản chỉ hiển thị được trên máy tính.  
B. Vì trình đọc màn hình luôn đọc mọi thay đổi.  
C. Vì phải xóa mọi thuộc tính ARIA.  
D. Vì cần xác nhận lỗi và mối liên hệ với trường nhập được công nghệ hỗ trợ truyền đạt đúng lúc.  

**Đáp án:** D. **Giải thích:** Chữ xuất hiện trên màn hình không tự bảo đảm công nghệ hỗ trợ nhận được thông tin thích hợp. B là giả định sai; A và C không liên quan.

### Câu 9

Phát biểu sau đúng hay sai: Hai người có cùng dạng khuyết tật luôn có nhu cầu và công nghệ hỗ trợ giống nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhu cầu phụ thuộc vào khả năng cụ thể, thói quen, mục tiêu, thiết bị và hoàn cảnh của mỗi người.

### Câu 10

Phát biểu sau đúng hay sai: Một thông báo bằng chữ có thể giúp cả người điếc và người đang ở nơi ồn ào, dù hai nhóm có trải nghiệm khác nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả hai có thể cần nhận thông tin không phụ thuộc âm thanh. Điều đó không có nghĩa nhu cầu của họ hoàn toàn tương đương.

### Câu 11

Phát biểu sau đúng hay sai: Nếu năm đồng nghiệp hoàn thành nhiệm vụ, có thể khẳng định giao diện đạt mọi yêu cầu WCAG và phù hợp mọi người dùng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một mẫu nhỏ chỉ cho thông tin trong phạm vi thử nghiệm. Cần đánh giá tiêu chuẩn và các nhu cầu, trạng thái, điều kiện khác.

### Câu 12

Phát biểu sau đúng hay sai: Kiểm tra trạng thái đang tải, lỗi, chữ phóng to và chế độ tối có thể phát hiện rào cản mà màn hình lý tưởng không bộc lộ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các trạng thái và điều kiện hiển thị khác nhau có thể làm mất nội dung, giảm tương phản hoặc khiến người dùng không biết cách tiếp tục.

### Câu 13

Phát biểu sau đúng hay sai: Chuyển động càng nhiều thì khả năng tiếp cận càng tốt, vì người dùng dễ chú ý hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chuyển động không cần thiết có thể gây khó chịu hoặc phân tâm; phải có phương thức truyền đạt thông tin không phụ thuộc hoạt ảnh và hỗ trợ giảm chuyển động phù hợp.

### Câu 14

Phát biểu sau đúng hay sai: Có thể dùng component để duy trì cách viết nhãn và thông báo nhất quán, nhưng vẫn phải kiểm tra component ở các trạng thái và ngữ cảnh khác nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Component giúp tái sử dụng và thống nhất, nhưng lỗi tiếp cận trong component có thể lan rộng và các ngữ cảnh có thể tạo thêm lỗi.

## 12. Luyện thêm

```quiz
title: Luyện thêm — Diversity and Abilities
questions:
  - type: matching
    prompt: "Ghép mỗi rào cản với giải pháp phù hợp nhất"
    pairs:
      - { left: "Không nghe âm báo", right: "Thông báo bằng chữ" }
      - { left: "Không phân biệt được màu trạng thái", right: "Nhãn trạng thái rõ nghĩa" }
      - { left: "Khó thao tác bằng chuột", right: "Điều khiển bằng bàn phím" }
      - { left: "Khó hiểu hướng dẫn dài", right: "Chia thành các bước ngắn" }
  - type: ordering
    prompt: "Sắp xếp các bước cải thiện khả năng tiếp cận"
    items: ["Xác định người dùng và nhiệm vụ", "Nhận diện rào cản", "Viết và phác phương án", "Kiểm tra kỹ thuật và quan sát người dùng", "Ghi kết quả và sửa thiết kế"]
  - type: fill_blank
    prompt: "Ngưỡng tương phản WCAG AA đối với chữ thường, nếu không có ngoại lệ, là ___ : 1."
    blanks: [["4.5", "4,5"]]
    explanation: "WCAG 2.2, tiêu chí 1.4.3, quy định tỷ lệ tối thiểu 4.5:1 cho chữ thường."
    difficulty: easy
```

## 13. Tóm tắt kiến thức

| Điều cần nhớ | Câu hỏi tự kiểm tra |
|---|---|
| Đa dạng khả năng | Ai có thể gặp rào cản với câu chữ và giao diện này? |
| Persona Spectrum | Nhu cầu có xuất hiện trong bối cảnh lâu dài, tạm thời hoặc theo tình huống không? |
| Microcopy dễ tiếp cận | Người dùng có hiểu vấn đề, bước tiếp theo và hậu quả hành động không? |
| POUR | Có thể cảm nhận, thao tác, hiểu và dùng với công nghệ hỗ trợ không? |
| Kiểm chứng | Kết luận dựa trên hành vi thực tế, kiểm tra kỹ thuật hay chỉ suy đoán? |

> [!SUMMARY] Ghi nhớ
> Đừng thiết kế cho một người dùng tưởng tượng duy nhất. Hãy nhận diện rào cản, viết nội dung có nghĩa, phối hợp với giao diện và công nghệ hỗ trợ, sau đó kiểm chứng bằng nhiệm vụ thực tế. Thiết kế bao hàm là một quá trình cải tiến liên tục.

## 14. Tài liệu tham khảo

1. [Udemy — Accessible UX Writing](https://www.udemy.com/course/accessible-ux-writing) — trang khóa học theo metadata được cung cấp.
2. [W3C WAI — Diverse Abilities and Barriers](https://www.w3.org/WAI/people-use-web/abilities-barriers/) — sự đa dạng khả năng và các rào cản tiếp cận.
3. [W3C WAI — Stories of Web Users](https://www.w3.org/WAI/people-use-web/user-stories/) — tình huống người dùng với các nhu cầu và phương thức tương tác khác nhau.
4. [Microsoft Inclusive Design](https://inclusive.microsoft.design/) — nguyên tắc thiết kế bao hàm.
5. [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/) — văn bản tiêu chuẩn và các yêu cầu theo mức A, AA, AAA.
6. [W3C WAI — Writing for Web Accessibility](https://www.w3.org/WAI/tips/writing/) — hướng dẫn viết tiêu đề, nhãn, liên kết, alt text và chỉ dẫn.
7. [W3C WAI — Designing for Web Accessibility](https://www.w3.org/WAI/tips/designing/) — nguồn hình minh họa và hướng dẫn bố cục, tương phản, phản hồi.
8. [W3C WAI — Understandable Content](https://www.w3.org/WAI/perspective-videos/understandable/) — video về nội dung dễ hiểu.
9. [W3C WAI — Involving Users in Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/involving-users/) — cách kiểm thử và giới hạn kết luận.

**Công cụ thực hành:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) để đối chiếu tỷ lệ tương phản.

Các hình minh họa được nhúng bằng URL trực tiếp của W3C và có alt text tiếng Việt. Cần kết nối Internet để tải ảnh; nếu ảnh không hiển thị, đọc chú thích, bảng và phần giải thích tương ứng. Các sơ đồ và đồ thị được viết trực tiếp bằng Markdown/Mermaid; mã Python nằm cùng tài liệu.
