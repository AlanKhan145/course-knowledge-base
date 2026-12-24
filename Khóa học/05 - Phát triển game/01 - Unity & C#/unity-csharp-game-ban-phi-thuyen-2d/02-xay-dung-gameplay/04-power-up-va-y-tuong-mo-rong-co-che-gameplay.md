---
id: "star-shooter--08"
title: "Power-up và ý tưởng mở rộng cơ chế gameplay"
description: "Bạn sẽ thiết kế, cài đặt và cân nhắc tác động của power-up lên nhịp chiến đấu trong game bắn phi thuyền 2D."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["unity", "csharp", "power-up", "gameplay"]
objectives:
  - "Giải thích vai trò của power-up trong vòng lặp chiến đấu."
  - "So sánh Triple Shot, Laser và Shield theo hiệu ứng và rủi ro cân bằng."
  - "Vận dụng một cấu trúc C# đơn giản để áp dụng hiệu ứng power-up có thời hạn."
  - "Đề xuất một power-up mới cùng quy tắc xuất hiện và tác động gameplay."
prerequisites:
  - "Thiết kế vòng lặp chiến đấu và sinh kẻ địch"
assessment: true
---

# Power-up và ý tưởng mở rộng cơ chế gameplay
> [!SUMMARY] Tóm tắt nhanh
> Power-up tạo lựa chọn và biến đổi ngắn hạn trong chiến đấu. Bài này giúp bạn thiết kế hiệu ứng có quy tắc rõ ràng để tăng sự thú vị mà vẫn giữ gameplay dễ hiểu và cân bằng.

## 1. Tổng quan
Sau khi có vòng lặp chiến đấu và kẻ địch xuất hiện, người chơi cần thêm những khoảnh khắc khiến mỗi lượt chơi khác nhau. Power-up là vật phẩm tạo lợi thế tạm thời như bắn rộng hơn, gây sát thương tập trung hoặc chống đỡ va chạm. Một vật phẩm tốt không chỉ làm nhân vật mạnh hơn mà còn khiến người chơi phải quyết định thời điểm nhặt và tận dụng nó. Bài này nối phần sinh kẻ địch với phần tổ chức trạng thái chơi, điểm số và giao diện.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của power-up trong vòng lặp chiến đấu.
- [ ] So sánh Triple Shot, Laser và Shield theo hiệu ứng và rủi ro cân bằng.
- [ ] Vận dụng một cấu trúc C# đơn giản để áp dụng hiệu ứng power-up có thời hạn.
- [ ] Đề xuất một power-up mới cùng quy tắc xuất hiện và tác động gameplay.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Thiết kế vòng lặp chiến đấu và sinh kẻ địch](./03-thiet-ke-vong-lap-chien-dau-va-sinh-ke-dich.md). Hai khái niệm cần nhớ là va chạm giữa collider và trigger, cùng việc chia hành vi thành các component gắn trên GameObject. Nếu người chơi đang di chuyển, bắn và tránh kẻ địch được, bạn đã có đủ nền tảng để thêm vật phẩm.

## 4. Thử đoán trước
1. Triple Shot bắn ba viên đạn thì điều gì có thể thay đổi ngoài lượng sát thương?
2. Shield nên biến mất khi nào để người chơi hiểu rằng mình đã dùng hết bảo vệ?
3. Nếu vật phẩm xuất hiện quá thường xuyên, vòng chiến đấu sẽ thay đổi ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Power-up là gì?
**Power-up** (vật phẩm tăng sức mạnh) là vật phẩm mà khi người chơi thu thập, nó cấp một hiệu ứng gameplay. Hiệu ứng có thể tồn tại trong một khoảng thời gian, dùng hết sau một số lần, hoặc kéo dài đến khi bị phá hủy. Trong game bắn phi thuyền, vật phẩm có thể rơi ra sau khi kẻ địch bị tiêu diệt, được đặt sẵn trong màn, hoặc xuất hiện theo một quy tắc do bạn thiết kế.

Power-up khác điểm số: điểm số ghi nhận thành tích, còn power-up trực tiếp thay đổi khả năng chơi. Hãy làm rõ ba điều: người chơi nhận được gì, hiệu ứng kết thúc khi nào, và trò chơi báo hiệu trạng thái đó ra sao.

### 5.2. Ba hiệu ứng cơ bản
- **Triple Shot** (bắn ba viên): mỗi lần bắn tạo ba viên đạn theo các hướng hơi tỏa ra. Nó tăng độ phủ, hữu ích khi nhiều kẻ địch nằm ngang hàng, nhưng viên đạn ngoài cùng có thể trượt mục tiêu đơn lẻ.
- **Laser** (tia laser): tạo đòn tấn công tập trung, thường đi theo hướng ngắm/bắn của tàu. Laser có thể xuyên hoặc gây sát thương liên tục nếu bạn chủ động thiết kế như vậy; đó không phải hành vi mặc định của mọi laser. Nên quy định rõ cách gây sát thương và giới hạn sử dụng.
- **Shield** (lá chắn): hấp thụ hoặc ngăn một lần va chạm gây hại, hoặc bảo vệ trong một thời hạn. Người chơi cần nhận ra khi lá chắn còn hoạt động và khi nó đã hết.

| Power-up | Lợi thế chính | Câu hỏi thiết kế |
|---|---|---|
| Triple Shot | Phủ nhiều hướng | Ba viên có cùng sát thương với đạn thường không? |
| Laser | Tập trung tấn công | Tia tồn tại bao lâu hoặc dùng được mấy lần? |
| Shield | Giảm rủi ro va chạm | Chặn một đòn hay bảo vệ theo thời hạn? |

### 5.3. Vòng đời vật phẩm
**Vòng đời dữ liệu** của một power-up trong gameplay có thể hình dung như sau:

```mermaid
flowchart LR
A["Vật phẩm xuất hiện"] --> B["Người chơi tiếp cận"]
B --> C["Trigger xác nhận nhặt"]
C --> D["Áp dụng hiệu ứng"]
D --> E["Hiệu ứng kết thúc"]
```

Trong Unity, vật phẩm thường có collider bật `Is Trigger`; khi tàu đi vào vùng đó, script kiểm tra đối tượng va chạm có phải người chơi không. Sau đó, vật phẩm áp dụng hiệu ứng và tự hủy hoặc chuyển sang trạng thái đã thu thập. Không để cùng một vật phẩm kích hoạt nhiều lần do nhiều collider của tàu chạm vào nó.

### 5.4. Ý tưởng mở rộng có quy tắc
Bạn có thể tự thiết kế power-up mới hoặc thử nghiệm cơ chế gameplay riêng để trò chơi thú vị hơn. Ví dụ minh họa: “Nam châm đạn” hút các vật phẩm rơi gần tàu trong một khoảng thời gian. Ý tưởng này không tăng sát thương trực tiếp, nhưng thay đổi cách người chơi di chuyển để nhặt đồ. Khi đề xuất ý tưởng, hãy mô tả hiệu ứng, cách kích hoạt, điều kiện kết thúc và tác động phụ. Một ý tưởng mới sẽ dễ kiểm thử hơn nếu chỉ thay đổi một yếu tố gameplay trong lần đầu.

## 6. Giải thích chi tiết
Một power-up tạo nhịp nghỉ hoặc cao trào trong vòng chiến đấu. Khi tàu nhặt Triple Shot, người chơi có thể chủ động tiến vào khu vực có nhiều kẻ địch. Khi có Shield, người chơi có thể chọn đường đi rủi ro hơn. Nhưng nếu hiệu ứng quá mạnh hoặc tồn tại quá lâu, việc né đạn và chọn mục tiêu sẽ mất ý nghĩa.

Cân bằng không chỉ là giảm sát thương. Bạn có thể điều chỉnh độ hiếm, vị trí rơi, thời hạn, số lần dùng, phạm vi hoặc điều kiện kích hoạt. Tính tay: với một lần bắn thường tạo một viên, Triple Shot tạo ba hướng đạn; nếu cả ba cùng gây sát thương như viên thường, tổng số đạn được tạo trong lượt bắn đó gấp ba. Đây chỉ là phép đếm số viên, không khẳng định sát thương thực tế tăng đúng ba lần vì các viên có thể trượt mục tiêu.

> [!TIP] Tín hiệu rõ ràng
> Dùng hình dạng, màu hoặc hiệu ứng âm thanh riêng để người chơi nhận ra vật phẩm và biết hiệu ứng đang hoạt động. Thời lượng còn lại có thể biểu đạt bằng thanh, vòng sáng hoặc biểu tượng; phần giao diện chi tiết sẽ phù hợp hơn khi học tổ chức trạng thái và HUD.

> [!WARNING] Tránh chồng hiệu ứng
> Nếu người chơi nhặt hai Shield liên tiếp, hãy quyết định rõ hiệu ứng được cộng dồn, làm mới thời hạn hay bỏ qua lần nhặt sau. Không có quy tắc nào tự động đúng cho mọi game; điều quan trọng là hành vi nhất quán và được phản hồi dễ hiểu.

Cần tách vật phẩm khỏi hiệu ứng. GameObject vật phẩm là thứ nằm trong màn chơi; hiệu ứng là trạng thái của người chơi. Khi vật phẩm được nhặt, có thể hủy GameObject nhưng lưu trạng thái hiệu ứng trong component trên tàu. Với hiệu ứng có thời hạn, lưu thời điểm kết thúc hoặc giảm bộ đếm trong `Update`; khi hết hạn, khôi phục khả năng ban đầu. Tránh thêm nhiều coroutine hoặc bộ đếm không được dừng khi hiệu ứng bị làm mới, vì chúng có thể tắt hiệu ứng sớm.

## 7. Ví dụ minh họa
Giả sử bạn muốn tạo Triple Shot cho tàu đang có hàm bắn một viên thẳng lên. Hãy làm theo các bước sau:

1. Tạo ba điểm xuất phát hoặc tính ba hướng lệch trái, giữa và phải. Lý do: mỗi viên cần hướng bay khác nhau, không chỉ ba bản sao chồng lên nhau.
2. Tạo ba projectile bằng prefab đạn hiện có. Truyền hướng bay vào hàm khởi tạo hoặc đặt rotation phù hợp. Lý do: tái sử dụng tốc độ, va chạm và xử lý sát thương sẵn có.
3. Thêm trạng thái `tripleShotActive` vào script tàu. Khi trạng thái bật, hàm bắn tạo ba viên; khi tắt, hàm chỉ tạo một viên.
4. Khi nhận vật phẩm, bật trạng thái và đặt thời điểm kết thúc. Khi hết hạn, tắt trạng thái. Nếu nhặt lại trong lúc hiệu ứng đang bật, chọn làm mới thời hạn hoặc cộng dồn một cách rõ ràng.
5. Thử trong tình huống có một kẻ địch và nhiều kẻ địch. Quan sát độ phủ, khả năng trúng mục tiêu và cảm giác điều khiển; sau đó chỉnh góc lệch hoặc cách cấp vật phẩm.

Khung C# dưới đây minh họa việc chọn số hướng. Giả định `FireInDirection` là hàm có sẵn để tạo projectile theo hướng:

```csharp
int shotCount = tripleShotActive ? 3 : 1;
for (int i = 0; i < shotCount; i++)
{
    float angle = shotCount == 1 ? 0f : (i - 1) * 15f;
    Vector2 direction = Quaternion.Euler(0f, 0f, angle) * Vector2.up;
    FireInDirection(direction);
}
```

Trong đoạn này, góc lệch được đặt để minh họa cách tỏa hướng; hãy điều chỉnh theo hướng tàu, prefab và cách bắn của dự án. Nếu tàu của bạn không hướng lên trên theo trục `Vector2.up`, dùng trục tiến phù hợp.

## 8. Thực hành
Tạo một prototype power-up Shield cho game của bạn. Chọn một quy tắc: chặn một va chạm hoặc bảo vệ có thời hạn. Không cần dựng giao diện hoàn chỉnh.

- [ ] Tạo GameObject vật phẩm có collider dạng trigger.
- [ ] Chỉ cho phép tàu người chơi kích hoạt vật phẩm.
- [ ] Áp dụng trạng thái Shield lên component của tàu.
- [ ] Khi va chạm nguy hiểm xảy ra, xử lý đúng quy tắc đã chọn.
- [ ] Thể hiện bằng một tín hiệu đơn giản khi Shield còn hiệu lực và khi đã dùng hết.
- [ ] Ghi lại cách xử lý nếu nhặt Shield lần nữa khi hiệu ứng đang hoạt động.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm là đặt `shieldActive` trên script tàu. Vật phẩm kiểm tra tag hoặc component người chơi trong `OnTriggerEnter2D`, bật trạng thái rồi tự hủy. Trong logic va chạm nguy hiểm, nếu `shieldActive` là true thì bỏ qua sát thương và đặt nó về false; nếu false thì xử lý va chạm như trước. Một hiệu ứng hình ảnh bật/tắt cùng trạng thái giúp người chơi hiểu lá chắn đã tiêu hao. Nếu bạn chọn Shield theo thời hạn, thay bước tiêu hao bằng thời điểm kết thúc và kiểm tra hết hạn; hãy bảo đảm va chạm chỉ bị chặn trong khoảng đó.

</details>

## 9. Những lỗi thường gặp
- **Nhầm vật phẩm với hiệu ứng** — vật phẩm là đối tượng để nhặt; hiệu ứng là trạng thái được áp dụng lên tàu.
- **Nhầm ba viên đạn với sát thương chắc chắn gấp ba** — số viên tăng, nhưng độ tỏa và vị trí mục tiêu quyết định có bao nhiêu viên trúng.
- **Nhầm Shield có một cách hoạt động cố định** — hãy chọn chặn một đòn hoặc bảo vệ theo thời hạn và giữ quy tắc nhất quán.
- **Nhầm ý tưởng mới với cơ chế đã hoàn chỉnh** — một power-up cần cả kích hoạt, kết thúc, phản hồi và cách xử lý khi nhặt lặp.

## 10. Giải thích bằng lời của bạn
1. Power-up khác điểm số ở điểm nào?
2. Triple Shot có lợi thế gì, và vì sao không phải lúc nào cũng hữu ích hơn một viên đạn?
3. Bạn sẽ cho Shield kết thúc như thế nào để người chơi dễ nhận ra?
4. Một power-up do bạn tự nghĩ ra làm thay đổi lựa chọn di chuyển hoặc bắn ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Trong game bắn phi thuyền, power-up chủ yếu làm gì?

A. Thay đổi trực tiếp một khả năng gameplay của người chơi  
B. Ghi lại thành tích mà không tác động cách chơi  
C. Tạo một màn hình mới sau mỗi lượt bắn  
D. Xóa toàn bộ collider khỏi cảnh  

**Đáp án:** A. **Giải thích:** Power-up cấp hiệu ứng như bắn rộng hoặc bảo vệ; điểm số ghi nhận thành tích, còn các lựa chọn khác không phải vai trò cốt lõi.

### Câu 2
Triple Shot phù hợp nhất với mô tả nào?

A. Một tia chỉ làm tàu bất tử đến hết màn  
B. Ba viên đạn bay theo các hướng tỏa ra  
C. Một vật phẩm tự động tăng điểm khi nằm trong cảnh  
D. Lá chắn chặn va chạm và không ảnh hưởng tấn công  

**Đáp án:** B. **Giải thích:** Triple Shot tạo ba hướng đạn; A và D gần với hiệu ứng bảo vệ, còn C mô tả thay đổi điểm số.

### Câu 3
Khi thiết kế Laser, cần quy định điều gì?

A. Tên biến điểm số và màu nền màn hình  
B. Số lượng kẻ địch được sinh ở mọi màn  
C. Cách gây sát thương và giới hạn sử dụng  
D. Vị trí cố định của mọi vật phẩm trong dự án  

**Đáp án:** C. **Giải thích:** Laser có thể có nhiều cách hoạt động, nên phải xác định sát thương và giới hạn; các lựa chọn khác không quyết định quy tắc của tia.

### Câu 4
Những cách nào có thể giúp một power-up mới dễ kiểm thử? (chọn nhiều)

A. Mô tả điều kiện kích hoạt và kết thúc  
B. Thay cùng lúc mọi quy tắc chiến đấu  
C. Chỉ thay đổi một yếu tố gameplay ở lần thử đầu  
D. Bỏ qua phản hồi để người chơi tự đoán  

**Đáp án:** A, C. **Giải thích:** Quy tắc rõ và thay đổi có giới hạn giúp nhận biết tác động; thay mọi thứ cùng lúc gây khó đánh giá, còn thiếu phản hồi làm hành vi khó hiểu.

### Câu 5
Đúng hay sai: Vật phẩm có collider `Is Trigger` có thể dùng để phát hiện tàu đi vào vùng nhặt mà không cần tạo va chạm vật lý đẩy tàu ra.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trigger phát hiện chồng lấn và gọi sự kiện trigger; nó phù hợp với vật phẩm thu thập khi được cấu hình collider và Rigidbody2D theo yêu cầu của Unity.

### Câu 6
Nếu người chơi nhặt Shield lần nữa khi Shield đang hoạt động, phương án thiết kế hợp lý là gì?

A. Để mỗi script tự quyết định ngẫu nhiên  
B. Chọn rõ cộng dồn, làm mới hoặc bỏ qua lần nhặt  
C. Xóa component va chạm của mọi kẻ địch  
D. Giữ vật phẩm trong túi nhưng không lưu trạng thái  

**Đáp án:** B. **Giải thích:** Cần một quy tắc nhất quán để tránh hành vi khó đoán; các lựa chọn còn lại không xác định cách xử lý hiệu ứng lặp.

### Câu 7
Nêu một power-up do bạn tự thiết kế và mô tả cách kích hoạt, hiệu ứng, cùng điều kiện kết thúc. Trả lời ngắn.

**Đáp án:** Ví dụ, “Nam châm đạn” kích hoạt khi tàu nhặt vật phẩm, hút vật phẩm rơi gần tàu trong thời hạn đã đặt, rồi tắt khi hết thời hạn. Hiệu ứng cần có tín hiệu cho biết đang hoạt động.

## 12. Tóm tắt kiến thức
- Power-up thay đổi khả năng chơi; cần nêu hiệu ứng và điều kiện kết thúc.
- Triple Shot mở rộng độ phủ, Laser tập trung tấn công, Shield giảm rủi ro va chạm.
- Tách GameObject vật phẩm khỏi trạng thái hiệu ứng trên người chơi.
- Làm rõ cách xử lý khi nhặt lặp và cung cấp tín hiệu dễ nhận biết.
- Ý tưởng mở rộng nên có quy tắc cụ thể và được thử từng thay đổi.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Làm game bắn phi thuyền 2D bằng Unity và C#.
- Unity Manual: Physics 2D; Unity Scripting API: Collider2D và MonoBehaviour.

## 14. Bài học tiếp theo
Tiếp tục với [Tổ chức trạng thái chơi, điểm số và giao diện](./05-to-chuc-trang-thai-choi-diem-so-va-giao-dien.md) để quản lý trạng thái của hiệu ứng, hiển thị điểm số và truyền thông tin gameplay tới người chơi.
