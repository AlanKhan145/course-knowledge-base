---
id: "star-shooter--09"
title: "Tổ chức trạng thái chơi, điểm số và giao diện"
description: "Thiết kế luồng trạng thái chơi, quản lý điểm và máu, rồi cập nhật giao diện rõ ràng bằng sự kiện."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "gameplay", "giao-dien"]
objectives:
  - "Giải thích vai trò của trạng thái bắt đầu, đang chơi, tạm dừng, thắng và thua."
  - "So sánh cách cập nhật giao diện bằng sự kiện với cách đọc dữ liệu trực tiếp."
  - "Vận dụng một nơi quản lý trạng thái, điểm và máu để cập nhật giao diện."
  - "Liệt kê các bước tạo nút chơi lại và kiểm tra chuyển trạng thái."
prerequisites:
  - "Bài trước: Power-up và ý tưởng mở rộng cơ chế gameplay"
assessment: true
---

# Tổ chức trạng thái chơi, điểm số và giao diện
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các sự kiện gameplay thành một vòng chơi có điểm bắt đầu, kết thúc và phản hồi rõ ràng. Khi điểm, máu và trạng thái có chủ sở hữu xác định, giao diện dễ cập nhật và ít lệch khỏi logic.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở các phần trước, tàu di chuyển, bắn đạn, va chạm với vật thể và có thể nhận vật phẩm như Triple Shot, Laser hoặc Shield. Những cơ chế ấy cần một khung điều phối: khi nào được chơi, khi nào dừng, và điều kiện nào kết thúc ván. Bài này đưa trạng thái, điểm số, máu và giao diện vào cùng một luồng có thể kiểm tra. Đây là bước khép lại phần xây dựng gameplay trước khi chuyển sang ôn tập và hoàn thiện dự án.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của trạng thái bắt đầu, đang chơi, tạm dừng, thắng và thua.
- [ ] So sánh cách cập nhật giao diện bằng sự kiện với cách đọc dữ liệu trực tiếp.
- [ ] Vận dụng một nơi quản lý trạng thái, điểm và máu để cập nhật giao diện.
- [ ] Liệt kê các bước tạo nút chơi lại và kiểm tra chuyển trạng thái.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Power-up và ý tưởng mở rộng cơ chế gameplay](./04-power-up-va-y-tuong-mo-rong-co-che-gameplay.md). Cần nhớ va chạm có thể làm tàu mất máu hoặc kẻ địch bị phá hủy; hành động bắn và vật phẩm cũng có thể làm thay đổi tình hình trận đấu.

Một **state** (trạng thái) mô tả chế độ hoạt động hiện tại. **UI** (giao diện người dùng) là phần hiển thị như chữ điểm, biểu tượng máu và nút điều khiển. UI trình bày dữ liệu, không nên tự quyết định luật thắng thua.

## 4. Thử đoán trước

1. Khi ván đang tạm dừng, hệ thống nào cần ngăn người chơi tiếp tục bắn?
2. Nếu điểm thay đổi nhưng chữ trên màn hình không đổi, hai phần nào có thể chưa được nối?
3. Vì sao nút chơi lại nên gọi một thao tác có tên rõ ràng thay vì tự sửa nhiều biến ở các script?

## 5. Kiến thức cốt lõi

### 5.1. Vòng đời của một ván chơi

Một **game state** (trạng thái chơi) là giá trị đại diện cho giai đoạn hiện tại. Có thể dùng năm trạng thái: bắt đầu, đang chơi, tạm dừng, thắng và thua. Bắt đầu chờ người chơi sẵn sàng; đang chơi cho phép gameplay tiến triển; tạm dừng giữ nguyên ván; thắng hoặc thua khóa hành động và trình bày kết quả.

Chỉ cho phép chuyển trạng thái hợp lệ. Bắt đầu có thể chuyển sang đang chơi; đang chơi có thể tạm dừng hoặc kết thúc; tạm dừng có thể tiếp tục; màn kết quả có thể chơi lại để trở về bắt đầu.

```mermaid
flowchart TD
    A["Bắt đầu"] --> B["Đang chơi"]
    B --> C["Tạm dừng"]
    C --> B
    B --> D["Thắng"]
    B --> E["Thua"]
    D --> A
    E --> A
```

Đây là một thiết kế mẫu. Điều kiện thắng có thể là tiêu diệt mục tiêu cuối; điều kiện thua có thể là máu về không hoặc tàu bị va chạm nguy hiểm.

### 5.2. Một nơi sở hữu dữ liệu trận đấu

Một **game manager** (bộ quản lý trận đấu) có thể sở hữu trạng thái, điểm và máu hiện tại. Những script khác gửi yêu cầu hoặc báo sự kiện: kẻ địch bị hạ, tàu nhận sát thương, người chơi bấm tạm dừng. Bộ quản lý xác thực thay đổi, cập nhật dữ liệu và thông báo cho UI.

Ví dụ, kẻ địch bị phá hủy không nên tự tìm chữ điểm rồi sửa nội dung. Nó báo mục tiêu đã bị hạ; hệ thống luật cộng điểm và phát tín hiệu cập nhật. Cách này tránh việc nhiều script cùng sửa một con số.

### 5.3. Chọn cách đồng bộ UI

| Cách làm | Ưu điểm | Giới hạn |
|---|---|---|
| UI đọc dữ liệu trực tiếp mỗi khung hình | Dễ hình dung khi thử nghiệm nhỏ | Tốn công kiểm tra liên tục và dễ rải tham chiếu |
| Cập nhật UI khi dữ liệu đổi | Chỉ xử lý khi có thay đổi, luồng rõ | Cần đăng ký và hủy đăng ký sự kiện đúng lúc |
| Mỗi script tự sửa UI | Nhanh cho bản thử rất nhỏ | Phụ thuộc chéo, sửa giao diện dễ làm hỏng gameplay |

Một **event** (sự kiện) là thông báo rằng điều gì đó đã xảy ra, chẳng hạn điểm hoặc máu đổi. UI đăng ký lắng nghe; bộ quản lý phát thông báo. Cần bảo đảm UI nhận giá trị ban đầu khi mở, không chỉ nhận thay đổi về sau.

### 5.4. Điểm, máu và thông báo

Điểm thường tăng khi hoàn thành hành động có giá trị, như hạ kẻ địch. Máu giảm khi tàu bị trúng đòn; khi chạm ngưỡng kết thúc, trạng thái đổi sang thua. UI nên biểu đạt dữ liệu nhất quán: điểm là số, máu có thể là số hoặc biểu tượng, còn tạm dừng và kết quả là thông báo có thời điểm xuất hiện rõ.

**data flow** (luồng dữ liệu) nên đi từ sự kiện gameplay đến nơi sở hữu dữ liệu, rồi đến UI. UI không nên lưu luật tính điểm. Nhờ vậy có thể thay chữ số bằng thanh máu hoặc biểu tượng mà không viết lại logic va chạm.

### 5.5. Chặn hành động sai trạng thái

Khi không ở trạng thái đang chơi, tàu không nên di chuyển, bắn hoặc nhận sát thương như lúc chơi. Có thể kiểm tra trạng thái ở đầu các hành động quan trọng hoặc dùng một điểm điều phối để bật, tắt hệ thống. Tạm dừng thường dừng thời gian gameplay; giao diện tạm dừng vẫn cần nhận thao tác để tiếp tục.

## 6. Giải thích chi tiết

Trạng thái hữu ích vì một biến boolean đơn lẻ như `isPaused` không diễn tả đủ mọi tình huống. Nếu thêm `isPlaying`, `isGameOver` và `hasWon`, có thể vô tình tạo tổ hợp mâu thuẫn, chẳng hạn vừa tạm dừng vừa đang ở màn thua. Một kiểu trạng thái liệt kê giúp mỗi thời điểm có một giá trị chính.

Trong Unity, có thể khai báo `enum` cho trạng thái và một `MonoBehaviour` quản lý nó. Mẫu rút gọn dưới đây minh họa điểm, máu và sự kiện; tham chiếu UI được nối trong Inspector. Dự án thực tế cần bổ sung xử lý trạng thái và đăng ký sự kiện ở các thành phần UI.

```csharp
using System;
using UnityEngine;

public enum PlayState { Start, Playing, Paused, Won, Lost }

public class GameManager : MonoBehaviour
{
    public event Action<int> ScoreChanged;
    public event Action<int> HealthChanged;
    public event Action<PlayState> StateChanged;
    public PlayState State { get; private set; } = PlayState.Start;
    public int Score { get; private set; }
    public int Health { get; private set; } = 3;

    public void AddScore(int amount)
    {
        if (State != PlayState.Playing || amount <= 0) return;
        Score += amount;
        ScoreChanged?.Invoke(Score);
    }

    public void TakeDamage()
    {
        if (State != PlayState.Playing) return;
        Health = Mathf.Max(0, Health - 1);
        HealthChanged?.Invoke(Health);
        if (Health == 0) SetState(PlayState.Lost);
    }

    public void SetState(PlayState next)
    {
        State = next;
        StateChanged?.Invoke(State);
    }
}
```

Đây là khung minh họa, chưa kiểm tra mọi chuyển trạng thái và chưa có nút UI. Luật chuyển trạng thái nên tập trung một nơi để tránh gọi `SetState` tùy tiện. Nếu dùng sự kiện C#, thành phần UI phải gỡ đăng ký khi bị hủy để tránh giữ tham chiếu cũ hoặc nhận thông báo lặp.

> [!TIP] Khởi tạo giao diện
> Khi UI xuất hiện, hãy lấy điểm, máu và trạng thái hiện tại để vẽ lần đầu. Sau đó UI mới dựa vào sự kiện để cập nhật thay đổi tiếp theo.

> [!WARNING] Tạm dừng thời gian
> Đặt `Time.timeScale` về 0 sẽ dừng nhiều xử lý dựa trên thời gian game. Bộ đếm thời gian hoặc animation muốn tiếp tục chạy cần cơ chế phù hợp; khi tiếp tục chơi phải khôi phục giá trị thời gian.

Nút chơi lại thường tải lại scene hoặc đặt lại dữ liệu trong scene. Tải lại scene đơn giản nhưng cần chú ý đối tượng sống qua scene và sự kiện tĩnh. Đặt lại tại chỗ linh hoạt hơn nhưng phải khôi phục vị trí tàu, máu, điểm, kẻ địch, đạn, vật phẩm và trạng thái. Chọn một cách nhất quán.

## 7. Ví dụ minh họa

Giả sử tàu có ba đơn vị máu, người chơi nhận điểm khi phá hủy kẻ địch và có thể tạm dừng bằng nút. Hãy nối ván chơi như sau:

1. Khi scene mở, bộ quản lý ở trạng thái bắt đầu, điểm bằng không và máu ở giá trị khởi tạo. UI đọc ba giá trị này để hiện màn hình chờ.
2. Khi người chơi bấm Chơi, bộ quản lý chuyển sang đang chơi và phát sự kiện trạng thái. UI ẩn màn hình chờ; script điều khiển cho phép di chuyển và bắn.
3. Khi kẻ địch bị phá hủy, script kẻ địch báo sự kiện gameplay. Bộ quản lý cộng điểm rồi phát `ScoreChanged`; UI định dạng và hiển thị con số mới.
4. Khi tàu va chạm, bộ quản lý trừ máu và phát `HealthChanged`. Nếu máu về không, trạng thái thành thua, hành động chơi bị khóa và UI hiện thông báo kết thúc.
5. Khi bấm Chơi lại, tải lại scene hoặc reset dữ liệu theo thiết kế. Kiểm tra điểm và máu trở về khởi tạo, màn hình chờ hiện lại và tàu có thể bắt đầu ván mới.

Mỗi thành phần có một trách nhiệm: va chạm phát hiện sự kiện, bộ quản lý áp dụng luật, UI trình bày kết quả. Khi đổi cách hiển thị máu, không cần sửa logic va chạm.

## 8. Thực hành

Tạo một HUD có điểm, máu, nút tạm dừng, thông báo kết thúc và nút chơi lại. Dùng trạng thái bắt đầu, đang chơi, tạm dừng, thắng và thua. Có thể chọn điều kiện thắng là hoàn thành mục tiêu do bạn tự đặt trong scene.

- [ ] Khai báo một kiểu trạng thái và chỉ rõ chuyển trạng thái hợp lệ.
- [ ] Đặt điểm và máu hiện tại trong một thành phần quản lý.
- [ ] Làm cho UI hiển thị dữ liệu ban đầu và cập nhật khi dữ liệu đổi.
- [ ] Chặn di chuyển, bắn và nhận sát thương khi ván không ở trạng thái đang chơi.
- [ ] Nối nút Chơi, Tạm dừng, Tiếp tục và Chơi lại.
- [ ] Chạy thử luồng bắt đầu, tạm dừng, tiếp tục, thua hoặc thắng, rồi chơi lại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách triển khai là tạo `GameManager` giữ `PlayState`, `Score` và `Health`; tạo `HUDController` đăng ký các sự kiện đổi dữ liệu; và tạo phương thức công khai cho Chơi, Tạm dừng, Tiếp tục, Chơi lại. Trong từng phương thức chuyển trạng thái, kiểm tra trạng thái hiện tại trước khi nhận trạng thái kế tiếp. Khi máu bằng không, chuyển sang thua một lần; khi mục tiêu hoàn thành, chuyển sang thắng. Nút chơi lại tải lại scene hiện tại hoặc gọi hàm reset đặt lại mọi dữ liệu và đối tượng gameplay. Kiểm tra trong Play Mode rằng HUD khớp dữ liệu, không có thao tác gameplay khi tạm dừng và ván mới bắt đầu với trạng thái sạch.

</details>

## 9. Những lỗi thường gặp

- **Nhầm UI với nơi lưu luật chơi** — UI trình bày điểm và máu; bộ quản lý quyết định khi nào cộng điểm hoặc kết thúc.
- **Nhầm tạm dừng với kết thúc** — tạm dừng có thể tiếp tục cùng ván; thắng hoặc thua chuyển sang màn kết quả.
- **Nhầm sự kiện với dữ liệu** — sự kiện báo dữ liệu vừa đổi; thành phần quản lý vẫn giữ giá trị hiện tại.
- **Nhầm chơi lại với chỉ đổi giao diện** — một ván mới phải reset gameplay và dữ liệu, không chỉ ẩn thông báo thua.

## 10. Giải thích bằng lời của bạn

1. Vì sao một trạng thái duy nhất thường rõ ràng hơn nhiều biến boolean độc lập?
2. Mô tả đường đi của một thay đổi điểm từ lúc kẻ địch bị hạ đến khi HUD đổi.
3. Nêu một ưu điểm và một giới hạn của cập nhật UI bằng sự kiện.
4. Khi người chơi bấm chơi lại, dữ liệu hoặc đối tượng nào cần khởi tạo lại?

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào phù hợp nhất để giữ trạng thái hiện tại, điểm và máu của một ván?

A. Bộ quản lý trận đấu  
B. Thành phần chữ điểm trên HUD  
C. Mỗi prefab kẻ địch riêng  
D. Nút tạm dừng trong Canvas  

**Đáp án:** A. **Giải thích:** Bộ quản lý tập trung dữ liệu và luật của ván; UI trình bày, còn kẻ địch và nút không nên sở hữu toàn bộ trạng thái.

### Câu 2

Một script HUD lắng nghe sự kiện `ScoreChanged`. Khi nào nên cập nhật chữ điểm?

A. Ở mọi khung hình dù điểm không đổi  
B. Khi nhận sự kiện đổi điểm và khi cần vẽ giá trị ban đầu  
C. Chỉ khi người chơi bấm nút tạm dừng  
D. Khi scene đóng lại  

**Đáp án:** B. **Giải thích:** UI cần khởi tạo từ dữ liệu hiện có rồi cập nhật khi nhận thông báo thay đổi.

### Câu 3

Cách nào giảm phụ thuộc chéo giữa script kẻ địch và UI?

A. Cho từng kẻ địch tìm đối tượng Text và sửa trực tiếp  
B. Để UI tự phát hiện va chạm của mọi kẻ địch  
C. Kẻ địch báo sự kiện, bộ quản lý cộng điểm và UI nhận thông báo dữ liệu đổi  
D. Để nút chơi lại tự cộng điểm bù  

**Đáp án:** C. **Giải thích:** Kẻ địch báo sự kiện, bộ quản lý áp dụng luật, còn UI trình bày; các vai trò không cần biết chi tiết của nhau.

### Câu 4

Muốn dừng tàu bắn và di chuyển khi trò chơi tạm dừng, cách nào phù hợp? (chọn nhiều)

A. Chặn hành động gameplay khi trạng thái không phải đang chơi  
B. Tiếp tục nhận sát thương để máu vẫn giảm trong lúc dừng  
C. Điều phối trạng thái tạm dừng và khôi phục thời gian khi tiếp tục  
D. Chỉ đổi màu chữ điểm nhưng giữ mọi hành động hoạt động  

**Đáp án:** A, C. **Giải thích:** Cần khóa hành động gameplay và quản lý việc dừng, tiếp tục thời gian; đổi giao diện đơn thuần không làm game dừng.

### Câu 5

Đúng hay sai: UI nên tự quyết định luật thắng thua vì UI đã biết khi nào thông báo kết thúc hiện lên.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Luật thắng thua thuộc logic trận đấu; UI nhận trạng thái kết quả để trình bày.

### Câu 6

Giả sử tàu mất hết máu nhưng vẫn có thể bắn. Hãy nêu một nguyên nhân kiến trúc có thể dẫn đến lỗi này và cách khắc phục.

**Đáp án:** Logic chuyển sang trạng thái thua có thể chưa khóa hành động bắn, hoặc script bắn không kiểm tra trạng thái. Hãy chuyển trạng thái khi máu cạn và chỉ cho phép bắn khi đang chơi.

### Câu 7

Nút Chơi lại cần bảo đảm điều gì để người chơi thực sự có một ván mới?

A. Chỉ ẩn thông báo kết quả  
B. Đổi màu nút Chơi  
C. Giữ nguyên điểm và máu  
D. Đặt lại trạng thái cùng dữ liệu và đối tượng gameplay cần thiết  

**Đáp án:** D. **Giải thích:** Ván mới phải bắt đầu từ trạng thái khởi tạo; chỉ thay đổi giao diện không reset dữ liệu trận đấu.

## 12. Tóm tắt kiến thức

- Trạng thái bắt đầu, đang chơi, tạm dừng, thắng và thua mô tả vòng đời một ván.
- Một nơi quản lý nên sở hữu trạng thái, điểm và máu; script gameplay báo sự kiện thay đổi.
- UI hiển thị dữ liệu ban đầu rồi nhận cập nhật qua sự kiện hoặc luồng dữ liệu rõ ràng.
- Khi không ở trạng thái đang chơi, cần chặn các hành động gameplay thích hợp.
- Chơi lại phải reset trạng thái, dữ liệu và đối tượng liên quan, sau đó kiểm tra toàn bộ luồng.

## 13. Tài liệu tham khảo

- Làm game bắn phi thuyền 2D bằng Unity và C#
- Unity Manual: UI
- Unity Scripting API: MonoBehaviour và SceneManager
- C# Programming Guide: Events

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Xây dựng gameplay](./06-on-tap-xay-dung-gameplay.md) để hệ thống lại va chạm, điều khiển, vòng lặp chiến đấu, power-up và quản lý trạng thái trong cùng một dự án.
