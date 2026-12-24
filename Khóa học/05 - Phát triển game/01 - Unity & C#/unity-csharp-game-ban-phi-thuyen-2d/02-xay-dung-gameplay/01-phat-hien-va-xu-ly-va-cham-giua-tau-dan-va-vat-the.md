---
id: "star-shooter--05"
title: "Phát hiện và xử lý va chạm giữa tàu, đạn và vật thể"
description: "Giải thích cách Unity 2D phát hiện va chạm và vận dụng Collider2D cùng sự kiện C# để xử lý tương tác giữa tàu, đạn và vật thể."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["unity", "csharp", "collision", "gameplay"]
objectives:
  - "Giải thích vai trò của Collider2D và Rigidbody2D trong phát hiện va chạm 2D."
  - "So sánh va chạm vật lý với vùng kích hoạt Trigger."
  - "Vận dụng sự kiện va chạm để xử lý đạn chạm vật thể trong C#."
  - "Liệt kê các bước kiểm tra khi va chạm không hoạt động như mong đợi."
prerequisites:
  - "Ôn tập: Nền tảng Unity và C#"
assessment: true
---

# Phát hiện và xử lý va chạm giữa tàu, đạn và vật thể

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn nhận biết khi tàu, đạn hoặc vật thể chạm nhau và quyết định điều gì xảy ra tiếp theo. Va chạm là nền tảng để tạo phản hồi rõ ràng trong gameplay.

## 1. Tổng quan

Trong game bắn phi thuyền, đạn cần nhận ra khi chạm kẻ địch, còn tàu cần phản ứng khi chạm chướng ngại vật. Unity cung cấp hệ thống va chạm 2D để theo dõi những tương tác này. Ta cần cấu hình hình dạng va chạm, chọn loại tương tác và viết mã xử lý kết quả. Đây là nền tảng kỹ thuật cho các hành động điều khiển và vòng lặp chiến đấu ở những bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của Collider2D và Rigidbody2D trong phát hiện va chạm 2D.
- [ ] So sánh va chạm vật lý với vùng kích hoạt Trigger.
- [ ] Vận dụng sự kiện va chạm để xử lý đạn chạm vật thể trong C#.
- [ ] Liệt kê các bước kiểm tra khi va chạm không hoạt động như mong đợi.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Nền tảng Unity và C#](../01-nen-tang-unity-csharp/04-on-tap-nen-tang-unity-va-c.md). Bài này nhắc lại đủ ý cần thiết để bạn vẫn có thể học độc lập.

Hai điều cần nhớ: mỗi GameObject có thể mang nhiều component, và một phương thức C# có thể được Unity gọi khi một sự kiện vật lý xảy ra. Vị trí của vật thể trong không gian 2D được biểu diễn bởi tọa độ, nhưng hệ thống va chạm xét hình dạng collider chứ không chỉ xét điểm tâm.

## 4. Thử đoán trước

1. Vì sao một hình ảnh tàu nhìn như chạm địch nhưng Unity có thể chưa báo va chạm?
2. Khi nào nên dùng vùng kích hoạt thay vì để hai vật thể đẩy nhau?
3. Nếu đạn chạm một vật thể, những kết quả nào trong game có thể được xử lý?

## 5. Kiến thức cốt lõi

### 5.1. Phát hiện và xử lý là hai việc khác nhau

**Collision** (va chạm) trong ngữ cảnh gameplay gồm hai phần: phát hiện rằng tàu, đạn hoặc vật thể chạm nhau, rồi xử lý điều cần xảy ra sau đó. Unity cung cấp sự kiện cho phần phát hiện; lập trình viên định nghĩa phản hồi như hủy viên đạn, làm vật thể biến mất hoặc báo cho hệ thống khác biết.

Có thể hình dung luồng cơ bản như sau:

```mermaid
flowchart LR
    A["Hai vật thể tiến gần"] --> B["Collider2D giao nhau"]
    B --> C["Unity phát sự kiện"]
    C --> D["Script kiểm tra đối tượng"]
    D --> E["Gameplay phản hồi"]
```

Phát hiện va chạm tự nó không quyết định luật chơi. Cùng một va chạm có thể gây sát thương, nhặt vật phẩm, bật tường hoặc không làm gì, tùy mã của trò chơi.

### 5.2. Collider2D mô tả vùng va chạm

**Collider2D** (bộ va chạm 2D) xác định hình dạng mà Unity dùng để kiểm tra giao nhau. Các dạng thường gặp gồm `BoxCollider2D`, `CircleCollider2D` và `PolygonCollider2D`. Hình collider không nhất thiết trùng chính xác với hình ảnh; nó nên đủ sát để tương tác cảm thấy hợp lý và đủ đơn giản để dễ chỉnh.

Ví dụ, tàu có thể dùng hình hộp hoặc đa giác đơn giản, viên đạn dùng hình tròn nhỏ, còn thiên thạch dùng hình tròn hoặc đa giác. Collider quá lớn làm đạn trúng khi hình ảnh còn cách nhau; collider quá nhỏ làm người chơi thấy rõ hình ảnh chạm nhau nhưng không có phản hồi.

### 5.3. Rigidbody2D tham gia hệ vật lý

**Rigidbody2D** (thân vật lý 2D) cho phép một GameObject tham gia mô phỏng vật lý 2D. Để Unity gọi các sự kiện va chạm hoặc trigger theo quy tắc vật lý, các collider tương tác cần được thiết lập phù hợp; thông thường ít nhất một trong hai đối tượng có Rigidbody2D. Với vật thể di chuyển bằng mã, có thể dùng Rigidbody2D và cập nhật vận tốc hoặc vị trí theo cách nhất quán với vật lý.

`Body Type` quyết định cách vật thể tham gia mô phỏng: `Dynamic` chịu tác động vật lý, `Kinematic` được điều khiển theo chủ ý và không bị lực vật lý thông thường đẩy theo cách của Dynamic, còn `Static` dành cho vật thể đứng yên. Lựa chọn cụ thể phụ thuộc cách điều khiển đối tượng.

### 5.4. Va chạm vật lý và Trigger

**Trigger** (vùng kích hoạt) là collider có bật `Is Trigger`. Nó phát hiện vùng chồng lấn nhưng không tạo phản lực đẩy hai vật thể ra xa theo va chạm vật lý thông thường. Trigger phù hợp với đạn, vùng nhặt vật phẩm hoặc vùng gây sát thương.

| Cách tương tác | Cấu hình | Sự kiện C# thường dùng | Kết quả điển hình |
|---|---|---|---|
| Va chạm vật lý | Collider không bật `Is Trigger` | `OnCollisionEnter2D` | Vật thể có thể cản hoặc đẩy nhau |
| Vùng kích hoạt | Một collider bật `Is Trigger` | `OnTriggerEnter2D` | Ghi nhận đi vào vùng mà không cần phản lực |

Chọn một cách và dùng đúng callback tương ứng. Bật `Is Trigger` rồi chỉ viết `OnCollisionEnter2D` sẽ không xử lý sự kiện trigger như mong đợi.

### 5.5. Layer và điều kiện tương tác

**Layer** (lớp) giúp phân loại GameObject, chẳng hạn `Player`, `Enemy`, `PlayerBullet` và `Obstacle`. Ma trận va chạm 2D trong Project Settings cho phép quy định cặp lớp nào được tương tác vật lý. Đây là cách giảm những va chạm không cần thiết, ví dụ đạn của người chơi không cần tác động lên chính tàu người chơi.

Layer lọc đối tượng ở cấp hệ thống. Trong callback, script vẫn nên kiểm tra đối tượng cụ thể bằng tag, layer hoặc component trước khi áp dụng phản hồi.

## 6. Giải thích chi tiết

Khi collider của hai đối tượng giao nhau, Unity kiểm tra cấu hình vật lý và lớp tương tác. Nếu điều kiện phù hợp, nó gọi callback trên script liên quan. Callback `OnCollisionEnter2D(Collision2D collision)` nhận thông tin va chạm vật lý. Callback `OnTriggerEnter2D(Collider2D other)` nhận collider đi vào vùng trigger. Chữ `Enter` chỉ thời điểm bắt đầu tiếp xúc; các callback `Stay` và `Exit` tương ứng với lúc còn tiếp xúc và lúc rời vùng.

Đạn thường chỉ cần phản hồi một lần khi vừa chạm mục tiêu. Nếu callback dẫn tới hủy viên đạn, dùng `Destroy(gameObject)` để yêu cầu Unity hủy GameObject. Nếu muốn đạn lướt qua vật thể, script có thể bỏ qua nó; nếu muốn đạn biến mất khi trúng tường, cần thêm nhánh xử lý lớp tường. Điều đó minh họa rằng phát hiện và xử lý là hai quyết định riêng.

> [!TIP] Chọn hình phù hợp
> Bắt đầu bằng collider đơn giản, sau đó chỉnh kích thước khi quan sát trong Scene. Hãy ưu tiên cảm giác tương tác nhất quán thay vì cố mô phỏng từng pixel của hình ảnh.

> [!WARNING] Đúng callback
> Callback va chạm vật lý và callback trigger không thay thế cho nhau. Hãy kiểm tra `Is Trigger` trước khi chọn tên phương thức xử lý.

> [!NOTE] Di chuyển vật thể
> Khi vật thể được điều khiển bởi vật lý, cập nhật Rigidbody2D trong nhịp vật lý phù hợp như `FixedUpdate`. Trộn nhiều cách di chuyển không nhất quán có thể làm kết quả va chạm khó dự đoán.

Một số nguyên nhân khiến sự kiện không chạy: thiếu collider, không có Rigidbody2D phù hợp, hai layer bị tắt tương tác, callback đặt sai chữ ký hoặc collider đang là trigger nhưng mã lại chờ va chạm vật lý. Hãy kiểm tra lần lượt cấu hình trên Inspector, lớp, rồi mã callback. Đừng suy luận chỉ từ hình ảnh hiển thị.

## 7. Ví dụ minh họa

Giả sử viên đạn của tàu chạm một thiên thạch. Ta muốn viên đạn biến mất, còn thiên thạch được xử lý tiếp bởi logic khác.

1. Trên prefab đạn, thêm `CircleCollider2D` và bật `Is Trigger`. Lý do: đạn cần phát hiện vùng mục tiêu mà không đẩy thiên thạch.
2. Thêm `Rigidbody2D` vào đạn, chọn kiểu phù hợp với cách đạn được di chuyển. Nếu đang dùng trigger, đặt trọng tâm vào cấu hình collider và layer tương tác.
3. Tạo script `ProjectileCollision.cs` và gắn vào prefab đạn:

```csharp
using UnityEngine;

public class ProjectileCollision : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Enemy"))
        {
            Destroy(gameObject);
        }
    }
}
```

4. Đặt tag `Enemy` cho thiên thạch hoặc đối tượng mục tiêu. Khi callback được gọi, `other` là collider vừa đi vào vùng đạn. `CompareTag` kiểm tra đúng loại mục tiêu trước khi hủy đạn.
5. Chạy thử trong Scene. Nếu không có phản hồi, kiểm tra tag, `Is Trigger`, Rigidbody2D và ma trận layer. Nếu đạn cần gây sát thương, hãy gọi logic nhận sát thương của mục tiêu trước khi hủy đạn; không nên giả định mọi vật thể đều có cùng hành vi.

## 8. Thực hành

Tạo một prefab đạn có thể nhận ra khi đi vào vùng collider của mục tiêu. Khi chạm mục tiêu, đạn biến mất; khi đi qua vật thể không phải mục tiêu, đạn tiếp tục tồn tại.

- [ ] Thêm Collider2D vào đạn và bật `Is Trigger`.
- [ ] Đảm bảo cấu hình Rigidbody2D và layer cho phép trigger được phát hiện.
- [ ] Gắn tag `Enemy` vào mục tiêu thử nghiệm.
- [ ] Viết callback `OnTriggerEnter2D` và chỉ hủy đạn khi tag khớp.
- [ ] Thử chạm mục tiêu và một vật thể khác để kiểm tra cả hai nhánh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Gắn `CircleCollider2D` cùng `Rigidbody2D` vào đạn, bật `Is Trigger`, rồi thêm script có `OnTriggerEnter2D(Collider2D other)`. Trong callback, kiểm tra `other.CompareTag("Enemy")`; chỉ khi đúng thì gọi `Destroy(gameObject)`. Gán tag cho mục tiêu và xác nhận layer của hai đối tượng được phép tương tác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hình ảnh với collider** — hình ảnh chỉ là phần nhìn; kiểm tra đường viền collider trong Scene để biết vùng Unity thực sự xét.
- **Nhầm trigger với va chạm vật lý** — trigger báo vùng chồng lấn, còn va chạm vật lý có thể tạo phản lực; chọn callback tương ứng với `Is Trigger`.
- **Nhầm phát hiện với phản hồi** — Unity báo sự kiện, còn script phải quyết định hủy, bỏ qua hoặc cập nhật đối tượng.
- **Nhầm tag với layer** — tag nhận diện loại đối tượng trong mã; layer phân nhóm và có thể lọc tương tác vật lý.

## 10. Giải thích bằng lời của bạn

1. Collider2D giúp Unity biết điều gì về một GameObject?
2. Rigidbody2D có vai trò gì trong tương tác vật lý 2D?
3. Vì sao đạn thường phù hợp với Trigger?
4. Khi một callback không chạy, bạn sẽ kiểm tra những cấu hình nào trước?

## 11. Câu hỏi ôn tập

### Câu 1

Component nào xác định vùng hình học dùng để kiểm tra giao nhau trong Unity 2D?

A. `SpriteRenderer`  
B. `Collider2D`  
C. `AudioSource`  
D. `Canvas`  

**Đáp án:** B. **Giải thích:** Collider2D mô tả vùng va chạm; SpriteRenderer hiển thị hình ảnh, AudioSource phát âm thanh và Canvas tổ chức giao diện.

### Câu 2

Vì sao một viên đạn thường được cấu hình làm Trigger?

A. Để tự động tăng tốc khi gần mục tiêu  
B. Để bỏ qua mọi kiểm tra layer  
C. Để phát hiện vùng chạm mà không cần phản lực đẩy vật thể  
D. Để thay thế hoàn toàn Rigidbody2D trong mọi cấu hình  

**Đáp án:** C. **Giải thích:** Trigger ghi nhận vùng chồng lấn mà không tạo phản lực thông thường; nó không tăng tốc hay bỏ qua layer.

### Câu 3

Cặp callback nào tương ứng với va chạm vật lý và vùng Trigger?

A. `OnCollisionEnter2D` và `OnTriggerEnter2D`  
B. `Start` và `Update`  
C. `OnEnable` và `OnDisable`  
D. `Awake` và `LateUpdate`  

**Đáp án:** A. **Giải thích:** Hai callback đầu lần lượt nhận sự kiện va chạm vật lý và trigger; các cặp còn lại là vòng đời hoặc cập nhật script.

### Câu 4

Cách nào phù hợp để ngăn đạn người chơi tương tác với chính tàu người chơi ở cấp cấu hình vật lý?

A. Đổi tên sprite của tàu  
B. Xóa Rigidbody2D khỏi mọi đối tượng  
C. Chỉ đổi màu collider của đạn  
D. Dùng Layer và điều chỉnh ma trận va chạm 2D  

**Đáp án:** D. **Giải thích:** Layer và ma trận va chạm lọc cặp lớp được phép tương tác; tên, màu không ảnh hưởng vật lý.

### Câu 5

Chọn nhiều cách kiểm tra hợp lý khi callback va chạm không chạy. (chọn nhiều)

A. Xác nhận collider tồn tại trên các đối tượng cần tương tác  
B. Kiểm tra callback có đúng loại trigger hoặc collision không  
C. Kiểm tra Rigidbody2D và cấu hình layer tương tác  
D. Đổi tên file ảnh để Unity gọi callback lại  

**Đáp án:** A, B, C. **Giải thích:** Collider, callback phù hợp, Rigidbody2D và layer đều ảnh hưởng phát hiện sự kiện; đổi tên ảnh không sửa cấu hình vật lý.

### Câu 6

Đúng hay sai: Bật `Is Trigger` nhưng chỉ triển khai `OnCollisionEnter2D` là đủ để xử lý sự kiện trigger.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trigger cần callback như `OnTriggerEnter2D`; `OnCollisionEnter2D` dành cho sự kiện va chạm vật lý.

### Câu 7

Tự luận ngắn: Mô tả luồng xử lý khi đạn đi vào vùng trigger của mục tiêu trong game bắn phi thuyền.

**Đáp án:** Unity phát hiện collider đạn và collider mục tiêu chồng lấn, rồi gọi `OnTriggerEnter2D`. Script kiểm tra mục tiêu có đúng loại cần xử lý hay không, sau đó thực hiện phản hồi như gọi logic sát thương và hủy viên đạn.

## 12. Tóm tắt kiến thức

- Hệ thống va chạm gồm phát hiện tương tác và xử lý phản hồi gameplay.
- Collider2D định nghĩa vùng xét giao nhau; Rigidbody2D giúp đối tượng tham gia vật lý 2D.
- Va chạm vật lý thường dùng `OnCollisionEnter2D`; Trigger thường dùng `OnTriggerEnter2D`.
- Layer lọc cặp đối tượng có thể tương tác; tag giúp script nhận diện mục tiêu.
- Khi sự kiện không chạy, kiểm tra collider, Rigidbody2D, `Is Trigger`, layer và chữ ký callback.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Làm game bắn phi thuyền 2D bằng Unity và C#.
- Unity 2D Physics: Collider 2D, Rigidbody 2D, Trigger Events.

## 14. Bài học tiếp theo

Tiếp tục với [Nhận điều khiển người chơi và thực hiện hành động trong game](./02-nhan-dieu-khien-nguoi-choi-va-thuc-hien-hanh-dong.md) để kết nối tương tác vật lý với thao tác của người chơi.
