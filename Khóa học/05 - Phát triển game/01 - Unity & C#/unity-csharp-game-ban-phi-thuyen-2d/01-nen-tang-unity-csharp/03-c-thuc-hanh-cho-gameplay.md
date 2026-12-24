---
id: "star-shooter--03"
title: "C# thực hành cho gameplay"
description: "Vận dụng C# và Unity API để viết script gameplay có dữ liệu, logic và tham chiếu an toàn."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "gameplay", "scripting"]
objectives:
  - "Giải thích biến, kiểu dữ liệu, toán tử, điều kiện và vòng lặp trong gameplay."
  - "So sánh hàm, phạm vi truy cập, lớp và enum trong script C#."
  - "Mô tả vai trò của MonoBehaviour, Start, Update và SerializeField."
  - "Vận dụng tham chiếu component và prefab để viết script điều khiển đối tượng đơn giản."
prerequisites:
  - "Mục tiêu khóa học, nền tảng C# và Unity API"
assessment: true
---

# C# thực hành cho gameplay
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối cú pháp C# với hành vi trong một trò chơi Unity. Bạn sẽ tổ chức dữ liệu và logic thành script có thể gắn lên đối tượng, đồng thời thiết lập tham chiếu để đối tượng hoạt động đúng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một trò chơi bắn phi thuyền cần giữ trạng thái như tốc độ, máu và chế độ hoạt động, rồi cập nhật chúng theo thời gian. C# cung cấp biến, điều kiện, vòng lặp và hàm để mô tả các quyết định đó. Unity bổ sung vòng đời của component và các API giúp script tương tác với đối tượng trong cảnh. Bài này tập trung vào nền tảng thực hành; điều khiển người chơi hoàn chỉnh và va chạm sẽ được xây dựng ở các bài sau.

## 2. Mục tiêu học tập
- [ ] Giải thích biến, kiểu dữ liệu, toán tử, điều kiện và vòng lặp trong gameplay.
- [ ] So sánh hàm, phạm vi truy cập, lớp và enum trong script C#.
- [ ] Mô tả vai trò của MonoBehaviour, Start, Update và SerializeField.
- [ ] Vận dụng tham chiếu component và prefab để viết script điều khiển đối tượng đơn giản.

## 3. Kiến thức cần chuẩn bị
Đọc [Mục tiêu khóa học, nền tảng C# và Unity API](./02-muc-tieu-khoa-hoc-nen-tang-c-va-unity-api.md) để nhớ cách script gọi API có sẵn và nhận tham chiếu tới đối tượng trong game. Hai khái niệm cần nhớ: biến giữ dữ liệu có tên; component là một phần chức năng gắn trên GameObject.

## 4. Thử đoán trước
1. Nếu tốc độ tàu được lưu trong biến, điều gì xảy ra khi biến đó có kiểu chữ thay vì kiểu số?
2. Vì sao không nên để một biến tham chiếu component chưa được gán?
3. Hàm nào phù hợp để khởi tạo giá trị một lần, và hàm nào chạy lặp trong quá trình chơi?

## 5. Kiến thức cốt lõi

### 5.1. Biến, kiểu dữ liệu và toán tử
**Variable** (biến) là tên gắn với một giá trị. **Data type** (kiểu dữ liệu) xác định loại giá trị và các phép toán hợp lệ. Ví dụ, `int` thường dùng cho số nguyên đếm đạn, `float` cho tốc độ có phần lẻ, `bool` cho trạng thái còn sống, và `string` cho tên hiển thị.

```csharp
int ammo = 8;
float speed = 4.5f;
bool isAlive = true;
string shipName = "Falcon";
```

Hậu tố `f` báo rằng `4.5f` là giá trị `float`. **Operator** (toán tử) thực hiện phép tính hoặc so sánh: `+`, `-`, `*`, `/` tính toán; `>`, `<=`, `==` so sánh; `&&`, `||`, `!` kết hợp điều kiện. Giả sử tàu có 8 viên đạn và bắn một viên: phép tính `ammo - 1` cho kết quả 7 (tính tay). Cần phân biệt `=` là gán giá trị, còn `==` là kiểm tra bằng nhau.

### 5.2. Điều kiện và vòng lặp
**Conditional** (cấu trúc điều kiện) chọn nhánh chạy dựa trên biểu thức đúng hoặc sai. **Loop** (vòng lặp) chạy một đoạn lệnh nhiều lần. Dùng `if` để chặn thao tác bắn khi hết đạn; dùng `for` khi biết số lượt cần lặp, chẳng hạn tạo một nhóm phần tử; dùng `while` khi lặp đến khi điều kiện thay đổi và phải bảo đảm có đường thoát.

```csharp
if (ammo > 0 && isAlive)
{
    ammo -= 1;
}
```

Điều kiện trên chỉ trừ đạn khi tàu còn sống và lượng đạn lớn hơn không. Nếu một nhánh thay đổi dữ liệu, nên đặt dấu ngoặc nhọn rõ ràng để dễ đọc và tránh vô tình áp dụng lệnh ngoài điều kiện.

### 5.3. Hàm, phạm vi, lớp và enum
**Method** (hàm/phương thức) gom một thao tác có tên, có thể nhận tham số và trả kết quả. **Access modifier** (phạm vi truy cập) như `public` và `private` quyết định mã nào được phép truy cập thành viên. Hãy để dữ liệu nội bộ là `private` nếu nơi khác không cần sửa trực tiếp; mở `public` khi thật sự cần giao tiếp từ mã khác.

**Class** (lớp) mô tả một loại đối tượng cùng dữ liệu và hành vi. `ShipController` là lớp điều khiển tàu. **Enum** (kiểu liệt kê) đặt tên cho một tập trạng thái hữu hạn như `Idle`, `Moving`, `Disabled`; nhờ vậy trạng thái rõ nghĩa hơn việc rải các con số khó nhớ.

### 5.4. MonoBehaviour và vòng đời Unity
**MonoBehaviour** là lớp cơ sở phổ biến cho script gắn lên GameObject. Unity gọi các hàm vòng đời như `Start` và `Update` khi component hoạt động. `Start` thường dùng khởi tạo một lần trước khi cập nhật; `Update` được gọi mỗi khung hình để kiểm tra input hoặc cập nhật hành vi theo thời gian. Vì số lần gọi mỗi giây phụ thuộc tốc độ khung hình, chuyển động dựa trên thời gian nên nhân tốc độ với `Time.deltaTime`.

```mermaid
flowchart TD
A["GameObject hoạt động"] --> B["Start khởi tạo"]
B --> C["Update xử lý mỗi khung hình"]
C --> D["Đọc dữ liệu và cập nhật hành vi"]
D --> C
```

### 5.5. SerializeField và tham chiếu
**SerializeField** cho phép Unity lưu một trường `private` và hiển thị nó để gán trong Inspector. Đây là cách giữ quyền kiểm soát truy cập trong mã mà vẫn cho phép cấu hình đối tượng. **Reference** (tham chiếu) là biến trỏ tới component hoặc đối tượng cụ thể. Trước khi gọi phương thức qua tham chiếu, cần gán đúng đối tượng và kiểm tra trường hợp thiếu.

**Prefab** là mẫu GameObject có thể tái sử dụng để tạo các instance. Một script có thể giữ tham chiếu tới prefab để tạo đối tượng, nhưng cần gán prefab hợp lệ trước khi gọi `Instantiate`. So sánh nhanh:

| Cách khai báo | Ai có thể truy cập trong mã | Có thể gán trong Inspector |
|---|---|---|
| `public` | Mã khác có thể truy cập theo quyền của thành viên | Thường có |
| `private` | Chỉ phần mã trong lớp | Không mặc định |
| `[SerializeField] private` | Chỉ phần mã trong lớp | Có |

## 6. Giải thích chi tiết
Script gameplay thường phối hợp ba lớp ý tưởng: dữ liệu mô tả hiện trạng, điều kiện chọn hành động, và hàm thực hiện hành động. Ví dụ, `ammo` là dữ liệu; điều kiện `ammo > 0` quyết định có thể bắn không; một hàm `TryShoot` có thể kiểm tra rồi trừ đạn. Chia hành vi thành hàm đặt tên giúp dễ đọc, tái sử dụng và sửa lỗi hơn so với dồn mọi lệnh vào `Update`.

`Start` không phải nơi chạy liên tục. Nếu đặt lệnh di chuyển chỉ trong `Start`, tàu chỉ nhận lệnh một lần. `Update` phù hợp với việc đọc input liên tục, nhưng không nên đặt thao tác khởi tạo lặp ở đó nếu không chủ ý. Các hành động gắn với vật lý có nhịp cập nhật riêng; ở giai đoạn này chỉ cần hiểu rằng không phải mọi công việc đều nên đặt trong `Update`.

> [!TIP] Tách trách nhiệm
> Viết hàm nhỏ có tên diễn đạt mục đích, chẳng hạn `MoveShip` hoặc `TryShoot`. Tên rõ giúp bạn tìm được nơi cần sửa khi gameplay thay đổi.

> [!WARNING] Kiểm tra tham chiếu
> Nếu trường component hoặc prefab chưa được gán, việc gọi phương thức hay tạo instance qua giá trị rỗng có thể gây lỗi khi chạy. Gán trong Inspector và dùng kiểm tra `null` cho tình huống có thể thiếu.

`SerializeField` không biến trường thành `public`: mã bên ngoài vẫn không truy cập trực tiếp trường `private`. Nó chỉ cho Unity lưu và trình bày trường đó trong Inspector. Tham chiếu cũng cần đúng loại: một biến `Transform` không thể thay thế tùy ý cho component xử lý bắn. Hãy đặt tên trường thể hiện vai trò và kiểm tra loại component nhận được.

## 7. Ví dụ minh họa
Giả sử ta muốn điều khiển một vật thể đại diện phi thuyền tiến lên khi nhấn phím mũi tên lên. Script cần tốc độ cấu hình được và tham chiếu tới `Rigidbody2D` nếu vật thể dùng thành phần vật lý.

1. Tạo lớp kế thừa `MonoBehaviour`, để Unity có thể gắn script lên GameObject.
2. Khai báo tốc độ `float` và trường `Rigidbody2D` dạng `private` có `[SerializeField]`.
3. Trong `Start`, kiểm tra tham chiếu đã được gán. Nếu thiếu, ghi thông báo lỗi và dừng xử lý.
4. Trong `Update`, đọc trục dọc bằng API `Input.GetAxisRaw`, nhân với tốc độ và `Time.deltaTime`, rồi di chuyển Transform.

```csharp
using UnityEngine;

public class SimpleShipMover : MonoBehaviour
{
    [SerializeField] private float speed = 4f;
    [SerializeField] private Rigidbody2D body;

    private void Start()
    {
        if (body == null)
        {
            Debug.LogError("Chưa gán Rigidbody2D.", this);
        }
    }

    private void Update()
    {
        if (body == null) return;
        float vertical = Input.GetAxisRaw("Vertical");
        transform.position += Vector3.up * vertical * speed * Time.deltaTime;
    }
}
```

Trong Inspector, gắn script vào GameObject và kéo component `Rigidbody2D` của chính đối tượng vào trường `Body`. Ở ví dụ này `body` chỉ minh họa tham chiếu được kiểm tra; chuyển động được thực hiện bằng `Transform`. Khi cần chuyển động vật lý, hãy dùng API của Rigidbody2D theo đúng vòng cập nhật vật lý thay vì trộn hai cách một cách tùy tiện. Phím và trục có sẵn còn tùy cấu hình hệ input của dự án.

## 8. Thực hành
Tạo một GameObject đại diện phi thuyền và viết script `SimpleShipMover` để di chuyển lên xuống. Hãy hoàn thành các việc sau:
- [ ] Khai báo `speed` là `float` và `body` là tham chiếu `Rigidbody2D`, cả hai được serialize riêng tư.
- [ ] Kiểm tra tham chiếu trong `Start` và báo lỗi dễ hiểu nếu thiếu.
- [ ] Trong `Update`, đọc trục dọc và nhân chuyển động với `Time.deltaTime`.
- [ ] Gắn script, gán tham chiếu trong Inspector và quan sát hành vi khi chạy.
- [ ] Thử bỏ gán `body`, xác nhận thông báo lỗi xuất hiện mà không gọi phương thức trên tham chiếu rỗng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng cấu trúc mã ở mục 7. Khi kiểm tra trong dự án, lưu ý hệ input có thể cần cấu hình phù hợp. Quan trọng là trường `body` được khai báo đúng kiểu, được gán trong Inspector và được kiểm tra trước khi sử dụng; `speed` điều chỉnh được mà không cần sửa mã.

</details>

## 9. Những lỗi thường gặp
- **Nhầm `=` với `==`** — `=` gán giá trị; `==` so sánh hai giá trị.
- **Nhầm `Start` với `Update`** — `Start` khởi tạo một lần; `Update` xử lý lặp theo khung hình.
- **Nhầm `private` với không cấu hình được** — `[SerializeField] private` vẫn cho phép gán trong Inspector.
- **Nhầm tham chiếu prefab với instance đã tạo** — prefab là mẫu; instance là đối tượng được tạo ra từ mẫu đó.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao kiểu dữ liệu của biến có ý nghĩa trong gameplay.
2. Hãy mô tả một trường hợp dùng điều kiện và một trường hợp dùng vòng lặp.
3. Hãy nói khi nào bạn chọn `Start` và khi nào chọn `Update`.
4. Hãy giải thích cách `SerializeField` và kiểm tra `null` giúp tham chiếu an toàn hơn.

## 11. Câu hỏi ôn tập

### Câu 1
Kiểu dữ liệu nào phù hợp để lưu trạng thái tàu còn sống hay đã bị phá hủy?

A. `string`  
B. `bool`  
C. `float`  
D. `Transform`  

**Đáp án:** B. **Giải thích:** `bool` biểu diễn đúng/sai; `string` lưu văn bản, `float` lưu số thực, còn `Transform` là component mô tả vị trí và hướng.

### Câu 2
Muốn khởi tạo tham chiếu một lần khi component bắt đầu hoạt động, hàm nào thường phù hợp?

A. `Update`  
B. `OnGUI`  
C. `Start`  
D. `FixedUpdate`  

**Đáp án:** C. **Giải thích:** `Start` thường dùng cho khởi tạo một lần; `Update` lặp mỗi khung hình, hai hàm còn lại có mục đích khác.

### Câu 3
Cách nào giữ trường chỉ truy cập trong lớp nhưng vẫn cho phép gán trong Inspector?

A. `[SerializeField] private Rigidbody2D body;`  
B. `public Rigidbody2D body;`  
C. `const Rigidbody2D body;`  
D. `static Rigidbody2D body;`  

**Đáp án:** A. **Giải thích:** `[SerializeField] private` cho Unity serialize trường mà không mở quyền truy cập trực tiếp cho mã bên ngoài; `public` mở rộng truy cập.

### Câu 4
Trong một đoạn mã, điều kiện `ammo > 0 && isAlive` có nghĩa gì?

A. Còn đạn hoặc tàu còn sống  
B. Còn đạn và tàu còn sống  
C. Hết đạn và tàu còn sống  
D. Còn đạn nhưng tàu đã chết  

**Đáp án:** B. **Giải thích:** `&&` chỉ đúng khi cả hai biểu thức đều đúng; `||` mới biểu thị phép hoặc.

### Câu 5
(chọn nhiều) Trường hợp nào là cách dùng hợp lý của cấu trúc điều khiển?

A. Dùng `if` để ngăn bắn khi hết đạn.  
B. Dùng `for` để chạy số lượt lặp đã biết.  
C. Dùng `while` mà không có điều kiện dừng.  
D. Dùng `Update` thay mọi hàm trong chương trình.  

**Đáp án:** A, B. **Giải thích:** `if` chọn nhánh theo điều kiện và `for` hợp với số lượt biết trước; vòng `while` cần đường thoát, còn `Update` không thay thế mọi hàm.

### Câu 6
Đúng hay sai: trường `private` có gắn `[SerializeField]` vẫn có thể được Unity lưu và hiển thị trong Inspector.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `[SerializeField]` cho Unity serialize trường `private`, trong khi phạm vi truy cập trong mã vẫn là riêng tư.

### Câu 7
Vì sao cần kiểm tra tham chiếu component trước khi gọi phương thức qua nó?

**Đáp án:** Cần kiểm tra để tránh sử dụng tham chiếu rỗng khi component chưa được gán hoặc không tồn tại. Việc gán đúng đối tượng trong Inspector và xử lý trường hợp thiếu giúp script báo lỗi rõ ràng, dễ sửa.

## 12. Tóm tắt kiến thức
- Biến có kiểu dữ liệu rõ ràng giúp lưu trạng thái gameplay phù hợp.
- Toán tử, điều kiện và vòng lặp diễn đạt phép tính, lựa chọn và hành động lặp.
- Hàm, phạm vi truy cập, lớp và enum giúp tổ chức mã dễ hiểu.
- `MonoBehaviour` cung cấp vòng đời; `Start` thường khởi tạo, `Update` cập nhật theo khung hình.
- `[SerializeField]` hỗ trợ cấu hình trường riêng tư; tham chiếu cần được gán và kiểm tra.

## 13. Tài liệu tham khảo
- Làm game bắn phi thuyền 2D bằng Unity và C#
- C# Programming Guide
- Unity Manual: MonoBehaviour
- Unity Scripting API: SerializeField

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Nền tảng Unity và C#](./04-on-tap-nen-tang-unity-va-c.md) để củng cố các khái niệm nền tảng trước khi bước sang phần xây dựng gameplay.
