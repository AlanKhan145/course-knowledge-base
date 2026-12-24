---
id: "star-shooter--04"
title: "Ôn tập: Nền tảng Unity và C#"
description: "Hệ thống lại nền tảng Unity và C#, phân biệt các khái niệm cốt lõi và tự đánh giá mức sẵn sàng xây dựng gameplay 2D."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["unity", "csharp", "nen-tang", "on-tap"]
objectives:
  - "Giải thích vai trò của biến, kiểu dữ liệu, hàm và logic điều khiển trong script gameplay."
  - "Phân biệt script C# với Unity API và nêu cách tham chiếu đối tượng trong game."
  - "Vận dụng kiến thức nền tảng để chọn cách tổ chức một hành vi đơn giản của phi thuyền."
  - "Tự đánh giá kiến thức qua câu hỏi trắc nghiệm, đúng sai và tự luận ngắn."
prerequisites:
  - "C# thực hành cho gameplay"
assessment: true
---

# Ôn tập: Nền tảng Unity và C#
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khái niệm C# với cách Unity tổ chức đối tượng và cung cấp API. Việc phân biệt chúng giúp bạn đọc script gameplay, tìm lỗi tham chiếu và chuẩn bị cho xử lý va chạm.

## 1. Tổng quan

Trong module này bạn đã làm quen với dự án Unity 2D, Editor, mục tiêu của khóa học, nền tảng C# và cách gọi Unity API. Phần thực hành C# đưa các khái niệm như biến, kiểu dữ liệu, hàm và logic điều khiển vào tình huống gameplay. Bài ôn tập gom chúng thành một bản đồ để bạn tự kiểm tra trước khi chuyển sang xây dựng tương tác giữa tàu, đạn và vật thể.

Một trò chơi bắn phi thuyền có thể bắt đầu từ những hành vi nhỏ: lưu tốc độ tàu, kiểm tra điều kiện bắn, gọi hàm tạo hành động và làm việc với đối tượng trong cảnh. Mỗi phần cần phối hợp giữa mã do bạn viết và những khả năng Unity cung cấp. Nếu nhớ vai trò của từng phần, bạn sẽ dễ xác định lỗi nằm ở dữ liệu, luồng điều khiển hay tham chiếu.

## 2. Mục tiêu học tập

- [ ] Giải thích được biến và kiểu dữ liệu lưu trữ thông tin gameplay như thế nào.
- [ ] So sánh hàm, logic điều khiển và lời gọi Unity API.
- [ ] Mô tả được cách tham chiếu đến một đối tượng trong game.
- [ ] Vận dụng kiến thức nền tảng để phân tích một script hành động đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Khởi tạo dự án Unity 2D và làm quen Editor](./01-khoi-tao-du-an-unity-2d-va-lam-quen-editor.md) để nhớ vai trò của dự án và môi trường làm việc. [Mục tiêu khóa học, nền tảng C# và Unity API](./02-muc-tieu-khoa-hoc-nen-tang-c-va-unity-api.md) nhắc lại những khái niệm nền. Trọng tâm gần nhất là [C# thực hành cho gameplay](./03-c-thuc-hanh-cho-gameplay.md), nơi biến, hàm và điều khiển chương trình được đặt vào ngữ cảnh trò chơi.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Unity Editor và dự án 2D"] --> B["Đối tượng trong game"]
    B --> C["Tham chiếu đối tượng"]
    C --> D["Unity API"]
    E["Biến và kiểu dữ liệu"] --> F["Hàm"]
    F --> G["Logic điều khiển"]
    G --> H["Hành vi gameplay"]
    D --> H
```

Unity Editor là nơi bạn tổ chức dự án và làm việc với các đối tượng trong cảnh. C# cung cấp biến và kiểu dữ liệu để biểu diễn trạng thái, còn hàm gom các thao tác có ý nghĩa vào một đơn vị có thể gọi. Logic điều khiển quyết định khi nào một thao tác xảy ra. Unity API cho phép script yêu cầu môi trường Unity thực hiện những việc đã được cung cấp sẵn, và tham chiếu giúp script biết nó cần làm việc với đối tượng nào.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **variable** (biến) | Tên dùng để giữ một giá trị mà chương trình có thể đọc hoặc cập nhật. | `int health = 3;` lưu số máu ban đầu. |
| **data type** (kiểu dữ liệu) | Quy định loại giá trị một biến có thể chứa và những thao tác phù hợp với giá trị đó. | `int` dùng cho số nguyên; `float` dùng cho số có phần thập phân. |
| **function** (hàm) | Khối mã có tên, thực hiện một nhiệm vụ và có thể được gọi khi cần. Trong C#, hàm thường được gọi là phương thức khi thuộc về một lớp. | `Fire()` gom thao tác bắn vào một nơi. |
| **control logic** (logic điều khiển) | Các điều kiện và luồng thực thi quyết định câu lệnh nào chạy, chạy lúc nào. | `if (canFire) Fire();` chỉ gọi hàm khi đủ điều kiện. |
| **script** (tập lệnh) | Tệp mã C# định nghĩa hành vi hoặc dữ liệu mà game sử dụng. Trong Unity, script thường là lớp có thể gắn vào GameObject khi phù hợp. | `PlayerController.cs` chứa logic điều khiển tàu. |
| **Unity API** (giao diện lập trình Unity) | Tập hợp kiểu và thành viên có sẵn để script tương tác với chức năng của Unity. | Một script kế thừa `MonoBehaviour` có thể dùng các phương thức vòng đời do Unity gọi. |
| **reference** (tham chiếu) | Giá trị cho phép mã truy cập một đối tượng hoặc thành phần cụ thể thay vì chỉ biết tên chung của nó. | Biến tham chiếu giữ thành phần cần điều khiển. |

## 6. Ví dụ minh họa

Xét đoạn mã ngắn sau:

```csharp
using UnityEngine;

public class ShipShooter : MonoBehaviour
{
    [SerializeField] private GameObject bulletPrefab;
    [SerializeField] private float fireInterval = 0.5f;
    private float elapsed;

    private void Update()
    {
        elapsed += Time.deltaTime;
        if (elapsed >= fireInterval)
        {
            Fire();
            elapsed = 0f;
        }
    }

    private void Fire()
    {
        Instantiate(bulletPrefab, transform.position, transform.rotation);
    }
}
```

**Giả sử** câu hỏi yêu cầu xác định đâu là dữ liệu, đâu là logic điều khiển và đâu là lời gọi Unity API. `bulletPrefab`, `fireInterval` và `elapsed` là biến; hai biến đầu có giá trị cấu hình được đánh dấu bằng `[SerializeField]`, còn `elapsed` theo dõi thời gian đã trôi qua. Kiểu `GameObject` và `float` cho biết loại dữ liệu mà các biến tương ứng giữ.

Trong `Update`, phép so sánh `elapsed >= fireInterval` là điều kiện điều khiển. Khi điều kiện đúng, `Fire()` được gọi và bộ đếm được đặt lại. `Update` và `Time.deltaTime` là những thành phần thuộc Unity API; `Fire` là hàm do người viết lớp này định nghĩa. `Instantiate` cũng là hàm Unity API tạo một bản sao đối tượng. `bulletPrefab` là tham chiếu được gán trong Inspector; nếu không được gán, đoạn tạo đạn không có prefab hợp lệ để dùng.

Khi gặp câu hỏi về tham chiếu, đừng nhầm tên biến với đối tượng. Tên `bulletPrefab` chỉ là tên biến trong mã; giá trị tham chiếu của nó cần trỏ tới prefab phù hợp. Khi gặp câu hỏi về API, đừng chọn mọi hàm có ngoặc đơn: một hàm có thể do bạn tự viết như `Fire`, hoặc được Unity cung cấp như `Instantiate`.

## 7. Những lỗi thường gặp

- **Biến và kiểu dữ liệu:** biến là nơi mang giá trị; kiểu dữ liệu quy định giá trị đó thuộc loại nào. `health` là tên biến, còn `int` là kiểu.
- **Hàm và logic điều khiển:** hàm gom hành động; điều kiện quyết định thời điểm gọi hành động đó. Có hàm `Fire` không đồng nghĩa nó tự chạy nếu không có luồng gọi.
- **Script và Unity API:** script là mã của dự án; API là những khả năng Unity cung cấp để mã tương tác với engine. Một script có thể dùng API nhưng không phải toàn bộ script là API.
- **Tên đối tượng và tham chiếu:** gõ tên trong mã không tự kết nối đối tượng trong cảnh. Tham chiếu phải được lấy hoặc gán theo cách phù hợp, chẳng hạn kéo prefab vào trường Inspector được tuần tự hóa.
- **Giá trị thời gian và số khung hình:** `Time.deltaTime` biểu diễn thời gian giữa các khung hình, giúp tính toán theo thời gian thay vì giả định một số khung cố định. Không nên nhầm nó với tổng thời gian chạy của game.

## 8. Câu hỏi ôn tập

### Câu 1

Trong script điều khiển phi thuyền, biến `speed` khai báo kiểu `float` phù hợp nhất để làm gì?

A. Giữ tốc độ có thể có phần thập phân  
B. Tự gọi một hàm mỗi khung hình  
C. Trỏ tới cửa sổ Unity Editor  
D. Quy định lớp nào kế thừa `MonoBehaviour`  

**Đáp án:** A. **Giải thích:** `float` biểu diễn số thực, thích hợp cho tốc độ có phần lẻ. Nó không tự gọi hàm, không phải tham chiếu Editor và không quyết định quan hệ kế thừa.

### Câu 2

Một hàm `Fire()` đã được viết trong lớp điều khiển tàu. Điều gì mô tả đúng nhất vai trò của hàm này?

A. Nó là kiểu dữ liệu cho số đạn  
B. Nó gom thao tác bắn để có thể được gọi khi cần  
C. Nó là một đối tượng trong cảnh Unity  
D. Nó tự chạy liên tục dù không có chỗ gọi  

**Đáp án:** B. **Giải thích:** Hàm gom một nhiệm vụ và chạy khi luồng chương trình gọi nó. Khai báo hàm không tự tạo đối tượng, không phải kiểu dữ liệu và không khiến hàm tự lặp.

### Câu 3

Câu lệnh nào thể hiện logic điều khiển để chỉ bắn khi biến `canFire` có giá trị đúng?

A. `float canFire;`  
B. `Fire = canFire;`  
C. `if (canFire) Fire();`  
D. `using UnityEngine;`  

**Đáp án:** C. **Giải thích:** Câu lệnh `if` kiểm tra điều kiện rồi mới gọi hàm. A chỉ khai báo biến số thực, B không phải cách gọi hàm hợp lệ trong tình huống này, D khai báo không gian tên.

### Câu 4

Unity API được hiểu chính xác nhất là gì?

A. Bộ công cụ hình ảnh do người chơi điều khiển  
B. Tên gọi chung cho mọi biến trong script  
C. Một quy tắc bắt buộc mọi hàm phải trả về số nguyên  
D. Các kiểu và chức năng có sẵn để mã tương tác với Unity  

**Đáp án:** D. **Giải thích:** Unity API cung cấp các kiểu và chức năng để script làm việc với engine. Nó không phải bộ hình ảnh, không đồng nghĩa với biến và không áp đặt mọi hàm trả về `int`.

### Câu 5

(Chọn nhiều) Những mục nào thuộc ngôn ngữ C# thuần, không phụ thuộc Unity?

A. Biến và kiểu dữ liệu  
B. Hàm và logic điều khiển  
C. Cách gọi các hàm có sẵn của Unity  
D. Tham chiếu đến đối tượng trong game  

**Đáp án:** A, B. **Giải thích:** Biến, kiểu dữ liệu, hàm và logic điều khiển là nội dung C# cơ bản. C và D thuộc phần sử dụng Unity API và tham chiếu đối tượng.

### Câu 6

(Chọn nhiều) Một script Unity muốn làm việc với một đối tượng cụ thể. Những việc nào có liên quan trực tiếp?

A. Đặt tên biến dài hơn để Unity tự tìm đối tượng  
B. Dùng một tham chiếu hợp lệ tới đối tượng hoặc thành phần cần thiết  
C. Xóa mọi kiểu dữ liệu khỏi script  
D. Gán hoặc lấy tham chiếu theo cách phù hợp với cấu trúc dự án  

**Đáp án:** B, D. **Giải thích:** Script cần có tham chiếu hợp lệ, được gán hoặc tìm theo cách phù hợp. Đặt tên biến không tự kết nối đối tượng; bỏ kiểu dữ liệu khiến mã C# không hợp lệ.

### Câu 7

Đúng hay sai: Một hàm do người viết tạo ra sẽ tự chạy trong game ngay sau khi khai báo, kể cả khi không có nơi nào gọi hàm đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khai báo hàm chỉ định nghĩa hành động. Hàm cần được gọi bởi luồng chương trình hoặc cơ chế phù hợp thì phần thân mới thực thi.

### Câu 8

Đúng hay sai: Trong Unity, `Update` là một phương thức vòng đời mà Unity có thể gọi trên một component phù hợp trong quá trình chạy.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `Update` là một phương thức vòng đời phổ biến của `MonoBehaviour`, được Unity gọi khi component hoạt động. Nó khác hàm tự định nghĩa chỉ được gọi khi có lời gọi tương ứng.

### Câu 9

**Giả sử** một biến tham chiếu `bulletPrefab` chưa được gán prefab, nhưng logic đã gọi hàm tạo bản sao từ biến đó. Nên kiểm tra điều gì đầu tiên?

A. Tăng tốc độ phi thuyền cho đến khi đạn xuất hiện  
B. Đổi tên lớp để trùng tên prefab  
C. Gán prefab hợp lệ cho tham chiếu và kiểm tra cảnh báo/null  
D. Xóa điều kiện điều khiển khỏi mọi hàm  

**Đáp án:** C. **Giải thích:** Cần xác minh tham chiếu đã được gán tới đối tượng hợp lệ trước khi dùng. Tốc độ, tên lớp và xóa điều kiện không sửa được tham chiếu rỗng.

### Câu 10

**Giả sử** nhóm muốn gọi thao tác tạo đạn tại nhiều thời điểm khác nhau mà không chép lại toàn bộ các câu lệnh. Cách tổ chức nào phù hợp nhất?

A. Gom thao tác vào hàm `Fire()` rồi gọi tại những điểm cần thiết  
B. Đổi mọi biến sang kiểu `string`  
C. Đặt toàn bộ mã trong tên file  
D. Xóa logic điều khiển để hàm tự tìm thời điểm  

**Đáp án:** A. **Giải thích:** Hàm gom hành động để có thể tái sử dụng bằng cách gọi. Đổi kiểu dữ liệu, đặt mã vào tên file hoặc bỏ điều khiển không tạo cơ chế gọi hợp lý.

### Câu 11

Trong đoạn `elapsed += Time.deltaTime;`, `Time.deltaTime` đóng vai trò gì?

A. Tham chiếu tới prefab đạn  
B. Giá trị thời gian giữa các khung hình do Unity cung cấp  
C. Tên hàm do lớp `ShipShooter` định nghĩa  
D. Kiểu dữ liệu dành riêng cho máu  

**Đáp án:** B. **Giải thích:** `Time.deltaTime` là giá trị Unity cung cấp về thời gian giữa các khung hình. Nó không tham chiếu prefab, không phải hàm tự định nghĩa trong lớp và không phải kiểu dữ liệu máu.

### Câu 12

Nêu ngắn gọn mối quan hệ giữa script C#, Unity API và tham chiếu đối tượng trong một hành vi gameplay.

**Đáp án:** Script chứa logic do lập trình viên viết. Script có thể dùng Unity API để yêu cầu engine thực hiện chức năng, đồng thời dùng tham chiếu để xác định đối tượng hoặc thành phần mà hành vi cần tác động.

### Câu 13

Vì sao nên tách hành động bắn thành hàm thay vì lặp lại cùng một nhóm câu lệnh ở nhiều vị trí?

**Đáp án:** Hàm đặt thao tác bắn ở một nơi có tên rõ nghĩa và có thể được gọi ở nhiều chỗ. Khi cần sửa hành vi, việc cập nhật tập trung cũng giảm nguy cơ các bản sao mã khác nhau.

### Câu 14

Hãy nêu một ví dụ về dữ liệu và một ví dụ về logic điều khiển có thể xuất hiện trong script phi thuyền.

**Đáp án:** `float speed` có thể lưu tốc độ tàu. Một câu `if` kiểm tra điều kiện bắn trước khi gọi `Fire()` là logic điều khiển.

## 9. Tóm tắt kiến thức

- Biến giữ giá trị; kiểu dữ liệu xác định loại giá trị và cách sử dụng phù hợp.
- Hàm gom thao tác có tên, còn logic điều khiển quyết định thao tác được gọi khi nào.
- Script C# mô tả dữ liệu hoặc hành vi; nó có thể dùng Unity API do engine cung cấp.
- Tham chiếu giúp mã làm việc với một đối tượng cụ thể và cần được thiết lập hợp lệ.
- Unity API là cầu nối để script dùng các khả năng của Unity, như vòng đời component hoặc tạo đối tượng.
- Khi đọc gameplay, hãy lần theo dữ liệu, điều kiện, lời gọi hàm và đối tượng đích để hiểu luồng hành vi.

## 10. Bài học tiếp theo

Tiếp theo là [Phát hiện và xử lý va chạm giữa tàu, đạn và vật thể](../02-xay-dung-gameplay/01-phat-hien-va-xu-ly-va-cham-giua-tau-dan-va-vat-the.md), nơi các nền tảng này được dùng để xây dựng tương tác giữa các đối tượng trong game.
