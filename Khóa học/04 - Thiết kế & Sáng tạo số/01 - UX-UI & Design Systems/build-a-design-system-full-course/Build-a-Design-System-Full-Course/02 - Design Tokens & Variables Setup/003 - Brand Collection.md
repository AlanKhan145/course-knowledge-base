---
id: design-tokens-variables--003-brand-collection
title: "003 — Brand Collection"
description: "Xây dựng bộ token cơ sở trong Figma, tổ chức thang màu, số và typography để các tầng ngữ nghĩa tham chiếu."
order: 3
difficulty: beginner
language: vi
tags: [figma, design-tokens, variables, design-system, typography, accessibility]
objectives:
  - Phân biệt primitive token, semantic token và token dành cho component.
  - Tạo collection Brand với biến màu, số và chuỗi trong Figma.
  - Kiểm tra chuỗi alias và độ tương phản của các cặp màu ví dụ.
prerequisites:
  - Biết chọn layer và chỉnh Fill trong Figma.
  - Nhận biết mã màu HEX và kích thước cơ bản.
assessment: true
---

# 003 — Brand Collection

> [!SUMMARY] Tóm tắt
> Brand Collection lưu các giá trị thiết kế cơ sở như màu, số và tên font. Các collection ngữ nghĩa tham chiếu những giá trị này để component dùng được cùng một hệ thống token.

## 1. Tổng quan

Khi nhiều màn hình cùng dùng một màu xanh, việc nhập mã HEX vào từng nút khiến các màn hình dễ lệch màu khi thương hiệu thay đổi. Design token giúp đặt tên cho giá trị và tạo liên kết có thể cập nhật. Trong bài này, bạn sẽ xây dựng collection **Brand** làm tầng giá trị cơ sở, sau đó theo dõi cách một token đi qua tầng **Alias** và **Mapped** đến component.

| Thuộc tính | Nội dung |
|---|---|
| Module | Design Tokens & Variables Setup |
| Thứ tự | 003 |
| Thời điểm bắt đầu trong video | 04:17 |
| Chủ đề | Brand Collection trong Figma |
| Trọng tâm | Primitive token, Figma Variables, alias và khả năng bảo trì |

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tự kiểm tra các mục sau.

- [ ] Giải thích được vai trò của Brand trong kiến trúc token ba tầng.
- [ ] Phân loại được tên token theo giá trị, ngữ nghĩa và component.
- [ ] Tạo thang màu, thang số và biến chuỗi cho font trong Figma.
- [ ] Tạo alias trỏ đến primitive và kiểm tra giá trị trong component.
- [ ] Tính hoặc kiểm tra được độ tương phản của một cặp màu chữ và nền.

## 3. Kiến thức cần chuẩn bị

Bạn cần biết thao tác cơ bản với layer, Fill và component trong Figma. Mã HEX như `#1570EF` biểu diễn ba kênh màu RGB trong không gian màu sRGB khi dùng theo quy ước CSS. Với token số, hãy xác định đơn vị ở nơi sử dụng. Chẳng hạn, `16` có thể được ánh xạ thành `16px` cho khoảng cách trên web.

## 4. Thử đoán trước

1. Một nút đang dùng trực tiếp `#1570EF`. Nếu đổi màu thương hiệu, điều gì xảy ra với những nút khác?
2. Hai giá trị đều bằng `16` có thể dùng cho padding và cỡ chữ không? Nếu hai đại lượng cần thay đổi độc lập, nên sửa ở tầng nào?

Ghi lại dự đoán và đối chiếu sau khi xem chuỗi tham chiếu ở mục 5.

## 5. Kiến thức cốt lõi

### 5.1. Kiến trúc token ba tầng

Trong cách tổ chức của bài học, **Brand** chứa primitive token, **Alias** đặt tên theo ý nghĩa, còn **Mapped** gắn vai trò với component hoặc trạng thái cụ thể. Component sử dụng token ở tầng Mapped. Đây là một cách tổ chức phổ biến để giảng dạy, tên collection và số tầng có thể khác giữa các design system.

```mermaid
flowchart TD
    B["Brand<br/>Giá trị cơ sở"] --> A["Alias<br/>Vai trò ngữ nghĩa"]
    A --> M["Mapped<br/>Vai trò trong component"]
    M --> C["Component<br/>Button, Input, Card"]
    classDef brand fill:#E3F1FF,stroke:#2563EB,color:#153E75
    classDef alias fill:#E6F5EE,stroke:#16805D,color:#14543F
    classDef mapped fill:#FFF1D6,stroke:#B7791F,color:#70470D
    classDef ui fill:#F0EBFF,stroke:#7654C4,color:#422585
    class B brand
    class A alias
    class M mapped
    class C ui
```

Mũi tên trên biểu diễn hướng giá trị được cung cấp đến giao diện. Khi tạo alias trong Figma, bạn chọn biến ở tầng trước làm giá trị tham chiếu cho biến đang tạo. Có thể lần ngược từ component về primitive để tìm mã màu cuối cùng.

| Tầng | Ví dụ | Câu hỏi trả lời |
|---|---|---|
| Brand | `color/red/500 = #D92D20` | Sắc đỏ này có giá trị gì? |
| Alias | `color/feedback/error → color/red/500` | Màu phản hồi lỗi là màu nào? |
| Mapped | `input/error/border → color/feedback/error` | Viền ô nhập khi lỗi dùng màu nào? |
| Component | Viền của Input dùng `input/error/border` | Layer nào áp dụng token? |

### 5.2. Primitive và semantic token

Primitive token mô tả một giá trị trong thang cơ sở. Semantic token đặt tên theo chức năng và thường tham chiếu một primitive. Nhờ đó, hai vai trò có thể cùng dùng một màu hôm nay và được điều chỉnh độc lập khi cần.

| Tiêu chí | Primitive | Semantic |
|---|---|---|
| Tên ví dụ | `color/blue/600` | `color/brand/default` |
| Giá trị thường dùng | HEX hoặc số, chuỗi | Tham chiếu token khác |
| Ý nghĩa | Nhóm và mức trong thang | Vai trò sử dụng |
| Đổi theme | Có thể giữ ổn định | Có thể chọn tham chiếu theo mode |
| Liên hệ UI | Thường độc lập với UI | Có thể thuộc tầng Alias hoặc Mapped |

Trong Brand, tên `color/red/500` cho biết nhóm màu và mức sắc độ. Tên `color/feedback/error` cho biết vai trò. Tên `input/error/border` còn chỉ rõ component và trạng thái.

### 5.3. Thang màu và quy tắc đặt tên

Tổ chức màu theo họ màu và các mức có thứ tự giúp tra cứu dễ hơn. Một quy ước thường dùng là số nhỏ cho sắc sáng, số lớn cho sắc tối. Các mức cách nhau 100 tạo chỗ để bổ sung `50`, `250` hoặc `750` nếu thật sự cần.

| Token | Giá trị ví dụ |
|---|---|
| `color/red/50` | `#FFF5F5` |
| `color/red/100` | `#FEECEC` |
| `color/red/500` | `#D92D20` |
| `color/red/700` | `#912018` |
| `color/blue/50` | `#EFF8FF` |
| `color/blue/100` | `#D1E9FF` |
| `color/blue/500` | `#2E90FA` |
| `color/blue/600` | `#1570EF` |
| `color/blue/700` | `#175CD3` |

Các con số là nhãn thứ tự theo quy ước của hệ thống. Chúng không biểu thị trực tiếp độ sáng theo phần trăm và không bảo đảm độ tương phản giữa hai màu. Bảng trên chỉ liệt kê một số mức để minh họa, nên các khoảng cách giữa mức có thể không đều.

![Ví dụ bảng màu nhiều sắc độ được sắp xếp theo thang trong Figma](https://cdn.prod.website-files.com/6365d860c7b7a7191055eb8a/670c69793b3fee597bebe84e_670c68e57b2d0225cc260aa7_complete-color-palette.webp)

*Hình tham khảo về cách trình bày thang màu từ [Untitled UI](https://www.untitledui.com/blog/figma-color-palettes). Các giá trị trong bảng của bài được liệt kê riêng ở trên.*

```mermaid
flowchart LR
    L["50<br/>Sáng"] --> M["100"] --> N["200"] --> O["300"]
    O --> P["500"] --> Q["700<br/>Tối"]
    classDef light fill:#EFF8FF,stroke:#507096,color:#17324F
    classDef dark fill:#175CD3,stroke:#1748A0,color:#FFFFFF
    class L,M light
    class Q dark
```

Nếu hệ thống đang có `red/200` và `red/300`, bạn có thể thêm `red/250` mà giữ nguyên các tên cũ. Hãy kiểm tra màu mới có thực sự nằm giữa hai mức về cảm nhận thị giác. Với bảng màu lớn, nên xem cả độ sáng và sắc độ để tránh những bước chuyển đột ngột.

### 5.4. Thang số dùng chung

Một thang số gồm `0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48` có thể làm nguồn cho khoảng cách, bán kính bo góc và cỡ chữ. Ví dụ, `number/16` có giá trị 16 và có thể được tham chiếu bởi cả `spacing/medium` lẫn `font/size/body`. Tách hai alias giúp đổi cỡ chữ mà vẫn giữ nguyên padding khi thiết kế thay đổi.

```mermaid
flowchart LR
    N["Brand<br/>number/16 = 16"] --> S["Alias<br/>spacing/medium"]
    N --> F["Alias<br/>font/size/body"]
    S --> C["Mapped<br/>card/padding"]
    F --> T["Mapped<br/>body/text-size"]
```

Trong Figma, biến Number lưu một giá trị số. Khi dùng cho padding hoặc cỡ chữ, thuộc tính đích quyết định cách diễn giải giá trị. Khi chuyển sang CSS, nhóm triển khai cần thống nhất đơn vị như `px` hoặc quy đổi sang `rem` theo quy ước dự án.

### 5.5. Typography cơ sở

Có thể lưu tên font và tên kiểu font bằng biến String, chẳng hạn `Inter`, `Regular`, `Semi Bold` và `Bold`. Tên style cần khớp font thực tế đang dùng. Một số font dùng tên khác, ví dụ `SemiBold`.

| Token | Kiểu trong ví dụ | Giá trị |
|---|---|---|
| `font/family/primary` | String | `Inter` |
| `font/style/regular` | String | `Regular` |
| `font/style/semibold` | String | `Semi Bold` |
| `font/style/bold` | String | `Bold` |
| `number/16` | Number | `16` |

Tên `primary` trong ví dụ có tính quy ước thương hiệu. Nếu muốn Brand chỉ chứa tên giá trị, bạn có thể dùng `font/family/inter` và đặt vai trò `font/family/primary` ở Alias. Với nhiều thương hiệu, một collection có modes có thể ánh xạ cùng vai trò sang Inter, Roboto hoặc font khác. Kiểm tra font đã có trong môi trường thiết kế và tên style tương ứng.

Figma hỗ trợ gắn biến String vào font family và font weight hoặc style ở các thuộc tính phù hợp. Text Styles vẫn hữu ích để áp dụng đồng thời nhiều thuộc tính như cỡ chữ, chiều cao dòng và khoảng cách chữ. Một giá trị String như `Semi Bold` khác với trọng số số học `600`; khi xuất sang code cần xác định quy tắc ánh xạ.

## 6. Cách alias hoạt động trong Figma

Alias cho phép giá trị của một biến tham chiếu biến khác có kiểu tương thích. Ví dụ, một biến Color ở Alias tham chiếu một biến Color ở Brand. Khi primitive thay đổi, những thuộc tính vẫn liên kết qua chuỗi alias sẽ nhận giá trị mới. Các file dùng thư viện đã xuất bản có thể cần nhận bản cập nhật thư viện.

![Ví dụ alias màu trong Figma, từ brand-400 đến icon-default](https://help.figma.com/hc/article_attachments/32939552516375)

*Ví dụ alias trong [hướng dẫn Variables và Styles của Figma](https://help.figma.com/hc/en-us/articles/15871097384471-The-difference-between-variables-and-styles). Quan sát biến ở bên phải tham chiếu tên biến ở bên trái.*

Ví dụ với nút chính, chuỗi tham chiếu được đọc từ component về giá trị cuối cùng như sau.

```mermaid
flowchart LR
    C["Primary Button"] --> M["button/primary/background/default"]
    M --> A["color/brand/default"]
    A --> B["color/blue/600"]
    B --> V["#1570EF"]
```

Ở đây, nút dùng token Mapped. Token Mapped tham chiếu Alias, rồi Alias tham chiếu Brand. Nếu muốn đổi màu cho toàn bộ vai trò thương hiệu, bạn có thể đổi tham chiếu ở Alias. Nếu chỉ trạng thái hover cần đổi, hãy kiểm tra token hover và các nơi khác đang dùng nó trước khi chỉnh.

### 6.1. Modes và nhiều thương hiệu

Modes cho phép một biến có các giá trị hoặc tham chiếu khác nhau theo bối cảnh. Với theme sáng và tối, có thể giữ một thang Brand chung rồi đặt hai mode cho collection Alias.

| Token Alias | Light | Dark |
|---|---|---|
| `color/text/primary` | `color/neutral/900` | `color/neutral/50` |
| `color/surface/default` | `color/neutral/0` | `color/neutral/900` |

Bảng này là ví dụ ánh xạ. Màu thực tế của các token neutral cần được định nghĩa và kiểm tra tương phản. Với nhiều thương hiệu, bạn cũng có thể dùng modes cho vai trò thương hiệu hoặc tách collection khi cần quản lý độc lập. Khả năng tạo thêm modes phụ thuộc gói và quyền trong Figma.

## 7. Thực hành tạo Brand Collection

### 7.1. Tạo collection và biến cơ sở

1. Mở file Figma Design có quyền chỉnh sửa. Mở **Variables** hoặc **Local variables** từ giao diện file.
2. Tạo collection tên `Brand`. Nếu file chưa có biến, Figma có thể yêu cầu tạo biến đầu tiên trước khi tạo collection mới.
3. Tạo biến kiểu **Color** và nhập các giá trị HEX cho `color/blue/50`, `color/blue/100`, `color/blue/500`, `color/blue/600` và `color/blue/700`.
4. Tạo một số màu neutral và red theo nhu cầu. Dùng dấu `/` trong tên để nhóm biến theo cấp.
5. Tạo biến **Number** cho `number/0`, `number/4`, `number/8`, `number/12`, `number/16`, `number/24`, `number/32` và `number/48`.
6. Tạo biến **String** cho tên font và style phù hợp. Kiểm tra font có sẵn trước khi áp dụng vào text.

Tên có dấu gạch chéo giúp tổ chức biến thành nhóm. Ví dụ, `color/blue/600` thuộc nhóm `color`, trong đó có nhóm `blue`. Tên `600` là một phần tên biến.

### 7.2. Tạo alias và kiểm tra trên component

1. Tạo collection `Alias` và biến Color `color/brand/default`.
2. Trong ô giá trị của biến, chọn tùy chọn tạo alias hoặc chọn biến `Brand / color/blue/600` trong bộ chọn biến.
3. Tạo collection `Mapped` với biến Color `button/primary/background/default` tham chiếu `color/brand/default`.
4. Chọn layer nền của component Button và áp dụng biến Mapped vào Fill.
5. Trong một bản thử nghiệm, thay đổi giá trị `color/blue/600`. Kiểm tra nút cập nhật và hoàn tác nếu đây chỉ là phép thử.

Tên nút và vị trí lệnh có thể thay đổi theo giao diện Figma. Khi không thấy biến trong bộ chọn, kiểm tra kiểu dữ liệu, phạm vi áp dụng và quyền truy cập thư viện.

```mermaid
flowchart TD
    A["Tạo biến Brand"] --> B["Tạo alias trong Alias"]
    B --> C["Tham chiếu từ Mapped"]
    C --> D["Áp dụng vào Fill"]
    D --> E{"Nút cập nhật khi thử?"}
    E -- Có --> F["Kiểm tra màu và lưu"]
    E -- Không --> G["Kiểm tra liên kết và mode"]
    G --> D
```

Nếu nút không đổi, kiểm tra từng mắt xích. Một giá trị HEX nhập trực tiếp vào Fill sẽ không tự theo biến. Cũng cần xem component có đang dùng override hoặc mode khác với dự kiến hay không.

![Ví dụ tổ chức token màu và mã CSS trong tài liệu bàn giao của Figma](https://cdn.sanity.io/images/599r6htc/localized/1bc685cfda98cac2a63cd6c7b2f5309830853da0-2788x1454.png?auto=format&fit=max&h=1454&q=75&w=2788)

*Tham khảo [hướng dẫn bàn giao cho lập trình viên của Figma](https://www.figma.com/best-practices/guide-to-developer-handoff/). Cách đặt tên trong hình có thể khác ví dụ của bài.*

## 8. Kiểm tra độ tương phản

Brand cung cấp các màu để lựa chọn. Khả năng đọc phụ thuộc vào cặp màu thực tế, cỡ chữ và ngữ cảnh. Theo WCAG 2.2, tiêu chí 1.4.3 mức AA yêu cầu tương phản tối thiểu 4.5:1 cho chữ thông thường và 3:1 cho chữ lớn, với các ngoại lệ được nêu trong tiêu chuẩn. Chữ lớn thường là từ 18 pt, hoặc từ 14 pt nếu in đậm. Tiêu chí 1.4.11 có yêu cầu riêng cho các thành phần giao diện và đồ họa cần thiết để nhận biết thông tin.

Tỷ lệ tương phản được tính từ độ chói tương đối của hai màu.

$$
\text{Contrast} = \frac{L_{\text{sáng}} + 0.05}{L_{\text{tối}} + 0.05}
$$

$L$ là độ chói tương đối từ 0 đến 1 sau khi chuyển các kênh sRGB sang giá trị tuyến tính. Tỷ lệ nằm trong khoảng 1:1 đến 21:1. Khi đối chiếu ngưỡng, dùng kết quả chưa làm tròn.

| Màu chữ | Màu nền | Tương phản xấp xỉ | Chữ thường AA |
|---|---|---:|---|
| `#D92D20` | `#FFFFFF` | 4.83:1 | Đạt |
| `#D92D20` | `#FEECEC` | 4.24:1 | Chưa đạt |
| `#912018` | `#FEECEC` | 7.60:1 | Đạt |
| `#1570EF` | `#FFFFFF` | 4.57:1 | Đạt |
| `#FEECEC` | `#FFFFFF` | 1.14:1 | Chưa đạt |

Ví dụ, chữ đỏ `#D92D20` trên nền hồng nhạt `#FEECEC` chưa đạt 4.5:1 cho chữ thường. Chọn chữ `#912018` trên nền đó cho khoảng 7.60:1. Nếu nền là phần trang trí của một thông báo, hãy kiểm tra thêm chữ, biểu tượng và các dấu hiệu trạng thái cần thiết. Dùng nhãn hoặc biểu tượng cùng màu để truyền đạt lỗi.

```mermaid
flowchart TD
    A["Chọn cặp chữ và nền"] --> B["Tính tương phản"]
    B --> C{"Đạt ngưỡng áp dụng?"}
    C -- Có --> D["Kiểm tra trong UI"]
    C -- Không --> E["Chọn primitive khác"]
    E --> F["Cập nhật alias phù hợp"]
    F --> B
```

Cập nhật alias có thể ảnh hưởng nhiều component. Kiểm tra các nơi sử dụng cùng token và các trạng thái như hover, focus, pressed, disabled. Một số thành phần bị vô hiệu hóa có ngoại lệ về tương phản theo WCAG, nhưng vẫn nên kiểm tra khả năng nhận biết trạng thái trong ngữ cảnh.

### 8.1. So sánh bằng biểu đồ

Mỗi cột biểu diễn tỷ lệ của một cặp màu trong bảng. Đường ngang đánh dấu ngưỡng 4.5:1 cho chữ thông thường. Các nhãn được làm tròn để dễ đọc.

```mermaid
xychart-beta
    title "Tương phản của các cặp màu"
    x-axis ["Đỏ / trắng", "Đỏ / hồng", "Đỏ đậm / hồng", "Xanh / trắng"]
    y-axis "Tỷ lệ" 0 --> 8
    bar [4.83, 4.24, 7.60, 4.57]
    line [4.5, 4.5, 4.5, 4.5]
```

Cột thứ hai thấp hơn đường ngưỡng. Để kiểm tra một cặp màu mới, dùng tỷ lệ chưa làm tròn như trong mã Python bên dưới.

## 9. Dựng biểu đồ bằng Python

Đoạn mã dưới đây tạo hai hình bằng Matplotlib. Hình thứ nhất hiển thị đúng các sắc xanh trong bảng ví dụ. Hình thứ hai so sánh tỷ lệ tương phản của các cặp màu với ngưỡng 4.5:1. Có thể chạy trong Jupyter hoặc lưu thành tệp Python.

Cài thư viện nếu môi trường chưa có bằng lệnh sau.

```bash
python -m pip install matplotlib
```

```python
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

blues = [
    ("50", "#EFF8FF"),
    ("100", "#D1E9FF"),
    ("500", "#2E90FA"),
    ("600", "#1570EF"),
    ("700", "#175CD3"),
]

def luminance(hex_color):
    rgb = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [
        c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
        for c in rgb
    ]
    return sum(c * w for c, w in zip(linear, (0.2126, 0.7152, 0.0722)))

def contrast(a, b):
    dark, light = sorted((luminance(a), luminance(b)))
    return (light + 0.05) / (dark + 0.05)

# Hình 1 dùng các ô có chiều rộng bằng nhau để dễ so sánh.
fig, ax = plt.subplots(figsize=(9, 2.5), layout="constrained")
for i, (level, color) in enumerate(blues):
    ax.add_patch(Rectangle((i, 0.35), 0.96, 0.65,
                           facecolor=color, edgecolor="#CBD5E1"))
    ax.text(i + 0.48, 0.22, f"Blue {level}", ha="center", fontsize=10)
    ax.text(i + 0.48, 0.07, color, ha="center", fontsize=9, color="#334155")
ax.set(xlim=(0, len(blues)), ylim=(0, 1.25), title="Thang màu Blue")
ax.axis("off")
fig.savefig("blue-scale.svg", bbox_inches="tight")

# Hình 2 so sánh độ tương phản theo đúng giá trị chưa làm tròn.
pairs = [
    ("Đỏ / trắng", "#D92D20", "#FFFFFF"),
    ("Đỏ / hồng nhạt", "#D92D20", "#FEECEC"),
    ("Đỏ đậm / hồng nhạt", "#912018", "#FEECEC"),
    ("Xanh / trắng", "#1570EF", "#FFFFFF"),
]
ratios = [contrast(fg, bg) for _, fg, bg in pairs]
fig, ax = plt.subplots(figsize=(8, 3.8), layout="constrained")
colors = ["#16805D" if r >= 4.5 else "#B7791F" for r in ratios]
bars = ax.barh([name for name, _, _ in pairs], ratios, color=colors)
ax.invert_yaxis()
ax.axvline(4.5, color="#334155", linestyle="--", label="Ngưỡng 4.5:1")
ax.bar_label(bars, labels=[f"{r:.2f}:1" for r in ratios], padding=4)
ax.set(xlim=(0, 9), xlabel="Tỷ lệ tương phản", title="Kiểm tra chữ thông thường")
ax.grid(axis="x", alpha=0.18)
ax.set_axisbelow(True)
ax.legend(loc="lower right")
fig.savefig("contrast-check.svg", bbox_inches="tight")
plt.show()
```

Các tệp SVG được tạo trong thư mục đang chạy mã. Nếu cần đưa vào bài học, bạn có thể lưu chúng trong thư mục `assets/` cạnh bài và chèn bằng đường dẫn tương đối. Mã không cần tải ảnh từ Internet.

## 10. Ví dụ có lời giải

**Bài toán** — Một ứng dụng có nút chính và badge thương hiệu. Nút cần nền xanh đậm, badge cần nền xanh rất nhạt. Hãy xây chuỗi token và giải thích cách đổi màu nút.

1. Tạo `color/blue/50 = #EFF8FF` và `color/blue/600 = #1570EF` trong Brand.
2. Tạo `color/brand/subtle → color/blue/50` và `color/brand/default → color/blue/600` trong Alias.
3. Tạo `badge/brand/background → color/brand/subtle` và `button/primary/background/default → color/brand/default` trong Mapped.
4. Áp dụng hai token Mapped vào Fill tương ứng. Kiểm tra chữ trên nút và badge với màu nền thực tế.
5. Nếu chỉ nút cần đổi sắc còn badge giữ nguyên, kiểm tra những nơi dùng `color/brand/default` trước. Nếu vai trò này còn được dùng ở nơi khác, tạo hoặc điều chỉnh một alias dành riêng cho mục đích của nút khi phù hợp.

Kết quả là hai component có thể dùng hai sắc xanh khác nhau. Chuỗi tham chiếu cho biết thay đổi ở mỗi tầng sẽ lan đến những nơi nào.

## 11. Bài tự thực hành

**Đề bài** — Tạo một ô nhập có trạng thái lỗi. Dùng ba mức đỏ từ bảng ở mục 5.3 và thang số có `8`, `16`.

- [ ] Tạo biến Color và Number cần thiết trong Brand.
- [ ] Tạo alias cho màu phản hồi lỗi và khoảng cách trung bình.
- [ ] Tạo token Mapped cho viền lỗi và padding của ô nhập.
- [ ] Áp dụng token lên component, thêm thông báo lỗi bằng chữ.
- [ ] Kiểm tra tương phản của chữ thông báo với nền thực tế.
- [ ] Thử thay đổi alias màu lỗi và quan sát những nơi bị ảnh hưởng.

<details>
<summary>Xem gợi ý đối chiếu sau khi tự làm</summary>

Một cách tổ chức phù hợp là `color/feedback/error → color/red/500` và `spacing/medium → number/16`. Ở Mapped, dùng `input/error/border → color/feedback/error` và `input/padding → spacing/medium`.

Nếu dùng chữ đỏ trên nền hồng nhạt, cặp `#D92D20` và `#FEECEC` đạt khoảng 4.24:1. Có thể tạo alias riêng cho chữ lỗi trỏ đến `color/red/700`, sau đó kiểm tra cặp màu mới. Viền và chữ có yêu cầu kiểm tra riêng.

</details>

## 12. Lỗi thường gặp

| Lỗi | Cách xử lý |
|---|---|
| Đặt `color/error` trong Brand | Dùng tên sắc độ như `color/red/500`, rồi định nghĩa vai trò lỗi ở Alias. |
| Nhập HEX vào từng component | Liên kết Fill với token Mapped nếu hệ thống dùng ba tầng. |
| Tạo nhiều mức gần như giống nhau | Kiểm tra nhu cầu sử dụng và gộp các mức dư thừa. |
| Dùng cùng alias cho hai vai trò cần đổi độc lập | Tạo hai alias cùng tham chiếu một primitive khi cần. |
| Xem `600` là tên style dùng được với mọi font | Kiểm tra tên style của font và ánh xạ sang trọng số khi viết code. |
| Chỉ kiểm tra một theme | Kiểm tra các cặp màu và trạng thái trong từng mode. |
| Đổi padding trực tiếp trên canvas rồi mất liên kết | Mở thuộc tính và gắn lại biến Number nếu thao tác đã tách biến. |

Một Brand Collection lớn cần có quy ước quản lý và người chịu trách nhiệm cập nhật. Hãy tránh thêm primitive chỉ để dự phòng khi chưa có nhu cầu rõ ràng. Các nhóm có thể chọn cách chia collection khác khi hỗ trợ nhiều thương hiệu hoặc nhiều nền tảng.

## 13. Checklist kiểm tra

- [ ] Brand có nhóm màu, số và font với quy tắc đặt tên nhất quán.
- [ ] Các mức màu có thứ tự rõ ràng và còn chỗ bổ sung khi cần.
- [ ] Token cơ sở tránh tên trạng thái hoặc component trong kiến trúc đang dùng.
- [ ] Alias và Mapped trỏ đúng kiểu dữ liệu, không tạo vòng tham chiếu.
- [ ] Component thực sự liên kết với biến dự kiến.
- [ ] Cặp màu chữ và nền được kiểm tra theo ngưỡng phù hợp.
- [ ] Các mode và trạng thái quan trọng được kiểm tra.
- [ ] Quy tắc tên và đơn vị đã được thống nhất với nhóm phát triển.

## 14. Câu hỏi ôn tập

Hãy tự chọn đáp án trước khi đọc phần giải thích.

### Câu 1

Trong kiến trúc ba tầng của bài, token nào phù hợp nhất với Brand?

A. `color/blue/600 = #1570EF`  
B. `color/feedback/error → color/red/500`  
C. `button/primary/background → color/brand/default`  
D. `input/error/border → color/feedback/error`  

**Đáp án:** A. **Giải thích:** A lưu một giá trị màu theo thang. B thể hiện vai trò ngữ nghĩa, còn C và D chỉ mục đích cụ thể của component.

### Câu 2

Một thang đang có `red/200` và `red/300`. Bạn cần thêm một sắc ở giữa mà giữ tên cũ. Chọn tên nào theo quy ước của bài?

A. `red/after-300`  
B. `red/250`  
C. `red/error`  
D. `red/200-new`  

**Đáp án:** B. **Giải thích:** 250 nằm giữa 200 và 300 theo thứ tự đặt tên. A và D làm mất tính nhất quán, C gán vai trò lỗi.

### Câu 3

Cả padding của card và cỡ chữ body đang tham chiếu `number/16`. Nhóm muốn đổi riêng padding. Cách nào phù hợp?

A. Đổi `number/16` thành 20 ngay lập tức.  
B. Xóa biến số và nhập giá trị thủ công vào mọi card.  
C. Đổi alias spacing của card sang một mức số phù hợp.  
D. Đổi tên font thành `20`.  

**Đáp án:** C. **Giải thích:** Alias riêng cho phép thay đổi padding mà giữ cỡ chữ. A có thể làm đổi cả hai, B tăng công bảo trì, D sai loại dữ liệu.

### Câu 4

Chữ thường `#D92D20` trên nền `#FEECEC` có tương phản khoảng 4.24:1. Kết luận nào đúng với ngưỡng AA 4.5:1?

A. Đạt vì tỷ lệ lớn hơn 3:1.  
B. Đạt vì cả hai màu đều thuộc thang đỏ.  
C. Đạt nếu tăng độ bão hòa mà không đo lại.  
D. Chưa đạt, cần chọn cặp màu phù hợp và đo lại.  

**Đáp án:** D. **Giải thích:** Chữ thường cần ít nhất 4.5:1 trong trường hợp áp dụng tiêu chí này. Ngưỡng 3:1 áp dụng cho chữ lớn theo định nghĩa WCAG, và tên thang không quyết định tương phản.

### Câu 5

Nút không đổi màu sau khi sửa primitive. Bước kiểm tra nào hữu ích nhất?

A. Xem Fill có gắn đúng biến và lần theo chuỗi alias, mode.  
B. Đổi tên nút thành `Primary`.  
C. Tăng số lượng primitive trong Brand.  
D. Chuyển tất cả biến Color thành String.  

**Đáp án:** A. **Giải thích:** Liên kết, mode và override quyết định giá trị nút đang dùng. Các thao tác còn lại không xác minh chuỗi tham chiếu.

### Câu 6

Với theme sáng và tối, cách tổ chức nào cho phép cùng token chữ có hai tham chiếu?

A. Tạo một mã HEX duy nhất rồi dùng cho mọi nền.  
B. Tạo hai mode ở collection Alias và chọn tham chiếu phù hợp cho từng mode.  
C. Đổi mọi component thành primitive.  
D. Chỉ đổi tên collection thành `Dark`.  

**Đáp án:** B. **Giải thích:** Modes cung cấp các giá trị theo bối cảnh cho cùng biến. Đổi tên collection không tạo giá trị mode mới.

### Câu 7

**Đúng hay sai** — Token `input/error/border` mô tả mục đích cụ thể của một component.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tên chứa ô nhập, trạng thái lỗi và thuộc tính viền, phù hợp với tầng Mapped trong ví dụ.

### Câu 8

**Đúng hay sai** — Chỉ cần có thang màu Brand là mọi cặp chữ và nền tự đạt WCAG.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần kiểm tra tương phản của từng cặp thực tế theo cỡ chữ và tiêu chí áp dụng.

### Câu 9

**Đúng hay sai** — Hai alias khác vai trò có thể cùng tham chiếu một primitive.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ví dụ `spacing/medium` và `font/size/body` cùng có thể tham chiếu `number/16`, đồng thời vẫn cho phép đổi từng vai trò riêng.

### Câu 10

**Đúng hay sai** — Biến String `Semi Bold` luôn có thể thay trực tiếp cho số `600` trong mọi thuộc tính typography.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tên style và trọng số số học là hai dạng dữ liệu khác nhau. Cần kiểm tra font và thuộc tính đích để ánh xạ phù hợp.

### Câu 11

Vì sao một design system có thể đặt `font/family/primary` ở Alias khi hỗ trợ nhiều thương hiệu?

**Đáp án:** Mỗi thương hiệu có thể chọn font riêng qua mode hoặc tham chiếu phù hợp, trong khi component giữ cùng tên vai trò. Font thực tế và style vẫn cần được kiểm tra trong từng bối cảnh.

## 15. Tóm tắt kiến thức

- Brand lưu giá trị cơ sở, Alias đặt tên theo vai trò, Mapped liên kết vai trò với component trong kiến trúc của bài.
- Thang màu dùng nhãn có thứ tự, thang số và font có thể được tái sử dụng qua các alias độc lập.
- Khi đổi một token, cần xem phạm vi ảnh hưởng, kiểm tra mode và đo lại độ tương phản của giao diện.
- Figma Variables hỗ trợ liên kết và modes. Text Styles có thể kết hợp nhiều thuộc tính typography.

## 16. Tài liệu tham khảo

1. [Figma — Create and manage variables and collections](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections) — tạo collection và quản lý biến.
2. [Figma — Apply variables to designs](https://help.figma.com/hc/en-us/articles/15343107263511-Apply-variables-to-designs) — gắn biến vào thuộc tính thiết kế.
3. [Figma — Modes for variables](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables) — thiết lập và chuyển mode.
4. [Figma — The difference between variables and styles](https://help.figma.com/hc/en-us/articles/15871097384471-The-difference-between-variables-and-styles) — kết hợp variables với styles.
5. [W3C — Understanding Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) — ngưỡng và ngoại lệ cho tương phản chữ.
6. [W3C — WCAG 2.2, Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) — yêu cầu cho thông tin hình ảnh và thành phần giao diện liên quan.
