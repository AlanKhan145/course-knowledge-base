---
id: "star-shooter--07"
title: "Thiết kế vòng lặp chiến đấu và sinh kẻ địch"
description: "Thiết kế lượt chơi bắn phi thuyền với kẻ địch có hành vi, nhịp xuất hiện và độ khó được kiểm soát."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "gameplay", "enemy-spawning"]
objectives:
  - "Giải thích được các bước trong vòng lặp chiến đấu và mục tiêu của một lượt chơi."
  - "Tạo cấu trúc prefab kẻ địch có máu và hành vi di chuyển cơ bản."
  - "So sánh cách sinh kẻ địch theo nhịp với sinh theo đợt, đồng thời vận dụng giới hạn số lượng."
  - "Phân biệt Update và FixedUpdate, và đề xuất cách tăng độ khó, dọn đối tượng ngoài màn hình."
prerequisites:
  - "Nhận điều khiển người chơi và thực hiện hành động trong game"
assessment: true
---

# Thiết kế vòng lặp chiến đấu và sinh kẻ địch
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn tổ chức một lượt chơi thành chuỗi hành động rõ ràng: người chơi di chuyển và bắn, kẻ địch xuất hiện, va chạm được xử lý, rồi lượt chơi tiếp diễn hoặc kết thúc. Nhịp sinh, số lượng và độ khó cần được kiểm soát để trận chiến có thử thách mà vẫn dễ đọc.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở bài [Nhận điều khiển người chơi và thực hiện hành động trong game](./02-nhan-dieu-khien-nguoi-choi-va-thuc-hien-hanh-dong.md), bạn đã làm quen với việc di chuyển tàu và bắn đạn. Bây giờ ta bổ sung đối thủ để hành động của người chơi tạo thành một trận chiến có mục tiêu. Một hệ thống sinh kẻ địch tốt không chỉ tạo nhiều vật thể; nó cần điều phối thời điểm, số lượng, hành vi và độ khó. Đây là bước nối giữa điều khiển, va chạm đã học và các hệ thống mở rộng như power-up, điểm số ở những bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích được các bước trong vòng lặp chiến đấu và mục tiêu của một lượt chơi.
- [ ] Tạo cấu trúc prefab kẻ địch có máu và hành vi di chuyển cơ bản.
- [ ] So sánh cách sinh kẻ địch theo nhịp với sinh theo đợt, đồng thời vận dụng giới hạn số lượng.
- [ ] Phân biệt Update và FixedUpdate, và đề xuất cách tăng độ khó, dọn đối tượng ngoài màn hình.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ cách nhận đầu vào để di chuyển tàu và bắn, cùng cách collider báo va chạm giữa tàu, đạn và vật thể. Xem lại [Nhận điều khiển người chơi và thực hiện hành động trong game](./02-nhan-dieu-khien-nguoi-choi-va-thuc-hien-hanh-dong.md) nếu cần.

Hai khái niệm hữu ích: một **prefab** (mẫu đối tượng) là cấu hình có thể tạo nhiều bản sao trong cảnh; **lượt chơi** là khoảng thời gian từ khi bắt đầu điều khiển đến khi đạt mục tiêu hoặc thua. Mục tiêu có thể là sống sót, hạ một số đối thủ, hoặc hoàn thành một đợt. Chọn một mục tiêu rõ giúp bạn quyết định lúc nào trận chiến kết thúc.

## 4. Thử đoán trước
1. Nếu cứ sinh kẻ địch theo thời gian mà không giới hạn, điều gì có thể xảy ra khi người chơi không tiêu diệt chúng?
2. Nên cập nhật chuyển động Rigidbody2D ở Update hay FixedUpdate?
3. Vì sao sinh theo đợt có thể tạo cảm giác khác với sinh đều theo nhịp?

## 5. Kiến thức cốt lõi

### 5.1. Vòng lặp chiến đấu có mục tiêu
Một lượt chiến đấu có thể được nhìn như chuỗi: bắt đầu lượt, sinh đối thủ, người chơi phản ứng, va chạm và sát thương xảy ra, đánh giá điều kiện tiếp tục, rồi kết thúc hoặc chuyển sang nhịp tiếp theo. Đây là **gameplay loop** (vòng lặp gameplay). Nó giúp mọi hệ thống cùng phục vụ một mục tiêu thay vì chạy rời rạc.

```mermaid
flowchart LR
A["Bắt đầu lượt"] --> B["Sinh kẻ địch"]
B --> C["Di chuyển và chiến đấu"]
C --> D["Xử lý va chạm"]
D --> E["Kiểm tra mục tiêu"]
E -->|"Còn tiếp"| B
E -->|"Đạt hoặc thua"| F["Kết thúc lượt"]
```

Ví dụ mục tiêu “sống sót đến hết đợt” khác với “tiêu diệt mọi kẻ địch”. Với mục tiêu thứ nhất, có thể kết thúc đợt khi hết thời gian; với mục tiêu thứ hai, còn kẻ địch trong cảnh nghĩa là lượt chưa xong.

### 5.2. Kẻ địch và prefab
Một prefab kẻ địch thường gồm sprite, collider, thành phần di chuyển, dữ liệu máu và phản ứng khi trúng đạn. Tạo mẫu một lần rồi sinh bản sao giúp các đối thủ nhất quán và dễ chỉnh. Dữ liệu như tốc độ hoặc máu có thể đặt thành trường `SerializeField` để chỉnh trong Inspector mà không cần sửa mã mỗi lần.

**Enemy** (kẻ địch) nên có trạng thái nhỏ, dễ kiểm tra: còn bao nhiêu máu, hướng di chuyển nào, và đã bị phá hủy hay chưa. Khi đạn chạm, giảm máu; khi máu hết, phát tín hiệu hủy hoặc hiệu ứng rồi loại đối tượng khỏi cảnh. Kết nối với hệ thống va chạm đã có, tránh tạo hai cách xử lý sát thương cạnh tranh nhau.

```csharp
using UnityEngine;

public class Enemy : MonoBehaviour
{
    [SerializeField] private float speed = 2f;
    [SerializeField] private int health = 2;
    private Rigidbody2D body;

    private void Awake() => body = GetComponent<Rigidbody2D>();

    private void FixedUpdate()
    {
        body.velocity = Vector2.down * speed;
    }

    public void TakeDamage(int amount)
    {
        health -= amount;
        if (health <= 0) Destroy(gameObject);
    }
}
```

Đây là ví dụ chuyển động đơn giản hướng xuống. Cách gán `Rigidbody2D.velocity` dùng trong nhiều phiên bản Unity; nếu API của phiên bản bạn dùng khác, hãy kiểm tra tài liệu đúng phiên bản và dùng thuộc tính vận tốc tương ứng. Đạn cần gọi `TakeDamage` đúng một lần khi va chạm.

### 5.3. Sinh theo nhịp và theo đợt
**Spawner** (bộ sinh đối tượng) chịu trách nhiệm tạo kẻ địch tại vị trí hợp lệ. Sinh theo nhịp tạo một kẻ địch mỗi khoảng thời gian; sinh theo đợt tạo một nhóm rồi có khoảng nghỉ hoặc điều kiện hoàn tất trước nhóm sau.

| Cách sinh | Cảm giác trận đấu | Điểm cần quản lý |
|---|---|---|
| Theo nhịp | Áp lực đều và dễ dự đoán | Khoảng cách thời gian giữa lần sinh |
| Theo đợt | Có đoạn dồn dập và đoạn nghỉ | Số lượng mỗi đợt và điều kiện chuyển đợt |

Để sinh theo nhịp, lưu thời điểm lần sinh kế tiếp hoặc dùng coroutine có thời gian chờ. Với đợt, lưu số kẻ địch cần tạo và theo dõi số còn sống nếu điều kiện chuyển đợt phụ thuộc việc dọn sạch màn hình. Dùng một nguồn chân lý cho số lượng đang tồn tại, tránh vừa đếm trong spawner vừa đếm ở nhiều nơi theo cách khác nhau.

### 5.4. Giới hạn số lượng và độ khó
Giới hạn đồng thời ngăn màn hình bị lấp kín và tránh tạo đối tượng nhanh hơn khả năng xử lý của trò chơi. Trước khi sinh, kiểm tra số kẻ địch còn hoạt động; nếu chạm giới hạn thì đợi hoặc bỏ lần sinh theo thiết kế. Độ khó nên tăng có kiểm soát: chẳng hạn giảm khoảng nghỉ, thay đổi đội hình hoặc thêm kiểu hành vi, nhưng thay từng yếu tố để người chơi hiểu nguyên nhân thử thách tăng.

Không nhất thiết phải tăng máu và tốc độ cùng lúc. Đối thủ nhanh hơn nhưng ít máu tạo áp lực né; đối thủ chậm, nhiều máu tạo mục tiêu cần tập trung bắn. Thay đổi cần đi cùng mục tiêu lượt chơi và không làm mất cơ hội phản ứng.

### 5.5. Update và FixedUpdate
`Update` chạy theo khung hình và phù hợp với đọc đầu vào hoặc logic không cần nhịp vật lý cố định. `FixedUpdate` chạy theo bước thời gian vật lý, phù hợp khi điều khiển Rigidbody2D bằng lực hoặc vận tốc. Nếu cập nhật vật lý trong Update, kết quả có thể phụ thuộc tốc độ khung hình; nếu đọc đầu vào chỉ trong FixedUpdate, thao tác ngắn có thể bị bỏ lỡ.

## 6. Giải thích chi tiết
Hãy tách trách nhiệm: spawner quyết định khi nào tạo đối tượng; prefab và script Enemy quyết định đối tượng hoạt động ra sao; bộ quản lý lượt chơi quyết định khi nào chuyển trạng thái. Với dự án nhỏ, các phần có thể nằm trong ít script, nhưng ranh giới trách nhiệm vẫn giúp tìm lỗi. Nếu kẻ địch xuất hiện sai nhịp, kiểm tra spawner; nếu trúng đạn mà không mất máu, kiểm tra collider và đường gọi sát thương.

> [!TIP] Bắt đầu đơn giản
> Dùng một loại kẻ địch, một điểm sinh và một điều kiện kết thúc trước. Khi vòng lặp chạy ổn, hãy thêm biến thể hoặc đợt mới.

> [!WARNING] Tránh sinh vô hạn
> Nếu đối tượng rời khỏi màn hình mà vẫn còn hoạt động, chúng có thể tích tụ ngoài vùng nhìn thấy. Hãy hủy hoặc tái sử dụng chúng khi đã ra khỏi vùng chơi và không còn cần thiết.

**Object pooling** (tái sử dụng đối tượng) là lựa chọn khi cần tránh tạo rồi hủy liên tục nhiều vật thể: giữ một nhóm đối tượng, bật lại khi cần và tắt khi xong. Với quy mô học tập nhỏ, `Destroy` khi kẻ địch bị hạ hoặc ra khỏi màn hình dễ hiểu hơn; pooling cần reset trạng thái đầy đủ như máu, vị trí và vận tốc.

Để dọn ngoài màn hình, có thể kiểm tra vị trí với biên chơi hoặc dùng trigger đặt ngoài vùng nhìn. Đừng dựa vào việc người chơi không nhìn thấy để kết luận đối tượng không còn tác động: nó có thể vẫn bắn, va chạm hoặc được tính là còn sống. Xác định rõ điều kiện loại bỏ và cập nhật bộ đếm khi đối tượng bị hủy.

## 7. Ví dụ minh họa
Giả sử bạn làm màn chơi trong đó mục tiêu là sống sót qua các đợt. Người chơi đã có thể di chuyển và bắn.

1. Tạo prefab `Enemy` với sprite, collider phù hợp và Rigidbody2D. Gắn script có tốc độ, máu và hàm nhận sát thương. Lý do: mọi bản sao dùng cùng cấu hình cơ bản.
2. Đặt điểm sinh phía trên vùng chơi. Tạo spawner giữ prefab, khoảng nghỉ, số lượng đợt và giới hạn kẻ địch đồng thời. Lý do: vị trí và nhịp sinh dễ chỉnh riêng.
3. Khi tới thời điểm sinh, kiểm tra số đang sống. Nếu chưa vượt giới hạn, tạo đối tượng; nếu đã đầy, chờ lần kiểm tra sau. Lý do: giới hạn có hiệu lực cả khi người chơi bắn hụt.
4. Cho kẻ địch đi xuống trong FixedUpdate nếu dùng Rigidbody2D. Khi ra khỏi biên dưới, hủy nó và giảm số đang sống. Lý do: đối tượng ngoài vùng chơi không nên giữ chỗ mãi.
5. Sau mỗi đợt, chỉ tăng một yếu tố như giảm khoảng nghỉ hoặc đổi đội hình. Lý do: bạn có thể quan sát thay đổi nào làm trận đấu khó hơn.

Nếu điều kiện kết thúc là sống sót qua đợt cuối, bộ quản lý lượt chơi chuyển sang trạng thái kết thúc khi đợt cuối đã hoàn thành; nếu còn đối thủ cần né, có thể yêu cầu tiêu diệt hết trước khi chuyển. Hai cách đều hợp lệ khi được định nghĩa rõ.

## 8. Thực hành
Tự thiết kế một lượt chơi với một prefab kẻ địch đi từ trên xuống. Chọn sinh theo nhịp hoặc theo đợt, nêu điều kiện thắng/thua và giới hạn đồng thời bằng một giá trị bạn tự chọn cho dự án.

- [ ] Ghi mục tiêu lượt chơi trong một câu.
- [ ] Liệt kê thành phần cần có trong prefab kẻ địch.
- [ ] Mô tả lúc nào spawner được phép sinh thêm đối tượng.
- [ ] Nêu cách xử lý kẻ địch bị hạ và kẻ địch ra khỏi màn hình.
- [ ] Chỉ rõ thao tác nào dùng Update và thao tác vật lý nào dùng FixedUpdate.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ: mục tiêu là sống sót qua ba đợt. Prefab gồm sprite, collider, Rigidbody2D, script giữ máu và tốc độ. Spawner tạo theo đợt khi số kẻ địch còn sống thấp hơn giới hạn đã chọn; đợt kế tiếp bắt đầu sau khi đợt hiện tại được tạo hết và màn hình đã sạch. Khi máu hết hoặc kẻ địch vượt biên dưới, hủy đối tượng và cập nhật số còn sống. Đọc phím trong Update; di chuyển Rigidbody2D trong FixedUpdate.

</details>

## 9. Những lỗi thường gặp
- **Nhầm sinh kẻ địch với quản lý lượt** — spawner tạo đối tượng; hệ thống lượt đánh giá mục tiêu và chuyển trạng thái.
- **Nhầm Update với FixedUpdate** — Update theo khung hình; FixedUpdate dành cho bước vật lý cố định.
- **Nhầm giới hạn đang sống với tổng số đã sinh** — giới hạn đồng thời chỉ tính đối tượng còn hoạt động, không phải toàn bộ đối tượng từng tạo.
- **Nhầm ra khỏi màn hình với đã bị hủy** — vật thể có thể khuất tầm nhìn nhưng vẫn chạy logic và va chạm.

## 10. Giải thích bằng lời của bạn
1. Vòng lặp chiến đấu của trò chơi bạn có những bước nào?
2. Vì sao bạn chọn sinh theo nhịp hoặc sinh theo đợt?
3. Điều kiện nào khiến một kẻ địch được xem là không còn sống trong lượt?
4. Bạn sẽ tăng độ khó ra sao để người chơi vẫn có thời gian phản ứng?

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào nên quyết định thời điểm tạo kẻ địch mới?

A. Spawner  
B. Collider của người chơi  
C. Script hiệu ứng nổ  
D. Thành phần hiển thị điểm  

**Đáp án:** A. **Giải thích:** Spawner quản lý thời điểm và vị trí sinh; các thành phần còn lại có trách nhiệm khác.

### Câu 2
Khi điều khiển Rigidbody2D bằng vận tốc trong bước vật lý, hàm nào phù hợp?

A. Start  
B. FixedUpdate  
C. OnDestroy  
D. LateUpdate  

**Đáp án:** B. **Giải thích:** FixedUpdate đồng bộ với bước vật lý; Start khởi tạo, OnDestroy chạy khi hủy, LateUpdate chạy sau Update.

### Câu 3
Điều gì mô tả đúng giới hạn số kẻ địch đồng thời?

A. Tổng số kẻ địch đã xuất hiện từ đầu trò chơi  
B. Số đạn người chơi được phép bắn  
C. Số kẻ địch đang hoạt động tại cùng thời điểm  
D. Khoảng cách giữa người chơi và điểm sinh  

**Đáp án:** C. **Giải thích:** Giới hạn đồng thời xét các đối tượng hiện còn hoạt động.

### Câu 4
Một spawner sinh kẻ địch theo đợt. Những lựa chọn nào có thể làm điều kiện bắt đầu đợt kế tiếp? (chọn nhiều)

A. Đợt hiện tại đã tạo đủ số lượng đã định  
B. Người chơi bấm nút di chuyển  
C. Màn hình đã sạch nếu thiết kế yêu cầu dọn hết đối thủ  
D. Tên sprite đã được đổi  

**Đáp án:** A, C. **Giải thích:** Đợt có thể chuyển khi đã tạo xong, và có thể chờ dọn sạch nếu đó là luật thiết kế; thao tác di chuyển và đổi tên sprite không phải điều kiện chiến đấu mặc định.

### Câu 5
Đúng hay sai: Hủy kẻ địch khi nó ra khỏi vùng chơi có thể ngăn đối tượng vô hình tiếp tục chạy logic.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Loại bỏ hoặc tắt đối tượng ngoài vùng chơi ngăn nó tiếp tục hoạt động không cần thiết, nếu điều kiện dọn được xác định đúng.

### Câu 6
Vì sao nên thay đổi độ khó từng yếu tố một khi đang cân bằng lượt chơi?

A. Để mọi kẻ địch có cùng hành vi  
B. Để xác định tác động của từng thay đổi và giữ thử thách dễ đọc  
C. Để bỏ qua điều kiện thắng thua  
D. Để không cần kiểm tra va chạm  

**Đáp án:** B. **Giải thích:** Thay từng yếu tố giúp nhận ra thay đổi nào tạo áp lực và điều chỉnh có chủ đích.

### Câu 7
Nêu một cách phân biệt sinh theo nhịp và sinh theo đợt, đồng thời giải thích vì sao cần dọn kẻ địch ngoài màn hình.

**Đáp án:** Sinh theo nhịp tạo đối thủ đều theo khoảng nghỉ, còn sinh theo đợt tạo nhóm có thể xen khoảng nghỉ. Dọn kẻ địch ngoài màn hình để chúng không tiếp tục chạy, va chạm hoặc chiếm giới hạn số lượng khi không còn tham gia lượt chơi.

## 12. Tóm tắt kiến thức
- Vòng lặp chiến đấu nối việc sinh đối thủ, hành động, va chạm và đánh giá mục tiêu lượt chơi.
- Prefab giúp tạo các bản sao kẻ địch nhất quán; script quản lý di chuyển, máu và phản ứng khi bị đánh.
- Sinh theo nhịp tạo áp lực đều; sinh theo đợt tạo nhóm và khoảng nghỉ.
- Giới hạn số đối tượng đồng thời và tăng từng yếu tố độ khó giúp trận chiến dễ kiểm soát.
- Dùng Update cho đầu vào, FixedUpdate cho chuyển động vật lý; dọn hoặc tái sử dụng đối tượng khi không còn cần thiết.

## 13. Tài liệu tham khảo
- Làm game bắn phi thuyền 2D bằng Unity và C#.
- Unity Manual: Prefabs.
- Unity Scripting API: MonoBehaviour.Update và MonoBehaviour.FixedUpdate.
- Unity Manual: Rigidbody 2D.
- Object Pooling.

## 14. Bài học tiếp theo
Tiếp tục với [Power-up và ý tưởng mở rộng cơ chế gameplay](./04-power-up-va-y-tuong-mo-rong-co-che-gameplay.md) để thêm vật phẩm như Triple Shot, Laser hoặc Shield và tạo lựa chọn chiến thuật cho lượt chơi.
