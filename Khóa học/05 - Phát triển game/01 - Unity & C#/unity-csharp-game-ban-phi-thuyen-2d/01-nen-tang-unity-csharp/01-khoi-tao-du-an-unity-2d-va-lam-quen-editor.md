---
id: "star-shooter--01"
title: "Khởi tạo dự án Unity 2D và làm quen Editor"
description: "Tạo dự án Unity 2D, tổ chức tài nguyên và nhận biết các khu vực Editor cần dùng khi bắt đầu phát triển game."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "unity-editor", "game-2d"]
objectives:
  - "Giải thích vai trò của Scene, GameObject và Component trong một trò chơi 2D."
  - "Tạo dự án 2D và tổ chức các thư mục tài nguyên cơ bản."
  - "Nhận biết Hierarchy, Inspector, Console và Play Mode trong Unity Editor."
  - "Lưu Scene, thiết lập Camera và kiểm tra tỉ lệ khung hình phù hợp."
prerequisites:
  - "Khuyến nghị biết Không yêu cầu kinh nghiệm lập trình; cần máy tính cài Unity Hub và Unity Editor tương thích"
assessment: true
---

# Khởi tạo dự án Unity 2D và làm quen Editor
> [!SUMMARY] Tóm tắt nhanh
> Bạn sẽ tạo nơi làm việc cho game bắn phi thuyền, biết cách Unity tổ chức cảnh và đối tượng, rồi cấu hình Camera để quan sát trò chơi đúng cách.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một trò chơi hoàn chỉnh cần nhiều kỹ năng phối hợp: lập trình C# cơ bản, gọi các chức năng có sẵn của Unity và kết nối script với đối tượng trong game. Trước khi viết hành vi cho phi thuyền, ta cần tạo dự án và hiểu nơi chứa từng loại tài nguyên. Unity Editor cung cấp các cửa sổ để sắp xếp cảnh, chỉnh thuộc tính và xem lỗi. Đây là điểm khởi đầu của khóa Làm game bắn phi thuyền 2D bằng Unity và C#; các bài sau sẽ đi sâu vào C# và Unity API.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của Scene, GameObject và Component trong một trò chơi 2D.
- [ ] Tạo dự án 2D và tổ chức các thư mục tài nguyên cơ bản.
- [ ] Nhận biết Hierarchy, Inspector, Console và Play Mode trong Unity Editor.
- [ ] Lưu Scene, thiết lập Camera và kiểm tra tỉ lệ khung hình phù hợp.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Không yêu cầu kinh nghiệm lập trình; cần máy tính cài Unity Hub và Unity Editor tương thích. Bài giải thích đủ để bạn học độc lập.

Bạn chỉ cần nhớ hai ý: dự án là nơi tập hợp mã và tài nguyên; game 2D vẫn được Unity biểu diễn bằng các đối tượng có vị trí trong không gian, dù phần chơi chủ yếu diễn ra trên một mặt phẳng.

## 4. Thử đoán trước
1. Nếu một phi thuyền cần hình ảnh và khả năng di chuyển, Unity thường ghép những phần nào để tạo ra nó?
2. Khi bấm Play rồi thay đổi một thuộc tính, thay đổi đó có tự động trở thành nội dung đã lưu không?
3. Vì sao cần kiểm tra khung hình ở nhiều tỉ lệ màn hình?

## 5. Kiến thức cốt lõi

### 5.1. Chọn phiên bản và tạo dự án
**Unity Hub** là ứng dụng quản lý các bản Unity Editor và dự án. Cài hoặc chọn phiên bản Unity phù hợp với máy tính và yêu cầu của khóa học; nên dùng cùng một phiên bản ổn định xuyên suốt dự án để tránh khác biệt giao diện hoặc hành vi do phiên bản. Tạo dự án mới bằng mẫu 2D. Tên dự án nên ngắn, dễ nhận biết, chẳng hạn `StarShooter2D`.

Mẫu 2D giúp khởi đầu với cách cấu hình phù hợp cho nội dung hai chiều. Nó không tự tạo gameplay. Phi thuyền, đạn, kẻ địch và luật chơi vẫn cần được thêm vào ở các bước sau.

### 5.2. Cấu trúc thư mục
**Assets** (tài nguyên dự án) là nơi chứa nội dung Unity sử dụng như scene, script, hình ảnh, âm thanh và prefab. Có thể tạo các thư mục con `Scenes`, `Scripts`, `Prefabs` và `Art` để phân loại.

| Thư mục | Nội dung thường đặt | Ví dụ trong game |
|---|---|---|
| `Scenes` | Các cảnh có thể mở và chạy | Cảnh chơi chính |
| `Scripts` | Mã C# do ta viết | Điều khiển tàu |
| `Prefabs` | Mẫu đối tượng tái sử dụng | Mẫu viên đạn |
| `Art` | Hình ảnh và tài nguyên mỹ thuật | Hình tàu, nền |

Sắp xếp từ đầu giúp tìm nội dung nhanh và giảm nhầm lẫn khi dự án lớn dần. Tên thư mục nên mô tả rõ mục đích, không gom mọi thứ vào một thư mục chung.

### 5.3. Scene, GameObject và Component
**Scene** (cảnh) là một phần nội dung có thể mở trong Unity, thường chứa một màn chơi hoặc màn hình menu. **GameObject** (đối tượng game) là đơn vị được đặt trong Scene. **Component** (thành phần) bổ sung dữ liệu hoặc hành vi cho GameObject. Ví dụ, một đối tượng tàu có thể mang thành phần Transform để có vị trí, thành phần hiển thị hình ảnh, và script điều khiển.

```mermaid
flowchart TD
A["Scene"] --> B["GameObject: Phi thuyền"]
B --> C["Transform: vị trí và kích thước"]
B --> D["Thành phần hiển thị"]
B --> E["Script điều khiển"]
```

Một GameObject có thể có nhiều Component. Component không phải là một đối tượng độc lập trong cảnh; nó gắn vào GameObject để cùng tạo nên chức năng của đối tượng.

### 5.4. Các khu vực Editor
**Hierarchy** liệt kê GameObject thuộc Scene đang mở. **Inspector** hiển thị thuộc tính và Component của đối tượng đang chọn. **Console** báo lỗi, cảnh báo và thông tin từ Unity hoặc script. Chọn một đối tượng trong Hierarchy thường làm Inspector hiển thị các thành phần của nó.

**Play Mode** là chế độ chạy thử game trong Editor. Ta có thể quan sát gameplay và lỗi mà không cần build ra ứng dụng độc lập. Khi dừng Play Mode, các chỉnh sửa thuộc tính thực hiện trong lúc chạy thường bị hoàn nguyên; vì vậy hãy thay đổi giá trị thiết kế khi đã thoát Play Mode.

### 5.5. Lưu cảnh và Camera
**Camera** (camera) xác định vùng thế giới game được đưa lên màn hình. Trong game 2D, camera thường dùng chế độ chiếu phù hợp với mặt phẳng 2D, đặt hướng nhìn để thấy các đối tượng cần thiết. **Tỉ lệ khung hình** là quan hệ giữa chiều rộng và chiều cao vùng hiển thị. Tỉ lệ khác nhau có thể làm vùng nhìn rộng hoặc hẹp hơn, nên bố trí tàu và nội dung quan trọng trong vùng an toàn.

Lưu Scene vào `Assets/Scenes` với tên dễ hiểu. Khi cần lưu thay đổi, dùng lệnh lưu Scene trong Editor. Scene là một tài sản riêng của dự án; lưu dự án và lưu Scene không nên bị nhầm là cùng một thao tác.

## 6. Giải thích chi tiết
Bắt đầu bằng một Scene trống giúp ta nhìn thấy cấu trúc tối thiểu thay vì phải đoán nhiều đối tượng có sẵn. Khi tạo phi thuyền, ta sẽ thêm GameObject vào Scene, rồi ghép Component để đặt vị trí, vẽ hình và bổ sung hành vi. Cách nhìn này giúp chia một đối tượng phức tạp thành các phần có nhiệm vụ rõ ràng.

Trong quy trình lập trình, C# cung cấp biến, kiểu dữ liệu, hàm và logic điều khiển. Unity API cung cấp các hàm có sẵn và cơ chế tham chiếu đến đối tượng game. Một script có thể chứa logic, nhưng để tác động lên phi thuyền, nó cần được gắn hoặc tham chiếu đúng đối tượng. Phần tiếp theo của khóa sẽ xây nền tảng C# và Unity API trước khi ta xây gameplay.

> [!TIP] Tổ chức từ đầu
> Tạo bốn thư mục `Scenes`, `Scripts`, `Prefabs` và `Art` ngay khi dự án mới hình thành. Khi thêm một tài nguyên, đặt nó vào đúng nhóm để sau này dễ tìm và thay thế.

> [!WARNING] Thoát Play Mode
> Nếu đang thử game mà chỉnh thuộc tính trong Inspector, hãy thoát Play Mode rồi chỉnh lại giá trị cần giữ. Thay đổi trong lúc chạy thường chỉ phục vụ thử nghiệm và có thể mất khi dừng.

> [!NOTE] Kiểm tra khung hình
> Một cảnh trông vừa vặn ở một tỉ lệ chưa chắc vẫn vừa ở tỉ lệ khác. Kiểm tra vùng nhìn của Camera để tránh đặt thông tin quan trọng sát mép màn hình.

Unity Editor là môi trường làm việc, còn game là nội dung được tạo và chạy bên trong môi trường đó. Console là nơi bắt đầu điều tra khi có lỗi; đọc thông báo cụ thể sẽ hữu ích hơn việc đoán nguyên nhân.

## 7. Ví dụ minh họa
Giả sử ta bắt đầu game bắn phi thuyền với một Scene tên `MainGame`.

1. Mở Unity Hub, chọn phiên bản Unity Editor phù hợp đã cài và tạo dự án bằng mẫu 2D. Đặt tên dự án `StarShooter2D` để nhận diện đây là game bắn phi thuyền.
2. Trong Assets, tạo `Scenes`, `Scripts`, `Prefabs` và `Art`. Lý do là cảnh, mã, mẫu đối tượng và hình ảnh có vai trò khác nhau.
3. Tạo hoặc lưu Scene vào `Scenes` với tên `MainGame`. Scene là nơi chứa các đối tượng của màn chơi, không phải nơi viết mã.
4. Quan sát Hierarchy để tìm GameObject của Camera. Chọn Camera và xem Inspector để hiểu các thuộc tính có thể điều chỉnh.
5. Chạy Play Mode để kiểm tra cảnh. Nếu Console báo lỗi, đọc dòng lỗi và tìm đối tượng hoặc script liên quan. Dừng Play Mode trước khi thực hiện thay đổi muốn giữ.
6. Kiểm tra khung hình ở các tỉ lệ có sẵn trong vùng xem Game. Xác nhận vùng nhìn vẫn đủ chỗ cho tàu và khu vực chơi.

Kết quả mong muốn là một dự án mở được, có Scene đã lưu và tài nguyên được xếp vào đúng thư mục. Chưa cần có cơ chế bắn hay kẻ địch; những phần đó thuộc các nội dung gameplay tiếp theo.

## 8. Thực hành
Tạo dự án 2D cho game phi thuyền và chuẩn bị một Scene trống có Camera.

- [ ] Chọn phiên bản Unity Editor tương thích qua Unity Hub và tạo dự án 2D.
- [ ] Tạo bốn thư mục `Scenes`, `Scripts`, `Prefabs` và `Art` trong Assets.
- [ ] Lưu Scene vào `Scenes` với tên `MainGame`.
- [ ] Chọn Camera và quan sát thuộc tính của nó trong Inspector.
- [ ] Mở Play Mode, quan sát cảnh, rồi dừng chế độ chạy.
- [ ] Kiểm tra ít nhất hai lựa chọn tỉ lệ khung hình trong vùng xem Game và ghi lại điều gì thay đổi.
- [ ] Mở Console và xác nhận bạn biết nơi xem lỗi hoặc cảnh báo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dự án hoàn thành khi Scene `MainGame` nằm trong `Assets/Scenes`, các thư mục còn lại tồn tại trong Assets, và Camera có thể quan sát vùng chơi. Khi đổi tỉ lệ khung hình, kích thước vùng nhìn trên màn hình thay đổi; hãy giữ nội dung quan trọng trong phần nhìn thấy ở các tỉ lệ cần hỗ trợ. Nếu có lỗi, đọc Console trước khi tiếp tục.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Scene với GameObject** — Scene là cảnh chứa nhiều đối tượng; GameObject là một đối tượng nằm trong cảnh.
- **Nhầm GameObject với Component** — GameObject là vật thể được tổ chức trong Scene; Component cung cấp thuộc tính hoặc hành vi gắn trên vật thể.
- **Nhầm Inspector với Hierarchy** — Hierarchy liệt kê đối tượng trong Scene; Inspector cho xem và chỉnh thành phần của đối tượng đang chọn.
- **Nhầm Play Mode với chỉnh sửa đã lưu** — Play Mode dùng để chạy thử; thay đổi trong lúc chạy thường bị hoàn nguyên khi dừng.

## 10. Giải thích bằng lời của bạn
1. Scene và GameObject khác nhau thế nào? Hãy lấy ví dụ từ màn chơi phi thuyền.
2. Vì sao một GameObject thường cần nhiều Component?
3. Bạn sẽ dùng Hierarchy, Inspector và Console vào những việc nào?
4. Tại sao cần lưu Scene và kiểm tra Camera ở nhiều tỉ lệ khung hình?

## 11. Câu hỏi ôn tập

### Câu 1
Trong Unity, nơi nào liệt kê các GameObject thuộc Scene đang mở?

A. Console  
B. Inspector  
C. Hierarchy  
D. Play Mode  

**Đáp án:** C. **Giải thích:** Hierarchy liệt kê đối tượng của Scene; Console hiển thị thông báo, Inspector xem thuộc tính của đối tượng được chọn, còn Play Mode là chế độ chạy thử.

### Câu 2
Bạn muốn xem và chỉnh các Component của Camera đang chọn. Cửa sổ nào phù hợp nhất?

A. Inspector  
B. Hierarchy  
C. Console  
D. Unity Hub  

**Đáp án:** A. **Giải thích:** Inspector hiển thị Component và thuộc tính của đối tượng được chọn. Hierarchy chỉ liệt kê đối tượng, Console báo thông tin, còn Unity Hub quản lý phiên bản và dự án.

### Câu 3
Thư mục nào phù hợp để lưu Scene `MainGame`?

A. `Art`  
B. `Scenes`  
C. `Scripts`  
D. `Prefabs`  

**Đáp án:** B. **Giải thích:** `Scenes` dành cho các cảnh. `Art` chứa tài nguyên mỹ thuật, `Scripts` chứa mã C#, còn `Prefabs` chứa mẫu đối tượng tái sử dụng.

### Câu 4
GameObject có thể được cấu tạo bằng cách nào? (chọn nhiều)

A. Chỉ bằng một dòng thông báo trong Console.  
B. Bằng cách ghép các Component có chức năng khác nhau.  
C. Bằng cách đặt Scene bên trong Inspector như một Component.  
D. Bằng Transform cùng các Component hiển thị hoặc hành vi phù hợp.  

**Đáp án:** B, D. **Giải thích:** GameObject nhận chức năng qua các Component gắn trên nó, như Transform, hiển thị và script hành vi. Console không cấu tạo đối tượng; Scene là nơi chứa các GameObject.

### Câu 5
Đúng hay sai: dừng Play Mode có thể làm hoàn nguyên những thay đổi thuộc tính được thực hiện trong lúc chạy thử.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Play Mode dùng để chạy thử và thay đổi trong lúc chạy thường không được giữ sau khi dừng. Muốn lưu giá trị thiết kế, hãy thoát chế độ chạy rồi chỉnh sửa.

### Câu 6
Vai trò chính của Camera trong game là gì?

A. Lưu mã C# để Unity biên dịch.  
B. Tạo thư mục con cho tài nguyên.  
C. Hiển thị vùng thế giới game lên màn hình.  
D. Liệt kê cảnh trong dự án.  

**Đáp án:** C. **Giải thích:** Camera xác định vùng thế giới game được đưa lên màn hình. Mã C# nằm trong script, thư mục dùng để tổ chức tài nguyên và danh sách đối tượng nằm trong Hierarchy.

### Câu 7
Vì sao cần kiểm tra cảnh ở nhiều tỉ lệ khung hình?

**Đáp án:** Tỉ lệ khung hình làm thay đổi vùng nhìn mà Camera đưa lên màn hình. Kiểm tra nhiều tỉ lệ giúp bảo đảm phi thuyền và nội dung quan trọng không bị khuất hoặc nằm quá sát mép.

## 12. Tóm tắt kiến thức
- Unity Hub giúp quản lý Unity Editor và dự án; mẫu 2D là điểm khởi đầu phù hợp cho game hai chiều.
- Assets chứa tài nguyên; `Scenes`, `Scripts`, `Prefabs` và `Art` giúp phân loại nội dung.
- Scene chứa GameObject; Component cung cấp thuộc tính hoặc hành vi cho GameObject.
- Hierarchy liệt kê đối tượng, Inspector xem thuộc tính, Console báo lỗi và Play Mode chạy thử.
- Lưu Scene riêng, thiết lập Camera và kiểm tra nhiều tỉ lệ khung hình để bố trí vùng chơi hợp lý.

## 13. Tài liệu tham khảo
- Làm game bắn phi thuyền 2D bằng Unity và C#
- Unity Manual: Scenes
- Unity Manual: GameObjects
- Unity Manual: The Inspector window

## 14. Bài học tiếp theo
Tiếp tục với [Mục tiêu khóa học, nền tảng C# và Unity API](./02-muc-tieu-khoa-hoc-nen-tang-c-va-unity-api.md) để kết nối các kỹ năng của khóa với cách viết script và gọi chức năng của Unity.
