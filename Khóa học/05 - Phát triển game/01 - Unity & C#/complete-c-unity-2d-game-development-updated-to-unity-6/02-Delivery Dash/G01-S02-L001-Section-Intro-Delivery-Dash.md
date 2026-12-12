---
id: unity6-2d--delivery-dash--001
title: "Section Intro - Delivery Dash: Giới thiệu game lái xe giao hàng"
description: "Thiết kế vòng lặp giao hàng, xác định các hệ thống Unity 2D cần thiết và kiểm chứng bằng prototype nhỏ."
order: 1
difficulty: beginner
language: vi
tags: [unity-6, csharp, unity-2d, delivery-dash, core-loop, prototype]
objectives:
  - Mô tả được vòng lặp chơi của game giao hàng 2D.
  - Phân biệt được điều khiển, va chạm vật lý và vùng kích hoạt.
  - Thiết kế trạng thái nhận hàng, giao hàng và hoàn thành nhiệm vụ.
  - Giải thích được ảnh hưởng của FPS đến chuyển động.
  - Kiểm tra được một prototype giao hàng đơn giản.
prerequisites:
  - Đã cài Unity 6 và biết tạo project 2D.
assessment: true
---

# Section Intro - Delivery Dash

**Khóa học:** [Complete C# Unity 2D Game Development (Updated To Unity 6)](https://www.udemy.com/course/unitycourse/)  
**Module 02:** Delivery Dash  
**Bài 001** · VIDEO_LECTURE · **Thời lượng metadata:** 1,8 phút (trang Udemy hiển thị 1:49)

> [!SUMMARY] Tóm tắt
> Delivery Dash là dự án game 2D nhìn từ trên xuống, giúp bạn liên kết kiến thức C# với các hành động thực tế như lái xe, nhận hàng, giao hàng và xử lý tương tác. Trọng tâm của bài mở đầu là xác định game cần hoạt động như thế nào trước khi triển khai từng hệ thống.

> [!NOTE] Phạm vi
> Đây là bài học bổ trợ tự biên soạn từ nội dung giới thiệu được cung cấp và đề cương công khai của khóa học, không phải bản chép lời video. Luật chở một kiện hàng, mục tiêu giao một hoặc nhiều kiện, thông số, mã và đồ thị bên dưới là ví dụ thực hành được thiết kế riêng; không khẳng định chúng là quy tắc chính xác của video.

## 1. Tổng quan

Hãy tưởng tượng bạn điều khiển một chiếc xe giao hàng đi qua một khu phố nhỏ. Xe phải tìm đến nơi nhận hàng, di chuyển qua những con đường có chướng ngại vật và đưa hàng đến khách hàng. Khi giao thành công, người chơi nhận được phản hồi và có thể tiếp tục nhiệm vụ.

Đây là một bài toán phù hợp để bắt đầu lập trình game: chỉ vài đối tượng và luật chơi nhưng đã có đủ đầu vào, xử lý, trạng thái và phản hồi. Mỗi tính năng đều có thể được tách thành một phần nhỏ để xây dựng và kiểm tra.

[![Ảnh minh họa Delivery Dash với xe kem, đường phố và các ngôi nhà quái vật nhìn từ trên xuống](https://gamedev.tv/_next/image?q=75&url=https%3A%2F%2Fgamedev-files.b-cdn.net%2Fsale-data%2F2c5ahxhxwdpk.jpg&w=3840 "Delivery Dash – hình giới thiệu dự án")](https://gamedev.tv/courses/unity6-complete-2d)

*Hình 1. Ảnh giới thiệu dự án trên trang GameDev.tv. Quan sát xe, đường đi và môi trường để hình dung góc nhìn top-down. [Ảnh trực tiếp](https://gamedev.tv/_next/image?q=75&url=https%3A%2F%2Fgamedev-files.b-cdn.net%2Fsale-data%2F2c5ahxhxwdpk.jpg&w=3840) · [Trang gốc](https://gamedev.tv/courses/unity6-complete-2d).*

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tự kiểm tra các mục tiêu sau:

- [ ] Mô tả được mục tiêu người chơi và vòng lặp chơi (core loop).
- [ ] Liệt kê các đối tượng và thành phần Unity cần có trong một scene giao hàng.
- [ ] Phân biệt được va chạm vật lý với vùng kích hoạt sự kiện.
- [ ] Biểu diễn được quy tắc nhận và giao hàng bằng biến `bool` và số nguyên.
- [ ] Giải thích được vì sao chuyển động theo từng frame có thể phụ thuộc FPS.
- [ ] Thiết kế và kiểm tra được một prototype có đầu vào, phản hồi và điều kiện kết thúc rõ ràng.

## 3. Kiến thức cần chuẩn bị

| Thuật ngữ | Ý nghĩa trong bài |
|---|---|
| Scene | Không gian chứa các đối tượng của màn chơi. |
| GameObject | Đối tượng như xe, nhà, kiện hàng hoặc camera. |
| Component | Thành phần tạo hành vi hoặc hình ảnh cho GameObject. |
| Script C# | Mã điều khiển hành vi và luật chơi. |
| Inspector | Bảng cấu hình đối tượng và component trong Unity Editor. |
| Play Mode | Chế độ chạy thử game trong Editor. |

Chỉ cần biết tạo một scene 2D, thêm GameObject và gắn script. Nếu chưa quen giao diện, tham khảo [Unity Learn – Unity Essentials](https://learn.unity.com/pathway/unity-essentials).

## 4. Thử đoán trước

Trước khi xem cách giải quyết, hãy tự trả lời:

1. Nếu xe đi qua khách hàng mà chưa có hàng, game có nên tính một lượt giao thành công không?
2. Làm thế nào để xe có thể đi xuyên qua kiện hàng để nhặt nó, nhưng không đi xuyên qua tường?
3. Nếu một xe di chuyển 0,1 unit mỗi frame, máy chạy 120 FPS và máy chạy 30 FPS có cho cùng tốc độ không?

## 5. Kiến thức cốt lõi

### 5.1. Góc nhìn top-down và mục tiêu người chơi

**Top-down** là góc nhìn từ phía trên xuống, giúp người chơi quan sát tuyến đường và vị trí các đối tượng trên mặt phẳng. Trong scene Unity 2D thông thường, xe di chuyển trên hai trục X, Y; khi đổi hướng, xe có thể xoay quanh trục Z. Camera Orthographic giúp giữ kích thước biểu kiến của đối tượng không đổi theo độ sâu.

Một thiết kế tối thiểu cần trả lời ba câu hỏi: người chơi phải làm gì, luật nào giới hạn hành động và dấu hiệu nào cho thấy hành động đã thành công?

| Thành phần thiết kế | Ví dụ Delivery Dash |
|---|---|
| Mục tiêu | Nhận và giao hàng đến khách hàng. |
| Hành động chính | Lái xe, tìm hàng, tìm điểm giao. |
| Thử thách | Đường hẹp, nhà cửa, hàng rào, chướng ngại vật. |
| Phản hồi | Hàng biến mất khi được nhặt, trạng thái hoặc điểm số thay đổi khi giao. |
| Điều kiện hoàn thành (ví dụ) | Giao đủ số kiện đã đặt ra. |

[![Xe giao kem trên đường phố trong một dự án Delivery Dash của học viên](https://tanmoy34.github.io/assets/img/DeliveryDash/gameplay-boosted.png "Ví dụ xe và môi trường top-down")](https://tanmoy34.github.io/DeliveryDash.html)

*Hình 2. Dự án tham khảo của Tanmoy Ghatak, không phải ảnh chụp bài giảng. [Ảnh trực tiếp](https://tanmoy34.github.io/assets/img/DeliveryDash/gameplay-boosted.png) · [Thông tin dự án](https://tanmoy34.github.io/DeliveryDash.html).*

### 5.2. Core loop – vòng lặp chơi cốt lõi

Core loop là chuỗi hành động chính mà người chơi lặp lại để đạt mục tiêu. Trong ví dụ này, xe tìm hàng, nhận hàng, tìm khách và giao hàng. Sau mỗi lượt giao, hệ thống kiểm tra xem nhiệm vụ đã hoàn thành chưa.

```mermaid
flowchart TD
    A([Bắt đầu]) --> B["Lái xe tìm kiện hàng"]
    B --> C["Nhận hàng"]
    C --> D["Tìm khách hàng"]
    D --> E["Giao hàng và cập nhật tiến độ"]
    E --> F{"Đủ số lượt giao?"}
    F -- Chưa --> B
    F -- Đủ --> G([Hoàn thành])
    classDef start fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef action fill:#f1f5f9,stroke:#64748b,color:#0f172a
    classDef check fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef success fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A start
    class B,C,D,E action
    class F check
    class G success
```

Sơ đồ cho thấy điểm quan trọng: lái xe là hành động, còn giao hàng thành công là kết quả được xác định bằng luật chơi. Một game có thể có chuyển động đẹp nhưng vẫn chưa có core loop hoàn chỉnh nếu không thể nhận, giao và ghi nhận kết quả.

### 5.3. Các hệ thống Unity cần thiết

```mermaid
flowchart LR
    I["Input bàn phím"] --> M["Điều khiển xe"]
    M --> P["Vị trí và chuyển động"]
    P --> C["Collider2D / Rigidbody2D"]
    C --> T["Trigger nhận hoặc giao hàng"]
    T --> S["Trạng thái giao hàng"]
    S --> U["UI / phản hồi"]
    P --> K["Camera theo xe"]
    classDef input fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef engine fill:#f1f5f9,stroke:#64748b,color:#0f172a
    classDef logic fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef output fill:#dcfce7,stroke:#16a34a,color:#14532d
    class I input
    class M,P,C,K engine
    class T,S logic
    class U output
```

Đây là sơ đồ trách nhiệm ở mức khái niệm, không phải thứ tự callback chính xác của Unity. Đầu vào tác động tới xe, hệ thống vật lý phát hiện tương tác, luật chơi cập nhật trạng thái, còn UI hiển thị kết quả. Camera theo dõi vị trí nhưng không quyết định việc giao hàng có hợp lệ hay không.

| Hệ thống | Thành phần / API có thể dùng | Vai trò |
|---|---|---|
| Điều khiển | Input, `Update()`, script C# | Đọc lệnh người chơi. |
| Chuyển động | `Transform`, `Rigidbody2D`, `FixedUpdate()` | Thay đổi vị trí hoặc hướng xe. |
| Va chạm | `Collider2D`, `Rigidbody2D` | Ngăn xe xuyên vật cản khi được cấu hình phù hợp. |
| Nhận / giao hàng | `OnTriggerEnter2D()`, Tag | Phát hiện xe đi vào vùng tương tác. |
| Luật chơi | `bool`, `int`, `if` | Quản lý hàng đang chở và số lượt giao. |
| Hình ảnh | `SpriteRenderer` | Hiển thị xe, hàng và môi trường. |
| Camera | Camera, Cinemachine | Theo dõi khu vực người chơi đang di chuyển. |
| Phản hồi | TextMeshPro, Console | Thể hiện trạng thái và kết quả. |

[![Giao diện Unity Editor với scene Delivery Dash và Inspector của đối tượng](https://gamedev.tv/_next/image?q=75&url=https%3A%2F%2Fgamedev-files.b-cdn.net%2Fsale-data%2Fvxi4q3kwwodh.jpg&w=3840 "Scene và Inspector trong Unity")](https://gamedev.tv/courses/unity6-complete-2d)

*Hình 3. Hình giới thiệu trên GameDev.tv, minh họa cách scene, hình ảnh và component cùng tồn tại trong Editor. [Ảnh trực tiếp](https://gamedev.tv/_next/image?q=75&url=https%3A%2F%2Fgamedev-files.b-cdn.net%2Fsale-data%2Fvxi4q3kwwodh.jpg&w=3840) · [Trang gốc](https://gamedev.tv/courses/unity6-complete-2d).*

### 5.4. Collision và Trigger

Một bức tường cần chặn xe, trong khi một kiện hàng cần được nhận khi xe đi vào vùng của nó. Cả hai có thể dùng Collider2D nhưng khác nhau về mục đích.

| Tiêu chí | Collision | Trigger |
|---|---|---|
| Mục đích | Tương tác vật lý | Phát hiện vùng chồng lấp |
| `Is Trigger` | Tắt trên các collider tham gia va chạm thông thường | Bật trên collider vùng kích hoạt |
| Có tự tạo phản ứng chặn xe? | Có thể, tùy cấu hình vật lý | Không |
| Callback khi bắt đầu tương tác | `OnCollisionEnter2D()` | `OnTriggerEnter2D()` |
| Ví dụ | Tường, hàng rào | Kiện hàng, điểm giao |

```mermaid
flowchart TD
    A["Xe tiếp xúc đối tượng"] --> B{"Loại tương tác?"}
    B -- Collider thường --> C["Phản ứng vật lý nếu cấu hình hợp lệ"]
    B -- Trigger --> D["Phát hiện xe đi vào vùng"]
    C --> E["Ví dụ: tường chặn xe"]
    D --> F{"Luật nhận hoặc giao hợp lệ?"}
    F -- Có --> G["Cập nhật trạng thái"]
    F -- Không --> H["Không tính lượt giao"]
    classDef check fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef good fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef neutral fill:#f1f5f9,stroke:#64748b,color:#0f172a
    class B,F check
    class E,G good
    class A,C,D,H neutral
```

> [!WARNING] Cấu hình vật lý 2D
> Để nhận callback trigger 2D, các đối tượng phải dùng Collider2D tương thích và ít nhất một collider liên kết với Rigidbody2D; thiết lập layer cũng phải cho phép tương tác. Không trộn `Collider` 3D với `Rigidbody2D`.

### 5.5. Trạng thái nhận và giao hàng

Giả sử xe chỉ chở được một kiện tại một thời điểm. Ta dùng `hasPackage` để lưu trạng thái có hàng hay không và `deliveredCount` để đếm lượt giao thành công. Đây là luật mẫu cho bài thực hành.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Empty
    state "Chưa có hàng" as Empty
    state "Đang chở hàng" as Carrying
    state "Hoàn thành" as Complete
    Empty --> Carrying: Nhận kiện hợp lệ
    Carrying --> Empty: Giao thành công, chưa đủ mục tiêu
    Carrying --> Complete: Giao thành công, đủ mục tiêu
    Empty --> Empty: Gặp khách khi chưa có hàng
    Carrying --> Carrying: Gặp kiện khác
    Complete --> [*]
```

Sơ đồ trạng thái giúp loại bỏ những hành vi sai: không được giao khi xe rỗng và không được nhặt thêm khi xe đã có hàng. Khi giao thành công, tăng bộ đếm đúng một lần rồi đặt `hasPackage = false`.

| Trạng thái trước | Sự kiện | Kết quả |
|---|---|---|
| Chưa có hàng | Chạm kiện hàng | Nhận kiện, chuyển sang đang chở. |
| Đang chở | Chạm kiện khác | Không nhận thêm. |
| Chưa có hàng | Chạm khách | Không ghi nhận giao hàng. |
| Đang chở | Chạm khách | Giao hàng, tăng tiến độ, xe trở về trạng thái rỗng hoặc hoàn thành. |

## 6. Giải thích chi tiết: FPS và chuyển động

**FPS (Frames Per Second)** là số khung hình được hiển thị trong một giây. Nếu script cộng cùng một lượng vị trí ở mỗi lần `Update()`, máy có FPS cao sẽ thực hiện nhiều lần cộng hơn và xe có thể chạy nhanh hơn.

Giả sử xe luôn chạy thẳng trong thời gian một giây, không va chạm, và mỗi frame dịch chuyển 0,1 Unity unit. Với FPS ổn định là $f$, quãng đường trong một giây là:

$$
 d_{\text{sai}} = 0.1f
$$

Nếu đặt tốc độ $v = 6$ unit/s, cách tính bước dịch chuyển theo thời gian là:

$$
\Delta d = v\Delta t, \qquad d = \sum_i v\Delta t_i = vt
$$

Ở đây, $\Delta t$ là thời gian giữa các frame (giây), $v$ là tốc độ (unit/s) và $t$ là tổng thời gian chạy. Trong ví dụ chuyển động bằng Transform trong `Update()`, `Time.deltaTime` cung cấp bước thời gian tương ứng.

| FPS giả định | Thời gian/frame (ms) | Không nhân deltaTime (unit/1 s) | Tốc độ 6 unit/s (unit/1 s) |
|---:|---:|---:|---:|
| 30 | 33,33 | 3 | 6 |
| 60 | 16,67 | 6 | 6 |
| 120 | 8,33 | 12 | 6 |

```mermaid
xychart-beta
    title "Quãng đường sau 1 giây ở các mức FPS"
    x-axis "FPS" [30, 60, 120]
    y-axis "Quãng đường (Unity unit)" 0 --> 12
    bar [3, 6, 12]
    line [6, 6, 6]
```

*Đồ thị 1. Cột: cộng 0,1 unit/frame. Đường ngang: chuyển động 6 unit/s có bù thời gian. Đây là số liệu tính theo giả định, không phải benchmark đo trong Unity. Trục X là ba nhóm FPS rời rạc.*

Ở 60 FPS, hai cách tình cờ cho cùng quãng đường nên chỉ kiểm tra ở 60 FPS có thể che giấu lỗi. Với Rigidbody2D, vận tốc đã có đơn vị unit/s và được tích phân bởi hệ thống vật lý; không nhân `linearVelocity` thêm với `deltaTime` khi chỉ định vận tốc. Nên đọc đầu vào trong `Update()` và áp dụng chuyển động vật lý trong `FixedUpdate()` như ví dụ bên dưới.

> [!NOTE]
> Bù thời gian giúp mô hình chuyển động cơ bản ít phụ thuộc FPS; không bảo đảm mọi mô phỏng vật lý hoặc hành vi game giống hệt nhau ở mọi thiết bị. Cần kiểm thử thực tế.

## 7. Ví dụ minh họa: prototype giao một kiện hàng

**Bài toán:** Tạo một scene thử nghiệm có xe, một kiện hàng, một khách hàng và tường. Xe di chuyển bằng phím mũi tên hoặc WASD, nhận hàng khi đi qua kiện, chỉ hoàn thành khi đến khách sau khi đã nhận hàng.

Đây là prototype điều khiển bốn hướng đơn giản, không phải hệ thống lái xe tiến/lùi và đánh lái hoàn chỉnh. Mục tiêu là hiểu quan hệ giữa input, vật lý và luật chơi trước khi xây dựng cảm giác lái.

### 7.1. Chuẩn bị scene

Tạo project 2D trong Unity 6, lưu scene là `DeliveryPrototype`. Có thể dùng sprite hình vuông và hình tròn sẵn trong Unity để không phụ thuộc asset ngoài. Đặt camera Orthographic sao cho thấy được cả khu vực thử nghiệm.

```mermaid
flowchart TD
    Scene["DeliveryPrototype"] --> Car["PlayerCar"]
    Scene --> Package["Package"]
    Scene --> Customer["Customer"]
    Scene --> Wall["Wall"]
    Scene --> Cam["Main Camera"]
    Car --> RB["Rigidbody2D + Collider2D + Script"]
    Package --> PT["Collider2D: Is Trigger"]
    Customer --> CT["Collider2D: Is Trigger"]
    Wall --> WC["Collider2D thường"]
```

Sơ đồ biểu diễn cấu trúc các GameObject và component cần có, không phải quan hệ GameObject con trong Hierarchy đối với các node component.

| GameObject | Vị trí gợi ý (X, Y) | Thiết lập |
|---|---|---|
| PlayerCar | (-4, 0) | Sprite, BoxCollider2D thường, Rigidbody2D Dynamic, Gravity Scale = 0, Freeze Rotation Z. |
| Package | (-1, 2) | Sprite, BoxCollider2D bật Is Trigger, Tag `Package`. |
| Customer | (4, 2) | Sprite, BoxCollider2D bật Is Trigger, Tag `Customer`. |
| Wall | (0, -2) | Sprite hình chữ nhật, BoxCollider2D thường; không cần Rigidbody2D nếu tường tĩnh. |
| Main Camera | (0, 0), Z = -10 | Orthographic; chỉnh Size để thấy toàn scene. |

Tạo hai Tag `Package` và `Customer` trong Tags and Layers rồi gán cho đúng đối tượng. Đảm bảo layer mặc định của chúng được phép tương tác với xe. Đặt Scale để xe và kiện không bị chồng lấp ngay khi bắt đầu.

### 7.2. Script thử nghiệm

Tạo file `DeliveryPrototype.cs`, gắn vào `PlayerCar`. Ví dụ dùng API `Input.GetAxisRaw()` thuộc Input Manager cũ để giữ code ngắn. Trong Project Settings → Player → Active Input Handling, chọn **Both** hoặc **Input Manager (Old)** và khởi động lại Editor nếu Unity yêu cầu. Các axis `Horizontal` và `Vertical` phải tồn tại trong Input Manager.

```csharp
using UnityEngine;

[RequireComponent(typeof(Rigidbody2D))]
public class DeliveryPrototype : MonoBehaviour
{
    [SerializeField] private float speed = 6f;
    private Rigidbody2D body;
    private Vector2 moveInput;
    private bool hasPackage;
    private bool completed;
    private int deliveredCount;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        moveInput = new Vector2(
            Input.GetAxisRaw("Horizontal"),
            Input.GetAxisRaw("Vertical")
        ).normalized;
    }

    private void FixedUpdate()
    {
        body.linearVelocity = completed
            ? Vector2.zero
            : moveInput * speed;
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (completed) return;

        if (other.CompareTag("Package") && !hasPackage)
        {
            hasPackage = true;
            other.gameObject.SetActive(false);
            Debug.Log("Picked up a package");
        }
        else if (other.CompareTag("Customer") && hasPackage)
        {
            hasPackage = false;
            deliveredCount++;
            completed = true; // Mục tiêu prototype: giao 1 kiện.
            body.linearVelocity = Vector2.zero;
            Debug.Log($"Completed! Delivered: {deliveredCount}");
        }
    }
}
```

Giải thích các phần quan trọng:

| Code | Vai trò |
|---|---|
| `Awake()` | Lấy tham chiếu Rigidbody2D khi khởi tạo. |
| `[SerializeField]` | Cho phép chỉnh `speed` trong Inspector dù biến là `private`. |
| `.normalized` | Giữ độ lớn vector đầu vào không vượt quá 1, tránh đi chéo nhanh hơn khi dùng phím số hóa. |
| `FixedUpdate()` | Áp dụng vận tốc trong vòng cập nhật vật lý. |
| `OnTriggerEnter2D()` | Nhận sự kiện lúc bắt đầu đi vào trigger. |
| `hasPackage` | Điều kiện để nhận hoặc giao kiện. |
| `completed` | Ngăn di chuyển theo điều khiển và ngăn xử lý giao hàng sau khi hoàn thành. |

Đây là code tham khảo dành cho Unity 6 (`Rigidbody2D.linearVelocity`); chưa được chạy trong Unity Editor trong quá trình soạn bài. Khi dùng ở bản Unity khác, đối chiếu API trước khi áp dụng.

### 7.3. Kiểm tra kết quả

Nhấn Play, quan sát Game View và Console. Thử mỗi tình huống độc lập, bắt đầu lại Play Mode khi cần.

| ID | Thao tác | Kết quả mong đợi |
|---|---|---|
| T01 | Di chuyển xe bằng bàn phím | Xe phản hồi theo hướng nhập. |
| T02 | Đi vào tường | Collider chặn chuyển động xuyên tường trong điều kiện thử thông thường. |
| T03 | Đến khách trước khi nhận hàng | Không có thông báo hoàn thành; tiến độ vẫn là 0. |
| T04 | Đi qua kiện hàng | Kiện biến mất, Console ghi nhận nhận hàng. |
| T05 | Đến khách sau khi nhận hàng | Console báo hoàn thành với 1 lượt giao; xe ngừng di chuyển theo điều khiển. |
| T06 | Thử di chuyển hoặc giao tiếp sau hoàn thành | Không ghi thêm lượt giao. |
| T07 | Chạy thẳng trên đường trống ở các FPS khác nhau | Quãng đường trong cùng thời gian gần tương đương; ghi lại sai lệch thực tế. |

Bảng trên mô tả **kết quả kỳ vọng**, không phải kết quả đã đo. Nếu T03 thất bại, hãy kiểm tra điều kiện `hasPackage`. Nếu T04 thất bại, kiểm tra Tag, `Is Trigger`, Rigidbody2D và layer. Nếu đã đứng trong vùng khách trước khi nhận hàng, cần đi ra rồi vào lại để callback Enter xảy ra lần nữa.

## 8. Thực hành

**Bài tự làm:** Thiết kế một scene giao hai kiện hàng. Xe chỉ chở một kiện tại một thời điểm và phải giao đủ hai kiện mới kết thúc. Có thể sử dụng lại cùng một khách hàng; người chơi cần rời vùng giao và quay lại khi có kiện mới.

- [ ] Tạo hai kiện hàng ở hai vị trí khác nhau và một điểm giao.
- [ ] Viết hoặc vẽ vòng lặp nhận → giao → nhận tiếp.
- [ ] Thay điều kiện hoàn thành từ một lượt thành hai lượt.
- [ ] Kiểm tra khi xe chạm kiện thứ hai trong lúc đã chở kiện đầu tiên.
- [ ] Kiểm tra khách hàng khi xe rỗng và sau khi đã hoàn thành.
- [ ] Ghi lại phiên bản Unity, cấu hình input, kết quả kiểm thử và lỗi còn tồn tại.

<details>
<summary>Xem gợi ý lời giải sau khi tự làm</summary>

Thêm biến cấu hình `[SerializeField] private int targetDeliveries = 2;`. Trong nhánh giao thành công, thay `completed = true;` bằng `completed = deliveredCount >= targetDeliveries;`. Chỉ đặt `body.linearVelocity = Vector2.zero;` và in thông báo hoàn thành khi `completed` là true; nếu chưa đủ, in tiến độ hiện tại. Giữ điều kiện `!hasPackage` ở nhánh nhận hàng. Đặt cả hai kiện trong scene và gán đúng Tag.

Khi giao kiện thứ nhất, `hasPackage` phải là false, `deliveredCount` bằng 1 và `completed` vẫn false. Khi giao kiện thứ hai, bộ đếm bằng 2 và `completed` chuyển thành true.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Nguyên nhân thường gặp | Cách kiểm tra / sửa |
|---|---|---|
| Xe không nhận hàng | Tag sai, thiếu Rigidbody2D, chưa bật trigger hoặc layer không tương tác | Kiểm tra Inspector và Physics 2D. |
| Xe giao khi không có hàng | Thiếu điều kiện `hasPackage` | Chạy T03 trước mọi lượt nhận hàng. |
| Xe chạy nhanh hơn khi FPS cao | Cộng vị trí cố định mỗi frame | Dùng tốc độ theo giây với delta time hoặc bước vật lý phù hợp. |
| Xe đi chéo nhanh hơn | Vector (1, 1) dài hơn vector (1, 0) | Chuẩn hóa vector input số hóa. |
| Xe xuyên nhà | Collider sai hoặc vận tốc/cấu hình vật lý không phù hợp | Kiểm tra collider, layer, cách di chuyển và chế độ collision detection khi cần. |
| Khó tìm lỗi | Sửa đồng thời nhiều hệ thống hoặc gom mọi logic vào script lớn | Tạo scene nhỏ, thay đổi từng phần; tách điều khiển, luật chơi và UI khi mở rộng. |
| Kết luận sai về hiệu năng | Chỉ kiểm tra một lần ở Editor | Thử nhiều FPS, bản build và thiết bị đích; dùng Profiler trước khi tối ưu điểm nghẽn. |

> [!TIP] Quy trình debug
> Kiểm tra đầu vào trước, rồi chuyển động, rồi callback tương tác, cuối cùng là điều kiện luật chơi. Ví dụ, khi không giao được hàng, đừng sửa camera nếu chưa biết `OnTriggerEnter2D()` có chạy hay không.

## 10. Giải thích bằng lời của bạn

Không nhìn lại code, hãy viết vào ghi chú cá nhân:

- Core loop của Delivery Dash là gì? Nếu bỏ bước giao hàng thì còn đạt mục tiêu game không?
- Vì sao kiện hàng dùng trigger còn tường dùng collider thường?
- Hai biến `hasPackage` và `deliveredCount` giải quyết hai vấn đề khác nhau như thế nào?
- Vì sao kiểm tra một mức FPS chưa đủ để kết luận chuyển động ổn định?

## 11. Câu hỏi ôn tập

### Câu 1

Chuỗi hành động nào mô tả đúng core loop của prototype giao hàng?

A. Mở game → đổi camera → thoát game.  
B. Tìm kiện → nhận hàng → tìm khách → giao hàng → kiểm tra tiến độ.  
C. Tìm khách → cộng điểm → nhận hàng sau.  
D. Lái xe liên tục mà không kiểm tra kết quả.  

**Đáp án:** B. **Giải thích:** B chứa đầy đủ hành động, mục tiêu và phản hồi. A không phải vòng chơi giao hàng; C đảo thứ tự; D thiếu kết quả.

### Câu 2

Một kiện hàng cần biến mất khi xe đi qua nhưng không chặn xe. Cấu hình nào phù hợp nhất?

A. Collider2D bật Is Trigger, dùng tương tác trigger với xe có Rigidbody2D.  
B. Collider2D thường và không xử lý sự kiện.  
C. Chỉ SpriteRenderer.  
D. Camera Orthographic.  

**Đáp án:** A. **Giải thích:** Trigger phát hiện vùng chồng lấp mà không tạo phản ứng chặn. B có thể chặn xe; C và D không phát hiện tương tác vật lý.

### Câu 3

Xe đang có hàng và đã giao thành công một kiện tại khách hàng. Nếu mục tiêu chưa đủ, trạng thái hợp lý là gì?

A. Giữ `hasPackage = true` và tăng điểm liên tục.  
B. Đặt lại `deliveredCount = 0`.  
C. Đặt `hasPackage = false`, tăng `deliveredCount` đúng một lần và tiếp tục chơi.  
D. Dừng game ngay cả khi chưa đủ mục tiêu.  

**Đáp án:** C. **Giải thích:** Giao thành công làm xe rỗng và tăng tiến độ. A có thể giao lặp; B làm mất tiến độ; D kết thúc quá sớm.

### Câu 4

Xe dùng Transform trong `Update()`, tốc độ mong muốn là 6 unit/s. Tại 30 FPS ổn định, xe nên dịch chuyển bao nhiêu unit mỗi frame nếu chạy thẳng không va chạm?

A. 6 unit.  
B. 0,1 unit.  
C. 180 unit.  
D. 0,2 unit.  

**Đáp án:** D. **Giải thích:** Mỗi frame dài 1/30 giây, nên bước dịch chuyển là 6/30 = 0,2 unit. A và C sai đơn vị; B tương ứng với 60 FPS ở tốc độ 6 unit/s.

### Câu 5

Trong prototype, xe có thể đi xuyên tường nhưng không có lỗi Console. Việc nên làm trước tiên là gì?

A. Kiểm tra Collider2D, Rigidbody2D, Is Trigger, layer và cách di chuyển xe.  
B. Đổi toàn bộ hình ảnh xe.  
C. Tăng tốc xe.  
D. Thêm nhiều camera.  

**Đáp án:** A. **Giải thích:** Đây là lỗi liên quan đến hệ thống chuyển động và va chạm. B, C, D không giải quyết được nguyên nhân; tăng tốc còn có thể làm lỗi xuyên vật thể dễ xảy ra hơn.

### Câu 6

Cách nào giúp xác định lỗi hoặc điểm nghẽn hiệu năng đáng tin cậy hơn?

A. Chỉ chạy game một lần tại 60 FPS.  
B. Tạo scene nhỏ tái lập lỗi, kiểm tra nhiều điều kiện, đo bằng Profiler khi cần.  
C. Tối ưu tất cả script trước khi đo.  
D. Sửa đồng thời vật lý, camera, UI và input.  

**Đáp án:** B. **Giải thích:** B giúp cô lập nguyên nhân và thu thập số liệu. A thiếu trường hợp kiểm thử; C tối ưu theo phỏng đoán; D khiến khó xác định thay đổi nào gây lỗi.

### Câu 7

Đúng hay sai: Một trigger có thể phát hiện xe đi vào vùng giao hàng mà không tự tạo phản ứng chặn xe, khi vật lý 2D được cấu hình phù hợp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trigger phục vụ phát hiện tương tác thay vì phản ứng va chạm vật lý. Tuy nhiên, vẫn phải đáp ứng yêu cầu về Rigidbody2D, Collider2D và layer.

### Câu 8

Đúng hay sai: Nếu chuyển động cộng 0,1 unit mỗi frame thì xe đi cùng quãng đường sau một giây ở 30 FPS và 120 FPS.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trong giả định FPS ổn định, xe đi 3 unit ở 30 FPS và 12 unit ở 120 FPS. Quãng đường phụ thuộc số frame.

### Câu 9

Đúng hay sai: `Rigidbody2D.linearVelocity` biểu diễn vận tốc theo unit/s, vì vậy không cần nhân thêm `Time.deltaTime` khi gán vận tốc mong muốn cho body.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hệ thống vật lý tích phân vận tốc theo thời gian; nhân thêm delta time lúc gán vận tốc sẽ làm sai đại lượng mong muốn.

### Câu 10

Đúng hay sai: Trong luật mẫu chở một kiện hàng, khi `hasPackage` là true, xe vẫn nên nhận thêm kiện khác và giữ nguyên trạng thái true.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Luật mẫu chỉ cho chở một kiện. Điều kiện `!hasPackage` ngăn nhận thêm và tránh làm mất kiện không hợp lệ.

### Câu 11

Đúng hay sai: Việc xe chạy đúng trong Editor ở một cấu hình duy nhất đủ để chứng minh bản build chạy ổn định trên mọi thiết bị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bản build, thiết bị, FPS và cấu hình có thể khác Editor. Cần kiểm tra các trường hợp liên quan và ghi nhận kết quả thực tế.

### Câu 12

Những thành phần nào trực tiếp tham gia quản lý luật giao hàng trong prototype? (Chọn nhiều)

A. `hasPackage`.  
B. Kích thước Camera Orthographic.  
C. `deliveredCount`.  
D. Màu của SpriteRenderer.  

**Đáp án:** A, C. **Giải thích:** A lưu trạng thái có hàng, C đếm tiến độ. B và D chỉ ảnh hưởng hiển thị trong ví dụ này.

## 12. Luyện thêm

```quiz
title: Luyện thêm — Delivery Dash
questions:
  - type: ordering
    prompt: "Sắp xếp các bước của một lượt giao hàng hợp lệ."
    items: ["Tìm kiện hàng", "Nhận kiện hàng", "Tìm khách hàng", "Giao hàng", "Cập nhật tiến độ"]
  - type: matching
    prompt: "Ghép thành phần với nhiệm vụ chính."
    pairs:
      - { left: "SpriteRenderer", right: "Hiển thị hình ảnh sprite" }
      - { left: "Collider2D thường", right: "Tham gia va chạm vật lý" }
      - { left: "Trigger", right: "Phát hiện vùng tương tác" }
      - { left: "hasPackage", right: "Lưu trạng thái có hàng" }
  - type: fill_blank
    prompt: "Xe đi thẳng 6 unit/s trong 2 giây, không gặp vật cản. Quãng đường là ___ unit."
    blanks: [["12"]]
    explanation: "Quãng đường bằng tốc độ nhân thời gian: 6 × 2 = 12 unit."
    difficulty: easy
  - type: single
    prompt: "Khi đoạn code dưới đây chạy, giá trị deliveredCount là bao nhiêu?"
    code: |
      bool hasPackage = false;
      int deliveredCount = 0;
      if (hasPackage)
      {
          deliveredCount++;
      }
    codeLanguage: csharp
    options:
      - { id: A, text: "0" }
      - { id: B, text: "1" }
      - { id: C, text: "2" }
      - { id: D, text: "Không thể xác định" }
    answer: A
    explanation: "hasPackage là false nên thân if không chạy, bộ đếm giữ nguyên 0."
    difficulty: easy
```

## 13. Tóm tắt kiến thức

- Delivery Dash kết nối mục tiêu người chơi với các hệ thống Unity 2D.
- Core loop mẫu: tìm hàng → nhận → tìm khách → giao → kiểm tra tiến độ.
- Collision phục vụ tương tác vật lý; Trigger phục vụ phát hiện vùng tương tác.
- Biến `bool` và `int` đủ để biểu diễn trạng thái và tiến độ của prototype nhỏ.
- Chuyển động phải sử dụng thời gian và đơn vị nhất quán; kiểm thử ở nhiều điều kiện thay vì tin vào một lần chạy.
- Chỉ mở rộng camera, art, UI và hệ thống khác khi vòng chơi cơ bản có thể kiểm chứng.

## 14. Tài liệu tham khảo

1. [Udemy – Complete C# Unity 2D Game Development (Updated To Unity 6)](https://www.udemy.com/course/unitycourse/) — đề cương module Delivery Dash và tên bài học.
2. [GameDev.tv – Complete Unity 2D Developer](https://gamedev.tv/courses/unity6-complete-2d) — hình ảnh minh họa dự án và thông tin khóa học.
3. [Unity 6 – Time.deltaTime](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Time-deltaTime.html) — thời gian giữa các frame.
4. [Unity 6 – Rigidbody2D](https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/rigidbody2d) — thuộc tính và phương thức của body vật lý 2D.
5. [Unity 6 – OnTriggerEnter2D](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/MonoBehaviour.OnTriggerEnter2D.html) — callback trigger và điều kiện nhận sự kiện.
6. [Unity 6 – Physics 2D Profiler](https://docs.unity.cn/6000.0/Documentation/Manual/profiler-2d-physics-profiler-module.html) — theo dõi hoạt động vật lý 2D.
7. [Kenney – Racing Pack (CC0)](https://kenney.nl/assets/racing-pack) — bộ sprite xe và đường 2D có thể dùng để tự tạo prototype.
8. [Tanmoy Ghatak – DeliveryDash](https://tanmoy34.github.io/DeliveryDash.html) — dự án học viên tham khảo về môi trường và điều khiển.
9. [AMRCreator – Delivery Dash](https://amrcreator.itch.io/monstersdel) — ví dụ game web của học viên có vòng nhận và giao hàng.

> [!NOTE] Hiển thị học liệu
> Sơ đồ và đồ thị được viết trực tiếp bằng Mermaid trong Markdown, không cần file ảnh sơ đồ riêng. Đồ thị `xychart-beta` cần renderer Mermaid hỗ trợ cú pháp này; bảng số liệu ở mục 6 là phương án đọc thay thế. Hình minh họa bên ngoài có liên kết trực tiếp và trang gốc, có thể cần Internet và phụ thuộc chính sách nhúng của máy chủ. Các ảnh từ trang khóa học và portfolio dùng làm minh họa học tập, không được mặc định là asset có quyền tái phân phối.

## 15. Bài học tiếp theo

**Introducing Methods** — tìm hiểu cách tổ chức hành vi trong C# và phân biệt `Start()` với `Update()` để bắt đầu triển khai logic điều khiển xe. [Xem thứ tự bài trong đề cương Udemy](https://www.udemy.com/course/unitycourse/).
