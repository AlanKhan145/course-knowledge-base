---
id: design-tokens--bai-004
title: "Xây dựng thang màu cho Design System"
description: "Thiết kế thang màu primitive, ánh xạ sang token ngữ nghĩa và kiểm tra độ tương phản trong Figma."
order: 4
difficulty: beginner
language: vi
tags: [figma, design-system, design-tokens, color, accessibility]
objectives:
  - Giải thích vai trò của thang màu và token primitive.
  - Xây dựng một thang màu từ sáng đến tối với mã HEX nhất quán.
  - Ánh xạ màu sang token ngữ nghĩa và token thành phần.
  - Tính và kiểm tra độ tương phản cho văn bản trên nền.
assessment: true
---

# 004 — Xây dựng thang màu cho Design System

> [!SUMMARY]
> Thang màu cung cấp các sắc độ có tổ chức để thiết kế giao diện nhất quán. Hãy bắt đầu từ nhu cầu của sản phẩm, ánh xạ màu qua token ngữ nghĩa và đo tương phản trên các cặp màu thực tế.

## 1. Tổng quan

| Thuộc tính | Nội dung |
| --- | --- |
| Module | Design Tokens & Variables Setup |
| Tên bài học | Color Scales for our Design System |
| Thời điểm bắt đầu | 7:41 trong video đầy đủ |
| Lớp token trọng tâm | Brand / Primitive |
| Công cụ thực hành | Figma Variables |

Khi mỗi màn hình tự chọn mã HEX, hai nút cùng chức năng có thể mang hai màu gần giống nhau. Việc đổi màu thương hiệu hoặc sửa lỗi tương phản khi đó đòi hỏi tìm và cập nhật nhiều nơi. Một thang màu có tên gọi nhất quán giúp nhóm thiết kế và phát triển cùng tham chiếu một bộ giá trị.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể

- [ ] Giải thích ý nghĩa của các mức như 50, 500 và 900.
- [ ] Chọn họ màu theo nhu cầu thương hiệu, trung tính và phản hồi.
- [ ] Tạo biến màu trong Figma và liên kết các biến bằng alias.
- [ ] Tính tỷ lệ tương phản của hai màu sRGB và đối chiếu ngưỡng WCAG.
- [ ] Kiểm tra một nút hoặc thông báo trong cả chế độ sáng và tối nếu sản phẩm hỗ trợ.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết cách chọn một layer, chỉnh Fill và đọc mã HEX trong Figma. Mã như `#7C3AED` biểu diễn ba kênh đỏ, lục và lam ở dạng thập lục phân. Nếu chưa dùng Variables, hãy xem [tổng quan về biến, collection và mode của Figma](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes).

## 4. Thử đoán trước

1. Nếu hai màu cùng mang số 500, chúng có chắc chắn tạo độ tương phản giống nhau với chữ trắng không?
2. Nếu đổi màu thương hiệu, điều gì xảy ra với nút đang tham chiếu một token ngữ nghĩa?

Giữ lại câu trả lời để đối chiếu với ví dụ đo màu và sơ đồ ánh xạ ở dưới.

## 5. Color scale và các nhóm màu

### 5.1. Thang màu và mức màu

**Color scale** hay **color ramp** là tập hợp các màu thuộc một họ, thường được sắp xếp từ sáng đến tối. Số trong tên biểu thị vị trí tương đối theo quy ước của hệ thống. Mức 500 thường được chọn làm màu cơ sở, nhưng không có nghĩa độ sáng bằng 50%.

Bảng dưới đây là một thang tím minh họa dùng xuyên suốt bài. Mã HEX là giá trị ví dụ, không phải bộ màu bắt buộc cho mọi sản phẩm.

| Token | HEX | Vai trò có thể xem xét |
| --- | --- | --- |
| `purple/50` | `#F5F3FF` | Nền tím rất nhạt |
| `purple/100` | `#EDE9FE` | Nền nhạt |
| `purple/200` | `#DDD6FE` | Viền nhẹ khi phù hợp |
| `purple/300` | `#C4B5FD` | Trang trí hoặc nhấn nhẹ |
| `purple/400` | `#A78BFA` | Điểm nhấn sáng |
| `purple/500` | `#7C3AED` | Màu thương hiệu cơ sở |
| `purple/600` | `#6D28D9` | Nút khi hover |
| `purple/700` | `#5B21B6` | Nút khi pressed |
| `purple/800` | `#4C1D95` | Màu tím tối |
| `purple/900` | `#2E1065` | Sắc tối nhất trong thang này |

Các vai trò ở cột cuối là gợi ý. Khi dùng cho chữ, viền chức năng hoặc nút, hãy kiểm tra màu với nền thực tế.

![Dải sắc tím chuyển giữa đen, tím và trắng](https://upload.wikimedia.org/wikipedia/commons/7/78/Purple_tints_and_shades.svg "Minh họa sắc tím sáng và tối")

*Hình 1. Dải sắc tím giúp hình dung sự thay đổi sáng tối. Hình này chuyển màu liên tục và có chiều từ tối sang sáng, còn bảng token ở trên dùng các bước rời rạc theo chiều ngược lại. Hình của Justin Anthony Knapp, [Wikimedia Commons, CC0](https://commons.wikimedia.org/wiki/File:Purple_tints_and_shades.svg).*

### 5.2. Chọn nhóm màu theo nhu cầu

Màu primitive mô tả giá trị màu. Ý nghĩa như lỗi hay thành công được đặt ở lớp ngữ nghĩa, vì cùng một màu có thể phục vụ nhiều vai trò.

| Nhóm | Họ màu ví dụ | Nhu cầu thường gặp |
| --- | --- | --- |
| Brand | Tím | Hành động chính, nhận diện thương hiệu |
| Neutral | Xám | Văn bản, nền, đường phân cách |
| Error | Đỏ | Thông báo lỗi, trường nhập không hợp lệ |
| Success | Xanh lá | Xác nhận hoàn tất |
| Warning | Cam hoặc vàng | Cảnh báo cần chú ý |
| Information | Xanh dương | Thông báo và hướng dẫn |

Một sản phẩm chưa có thông báo cảnh báo có thể chưa cần thang cam đầy đủ. Khi bổ sung, hãy ghi rõ trường hợp sử dụng và kiểm tra các cặp màu liên quan. Các màu trạng thái cần đi kèm nhãn hoặc dấu hiệu trực quan khác để người dùng nhận biết được ý nghĩa.

### 5.3. Số bước và cách đặt tên

Có thể dùng dãy `50, 100, 200, …, 900` hoặc dãy `100, 200, …, 900`. Với sản phẩm nhỏ, các mức `100, 300, 500, 700, 900` có thể đủ nếu chúng đáp ứng những cặp màu cần dùng. Sản phẩm có nhiều trạng thái có thể cần thêm mức trung gian.

Giữ cùng quy tắc đặt tên giữa các họ màu. Hai mức 500 ở hai họ có thể khác nhau đáng kể về độ chói tương đối và cảm nhận sáng. Chọn theo kết quả đo và ngữ cảnh sử dụng, đặc biệt khi đặt chữ trắng lên nền vàng hoặc xanh.

## 6. Kiến trúc token màu

```mermaid
flowchart TD
    P["Primitive<br/>color/purple/500"] --> S["Semantic<br/>action/primary/default"]
    S --> C["Component token<br/>button/primary/background"]
    C --> U["Nút chính"]
    P --> I["Semantic<br/>brand/accent"]
```

Primitive lưu giá trị cụ thể như `#7C3AED`. Semantic mô tả mục đích sử dụng, còn token thành phần có thể ánh xạ tiếp sang thuộc tính của một component. Trong hệ thống nhỏ, component cũng có thể dùng trực tiếp token semantic nếu lớp token thành phần chưa mang lại lợi ích.

Ví dụ ánh xạ trong một thiết kế cụ thể

| Collection | Biến | Giá trị hoặc tham chiếu |
| --- | --- | --- |
| Brand | `color/purple/500` | `#7C3AED` |
| Semantic | `action/primary/default` | Alias đến `Brand / color/purple/500` |
| Components | `button/primary/background` | Alias đến `Semantic / action/primary/default` |

Dấu `/` trong tên giúp tổ chức nhóm biến trong Figma. Tên collection ở cột tham chiếu chỉ rõ biến thuộc bộ nào. Khi đổi giá trị primitive, các alias tham chiếu đến nó nhận giá trị mới trong ngữ cảnh mode tương ứng. Sau mỗi thay đổi, cần kiểm tra lại những thành phần bị ảnh hưởng.

## 7. Xây dựng thang màu

### 7.1. Chọn màu cơ sở và các mức

Bắt đầu từ màu nhận diện đã được phê duyệt hoặc một màu thử nghiệm. Xác định những nơi cần nền, chữ, viền và trạng thái tương tác. Tạo các mức sáng hơn và tối hơn, sau đó đặt chúng cạnh nhau để phát hiện bước quá sát hoặc thay đổi sắc bất thường.

Trộn trắng hoặc đen là cách thử nhanh. Khi tinh chỉnh, có thể điều chỉnh cả sắc màu, độ bão hòa và độ sáng. Nếu dùng không gian màu khác như OKLCH, hãy kiểm tra màu sau khi chuyển sang sRGB cho những nền tảng cần HEX. Độ chói tương đối WCAG và độ sáng cảm nhận của các mô hình màu là những đại lượng khác nhau.

### 7.2. Đọc đồ thị độ chói

Đồ thị thể hiện độ chói tương đối sRGB của các mã HEX trong bảng tím. Trục ngang là mức token theo thứ tự, các vị trí cách đều nhau trên hình. Trục dọc là độ chói tương đối từ 0 đến 1.

```mermaid
xychart-beta
    title "Độ chói tương đối của thang tím"
    x-axis ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
    y-axis "Độ chói" 0 --> 1
    line [0.9073, 0.8344, 0.7062, 0.5188, 0.3358, 0.1343, 0.0978, 0.0669, 0.0459, 0.0189]
```

Độ chói giảm dần trong ví dụ này. Đường cong giúp phát hiện một bước tăng ngược hoặc một đoạn thay đổi nhỏ. Khoảng cách độ chói giữa các điểm không phải thước đo đầy đủ cho khoảng cách màu mà mắt cảm nhận.

## 8. Tương phản và khả năng tiếp cận

### 8.1. Ngưỡng cần biết

Theo WCAG 2.2, tiêu chí 1.4.3 mức AA yêu cầu tỷ lệ ít nhất 4,5:1 cho văn bản thông thường và 3:1 cho văn bản cỡ lớn. Văn bản cỡ lớn thường là ít nhất 18 pt thường hoặc 14 pt đậm. Tiêu chí 1.4.11 mức AA yêu cầu ít nhất 3:1 với thông tin thị giác cần thiết để nhận biết thành phần giao diện hoặc đối tượng đồ họa, so với màu liền kề theo điều kiện của tiêu chí.

| Trường hợp | Ngưỡng liên quan |
| --- | --- |
| Chữ thông thường, AA | 4,5:1 |
| Chữ cỡ lớn, AA | 3:1 |
| Chữ thông thường, AAA | 7:1 |
| Chữ cỡ lớn, AAA | 4,5:1 |
| Thông tin phi văn bản cần thiết, AA | 3:1 với màu liền kề |

WCAG có ngoại lệ, chẳng hạn chữ trong logo và chữ thuộc thành phần không hoạt động theo tiêu chí 1.4.3. Với focus, hãy kiểm tra cả khả năng nhìn thấy chỉ báo và các tiêu chí liên quan đến focus trong giao diện thực tế.

![Biểu đồ các ngưỡng tương phản với màu đen và trắng trong không gian RGB](https://upload.wikimedia.org/wikipedia/commons/4/4c/WCAG_contrast_ratio_thresholds.svg "Các đường ngưỡng tương phản WCAG")

*Hình 2. Các đường biểu thị ngưỡng 3:1, 4,5:1 và 7:1 khi so màu sRGB với đen hoặc trắng. Hình của CMG Lee, [Wikimedia Commons, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:WCAG_contrast_ratio_thresholds.svg), dùng nguyên bản. Xem [giấy phép](https://creativecommons.org/licenses/by-sa/4.0/).*

### 8.2. Tính tỷ lệ tương phản

Với hai màu có độ chói tương đối `L_{light}` và `L_{dark}`, tỷ lệ là

$$
\mathrm{Contrast} = \frac{L_{light}+0.05}{L_{dark}+0.05}.
$$

Giá trị nằm trong khoảng 1:1 đến 21:1. Để tính độ chói sRGB, chuẩn hóa mỗi kênh về khoảng 0–1, chuyển sang giá trị tuyến tính theo công thức WCAG rồi tính `L = 0.2126R + 0.7152G + 0.0722B`. Các kênh trong biểu thức cuối là giá trị đã tuyến tính hóa.

Ví dụ đo chữ trắng trên nền tím

| Nền | Tương phản với chữ trắng | Chữ thường AA |
| --- | ---: | --- |
| `#A78BFA` (400) | 2,72:1 | Không đạt |
| `#7C3AED` (500) | 5,70:1 | Đạt |
| `#6D28D9` (600) | 7,10:1 | Đạt |

Các tỷ lệ được làm tròn để hiển thị. Khi quyết định đạt ngưỡng, dùng giá trị chưa làm tròn. Kết quả chỉ áp dụng cho các cặp màu này, với màu đặc và không trong suốt.

### 8.3. Trạng thái cần có dấu hiệu ngoài màu

Một trường email bị lỗi nên có thông báo rõ như “Email không hợp lệ. Hãy nhập theo dạng name@example.com.” Có thể bổ sung biểu tượng cảnh báo và liên kết thông báo với trường nhập bằng ngữ nghĩa phù hợp. Viền đỏ đơn lẻ có thể khiến người dùng khó xác định lỗi. WCAG 1.4.1 yêu cầu màu sắc không là phương tiện trực quan duy nhất để truyền đạt thông tin.

## 9. Thực hành trong Figma

### 9.1. Tạo primitive và alias

1. Tạo các color variable, rồi tạo hoặc chọn collection tên **Brand** trong Variables.
2. Đặt tên theo nhóm như `color/purple/50` đến `color/purple/900` và nhập các mã trong bảng ở mục 5.1. Thêm gray và các họ feedback khi có nhu cầu.
3. Tạo collection **Semantic** và biến `action/primary/default`. Dùng **Create alias** trên giá trị để chọn `Brand / color/purple/500`.
4. Tạo thêm `action/primary/hover` và `action/primary/pressed`, lần lượt tham chiếu mức 600 và 700 trong ví dụ.
5. Gắn Fill của các variant nút vào biến tương ứng. Gắn chữ trắng và kiểm tra độ tương phản của từng trạng thái.

Tên menu có thể thay đổi theo giao diện Figma. Tài liệu [Create and manage variables and collections](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections) hướng dẫn tạo collection và alias.

### 9.2. Kiểm tra Light Mode và Dark Mode

Nếu hỗ trợ hai chế độ, có thể tạo mode Light và Dark trong collection Semantic, rồi ánh xạ mỗi biến sang primitive phù hợp. Khả năng tạo thêm mode phụ thuộc gói Figma. Ví dụ dưới đây minh họa cách thử ánh xạ, cần kiểm tra lại với các màu nền và chữ thực tế.

| Biến semantic | Light | Dark |
| --- | --- | --- |
| `surface/page` | `gray/50` | `gray/900` |
| `text/primary` | `gray/900` | `gray/50` |
| `action/primary/default` | `purple/500` | `purple/300` |

Trong ví dụ Dark, nền nút sáng hơn nên có thể cần đổi màu chữ nút sang màu tối. Kiểm tra riêng từng cặp màu và cả hover, pressed, focus. Xem [Modes for variables](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables/) để biết cách áp dụng mode cho layer.

## 10. Ví dụ có lời giải

**Bài toán** Một nút dùng chữ trắng. Nhà thiết kế đang cân nhắc `purple/400` và `purple/500` cho nền ở trạng thái mặc định. Chọn màu đạt WCAG AA cho chữ thường trong hai lựa chọn.

1. Tra bảng token để lấy `#A78BFA` và `#7C3AED`.
2. Tính tương phản với `#FFFFFF`. Kết quả lần lượt khoảng 2,72:1 và 5,70:1.
3. Chọn mức 500 vì vượt ngưỡng 4,5:1. Gán qua `action/primary/default` rồi kiểm tra lại khi màu thương hiệu thay đổi.

Kết quả này xác nhận tiêu chí tương phản chữ cho cặp màu đã xét. Việc đánh giá toàn bộ nút còn cần kiểm tra nhãn, focus và các trạng thái khác.

## 11. Mã Python đo màu và vẽ đồ thị

Đoạn mã sau chạy bằng Python 3 với thư viện chuẩn. Chương trình in tỷ lệ tương phản với màu trắng và tạo tệp SVG gồm các ô màu cùng đồ thị độ chói. Chạy trong thư mục bạn muốn lưu hình, sau đó mở `purple-scale.svg` bằng trình duyệt.

```python
from pathlib import Path

SCALE = {
    50: "#F5F3FF", 100: "#EDE9FE", 200: "#DDD6FE",
    300: "#C4B5FD", 400: "#A78BFA", 500: "#7C3AED",
    600: "#6D28D9", 700: "#5B21B6", 800: "#4C1D95",
    900: "#2E1065",
}


def luminance(hex_color):
    h = hex_color.lstrip("#")
    if len(h) != 6:
        raise ValueError("Cần mã HEX gồm 6 chữ số")
    rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    linear = [
        c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
        for c in rgb
    ]
    return sum(c * w for c, w in zip(linear, (0.2126, 0.7152, 0.0722)))


def contrast(a, b):
    x, y = sorted((luminance(a), luminance(b)))
    return (y + 0.05) / (x + 0.05)


def draw_scale(path):
    width, height = 860, 390
    left, right, top, bottom = 70, 810, 155, 335
    entries = list(SCALE.items())
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="0 0 {width} {height}" role="img">',
        '<title>Thang tím và độ chói tương đối</title>',
        '<rect width="100%" height="100%" fill="#FFFFFF"/>',
        '<g font-family="Arial, sans-serif" fill="#242039">',
        '<text x="24" y="30" font-size="21" font-weight="bold">'
        'Thang màu tím</text>',
    ]
    for i, (step, color) in enumerate(entries):
        x = 24 + i * 81
        parts.append(
            f'<rect x="{x}" y="48" width="78" height="45" rx="5" '
            f'fill="{color}" stroke="#D0CDD8"/>'
            f'<text x="{x + 39}" y="111" font-size="13" '
            f'text-anchor="middle">{step}</text>'
            f'<text x="{x + 39}" y="129" font-size="10" '
            f'text-anchor="middle">{color}</text>'
        )
    for tick in (0, 0.25, 0.5, 0.75, 1):
        y = bottom - tick * (bottom - top)
        parts.append(
            f'<path d="M {left} {y} H {right}" stroke="#E1DDE8"/>'
            f'<text x="{left - 9}" y="{y + 4}" font-size="12" '
            f'text-anchor="end">{tick:g}</text>'
        )
    points = []
    for i, (step, color) in enumerate(entries):
        x = left + i * (right - left) / (len(entries) - 1)
        y = bottom - luminance(color) * (bottom - top)
        points.append((x, y))
        parts.append(
            f'<text x="{x}" y="355" font-size="12" '
            f'text-anchor="middle">{step}</text>'
        )
    coords = " ".join(f"{x:.2f},{y:.2f}" for x, y in points)
    parts.append(
        f'<polyline points="{coords}" fill="none" '
        'stroke="#5B21B6" stroke-width="3" stroke-linejoin="round"/>'
    )
    for x, y in points:
        parts.append(
            f'<circle cx="{x:.2f}" cy="{y:.2f}" r="4" '
            'fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.5"/>'
        )
    parts.extend([
        '<text x="70" y="380" font-size="12">Mức token</text>',
        '<text x="80" y="151" font-size="12">Độ chói tương đối</text>',
        '</g></svg>',
    ])
    Path(path).write_text("".join(parts), encoding="utf-8")


for step, color in SCALE.items():
    ratio = contrast(color, "#FFFFFF")
    print(f"Purple {step}: {ratio:.2f}:1 với chữ trắng")

draw_scale("purple-scale.svg")
```

Hàm `luminance` chuyển sRGB sang giá trị tuyến tính trước khi tính độ chói. Hàm `contrast` sắp xếp hai giá trị để màu sáng luôn nằm ở tử số. Đồ thị dùng đúng các giá trị đó, vì vậy thay mã trong `SCALE` sẽ cập nhật cả hình và kết quả đo.

> [!TIP]
> Để dùng hình trong một bài Markdown khác, đặt tệp SVG cạnh bài rồi chèn bằng cú pháp `![Thang tím và đồ thị độ chói](./purple-scale.svg)`. Tệp SVG do đoạn mã tạo khi bạn chạy chương trình.

## 12. Lỗi thường gặp và cách xử lý

| Lỗi | Cách xử lý |
| --- | --- |
| Chọn nhiều HEX gần giống nhau cho từng màn hình | Kiểm kê và quy về mức có sẵn nếu phù hợp |
| Tạo quá nhiều họ màu chưa có nhu cầu | Ghi trường hợp sử dụng trước khi thêm |
| Dùng một mức primitive cho mọi trạng thái | Tạo token theo vai trò và kiểm tra từng trạng thái |
| Chọn chữ chỉ bằng mắt | Đo tỷ lệ trên nền thực tế |
| Dùng màu đỏ làm dấu hiệu lỗi duy nhất | Thêm nội dung lỗi và dấu hiệu dễ nhận biết |
| Cho rằng cùng mức 500 có cùng độ chói | Tính lại cho từng mã màu |

## 13. Bài thực hành

**Đề bài** Thiết kế một nút chính và một thông báo lỗi cho ứng dụng đăng ký.

- [ ] Tạo thang tím và tối thiểu hai màu đỏ phục vụ nền và chữ lỗi.
- [ ] Tạo alias cho nền nút mặc định, hover, pressed và nội dung thông báo lỗi.
- [ ] Gắn biến vào các component và ghi lại mã HEX đã phân giải.
- [ ] Đo tương phản của chữ trên nền nút và chữ lỗi trên nền thông báo.
- [ ] Nếu có Dark Mode, chuyển mode và đo lại các cặp màu.

<details>
<summary>Đối chiếu sau khi tự làm</summary>

Một phương án dùng `purple/500` cho nút mặc định, `purple/600` cho hover và `purple/700` cho pressed, với chữ trắng. Ba cặp đều đạt 4,5:1 theo các giá trị trong bài. Với thông báo lỗi, chọn một đỏ rất nhạt làm nền và đỏ tối làm chữ, đo tỷ lệ thực tế rồi thêm tiêu đề và nội dung hướng dẫn sửa lỗi. Ghi lại kết quả cho từng mode.

</details>

## 14. Câu hỏi ôn tập

### Câu 1

Vì sao nên dùng tên `purple/500` trong lớp primitive?

A. Để thể hiện họ màu và vị trí theo quy ước của thang.  
B. Để đảm bảo màu có độ chói bằng 0,5.  
C. Để tự động đạt WCAG AA.  
D. Để mô tả chính xác nút đang hover.

**Đáp án:** A. **Giải thích:** Tên thể hiện họ và mức màu. Độ chói, tương phản và trạng thái sử dụng cần được xác định riêng.

### Câu 2

Khi màu thương hiệu thay đổi, lớp nào thường giữ nguyên tên để component tiếp tục tham chiếu?

A. Tên tệp ảnh chứa màu cũ.  
B. Mã HEX cũ.  
C. Token semantic như `action/primary/default`.  
D. Giá trị độ chói cũ.

**Đáp án:** C. **Giải thích:** Tên ngữ nghĩa giữ vai trò ổn định. Có thể cập nhật alias hoặc giá trị primitive rồi kiểm tra các nơi bị ảnh hưởng.

### Câu 3

Nút có chữ trắng, nền `#A78BFA` đạt khoảng 2,72:1. Cần làm gì để đạt AA cho chữ thường?

A. Giữ nguyên vì nền thuộc mức 400.  
B. Chọn nền có tương phản ít nhất 4,5:1 với chữ, chẳng hạn `#7C3AED`.  
C. Chỉ tăng khoảng cách giữa chữ và viền.  
D. Đổi tên token thành `purple/700`.

**Đáp án:** B. **Giải thích:** Mã `#7C3AED` cho khoảng 5,70:1 với chữ trắng. Tên token và khoảng cách không làm thay đổi tỷ lệ màu.

### Câu 4

Sản phẩm chưa có chức năng cảnh báo. Cách khởi đầu phù hợp là gì?

A. Tạo toàn bộ họ vàng với 20 mức.  
B. Dùng màu lỗi cho mọi cảnh báo tương lai.  
C. Tạo tất cả các màu của bánh xe màu.  
D. Ưu tiên các họ đang dùng và bổ sung màu cảnh báo khi có nhu cầu rõ ràng.

**Đáp án:** D. **Giải thích:** Bộ màu nhỏ dễ quản trị hơn khi chưa có trường hợp sử dụng. Có thể mở rộng khi yêu cầu sản phẩm xuất hiện.

### Câu 5

Trong Figma, alias của một biến màu dùng để làm gì?

A. Tham chiếu giá trị của một biến màu khác.  
B. Tự tạo toàn bộ thang màu từ một mã HEX.  
C. Tự xác nhận mọi cặp màu đạt WCAG.  
D. Tạo một hình ảnh cố định của màu.

**Đáp án:** A. **Giải thích:** Alias liên kết với biến cùng kiểu. Việc chọn sắc độ và đo tương phản vẫn cần thực hiện riêng.

### Câu 6

Khi chuyển sang Dark Mode, nền nút đổi từ tím tối sang tím sáng. Việc nào cần kiểm tra ngay?

A. Chỉ thứ tự số của token.  
B. Chỉ tên collection.  
C. Tương phản giữa chữ nút và nền mới.  
D. Số lượng layer trong trang.

**Đáp án:** C. **Giải thích:** Chữ trắng có thể khó đọc trên nền sáng. Hãy đo cặp mới và điều chỉnh màu chữ hoặc nền khi cần.

### Câu 7 — Đúng hay sai

Hai màu có cùng mức 500 ở hai họ khác nhau luôn có cùng độ chói.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Số là quy ước vị trí. Độ chói phụ thuộc các kênh sRGB của từng màu.

### Câu 8 — Đúng hay sai

Một thông báo lỗi chỉ đổi viền sang đỏ đã đủ để truyền đạt trạng thái lỗi cho mọi người dùng.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Cần thêm dấu hiệu như thông báo lỗi rõ ràng và liên kết thông báo với trường nhập.

### Câu 9 — Đúng hay sai

Để kết luận một cặp chữ và nền đạt ngưỡng 4,5:1, nên dùng kết quả tính chưa làm tròn.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Giá trị thấp hơn ngưỡng không đạt, kể cả khi làm tròn để hiển thị thành 4,5.

### Câu 10 — Đúng hay sai

Một component luôn cần thêm lớp token riêng dù hệ thống nhỏ và token semantic đã đủ dùng.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Có thể gắn trực tiếp token semantic vào component. Thêm lớp ánh xạ khi nó giúp quản lý nhu cầu cụ thể.

## 15. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi từ mã HEX đến nền nút bằng một ví dụ.
2. Vì sao màu cùng số 500 vẫn cần được đo tương phản riêng?
3. Hãy nêu một trường hợp bạn sẽ thêm mức màu mới và một trường hợp nên dùng mức có sẵn.

## 16. Tóm tắt kiến thức

- Thang màu tổ chức các sắc độ bằng tên nhất quán từ sáng đến tối.
- Primitive lưu giá trị màu, semantic mô tả mục đích và component có thể dùng thêm lớp ánh xạ.
- Chọn số họ màu và mức màu theo nhu cầu sản phẩm.
- Đo tương phản trên từng cặp màu và từng mode, đồng thời cung cấp dấu hiệu ngoài màu cho các trạng thái.

## 17. Tài liệu tham khảo

1. [Figma — Create and manage variables and collections](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections) — tạo collection, nhóm biến và alias.
2. [Figma — Modes for variables](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables/) — sử dụng mode trong thiết kế.
3. [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/) — tiêu chí 1.4.1, 1.4.3 và 1.4.11 cùng định nghĩa độ chói tương đối.
4. [W3C — Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) — ví dụ về tương phản cho thành phần giao diện.
5. [Tailwind CSS — Colors](https://tailwindcss.com/docs/colors) — tham khảo cách tổ chức nhiều họ và mức màu.
6. [Wikimedia Commons — Purple tints and shades](https://commons.wikimedia.org/wiki/File:Purple_tints_and_shades.svg) và [WCAG contrast ratio thresholds](https://commons.wikimedia.org/wiki/File:WCAG_contrast_ratio_thresholds.svg) — trang nguồn và thông tin giấy phép hình minh họa.

