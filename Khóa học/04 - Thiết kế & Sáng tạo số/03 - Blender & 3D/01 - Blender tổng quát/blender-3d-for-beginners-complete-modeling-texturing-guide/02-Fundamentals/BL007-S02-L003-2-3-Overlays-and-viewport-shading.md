---
id: blender-3d-beginners--02-003
title: "2-3 Overlays and Viewport Shading – Lớp hiển thị và chế độ tô bóng"
description: "Sử dụng overlays và bốn chế độ shading để kiểm tra lưới, bề mặt và vật liệu trong Blender."
order: 3
difficulty: beginner
language: vi
tags: [blender, 3d, overlays, viewport-shading, modeling]
objectives:
  - Phân biệt Viewport Overlays và Viewport Shading.
  - Chọn chế độ shading phù hợp cho từng nhiệm vụ.
  - Bật Wireframe overlay và kiểm tra vật liệu trên một mô hình.
prerequisites:
  - Biết chọn đối tượng và điều hướng 3D Viewport.
assessment: true
---

# 2-3 Overlays and Viewport Shading – Lớp hiển thị và chế độ tô bóng

> [!SUMMARY]
> Overlays bổ sung đường lưới, thông tin chọn và các hướng dẫn trong Viewport. Shading quyết định cách bề mặt được hiển thị. Kết hợp hai nhóm tùy chọn giúp bạn kiểm tra hình học và vật liệu ở từng bước dựng hình.

## 1. Tổng quan

Khi dựng mô hình, bạn cần nhìn rõ cả hình khối và các cạnh của lưới. Khi kiểm tra vật liệu, những đường lưới có thể che mất màu sắc hoặc chi tiết bề mặt. Blender cho phép thay đổi cách hiển thị ngay trong 3D Viewport.

**Khóa học** [Blender 3D for Beginners Complete Modeling & Texturing guide](https://www.udemy.com/course/blender-3d-for-beginners-complete-modeling-and-texturing-guide/)  
**Module 02** Fundamentals · **Thứ tự** Bài 003 · **Loại** VIDEO_LECTURE · **Thời lượng video theo metadata** 6,6 phút

Bài học dùng Blender 4.4 và keymap mặc định làm mốc tham chiếu. Vị trí nút có thể thay đổi theo phiên bản, bố cục và kích thước cửa sổ.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của Overlays và Viewport Shading.
- [ ] Chuyển giữa Wireframe, Solid, Material Preview và Rendered.
- [ ] Bật Wireframe overlay để quan sát cạnh trên bề mặt.
- [ ] Kiểm tra một vật liệu đơn giản trong Material Preview.
- [ ] Nhận diện ít nhất hai nguyên nhân khiến hình hiển thị khác kết quả mong đợi.

## 3. Chuẩn bị

Mở một tệp Blender mới với cảnh mặc định. Bạn cần biết cách chọn Cube, xoay góc nhìn và mở Material Properties. Hãy lưu tệp thực hành riêng trước khi chỉnh mô hình.

## 4. Thử đoán trước

1. Khi tắt Overlays, các cạnh bạn đã tạo có bị xóa khỏi mesh không?
2. Vì sao một vật liệu có màu trong Material Preview nhưng trông xám trong Solid?
3. Nếu bật Wireframe overlay trong Solid, bạn có còn nhìn thấy bề mặt không?

## 5. Kiến thức cốt lõi

### 5.1. Các nút hiển thị trong 3D Viewport

![Thanh đầu 3D Viewport ở Object Mode](https://docs.blender.org/manual/en/4.4/_images/editors_3dview_introduction_3d-view-header-object-mode.png "3D Viewport Header")

*Hình 1. Header của 3D Viewport trong Blender Manual.* [Xem hướng dẫn giao diện Viewport](https://docs.blender.org/manual/en/4.4/editors/3dview/introduction.html).

Ở phía trên Viewport có nút **Show Overlays** và nhóm nút **Viewport Shading**. Khi cửa sổ hẹp, một phần Header có thể khuất. Bạn có thể mở rộng vùng Viewport hoặc cuộn ngang Header để tìm nút.

Biểu tượng gizmo có công tắc hiển thị riêng. Một số thông tin, chẳng hạn lưới sàn và đường viền chọn, được điều khiển qua Overlays.

```mermaid
flowchart TD
    A["3D Viewport"] --> B["Viewport Shading"]
    A --> C["Viewport Overlays"]
    B --> D["Wireframe, Solid"]
    B --> E["Material Preview, Rendered"]
    C --> F["Grid, Selection, Statistics"]
    C --> G["Wireframe overlay"]
```

*Sơ đồ thể hiện hai nhóm điều khiển chính.* Shading chọn cách hiển thị cảnh. Overlays bật thêm các thông tin hỗ trợ trên Viewport. Một số tùy chọn chỉ có tác dụng trong chế độ hoặc ngữ cảnh phù hợp.

### 5.2. Bốn chế độ Viewport Shading

| Chế độ | Hiển thị | Khi nên dùng |
| --- | --- | --- |
| **Wireframe** | Các cạnh của đối tượng, có thể thấy qua bề mặt | Xem cấu trúc hoặc chọn phần bị che |
| **Solid** | Bề mặt với ánh sáng hiển thị đơn giản, có tùy chọn Studio và MatCap | Dựng hình, kiểm tra silhouette và hình khối |
| **Material Preview** | Xem vật liệu bằng EEVEE với môi trường ánh sáng xem trước, có thể bật đèn và World của cảnh | Kiểm tra màu, độ nhám và texture |
| **Rendered** | Xem cảnh bằng render engine đang chọn, sử dụng thiết lập chiếu sáng của cảnh | Đánh giá vật liệu trong ánh sáng của cảnh |

Đặt con trỏ trong 3D Viewport rồi nhấn `Z` để mở pie menu và chọn chế độ. `Shift + Z` chuyển qua lại giữa Wireframe và chế độ shading trước đó với keymap mặc định.

> [!NOTE]
> Material Preview có thể không khả dụng khi render engine của cảnh là Workbench. Độ mượt của Material Preview và Rendered phụ thuộc phần cứng, độ phức tạp cảnh và engine.

### 5.3. Overlays và các tùy chọn thường dùng

| Tùy chọn | Công dụng |
| --- | --- |
| **Show Overlays** | Bật hoặc tắt nhóm lớp thông tin hỗ trợ trong Viewport |
| **Floor / Grid** | Hiện mặt sàn hoặc lưới theo kiểu góc nhìn |
| **Outline Selected** | Hiện đường viền đối tượng đang chọn |
| **Wireframe** | Vẽ cạnh lưới lên trên bề mặt trong các chế độ hiển thị phù hợp |
| **Statistics** | Hiện số lượng đối tượng và dữ liệu hình học theo ngữ cảnh |

Mở mũi tên cạnh Show Overlays để xem các tùy chọn. Khi chọn một mesh, Statistics có thể giúp bạn đọc số đỉnh, cạnh, mặt hoặc tam giác. Các số hiển thị thay đổi theo chế độ tương tác và đối tượng đang chọn.

Bạn cũng có thể bật Wireframe cho riêng một đối tượng qua **Object Properties → Viewport Display**. Tùy chọn này hữu ích khi chỉ cần xem cạnh của một mesh trong cảnh nhiều vật thể.

![Bảng Viewport Display của đối tượng](https://docs.blender.org/manual/en/4.4/_images/scene-layout_object_properties_display_panel.png "Viewport Display")

*Hình 2. Bảng Viewport Display trong Blender Manual.* [Đọc về Wireframe và All Edges](https://docs.blender.org/manual/en/4.4/scene_layout/object/properties/display.html).

### 5.4. Wireframe overlay khác Wireframe shading thế nào?

**Wireframe shading** chuyển cách hiển thị sang các cạnh. **Wireframe overlay** thêm đường cạnh lên cách hiển thị bề mặt đang dùng. Trong Solid, overlay giúp bạn cùng lúc nhìn thấy hình khối và các cạnh.

Trong Edit Mode, các đỉnh, cạnh và mặt được chọn có cách hiển thị riêng. Hãy quan sát nhãn Object Mode hoặc Edit Mode khi so sánh hình trên màn hình.

```mermaid
flowchart LR
    A["Cùng một mesh"] --> B["Solid"]
    A --> C["Solid + Wireframe overlay"]
    A --> D["Wireframe shading"]
    B --> E["Xem bề mặt"]
    C --> F["Xem bề mặt và cạnh"]
    D --> G["Xem các cạnh qua khối"]
```

Các nhánh dùng cùng hình học. Đổi chế độ hiển thị không tạo thêm mặt cho mesh. Nếu đã thêm modifier, cạnh nhìn thấy có thể phụ thuộc thiết lập hiển thị của modifier.

### 5.5. Kiểm tra vật liệu bằng Material Preview

Trong Material Properties, một vật liệu dùng Principled BSDF thường có các thông số **Base Color**, **Roughness** và **Metallic**. Base Color đặt màu cơ bản. Roughness điều khiển độ nhám phản xạ, còn Metallic điều chỉnh đặc tính kim loại của bề mặt.

![Các hình mẫu xem trước vật liệu trong Blender](https://docs.blender.org/manual/en/4.4/_images/render_materials_preview_shapes.png "Material Preview Shapes")

*Hình 3. Các hình mẫu của bảng Preview vật liệu.* [Xem tài liệu về hình mẫu vật liệu](https://docs.blender.org/manual/en/4.4/render/materials/preview.html).

Trong Material Preview, bạn có thể đổi HDRI để xem vật liệu dưới những môi trường ánh sáng khác nhau. Bật Scene Lights hoặc Scene World nếu muốn dùng các thành phần tương ứng của cảnh. Kết quả Rendered còn phụ thuộc render engine, đèn và World của cảnh.

## 6. Giải thích chi tiết

### 6.1. Vì sao Solid có thể trông xám?

Solid thường dùng màu hiển thị và ánh sáng của Viewport. Trong tùy chọn Solid, mục Color có thể dùng Material, Object, Random hoặc các nguồn màu khác. Chọn Material ở đây lấy màu hiển thị của vật liệu trong Viewport Display. Màu đó có thể khác Base Color của shader.

Nếu muốn đánh giá mạng shader và texture, hãy chuyển sang Material Preview. Nếu cần kiểm tra màu trong ánh sáng thực của cảnh, thử Rendered với thiết lập đèn và engine phù hợp.

### 6.2. Đồ thị minh họa số mặt khi chia đều

Giả sử một Cube có 6 mặt vuông và mỗi bước chia đều tách mỗi mặt thành 4 mặt vuông. Sau $n$ bước, số mặt là $6 \times 4^n$. Quan hệ này giúp hình dung vì sao lưới có thể tăng nhanh khi tăng mức chia.

Đoạn Python sau vẽ đồ thị lý thuyết bằng Matplotlib. Bạn có thể chạy ngoài Blender trong môi trường Python có cài `matplotlib`.

```python
import matplotlib.pyplot as plt

levels = list(range(6))
faces = [6 * 4**level for level in levels]

fig, ax = plt.subplots(figsize=(8, 4.5))
ax.plot(levels, faces, marker="o", color="#2878b5", linewidth=2)
ax.set_xticks(levels)
ax.set_xlabel("Số bước chia đều")
ax.set_ylabel("Số mặt")
ax.set_title("Số mặt của Cube khi chia đều")
ax.grid(alpha=0.3)
fig.tight_layout()
plt.show()
```

Ở bước 0 có 6 mặt, bước 1 có 24 mặt và bước 2 có 96 mặt. Đồ thị dùng giả định chia đều từng mặt. Số cạnh đang thấy trong Viewport còn phụ thuộc cách hiển thị mesh và modifier, chẳng hạn tùy chọn Optimal Display của Subdivision Surface.

## 7. Ví dụ minh họa

**Bài toán** Quan sát cùng một Cube ở Solid, Solid có Wireframe overlay và Material Preview.

1. Chọn Cube và đặt con trỏ trong 3D Viewport.
2. Nhấn `Z`, chọn Solid. Quan sát hình khối dưới ánh sáng hiển thị mặc định.
3. Mở menu cạnh Show Overlays và bật Wireframe. Kiểm tra các cạnh được vẽ trên bề mặt.
4. Tắt Wireframe overlay. Trong Material Properties, chọn vật liệu hiện có hoặc tạo vật liệu mới, rồi đổi Base Color.
5. Nhấn `Z`, chọn Material Preview. Chờ Viewport cập nhật và quan sát màu.
6. Chuyển lại Solid. So sánh cách hiển thị với Material Preview và kiểm tra Color trong tùy chọn Solid.

**Kết quả mong đợi** Cube giữ nguyên hình học khi bạn chỉ đổi tùy chọn hiển thị. Màu quan sát có thể thay đổi theo chế độ shading và thiết lập ánh sáng.

## 8. Thực hành

### 8.1. Kiểm tra lưới

- [ ] Tạo một UV Sphere bằng `F3` → `Add UV Sphere`.
- [ ] Chuyển Solid và bật Wireframe overlay.
- [ ] Bật Statistics, ghi lại số đỉnh và mặt đang hiển thị.
- [ ] Chuyển Wireframe shading và so sánh với Solid có overlay.
- [ ] Trở về Solid, tắt Wireframe overlay rồi xoay góc nhìn.

### 8.2. Kiểm tra vật liệu

- [ ] Tạo hoặc chọn vật liệu cho Sphere và đặt Base Color rõ ràng.
- [ ] Xem Sphere bằng Material Preview.
- [ ] Thử hai giá trị Roughness và quan sát vùng phản sáng.
- [ ] Chuyển Rendered và kiểm tra tác động của ánh sáng cảnh.
- [ ] Lưu tệp `viewport-shading-practice.blend` và chụp ảnh hai chế độ hiển thị.

<details>
<summary>Gợi ý kiểm tra kết quả</summary>

Khi bật Wireframe overlay trong Solid, bạn có thể thấy cạnh trên bề mặt. Khi chuyển Material Preview, màu và phản sáng chịu ảnh hưởng của vật liệu và môi trường xem trước. Rendered có thể khác nếu đèn hoặc World của cảnh được thiết lập khác.

</details>

### 8.3. Mở rộng sang game engine

Nếu mô hình dùng cho game, bạn có thể xuất một bản thử dưới dạng glTF 2.0 (`.glb`) và nhập vào engine hỗ trợ định dạng này. Kiểm tra kích thước, vật liệu và số tam giác sau khi nhập. Shader Blender có thể cần được dựng lại trong engine nếu dùng node không được định dạng xuất hỗ trợ.

## 9. Những lỗi thường gặp

| Hiện tượng | Nguyên nhân có thể | Cách kiểm tra |
| --- | --- | --- |
| Không thấy lưới sàn | Overlays đang tắt hoặc Floor bị tắt | Bật Show Overlays và kiểm tra tùy chọn Guides |
| Bật Wireframe nhưng thấy quá nhiều cạnh | Mesh dày hoặc modifier ảnh hưởng hiển thị | Kiểm tra Statistics và thiết lập modifier |
| Solid không hiện màu vừa đặt | Solid đang dùng nguồn màu khác | Kiểm tra Color của Solid và Viewport Display của vật liệu |
| Material Preview chậm | Shader, texture hoặc phần cứng khiến việc cập nhật lâu | Chuyển về Solid để tiếp tục dựng hình, kiểm tra lại vật liệu khi cần |
| Rendered tối | Đèn hoặc World của cảnh chưa phù hợp | Kiểm tra đèn, World và render engine |
| Không thấy đường viền chọn | Overlays hoặc Outline Selected bị tắt | Kiểm tra công tắc và tùy chọn Overlays |

## 10. Giải thích bằng lời của bạn

1. Vì sao Wireframe overlay hữu ích khi đang dựng hình?
2. Khi nào bạn nên dùng Material Preview để xem màu và khi nào cần thử Rendered?
3. Vì sao ảnh chụp ở Solid chưa đủ để kết luận vật liệu hiển thị đúng trong game?

## 11. Câu hỏi ôn tập

Hãy tự chọn đáp án trước khi xem phần giải thích.

### Câu 1

Bạn muốn nhìn đồng thời bề mặt và các cạnh của mesh trong Solid. Nên làm gì?

A. Bật Wireframe overlay  
B. Chuyển sang Rendered  
C. Tắt toàn bộ Overlays  
D. Chỉ đổi màu nền

**Đáp án:** A. **Giải thích:** Wireframe overlay thêm cạnh lên bề mặt đang hiển thị, giúp quan sát cả hai.

### Câu 2

Bạn muốn xem vật liệu với môi trường ánh sáng xem trước. Chế độ nào phù hợp?

A. Wireframe  
B. Material Preview  
C. Solid với màu Random  
D. Edit Mode

**Đáp án:** B. **Giải thích:** Material Preview hiển thị shader với môi trường xem trước và cho phép đổi HDRI.

### Câu 3

Một vật liệu có Base Color đỏ nhưng Cube vẫn xám trong Solid. Bước kiểm tra đầu tiên là gì?

A. Xóa vật liệu  
B. Tăng số mặt của Cube  
C. Kiểm tra Color của Solid và chuyển sang Material Preview để xem shader  
D. Tắt đèn trong cảnh

**Đáp án:** C. **Giải thích:** Solid có nhiều nguồn màu hiển thị. Base Color của shader có thể khác màu dùng trong Viewport Display.

### Câu 4

Bạn muốn xem cảnh bằng render engine đang chọn. Nên dùng chế độ nào?

A. Wireframe  
B. Solid  
C. Material Preview mặc định  
D. Rendered

**Đáp án:** D. **Giải thích:** Rendered dùng render engine của cảnh để xem trước kết quả chiếu sáng và vật liệu.

### Câu 5

Muốn theo dõi số mặt của mesh đang chọn, bạn nên bật tùy chọn nào?

A. Statistics  
B. Scene World  
C. MatCap  
D. HDRI Preview

**Đáp án:** A. **Giải thích:** Statistics hiển thị số lượng hình học theo ngữ cảnh chọn và chế độ hiện tại.

### Câu 6

Đúng hay sai? “Tắt Overlays sẽ xóa các cạnh của mesh.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Tắt lớp hiển thị không xóa dữ liệu hình học.

### Câu 7

Đúng hay sai? “Material Preview và Rendered luôn cho hình ảnh giống nhau.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Hai chế độ có thể dùng môi trường ánh sáng và thiết lập render khác nhau.

### Câu 8

Đúng hay sai? “Chuyển từ Solid sang Wireframe shading tự tạo thêm các mặt cho mesh.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Chuyển shading thay đổi cách hiển thị. Số mặt chỉ đổi khi có thao tác hoặc thiết lập tác động đến hình học.

## 12. Luyện thêm

Ghép mỗi nhiệm vụ với chế độ hoặc tùy chọn phù hợp.

1. Kiểm tra hình khối khi dựng nhanh.
2. Xem các cạnh trên bề mặt Solid.
3. Kiểm tra Base Color dưới môi trường xem trước.
4. Đánh giá ánh sáng của cảnh bằng render engine đã chọn.

A. Material Preview  
B. Solid  
C. Rendered  
D. Wireframe overlay

<details>
<summary>Đáp án ghép cặp</summary>

1 – B, 2 – D, 3 – A, 4 – C.

</details>

## 13. Tóm tắt kiến thức

- Shading quyết định cách hiển thị bề mặt và cảnh trong Viewport.
- Overlays bổ sung thông tin như lưới, viền chọn và Statistics.
- Wireframe overlay có thể giúp nhìn cạnh trên bề mặt Solid.
- Material Preview phù hợp để kiểm tra shader nhanh. Rendered giúp xem vật liệu trong thiết lập ánh sáng và engine của cảnh.
- Khi kết quả khác mong đợi, kiểm tra chế độ shading, tùy chọn overlay và nguồn màu trước.

## 14. Tài liệu tham khảo

1. [Blender Manual – Viewport Shading](https://docs.blender.org/manual/en/4.4/editors/3dview/display/shading.html) – bốn chế độ và tùy chọn hiển thị.
2. [Blender Manual – Viewport Overlays](https://docs.blender.org/manual/en/4.4/editors/3dview/display/overlays.html) – lưới, cạnh và Statistics.
3. [Blender Manual – Viewport Display](https://docs.blender.org/manual/en/4.4/scene_layout/object/properties/display.html) – thiết lập hiển thị từng đối tượng.
4. [Blender Manual – Principled BSDF](https://docs.blender.org/manual/en/4.4/render/shader_nodes/shader/principled.html) – Base Color, Roughness và Metallic.
5. [Blender Manual – glTF](https://docs.blender.org/manual/en/4.4/addons/import_export/scene_gltf2.html) – xuất và nhập mô hình cho ứng dụng khác.

Các ảnh minh họa thuộc [Blender 4.4 Manual](https://docs.blender.org/manual/en/4.4/) của Blender Documentation Team. Xem [giấy phép tài liệu](https://docs.blender.org/manual/en/4.4/copyright.html) khi sử dụng lại.
