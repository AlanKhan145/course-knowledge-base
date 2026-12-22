---
id: design-system--001-gioi-thieu
title: "001 — Giới thiệu Design System"
description: "Giải thích kiến trúc token trong Figma và phác thảo thư viện component có thể tái sử dụng."
order: 1
difficulty: beginner
language: vi
tags: [figma, design-system, design-tokens, ux-ui]
objectives:
  - Phân biệt Brand, Alias và Mapped Tokens.
  - Mô tả cách dùng variables và modes để xây dựng giao diện sáng và tối.
  - Phác thảo một Button sử dụng token và chuẩn bị xuất bản thư viện.
prerequisites:
  - Biết thao tác cơ bản với frame và layer trong Figma.
assessment: true
---

# 001 — Giới thiệu Design System

> [!SUMMARY]
> Design System kết nối các giá trị thiết kế, quy tắc sử dụng và component thành một hệ thống có thể tái sử dụng. Bài học dùng ví dụ nút bấm để giải thích cách tổ chức token và đổi theme trong Figma.

## 1. Tổng quan

| Thuộc tính | Nội dung |
| --- | --- |
| Module | Introduction — Giới thiệu |
| Tên bài học | An Introduction |
| Thời điểm bắt đầu | `00:00` trong video đầy đủ |
| Chủ đề | Design System theo hướng tokens-first trong Figma |

Một sản phẩm có thể có hàng chục nút bấm ở nhiều màn hình. Nếu từng nút được tô màu thủ công, việc đổi màu thương hiệu dễ tạo ra các phiên bản lệch nhau. Design System giúp nhóm thiết kế và phát triển thống nhất cách đặt tên, sử dụng và cập nhật các giá trị thiết kế. Trong bài này, bạn sẽ đi từ một màu cơ sở đến một nút có thể đổi giao diện theo mode.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể

- [ ] Giải thích vai trò của token, component và thư viện.
- [ ] Phân biệt ba tầng Brand, Alias và Mapped Tokens bằng ví dụ.
- [ ] Mô tả cách Figma Variables và Modes hỗ trợ Light và Dark.
- [ ] Thiết kế cấu trúc Button với các property phù hợp.
- [ ] Kiểm tra tác động của một thay đổi token trước khi xuất bản.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết cách chọn layer, chỉnh Fill, tạo frame và sử dụng Auto layout ở mức cơ bản. **Component** là thành phần chính có thể tạo các bản sao liên kết gọi là **instance**. **Design token** là một giá trị thiết kế có tên, chẳng hạn màu, khoảng cách hoặc cỡ chữ. Trong Figma, variables có thể lưu các giá trị có kiểu và tham chiếu đến variable khác cùng kiểu.

## 4. Thử đoán trước

1. Nếu màu thương hiệu thay đổi, điều gì xảy ra khi 30 nút đều dùng cùng một variable?
2. Vì sao màu dùng cho chữ và màu dùng cho nền đôi khi cần các tên token khác nhau dù có cùng mã màu?

## 5. Kiến thức cốt lõi

### 5.1. Design System và hướng tokens-first

Design System gồm nền tảng thiết kế, component, hướng dẫn sử dụng và quy trình quản trị. **Tokens-first** là cách tổ chức công việc bắt đầu từ các giá trị có tên, sau đó áp dụng chúng khi xây dựng component. Nhóm có thể phát triển từng phần song song khi nhu cầu sản phẩm đòi hỏi.

```mermaid
flowchart TD
    A["Giá trị và token"] --> B["Theme và typography"]
    B --> C["Component"]
    C --> D["Pattern và màn hình"]
    C --> E["Thư viện đã xuất bản"]
    E --> F["File thiết kế khác"]
    classDef foundation fill:#dbeafe,stroke:#2563eb,color:#172554;
    classDef reuse fill:#dcfce7,stroke:#15803d,color:#14532d;
    class A,B foundation;
    class E,F reuse;
```

Sơ đồ mô tả một lộ trình triển khai. Thư viện có thể chứa variables, styles và components. Các file khác sử dụng tài nguyên khi có quyền truy cập và thư viện được bật trong file phù hợp.

### 5.2. Ba tầng token

Bài học dùng ba tầng để làm rõ vai trò của từng tên. Đây là một cách tổ chức đề xuất. Một hệ thống nhỏ có thể dùng hai tầng nếu chưa cần token riêng cho component.

| Tầng | Câu hỏi trả lời | Ví dụ |
| --- | --- | --- |
| Brand (primitive) | Giá trị gốc là gì? | `brand.blue.500 = #2563EB` |
| Alias (semantic) | Giá trị có ý nghĩa gì? | `color.action.primary` |
| Mapped (component-specific) | Giá trị dùng ở đâu? | `button.primary.background.default` |

Tên có dấu chấm trong bài là quy ước minh họa. Trong Figma, bạn có thể dùng dấu `/` để nhóm tên variable, chẳng hạn `button/primary/background/default`.

```mermaid
flowchart LR
    A["brand.blue.500<br/>#2563EB"] --> B["color.action.primary"]
    B --> C["button.primary.background.default"]
    C --> D["Nền Primary Button"]
    classDef base fill:#dbeafe,stroke:#2563eb,color:#172554;
    classDef semantic fill:#ede9fe,stroke:#7c3aed,color:#2e1065;
    class A base;
    class B,C semantic;
```

Mũi tên biểu thị chiều giá trị được truyền xuống giao diện. Khi cấu hình alias trong Figma, variable ở tầng sau tham chiếu variable ở tầng trước. Nếu đổi giá trị gốc, các đối tượng liên kết có thể nhận giá trị mới. Với thư viện đã xuất bản, nhóm cần xem xét và xuất bản cập nhật để chia sẻ thay đổi.

### 5.3. Brand Tokens

Brand Tokens lưu những giá trị cơ sở như bảng màu, thang khoảng cách và bán kính bo góc. Ví dụ, `brand.blue.500` có thể mang giá trị `#2563EB`, còn `space.400` có thể tương ứng với 16 px theo thang đo do nhóm quy định. Số 400 không tự động có nghĩa là 16 px trong mọi hệ thống.

### 5.4. Alias Tokens

Alias Tokens đặt tên theo vai trò như `color.text.primary` hoặc `color.action.primary`. Nhờ đó, người dùng token có thể chọn màu cho hành động chính mà không phải ghi nhớ mã hex. Hai vai trò có thể trỏ cùng một màu hôm nay và tách ra khi nhu cầu thay đổi.

### 5.5. Mapped Tokens

Mapped Tokens gắn giá trị với một vị trí hoặc trạng thái cụ thể. Ví dụ, nền nút chính ở trạng thái mặc định có thể tham chiếu `color.action.primary`. Nền khi hover có thể tham chiếu một token hành động khác đã được định nghĩa.

| Token | Tham chiếu minh họa |
| --- | --- |
| `button.primary.background.default` | `color.action.primary` |
| `button.primary.text.default` | `color.text.on-primary` |
| `input.border.default` | `color.border.default` |

> [!NOTE]
> Trong Figma, alias là cơ chế tham chiếu giữa variables cùng kiểu. Alias Tokens trong bảng là tên một tầng ngữ nghĩa. Cả tầng Mapped cũng có thể dùng cơ chế alias.

## 6. Giải thích chi tiết

### 6.1. Variables, collections và modes

**Collection** nhóm các variables và chứa danh sách modes. Mỗi mode cung cấp một giá trị cho mỗi variable trong collection. Giá trị có thể là giá trị trực tiếp hoặc alias tới variable cùng kiểu. **Mode** giúp thay đổi ngữ cảnh hiển thị của một frame hoặc đối tượng có thể nhận mode.

Có thể tạo ba collection `Brand`, `Semantic` và `Components`. Nếu hệ thống nhỏ, nhóm cũng có thể giữ nhiều tầng tên trong cùng một collection. Khi cần theme, hãy bảo đảm các tham chiếu và mode được thiết lập phù hợp với ngữ cảnh của frame.

| Variable | Light | Dark |
| --- | --- | --- |
| `surface.page.background` | `brand.white` | `brand.gray.900` |
| `color.text.primary` | `brand.gray.900` | `brand.white` |
| `color.border.default` | `brand.gray.300` | `brand.gray.700` |

```mermaid
flowchart TD
    A["Frame chọn mode"] --> B{"Light hay Dark?"}
    B -->|Light| C["Nền tham chiếu White"]
    B -->|Dark| D["Nền tham chiếu Gray 900"]
    C --> E["Cùng variable nền trang"]
    D --> E
    classDef light fill:#ffffff,stroke:#64748b,color:#172554;
    classDef dark fill:#111827,stroke:#64748b,color:#ffffff;
    class C light;
    class D dark;
```

Sơ đồ minh họa hai giá trị của cùng một variable. Khi mode áp dụng thay đổi, layer liên kết với variable sẽ hiển thị giá trị tương ứng. Mode có thể được kế thừa từ ngữ cảnh cha nếu layer không có thiết lập riêng.

![Sơ đồ token cơ sở, ngữ nghĩa và component trong chế độ sáng và tối](https://help.figma.com/hc/article_attachments/18493208972695 "Chuỗi token và theme trong Figma")

*Hình từ [Figma Learn — Tokens, variables, and styles](https://help.figma.com/hc/en-us/articles/18490793776023-Update-1-Tokens-variables-and-styles). Màu và tên trong hình có thể khác ví dụ của bài.*

### 6.2. Typography và styles

Typography quy định font family, font size, font weight, line height và letter spacing. Nhóm có thể tạo text styles như `Heading / H1` và `Body / Regular` để áp dụng một tổ hợp thuộc tính. Variables có thể hỗ trợ một số thuộc tính tương thích, còn styles phù hợp khi cần tái sử dụng một tổ hợp định dạng. Kiểm tra khả năng gắn variable của từng thuộc tính trong Figma khi triển khai.

### 6.3. Component Properties

| Property | Công dụng | Ví dụ |
| --- | --- | --- |
| Variant | Chọn biến thể trong component set | Size = Small, Medium, Large |
| Boolean | Hiện hoặc ẩn layer | Show left icon |
| Text | Chỉnh chuỗi văn bản | Button label |
| Instance swap | Thay instance lồng bên trong | Icon = Search |

Với Button, có thể dùng variant cho kiểu Primary hoặc Secondary và trạng thái Default, Hover, Pressed, Disabled. Các tổ hợp chỉ nên được tạo khi có thiết kế và hành vi cần hỗ trợ. Property cho phép người dùng instance chỉnh các phần đã được khai báo.

### 6.4. Độ tương phản của màu

Màu thương hiệu cần được kiểm tra cùng màu chữ thực tế. Tỷ lệ tương phản được tính bằng độ chói tương đối của màu sáng hơn và tối hơn.

$$
\text{Contrast} = \frac{L_{\text{sáng}} + 0.05}{L_{\text{tối}} + 0.05}
$$

Theo WCAG 2.2, chữ thông thường cần đạt ít nhất 4.5:1 ở mức AA, chữ lớn cần ít nhất 3:1, với các ngoại lệ được nêu trong tiêu chí. Biểu đồ dưới đây dùng chữ trắng trên các nền màu đặc, làm tròn đến hai chữ số.

```mermaid
xychart-beta
    title "Tương phản với chữ trắng"
    x-axis ["Blue 500", "Violet", "Gray 900"]
    y-axis "Tỷ lệ" 0 --> 20
    bar [5.17, 5.70, 17.74]
```

Biểu đồ dùng lần lượt `#2563EB`, `#7C3AED` và `#111827`. Để tái tạo số liệu, chạy đoạn Python sau.

```python
def luminance(hex_color):
    rgb = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [
        v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
        for v in rgb
    ]
    return sum(v * w for v, w in zip(linear, (0.2126, 0.7152, 0.0722)))

def contrast(a, b):
    light, dark = sorted((luminance(a), luminance(b)), reverse=True)
    return (light + 0.05) / (dark + 0.05)

for background in ("#2563EB", "#7C3AED", "#111827"):
    print(background, f"{contrast('#FFFFFF', background):.2f}:1")
```

Tỷ lệ này chỉ đánh giá cặp màu đã chọn. Khi dùng độ trong suốt, nền ảnh hoặc trạng thái khác, cần kiểm tra màu hiển thị thực tế. Sắc thái màu cũng nên đi kèm tín hiệu khác khi truyền đạt thông tin quan trọng.

### 6.5. Thiết lập trong Figma

1. Mở bảng Variables và tạo collection `Brand`. Tạo color variables cho Blue 500, White và các mức Gray cần dùng.
2. Tạo collection `Semantic` với modes Light và Dark nếu gói và quyền của bạn hỗ trợ. Tạo variable `color/text/primary` rồi chọn giá trị alias tương ứng trong mỗi mode.
3. Tạo collection `Components` nếu cần. Với variable màu `button/primary/background/default`, tạo alias tới `color/action/primary` trong collection Semantic.
4. Tạo frame nút, bật Auto layout và đặt nhãn. Gắn variable nền vào Fill của frame, gắn variable chữ vào Fill của text layer.
5. Tạo component từ frame. Tạo text property cho nhãn và boolean property cho icon nếu có. Đặt các instance vào frame Light và Dark để kiểm tra.

Nếu dùng collection riêng cho token component, hãy kiểm tra mode được áp dụng cho collection Semantic trong ngữ cảnh của từng frame. Kiểm tra cả các layer có mode hoặc Fill đặt riêng. Tên menu và khả năng tạo nhiều modes có thể phụ thuộc gói Figma và quyền chỉnh sửa.

### 6.6. Xuất bản và quản trị thay đổi

Trong file nguồn, mở Assets và bảng Libraries để xem các tài nguyên có thể xuất bản. Chọn Publish khi đủ quyền, xem lại danh sách thay đổi và ghi chú mục đích cập nhật. Trong file sử dụng, bật thư viện phù hợp và xem xét các cập nhật được đề xuất.

```mermaid
flowchart TD
    A["Đề xuất thay đổi"] --> B["Đánh giá tác động"]
    B --> C["Cập nhật token hoặc component"]
    C --> D["Kiểm thử theme và trạng thái"]
    D --> E{"Đạt yêu cầu?"}
    E -->|Có| F["Xuất bản và thông báo"]
    E -->|Chưa| C
```

Khi đổi token nền tảng, hãy rà soát các alias phụ thuộc và kiểm tra các màn hình đại diện. Nhóm nên ghi lại người phụ trách, lý do thay đổi và những component có thể bị ảnh hưởng. Nếu đổi tên hoặc xóa token, cần xem xét ảnh hưởng tới các file và code đang dùng tên cũ.

## 7. Ví dụ minh họa

### 7.1. Tạo chuỗi token cho Button

Giả sử nút chính có nền xanh và chữ trắng. Tạo các giá trị và tham chiếu theo bảng.

| Tên | Giá trị hoặc tham chiếu |
| --- | --- |
| `brand.blue.500` | `#2563EB` |
| `brand.white` | `#FFFFFF` |
| `color.action.primary` | `brand.blue.500` |
| `color.text.on-primary` | `brand.white` |
| `button.primary.background.default` | `color.action.primary` |
| `button.primary.text.default` | `color.text.on-primary` |

Gắn token nền vào Fill của frame và token chữ vào Fill của text layer. Khi đổi `color.action.primary` sang một màu tím phù hợp, hãy kiểm tra các component đang tham chiếu nó, kể cả những component khác Button.

![Giao diện xuất bản thư viện trong Figma](https://help.figma.com/hc/article_attachments/41460306252695 "Xuất bản thư viện Figma")

*Hình từ [Figma Learn — Publish a library](https://help.figma.com/hc/en-us/articles/360025508373-Publish-a-library).*

### 7.2. Liên hệ với CSS

Trong code, nhóm có thể biểu diễn một chuỗi tham chiếu tương tự bằng CSS custom properties.

```css
:root {
  --brand-blue-500: #2563eb;
  --brand-white: #ffffff;
  --color-action-primary: var(--brand-blue-500);
  --color-text-on-primary: var(--brand-white);
  --button-primary-background: var(--color-action-primary);
  --button-primary-text: var(--color-text-on-primary);
}

.button-primary {
  background: var(--button-primary-background);
  color: var(--button-primary-text);
}
```

Ví dụ CSS minh họa quy ước tên tương ứng. Việc đồng bộ với Figma cần quy trình xuất hoặc chuyển đổi token do nhóm thiết lập. Nếu đổi mode trong một vùng CSS, cần đặt các tham chiếu phụ thuộc ở phạm vi phù hợp để chúng được tính lại.

## 8. Thực hành

**Bài tự làm** Tạo một Button cho ứng dụng đặt lịch, có chế độ sáng và tối.

1. Tạo variables màu cơ sở trong collection `Brand`.
2. Tạo variables ngữ nghĩa cho nền trang, chữ chính và hành động chính.
3. Tạo hai modes Light và Dark trong collection chứa token ngữ nghĩa. Gán alias phù hợp cho từng mode.
4. Tạo frame Button bằng Auto layout, thêm text và gắn variables vào Fill.
5. Tạo component, thêm text property cho nhãn. Nếu cần nhiều kích thước, tạo component set với variant Size.
6. Đặt hai instance trong hai frame, chọn mode khác nhau và kiểm tra màu chữ, nền và độ tương phản.
7. Nếu có quyền xuất bản, mở Assets, vào Libraries và xem danh sách thay đổi trước khi chọn Publish. Dùng một file khác để thử chèn instance từ thư viện.

**Tiêu chí hoàn thành**

- [ ] Hai frame hiển thị đúng mode.
- [ ] Button dùng variables cho nền và chữ.
- [ ] Nhãn có thể chỉnh trên instance.
- [ ] Tên và tham chiếu token được ghi rõ.

<details>
<summary>Gợi ý đối chiếu sau khi thực hành</summary>

Nếu nền trang sáng dùng White và nền trang tối dùng Gray 900, cả hai frame có thể gắn cùng variable `surface/page/background`. Với Button, kiểm tra variable nền và chữ đã được gắn đúng layer. Nếu màu không đổi, xem mode của frame, mode đặt riêng trên layer và các giá trị Fill bị ghi đè.

</details>

## 9. Những lỗi thường gặp

- **Đặt tên theo màu cho mọi mục đích** — tên như `blue-button` khó diễn đạt vai trò khi nút đổi màu. Dùng tên theo chức năng ở tầng ngữ nghĩa.
- **Tạo quá nhiều token** — chỉ thêm tầng hoặc token riêng khi có nhu cầu phân biệt và bảo trì rõ ràng.
- **Quên kiểm tra mode** — thử từng frame và kiểm tra cả những layer có mode đặt riêng.
- **Hiểu sai việc cập nhật thư viện** — kiểm tra thay đổi, quyền truy cập và cập nhật trong file sử dụng sau khi xuất bản.
- **Đổi token gốc mà không kiểm tra tác động** — rà soát các alias và component phụ thuộc, bao gồm trạng thái hover và disabled.
- **Thiếu quy tắc đồng bộ** — thống nhất nguồn dữ liệu, quy ước tên và người chịu trách nhiệm cập nhật.

## 10. Giải thích bằng lời của bạn

1. Vì sao cùng một màu có thể cần hai tên ngữ nghĩa khác nhau?
2. Khi nào bạn sẽ thêm Mapped Token cho một component?
3. Hãy mô tả cách kiểm tra một Button ở cả Light và Dark.

## 11. Câu hỏi ôn tập

Hãy chọn đáp án trước khi đọc phần giải thích.

### Câu 1

Một nhóm đổi màu thương hiệu và nhiều nút đang dùng cùng chuỗi alias. Việc nào cần làm?

A. Đổi token gốc hoặc tham chiếu phù hợp, kiểm tra tác động và xuất bản cập nhật.  
B. Đổi tên tất cả các instance.  
C. Tách mọi instance khỏi component.  
D. Tạo một file mới cho từng nút.

**Đáp án:** A. **Giải thích:** Chuỗi tham chiếu giúp truyền thay đổi. Nhóm vẫn cần kiểm thử và xuất bản nếu muốn chia sẻ cập nhật.

### Câu 2

Tên nào phù hợp nhất với tầng ngữ nghĩa?

A. `brand.blue.500`  
B. `color.text.primary`  
C. `#2563EB`  
D. `button.primary.background.default`

**Đáp án:** B. **Giải thích:** Tên thể hiện vai trò chữ chính. A và C mô tả giá trị cơ sở, còn D chỉ vị trí cụ thể của component.

### Câu 3

Muốn cùng một variable nền trang có giá trị khác nhau ở Light và Dark, bạn nên dùng gì?

A. Text property.  
B. Instance swap.  
C. Modes trong collection chứa variable.  
D. Hai bản sao không liên kết.

**Đáp án:** C. **Giải thích:** Mỗi mode cung cấp một giá trị cho variable và frame có thể chọn ngữ cảnh tương ứng.

### Câu 4

Bạn muốn ẩn hoặc hiện icon bên trái của Button trên instance. Property nào phù hợp?

A. Text.  
B. Variant của font.  
C. Instance swap.  
D. Boolean.

**Đáp án:** D. **Giải thích:** Boolean điều khiển khả năng hiển thị layer. Instance swap dùng để thay component lồng.

### Câu 5

Nền Button có mã `#2563EB`, chữ trắng. Tỷ lệ gần đúng theo ví dụ là bao nhiêu?

A. 1.00:1  
B. 3.00:1  
C. 5.17:1  
D. 21.00:1

**Đáp án:** C. **Giải thích:** Tính từ độ chói tương đối của hai màu cho kết quả khoảng 5.17:1, vượt ngưỡng 4.5:1 cho chữ thông thường trong tiêu chí tương phản AA.

### Câu 6

Một file khác chưa thấy Button vừa tạo trong thư viện. Điều gì cần kiểm tra trước?

A. Tên font của mọi màn hình.  
B. Việc xuất bản, quyền truy cập và trạng thái thư viện trong file đó.  
C. Tất cả layer đã được rasterize hay chưa.  
D. Màu nền có giống màu thương hiệu hay không.

**Đáp án:** B. **Giải thích:** Component phải được xuất bản và có thể truy cập từ file sử dụng thư viện.

### Câu 7

Phát biểu sau đúng hay sai? “Mapped Tokens luôn bắt buộc trong mọi Design System.”

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Tầng dành riêng cho component hữu ích khi cần phân biệt mục đích hoặc trạng thái. Hệ thống nhỏ có thể dùng token ngữ nghĩa trực tiếp.

### Câu 8

Phát biểu sau đúng hay sai? “Hai variable cùng kiểu có thể tham chiếu nhau theo cơ chế alias của Figma.”

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** Figma hỗ trợ alias giữa variables cùng kiểu. Cần tránh tạo vòng tham chiếu.

### Câu 9

Phát biểu sau đúng hay sai? “Khi sửa token trong file thư viện, mọi file dùng thư viện luôn cập nhật ngay mà không cần xuất bản.”

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Cần xuất bản thay đổi của thư viện. File sử dụng có thể cần xem xét và áp dụng cập nhật.

### Câu 10

Phát biểu sau đúng hay sai? “Có thể dùng text style để tái sử dụng tổ hợp thuộc tính chữ.”

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** Text style phù hợp với các tổ hợp định dạng chữ như font, cỡ chữ và khoảng cách dòng.

### Câu 11

Chọn tất cả phương án phù hợp khi kiểm thử đổi theme.

A. Kiểm tra nền và chữ ở cả hai mode.  
B. Bỏ qua mọi trạng thái ngoài Default.  
C. Kiểm tra các layer có mode đặt riêng.  
D. Kiểm tra độ tương phản của các cặp màu hiển thị.

**Đáp án:** A, C, D. **Giải thích:** Cả ba giúp phát hiện sai lệch khi đổi mode. B có thể bỏ sót lỗi ở hover hoặc disabled.

### Câu 12

Vì sao nhóm cần quy ước tên token giữa Figma và code?

**Đáp án:** Quy ước giúp đối chiếu vai trò và giá trị giữa hai môi trường. Quy trình đồng bộ vẫn cần được thiết lập và kiểm tra riêng.

## 12. Luyện thêm

```quiz
title: "Luyện thêm về Design System"
questions:
  - type: fill_blank
    prompt: "Trong Figma, ngữ cảnh cung cấp một giá trị cho mỗi variable trong collection được gọi là gì?"
    blanks: [["mode", "Mode"]]
    explanation: "Mode cung cấp một giá trị cho mỗi variable trong collection."
  - type: matching
    prompt: "Ghép tầng token với vai trò."
    pairs:
      - { left: "Brand", right: "Giá trị thiết kế cơ sở" }
      - { left: "Alias", right: "Vai trò ngữ nghĩa" }
      - { left: "Mapped", right: "Mục đích dùng trong component" }
  - type: ordering
    prompt: "Sắp xếp chiều truyền giá trị trong kiến trúc ba tầng của bài."
    items: ["Brand Token", "Alias Token", "Mapped Token", "Component"]
    explanation: "Giá trị đi từ token cơ sở tới component qua hai tầng tham chiếu."
  - type: single
    prompt: "Đoạn CSS sau lấy màu từ đâu?"
    code: ".button-primary { background: var(--button-primary-background); }"
    codeLanguage: css
    options:
      - { id: A, text: "Từ custom property --button-primary-background" }
      - { id: B, text: "Từ một font mặc định" }
      - { id: C, text: "Luôn từ màu đen" }
      - { id: D, text: "Trực tiếp từ Figma qua mạng" }
    answer: A
    explanation: "Hàm var() tham chiếu custom property trong phạm vi CSS áp dụng."
```

## 13. Tóm tắt kiến thức

- Design System kết hợp nền tảng, component và hướng dẫn sử dụng.
- Brand lưu giá trị cơ sở, Alias diễn đạt vai trò, Mapped gắn với mục đích cụ thể.
- Variables có thể tham chiếu nhau, còn Modes cung cấp giá trị theo ngữ cảnh.
- Component Properties giúp điều chỉnh instance theo các lựa chọn đã định nghĩa.
- Kiểm thử theme, độ tương phản và tác động của thay đổi trước khi xuất bản thư viện.

## 14. Tài liệu tham khảo

1. [Figma Learn — Overview of variables, collections, and modes](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes) — kiểu variable, alias và mode.
2. [Figma Learn — Tokens, variables, and styles](https://help.figma.com/hc/en-us/articles/18490793776023-Update-1-Tokens-variables-and-styles) — ví dụ về các tầng token và theme.
3. [Figma Learn — Explore component properties](https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties) — các loại property.
4. [Figma Learn — Publish a library](https://help.figma.com/hc/en-us/articles/360025508373-Publish-a-library) — điều kiện và thao tác xuất bản.
5. [Design Tokens Community Group — Format Module](https://www.designtokens.org/tr/2025.10/format/) — định dạng trao đổi token giữa công cụ.
6. [W3C — WCAG 2.2, Contrast Minimum](https://www.w3.org/TR/WCAG22/#contrast-minimum) — yêu cầu tương phản văn bản và các ngoại lệ.
