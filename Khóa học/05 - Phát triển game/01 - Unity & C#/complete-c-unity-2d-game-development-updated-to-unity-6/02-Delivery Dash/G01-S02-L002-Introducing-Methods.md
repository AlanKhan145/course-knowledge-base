---
id: unity-2d-delivery-dash-002
title: "Introducing Methods — Phương thức trong C# và Unity"
description: "Khai báo, gọi và tổ chức method; áp dụng vào điều khiển tăng tốc và dừng xe trong Delivery Dash."
order: 2
difficulty: beginner
language: vi
tags: [unity-6, csharp, methods, delivery-dash, monobehaviour]
objectives:
  - Phân biệt khai báo và lời gọi method.
  - Sử dụng tham số, đối số, void và return.
  - Phân biệt Start, Update và method tự định nghĩa.
  - Tách hành vi tăng tốc và dừng xe thành các method riêng.
  - Kiểm tra thứ tự thực thi và chuyển động theo thời gian.
prerequisites:
  - Biết tạo GameObject và gắn C# script trong Unity.
  - Biết biến, kiểu dữ liệu và câu lệnh if cơ bản.
assessment: true
---

# Introducing Methods — Phương thức trong C# và Unity

**Khóa học:** [Complete C# Unity 2D Game Development (Updated To Unity 6)](https://www.udemy.com/course/unitycourse)  
**Module 02:** Delivery Dash · **Bài 002** · **Loại:** VIDEO_LECTURE  
**Thời lượng video theo metadata:** 13,5 phút (không phải thời gian đọc và thực hành bài này).

> [!SUMMARY] Tóm tắt
> Method (phương thức) là một khối lệnh có tên giúp tổ chức, tái sử dụng và gọi hành vi khi cần. Trong Delivery Dash, thay vì dồn mọi câu lệnh vào `Update()`, ta sẽ tách việc tăng tốc, dừng xe và tính toán chuyển động thành những nhiệm vụ riêng biệt.

> [!NOTE]
> Bài học bổ trợ tự biên soạn theo chủ đề và bài toán của khóa học; ví dụ, code, sơ đồ và câu hỏi được mở rộng bằng kiến thức C# và tài liệu Unity 6, không phải bản chép lời video.

## 1. Tổng quan

Hãy tưởng tượng bạn đang lập trình một chiếc xe giao hàng. Xe cần di chuyển, tăng tốc, dừng lại khi giao hàng và có thể tính tiền thưởng. Nếu tất cả những thao tác này được viết chung trong một khối lệnh dài, việc tìm lỗi hoặc thay đổi một hành vi sẽ trở nên khó khăn.

Giải pháp là đặt tên cho từng nhiệm vụ: `Accelerate()` để tăng tốc, `StopCar()` để dừng, `MoveCar()` để cập nhật vị trí. Khi cần thực hiện nhiệm vụ nào, ta gọi method tương ứng. Cách này giúp người đọc biết chương trình đang làm gì trước cả khi đọc chi tiết cách nó thực hiện.

```mermaid
flowchart LR
    A[Người chơi điều khiển xe] --> B[Driver: điều phối hành vi]
    B --> C[Accelerate: tăng tốc]
    B --> D[StopCar: dừng xe]
    B --> E[MoveCar: cập nhật vị trí]
    C --> F[Trạng thái tốc độ]
    D --> F
    F --> E
    E --> G[Vị trí mới của xe]
    classDef input fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef action fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    classDef state fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B input
    class C,D,E action
    class F,G state
```

*Sơ đồ 1 — Phân chia nhiệm vụ của script điều khiển xe. Đây là sơ đồ trách nhiệm, không phải thứ tự gọi tất cả method trong mọi khung hình.*

## 2. Mục tiêu học tập

Sau bài này, bạn có thể:

- [ ] Viết method không tham số, không trả về giá trị.
- [ ] Gọi một method đúng cú pháp và dự đoán thứ tự chạy lệnh.
- [ ] Phân biệt parameter (tham số) và argument (đối số).
- [ ] Dùng `return` để nhận lại một kết quả tính toán.
- [ ] Giải thích vì sao Unity tự gọi `Start()` và `Update()` nhưng không tự gọi `Accelerate()`.
- [ ] Xây dựng script tăng tốc, dừng xe và kiểm tra kết quả ở các điều kiện khác nhau.

## 3. Kiến thức cần chuẩn bị

| Kiến thức | Điều cần nhớ |
|---|---|
| GameObject | Đối tượng trong scene, ví dụ chiếc xe. |
| Component | Thành phần bổ sung chức năng cho GameObject. |
| C# script | Chứa class, dữ liệu và các method điều khiển hành vi. |
| `MonoBehaviour` | Lớp cơ sở thường dùng cho script component trong Unity. |
| Biến và kiểu dữ liệu | `int`, `float`, `bool`, `string` dùng để lưu trạng thái. |
| `if` / `else` | Lựa chọn hành vi theo điều kiện. |

![Inspector hiển thị GameObject và Transform trong Unity](https://docs.unity3d.com/6000.0/Documentation/uploads/Main/EmptyGO1.png "GameObject và Transform — Unity 6 Manual")

*Hình 1 — Inspector của một GameObject. Script điều khiển xe sẽ được gắn vào GameObject như một component. [Nguồn ảnh: Unity Manual — Introduction to components](https://docs.unity3d.com/6000.0/Documentation/Manual/Components.html).*

## 4. Thử đoán trước

1. Nếu viết một method `StopCar()` nhưng không gọi nó ở đâu, xe có tự dừng không?
2. Nếu gọi cùng một method hai lần liên tiếp thì phần thân của nó chạy bao nhiêu lần?
3. Vì sao method tính tiền thưởng có thể trả về một số, còn method dừng xe có thể không cần trả về giá trị?

Hãy dự đoán trước khi đọc tiếp, rồi đối chiếu bằng ví dụ ở phần 7.

## 5. Kiến thức cốt lõi

### 5.1. Method là gì?

Một **method** là một thành viên của kiểu dữ liệu (chẳng hạn class) chứa các lệnh để thực hiện một nhiệm vụ. Method có thể nhận dữ liệu đầu vào, thay đổi trạng thái đối tượng hoặc trả về kết quả. Trong lập trình Unity, ta thường viết method bên trong class kế thừa `MonoBehaviour`.

```csharp
private void StopCar()
{
    Debug.Log("Car stopped!");
}
```

Ví dụ trên chỉ ghi thông báo; chưa thực sự thay đổi tốc độ xe. Để chạy các lệnh trong method, ta gọi `StopCar();` từ một vị trí phù hợp.

| Thành phần | Ý nghĩa |
|---|---|
| `private` | Giới hạn truy cập từ mã C# thông thường trong class chứa method. |
| `void` | Không trả về giá trị cho nơi gọi. |
| `StopCar` | Tên method, thường đặt theo PascalCase và diễn tả hành động. |
| `()` | Danh sách tham số, ở đây để trống. |
| `{ ... }` | Thân method chứa các câu lệnh. |

```mermaid
flowchart TB
    H[private void StopCar] --> A[private: quyền truy cập]
    H --> B[void: kiểu trả về]
    H --> C[StopCar: tên method]
    C --> D[Danh sách tham số trong ngoặc tròn]
    D --> E[Thân method trong ngoặc nhọn]
    classDef header fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    classDef part fill:#dbeafe,stroke:#60a5fa,color:#1e3a8a
    class H header
    class A,B,C,D,E part
```

*Sơ đồ 2 — Các thành phần của một khai báo method đơn giản.*

### 5.2. Khai báo và gọi method

Khai báo (declaration) mô tả công việc cần thực hiện. Lời gọi (call) yêu cầu chương trình thực hiện công việc ấy tại thời điểm chạy.

```csharp
private void Start()
{
    Debug.Log("Before");
    DeliverPackage();
    Debug.Log("After");
}

private void DeliverPackage()
{
    Debug.Log("Package delivered");
}
```

Kết quả dự kiến trong Console:

```text
Before
Package delivered
After
```

```mermaid
sequenceDiagram
    autonumber
    participant U as Unity
    participant S as Start()
    participant D as DeliverPackage()
    participant C as Console
    U->>S: Gọi Start
    S->>C: Before
    S->>D: Gọi method
    activate D
    D->>C: Package delivered
    D-->>S: Kết thúc, quay lại nơi gọi
    deactivate D
    S->>C: After
    S-->>U: Kết thúc Start
```

*Sơ đồ 3 — Với lời gọi đồng bộ thông thường, chương trình chạy thân method rồi tiếp tục ở dòng sau lời gọi. Vị trí khai báo method trước hay sau `Start()` trong cùng class không quyết định thứ tự thực thi.*

### 5.3. Parameter và argument

**Parameter** là biến đầu vào được khai báo trong định nghĩa method. **Argument** là giá trị hoặc biểu thức truyền vào khi gọi method.

```csharp
private void Accelerate(float amount)
{
    speed += amount;
}
```

Giả sử class có field `private float speed = 0f;`:

```csharp
Accelerate(2f);
Accelerate(3f);
```

| Lần gọi | Argument | Giá trị của `amount` | `speed` sau lời gọi |
|---|---:|---:|---:|
| Ban đầu | — | — | 0 |
| `Accelerate(2f)` | 2 | 2 | 2 |
| `Accelerate(3f)` | 3 | 3 | 5 |

Cùng một method có thể xử lý các giá trị khác nhau mà không cần sao chép phần thân. Trong ví dụ này, `amount` là tham số kiểu `float`, còn `2f` và `3f` là đối số.

### 5.4. `void` và `return`

Có method dùng để thực hiện hành động, có method dùng để tính toán và cung cấp kết quả cho nơi gọi. Hai vai trò này không loại trừ nhau: một method trả về giá trị vẫn có thể thay đổi trạng thái, nhưng nên tránh tác dụng phụ không cần thiết.

```csharp
private int CalculateReward(int packages, int rewardPerPackage)
{
    return packages * rewardPerPackage;
}
```

```csharp
int reward = CalculateReward(3, 100);
Debug.Log(reward); // 300
```

```mermaid
flowchart LR
    A[packages = 3] --> C[CalculateReward]
    B[rewardPerPackage = 100] --> C
    C --> D[3 nhân 100]
    D --> E[return 300]
    E --> F[reward = 300]
    classDef inp fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef calc fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    classDef out fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B inp
    class C,D calc
    class E,F out
```

*Sơ đồ 4 — Luồng dữ liệu của method tính tiền thưởng.*

| Đặc điểm | Method `void` | Method trả về giá trị |
|---|---|---|
| Ví dụ | `void StopCar()` | `int CalculateReward(...)` |
| Kết quả trả cho nơi gọi | Không có giá trị | Giá trị đúng kiểu khai báo |
| Có thể dùng `return`? | Có, `return;` để thoát sớm | Có, `return expression;` để trả kết quả |
| Có thể gán kết quả vào biến? | Không | Có, nếu kiểu tương thích |

> [!TIP]
> Khi đặt tên method, hãy ưu tiên động từ mô tả nhiệm vụ: `MoveCar`, `StopCar`, `CalculateReward`. Tên tốt giúp chương trình tự giải thích.

### 5.5. Field và biến cục bộ trong method

Field thuộc về đối tượng và có thể giữ trạng thái giữa các lần gọi. Biến cục bộ thông thường chỉ được truy cập trong phạm vi khai báo của nó.

```csharp
private float speed = 0f; // field của class

private void Accelerate(float amount)
{
    float newSpeed = speed + amount; // biến cục bộ
    speed = newSpeed;
}
```

`speed` vẫn giữ giá trị mới sau khi method kết thúc. `newSpeed` không thể được truy cập trực tiếp từ `StopCar()` vì nó nằm ngoài phạm vi của method đó. Đừng khai báo một biến cục bộ `speed` mới nếu mục đích là thay đổi field `speed`.

## 6. Cơ chế hoạt động trong Unity

### 6.1. Method vòng đời và method tự định nghĩa

Trong script `MonoBehaviour`, Unity có các method thông điệp (message/event functions) được gọi theo vòng đời component. Những method tự đặt tên không có cơ chế gọi tự động chỉ vì chúng tồn tại trong script.

| Method | Ai gọi? | Khi nào? |
|---|---|---|
| `Start()` | Unity | Một lần trước lần cập nhật đầu tiên của component được bật (nếu đủ điều kiện vòng đời). |
| `Update()` | Unity | Mỗi frame khi component được bật và GameObject hoạt động. |
| `Accelerate()` | Mã gọi do lập trình viên thiết lập | Khi lời gọi được thực hiện. |
| `StopCar()` | Mã gọi do lập trình viên thiết lập | Khi cần đặt tốc độ về 0. |
| `Debug.Log(...)` | Mã của lập trình viên gọi API Unity | Khi cần ghi thông báo. |

```mermaid
flowchart TD
    A[Component hoạt động] --> B[Start]
    B --> C[Update ở frame hiện tại]
    C --> D{Người chơi giữ W?}
    D -- Có --> E[Accelerate]
    D -- Không --> F[StopCar]
    E --> G[MoveCar]
    F --> G
    G --> H[Frame tiếp theo nếu vẫn hoạt động]
    H --> C
    classDef life fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef decision fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef custom fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B,C,H life
    class D decision
    class E,F,G custom
```

*Sơ đồ 5 — Unity điều phối vòng đời; `Update()` của ví dụ điều phối các hành vi tự định nghĩa. Đây là mô hình rút gọn, không phải sơ đồ toàn bộ player loop của Unity.*

### 6.2. Tách logic giúp code dễ đọc, không tự động làm game nhanh hơn

So sánh hai phiên bản rút gọn có hành vi tương đương, giả sử các field đã được khai báo và tốc độ tối đa không âm.

**Trước khi tách method:**

```csharp
private void Update()
{
    if (Input.GetKey(KeyCode.W))
    {
        speed = Mathf.Min(speed + acceleration * Time.deltaTime, maxSpeed);
    }
    else
    {
        speed = 0f;
    }
    transform.Translate(Vector3.up * speed * Time.deltaTime);
}
```

**Sau khi tách method:**

```csharp
private void Update()
{
    if (Input.GetKey(KeyCode.W))
        Accelerate(Time.deltaTime);
    else
        StopCar();

    MoveCar(Time.deltaTime);
}
```

Phần thân của ba method được triển khai đầy đủ ở mục 7.2. Lợi ích là `Update()` trở thành bản mô tả cấp cao của hành vi: đọc input, chọn tăng tốc hay dừng, rồi cập nhật vị trí. Việc tách method không làm thay đổi tốc độ xe nếu logic vẫn tương đương và cũng không đảm bảo tăng FPS. Khi thực sự gặp vấn đề hiệu năng, hãy đo trước bằng Profiler.

### 6.3. Tại sao truyền `deltaTime` vào method?

Nếu mỗi frame đều tăng tốc thêm một lượng cố định, máy chạy 60 FPS sẽ tăng tốc nhiều lần hơn máy chạy 30 FPS. Sử dụng thời gian giữa hai frame giúp mô hình tăng tốc dựa vào thời gian thay vì số frame.

Với $v$ là tốc độ hiện tại, $a$ là gia tốc (Unity units/s²), $\Delta t$ là thời gian frame (s), và $v_{max}$ là tốc độ tối đa:

$$
v_{new} = \min(v + a\Delta t, v_{max})
$$

Độ dịch chuyển trong frame được xấp xỉ bằng:

$$
\Delta s = v_{new}\Delta t
$$

Ví dụ chọn $a=2$, $v_{max}=6$, tốc độ ban đầu bằng 0. Nếu giữ W liên tục, mô hình lý tưởng đạt 6 units/s sau 3 giây.

```mermaid
xychart-beta
    title "Tăng tốc đến giới hạn"
    x-axis "Thời gian (s)" [0, 1, 2, 3, 4, 5]
    y-axis "Tốc độ (units/s)" 0 --> 6
    line [0, 2, 4, 6, 6, 6]
```

*Đồ thị 1 — Dữ liệu tính toán minh họa, không phải benchmark. Tốc độ tăng tuyến tính cho đến giới hạn, sau đó giữ nguyên nếu tiếp tục nhấn W.*

| Thời gian (s) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| Tốc độ (units/s) | 0 | 2 | 4 | 6 | 6 | 6 |

Trong code mẫu, nhả W sẽ đặt tốc độ về 0 ngay lập tức. Đây là thiết kế đơn giản để học method, chưa mô phỏng quán tính hay phanh thực tế.

```mermaid
xychart-beta
    title "Tăng tốc và dừng tức thì"
    x-axis "Thời gian (s)" ["0", "1", "2", "3 trước nhả", "3 sau nhả", "4"]
    y-axis "Tốc độ (units/s)" 0 --> 6
    line [0, 2, 4, 6, 0, 0]
```

*Đồ thị 2 — Các mốc sự kiện trên trục ngang; hai nhãn ở giây thứ 3 biểu diễn trước và sau khi nhả W, không phải hai thời điểm cách nhau một giây. Nếu renderer không hỗ trợ `xychart-beta`, dùng bảng và quy tắc mô tả ở trên.*

So sánh với ví dụ chuyển động ở tốc độ không đổi 6 units/s, trong 1 giây:

| FPS giả định | Số frame | Nếu cộng 0,1 units/frame | Nếu dùng $6\Delta t$ |
|---|---:|---:|---:|
| 30 | 30 | 3 units | 6 units |
| 60 | 60 | 6 units | 6 units |
| 120 | 120 | 12 units | 6 units |

```mermaid
xychart-beta
    title "Quãng đường sau 1 giây ở các FPS giả định"
    x-axis "FPS" [30, 60, 120]
    y-axis "Quãng đường (units)" 0 --> 12
    bar [3, 6, 12]
    line [6, 6, 6]
```

*Đồ thị 3 — Cột: dịch chuyển cố định mỗi frame. Đường: dịch chuyển theo deltaTime. Dữ liệu lý thuyết ở FPS ổn định, tốc độ không đổi. Với gia tốc và bước tích phân rời rạc, vị trí có thể còn chênh lệch nhỏ giữa các FPS.*

## 7. Ví dụ minh họa và thực hành có hướng dẫn

### 7.1. Ví dụ đầu tiên: kiểm tra thứ tự thực thi

**Bài toán:** Viết một script có `Start()` và hai method tự định nghĩa, sau đó kiểm tra Console để biết các lệnh chạy theo thứ tự nào.

1. Tạo project 2D trong Unity 6 hoặc sử dụng scene thử nghiệm hiện có.
2. Tạo GameObject rỗng tên `MethodDemo`.
3. Tạo MonoBehaviour Script tên `MethodDemo.cs`, gắn vào GameObject.
4. Thay nội dung script bằng đoạn code sau:

```csharp
using UnityEngine;

public class MethodDemo : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("1. Start");
        PickUpPackage();
        DeliverPackage();
        Debug.Log("4. Finished");
    }

    private void PickUpPackage()
    {
        Debug.Log("2. Picked up package");
    }

    private void DeliverPackage()
    {
        Debug.Log("3. Delivered package");
    }
}
```

5. Mở **Window → General → Console**, nhấn Play và quan sát.

![Cửa sổ Console của Unity với danh sách log, cảnh báo và lỗi](https://docs.unity3d.com/6000.0/Documentation/uploads/Main/Console.png "Console — Unity 6 Manual")

*Hình 2 — Giao diện Console dùng để quan sát thông báo và lỗi. Ảnh minh họa giao diện, không phải kết quả chạy script trong bài. [Nguồn ảnh: Unity Manual — Console window reference](https://docs.unity3d.com/6000.0/Documentation/Manual/Console.html).*

Kết quả dự kiến từ một component hoạt động:

```text
1. Start
2. Picked up package
3. Delivered package
4. Finished
```

**Thí nghiệm:** Đổi thứ tự hai lời gọi trong `Start()` nhưng giữ nguyên phần khai báo hai method. Khi chạy lại, thông báo số 3 sẽ xuất hiện trước số 2. Điều này chứng minh thứ tự lời gọi quyết định thứ tự chạy trong ví dụ đồng bộ này.

### 7.2. Ví dụ chính: điều khiển xe Delivery Dash

**Bài toán:** Giữ W để xe tăng tốc dọc theo trục Y cục bộ; nhả W để dừng. Tốc độ không vượt quá 6 units/s.

Để giữ trọng tâm vào method, sử dụng chuyển động `Transform`, bàn phím và Input Manager cũ. Scene thử không cần `Rigidbody2D` hoặc hệ thống va chạm.

> [!WARNING] Cấu hình input trong Unity 6
> Ví dụ dùng `Input.GetKey`, thuộc Input Manager cũ. Mở **Edit → Project Settings → Player → Other Settings → Configuration → Active Input Handling** và chọn `Input Manager (Old)` hoặc `Both` nếu cấu hình dự án hiện chỉ bật Input System mới. Khởi động lại Editor nếu được yêu cầu. Nếu không muốn thay đổi cấu hình, dùng phương án Input System ở cuối mục này.

**Bước 1 — Chuẩn bị scene**

- Tạo sprite xe hoặc một hình vuông 2D để thay thế.
- Đặt tên GameObject là `Car`, vị trí `(0, 0, 0)`, rotation Z bằng 0.
- Đảm bảo camera nhìn thấy xe (có thể tăng Orthographic Size hoặc cho camera theo xe trong thử nghiệm dài).
- Tạo script `Driver.cs`, gắn lên `Car`.

**Bước 2 — Viết code hoàn chỉnh**

```csharp
using UnityEngine;

public class Driver : MonoBehaviour
{
    [SerializeField, Min(0f)] private float acceleration = 2f;
    [SerializeField, Min(0f)] private float maxSpeed = 6f;

    private float speed = 0f;

    private void Update()
    {
        float dt = Time.deltaTime;

        if (Input.GetKey(KeyCode.W))
        {
            Accelerate(dt);
        }
        else
        {
            StopCar();
        }

        MoveCar(dt);
    }

    private void Accelerate(float dt)
    {
        speed = Mathf.Min(speed + acceleration * dt, maxSpeed);
    }

    private void StopCar()
    {
        speed = 0f;
    }

    private void MoveCar(float dt)
    {
        transform.Translate(Vector3.up * speed * dt, Space.Self);
    }
}
```

**Bước 3 — Đọc code theo nhiệm vụ**

| Method / field | Trách nhiệm |
|---|---|
| `Update()` | Đọc phím W và điều phối hành vi mỗi frame. |
| `Accelerate(float dt)` | Tăng field `speed` dựa trên thời gian và giới hạn tốc độ. |
| `StopCar()` | Đặt `speed` về 0. |
| `MoveCar(float dt)` | Dịch chuyển xe dọc trục Y cục bộ theo tốc độ hiện tại. |
| `acceleration` | Gia tốc thiết kế, chỉnh được trong Inspector. |
| `maxSpeed` | Giới hạn tốc độ thiết kế, chỉnh được trong Inspector. |
| `speed` | Trạng thái tốc độ hiện tại, giữ qua các frame. |

`[SerializeField]` cho phép hiển thị field private trong Inspector để chỉnh cấu hình. `[Min(0f)]` hỗ trợ giới hạn giá trị nhập trong Inspector; không thay thế kiểm tra dữ liệu nếu field được sửa bằng code lúc runtime.

**Bước 4 — Quan sát kết quả**

- Nhấn Play, click vào Game view và giữ W: xe tăng tốc.
- Nhả W: xe dừng trong lần `Update()` xử lý việc nhả phím.
- Giữ W đủ lâu: tốc độ đạt tối đa và không tiếp tục tăng.
- Thay `Acceleration` trong Inspector khi thử nghiệm để quan sát ảnh hưởng.

Để quan sát `speed` chính xác mà không spam Console, có thể tạm thêm `[SerializeField]` trước field `speed` trong giai đoạn debug rồi bỏ đi sau khi kiểm tra. Nếu chỉnh field này trong Inspector, cần đưa nó về 0 trước mỗi lần chạy thử.

**Phương án dùng Input System mới:** Nếu dự án đã cài package Input System, thêm `using UnityEngine.InputSystem;` ở đầu file và thay điều kiện đọc phím bằng đoạn dưới; giữ nguyên các method khác.

```csharp
if (Keyboard.current != null && Keyboard.current.wKey.isPressed)
{
    Accelerate(dt);
}
else
{
    StopCar();
}
```

Thao tác này chỉ thay cách lấy input, không cần thay đổi logic tăng tốc hoặc dừng. Đó là lợi ích trực tiếp của việc tách trách nhiệm thành method.

### 7.3. Kiểm thử và tiêu chí hoàn thành

| Test | Điều kiện | Kết quả mong đợi |
|---|---|---|
| T01 | Không giữ W | `speed = 0`, vị trí không đổi. |
| T02 | Giữ W khoảng 1 giây | Tốc độ khoảng 2 units/s. |
| T03 | Giữ W từ 3 giây trở lên | Tốc độ đạt khoảng 6 units/s, không vượt giới hạn. |
| T04 | Nhả W | Tốc độ trở về 0, ngừng dịch chuyển do script. |
| T05 | Đặt `maxSpeed = 0` | Xe không di chuyển. |
| T06 | Chạy ở nhiều mức FPS | Tốc độ sau cùng thời gian giữ W gần nhau; vị trí có thể sai khác nhỏ. |
| T07 | Tắt component trong Inspector | `Update()` không tiếp tục điều khiển xe. |

Kết quả trên là tiêu chí dự kiến, chưa phải phép đo thực nghiệm. Ghi lại phiên bản Unity, chế độ input, FPS thực tế và trạng thái ban đầu khi chạy test. Nếu có điều kiện, kiểm tra thêm bản build trên nền tảng đích. Không kết luận từ một lần chạy hoặc chỉ dựa vào cảm giác nhanh/chậm; nếu cần tối ưu, sử dụng [Unity Profiler](https://docs.unity3d.com/6000.0/Documentation/Manual/Profiler.html).

> [!NOTE]
> Với xe sử dụng `Rigidbody2D` và va chạm vật lý, nên thiết kế chuyển động theo API vật lý thích hợp và bước `FixedUpdate()` thay vì trực tiếp dịch chuyển Transform mỗi `Update()`. Bài này chủ ý không triển khai hệ thống vật lý.

## 8. Thực hành tự làm

### 8.1. Bài tập A — Tiền thưởng giao hàng

Viết method `CalculateReward(int packages, int rewardPerPackage)` trả về tổng tiền thưởng. Gọi từ `Start()` với 4 kiện hàng, mỗi kiện 75 điểm; ghi kết quả ra Console.

- [ ] Method có hai tham số kiểu `int`.
- [ ] Method trả về kiểu `int`.
- [ ] Console hiển thị 300.

<details>
<summary>Xem lời giải sau khi tự làm</summary>

```csharp
private int CalculateReward(int packages, int rewardPerPackage)
{
    return packages * rewardPerPackage;
}

private void Start()
{
    int reward = CalculateReward(4, 75);
    Debug.Log(reward);
}
```

Đặt hai method trong class `MonoBehaviour` phù hợp. Nếu class đã có `Start()`, thêm lời gọi vào method hiện có thay vì khai báo trùng.

</details>

### 8.2. Bài tập B — Thêm chế độ phanh

Mở rộng `Driver` để xe giảm tốc từ từ khi không giữ W, nhưng vẫn dừng ngay lập tức nếu giữ Space. Gia tốc phanh chọn 4 units/s². Khi giữ đồng thời W và Space, Space được ưu tiên.

- [ ] Tạo method `Brake(float dt)`.
- [ ] Tốc độ giảm dần và không âm.
- [ ] Giữ Space gọi `StopCar()`.
- [ ] Giữ W gọi `Accelerate(dt)` nếu không giữ Space.

<details>
<summary>Xem lời giải sau khi tự làm</summary>

Thêm field và method sau vào `Driver`, thay `Update()` cũ bằng bản mới (phiên bản Input Manager cũ):

```csharp
[SerializeField, Min(0f)] private float brakeRate = 4f;

private void Brake(float dt)
{
    speed = Mathf.Max(0f, speed - brakeRate * dt);
}

private void Update()
{
    float dt = Time.deltaTime;

    if (Input.GetKey(KeyCode.Space))
        StopCar();
    else if (Input.GetKey(KeyCode.W))
        Accelerate(dt);
    else
        Brake(dt);

    MoveCar(dt);
}
```

Nếu xe đang chạy 6 units/s, phanh với mức 4 units/s² sẽ dừng sau khoảng 1,5 giây trong mô hình lý tưởng. `Mathf.Max` ngăn tốc độ xuống dưới 0.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Hậu quả | Cách sửa |
|---|---|---|
| Viết `StopCar;` thay vì `StopCar();` | Không phải lời gọi method hợp lệ trong tình huống này. | Thêm ngoặc tròn và dấu chấm phẩy. |
| Khai báo nhưng không gọi method | Hành vi tự định nghĩa không chạy. | Gọi từ `Start()`, `Update()` hoặc nơi phù hợp. |
| Viết `Accelerate()` khi method cần `float dt` | Lỗi thiếu đối số. | Truyền `Time.deltaTime` hoặc giá trị phù hợp. |
| Gán `float x = StopCar();` | Method `void` không cung cấp giá trị. | Không gán kết quả hoặc thiết kế method có kiểu trả về. |
| Method kiểu `int` thiếu `return` trên một nhánh có thể kết thúc bình thường | Lỗi biên dịch. | Trả về giá trị phù hợp trên mọi đường đi cần kết quả. |
| Viết `float speed = 0f;` bên trong `StopCar()` | Tạo biến cục bộ, không đặt lại field cùng tên. | Viết `speed = 0f;`. |
| Viết `update()` thay vì `Update()` | Unity không nhận diện đúng callback `Update`. | Giữ đúng tên, chữ hoa/thường và chữ ký. |
| Không nhân `dt` khi tính chuyển động theo frame | Chuyển động phụ thuộc FPS. | Dùng `Time.deltaTime` hoặc giải pháp vật lý phù hợp. |
| Dồn tất cả vào một method hoặc manager khổng lồ | Khó đọc, sửa, kiểm tra. | Chia theo trách nhiệm có ý nghĩa; không tách máy móc từng dòng. |
| Sửa nhiều thứ cùng lúc | Khó xác định nguyên nhân lỗi. | Thay đổi nhỏ, kiểm tra Console, ghi kết quả và lưu phiên bản code. |

## 10. Giải thích bằng lời của bạn

Không nhìn lại phần lý thuyết, hãy tự trả lời: Method khác lời gọi method như thế nào? Tại sao `Update()` tự chạy còn `StopCar()` thì không? Khi nào cần tham số, khi nào cần trả về giá trị? Hãy tự nghĩ thêm một method cho Delivery Dash, ví dụ `PickUpPackage()` hoặc `PlayHorn()`, rồi mô tả đầu vào, hành vi, kết quả mong đợi và thời điểm gọi.

## 11. Câu hỏi ôn tập

### Câu 1

Đã khai báo `private void StopCar() { speed = 0f; }` trong class. Câu lệnh nào gọi method này từ một method khác cùng class?

A. `StopCar;`  
B. `StopCar();`  
C. `void StopCar();`  
D. `StopCar = 0f;`

**Đáp án:** B. **Giải thích:** Tên method đi cùng ngoặc tròn tạo lời gọi; A thiếu ngoặc, C không phải lời gọi, D là phép gán không hợp lệ cho method.

### Câu 2

Với `private void Accelerate(float amount)`, khi thực hiện `Accelerate(2f);` thì `amount` và `2f` lần lượt là gì?

A. Hai kiểu dữ liệu.  
B. Hai tham số.  
C. Tham số và đối số.  
D. Đối số và tham số.

**Đáp án:** C. **Giải thích:** `amount` là tên biến đầu vào trong khai báo, còn `2f` là giá trị truyền lúc gọi.

### Câu 3

Muốn viết method tính tiền thưởng bằng `packages * rewardPerPackage` và gán kết quả vào biến kiểu `int`, khai báo nào phù hợp nhất?

A. `int CalculateReward(int packages, int rewardPerPackage)`  
B. `void CalculateReward(int packages, int rewardPerPackage)`  
C. `bool CalculateReward(int packages, int rewardPerPackage)`  
D. `int CalculateReward()`

**Đáp án:** A. **Giải thích:** A có hai đầu vào và kiểu trả về `int`; B không trả giá trị, C trả kiểu không phù hợp, D không nhận hai dữ liệu yêu cầu.

### Câu 4

Method `Update()` gọi `Accelerate(dt)` khi giữ W. Nếu bỏ lời gọi này nhưng vẫn giữ khai báo `Accelerate`, và không nơi nào khác gọi nó, điều gì xảy ra?

A. Unity tự gọi `Accelerate` mỗi frame.  
B. `Accelerate` chạy một lần trước `Start`.  
C. Script bắt buộc không thể biên dịch.  
D. `Accelerate` không chạy chỉ vì được khai báo.

**Đáp án:** D. **Giải thích:** `Accelerate` là method tự định nghĩa, cần lời gọi hoặc cơ chế được thiết lập. Việc không gọi một method không tự nó gây lỗi biên dịch.

### Câu 5

Field `speed` ban đầu bằng 1. Method `Accelerate(float amount)` thực hiện `speed += amount;`. Sau hai lời gọi `Accelerate(2f);` và `Accelerate(3f);`, `speed` bằng bao nhiêu?

A. 3  
B. 6  
C. 5  
D. 1

**Đáp án:** B. **Giải thích:** Field giữ trạng thái giữa các lời gọi: 1 + 2 + 3 = 6.

### Câu 6

Trong mô hình `speed = Mathf.Min(speed + acceleration * dt, maxSpeed)`, nếu `speed = 5`, `acceleration = 4`, `dt = 0.5` và `maxSpeed = 6`, tốc độ mới là bao nhiêu?

A. 7  
B. 5  
C. 6  
D. 2

**Đáp án:** C. **Giải thích:** Tốc độ chưa giới hạn là 7, nhưng `Mathf.Min(7, 6)` trả về 6.

### Câu 7

Khi xe di chuyển với tốc độ không đổi 6 units/s, nếu mỗi frame dịch chuyển bằng `6 * Time.deltaTime`, quãng đường lý tưởng sau một giây ở 30 FPS và 60 FPS là bao nhiêu?

A. Cả hai khoảng 6 units.  
B. 3 và 6 units.  
C. 6 và 12 units.  
D. 30 và 60 units.

**Đáp án:** A. **Giải thích:** Tổng thời gian các frame là một giây, do đó tổng dịch chuyển bằng tốc độ nhân thời gian. Kết quả thực tế có thể chịu sai số số học.

### Câu 8

Khi tách `Update()` thành `Accelerate()`, `StopCar()` và `MoveCar()`, lợi ích trực tiếp nào là đáng tin nhất?

A. Luôn tăng FPS gấp đôi.  
B. Không cần kiểm tra input nữa.  
C. Unity sẽ tự gọi tất cả method mới.  
D. Code rõ trách nhiệm hơn và dễ thay đổi từng hành vi.

**Đáp án:** D. **Giải thích:** Việc chia nhiệm vụ giúp đọc và sửa code, không bảo đảm cải thiện hiệu năng hay thay đổi cơ chế gọi method.

### Câu 9

Phát biểu sau đúng hay sai: “Method khai báo kiểu `void` vẫn có thể thay đổi field của đối tượng.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** `void` chỉ nói rằng method không trả về giá trị. `StopCar()` vẫn có thể gán `speed = 0f;`.

### Câu 10

Phát biểu sau đúng hay sai: “Một method phải được khai báo ở phía trên `Start()` thì mới gọi được từ `Start()` trong cùng class C#.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Thứ tự đặt khai báo thành viên trong class không quyết định khả năng gọi method theo cách này. Thứ tự thực thi phụ thuộc lời gọi và luồng điều khiển.

### Câu 11

Phát biểu sau đúng hay sai: “`StopCar()` chứa `float speed = 0f;` sẽ đặt lại field `speed` của class nếu field đó có cùng tên.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Câu lệnh khai báo biến cục bộ mới. Muốn thay đổi field, dùng `speed = 0f;` khi không có biến cục bộ che tên hoặc `this.speed = 0f;`.

### Câu 12

Phát biểu sau đúng hay sai: “Đặt tốc độ giới hạn và dùng `deltaTime` là đủ để chứng minh hệ thống chuyển động vật lý chạy hoàn toàn giống nhau ở mọi FPS.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** `deltaTime` giúp giảm phụ thuộc FPS, nhưng tích phân rời rạc, cách lấy input, bước vật lý và điều kiện va chạm vẫn ảnh hưởng kết quả. Cần kiểm thử phù hợp.

### Câu 13

Phát biểu sau đúng hay sai: “Trong ví dụ Driver, nếu không giữ W thì `StopCar()` chạy trước `MoveCar(dt)`.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Nhánh `else` đặt tốc độ về 0 trước khi `MoveCar` dùng tốc độ ấy, nên xe không dịch chuyển do script trong frame đó.

### Câu 14

Phát biểu sau đúng hay sai: “Khi sửa cách đọc phím từ Input Manager cũ sang Input System mới, có thể giữ nguyên các method tăng tốc và dừng của ví dụ.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Hai method chỉ nhận thời gian hoặc thay đổi trạng thái tốc độ, không phụ thuộc API bàn phím.

## 12. Luyện thêm

```quiz
title: Luyện thêm — Introducing Methods
questions:
  - type: fill_blank
    prompt: "Kiểu trả về ___ biểu thị method không trả về giá trị."
    blanks: [["void"]]
    explanation: "void không ngăn method thay đổi trạng thái hoặc ghi log."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp luồng xử lý trong Update khi người chơi giữ W."
    items: ["Đọc deltaTime", "Kiểm tra phím W", "Gọi Accelerate(dt)", "Gọi MoveCar(dt)"]
  - type: matching
    prompt: "Ghép thuật ngữ với vai trò"
    pairs:
      - { left: "Parameter", right: "Biến đầu vào trong khai báo method" }
      - { left: "Argument", right: "Giá trị truyền khi gọi method" }
      - { left: "return", right: "Kết thúc method và có thể trả kết quả" }
      - { left: "Update", right: "Callback cập nhật mỗi frame của Unity" }
  - type: single
    prompt: "Đoạn code trong Start ghi số nào ra Console?"
    code: |
      private int DoubleValue(int x)
      {
          return x * 2;
      }
      private void Start()
      {
          Debug.Log(DoubleValue(3) + DoubleValue(2));
      }
    codeLanguage: csharp
    options:
      - { id: A, text: "5" }
      - { id: B, text: "6" }
      - { id: C, text: "10" }
      - { id: D, text: "12" }
    answer: C
    explanation: "Hai lời gọi trả về 6 và 4; tổng là 10."
```

## 13. Tóm tắt kiến thức

| Khái niệm | Ghi nhớ |
|---|---|
| Method | Nhóm lệnh có tên, thường biểu diễn một nhiệm vụ. |
| Declaration | Định nghĩa cách method thực hiện công việc. |
| Call | Yêu cầu thực hiện method. |
| Parameter / argument | Biến đầu vào / giá trị truyền khi gọi. |
| `void` / `return` | Không trả giá trị / kết thúc và có thể trả kết quả. |
| `Start()` / `Update()` | Callback vòng đời do Unity gọi theo điều kiện phù hợp. |
| `Accelerate()` / `StopCar()` | Hành vi tự định nghĩa cần được gọi. |
| `Time.deltaTime` | Khoảng thời gian frame, hữu ích cho hành vi theo thời gian. |

> [!SUMMARY] Điều quan trọng nhất
> Đừng chỉ học cách viết một method. Hãy học cách xác định nhiệm vụ của nó, dữ liệu cần nhận, kết quả cần trả và thời điểm gọi. Khi một hành vi xe thay đổi, bạn nên biết chính xác method nào cần sửa và cách kiểm tra nó.

## 14. Tài liệu tham khảo

1. [Microsoft Learn — Methods in C#](https://learn.microsoft.com/en-us/dotnet/csharp/methods): cú pháp, tham số, đối số và giá trị trả về.
2. [Microsoft Learn — C# Programming Guide: Methods](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/methods): cách khai báo và gọi method.
3. [Unity 6 Manual — Create components with scripts](https://docs.unity3d.com/6000.0/Documentation/Manual/CreatingComponents.html): viết và gắn script component.
4. [Unity 6 API — MonoBehaviour.Update](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/MonoBehaviour.Update.html): callback mỗi frame.
5. [Unity 6 API — Time.deltaTime](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Time-deltaTime.html): thời gian giữa các frame.
6. [Unity 6 API — Input.GetKey](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Input.GetKey.html): đọc phím với Input Manager cũ.
7. [Unity 6 Manual — Introduction to components](https://docs.unity3d.com/6000.0/Documentation/Manual/Components.html): GameObject, component và nguồn Hình 1.
8. [Unity 6 Manual — Console window reference](https://docs.unity3d.com/6000.0/Documentation/Manual/Console.html): cửa sổ debug và nguồn Hình 2.
9. [Trang khóa học Udemy](https://www.udemy.com/course/unitycourse): thông tin khóa học.

Ảnh được nhúng bằng URL trực tiếp của Unity Manual để không cần file assets riêng. Nếu máy chủ ảnh hoặc renderer chặn ảnh từ xa, mở trang nguồn bên dưới ảnh. Các sơ đồ và đồ thị là Mermaid nội tuyến, cần renderer hỗ trợ Mermaid (riêng đồ thị cần hỗ trợ `xychart-beta`).
