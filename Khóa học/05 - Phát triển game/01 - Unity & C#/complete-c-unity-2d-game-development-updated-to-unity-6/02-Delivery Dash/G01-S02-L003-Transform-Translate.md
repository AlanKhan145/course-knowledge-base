---
id: unity-2d--delivery-dash--003-transform-translate
title: "Transform.Translate()"
description: "Di chuyển GameObject bằng vector, lựa chọn hệ tọa độ và kiểm soát tốc độ theo thời gian."
order: 3
difficulty: beginner
language: vi
tags: [unity, csharp, transform, movement, 2d]
objectives:
  - Giải thích độ dịch chuyển và hai hệ tọa độ của Translate.
  - Tính độ dịch chuyển theo tốc độ và thời gian.
  - Viết và kiểm tra script di chuyển ngang trong Unity.
prerequisites:
  - Biết tạo GameObject và gắn MonoBehaviour.
  - Biết biến, phương thức và Vector3 cơ bản trong C#.
assessment: true
---

# Transform.Translate()

> [!SUMMARY]
> `Transform.Translate()` dịch chuyển một đối tượng theo vector cho trước. Hãy chọn hệ tọa độ phù hợp và nhân tốc độ với thời gian của khung hình khi muốn chuyển động đều theo thời gian.

**Khóa học:** Complete C# Unity 2D Game Development (Updated To Unity 6)  
**Module 02:** Delivery Dash  
**Thứ tự:** Bài 003 · **Loại mục:** VIDEO_LECTURE · **Thời lượng metadata:** 4.5 phút  
**Trang khóa học:** [Unity Course trên Udemy](https://www.udemy.com/course/unitycourse)

## 1. Tổng quan

Trong một game giao hàng 2D, nhân vật có thể di chuyển sang trái hoặc phải khi người chơi nhấn phím. Mỗi lần cập nhật, script cần xác định hướng và khoảng cách cần đi. Phương thức `Transform.Translate()` cho phép cộng một độ dịch chuyển vào vị trí hiện tại của đối tượng. Bài học dùng một sprite đơn giản để quan sát chuyển động và kiểm tra ảnh hưởng của tốc độ khung hình.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tự kiểm tra các mục tiêu sau.

- [ ] Giải thích sự khác nhau giữa vị trí và độ dịch chuyển.
- [ ] Dự đoán hướng di chuyển khi dùng `Space.Self` và `Space.World`.
- [ ] Tính độ dịch chuyển bằng tốc độ nhân `Time.deltaTime`.
- [ ] Gắn script vào sprite, kiểm tra phím điều khiển và tìm nguyên nhân khi chuyển động sai.

## 3. Kiến thức cần chuẩn bị

- `GameObject` là đối tượng trong scene. Mỗi GameObject có một thành phần `Transform` lưu thông tin vị trí, góc quay và tỉ lệ.
- `Vector3` biểu diễn ba thành phần X, Y, Z. Trong scene 2D thông thường, chuyển động ngang thay đổi X và giữ nguyên Y, Z.
- `Update()` là hàm vòng đời được Unity gọi theo khung hình khi thành phần đang hoạt động và được bật.

## 4. Thử đoán trước

1. Nếu gọi `Translate(Vector3.right)` mỗi khung hình, đối tượng có đi cùng quãng đường sau một giây ở 30 FPS và 60 FPS không?
2. Nếu sprite xoay 90° quanh trục Z, `Vector3.right` trong `Space.Self` sẽ hướng về đâu?

Hãy ghi dự đoán trước khi xem phần giải thích và kiểm tra lại trong scene.

## 5. Kiến thức cốt lõi

### 5.1. Vị trí và độ dịch chuyển

`Transform.position` là vị trí trong hệ tọa độ thế giới. `Translate` nhận **độ dịch chuyển** trong hệ tọa độ được chọn. Mỗi lần gọi, vị trí mới được tính từ vị trí hiện tại.

Với một vector theo hệ thế giới, ta có thể viết

$$
\mathbf{p}_{\text{mới}} = \mathbf{p}_{\text{cũ}} + \Delta\mathbf{p}
$$

Nếu đối tượng ở $(2, 1, 0)$ và dịch chuyển theo $(3, 0, 0)$ trong `Space.World`, vị trí mới là $(5, 1, 0)$.

### 5.2. Cú pháp và hệ tọa độ

Hai cách gọi phổ biến được trình bày trong [Unity Scripting API](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Transform.Translate.html).

```csharp
transform.Translate(Vector3.right);
transform.Translate(Vector3.right, Space.World);
```

Dòng đầu dịch chuyển theo trục cục bộ, dòng thứ hai theo trục thế giới. Khi bỏ đối số `relativeTo`, Unity dùng `Space.Self`. Với `Space.World`, vector được áp dụng theo các trục thế giới.

| Hệ tọa độ | Hướng của `Vector3.right` | Khi sử dụng |
| --- | --- | --- |
| `Space.Self` | Theo trục X cục bộ, phụ thuộc góc quay của đối tượng | Di chuyển theo hướng riêng của đối tượng |
| `Space.World` | Theo trục X thế giới | Giữ chuyển động ngang theo trục X của scene |

Ví dụ, một sprite xoay +90° quanh trục Z có trục X cục bộ hướng lên theo Y thế giới. `Translate(Vector3.right, Space.Self)` sẽ đi lên, còn `Translate(Vector3.right, Space.World)` sẽ đi sang phải theo thế giới.

Hình từ Unity minh họa các trục của Transform trong Scene view.

![Các trục màu của công cụ Transform trong Unity](https://docs.unity3d.com/2022.3/Documentation/uploads/Main/TransformExample2.png "Các trục của Transform trong Scene view")

Trong Scene view, công cụ di chuyển giúp quan sát các trục. Có thể xem thêm [hướng dẫn thao tác vị trí trong Unity](https://docs.unity3d.com/6000.0/Documentation/Manual/PositioningGameObjects.html).

### 5.3. Luồng cập nhật chuyển động

```mermaid
flowchart TD
    A["Update"] --> B["Đọc phím ngang"]
    B --> C["Tính vector hướng"]
    C --> D["Nhân tốc độ và deltaTime"]
    D --> E["Translate trong Space.World"]
    E --> F["Vị trí mới"]
```

Ở mỗi khung hình, script đọc đầu vào và tính độ dịch chuyển. Nếu đầu vào bằng 0, vector bằng 0 nên vị trí giữ nguyên.

### 5.4. Tốc độ và thời gian

`Time.deltaTime` cho biết khoảng thời gian tính bằng giây trong hệ thời gian game giữa hai khung hình cập nhật liên tiếp. Khi tốc độ $v$ tính bằng đơn vị Unity mỗi giây, độ dịch chuyển có độ lớn

$$
\Delta s = v\,\Delta t
$$

Với $v = 4$ đơn vị/giây, ở khoảng 60 FPS, mỗi khung hình dịch khoảng $4/60 \approx 0.0667$ đơn vị. Ở khoảng 30 FPS, mỗi khung hình dịch khoảng $4/30 \approx 0.1333$ đơn vị. Tổng quãng đường trong một giây thời gian game vẫn xấp xỉ 4 đơn vị khi hướng và tốc độ không đổi.

Đồ thị minh họa vị trí X theo thời gian, xuất phát từ 0. Hai đường không nhân thời gian dùng bước 0.1 đơn vị mỗi khung hình và giả định FPS cố định.

```mermaid
xychart-beta
    title "Vị trí X theo thời gian"
    x-axis "Thời gian (giây)" [0, 1, 2, 3]
    y-axis "Vị trí X" 0 --> 18
    line [0, 4, 8, 12]
    line [0, 3, 6, 9]
    line [0, 6, 12, 18]
```

Theo thứ tự khai báo, ba đường biểu diễn tốc độ 4 đơn vị/giây có nhân `deltaTime`, bước 0.1 ở 30 FPS và bước 0.1 ở 60 FPS. Đây là số liệu tính theo giả định để minh họa. Trong game thực tế, FPS có thể thay đổi.

## 6. Giải thích chi tiết

Để đi theo hướng thế giới với tốc độ cố định, nhân vector hướng với tốc độ và thời gian. Trong ví dụ sau, `Vector3.right` là hướng X dương.

```csharp
transform.Translate(Vector3.right * speed * Time.deltaTime, Space.World);
```

Nếu `speed` bằng 4 và `Time.deltaTime` bằng 0.02, vector dịch chuyển là $(0.08, 0, 0)$. Nếu dùng `Space.Self`, hướng dịch chuyển còn phụ thuộc vào góc quay hiện tại của đối tượng.

> [!NOTE]
> `Time.deltaTime` chịu ảnh hưởng của thang thời gian game. Khi tạm dừng bằng `Time.timeScale = 0`, chuyển động trong ví dụ này sẽ dừng.

## 7. Ví dụ minh họa

### 7.1. Chuẩn bị scene

1. Mở một project 2D trong Unity 6. Tạo một sprite qua menu **GameObject > 2D Object > Sprites > Square** nếu mục này có trong project, hoặc kéo một sprite sẵn có vào scene.
2. Đặt vị trí sprite tại $(0, 0, 0)$ và giữ Rotation bằng 0 để quan sát ban đầu.
3. Tạo script C# tên `HorizontalMover` rồi gắn vào sprite.
4. Script dùng Input Manager cũ qua `Input.GetAxisRaw("Horizontal")`. Trong **Project Settings > Player**, kiểm tra **Active Input Handling** cho phép Input Manager cũ, chẳng hạn **Input Manager (Old)** hoặc **Both**. Unity có thể yêu cầu khởi động lại editor khi thay đổi. Kiểm tra trục `Horizontal` trong Input Manager nếu dùng cấu hình tùy chỉnh.

Hình sau minh họa các công cụ Transform trong giao diện Unity. Giao diện phiên bản đang dùng có thể khác đôi chút.

![Các công cụ di chuyển, xoay và thay đổi tỉ lệ trong Unity](https://docs.unity3d.com/2022.3/Documentation/uploads/Main/game-objects-transform-modes.png "Các công cụ Transform trong Unity")

### 7.2. Viết script

Lưu mã sau trong tệp `HorizontalMover.cs`.

```csharp
using UnityEngine;

public class HorizontalMover : MonoBehaviour
{
    [SerializeField] private float speed = 4f;

    private void Update()
    {
        float horizontal = Input.GetAxisRaw("Horizontal");
        Vector3 direction = new Vector3(horizontal, 0f, 0f);
        Vector3 displacement = direction * speed * Time.deltaTime;

        transform.Translate(displacement, Space.World);
    }
}
```

- `horizontal` nhận giá trị từ trục nhập. Với bàn phím và cấu hình mặc định, nhấn phím trái hoặc phải thường cho giá trị -1 hoặc 1.
- `direction` giới hạn chuyển động trên trục X thế giới.
- `displacement` là độ dịch chuyển của khung hình hiện tại.
- `Space.World` giữ hướng đi ngang theo scene ngay cả khi sprite xoay.

### 7.3. Chạy và kiểm tra

Nhấn **Play**, chọn cửa sổ **Game** rồi giữ phím mũi tên trái hoặc phải. Với cấu hình Input Manager mặc định, A và D cũng thường điều khiển trục ngang. Quan sát sprite và trường Position trong Inspector.

| Thao tác | Kết quả mong đợi |
| --- | --- |
| Giữ phím phải | X tăng |
| Giữ phím trái | X giảm |
| Thả phím | X giữ nguyên |
| Xoay sprite 90° quanh Z rồi giữ phím phải | X vẫn tăng khi dùng `Space.World` |

Nếu sprite ra khỏi khung hình, hãy dừng Play và đặt lại vị trí trước lần thử tiếp theo. Ví dụ chưa giới hạn biên và chưa xử lý va chạm bằng hệ vật lý.

## 8. Thực hành

**Bài tự làm** Hãy tạo chuyển động bốn hướng cho sprite trong scene 2D.

- [ ] Đọc thêm trục `Vertical` bằng `Input.GetAxisRaw`.
- [ ] Tạo vector có hai thành phần X và Y, giữ Z bằng 0.
- [ ] Dùng `Vector3.ClampMagnitude(direction, 1f)` trước khi nhân tốc độ để giới hạn tốc độ khi đi chéo.
- [ ] Kiểm tra đi ngang, đi dọc và đi chéo. Xoay sprite để xác nhận hướng vẫn theo thế giới.

<details>
<summary>Xem gợi ý và lời giải sau khi tự làm</summary>

Đọc cả hai trục, tạo vector và giới hạn độ dài tối đa bằng 1. Cách này giữ nguyên đầu vào có độ lớn nhỏ hơn 1 và tránh tăng tốc khi đi chéo bằng bàn phím.

```csharp
float x = Input.GetAxisRaw("Horizontal");
float y = Input.GetAxisRaw("Vertical");
Vector3 direction = new Vector3(x, y, 0f);
direction = Vector3.ClampMagnitude(direction, 1f);

transform.Translate(direction * speed * Time.deltaTime, Space.World);
```

Thay phần thân của `Update()` trong script mẫu bằng đoạn trên. Với hai trục cùng bằng 1, vector ban đầu có độ dài $\sqrt{2}$. Sau khi giới hạn, độ dài còn 1.

</details>

## 9. Những lỗi thường gặp

- **Quên nhân thời gian.** Di chuyển một lượng cố định mỗi khung hình khiến tốc độ phụ thuộc FPS. Hãy tính độ dịch chuyển từ tốc độ và `Time.deltaTime`.
- **Nhầm hệ tọa độ.** Khi sprite xoay, trục cục bộ có thể khác trục thế giới. Truyền `Space.World` nếu muốn bám theo trục scene.
- **Nhầm vị trí đích với độ dịch chuyển.** Gọi `Translate(new Vector3(5, 0, 0), Space.World)` sẽ cộng 5 vào X mỗi lần gọi. Muốn đặt X thế giới bằng 5, hãy gán vị trí đích cho `transform.position`.
- **Không đọc được phím.** Kiểm tra cửa sổ Game có nhận bàn phím, tên trục và thiết lập Active Input Handling. `Input.GetAxisRaw` thuộc Input Manager cũ.
- **Dùng Transform để điều khiển vật thể vật lý.** Thay đổi Transform trực tiếp có thể gây tương tác va chạm không như mong muốn. Với Rigidbody2D cần chuyển động có kiểm soát qua bước vật lý, hãy xem `Rigidbody2D.MovePosition` và lựa chọn kiểu body phù hợp.

## 10. Giải thích bằng lời của bạn

Viết ngắn câu trả lời vào ghi chú cá nhân.

- Vì sao cùng một vector có thể tạo hướng di chuyển khác nhau khi đối tượng xoay?
- Vì sao độ dịch chuyển mỗi khung hình thay đổi khi FPS thay đổi?
- Bạn sẽ kiểm tra điều gì đầu tiên nếu sprite không phản hồi khi nhấn phím?

## 11. Câu hỏi ôn tập

### Câu 1

Một đối tượng ở X = 2. Gọi `Translate(new Vector3(3, 0, 0), Space.World)` một lần sẽ cho X bằng bao nhiêu?

A. 3  
B. 5  
C. -1  
D. 6

**Đáp án:** B. **Giải thích:** `Translate` cộng độ dịch chuyển 3 vào vị trí X hiện tại là 2.

### Câu 2

Sprite xoay +90° quanh Z. Khi gọi `Translate(Vector3.right, Space.Self)`, sprite đi theo hướng nào?

A. X dương thế giới  
B. X âm thế giới  
C. Y dương thế giới  
D. Y âm thế giới

**Đáp án:** C. **Giải thích:** Trục X cục bộ quay cùng sprite và hướng theo Y dương thế giới trong trường hợp này.

### Câu 3

Tốc độ là 6 đơn vị/giây và `Time.deltaTime` bằng 0.02 giây. Độ dịch chuyển khi đi thẳng một trục là bao nhiêu?

A. 0.12 đơn vị  
B. 0.3 đơn vị  
C. 6.02 đơn vị  
D. 12 đơn vị

**Đáp án:** A. **Giải thích:** $6 \times 0.02 = 0.12$ đơn vị.

### Câu 4

Muốn sprite luôn đi theo trục X của scene dù sprite xoay, bạn nên dùng cách gọi nào?

A. `transform.Translate(Vector3.right)`  
B. `transform.Translate(Vector3.right, Space.Self)`  
C. `transform.Translate(Vector3.up, Space.World)`  
D. `transform.Translate(Vector3.right, Space.World)`

**Đáp án:** D. **Giải thích:** `Space.World` áp dụng hướng theo hệ trục thế giới, trong đó `Vector3.right` là X dương.

### Câu 5

Một script dùng bước 0.1 đơn vị mỗi khung hình và không nhân `deltaTime`. Nếu FPS tăng từ 30 lên 60 và hướng không đổi, điều gì xảy ra?

A. Tốc độ giảm một nửa  
B. Tốc độ tăng gấp đôi  
C. Tốc độ không đổi  
D. Đối tượng tự đổi hướng

**Đáp án:** B. **Giải thích:** Số lần cộng 0.1 trong mỗi giây tăng từ 30 lên 60.

### Câu 6

Vì sao nên giới hạn độ dài vector đầu vào khi di chuyển bốn hướng?

A. Để trục Z luôn tăng  
B. Để bật va chạm tự động  
C. Để tránh đi chéo nhanh hơn đi thẳng khi hai trục cùng bằng 1  
D. Để thay đổi góc quay của sprite

**Đáp án:** C. **Giải thích:** Vector $(1, 1, 0)$ dài $\sqrt{2}$, nên cần giới hạn độ dài để tốc độ tối đa bằng khi đi thẳng.

### Câu 7

Đúng hay sai? “Khi bỏ đối số `relativeTo`, `Translate` mặc định dùng `Space.World`.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Giá trị mặc định là `Space.Self`. Truyền `Space.World` khi cần dùng trục thế giới.

### Câu 8

Đúng hay sai? “`Translate` tự bảo đảm sprite dừng đúng tại mọi bức tường có Collider2D.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** `Translate` thay đổi Transform trực tiếp. Việc xử lý va chạm cần thiết kế với hệ vật lý hoặc kiểm tra va chạm phù hợp.

### Câu 9

Đúng hay sai? “Nếu vector dịch chuyển bằng 0 thì `Translate` không đổi vị trí.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Cộng vector 0 vào vị trí hiện tại giữ nguyên vị trí.

## 12. Tóm tắt kiến thức

- `Translate` cộng độ dịch chuyển vào vị trí hiện tại.
- `Space.Self` dùng hướng cục bộ của đối tượng và là mặc định. `Space.World` dùng trục thế giới.
- Với chuyển động đều trong `Update()`, độ dịch chuyển bằng hướng nhân tốc độ và `Time.deltaTime`.
- Khi chuyển động liên quan đến va chạm vật lý, hãy xem xét phương thức di chuyển phù hợp với Rigidbody2D.

## 13. Tài liệu tham khảo

1. [Transform.Translate — Unity 6 Scripting API](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Transform.Translate.html) — cú pháp và hệ tọa độ.
2. [Time.deltaTime — Unity 6 Scripting API](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Time-deltaTime.html) — thời gian giữa các khung hình.
3. [Input.GetAxisRaw — Unity 6 Scripting API](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Input.GetAxisRaw.html) — đọc trục bằng Input Manager cũ.
4. [Rigidbody2D.MovePosition — Unity 6 Scripting API](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D.MovePosition.html) — di chuyển Rigidbody2D trong bước vật lý.
5. [Position GameObjects — Unity Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/PositioningGameObjects.html) — công cụ và hệ tọa độ trong Scene view.

