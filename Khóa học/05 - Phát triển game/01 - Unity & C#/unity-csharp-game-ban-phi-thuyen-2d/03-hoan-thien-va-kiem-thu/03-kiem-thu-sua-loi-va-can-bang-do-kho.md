---
id: "star-shooter--13"
title: "Kiểm thử, sửa lỗi và cân bằng độ khó"
description: "Bạn sẽ lập ca chơi để tìm lỗi, xác nhận bản sửa và điều chỉnh độ khó của game bắn phi thuyền."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "kiem-thu", "can-bang-gameplay"]
objectives:
  - "Giải thích cách dùng Console và Debug.Log để truy lỗi trong Unity."
  - "Liệt kê các tình huống biên về tham chiếu, va chạm, cửa sổ, thiết bị nhập và vòng đời chơi."
  - "Vận dụng quy trình ghi nhận lỗi và xác nhận bản sửa bằng ca chơi cụ thể."
  - "So sánh và điều chỉnh tốc độ, máu, nhịp sinh địch, sát thương và thời lượng power-up."
prerequisites:
  - "Tạo tài nguyên nghe nhìn nguyên bản và phản hồi gameplay"
assessment: true
---

# Kiểm thử, sửa lỗi và cân bằng độ khó

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn biến cảm giác “có vẻ chạy được” thành các ca chơi có thể lặp lại để tìm lỗi và kiểm tra bản sửa. Bạn cũng sẽ điều chỉnh những thông số ảnh hưởng trực tiếp đến nhịp chơi và độ khó.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Sau khi đã hoàn thiện hình ảnh, hiệu ứng và phản hồi gameplay, game cần được thử trong nhiều tình huống thay vì chỉ chơi một lượt thuận lợi. Một lỗi có thể chỉ xuất hiện khi tàu chạm mép màn hình, địch bị tiêu diệt cùng lúc màn chơi đổi trạng thái, hoặc người chơi nhấn nút liên tục. Kiểm thử giúp phát hiện những trường hợp đó; cân bằng giúp trò chơi tạo thử thách rõ ràng mà vẫn cho người chơi cơ hội phản ứng. Đây là bước hoàn thiện trước khi ôn tập module và chuẩn bị build ở module kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích cách dùng Console và Debug.Log để truy lỗi trong Unity.
- [ ] Liệt kê các tình huống biên về tham chiếu, va chạm, cửa sổ, thiết bị nhập và vòng đời chơi.
- [ ] Vận dụng quy trình ghi nhận lỗi và xác nhận bản sửa bằng ca chơi cụ thể.
- [ ] So sánh và điều chỉnh tốc độ, máu, nhịp sinh địch, sát thương và thời lượng power-up.

## 3. Kiến thức cần chuẩn bị

Học tiếp từ [Tạo tài nguyên nghe nhìn nguyên bản và phản hồi gameplay](./02-tao-tai-nguyen-nghe-nhin-nguyen-ban-va-phan-hoi.md). Bạn nên nhớ cách điều khiển tàu, tạo đạn và địch, xử lý va chạm, cập nhật điểm và chuyển trạng thái chơi. Hai ý cần giữ rõ: một lỗi phải mô tả được cách tái hiện; một thay đổi cân bằng nên tác động vào một nhóm thông số có chủ đích để dễ đánh giá.

## 4. Thử đoán trước

1. Khi Console hiện `NullReferenceException`, bạn cần kiểm tra những tham chiếu nào trước?
2. Nếu người chơi chết quá nhanh, có nhất thiết phải giảm máu của địch không?
3. Sau khi sửa lỗi tàu xuyên qua địch, làm sao biết bản sửa không làm đạn xuyên qua địch luôn?

## 5. Kiến thức cốt lõi

### 5.1. Từ triệu chứng đến nguyên nhân

**Testing** (kiểm thử) là chủ động chạy game theo tình huống định trước để so kết quả thực tế với kết quả mong đợi. **Debugging** (truy lỗi) là quá trình xác định nguyên nhân và sửa lỗi. Hai việc liên quan nhưng không giống nhau: kiểm thử phát hiện và mô tả vấn đề; truy lỗi lần theo dữ liệu, trạng thái và đoạn mã gây ra vấn đề.

Trong Unity, cửa sổ **Console** hiển thị lỗi biên dịch, ngoại lệ và thông điệp. **Debug.Log** ghi thông tin khi một nhánh mã chạy. Log hữu ích khi cho biết điều kiện quan trọng như trạng thái trò chơi, đối tượng va chạm hoặc giá trị biến tại thời điểm sự cố. Tránh ghi liên tục mỗi khung hình nếu không cần, vì lượng log lớn làm khó tìm dấu hiệu có ích.

```csharp
private void OnTriggerEnter2D(Collider2D other)
{
    Debug.Log($"Va chạm: {name} với {other.name}");
}
```

Đoạn mã chỉ cho biết hàm va chạm đã được gọi và đối tượng nào tham gia. Nó không tự chứng minh va chạm được xử lý đúng. Hãy kết hợp log với kết quả mong đợi của ca chơi.

### 5.2. Ca chơi và tình huống biên

**Test case** (ca kiểm thử) là một tình huống có điều kiện bắt đầu, thao tác và kết quả mong đợi. Tình huống biên nằm gần giới hạn của hệ thống: giá trị bằng không, đối tượng ở mép, thao tác xảy ra đúng lúc trạng thái đổi, hoặc nhiều sự kiện diễn ra gần nhau.

| Nhóm | Ca chơi cụ thể | Kết quả cần quan sát |
|---|---|---|
| Tham chiếu | Bắt đầu màn chơi khi prefab chưa gán đối tượng cần thiết | Không phát sinh null reference; lỗi thiếu gán được phát hiện rõ |
| Va chạm | Đạn và địch chạm nhau ở mép màn hình | Chỉ xử lý đúng mục tiêu, không xử lý lặp ngoài ý muốn |
| Nhập liệu | Giữ nút bắn, nhả nút rồi bấm lại | Tàu phản hồi theo thiết kế, không kẹt trạng thái bắn |
| Vòng đời | Chơi, thua, khởi động lại rồi chơi tiếp | Điểm, máu và trạng thái được khởi tạo đúng |
| Kích thước cửa sổ | Đổi tỷ lệ hoặc kích thước cửa sổ game | Tàu và vùng chơi vẫn dùng được, giao diện không che thao tác |

**Null reference** (tham chiếu null) xảy ra khi mã truy cập một tham chiếu chưa trỏ tới đối tượng hợp lệ. Khi Console báo lỗi này, đọc tên script và vị trí dòng được báo, rồi kiểm tra biến ở dòng đó: đã gán trong Inspector chưa, đối tượng có bị hủy trước đó không, và nhánh mã có thể chạy trước khi khởi tạo không. Không nên sửa bằng cách bỏ qua mọi trường hợp null; cần hiểu vì sao đối tượng không tồn tại.

### 5.3. Ghi lỗi và xác nhận bản sửa

Một bản ghi lỗi hữu ích gồm: tiêu đề ngắn, bước tái hiện, kết quả thực tế, kết quả mong đợi, mức ảnh hưởng và trạng thái sửa. Mức ảnh hưởng có thể mô tả bằng lời như “chặn chơi”, “làm sai điểm” hoặc “lỗi hình ảnh nhỏ”; không cần gán con số tùy tiện.

Sau khi sửa, chạy lại đúng ca đã làm lỗi. Sau đó chạy thêm ca liên quan để kiểm tra tác dụng phụ, gọi là **regression testing** (kiểm thử hồi quy). Ví dụ, sửa điều kiện va chạm của đạn thì cần thử đạn trúng địch, đạn chạm tường, địch bị hủy và chơi lại màn. Một lần chạy thành công không xác nhận được mọi đường đi trong game, nhưng xác nhận được các ca cụ thể đã thử.

### 5.4. Các thông số tạo độ khó

**Game balance** (cân bằng trò chơi) là điều chỉnh quan hệ giữa thử thách, năng lực người chơi và phần thưởng để vòng chơi có nhịp hợp lý. Trong game bắn phi thuyền, các biến chính thường gồm tốc độ tàu và địch, máu địch, nhịp sinh địch, sát thương đạn và thời lượng power-up. Chúng tương tác: địch nhanh hơn làm thời gian ngắm ngắn đi; nhịp sinh dày hơn làm nhiều địch cùng tồn tại; power-up kéo dài có thể làm phần còn lại quá dễ.

| Thông số | Tăng lên thường làm gì? | Cần quan sát |
|---|---|---|
| Tốc độ địch | Địch áp sát nhanh hơn | Người chơi còn đủ thời gian né không |
| Máu địch | Cần nhiều đòn hơn để hạ | Địch có trở nên dai và gây chậm nhịp không |
| Nhịp sinh địch | Có thêm mục tiêu trong cùng khoảng chơi | Màn hình có quá tải không |
| Sát thương người chơi | Địch bị hạ nhanh hơn | Thử thách có biến mất quá sớm không |
| Thời lượng power-up | Hiệu ứng hỗ trợ tồn tại lâu hơn | Hiệu quả có kéo dài qua phần khó dự kiến không |

Điều chỉnh từng nhóm nhỏ, ghi lại phiên bản trước và sau, rồi chơi qua cùng một đoạn. Nếu thay tốc độ, máu, sát thương và nhịp sinh cùng lúc, bạn khó biết thay đổi nào tạo ra cảm giác mới. Con số khởi đầu là giả thuyết thiết kế, không phải chân lý; cần đánh giá bằng ca chơi nhất quán và quan sát người chơi.

### 5.5. Vòng lặp kiểm thử

```mermaid
flowchart LR
A["Chọn mục tiêu"] --> B["Tạo ca chơi"]
B --> C["Chạy và quan sát"]
C --> D["Ghi lỗi hoặc cảm nhận"]
D --> E["Sửa mã hoặc thông số"]
E --> F["Chạy lại ca cũ"]
F --> C
```

Vòng lặp này áp dụng cho cả lỗi kỹ thuật lẫn độ khó. Với lỗi, mục tiêu là đối chiếu hành vi mong đợi. Với cân bằng, mục tiêu là quan sát nhịp chơi sau một thay đổi có chủ đích.

## 6. Giải thích chi tiết

Hãy phân biệt “lỗi” và “khó”. Nếu địch gây sát thương khi ở ngoài vùng va chạm nhìn thấy, đó có thể là lỗi collider hoặc tọa độ. Nếu người chơi thua vì địch sinh quá dày nhưng mọi va chạm đều đúng, đó có thể là vấn đề cân bằng. Cùng một triệu chứng như “thua nhanh” có thể có hai nguyên nhân khác nhau, vì vậy trước khi chỉnh máu hãy quan sát va chạm, tốc độ, thời điểm xuất hiện và khả năng né.

Đổi kích thước cửa sổ giúp phát hiện giả định sai về kích thước vùng chơi. Chẳng hạn, mã giới hạn tàu bằng các tọa độ cố định có thể hợp với một khung hình nhưng khiến tàu bị cắt ở tỷ lệ khác. Thử bàn phím và thiết bị nhập khác nếu dự án hỗ trợ chúng; kiểm tra thao tác giữ, nhấn nhanh, nhả nút và đổi thiết bị khi chơi. Không phải dự án nào cũng hỗ trợ mọi thiết bị, nhưng hành vi của thiết bị đã tuyên bố hỗ trợ cần được xác nhận.

Vòng đời chơi cũng cần kiểm tra: bắt đầu, chơi, thua, khởi động lại và thoát về trạng thái ban đầu. Biến tĩnh, đối tượng tồn tại qua cảnh hoặc coroutine còn chạy có thể khiến lượt sau kế thừa dữ liệu cũ. Hãy quan sát điểm, máu, địch đang tồn tại, bộ đếm sinh địch và trạng thái nút sau khi khởi động lại.

> [!TIP] Log có mục đích
> Trước khi thêm Debug.Log, xác định câu hỏi cần trả lời: “Có vào hàm va chạm không?”, “Đối tượng nào bị nhận diện?” hay “Trạng thái đã chuyển chưa?”. Xóa hoặc giảm log tạm sau khi truy xong để Console còn dễ đọc.

> [!WARNING] Không sửa theo cảm giác
> Khi game quá khó, đừng lập tức tăng máu tàu và giảm mọi chỉ số địch. Trước hết tìm đoạn chơi gây khó, ghi thao tác và quan sát nguyên nhân; nếu không, bạn có thể che lỗi va chạm bằng một thay đổi cân bằng.

> [!NOTE] Giới hạn kết luận
> Chơi thử một mình không đại diện cho mọi người chơi hoặc cấu hình máy. Ghi rõ điều kiện thử và ca đã chạy, rồi mời người khác thử khi có thể. Mỗi kết luận nên gắn với bằng chứng quan sát được.

## 7. Ví dụ minh họa

Giả sử người chơi báo rằng sau khi bấm chơi lại, tàu không bắn dù nút vẫn hoạt động ở lượt đầu.

1. **Ghi ca tái hiện:** bắt đầu màn, bắn, để tàu mất hết máu, chọn chơi lại, bấm bắn. Kết quả mong đợi là đạn được tạo như lượt đầu; kết quả thực tế là không có đạn.
2. **Quan sát Console:** tìm lỗi và log liên quan đến trạng thái game, bộ điều khiển bắn hoặc prefab đạn. Nếu có null reference, mở đúng dòng được báo và lần theo tham chiếu tại đó.
3. **Kiểm tra vòng đời:** xem khi thua, hệ thống có tắt script bắn hoặc hủy đối tượng đạn; khi chơi lại, script có được bật và tham chiếu được gán lại không.
4. **Sửa nguyên nhân:** giả sử script bắn bị tắt khi thua nhưng không bật lại. Đặt việc khởi tạo lượt mới tại một điểm rõ ràng để đặt lại trạng thái và bật điều khiển.
5. **Xác nhận:** chạy lại ca cũ. Sau đó thử khởi động lại nhiều lần, thử giữ nút và thử thua bằng va chạm khác. Ghi ca nào đã qua và ca nào còn lỗi.

Lý do kiểm tra thêm thao tác giữ nút và một cách thua khác là bản sửa có thể chỉ đúng với nhánh khởi động lại đã thử. Bằng chứng tốt là các ca liên quan đều cho kết quả dự kiến, không phải một lần bấm thành công.

## 8. Thực hành

Tạo một vòng kiểm thử ngắn cho game bắn phi thuyền. Tự chọn một vấn đề kỹ thuật có thể kiểm chứng và một vấn đề độ khó cần quan sát. Không cần thêm tính năng mới.

- [ ] Viết ba ca chơi: một ca thông thường, một tình huống biên và một ca khởi động lại.
- [ ] Với mỗi ca, ghi điều kiện bắt đầu, thao tác, kết quả mong đợi và kết quả thực tế.
- [ ] Dùng Console hoặc Debug.Log để kiểm tra một giả thuyết về tham chiếu hay va chạm.
- [ ] Chọn một thông số độ khó, thay đổi riêng thông số đó và chơi lại cùng ca.
- [ ] Ghi rõ bản sửa hoặc thay đổi đã qua ca nào; nếu còn lỗi, giữ trạng thái chưa xác nhận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một đáp án hợp lý có thể chọn lỗi đạn không gây sát thương sau khi chơi lại. Ca thường: bắt đầu và bắn trúng địch, mong đợi địch mất máu. Ca biên: bắn khi địch chạm mép vùng chơi, mong đợi một lần va chạm được xử lý đúng. Ca vòng đời: thua rồi chơi lại và bắn trúng địch, mong đợi hệ thống tiếp tục nhận va chạm. Log tên đối tượng trong `OnTriggerEnter2D` để xác nhận nhánh chạy và kiểm tra tham chiếu đích nhận sát thương. Sau khi sửa, chạy lại cả ba ca. Với cân bằng, chỉ thay nhịp sinh địch, chơi lại cùng đoạn và ghi nhận liệu người chơi có khoảng trống để né và bắn hay không; kết luận chỉ áp dụng cho các ca đã thử.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kiểm thử với truy lỗi** — kiểm thử tạo tình huống và phát hiện sai khác; truy lỗi lần theo nguyên nhân để sửa.
- **Nhầm null reference với va chạm hỏng** — null là truy cập tham chiếu không hợp lệ; va chạm có thể không xảy ra do collider, layer hoặc cấu hình sự kiện.
- **Nhầm một lần chạy qua với bản sửa đã xác nhận** — cần chạy lại ca tái hiện và các ca liên quan để kiểm tra hồi quy.
- **Nhầm tăng độ khó với tăng mọi chỉ số** — chỉnh riêng tốc độ, máu, nhịp sinh, sát thương hoặc thời lượng để hiểu tác động.

## 10. Giải thích bằng lời của bạn

1. Console và Debug.Log giúp bạn trả lời những câu hỏi truy lỗi nào?
2. Hãy nêu một tình huống biên về va chạm hoặc vòng đời chơi và kết quả mong đợi.
3. Vì sao cần chạy lại ca cũ sau khi sửa lỗi?
4. Nếu game có vẻ quá khó, bạn sẽ quan sát và điều chỉnh thông số nào trước? Vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Khi Console báo NullReferenceException tại một dòng xử lý va chạm, hành động đầu tiên phù hợp là gì?

A. Tăng máu tàu để người chơi ít gặp va chạm hơn  
B. Kiểm tra tham chiếu được dùng tại dòng lỗi và thời điểm nó được gán hoặc hủy  
C. Xóa toàn bộ collider để loại bỏ ngoại lệ  
D. Tắt Console rồi chạy lại màn chơi  

**Đáp án:** B. **Giải thích:** Cần lần theo tham chiếu tại dòng được báo và vòng đời của nó; các lựa chọn còn lại không xác định nguyên nhân.

### Câu 2

Debug.Log được dùng trong một hàm va chạm. Điều gì có thể kết luận khi log xuất hiện?

A. Mọi collider trong trò chơi đều cấu hình đúng  
B. Đối tượng nhận sát thương chắc chắn đã mất máu  
C. Game không còn lỗi ở các tình huống biên  
D. Nhánh mã chứa log đã chạy trong tình huống đó  

**Đáp án:** D. **Giải thích:** Log chứng minh nhánh chứa nó đã chạy; cần kiểm tra thêm kết quả xử lý và các tình huống khác.

### Câu 3

Một bản sửa làm đạn gây sát thương đúng ở ca tái hiện. Việc nào là kiểm thử hồi quy phù hợp?

A. Chạy lại ca cũ và thử thêm đạn chạm tường, địch bị hủy, rồi chơi lại  
B. Chỉ đổi màu đạn để dễ nhìn hơn  
C. Tăng đồng thời máu, tốc độ và sát thương của mọi đối tượng  
D. Xóa log và coi như lỗi đã được xử lý  

**Đáp án:** A. **Giải thích:** Chạy lại ca lỗi và các ca liên quan giúp kiểm tra bản sửa không làm hỏng hành vi khác.

### Câu 4

Khi muốn biết nhịp sinh địch ảnh hưởng thế nào đến độ khó, bạn nên làm gì? (chọn nhiều)

A. Ghi đoạn chơi và kết quả cần quan sát  
B. Đồng thời thay mọi thông số để thay đổi rõ rệt  
C. Điều chỉnh nhịp sinh riêng rồi chạy lại cùng ca  
D. Ghi lại thay đổi và cảm nhận quan sát được  

**Đáp án:** A, C, D. **Giải thích:** Ca nhất quán, thay đổi có kiểm soát và ghi nhận giúp liên hệ kết quả với thông số; thay mọi chỉ số cùng lúc gây khó xác định nguyên nhân.

### Câu 5

Đúng hay sai: Chỉ cần chơi qua một lần sau khi sửa lỗi là đủ xác nhận bản sửa cho mọi kích thước cửa sổ và vòng đời chơi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một lượt chỉ xác nhận tình huống đã chạy; cần thử thêm ca về kích thước cửa sổ và vòng đời nếu muốn xác nhận các hành vi đó.

### Câu 6

Giả sử tàu bị cắt khỏi màn hình khi đổi kích thước cửa sổ. Nhóm kiểm tra nào phù hợp nhất?

A. Chỉ kiểm tra âm lượng hiệu ứng bắn  
B. Tăng sát thương đạn và xem lại điểm số  
C. Kiểm tra giới hạn di chuyển và vùng chơi ở kích thước cửa sổ mới  
D. Xóa mọi đối tượng đang hoạt động rồi kết thúc  

**Đáp án:** C. **Giải thích:** Triệu chứng liên quan đến giới hạn tọa độ hoặc vùng chơi, nên cần kiểm tra chúng ở cấu hình cửa sổ mới.

### Câu 7

Vì sao không nên đổi đồng thời tốc độ địch, máu, sát thương và thời lượng power-up khi cân bằng một đoạn chơi?

**Đáp án:** Vì không thể dễ dàng biết thay đổi nào tạo ra kết quả quan sát được. Thay một thông số hoặc một nhóm có chủ đích rồi chơi lại cùng ca giúp đánh giá quan hệ nguyên nhân và kết quả rõ hơn.

## 12. Tóm tắt kiến thức

- Kiểm thử so sánh kết quả thực tế với kết quả mong đợi; truy lỗi tìm nguyên nhân của sai khác.
- Console và Debug.Log hỗ trợ quan sát lỗi, trạng thái và nhánh mã, nhưng log không tự chứng minh toàn bộ gameplay đúng.
- Ca kiểm thử cần điều kiện, thao tác và kết quả; hãy bao gồm tham chiếu, va chạm, cửa sổ, thiết bị nhập và vòng đời chơi.
- Sau khi sửa, chạy lại ca cũ và ca liên quan để kiểm tra hồi quy.
- Cân bằng tốc độ, máu, nhịp sinh địch, sát thương và thời lượng power-up bằng thay đổi có chủ đích, rồi quan sát cùng tình huống.

## 13. Tài liệu tham khảo

- Làm game bắn phi thuyền 2D bằng Unity và C#
- Unity Manual: Testing and debugging
- Unity Scripting API: Debug.Log
- Game balance

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Hoàn thiện và kiểm thử](./04-on-tap-hoan-thien-va-kiem-thu.md) để hệ thống hóa quy trình hoàn thiện, kiểm thử và cân bằng trước khi chuyển sang build và chia sẻ game.
