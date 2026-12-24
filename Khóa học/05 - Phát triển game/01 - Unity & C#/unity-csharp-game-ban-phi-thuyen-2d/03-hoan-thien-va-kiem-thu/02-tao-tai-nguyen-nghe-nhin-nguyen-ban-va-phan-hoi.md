---
id: "star-shooter--12"
title: "Tạo tài nguyên nghe nhìn nguyên bản và phản hồi gameplay"
description: "Bạn sẽ tạo bộ hình ảnh, âm thanh nguyên bản và kết nối chúng với hành động gameplay để mỗi thao tác có phản hồi rõ ràng."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "audio", "gameplay-feedback"]
objectives:
  - "Giải thích cách phong cách hình ảnh và tên game tạo bản sắc riêng."
  - "Liệt kê các tài nguyên hình ảnh và âm thanh cần có cho game bắn phi thuyền."
  - "Vận dụng quy trình nhập, sắp lớp, tạo animation, particle và chỉnh âm lượng trong Unity."
  - "Thiết kế phản hồi nghe nhìn đồng bộ với hành động gameplay."
prerequisites:
  - "Hoàn thiện hình ảnh và hiệu ứng hậu kỳ"
assessment: true
---

# Tạo tài nguyên nghe nhìn nguyên bản và phản hồi gameplay
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn tạo tài nguyên nghe nhìn mang bản sắc riêng và gắn chúng với hành động trong game. Phản hồi đúng lúc khiến người chơi hiểu điều vừa xảy ra và cảm nhận gameplay rõ hơn.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở bài trước, bạn đã hoàn thiện hình ảnh và hiệu ứng hậu kỳ để trò chơi trông chỉn chu hơn. Bước tiếp theo là xây dựng hình, âm thanh và phản hồi riêng cho game, thay vì dựa vào tài nguyên của một trò chơi khác. Một viên đạn rời nòng, một kẻ địch trúng đòn hay một lần nhận power-up đều có thể được thể hiện bằng hình ảnh, âm thanh và chuyển động phối hợp. Bài này nằm trước giai đoạn kiểm thử, vì tài nguyên và phản hồi cần được kiểm tra cùng gameplay thực tế.

## 2. Mục tiêu học tập
- [ ] Giải thích cách phong cách hình ảnh và tên game tạo bản sắc riêng.
- [ ] Liệt kê các tài nguyên hình ảnh và âm thanh cần có cho game bắn phi thuyền.
- [ ] Vận dụng quy trình nhập, sắp lớp, tạo animation, particle và chỉnh âm lượng trong Unity.
- [ ] Thiết kế phản hồi nghe nhìn đồng bộ với hành động gameplay.

## 3. Kiến thức cần chuẩn bị
Đọc [Hoàn thiện hình ảnh và hiệu ứng hậu kỳ](./01-hoan-thien-hinh-anh-va-hieu-ung-hau-ky.md) để nhớ rằng hiệu ứng hậu kỳ chỉ là một phần của diện mạo tổng thể. Bạn nên biết cách mở dự án Unity, chọn đối tượng trong Scene và gắn component. Hai khái niệm hữu ích là **sprite** (ảnh 2D dùng trong game) và **prefab** (mẫu đối tượng có thể tái sử dụng). Nếu chưa quen chúng, phần thực hành vẫn hướng dẫn theo từng bước.

## 4. Thử đoán trước
1. Vì sao âm thanh bắn nên phát đúng lúc viên đạn được tạo ra thay vì phát ngẫu nhiên theo thời gian?
2. Nếu sprite vụ nổ luôn nằm dưới nền, người chơi sẽ nhận thấy điều gì?
3. Bạn có thể dùng những dấu hiệu nào để báo rằng tàu vừa nhận power-up?

## 5. Kiến thức cốt lõi

### 5.1. Đặt tên game và chọn phong cách hình ảnh
Tên game nên dễ nhận biết và phù hợp với cảm giác bạn muốn tạo. Phong cách hình ảnh là tập hợp lựa chọn nhất quán như bảng màu, hình khối, độ tương phản và cách vẽ. Ví dụ minh họa: game tên “Vệ Binh Tinh Vân” có thể dùng tàu góc cạnh, nền tối và điểm nhấn cyan; một game vui nhộn có thể chọn hình tròn, màu tươi và hiệu ứng mềm. Đây là lựa chọn thiết kế, không phải quy tắc bắt buộc.

Hãy chọn phong cách trước khi tạo hàng loạt tài nguyên. Nếu mỗi sprite dùng một kiểu viền hoặc tỷ lệ khác nhau, màn chơi sẽ trông như ghép từ nhiều bộ không liên quan. Tên game, hình ảnh và âm thanh nên cùng truyền tải một ý tưởng.

### 5.2. Lập danh sách tài nguyên nguyên bản
Tài nguyên hình ảnh cơ bản gồm phi thuyền người chơi, địch, đạn, nền và UI (giao diện người dùng). Có thể tự vẽ bằng công cụ đồ họa hoặc tạo hình bằng hình khối đơn giản rồi tinh chỉnh. Âm thanh nên có cho bắn, trúng đòn, nhận power-up và kết thúc. Bạn có thể tự tạo âm thanh điện tử hoặc thu âm những tiếng ngắn rồi xử lý phù hợp.

Dùng tên game, hình và âm thanh do bạn tự tạo; không sao chép tài nguyên của game gốc. Hãy lưu file nguồn riêng để có thể sửa lại, đồng thời xuất bản phù hợp để Unity sử dụng. Chẳng hạn, hình tĩnh thường xuất thành PNG; âm thanh có thể dùng WAV hoặc định dạng nén tương thích với dự án. Cấu hình nhập phù hợp phụ thuộc kích thước, chất lượng mong muốn và nền tảng đích.

### 5.3. Nhập và tổ chức tài nguyên trong Unity
Đưa file vào thư mục Assets của dự án, rồi đặt tên và nhóm theo chức năng như Sprites, Audio và VFX. Chọn texture sprite phù hợp khi nhập hình 2D; nếu ảnh chứa nhiều hình trong một tấm, thiết lập chế độ nhiều sprite và cắt từng phần. Kiểm tra kích thước, độ trong suốt và điểm neo trước khi kéo sprite vào Scene.

**sorting layer** (lớp sắp xếp hình ảnh) quyết định nhóm hình nào được vẽ trước hoặc sau. Ví dụ, nền nằm phía sau tàu, còn hiệu ứng trúng đòn có thể nằm phía trước tàu. Sắp lớp không thay đổi va chạm hay vị trí vật lý; nó chỉ giúp hình ảnh có thứ tự nhìn hợp lý. Độ ưu tiên trong cùng một lớp có thể được điều chỉnh bằng Order in Layer.

### 5.4. Animation, particle và âm lượng
**animation** (hoạt ảnh) là thay đổi hình hoặc thuộc tính theo thời gian, chẳng hạn sprite tàu nhấp nháy khi bị đánh. **particle system** (hệ hạt) tạo nhiều phần tử nhỏ như tia sáng, mảnh vỡ hoặc khói. Dùng animation cho trạng thái có chủ đích, còn particle phù hợp với hiệu ứng ngắn, phân tán. Giữ hiệu ứng gọn để không che mục tiêu hoặc làm rối màn hình.

**AudioSource** (nguồn phát âm thanh) phát clip trong Scene hoặc trên đối tượng; **AudioListener** (bộ nghe âm thanh) thường đặt trên camera để nhận âm thanh. Mức âm lượng cần cân bằng để tiếng bắn lặp lại không lấn tiếng nhận power-up hoặc thông báo kết thúc. Có thể điều chỉnh âm lượng của AudioSource và kiểm tra khi nhiều nguồn phát đồng thời.

### 5.5. Đồng bộ phản hồi với hành động
Phản hồi gameplay là dấu hiệu nghe nhìn cho biết một hành động đã xảy ra hoặc có kết quả. Tín hiệu nên gắn với sự kiện thật: bắn thành công thì có đạn và tiếng bắn; trúng đòn thì có chớp hoặc particle và âm thanh va chạm; nhận power-up thì có hiệu ứng nổi bật; kết thúc thì có tín hiệu riêng. Một hiệu ứng không khớp trạng thái có thể khiến người chơi hiểu sai, chẳng hạn tiếng trúng đòn phát dù đạn không gây sát thương.

```mermaid
flowchart LR
A["Hành động gameplay"] --> B["Sự kiện được xác nhận"]
B --> C["Phản hồi hình ảnh"]
B --> D["Phản hồi âm thanh"]
C --> E["Người chơi nhận biết kết quả"]
D --> E
```

## 6. Giải thích chi tiết
Hình ảnh thường cho biết vị trí và phạm vi của sự kiện, còn âm thanh củng cố cảm giác và giúp nhận biết sự kiện ngoài vùng nhìn trực tiếp. Hai kênh phối hợp tốt khi cùng mô tả một kết quả. Nếu tàu nhặt vật phẩm nhưng chỉ phát tiếng nổ, người chơi khó biết đó là phần thưởng hay nguy hiểm. Hãy dùng tín hiệu có tính nhất quán: âm thanh sáng và hiệu ứng hướng lên có thể gợi cảm giác nhận được vật phẩm, trong khi một cú chớp ngắn cùng âm thanh va chạm báo hiệu trúng đòn.

Đồng bộ không nhất thiết nghĩa là mọi hiệu ứng phải kết thúc cùng lúc. Âm thanh bắn có thể ngắn hơn hoạt ảnh đạn bay; điều quan trọng là thời điểm bắt đầu phù hợp với hành động, và hiệu ứng tồn tại đủ để người chơi nhận ra. Nếu âm thanh được phát trước khi kiểm tra điều kiện bắn, người chơi có thể nghe tiếng bắn dù vũ khí đang hồi chiêu. Hãy phát phản hồi sau khi gameplay xác nhận hành động hợp lệ.

Trong Unity, đặt AudioSource trên đối tượng hoặc quản lý âm thanh tập trung tùy quy mô. Với một prototype nhỏ, một AudioSource trên tàu có thể phát tiếng bắn; tiếng va chạm có thể phát từ đối tượng địch hoặc một bộ phát hiệu ứng. Nếu nhiều tiếng ngắn chồng lên nhau, cân nhắc cách phát cho phép nhiều clip cùng tồn tại thay vì liên tục thay clip đang phát. Khi địch bị hủy ngay lập tức, âm thanh gắn với địch có thể bị cắt; có thể phát âm thanh từ đối tượng hiệu ứng tồn tại ngắn hoặc dùng trình quản lý âm thanh.

> [!TIP] Làm theo lớp
> Tạo một hiệu ứng nhỏ trước, ví dụ chớp khi trúng đòn. Kiểm tra vị trí, thứ tự vẽ và thời điểm, rồi mới thêm âm thanh. Cách này giúp tìm nguyên nhân dễ hơn nếu có gì không đúng.

> [!WARNING] Tránh dồn tín hiệu
> Nhiều âm thanh lớn và particle sáng cùng xuất hiện có thể che mất thông tin quan trọng. Giảm âm lượng, thời lượng hoặc số hạt nếu người chơi khó nhìn thấy đạn và địch.

> [!NOTE] Kiểm tra tài nguyên
> Tài nguyên nguyên bản vẫn cần được kiểm tra về độ rõ, kích thước và tính nhất quán. Một sprite có nền đục ngoài ý muốn hoặc âm thanh quá nhỏ đều làm phản hồi kém hiệu quả.

Giới hạn kỹ thuật cũng cần được cân nhắc. Ảnh lớn hoặc nhiều hạt có thể tốn tài nguyên hơn; số lượng hiệu ứng phù hợp tùy thiết bị và cách triển khai. Không có một mức âm lượng hay kích thước sprite tối ưu cho mọi game. Hãy đánh giá trong cảnh chơi thật, trên cấu hình mà bạn dự định hỗ trợ.

## 7. Ví dụ minh họa
Giả sử bạn muốn thể hiện tàu địch bị trúng đạn.

1. Tạo một sprite tia sáng hoặc vụ nổ nhỏ theo phong cách game. Lý do: hình cần tương phản với nền và dễ nhận ra trong thời gian ngắn.
2. Nhập sprite vào Unity, đặt nó trong lớp hiệu ứng phía trên tàu địch, rồi tạo prefab hiệu ứng. Lý do: mọi lần trúng đòn có thể dùng cùng một thiết lập hiển thị.
3. Tạo một particle ngắn với ít hạt, đặt vị trí phát tại điểm va chạm, và thêm clip âm thanh trúng đòn vào AudioSource của hiệu ứng. Lý do: hình và âm thanh cùng bắt đầu khi sự kiện va chạm được xác nhận.
4. Gọi hiệu ứng sau khi logic sát thương xác nhận viên đạn chạm mục tiêu. Nếu địch còn máu, hiệu ứng chỉ báo trúng; nếu địch bị hạ, có thể dùng một hiệu ứng kết thúc khác. Lý do: phản hồi phải phù hợp kết quả gameplay.
5. Chạy thử trong cảnh có nền, tàu và đạn. Quan sát xem hiệu ứng có bị che, có kéo dài quá mức hoặc âm thanh có lấn tiếng khác không; chỉnh sorting layer, thời lượng và âm lượng tương ứng.

## 8. Thực hành
Tạo một bộ phản hồi cho hành động bắn và nhận power-up. Dùng tài nguyên do bạn tự vẽ hoặc tạo, không dùng tài nguyên của game gốc.

- [ ] Chọn tên game và viết một câu mô tả phong cách hình ảnh.
- [ ] Tạo hoặc phác thảo sprite tàu, địch, đạn, nền và một thành phần UI.
- [ ] Tạo hoặc thu âm tiếng bắn, trúng đòn, nhận power-up và kết thúc.
- [ ] Nhập ít nhất một sprite và một clip âm thanh vào Unity, kiểm tra cách chúng hiển thị hoặc phát.
- [ ] Đặt thứ tự sắp lớp để nền ở phía sau tàu và hiệu ứng ở lớp dễ nhìn.
- [ ] Nối âm thanh bắn với lần bắn hợp lệ; nối hiệu ứng nhận power-up với lúc trạng thái power-up được áp dụng.
- [ ] Chạy thử và điều chỉnh âm lượng, animation hoặc particle nếu tín hiệu khó nhận biết.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải khả thi là chọn phong cách pixel với bảng màu giới hạn, tạo sprite tàu, địch và đạn theo cùng kích thước tương đối, rồi đặt nền ở lớp sau tàu. Tiếng bắn chỉ phát sau khi lệnh bắn được chấp nhận. Khi power-up thực sự được áp dụng, tạo một chớp sáng ngắn và phát clip riêng. Kiểm tra trong Scene đang chơi để chắc chắn hiệu ứng không che đạn, âm thanh không quá lấn át và các dấu hiệu không xuất hiện khi sự kiện chưa xảy ra.

</details>

## 9. Những lỗi thường gặp
- **Nhầm sorting layer với thứ tự va chạm** — sorting layer chỉ điều khiển hình được vẽ trước sau, còn va chạm phụ thuộc collider và logic vật lý.
- **Nhầm animation với particle** — animation thay đổi hình hoặc thuộc tính theo thời gian; particle tạo các phần tử nhỏ phân tán.
- **Nhầm có âm thanh là đã phản hồi tốt** — âm thanh cần đúng sự kiện, đúng thời điểm và cân bằng âm lượng.
- **Nhầm hiệu ứng đẹp với hiệu ứng hữu ích** — hiệu ứng phải giúp người chơi nhận ra kết quả mà không che gameplay.

## 10. Giải thích bằng lời của bạn
1. Vì sao tên game và phong cách hình ảnh nên được quyết định trước khi tạo nhiều sprite?
2. Hãy mô tả cách sorting layer giúp một cảnh 2D dễ đọc hơn.
3. Nêu sự khác nhau giữa animation và particle bằng ví dụ trong game bắn phi thuyền.
4. Chọn một hành động gameplay và giải thích cách đồng bộ hình ảnh, âm thanh với hành động đó.

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào phù hợp nhất để giữ nền phía sau tàu trong game 2D?

A. Sorting layer và thứ tự vẽ phù hợp  
B. Collider lớn hơn tàu  
C. Tăng âm lượng AudioSource  
D. Thêm Rigidbody2D vào nền  

**Đáp án:** A. **Giải thích:** sorting layer điều khiển thứ tự hiển thị; collider, âm lượng và Rigidbody2D không quyết định hình nào được vẽ trước.

### Câu 2
Khi nào nên phát tiếng bắn để phản hồi đúng gameplay?

A. Mỗi khi một giây trôi qua  
B. Khi lệnh bắn được xác nhận hợp lệ  
C. Ngay khi Scene được tải  
D. Khi bất kỳ địch nào xuất hiện  

**Đáp án:** B. **Giải thích:** tiếng bắn cần đi cùng hành động bắn thật; các thời điểm còn lại không đảm bảo người chơi đã bắn.

### Câu 3
Những mục nào là tài nguyên hình ảnh cơ bản cần cân nhắc cho game bắn phi thuyền? (chọn nhiều)

A. Sprite phi thuyền người chơi  
B. Địch và đạn  
C. Nền và UI  
D. Chỉ một logo, không cần hình trong game  

**Đáp án:** A, B, C. **Giải thích:** tàu, địch, đạn, nền và UI đều là các thành phần hình ảnh được nêu; logo đơn lẻ không thay thế chúng.

### Câu 4
Đúng hay sai: Particle system phù hợp để tạo các phần tử nhỏ như tia sáng hoặc mảnh vỡ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** hệ hạt thường dùng cho các phần tử nhỏ phân tán; animation có thể điều khiển thay đổi hình hoặc thuộc tính theo thời gian.

### Câu 5
Bạn phát hiện tiếng nhận power-up xuất hiện dù vật phẩm chưa được nhặt. Điều chỉnh nào hợp lý nhất?

A. Phát tiếng khi Scene khởi động để chuẩn bị sẵn  
B. Gắn tiếng vào mọi viên đạn của người chơi  
C. Chỉ phát sau khi logic xác nhận power-up được áp dụng  
D. Tăng âm lượng để người chơi hiểu rõ hơn  

**Đáp án:** C. **Giải thích:** phản hồi chỉ nên xuất hiện khi sự kiện gameplay đã xảy ra; tăng âm lượng hay gắn vào sự kiện khác không sửa được sự lệch trạng thái.

### Câu 6
Điều gì giúp bộ tài nguyên nghe nhìn tạo cảm giác nhất quán? (chọn nhiều)

A. Dùng bảng màu và cách vẽ có chủ đích  
B. Chọn âm thanh phù hợp ý nghĩa hành động  
C. Thay đổi phong cách tùy từng sprite  
D. Đồng bộ thời điểm phản hồi với sự kiện  

**Đáp án:** A, B, D. **Giải thích:** tính nhất quán đến từ lựa chọn phong cách, âm thanh phù hợp và phản hồi đúng lúc; đổi phong cách tùy tiện làm bộ tài nguyên rời rạc.

### Câu 7
Vì sao cần kiểm tra âm lượng và hiệu ứng trong cảnh chơi thật?

**Đáp án:** Vì nhiều nguồn âm thanh và hình ảnh có thể chồng lên nhau, khiến tín hiệu quan trọng bị lấn át hoặc che khuất. Kiểm tra trong cảnh chơi giúp điều chỉnh mức âm lượng, thời lượng và thứ tự hiển thị theo tình huống thực tế.

## 12. Tóm tắt kiến thức
- Chọn tên game và phong cách hình ảnh riêng trước khi tạo bộ tài nguyên.
- Tự tạo sprite tàu, địch, đạn, nền, UI cùng âm thanh cho các sự kiện chính.
- Nhập và tổ chức tài nguyên cẩn thận; dùng sorting layer để kiểm soát thứ tự hiển thị.
- Animation, particle và AudioSource phục vụ các loại phản hồi khác nhau.
- Chỉ phát phản hồi khi gameplay xác nhận sự kiện; cân bằng tín hiệu để người chơi dễ hiểu.

## 13. Tài liệu tham khảo
- Làm game bắn phi thuyền 2D bằng Unity và C#
- Unity Manual: Sprites, Sorting Layers, Animation, Particle System và Audio
- Unity Scripting API: AudioSource

## 14. Bài học tiếp theo
Đọc [Kiểm thử, sửa lỗi và cân bằng độ khó](./03-kiem-thu-sua-loi-va-can-bang-do-kho.md) để kiểm tra các phản hồi mới trong nhiều tình huống chơi và điều chỉnh độ khó dựa trên trải nghiệm thực tế.
