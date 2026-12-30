---
id: accessible-ux-writing--bai-005
title: "Accessible On-Screen Text – Văn bản dễ tiếp cận trên màn hình"
description: "Viết nhãn, hướng dẫn và thông báo rõ ràng, đồng thời kiểm tra độ tương phản và khả năng hiển thị khi người dùng phóng to."
order: 5
duration: 15
difficulty: beginner
language: vi
tags: [accessibility, ux-writing, wcag, typography, screen-reader]
objectives:
  - Giải thích vai trò của văn bản dễ tiếp cận trên màn hình.
  - Viết lại nhãn, hướng dẫn và thông báo lỗi để người dùng biết cách thao tác.
  - Kiểm tra độ tương phản và khả năng đọc khi phóng to.
  - Đề xuất cách kiểm chứng nội dung với người dùng.
assessment: true
---

# Accessible On-Screen Text – Văn bản dễ tiếp cận trên màn hình

> [!SUMMARY]
> Văn bản dễ tiếp cận giúp người dùng đọc, hiểu và hành động trên giao diện. Hãy viết rõ mục đích, giữ thông tin quan trọng ở nơi dễ tìm và kiểm tra cả cách hiển thị lẫn cách công nghệ hỗ trợ nhận biết nội dung.

## 1. Tổng quan

Khi mở một biểu mẫu, người dùng cần biết phải nhập gì, định dạng ra sao và điều gì xảy ra khi gửi. Nếu nhãn biến mất sau khi nhập hoặc thông báo lỗi chỉ đổi màu, họ có thể phải đoán bước tiếp theo. Khó khăn có thể tăng khi người dùng phóng to chữ, dùng trình đọc màn hình hoặc đọc trong môi trường thiếu sáng.

| Thuộc tính | Nội dung |
| --- | --- |
| Khóa học | Accessible UX Writing |
| Module 02 | Course I: Accessible On-Screen Text |
| Thứ tự | Bài 005 |
| Loại mục | VIDEO_LECTURE |
| Thời lượng metadata | 1,8 phút |
| Trang khóa học | [Accessible UX Writing trên Udemy](https://www.udemy.com/course/accessible-ux-writing) |

Thời gian 15 phút trong phần thông tin bài học là ước tính cho việc đọc và ôn tập tài liệu bổ trợ này.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tự kiểm tra những việc sau.

- [ ] Giải thích được vì sao nhãn, tiêu đề và thông báo cần rõ nghĩa.
- [ ] Viết lại một thông báo lỗi để chỉ ra trường cần sửa và cách sửa.
- [ ] Phân biệt ngưỡng tương phản cho chữ thông thường và chữ lớn theo WCAG 2.2 mức AA.
- [ ] Kiểm tra nội dung khi phóng to và khi dùng trình đọc màn hình.
- [ ] Lập một kế hoạch kiểm tra ngắn cho một màn hình cụ thể.

## 3. Kiến thức cần chuẩn bị và thử đoán trước

Bạn chỉ cần quen với biểu mẫu, nút bấm và liên kết trên web. **Trình đọc màn hình** là công nghệ hỗ trợ cung cấp nội dung và ngữ nghĩa giao diện qua lời nói hoặc chữ nổi. Trình đọc có thể sử dụng tên và vai trò mà trình duyệt cung cấp cho công nghệ hỗ trợ.

Trước khi đọc tiếp, hãy thử trả lời hai câu.

1. Nếu chữ “Email” chỉ xuất hiện bên trong ô nhập rồi biến mất, người dùng kiểm tra lại dữ liệu bằng cách nào?
2. Nếu hai ô đều có viền đỏ và không có thông báo, làm sao biết mỗi ô đang gặp lỗi gì?

## 4. Văn bản nào cần được rà soát?

**Accessible On-Screen Text** bao gồm nội dung chữ mà người dùng gặp khi đọc hoặc thao tác, chẳng hạn tiêu đề, nhãn trường, tên nút, liên kết, hướng dẫn và thông báo trạng thái. Nội dung hữu ích cần giữ được ý nghĩa khi người dùng đọc theo thứ tự khác với bố cục trực quan.

| Thành phần | Câu hỏi cần trả lời | Ví dụ |
| --- | --- | --- |
| Tiêu đề | Tôi đang ở phần nào? | Thông tin giao hàng |
| Nhãn trường | Tôi cần nhập gì? | Số điện thoại |
| Hướng dẫn | Có quy tắc nhập nào cần biết? | Nhập số gồm 10 chữ số |
| Nút | Điều gì sẽ xảy ra khi bấm? | Lưu địa chỉ |
| Liên kết | Tôi sẽ mở nội dung nào? | Xem chính sách giao hàng |
| Thông báo lỗi | Sai ở đâu và sửa thế nào? | Số điện thoại cần có 10 chữ số |
| Trạng thái | Tác vụ đã diễn ra chưa? | Đã lưu địa chỉ |

### 4.1. Viết rõ nghĩa và tổ chức thông tin

Dùng từ quen thuộc với người dùng, đặt hành động chính ở đầu tên nút và giữ một thuật ngữ nhất quán trong cùng luồng. Tiêu đề nên mô tả phần nội dung bên dưới. Liên kết cần giúp người đọc dự đoán đích đến, kể cả khi đọc riêng trong danh sách liên kết.

| Nội dung khó dùng | Cách viết đề xuất | Lý do |
| --- | --- | --- |
| Thực hiện quy trình xác thực danh tính | Xác minh danh tính | Nêu trực tiếp hành động |
| Nhấn vào đây | Xem hướng dẫn đổi mật khẩu | Cho biết đích đến của liên kết |
| Lỗi 422 | Nhập địa chỉ email hợp lệ, ví dụ ban@example.com | Nêu dữ liệu cần kiểm tra và ví dụ định dạng |
| Tiếp tục | Xem lại đơn hàng | Làm rõ bước tiếp theo nếu nút mở màn hình xem lại |

Thông báo dành cho người dùng có thể kèm mã lỗi để hỗ trợ kỹ thuật khi cần. Trước khi đưa hướng dẫn sửa, hãy kiểm tra quy tắc xác thực thật để tránh yêu cầu người dùng nhập sai định dạng mà hệ thống chấp nhận.

### 4.2. Nhãn và hướng dẫn đi cùng trường nhập

Nhãn nhìn thấy giúp người dùng nhận ra trường ngay cả sau khi đã nhập. Với web, phần tử `<label>` có thể liên kết với ô nhập bằng cặp `for` và `id`. Hướng dẫn bổ sung có thể được liên kết qua `aria-describedby`. Văn bản gợi ý trong ô (`placeholder`) có thể biến mất khi nhập, nên tránh dùng nó làm nhãn duy nhất.

Sơ đồ dưới đây cho thấy các phần thông tin của một trường nhập và thời điểm dùng chúng.

```mermaid
flowchart TD
    A["Nhãn trường luôn rõ nghĩa"] --> B["Người dùng nhập dữ liệu"]
    H["Hướng dẫn định dạng nếu cần"] --> B
    B --> C{"Dữ liệu hợp lệ?"}
    C -->|Có| D["Cho phép tiếp tục"]
    C -->|Không| E["Nêu lỗi tại trường và cách sửa"]
    E --> B
```

Khi có lỗi, giữ nhãn và dữ liệu phù hợp để người dùng sửa dễ hơn. Nếu thông báo xuất hiện động, cần kiểm tra công nghệ hỗ trợ có nhận được thay đổi và người dùng có tìm lại được trường lỗi hay không.

## 5. Độ tương phản và khả năng phóng to

### 5.1. Độ tương phản của chữ

Theo WCAG 2.2, tiêu chí 1.4.3 mức AA yêu cầu tỷ lệ tương phản tối thiểu **4,5:1** cho chữ thông thường và **3:1** cho chữ lớn, với các ngoại lệ được nêu trong tiêu chí. Chữ lớn thường được xác định từ 18 pt hoặc 14 pt đậm, hay kích thước tương đương. Chữ trong logo và chữ thuộc một số nội dung trang trí hoặc không hoạt động có ngoại lệ cụ thể.

Tỷ lệ được tính từ độ chói tương đối của màu sáng hơn và tối hơn.

$$
\text{Tỷ lệ tương phản} = \frac{L_{\text{sáng}} + 0{,}05}{L_{\text{tối}} + 0{,}05}
$$

Độ chói tương đối $L$ nằm trong khoảng từ 0 đến 1. Để đánh giá chữ thông thường, so sánh tỷ lệ chưa làm tròn với ngưỡng 4,5. Ví dụ, 4,499:1 chưa đạt ngưỡng.

| Màu chữ trên nền trắng | Tỷ lệ xấp xỉ | Chữ thường ở mức AA |
| --- | --- | --- |
| `#999999` | 2,85:1 | Chưa đạt |
| `#767676` | 4,54:1 | Đạt tiêu chí tương phản |
| `#333333` | 12,63:1 | Đạt tiêu chí tương phản |
| `#000000` | 21,00:1 | Đạt tiêu chí tương phản |

Biểu đồ so sánh các cặp màu trên. Đường ngang đánh dấu ngưỡng cho chữ thông thường.

```mermaid
xychart-beta
    title "Tỷ lệ tương phản trên nền trắng"
    x-axis ["#999999", "#767676", "#333333", "#000000"]
    y-axis "Tỷ lệ" 0 --> 22
    bar [2.85, 4.54, 12.63, 21]
    line [4.5, 4.5, 4.5, 4.5]
```

Biểu đồ dùng số làm tròn để dễ đọc. Khi kiểm tra đạt hay chưa, hãy dùng tỷ lệ đầy đủ từ công cụ đo. Màu sắc cũng không nên là cách duy nhất để biểu thị lỗi hay trạng thái. Hãy thêm chữ hoặc dấu hiệu có ý nghĩa.

### 5.2. Bố cục khi chữ thay đổi kích thước

Người dùng có thể tăng cỡ chữ, phóng to trang hoặc điều chỉnh khoảng cách chữ. Nếu khung có chiều cao cố định, dòng cuối có thể bị cắt hoặc nút bị che. Hãy cho nội dung xuống dòng và bố cục mở rộng khi cần.

WCAG 2.2 tiêu chí 1.4.4 mức AA yêu cầu có thể tăng kích thước chữ đến 200% mà không mất nội dung hay chức năng, với ngoại lệ cho chú thích và hình ảnh chứa chữ. Tiêu chí 1.4.10 về **reflow** kiểm tra khả năng trình bày ở chiều rộng tương đương 320 CSS pixel đối với nội dung cuộn dọc, với ngoại lệ cho phần thực sự cần bố cục hai chiều như một số bảng dữ liệu.

Hình minh họa của W3C cho thấy dòng chữ ngắt lại khi vùng chứa thay đổi chiều rộng.

![Minh họa W3C về văn bản ngắt dòng theo chiều rộng vùng chứa](https://www.w3.org/WAI/WCAG22/Understanding/img/reflow.png "W3C WAI – Reflow")

Ví dụ tiếp theo cho thấy một trang tin chuyển sang bố cục hẹp hơn. Hãy chú ý cách nội dung được xếp lại.

[![Trang tin ở chiều rộng màn hình lớn với nhiều cột](https://www.w3.org/WAI/WCAG22/Understanding/img/news-large-screen.png "Trang tin trên màn hình rộng")](https://www.w3.org/WAI/WCAG22/Understanding/reflow)

[![Trang tin ở chiều rộng 320 CSS pixel với nội dung xếp theo một cột](https://www.w3.org/WAI/WCAG22/Understanding/img/news-reflow.png "Trang tin khi thu hẹp")](https://www.w3.org/WAI/WCAG22/Understanding/reflow)

Hình do W3C cung cấp trong phần giải thích Reflow. Chúng minh họa cách bố cục thay đổi. Để đánh giá tiêu chí, vẫn cần kiểm tra nội dung và chức năng trên trang thực tế.

## 6. Ví dụ thực hành sửa biểu mẫu

**Bài toán.** Một màn hình đăng ký có ô nhập email chỉ dùng chữ gợi ý bên trong. Khi người dùng nhập sai định dạng, ô đổi viền đỏ và hiện “Invalid”.

### 6.1. Sửa nội dung và liên kết

1. Đặt nhãn “Email” bên ngoài ô nhập để nhãn vẫn nhìn thấy khi có dữ liệu.
2. Khi phát hiện lỗi định dạng, hiển thị “Nhập email theo dạng ban@example.com”.
3. Liên kết nhãn, hướng dẫn và lỗi với trường tương ứng trong HTML.
4. Kiểm tra bằng bàn phím, trình đọc màn hình và khi phóng to. Quan sát xem người dùng có tìm được lỗi và sửa thành công không.

Ví dụ HTML dưới đây mô tả trạng thái trường **đang có lỗi**. Trong sản phẩm thật, ứng dụng cần cập nhật thuộc tính và thông báo khi dữ liệu thay đổi.

```html
<label for="email">Email</label>
<input
  id="email"
  name="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
  value="ban@"
>
<p id="email-error">Nhập email theo dạng ban@example.com.</p>
```

`aria-invalid="true"` báo trạng thái không hợp lệ. `aria-describedby` liên kết lời giải thích với trường. Khi trường hợp lệ, cần cập nhật trạng thái và bỏ liên kết tới thông báo lỗi đã ẩn. Việc đọc thông báo ngay khi nó xuất hiện còn phụ thuộc cách triển khai và tổ hợp trình duyệt, công nghệ hỗ trợ.

### 6.2. Kiểm tra kết quả

```mermaid
flowchart LR
    A["Giao nhiệm vụ đăng ký"] --> B["Quan sát thao tác"]
    B --> C["Ghi nơi người dùng vướng"]
    C --> D["Sửa nhãn hoặc hướng dẫn"]
    D --> E["Kiểm tra lại"]
```

Có thể giao nhiệm vụ “Đăng ký bằng email đã cho và sửa lỗi nếu có”. Ghi nhận người tham gia có xác định đúng trường, hiểu thông báo và hoàn thành được không. Khi có thể, mời người dùng có nhu cầu tiếp cận khác nhau tham gia. Một vài lượt thử giúp phát hiện vấn đề ban đầu, chưa đủ để kết luận mọi người đều dùng được.

## 7. Tự tính và vẽ đồ thị bằng Python

Đoạn mã sau tính tỷ lệ tương phản từ các màu chữ sRGB trên nền trắng và vẽ biểu đồ. Cần cài thư viện Matplotlib bằng lệnh `python -m pip install matplotlib` nếu môi trường chưa có.

```python
import matplotlib.pyplot as plt


def relative_luminance(hex_color: str) -> float:
    """Tính độ chói tương đối của màu sRGB dạng #RRGGBB."""
    rgb = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [
        c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
        for c in rgb
    ]
    return sum(c * w for c, w in zip(linear, (0.2126, 0.7152, 0.0722)))


def contrast_ratio(foreground: str, background: str) -> float:
    a = relative_luminance(foreground)
    b = relative_luminance(background)
    return (max(a, b) + 0.05) / (min(a, b) + 0.05)


colors = ["#999999", "#767676", "#333333", "#000000"]
ratios = [contrast_ratio(c, "#FFFFFF") for c in colors]

fig, ax = plt.subplots(figsize=(8, 4.8), layout="constrained")
bars = ax.bar(colors, ratios, color=["#277DA8"] * len(colors), width=0.58)
ax.axhline(4.5, color="#A34219", linestyle="--", label="Ngưỡng chữ thường 4,5:1")
ax.bar_label(bars, labels=[f"{r:.2f}:1" for r in ratios], padding=3)
ax.set(title="Tương phản với nền trắng", xlabel="Màu chữ", ylabel="Tỷ lệ tương phản")
ax.set_ylim(0, 23)
ax.legend(loc="upper left")
ax.set_axisbelow(True)
ax.grid(axis="y", alpha=0.2)
fig.savefig("tuong-phan.png", dpi=160)
plt.show()
```

Kết quả mong đợi là biểu đồ có bốn cột và một đường ngưỡng. Hãy thử đổi nền sang `#000000` và dự đoán màu chữ nào còn dễ đọc trước khi chạy lại. Nếu dùng nền khác, cần cân nhắc cả ngưỡng tương phản áp dụng cho từng loại chữ.

## 8. Bài tập tự thực hành

Chọn một màn hình có biểu mẫu, chẳng hạn trang đặt lịch hoặc đổi mật khẩu.

- [ ] Ghi lại người dùng, mục tiêu và thiết bị thường dùng.
- [ ] Liệt kê nhãn, nút và thông báo đang có.
- [ ] Viết lại ít nhất ba nội dung gây khó hiểu, kèm lý do.
- [ ] Kiểm tra một cặp màu chữ và nền bằng công cụ đo tương phản.
- [ ] Phóng to trang đến 200% và thử hoàn thành nhiệm vụ bằng bàn phím.
- [ ] Nhờ một người thử nhiệm vụ, ghi lại nơi họ dừng và cách bạn sẽ sửa.

## 9. Những lỗi thường gặp

- **Dùng màu đỏ để báo lỗi mà thiếu chữ** — người khó phân biệt màu có thể bỏ lỡ lỗi. Thêm nội dung mô tả trường và cách sửa.
- **Dùng chữ gợi ý làm nhãn duy nhất** — nhãn có thể biến mất khi nhập. Giữ nhãn dễ nhận biết và liên kết đúng với trường.
- **Đặt tương phản thấp cho chữ hướng dẫn** — hướng dẫn vẫn cần đọc được. Đo cặp màu thực tế ở từng trạng thái.
- **Khóa chiều cao vùng chứa** — chữ có thể bị cắt khi phóng to. Kiểm tra cách xuống dòng và khả năng thao tác.
- **Dùng tên nút giống nhau cho các hành động khác nhau** — người dùng khó dự đoán kết quả. Đặt tên theo hành động trong ngữ cảnh.
- **Chỉ kiểm tra bằng công cụ tự động** — công cụ có thể phát hiện một số lỗi, còn độ rõ nghĩa và khả năng hoàn thành nhiệm vụ cần kiểm tra thêm.

## 10. Câu hỏi ôn tập

Hãy chọn đáp án trước khi xem phần giải thích. Với câu đúng hoặc sai, chọn A cho đúng và B cho sai.

### Câu 1

Một nút mở màn hình xem lại đơn hàng. Nhãn nào giúp dự đoán hành động rõ nhất?

A. Xem lại đơn hàng  
B. Tiếp  
C. Thực hiện  
D. Bấm vào đây

**Đáp án:** A. **Giải thích:** Nhãn nêu rõ nội dung sẽ mở. Các nhãn còn lại thiếu thông tin về đích đến khi đọc riêng.

### Câu 2

Sau khi nhập, chữ gợi ý trong ô email biến mất. Cách cải thiện phù hợp nhất là gì?

A. Tăng độ mờ của chữ gợi ý  
B. Đặt nhãn nhìn thấy và liên kết với ô nhập  
C. Chỉ dùng viền màu để phân biệt trường  
D. Xóa giá trị mỗi khi người dùng rời ô

**Đáp án:** B. **Giải thích:** Nhãn được giữ lại để người dùng xác định trường khi kiểm tra dữ liệu và giúp công nghệ hỗ trợ nhận diện trường.

### Câu 3

Chữ thông thường có tỷ lệ tương phản 4,499:1 với nền. Kết luận nào đúng theo ngưỡng WCAG 2.2 mức AA cho trường hợp không có ngoại lệ?

A. Đạt vì có thể làm tròn thành 4,5  
B. Đạt vì vượt 3:1  
C. Chưa đạt ngưỡng 4,5:1  
D. Không cần đo nếu chữ đủ đậm

**Đáp án:** C. **Giải thích:** Cần so sánh tỷ lệ chưa làm tròn với ngưỡng 4,5:1. Ngưỡng 3:1 áp dụng cho chữ lớn theo định nghĩa của tiêu chí.

### Câu 4

Một biểu mẫu báo lỗi bằng viền đỏ quanh ô email. Cải tiến nào giúp người dùng sửa lỗi?

A. Tăng độ bão hòa của màu đỏ  
B. Thêm hoạt ảnh nhấp nháy  
C. Xóa dữ liệu đã nhập ngay lập tức  
D. Hiển thị thông báo nêu lỗi và cách sửa, liên kết với trường

**Đáp án:** D. **Giải thích:** Văn bản giúp nhận biết lỗi mà không cần dựa vào màu, đồng thời chỉ dẫn bước sửa.

### Câu 5

Khi phóng to đến 200%, chữ trên nút bị cắt. Nên làm gì trước?

A. Cho vùng chứa thích ứng với nội dung và kiểm tra lại thao tác  
B. Tắt khả năng phóng to  
C. Thu nhỏ toàn bộ chữ để giữ nguyên bố cục  
D. Đổi màu nền của nút

**Đáp án:** A. **Giải thích:** Vùng chứa linh hoạt giúp giữ nội dung và chức năng khi chữ lớn hơn. Đổi màu không khắc phục việc chữ bị cắt.

### Câu 6

Cách nào kiểm tra người dùng có hiểu thông báo lỗi hay không?

A. Chỉ đo số từ trong thông báo  
B. Giao nhiệm vụ có lỗi và quan sát họ sửa như thế nào  
C. Chỉ kiểm tra tên lớp CSS  
D. Hỏi người viết nội dung xem họ có thích câu chữ không

**Đáp án:** B. **Giải thích:** Quan sát việc sửa lỗi cho thấy người dùng có hiểu thông báo và tìm được hành động tiếp theo hay không.

### Câu 7

Phát biểu sau đúng hay sai? “Dùng `aria-invalid` giúp báo trạng thái lỗi của trường cho công nghệ hỗ trợ.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Thuộc tính biểu thị trạng thái không hợp lệ. Người dùng vẫn cần lời giải thích phù hợp để biết cách sửa.

### Câu 8

Phát biểu sau đúng hay sai? “Chỉ cần giao diện trông rõ trên một màn hình lớn là đủ để kết luận văn bản dễ tiếp cận.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Cần kiểm tra thêm độ tương phản, khả năng phóng to, bố cục hẹp và cách công nghệ hỗ trợ nhận thông tin.

### Câu 9

Một liên kết có tên “Xem thêm” trong danh sách nhiều liên kết giống nhau. Cách sửa nào phù hợp nhất?

A. Đổi màu liên kết thành xám nhạt  
B. Xóa tiêu đề của phần chứa liên kết  
C. Đặt tên theo nội dung đích, như “Xem chính sách đổi trả”  
D. Thêm dấu chấm than vào cuối nhãn

**Đáp án:** C. **Giải thích:** Tên mô tả đích giúp người đọc nhận ra liên kết ngay cả khi xem danh sách liên kết riêng.

### Câu 10

Khi chuyển giao diện sang chiều rộng hẹp, đoạn văn thông thường nên được kiểm tra theo cách nào?

A. Giữ mọi dòng trên một hàng bằng mọi giá  
B. Chỉ kiểm tra màu thương hiệu  
C. Ẩn đoạn văn nếu không đủ chỗ  
D. Kiểm tra chữ xuống dòng và nội dung vẫn đọc được

**Đáp án:** D. **Giải thích:** Văn bản thông thường cần ngắt dòng theo vùng hiển thị. Hãy kiểm tra cả việc mất nội dung và nhu cầu cuộn ngang để đọc từng dòng.

### Câu 11

Vì sao nên liên kết hướng dẫn định dạng với trường nhập?

**Đáp án:** Liên kết giúp công nghệ hỗ trợ xác định hướng dẫn thuộc trường nào. Người dùng có thể biết định dạng cần nhập khi đến trường đó.

### Câu 12

Hãy viết lại thông báo “Thao tác thất bại” cho trường hợp người dùng chưa chọn ngày giao hàng.

**Đáp án:** Một cách viết là “Chọn ngày giao hàng để tiếp tục”. Câu này nêu hành động cần thực hiện và vị trí cần kiểm tra.

## 11. Tổng kết kiến thức

- Viết nhãn và liên kết theo mục đích, dùng thuật ngữ nhất quán.
- Giữ hướng dẫn cần thiết dễ tìm và liên kết với trường nhập.
- Nêu lỗi bằng chữ, chỉ rõ cách sửa và kiểm tra thông báo với công nghệ hỗ trợ.
- Đo tương phản theo tiêu chí áp dụng, kiểm tra khi phóng to và thu hẹp bố cục.
- Quan sát người dùng thực hiện nhiệm vụ để tìm điểm còn vướng.

## 12. Tài liệu tham khảo

1. [W3C – WCAG 2.2](https://www.w3.org/TR/WCAG22/) — tiêu chuẩn và các tiêu chí về tương phản, thay đổi kích thước chữ, bố cục và lỗi nhập liệu.
2. [W3C – Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) — giải thích ngưỡng tương phản và cách hiểu chữ lớn.
3. [W3C – Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow) — hình minh họa và ví dụ bố cục khi thu hẹp.
4. [W3C – Writing for Web Accessibility](https://www.w3.org/WAI/tips/writing/) — hướng dẫn viết tiêu đề, liên kết và thông báo rõ nghĩa.
5. [W3C – Labeling Controls](https://www.w3.org/WAI/tutorials/forms/labels/) — ví dụ liên kết nhãn với trường nhập.
6. [W3C – Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification) — giải thích cách xác định lỗi nhập liệu bằng văn bản.

