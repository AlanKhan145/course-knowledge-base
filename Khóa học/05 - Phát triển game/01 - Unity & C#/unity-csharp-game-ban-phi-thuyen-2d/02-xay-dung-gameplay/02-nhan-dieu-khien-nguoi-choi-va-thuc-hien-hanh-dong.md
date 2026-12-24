---
id: "star-shooter--06"
title: "Nhận điều khiển người chơi và thực hiện hành động trong game"
description: "Bạn sẽ nối đầu vào bàn phím với chuyển động phi thuyền, thao tác bắn và các hành động gameplay bằng C#."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "player-input", "gameplay"]
objectives:
  - "Giải thích luồng từ đầu vào của người chơi đến hành động trong game."
  - "So sánh cách đọc đầu vào liên tục và đầu vào chỉ kích hoạt một lần."
  - "Vận dụng C# để di chuyển phi thuyền và yêu cầu bắn đạn."
  - "Liệt kê cách kiểm tra cấu hình và giới hạn của điều khiển."
prerequisites:
  - "Bài trước: Phát hiện và xử lý va chạm giữa tàu, đạn và vật thể"
assessment: true
---

# Nhận điều khiển người chơi và thực hiện hành động trong game

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối phím người chơi nhấn với chuyển động, bắn đạn và các hành động gameplay. Tách việc đọc đầu vào khỏi việc thực thi hành động giúp điều khiển dễ hiểu, dễ sửa và ít lỗi hơn.

## 1. Tổng quan

Trong game bắn phi thuyền, người chơi cần điều khiển nhân vật, bắn đạn và kích hoạt những hành động phù hợp với tình huống. Unity không tự biết phím nào mang ý nghĩa “đi lên” hay “bắn”; mã C# phải đọc đầu vào rồi chuyển nó thành hành vi. Bài này nằm sau phần va chạm: ta đã biết đạn và vật thể tương tác ra sao, giờ sẽ tạo ra chuyển động và yêu cầu bắn từ phía người chơi. Những hệ thống rộng hơn như vòng lặp chiến đấu, sinh địch, điểm số và trạng thái chơi sẽ được tổ chức ở các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích luồng từ đầu vào của người chơi đến hành động trong game.
- [ ] So sánh cách đọc đầu vào liên tục và đầu vào chỉ kích hoạt một lần.
- [ ] Vận dụng C# để di chuyển phi thuyền và yêu cầu bắn đạn.
- [ ] Liệt kê cách kiểm tra cấu hình và giới hạn của điều khiển.

## 3. Kiến thức cần chuẩn bị

Đọc [Phát hiện và xử lý va chạm giữa tàu, đạn và vật thể](./01-phat-hien-va-xu-ly-va-cham-giua-tau-dan-va-vat-the.md). Hai ý cần nhớ: collider mô tả vùng va chạm, còn Rigidbody2D và các quy tắc vật lý quyết định cách vật thể chuyển động hoặc tương tác. Trong bài này, đầu vào điều khiển phi thuyền; va chạm vẫn do hệ thống đã thiết lập trước đó xử lý.

## 4. Thử đoán trước

1. Vì sao giữ phím di chuyển và nhấn phím bắn thường cần cách đọc đầu vào khác nhau?
2. Nếu đạn được tạo ở vị trí giữa màn hình thay vì đầu nòng tàu, phần nào của cấu hình nên được kiểm tra?
3. Điều gì xảy ra nếu mỗi khung hình giữ phím bắn lại tạo một viên đạn?

## 5. Kiến thức cốt lõi

### 5.1. Từ đầu vào đến hành động

**Input** (đầu vào) là tín hiệu người chơi gửi qua bàn phím, tay cầm hoặc thiết bị khác. **Player control** (điều khiển người chơi) là phần mã chuyển tín hiệu đó thành hành động trong game. Hãy hình dung luồng như sau:

```mermaid
flowchart LR
    A["Người chơi nhấn phím"] --> B["Đọc đầu vào"]
    B --> C["Tính hướng hoặc yêu cầu hành động"]
    C --> D["Di chuyển phi thuyền"]
    C --> E["Tạo yêu cầu bắn"]
    E --> F["Đạn bay và va chạm"]
```

Luồng này có thể chia thành ba ý: đọc đầu vào, diễn giải ý nghĩa, rồi thực hiện hành động. Khi tàu không di chuyển, ta có thể kiểm tra phím và cấu hình trước khi nghi ngờ vật lý. Khi tàu di chuyển đúng nhưng đạn không xuất hiện, ta kiểm tra riêng phần bắn.

### 5.2. Di chuyển nhân vật

Đầu vào di chuyển thường được đọc liên tục khi người chơi đang giữ phím. Trong Unity, `Input.GetAxisRaw("Horizontal")` và `Input.GetAxisRaw("Vertical")` trả về giá trị hướng theo trục ngang và dọc của Input Manager kiểu cũ. Với bàn phím, các giá trị thường là -1, 0 hoặc 1. Ghép hai trục thành vector rồi chuẩn hóa để đi chéo không nhanh hơn đi thẳng.

**Movement** (chuyển động) cần có tốc độ và cách áp dụng vị trí. Có thể dùng `Rigidbody2D` để di chuyển trong nhịp vật lý, hoặc cập nhật vị trí trực tiếp nếu thiết kế không cần tương tác vật lý. Với phi thuyền có va chạm, điều khiển Rigidbody2D thường giúp hành vi nhất quán với collider.

### 5.3. Bắn đạn

Bắn thường là thao tác theo lần nhấn, không phải trạng thái giữ liên tục. `Input.GetKeyDown` chỉ đúng ở khung hình người chơi vừa nhấn phím. Khi nhận tín hiệu, mã gọi một phương thức bắn hoặc yêu cầu một hệ thống khác tạo đạn.

Đạn nên xuất hiện tại một điểm đặt trước ở đầu tàu, thường là một Transform con như `firePoint`. Prefab đạn chứa các thành phần cần thiết, chẳng hạn hình ảnh, collider và script bay. Tốc độ bắn, giới hạn đạn hoặc hiệu ứng bắn có thể mở rộng sau; ở đây trọng tâm là đường đi từ thao tác đến hành động.

### 5.4. Điều khiển các hành động khác

Cùng một mẫu có thể dùng cho hành động khác: nhấn phím tạo khiên, tương tác hoặc dùng kỹ năng. Không nên để một đoạn mã dài xử lý mọi thứ. Hãy đặt tên phương thức theo hành động, chẳng hạn `MoveShip` và `Fire`, để có thể thêm điều kiện hoặc thay đổi cách thực hiện mà không làm rối phần đọc đầu vào.

## 6. Giải thích chi tiết

Unity cập nhật trò chơi theo các nhịp khác nhau. `Update` chạy theo khung hình và phù hợp để đọc đầu vào bàn phím kiểu cũ. `FixedUpdate` chạy theo nhịp vật lý và thường là nơi áp dụng vận tốc hoặc thao tác Rigidbody2D. Vì vậy có thể đọc phím trong `Update`, lưu hướng mong muốn, rồi dùng hướng đó khi xử lý chuyển động vật lý. Đối với một ví dụ nhập môn, dùng `transform.position` trong `Update` dễ thấy kết quả, nhưng không nên xem đó là giải pháp phù hợp cho mọi vật thể vật lý.

Phân biệt “đang giữ” với “vừa nhấn” là cốt lõi. Trục di chuyển biểu diễn trạng thái đang giữ phím; nếu phím đứng yên, giá trị trở về 0. Phím bắn thường chỉ cần tạo một hành động ở thời điểm nhấn. Nếu dùng kiểm tra giữ phím cho thao tác bắn, mã có thể yêu cầu bắn liên tục mỗi khung hình. Một cơ chế thời gian hồi chiêu sẽ xử lý tốc độ bắn về sau, nhưng vẫn cần đầu vào đúng.

> [!TIP] Mẹo
> Tách mỗi hành động thành phương thức có tên rõ nghĩa. Khi kiểm tra, log hoặc đặt breakpoint ở đúng phương thức sẽ giúp xác định lỗi nằm ở đầu vào hay ở phần thực thi.

Prefab và điểm bắn phải được gán trong Inspector nếu script dựa vào chúng. Kiểm tra tham chiếu rỗng trước khi tạo đạn giúp lỗi dễ nhận biết. Phạm vi di chuyển cũng cần được giới hạn: nếu không, người chơi có thể bay khỏi vùng chơi. Có thể giới hạn vị trí bằng biên màn hình hoặc collider, tùy cách thiết kế màn chơi.

> [!WARNING] Cảnh báo
> `Input.GetAxisRaw` và `Input.GetKeyDown` thuộc Input Manager kiểu cũ. Nếu dự án chọn Input System Package mới, cần cấu hình action map và đọc action tương ứng; không trộn hai hệ thống mà chưa bật cấu hình phù hợp trong Player Settings.

Phím cụ thể là quyết định thiết kế, không phải quy tắc cố định. Ví dụ có thể dùng WASD hoặc phím mũi tên để di chuyển và Space để bắn. Cần bảo đảm người chơi biết cách điều khiển và có thể đổi phím nếu trò chơi cần hỗ trợ nhiều kiểu thiết bị. Đầu vào cũng không nên tự quyết định kết quả va chạm: nó yêu cầu hành động, còn collider và logic gameplay xử lý hệ quả.

## 7. Ví dụ minh họa

Giả sử phi thuyền dùng WASD hoặc phím mũi tên để di chuyển, Space để bắn. Có một Rigidbody2D trên tàu và một Transform con tên `firePoint`. Prefab đạn đã có script tự bay theo hướng lên trên.

1. Tạo script `PlayerController` và gắn vào phi thuyền. Khai báo Rigidbody2D, điểm bắn, prefab đạn và tốc độ di chuyển.
2. Trong `Update`, đọc hai trục. Chuẩn hóa hướng để di chuyển chéo không bị lợi thế tốc độ.
3. Trong `FixedUpdate`, chuyển hướng thành vận tốc. Vận tốc bằng hướng nhân tốc độ; nếu hướng bằng 0 thì tàu dừng.
4. Khi `GetKeyDown` nhận Space, gọi `Fire`. Phương thức tạo prefab tại vị trí và góc quay của `firePoint`.
5. Chạy thử, kiểm tra tàu có di chuyển, đạn xuất hiện đúng đầu tàu và các collider vẫn hoạt động.

Ví dụ script sau dùng API Unity kiểu cũ và Rigidbody2D:

```csharp
using UnityEngine;

public class PlayerController : MonoBehaviour
{
    [SerializeField] private Rigidbody2D body;
    [SerializeField] private Transform firePoint;
    [SerializeField] private GameObject bulletPrefab;
    [SerializeField] private float moveSpeed = 5f;

    private Vector2 moveInput;

    private void Update()
    {
        moveInput = new Vector2(
            Input.GetAxisRaw("Horizontal"),
            Input.GetAxisRaw("Vertical")
        ).normalized;

        if (Input.GetKeyDown(KeyCode.Space))
            Fire();
    }

    private void FixedUpdate()
    {
        body.velocity = moveInput * moveSpeed;
    }

    private void Fire()
    {
        Instantiate(bulletPrefab, firePoint.position, firePoint.rotation);
    }
}
```

Gán đủ ba tham chiếu trong Inspector trước khi chạy. Nếu phiên bản Unity của dự án dùng tên API vận tốc mới hơn, hãy dùng thuộc tính tương ứng theo tài liệu phiên bản đó; ý tưởng vẫn là áp dụng vận tốc trong nhịp vật lý. Tốc độ `5f` chỉ là giá trị khởi đầu minh họa, cần điều chỉnh theo kích thước màn chơi và cảm giác điều khiển.

## 8. Thực hành

Tạo điều khiển cho phi thuyền bằng bàn phím. Cho phép di chuyển ngang và dọc, đồng thời yêu cầu bắn một prefab đạn tại điểm đặt ở mũi tàu khi nhấn Space.

- [ ] Tạo điểm bắn con trên phi thuyền và đặt tại mũi tàu.
- [ ] Gán Rigidbody2D, prefab đạn và điểm bắn vào script.
- [ ] Đọc đầu vào di chuyển liên tục; chuẩn hóa vector hướng.
- [ ] Chỉ gọi hành động bắn khi vừa nhấn phím.
- [ ] Chạy thử, ghi lại một lỗi gặp phải và cách kiểm tra để tìm nguyên nhân.
- [ ] Xác nhận tàu không trôi khi không nhấn phím và đạn xuất phát đúng điểm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng cấu trúc `PlayerController` trong phần ví dụ. Gắn Rigidbody2D vào phi thuyền, tạo Transform con làm điểm bắn, rồi kéo các tham chiếu vào Inspector. Đặt prefab đạn có collider và hành vi bay lên. Nếu không thấy tàu di chuyển, kiểm tra tên trục Input Manager và tham chiếu Rigidbody2D. Nếu không thấy đạn, kiểm tra phím Space, prefab và điểm bắn; xem Console để tìm lỗi tham chiếu rỗng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đầu vào giữ phím với đầu vào vừa nhấn** — trục di chuyển phù hợp khi giữ, còn bắn một phát thường dùng sự kiện vừa nhấn.
- **Nhầm vị trí phi thuyền với điểm bắn** — đặt đạn ở gốc tàu có thể khiến nó xuất hiện giữa thân; dùng Transform riêng ở mũi.
- **Nhầm đọc đầu vào với thực thi hành động** — đọc phím chỉ cho biết ý định; phương thức hành động mới di chuyển hoặc tạo đạn.
- **Nhầm lỗi script với lỗi cấu hình** — tham chiếu chưa gán trong Inspector hoặc Input System chưa bật cũng có thể làm điều khiển thất bại.

## 10. Giải thích bằng lời của bạn

1. Mô tả đường đi từ lúc người chơi nhấn phím đến lúc tàu thực hiện hành động.
2. Vì sao di chuyển và bắn thường dùng cách đọc đầu vào khác nhau?
3. Nêu vai trò của điểm bắn và prefab đạn.
4. Nếu tàu không di chuyển, bạn sẽ kiểm tra những gì trước?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Unity với Input Manager kiểu cũ, cách đọc nào phù hợp để biết người chơi vừa nhấn phím bắn?

A. `Input.GetKeyDown`  
B. `Input.GetAxisRaw`  
C. `Transform.position`  
D. `Rigidbody2D.velocity`  

**Đáp án:** A. **Giải thích:** `GetKeyDown` nhận lần nhấn ở khung hình bắt đầu; trục thường dùng để đọc hướng liên tục, còn hai lựa chọn cuối không đọc đầu vào.

### Câu 2

Vì sao nên chuẩn hóa vector hướng khi cho phi thuyền di chuyển theo hai trục?

A. Để đạn tự tăng tốc khi tàu rẽ.  
B. Để giữ độ dài hướng nhất quán khi di chuyển chéo.  
C. Để collider bỏ qua va chạm ở góc màn hình.  
D. Để Unity tự đổi Input System sang kiểu mới.  

**Đáp án:** B. **Giải thích:** Khi cộng hai thành phần hướng, vector chéo có độ dài lớn hơn hướng đơn; chuẩn hóa giúp tốc độ không tăng chỉ vì đi chéo.

### Câu 3

Đâu là vai trò đúng của `firePoint` trong hệ thống bắn?

A. Đọc liên tục trục ngang và dọc.  
B. Giới hạn mọi vật thể ở giữa màn chơi.  
C. Xác định vị trí và hướng tạo đạn.  
D. Phát hiện người chơi vừa nhấn Space.  

**Đáp án:** C. **Giải thích:** Điểm bắn là mốc đặt đạn; phát hiện phím thuộc phần đọc đầu vào.

### Câu 4

Chọn các nhận định đúng về điều khiển người chơi (chọn nhiều).

A. Đầu vào có thể yêu cầu một hành động gameplay.  
B. Va chạm được giải quyết chỉ bằng cách đọc phím.  
C. Có thể tách hành động thành các phương thức có tên rõ nghĩa.  
D. Mọi hành động đều phải kích hoạt ở mỗi khung hình.  

**Đáp án:** A, C. **Giải thích:** Đầu vào khởi phát hành vi và phương thức riêng giúp mã rõ hơn; va chạm cần logic collider/vật lý, còn thao tác như bắn thường không lặp ở mọi khung hình.

### Câu 5

Đúng hay sai: `Input.GetAxisRaw` và `Input.GetKeyDown` đọc đầu vào trực tiếp từ Input System Package mới mà không cần cấu hình tương thích.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai API này thuộc Input Manager kiểu cũ; dự án dùng Input System Package mới cần cấu hình và đọc action phù hợp.

### Câu 6

Vì sao tách phần đọc phím khỏi phương thức thực hiện hành động có thể giúp tìm lỗi nhanh hơn?

**Đáp án:** Việc tách riêng cho phép kiểm tra xem tín hiệu đầu vào có được nhận hay không trước khi kiểm tra phần di chuyển hoặc tạo đạn. Nhờ đó có thể khoanh vùng lỗi ở cấu hình phím, tham chiếu Inspector hoặc logic hành động.

## 12. Tóm tắt kiến thức

- Đầu vào của người chơi được đọc, diễn giải rồi chuyển thành hành động trong game.
- Di chuyển thường phản hồi trạng thái giữ phím; bắn một phát thường phản hồi lúc vừa nhấn.
- Chuẩn hóa hướng giúp chuyển động chéo không nhanh hơn chuyển động theo một trục.
- Điểm bắn xác định vị trí tạo đạn; prefab gom các thành phần cần cho đạn.
- Input Manager kiểu cũ và Input System Package mới cần cấu hình tương ứng.

## 13. Tài liệu tham khảo

- Làm game bắn phi thuyền 2D bằng Unity và C#
- Unity Input Manager
- Unity Rigidbody2D
- Unity Instantiate

## 14. Bài học tiếp theo

Tiếp tục với [Thiết kế vòng lặp chiến đấu và sinh kẻ địch](./03-thiet-ke-vong-lap-chien-dau-va-sinh-ke-dich.md) để đưa hành động của người chơi vào nhịp chiến đấu có kẻ địch xuất hiện.
