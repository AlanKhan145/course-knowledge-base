---
id: blender-3d-beginners--02-002
title: "2-2 Navigation in the 3D View – Điều hướng trong không gian 3D"
description: "Thực hành xoay, dịch, phóng và căn góc nhìn để kiểm tra mô hình trong Blender."
order: 2
difficulty: beginner
language: vi
tags: [blender, 3d, navigation, viewport]
objectives:
  - Phân biệt Orbit, Pan, Zoom và biến đổi đối tượng.
  - Chuyển giữa các góc nhìn trục và kiểu chiếu.
  - Tìm lại đối tượng và kiểm tra hình khối từ nhiều phía.
prerequisites:
  - Có Blender trên máy tính và biết mở một tệp cảnh.
assessment: true
---

# 2-2 Navigation in the 3D View – Điều hướng trong không gian 3D

> [!SUMMARY]
> Orbit, Pan và Zoom giúp bạn quan sát mô hình từ nhiều hướng. Kết hợp góc nhìn theo trục với Frame Selected giúp kiểm tra hình khối và tìm lại đối tượng khi bị khuất.

## 1. Tổng quan

Một khối có thể trông cân đối ở góc nhìn xiên nhưng lộ mặt lệch khi nhìn từ trên xuống. Trong Blender, 3D Viewport cho phép bạn đổi vị trí và hướng quan sát để kiểm tra cảnh từ nhiều phía.

Bài học sử dụng keymap mặc định của Blender 4.4 làm mốc tham chiếu. Các phím tắt có thể khác nếu bạn đã đổi keymap hoặc bật tùy chọn mô phỏng Numpad.

**Khóa học** [Blender 3D for Beginners Complete Modeling & Texturing guide](https://www.udemy.com/course/blender-3d-for-beginners-complete-modeling-and-texturing-guide/)  
**Module 02** Fundamentals · **Thứ tự** Bài 002 · **Loại** VIDEO_LECTURE · **Thời lượng video theo metadata** 5,3 phút

## 2. Mục tiêu học tập

- [ ] Phân biệt Orbit, Pan, Zoom và Rotate Object.
- [ ] Xem mô hình từ trước, phải và trên bằng phím hoặc gizmo.
- [ ] Giải thích khác biệt cơ bản giữa Perspective và Orthographic.
- [ ] Dùng Frame Selected để tìm lại đối tượng.
- [ ] Kiểm tra một mô hình đơn giản từ ít nhất ba hướng và ghi lại kết quả.

## 3. Chuẩn bị

Mở Blender, tạo cảnh mới với khối Cube mặc định. Chuột có nút giữa và con lăn sẽ thuận tiện cho việc thực hành. Nếu dùng laptop thiếu Numpad, bạn có thể thao tác với navigation gizmo hoặc tìm lệnh bằng `F3`.

Trong các bước dùng phím điều hướng, hãy đặt con trỏ trên 3D Viewport. Nhiều phím tắt hoạt động theo vùng đang chứa con trỏ.

## 4. Thử đoán trước

1. Khi kéo nút chuột giữa để xoay góc nhìn, giá trị Rotation của Cube có đổi không?
2. Khi Cube nằm ngoài khung nhìn, bạn nên phóng to Cube bằng Scale hay đưa góc nhìn về đối tượng?
3. Khi nhìn từ phía trước, hai điểm nằm ở độ sâu khác nhau có thể che nhau không?

## 5. Kiến thức cốt lõi

### 5.1. Navigation Gizmo

![Gizmo điều hướng của Blender trong 3D Viewport](https://docs.blender.org/manual/en/4.4/_images/editors_3dview_navigate_introduction_gizmo.png "Navigation Gizmo")
*Hình 1. Gizmo điều hướng trong Blender Manual.* [Xem hướng dẫn Navigation Introduction](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/introduction.html).

Gizmo thường nằm ở góc trên bên phải của Viewport. Các trục màu cho biết hướng nhìn hiện tại. Kéo gizmo bằng chuột trái để xoay góc nhìn. Nhấp vào nhãn trục để nhìn dọc theo trục đó, rồi nhấp lại cùng trục để xem phía đối diện.

Các nút điều hướng bên dưới gizmo hỗ trợ zoom, pan và chuyển góc nhìn camera. Nếu gizmo bị ẩn, hãy kiểm tra tùy chọn hiển thị gizmo của Viewport.

### 5.2. Orbit, Pan và Zoom

**Orbit** xoay góc quan sát quanh điểm quan tâm. Bạn có thể nhìn mặt sau của Cube bằng cách xoay góc nhìn. **Pan** dịch khung nhìn sang ngang hoặc dọc để đưa vùng cần xem vào giữa. **Zoom** thay đổi mức phóng đại để quan sát chi tiết hoặc nhìn toàn cảnh.

| Thao tác | Cách dùng với chuột | Khi nên dùng |
| --- | --- | --- |
| Orbit | Giữ nút chuột giữa và kéo | Xem các mặt khuất của mô hình |
| Pan | Giữ `Shift` và nút chuột giữa rồi kéo | Dịch vùng quan sát sang bên hoặc lên xuống |
| Zoom | Lăn con lăn lên hoặc xuống | Xem chi tiết hoặc lùi ra xa |

```mermaid
flowchart TD
    A["Cần kiểm tra mô hình"] --> B{"Vấn đề góc nhìn"}
    B -->|"Mặt bị khuất"| C["Orbit"]
    B -->|"Vùng cần xem lệch tâm"| D["Pan"]
    B -->|"Chi tiết quá nhỏ"| E["Zoom"]
    C --> F["Quan sát lại"]
    D --> F
    E --> F
```

Sơ đồ gợi ý chọn thao tác theo điều bạn đang cần quan sát. Trong thực tế, bạn thường kết hợp cả ba để đưa chi tiết vào vị trí dễ xem.

### 5.3. Góc nhìn theo trục

Các góc nhìn theo trục giúp kiểm tra chiều rộng, chiều cao và chiều sâu của mô hình. Với keymap mặc định, dùng các phím trên cụm Numpad.

| Góc nhìn | Phím |
| --- | --- |
| Trước / sau | `Numpad 1` / `Ctrl + Numpad 1` |
| Phải / trái | `Numpad 3` / `Ctrl + Numpad 3` |
| Trên / dưới | `Numpad 7` / `Ctrl + Numpad 7` |
| Xoay từng bước | `Numpad 2`, `4`, `6`, `8` |
| Đổi Perspective / Orthographic | `Numpad 5` |
| Đưa đối tượng được chọn vào khung nhìn | `Numpad .` |
| Hiện toàn bộ đối tượng trong cảnh | `Home` |
| Chuyển góc nhìn camera | `Numpad 0` |

`Numpad .` là phím dấu thập phân trên cụm Numpad. Nếu không có cụm này, dùng gizmo để căn trục hoặc đặt con trỏ trong Viewport, nhấn `F3` và tìm `Frame Selected`.

> [!TIP]
> Có thể bật `Emulate Numpad` trong Preferences → Input để dùng hàng phím số thay cho Numpad. Tùy chọn này ảnh hưởng đến chức năng của hàng phím số, vì vậy hãy kiểm tra các phím bạn thường dùng.

### 5.4. Perspective và Orthographic

Ở **Perspective**, vật gần thường trông lớn hơn vật cùng kích thước ở xa. Kiểu chiếu này thuận tiện khi đánh giá cảm giác chiều sâu. Ở **Orthographic**, kích thước chiếu của các vật giống nhau không phụ thuộc vào khoảng cách dọc hướng nhìn. Điều đó hữu ích khi kiểm tra hình dáng theo các trục.

Hình minh họa kiểu chiếu có thể xem tại [Blender Manual – Perspective/Orthographic](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/projections.html). Khi so sánh, hãy giữ nguyên mô hình và chuyển kiểu chiếu bằng `Numpad 5`.

### 5.5. Xem nhiều hướng cùng lúc

![Quad View với ba góc nhìn theo trục và một góc nhìn tự do](https://docs.blender.org/manual/en/4.4/_images/editors_3dview_navigate_views_quad.png "Quad View")
*Hình 2. Quad View trong Blender Manual.* [Hướng dẫn Contextual Views](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/views.html).

Nhấn `Ctrl + Alt + Q` trong 3D Viewport để bật hoặc tắt Quad View. Bố cục này cho phép xem ba góc nhìn trực giao và một góc nhìn tự do trong cùng Viewport. Nếu màn hình nhỏ, chuyển lần lượt giữa các góc trục thường dễ quan sát hơn.

## 6. Giải thích chi tiết

### 6.1. Góc nhìn và phép biến đổi đối tượng

Orbit thay đổi cách bạn quan sát cảnh. Rotate Object, thường bắt đầu bằng `R` trong Object Mode, thay đổi góc xoay của đối tượng. Để kiểm tra, hãy chọn Cube, mở Sidebar bằng `N` và theo dõi Rotation trong thẻ Item.

Khi chỉ orbit Viewport ở chế độ quan sát thông thường, Rotation của Cube giữ nguyên. Nếu đang nhìn qua camera và bật `Lock Camera to View`, việc điều hướng có thể di chuyển hoặc xoay camera. Hãy kiểm tra tùy chọn này trước khi chỉnh góc máy quay.

![Góc nhìn qua camera trong Blender](https://docs.blender.org/manual/en/4.4/_images/editors_3dview_navigate_camera-view_example.png "Camera View")

*Hình 3. Góc nhìn camera trong Blender Manual.* [Hướng dẫn Camera View](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/camera_view.html).

### 6.2. Đồ thị minh họa hiệu ứng phối cảnh

Giả sử hai vật có cùng chiều cao và cùng hướng, nằm cách điểm nhìn lần lượt 2 m và 4 m. Trong mô hình camera lỗ kim đơn giản, chiều cao ảnh tỉ lệ nghịch với khoảng cách theo trục nhìn. Với phép chiếu trực giao, chiều cao ảnh giữ nguyên khi chỉ thay đổi khoảng cách đó.

Đoạn Python sau vẽ quan hệ minh họa bằng Matplotlib. Các giá trị đã chuẩn hóa theo chiều cao ảnh ở khoảng cách 2 m. Đây là mô hình hình học đơn giản để học cách đọc góc nhìn, chưa tính các thiết lập camera hay zoom cụ thể của Blender.

```python
import matplotlib.pyplot as plt

distances = [2 + i * 0.1 for i in range(81)]
perspective = [2 / d for d in distances]
orthographic = [1.0 for d in distances]

fig, ax = plt.subplots(figsize=(8, 4.5))
ax.plot(distances, perspective, label="Perspective", linewidth=2.5)
ax.plot(distances, orthographic, label="Orthographic", linewidth=2.5)
ax.set_xlabel("Khoảng cách theo trục nhìn (m)")
ax.set_ylabel("Chiều cao ảnh tương đối")
ax.set_title("Ảnh của vật có cùng chiều cao")
ax.set_ylim(0, 1.15)
ax.grid(alpha=0.25)
ax.legend()
fig.tight_layout()
plt.show()
```

Chạy đoạn mã trong môi trường Python có `matplotlib`. Ở khoảng cách 4 m, đường Perspective đạt 0,5. Đường Orthographic giữ ở mức 1 theo giả định phép chiếu và mức zoom cố định.

### 6.3. Khi mất dấu đối tượng

Chọn đối tượng trong Outliner, đưa con trỏ vào Viewport rồi dùng Frame Selected. Nếu muốn xem toàn cảnh, dùng `Home`. Trường hợp đối tượng bị ẩn, kiểm tra trạng thái hiển thị trong Outliner trước.

```mermaid
flowchart TD
    A["Không thấy đối tượng"] --> B{"Có trong Outliner?"}
    B -->|"Có"| C["Kiểm tra hiển thị và chọn"]
    C --> D["Frame Selected"]
    B -->|"Không"| E["Kiểm tra cảnh và Collection"]
    D --> F["Quan sát lại Viewport"]
    E --> F
```

Frame Selected điều chỉnh khung nhìn theo vùng được chọn. Nếu chưa chọn được đối tượng hoặc đối tượng đang bị ẩn, hãy xử lý trạng thái chọn và hiển thị trước.

> [!WARNING]
> Khi đang ở Local View, bạn có thể chỉ thấy nhóm đối tượng đã cô lập. Dùng `Numpad /` để bật hoặc tắt Local View khi con trỏ ở Viewport, rồi kiểm tra lại cảnh.

## 7. Ví dụ minh họa

**Bài toán** Kiểm tra một Cube đã được kéo dài theo trục X từ góc trước, phải và trên.

1. Chọn Cube trong Object Mode. Nhấn `S`, `X`, nhập `2` rồi `Enter` để kéo dài theo X.
2. Nhấn `Numpad 1` và quan sát chiều ngang, chiều cao của hình.
3. Nhấn `Numpad 3` để nhìn dọc trục X. Bạn sẽ thấy mặt đầu của khối.
4. Nhấn `Numpad 7` để xem mặt trên và kiểm tra chiều dài theo X.
5. Dùng chuột giữa để orbit về góc xiên. So sánh hình dáng quan sát với ba góc trục.

Ở bước đầu, Scale thay đổi hình khối. Những bước đổi góc nhìn sau đó giúp kiểm tra hình vừa chỉnh. Nếu kết quả có vẻ khó hiểu, xem lại trục có nhãn trên gizmo.

## 8. Thực hành

### 8.1. Điều hướng quanh Cube

- [ ] Tạo một cảnh mới và chọn Cube.
- [ ] Mở Sidebar, ghi lại Rotation của Cube.
- [ ] Orbit, Pan và Zoom quanh Cube.
- [ ] Kiểm tra lại Rotation khi đang ở Object Mode.
- [ ] Chuyển lần lượt sang góc trước, phải và trên.
- [ ] Dùng Frame Selected để đưa Cube vào khung nhìn.

### 8.2. Kiểm tra hai vật thể

Thêm một UV Sphere bằng `F3` và lệnh `Add UV Sphere`. Di chuyển Sphere sang bên theo trục X với `G`, `X`, nhập `3` và `Enter`. Trong góc nhìn trước, Sphere có thể hiện cạnh Cube. Hãy đổi sang góc nhìn phải và quan sát khả năng hai vật che nhau.

- [ ] Chọn từng vật trong Outliner và dùng Frame Selected.
- [ ] Chụp ảnh một góc nhìn thấy rõ cả hai vật.
- [ ] Lưu tệp `navigation-practice.blend`.

<details>
<summary>Gợi ý kiểm tra kết quả</summary>

Nếu hai vật chồng lên nhau ở góc nhìn dọc trục X, hãy chuyển sang góc trước hoặc góc xiên. Vị trí theo X có thể làm hai vật nằm trên cùng đường nhìn khi nhìn từ bên phải. Kiểm tra vị trí của chúng trong Sidebar để xác nhận.

</details>

## 9. Những lỗi thường gặp

| Hiện tượng | Nguyên nhân có thể | Cách xử lý |
| --- | --- | --- |
| Mô hình dường như biến dạng khi nhìn gần | Hiệu ứng phối cảnh hoặc góc nhìn quá gần | Lùi góc nhìn và thử Orthographic |
| Không thấy đối tượng sau khi pan | Khung nhìn lệch khỏi đối tượng | Chọn trong Outliner và dùng Frame Selected |
| Phím số cho kết quả khác | Dùng hàng số thường hoặc keymap đã đổi | Kiểm tra Numpad, Preferences và gizmo |
| Xoay góc nhìn làm camera đổi vị trí | Đang ở Camera View với Lock Camera to View bật | Tắt khóa hoặc thoát Camera View |
| Chỉ thấy một vài đối tượng | Local View hoặc đối tượng đang bị ẩn | Kiểm tra Local View và trạng thái hiển thị |

## 10. Giải thích bằng lời của bạn

1. Orbit khác Rotate Object như thế nào?
2. Vì sao góc nhìn từ trên hữu ích khi kiểm tra vị trí của hai vật trên mặt phẳng XY?
3. Khi nào Perspective khiến bạn cần kiểm tra thêm bằng Orthographic?

## 11. Câu hỏi ôn tập

Chọn đáp án trước khi đọc phần giải thích.

### Câu 1

Bạn muốn nhìn mặt sau của Cube mà giữ nguyên vị trí và góc xoay của nó. Nên dùng thao tác nào?

A. Rotate Object bằng `R`  
B. Orbit Viewport  
C. Scale theo trục X  
D. Di chuyển Cube bằng `G`  

**Đáp án:** B. **Giải thích:** Orbit thay đổi góc quan sát. Các thao tác còn lại biến đổi đối tượng.

### Câu 2

Chi tiết cần xem nằm lệch về bên trái khung nhìn. Thao tác nào dịch vùng quan sát mà không chủ động xoay góc nhìn?

A. Pan  
B. Orbit  
C. Rotate Object  
D. Toggle Camera View  

**Đáp án:** A. **Giải thích:** Pan dịch khung nhìn theo hướng ngang hoặc dọc của màn hình.

### Câu 3

Phím mặc định nào đưa Viewport về góc nhìn từ trên?

A. `Numpad 1`  
B. `Numpad 3`  
C. `Numpad 7`  
D. `Numpad 0`  

**Đáp án:** C. **Giải thích:** Numpad 7 căn góc nhìn theo hướng từ trên xuống. Numpad 0 chuyển sang góc nhìn camera.

### Câu 4

Hai khối bằng nhau trông lớn nhỏ khác nhau vì một khối ở xa hơn. Bạn muốn giảm ảnh hưởng của độ sâu khi so sánh hình dáng. Nên thử gì?

A. Tăng Scale của khối xa  
B. Xóa khối gần  
C. Đổi vật liệu của khối xa  
D. Chuyển sang Orthographic  

**Đáp án:** D. **Giải thích:** Orthographic loại bỏ sự thay đổi kích thước biểu kiến do khoảng cách theo hướng nhìn.

### Câu 5

Bạn đã chọn một đối tượng trong Outliner nhưng không thấy nó trong Viewport. Bước nào phù hợp?

A. Tăng Scale gấp mười lần  
B. Kiểm tra hiển thị rồi dùng Frame Selected trong Viewport  
C. Thêm một đối tượng giống hệt  
D. Xóa Collection hiện tại  

**Đáp án:** B. **Giải thích:** Sau khi bảo đảm đối tượng hiển thị, Frame Selected đưa khung nhìn về vùng được chọn.

### Câu 6

Đúng hay sai? “Khi chỉ Orbit Viewport thông thường, Rotation của Cube luôn thay đổi.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Orbit điều chỉnh góc quan sát. Rotation của Cube chỉ thay đổi khi có thao tác tác động đến đối tượng hoặc dữ liệu liên quan.

### Câu 7

Đúng hay sai? “Numpad 5 có thể chuyển giữa Perspective và Orthographic với keymap mặc định.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phím này đổi kiểu chiếu của Viewport.

### Câu 8

Đúng hay sai? “Khi bật Lock Camera to View, điều hướng trong Camera View có thể thay đổi camera.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Camera được khóa theo góc nhìn nên thao tác điều hướng có thể làm camera di chuyển hoặc xoay.

## 12. Luyện thêm

Ghép thao tác với tình huống phù hợp.

1. Orbit
2. Pan
3. Frame Selected
4. Zoom

A. Đưa đối tượng đang chọn vào khung nhìn.  
B. Xem mặt sau của vật.  
C. Phóng lớn một chi tiết.  
D. Dịch vùng quan sát sang phải.

<details>
<summary>Đáp án ghép cặp</summary>

1 – B, 2 – D, 3 – A, 4 – C.

</details>

## 13. Tóm tắt kiến thức

- Orbit xoay góc nhìn, Pan dịch khung nhìn và Zoom thay đổi mức phóng đại.
- Góc nhìn theo trục hỗ trợ kiểm tra hình dáng và vị trí.
- Perspective thể hiện chiều sâu, còn Orthographic giữ kích thước chiếu ổn định theo độ sâu khi mức chiếu cố định.
- Frame Selected giúp tìm lại đối tượng đã chọn.
- Luôn kiểm tra Camera View và Lock Camera to View khi thao tác với camera.

## 14. Tài liệu tham khảo

1. [Blender Manual – Navigation Introduction](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/introduction.html) – gizmo và các cách điều hướng.
2. [Blender Manual – Navigation](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/navigation.html) – Orbit, Pan, Frame Selected.
3. [Blender Manual – Perspective/Orthographic](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/projections.html) – hai kiểu chiếu.
4. [Blender Manual – Contextual Views](https://docs.blender.org/manual/en/4.4/editors/3dview/navigate/views.html) – Quad View.
5. [Blender Manual – Input](https://docs.blender.org/manual/en/4.4/editors/preferences/input.html) – Emulate Numpad và thiết lập đầu vào.

Ảnh minh họa thuộc [Blender 4.4 Manual](https://docs.blender.org/manual/en/4.4/) của Blender Documentation Team. Xem [giấy phép tài liệu](https://docs.blender.org/manual/en/4.4/copyright.html) để biết điều kiện sử dụng lại.
