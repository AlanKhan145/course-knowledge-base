---
id: blender-3d-beginners--02-001
title: "2-1 Interface and Workspaces – Giao diện và không gian làm việc"
description: "Nhận diện các vùng giao diện Blender, điều hướng khung nhìn và tùy chỉnh workspace cho modeling."
order: 1
difficulty: beginner
language: vi
tags: [blender, 3d, interface, workspace, modeling]
objectives:
  - Phân biệt Workspace, Area, Editor và Region.
  - Điều hướng 3D Viewport bằng chuột và phím tắt.
  - Tạo bố cục modeling và lưu vào tệp Blender.
prerequisites:
  - Có Blender trên máy tính và biết dùng chuột, bàn phím.
assessment: true
---

# 2-1 Interface and Workspaces – Giao diện và không gian làm việc

> [!SUMMARY]
> Blender tổ chức công việc qua các workspace chứa những vùng chỉnh sửa khác nhau. Bài học hướng dẫn bạn nhận diện giao diện, quan sát mô hình từ nhiều hướng và tạo bố cục thuận tiện cho modeling.

## 1. Tổng quan

**Khóa học** Blender 3D for Beginners Complete Modeling & Texturing guide  
**Module 02** Fundamentals  
**Thứ tự** Bài 001 · **Loại** VIDEO_LECTURE · **Thời lượng video theo metadata** 4,5 phút  
**Trang khóa học** [Udemy](https://www.udemy.com/course/blender-3d-for-beginners-complete-modeling-and-texturing-guide/)

Khi mở Blender, bạn thường thấy một khối lập phương ở giữa màn hình, danh sách đối tượng ở góc phải và các thuộc tính phía dưới. Khi chuyển sang Shading, bạn có thêm vùng chỉnh sửa vật liệu. Cảnh vẫn có thể là cảnh đang làm, nhưng cách bố trí công cụ đã thay đổi.

Biết cách chuyển và sắp xếp workspace giúp bạn giữ những công cụ cần thiết trong tầm mắt khi dựng hình, chỉnh vật liệu hoặc xem hoạt ảnh. Các thao tác dưới đây dùng **Blender 4.4 và keymap mặc định** làm mốc tham chiếu. Vị trí nút có thể thay đổi theo phiên bản, kích thước cửa sổ và bố cục đã tùy chỉnh.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tích các mục đã tự thực hiện được.

- [ ] Phân biệt Workspace, Area, Editor và Region.
- [ ] Chỉ ra chức năng của 3D Viewport, Outliner, Properties và Timeline.
- [ ] Xoay, dịch chuyển và thu phóng góc nhìn mà không làm thay đổi mô hình.
- [ ] Nhân bản workspace, đổi tên và chỉnh kích thước các vùng.
- [ ] Lưu, mở lại tệp để kiểm tra bố cục đã tạo.

## 3. Kiến thức cần chuẩn bị

Bạn cần Blender đã cài đặt và một tệp mới với cảnh mặc định. Chuột có nút giữa và con lăn sẽ giúp thao tác thuận tiện hơn. Nếu bàn phím thiếu Numpad, bạn có thể dùng gizmo điều hướng hoặc tìm lệnh bằng `F3`.

## 4. Thử đoán trước

1. Nếu xoay góc nhìn quanh khối lập phương, tọa độ của khối có thay đổi không?
2. Khi chuyển từ Layout sang Shading, bạn dự đoán vùng chỉnh vật liệu sẽ xuất hiện ở đâu?
3. Nếu đặt con trỏ trên Outliner rồi nhấn `Tab`, Blender có chắc chuyển khối sang Edit Mode không?

Hãy kiểm tra các dự đoán trong phần thực hành. Đặc biệt, nhiều phím tắt phụ thuộc vào vùng đang chứa con trỏ.

## 5. Kiến thức cốt lõi

### 5.1. Nhìn toàn bộ cửa sổ

![Giao diện khởi động Blender với khung nhìn 3D, Outliner, Properties và Timeline](https://docs.blender.org/manual/en/4.4/_images/interface_window-system_introduction_default-startup.png "Giao diện khởi động trong Blender Manual")

*Hình 1. Bố cục khởi động mặc định trong tài liệu Blender. Các vùng thực tế có thể khác nếu bạn đã đổi workspace hoặc chỉnh bố cục.* [Trang hướng dẫn hình](https://docs.blender.org/manual/en/4.4/interface/window_system/introduction.html).

| Thành phần | Vị trí thường gặp | Dùng để |
| --- | --- | --- |
| **3D Viewport** | Vùng lớn ở giữa | Chọn, quan sát và chỉnh đối tượng 3D. |
| **Outliner** | Góc trên bên phải | Xem cấu trúc Collection và đối tượng, chọn đối tượng trong cây. |
| **Properties** | Bên phải, dưới Outliner | Xem các nhóm thuộc tính của cảnh, đối tượng, vật liệu và thiết lập liên quan. |
| **Timeline** | Dải dưới cùng | Di chuyển giữa các frame và xem các keyframe phù hợp với ngữ cảnh. |
| **Topbar** | Mép trên cửa sổ | Truy cập menu và các tab workspace. |
| **Status Bar** | Mép dưới cửa sổ | Xem gợi ý thao tác và thông tin trạng thái. |

Outliner giúp bạn tìm đúng đối tượng khi nhiều vật thể che nhau trong Viewport. Properties thay đổi nội dung theo thẻ và ngữ cảnh đang chọn. Nếu không thấy thiết lập mong muốn, hãy kiểm tra đối tượng đang active và thẻ Properties hiện tại.

### 5.2. Workspace, Area, Editor và Region

**Workspace** là không gian làm việc chứa bố cục các area và những thiết lập liên quan. **Area** là vùng hình chữ nhật trong bố cục. Mỗi area hiển thị một loại **Editor**, chẳng hạn 3D Viewport hoặc Shader Editor. Bên trong editor có thể có nhiều **Region**, như Header, Sidebar và vùng nội dung chính.

```mermaid
flowchart TD
    W["Workspace: Layout"] --> A["Area lớn"]
    W --> B["Area bên phải"]
    A --> C["Editor: 3D Viewport"]
    B --> D["Editor: Outliner"]
    C --> E["Regions: Header, Sidebar, nội dung"]
    D --> F["Regions: Header, cây đối tượng"]
```

*Sơ đồ minh họa quan hệ tổ chức.* Workspace có thể chứa nhiều area hơn hình vẽ. Khi đổi loại editor trong một area, bạn thay công cụ hiển thị ở vùng đó. Khi đổi workspace, bạn chuyển sang bố cục khác.

![Các region trong 3D Viewport, gồm Header, Toolbar và Sidebar](https://docs.blender.org/manual/en/4.4/_images/interface_window-system_regions_3d-view.png "Các vùng bên trong 3D Viewport")

*Hình 2. Các region của 3D Viewport trong Blender Manual.* [Đọc về Regions](https://docs.blender.org/manual/en/4.4/interface/window_system/regions.html).

Trong 3D Viewport, `T` ẩn hoặc hiện Toolbar và `N` ẩn hoặc hiện Sidebar. Sidebar có thể hiển thị các giá trị Transform của đối tượng đang chọn trong Object Mode. Header chứa các điều khiển như chế độ tương tác và các tùy chọn hiển thị.

### 5.3. Chọn workspace theo nhiệm vụ

![Workspace và bố cục Layout của Blender](https://docs.blender.org/manual/en/4.4/_images/interface_window-system_workspaces_layout.png "Workspace Layout")

*Hình 3. Workspace Layout dùng để quan sát và thao tác tổng quát.* [Danh sách workspace trong Blender Manual](https://docs.blender.org/manual/en/4.4/interface/window_system/workspaces.html).

| Workspace | Khi nên dùng | Vùng hữu ích thường gặp |
| --- | --- | --- |
| **Layout** | Xem tổng thể và chỉnh cảnh thông thường | 3D Viewport, Outliner, Properties, Timeline |
| **Modeling** | Dựng và chỉnh hình khối | 3D Viewport rộng cho thao tác mesh |
| **Sculpting** | Nặn và chỉnh bề mặt | 3D Viewport cùng công cụ sculpt |
| **UV Editing** | Xem và chỉnh tọa độ UV | UV Editor và 3D Viewport |
| **Shading** | Tạo, nối và xem vật liệu | Shader Editor và 3D Viewport |
| **Animation** | Làm việc với chuyển động | Các khung nhìn 3D và trình chỉnh hoạt ảnh |

Các workspace mặc định có thể đã được tùy chỉnh trong tệp. Khi chuyển tab, bạn thường vẫn làm việc với dữ liệu của cùng tệp. Một số workspace có thể đặt chế độ tương tác khác khi chuyển vào, vì vậy hãy nhìn nhãn `Object Mode` hoặc `Edit Mode` trước khi sửa.

### 5.4. Điều hướng 3D Viewport

**Orbit** xoay góc nhìn quanh điểm quan tâm. **Pan** dịch khung nhìn sang bên hoặc lên xuống. **Zoom** thay đổi mức phóng đại. Những thao tác này thay đổi góc quan sát của Viewport và thường không làm biến đổi đối tượng.

| Thao tác | Chuột hoặc phím mặc định |
| --- | --- |
| Orbit | Giữ nút chuột giữa và kéo |
| Pan | Giữ `Shift` + nút chuột giữa và kéo |
| Zoom | Lăn con lăn lên hoặc xuống |
| Nhìn từ trước / phải / trên | `Numpad 1` / `Numpad 3` / `Numpad 7` |
| Đổi Perspective / Orthographic | `Numpad 5` |
| Đưa đối tượng đang chọn vào khung nhìn | `Numpad .` (Frame Selected) |
| Hiện toàn bộ cảnh | `Home` |

Gizmo ở góc trên bên phải của 3D Viewport cho phép nhấp vào các trục để đổi hướng nhìn và kéo để xoay. Với máy không có Numpad, bạn có thể tìm **Frame Selected** bằng `F3` khi con trỏ nằm trong 3D Viewport.

> [!TIP]
> Nếu đối tượng biến mất khỏi tầm nhìn, hãy chọn nó trong Outliner, đưa con trỏ về 3D Viewport rồi dùng Frame Selected. Thao tác này thay đổi góc nhìn để tìm lại đối tượng.

### 5.5. Chỉnh bố cục và chọn editor

Bạn có thể kéo đường biên giữa hai area để thay đổi kích thước. Nhấp chuột phải trên đường biên để xem các lệnh chia hoặc gộp vùng mà phiên bản Blender đang cung cấp. Sau khi chia một area, dùng nút chọn loại editor ở đầu vùng mới để chuyển nó sang loại cần dùng.

Để giữ nguyên bố cục gốc, nhấp chuột phải vào tab workspace và chọn `Duplicate`, sau đó đổi tên bản sao. Dấu `+` bên cạnh các tab cho phép thêm workspace từ mẫu có sẵn.

Di chuột trên một area rồi nhấn `Ctrl + Space` để phóng area đó. Nhấn lại để trở về bố cục trước. Cách này hữu ích khi cần thêm chỗ quan sát trong thời gian ngắn.

## 6. Giải thích chi tiết

### 6.1. Vì sao phím tắt phụ thuộc vị trí con trỏ?

Blender dùng ngữ cảnh để xác định editor và thao tác phù hợp. `Tab` trong 3D Viewport khi chọn một mesh thường chuyển giữa Object Mode và Edit Mode. Nếu con trỏ ở Outliner, cùng phím đó có thể được xử lý khác. Khi phím tắt không có tác dụng như dự kiến, hãy kiểm tra vị trí con trỏ, loại editor và chế độ tương tác.

### 6.2. Đọc bố cục qua một sơ đồ kích thước

Sơ đồ dưới đây gợi ý một bố cục tự thiết kế. Diện tích chỉ mang tính minh họa, bỏ qua các thanh công cụ và không phải kích thước mặc định của Blender.

```mermaid
flowchart LR
    A["3D Viewport rộng"] --- B["Cột bên phải"]
    B --> C["Outliner ở trên"]
    B --> D["Properties ở dưới"]
```

Giữ Viewport rộng giúp bạn quan sát hình khối. Cột bên phải cần đủ chỗ để đọc tên đối tượng và các trường thuộc tính. Với màn hình nhỏ, hãy thử kéo biên rồi quan sát độ dễ đọc của từng vùng.

Có thể chạy đoạn Python sau với Matplotlib để vẽ sơ đồ hình chữ nhật theo tỉ lệ minh họa. Đây là ví dụ ngoài Blender, chạy trong môi trường Python đã cài `matplotlib`. Các con số là tỉ lệ do bài thực hành chọn.

```python
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

fig, ax = plt.subplots(figsize=(9, 5))
regions = [
    (0, 0, 0.70, 1, "3D Viewport", "#b9d8f2"),
    (0.70, 0.65, 0.30, 0.35, "Outliner", "#bce6d0"),
    (0.70, 0, 0.30, 0.65, "Properties", "#f5d3a5"),
]
for x, y, width, height, label, color in regions:
    ax.add_patch(Rectangle((x, y), width, height,
                           facecolor=color, edgecolor="#263445", linewidth=2))
    ax.text(x + width / 2, y + height / 2, label,
            ha="center", va="center", fontsize=12, color="#172333")
ax.set(xlim=(0, 1), ylim=(0, 1), title="Bố cục modeling minh họa")
ax.axis("off")
fig.tight_layout()
plt.show()
```

Đồ thị giúp hình dung tỉ lệ rộng hẹp trước khi kéo biên. Trong Blender, bạn điều chỉnh trực tiếp theo màn hình và nội dung đang làm.

> [!WARNING]
> Lưu tệp bằng `Ctrl + S` hoặc Save As trước khi thử thay đổi lớn. Workspace được lưu trong tệp `.blend`. Khi mở lại, tùy chọn Load UI có thể ảnh hưởng đến việc nạp giao diện đã lưu.

## 7. Ví dụ minh họa

**Bài toán** Bạn muốn vừa nhìn rõ một khối lập phương vừa theo dõi vị trí của nó trong cảnh.

1. Mở tệp General mới, giữ khối Cube và chọn tab Layout.
2. Chọn Cube trong Outliner. Di chuyển con trỏ vào Viewport và nhấn `N` để mở Sidebar.
3. Đọc các trường Location, Rotation và Scale trong thẻ Item nếu đang ở Object Mode.
4. Kéo chuột giữa để xoay góc nhìn. Các giá trị Location vẫn giữ nguyên nếu bạn chỉ điều hướng.
5. Nhân bản Layout, đặt tên `Modeling Practice`, rồi điều chỉnh đường biên để Viewport đủ rộng.
6. Lưu tệp với tên `interface-workspace-practice.blend`.

**Kết quả cần quan sát** Khối Cube vẫn tồn tại trong Outliner, góc nhìn thay đổi và workspace mới xuất hiện trên thanh tab. Khi mở lại tệp với Load UI được bật, bạn có thể chọn tab vừa tạo để tiếp tục.

## 8. Thực hành

### 8.1. Tạo workspace quan sát và chỉnh sửa

- [ ] Nhân bản Layout và đặt tên `Modeling Practice`.
- [ ] Chỉnh đường biên để thấy rõ 3D Viewport, Outliner và Properties.
- [ ] Thêm một UV Sphere bằng `F3` → tìm `Add UV Sphere` khi con trỏ ở Viewport.
- [ ] Chọn Sphere, dùng Frame Selected rồi chuyển sang góc nhìn từ trên.
- [ ] Chọn Cube trong Outliner và quan sát Location trong Sidebar.
- [ ] Phóng Viewport bằng `Ctrl + Space`, sau đó khôi phục.
- [ ] Lưu tệp `.blend` và chụp ảnh màn hình bố cục mới.

### 8.2. Kiểm tra kết quả

Bạn đạt yêu cầu khi có thể chuyển giữa Cube và Sphere qua Outliner, quan sát từng đối tượng trong Viewport và tìm các thuộc tính tương ứng. Mở lại tệp đã lưu với Load UI được bật, chọn tab `Modeling Practice` và kiểm tra bố cục.

<details>
<summary>Gợi ý kiểm tra khi gặp khó khăn</summary>

Nếu Frame Selected không hoạt động, hãy chọn một đối tượng và đặt con trỏ trong 3D Viewport trước khi tìm lệnh bằng `F3`. Nếu workspace không hiện như lúc lưu, hãy kiểm tra Load UI trong lúc mở tệp và xem bạn có đang mở đúng tệp `.blend` hay không.

</details>

## 9. Những lỗi thường gặp

| Hiện tượng | Nguyên nhân có thể | Cách xử lý |
| --- | --- | --- |
| Xoay góc nhìn rồi tưởng mô hình đã xoay | Nhầm Orbit với Rotate | Kiểm tra Rotation trong Sidebar ở Object Mode. |
| Phím tắt không cho kết quả mong đợi | Con trỏ ở editor khác hoặc keymap đã đổi | Đưa con trỏ đến đúng area và kiểm tra keymap. |
| Mất dấu đối tượng | Góc nhìn quá xa hoặc lệch tâm | Chọn đối tượng trong Outliner rồi dùng Frame Selected. |
| Không thấy Toolbar hoặc Sidebar | Region đang ẩn | Dùng `T` hoặc `N` trong 3D Viewport. |
| Mở lại thấy bố cục khác | Load UI chưa được bật hoặc đang chọn workspace khác | Kiểm tra tùy chọn khi mở và các tab workspace. |

## 10. Giải thích bằng lời của bạn

Viết ngắn ba ý sau vào ghi chú cá nhân.

- Workspace khác Area và Editor ở điểm nào?
- Vì sao Orbit thường không làm thay đổi giá trị Rotation của đối tượng?
- Bạn sẽ bố trí những vùng nào khi chỉnh vật liệu và vì sao?

## 11. Câu hỏi ôn tập

Hãy chọn đáp án trước khi đọc phần giải thích.

### Câu 1

Bạn muốn chuyển nhanh từ bố cục dựng hình sang bố cục có Shader Editor. Thao tác phù hợp nhất là gì?

A. Xóa đối tượng đang chọn  
B. Chuyển sang tab Shading  
C. Nhấn `N` để mở Sidebar  
D. Lăn con lăn xuống

**Đáp án:** B. **Giải thích:** Shading thường có Shader Editor phục vụ chỉnh vật liệu. Sidebar và zoom chỉ thay đổi phần hiển thị trong ngữ cảnh hiện tại.

### Câu 2

Bạn muốn xem khối từ phía trên mà giữ nguyên Rotation của khối. Phím mặc định nào phù hợp khi con trỏ ở 3D Viewport?

A. `Numpad 7`  
B. `R` rồi nhập góc xoay  
C. `G` rồi kéo chuột  
D. `Tab`

**Đáp án:** A. **Giải thích:** Numpad 7 đưa góc nhìn về phía trên. Các lựa chọn còn lại bắt đầu biến đổi hoặc chuyển chế độ.

### Câu 3

Thành phần nào chứa một loại editor và chiếm một vùng chữ nhật trong bố cục?

A. Region  
B. Workspace  
C. Area  
D. Collection

**Đáp án:** C. **Giải thích:** Area là vùng dành cho editor. Workspace tổ chức bố cục các area, còn Region là phần bên trong editor.

### Câu 4

Một đối tượng đã được chọn trong Outliner nhưng nằm ngoài khung nhìn. Cách xử lý phù hợp là gì?

A. Xóa và tạo lại đối tượng  
B. Tăng Scale của đối tượng  
C. Đổi tên Collection  
D. Đưa con trỏ vào 3D Viewport và dùng Frame Selected

**Đáp án:** D. **Giải thích:** Frame Selected đưa vùng quan sát tới đối tượng đang chọn mà không cần thay đổi hình học.

### Câu 5

Bạn muốn thử bố cục riêng mà vẫn giữ workspace Layout hiện có. Nên làm gì?

A. Nhân bản tab Layout rồi sửa bản sao  
B. Xóa tất cả workspace  
C. Đổi tên đối tượng Cube  
D. Chỉ bật chế độ Wireframe

**Đáp án:** A. **Giải thích:** Duplicate tạo bản sao workspace để bạn chỉnh bố cục riêng. Các thao tác còn lại không tạo workspace.

### Câu 6

Khi `Tab` không chuyển chế độ như dự kiến, bạn nên kiểm tra điều gì trước?

A. Độ phân giải texture  
B. Vị trí con trỏ, editor và chế độ hiện tại  
C. Số lượng đèn trong cảnh  
D. Tên tệp xuất

**Đáp án:** B. **Giải thích:** Phím tắt được xử lý theo ngữ cảnh. Vị trí con trỏ và chế độ hiện tại giúp xác định vì sao thao tác có thể khác dự kiến.

### Câu 7

Bạn muốn tạm thời mở rộng 3D Viewport rồi quay về bố cục cũ. Cách nào phù hợp?

A. Dùng `Ctrl + S`  
B. Nhấn `Numpad 5`  
C. Đặt con trỏ trên Viewport và nhấn `Ctrl + Space` hai lần ở hai thời điểm  
D. Dùng `Shift` và nút chuột giữa

**Đáp án:** C. **Giải thích:** Lần nhấn đầu phóng area, lần sau khôi phục. Numpad 5 đổi kiểu chiếu, còn Shift và chuột giữa dùng để pan.

### Câu 8

Trong Object Mode, bạn chỉ pan góc nhìn. Điều gì thường xảy ra với Location của đối tượng?

A. Tăng theo hướng kéo  
B. Trở về 0  
C. Chuyển thành tọa độ màn hình  
D. Giữ nguyên

**Đáp án:** D. **Giải thích:** Pan dịch góc nhìn, còn Location lưu vị trí của đối tượng trong cảnh.

### Câu 9

Đúng hay sai? “Mỗi workspace luôn chứa một bản sao độc lập của các đối tượng trong cảnh.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Các workspace trong cùng tệp thường truy cập cùng dữ liệu cảnh. Thay đổi mesh có thể xuất hiện khi bạn chuyển workspace.

### Câu 10

Đúng hay sai? “Trong 3D Viewport, phím `N` có thể ẩn hoặc hiện Sidebar.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Với keymap mặc định, `N` chuyển trạng thái hiển thị Sidebar trong Viewport.

### Câu 11

Đúng hay sai? “Chuyển sang workspace khác luôn đảm bảo đối tượng đang ở Object Mode.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Workspace và chế độ tương tác có thể được thiết lập khác nhau. Hãy kiểm tra nhãn chế độ trong Viewport trước khi chỉnh.

### Câu 12

Đúng hay sai? “Lưu tệp `.blend` có thể lưu bố cục workspace để dùng lại khi nạp UI.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Tệp Blender lưu dữ liệu giao diện cùng bố cục. Tùy chọn Load UI khi mở ảnh hưởng đến việc nạp bố cục đó.

## 12. Luyện thêm

Ghép mỗi nhu cầu với editor phù hợp trong danh sách `3D Viewport`, `Outliner`, `Shader Editor`, `Timeline`.

1. Tìm một đối tượng bị che khuất qua cây đối tượng.
2. Nối các node vật liệu.
3. Quan sát vị trí frame hiện tại.
4. Xoay góc nhìn quanh mô hình.

<details>
<summary>Đáp án ghép cặp</summary>

1. Outliner.
2. Shader Editor.
3. Timeline.
4. 3D Viewport.

</details>

## 13. Tóm tắt kiến thức

- Workspace tổ chức bố cục phục vụ một nhóm tác vụ. Area chứa editor, còn Region là phần bên trong editor.
- 3D Viewport dùng để quan sát và thao tác mô hình. Outliner giúp tìm đối tượng, Properties hiển thị thuộc tính theo ngữ cảnh.
- Orbit, Pan và Zoom điều chỉnh góc quan sát. Hãy kiểm tra vị trí con trỏ khi dùng phím tắt.
- Nhân bản workspace trước khi tùy chỉnh nếu muốn giữ bố cục ban đầu. Lưu và mở lại tệp để kiểm tra.

## 14. Tài liệu tham khảo

1. [Blender Manual – Window System Introduction](https://docs.blender.org/manual/en/4.4/interface/window_system/introduction.html) – giao diện khởi động và hệ thống cửa sổ.
2. [Blender Manual – Workspaces](https://docs.blender.org/manual/en/4.4/interface/window_system/workspaces.html) – các workspace và thao tác với tab.
3. [Blender Manual – Areas](https://docs.blender.org/manual/en/4.4/interface/window_system/areas.html) – chia, gộp và phóng area.
4. [Blender Manual – Regions](https://docs.blender.org/manual/en/4.4/interface/window_system/regions.html) – Header, Toolbar và Sidebar.
5. [Blender Manual – Navigation](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/navigation.html) – điều hướng 3D Viewport.
6. [Blender Manual – Keymap](https://docs.blender.org/manual/en/4.4/editors/preferences/keymap.html) – kiểm tra và thay đổi phím tắt.

Các ảnh giao diện được liên kết từ [Blender 4.4 Manual](https://docs.blender.org/manual/en/4.4/) của Blender Documentation Team. Tài liệu sử dụng giấy phép CC BY-SA 4.0, trừ khi có ghi chú khác. Xem [thông tin giấy phép của tài liệu](https://docs.blender.org/manual/en/4.4/copyright.html) khi sử dụng lại.
