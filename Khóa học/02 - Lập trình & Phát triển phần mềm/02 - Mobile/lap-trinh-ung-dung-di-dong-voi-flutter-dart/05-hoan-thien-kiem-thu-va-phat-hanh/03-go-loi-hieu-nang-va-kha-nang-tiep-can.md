---
id: "flutter-dart--25"
title: "Gỡ lỗi, hiệu năng và khả năng tiếp cận"
description: "Bạn sẽ biết cách lần theo lỗi bằng DevTools, nhận diện điểm nghẽn giao diện và cải thiện khả năng tiếp cận trong ứng dụng Flutter."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "debugging", "performance", "accessibility"]
objectives:
  - "Giải thích cách phối hợp log, breakpoint và Flutter DevTools để tìm lỗi."
  - "Nhận diện rebuild thừa và vận dụng cách tối ưu danh sách, hình ảnh phù hợp."
  - "Kiểm tra tương phản, nhãn trợ năng và kích thước chữ trong giao diện."
prerequisites:
  - "Quyền thiết bị và tích hợp nền tảng"
assessment: true
---

# Gỡ lỗi, hiệu năng và khả năng tiếp cận

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn bạn tìm nguyên nhân lỗi và điểm nghẽn bằng công cụ quan sát, sau đó cải thiện giao diện để chạy mượt và dễ dùng hơn với nhiều người.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một ứng dụng có thể chạy đúng trong tình huống đơn giản nhưng vẫn gặp lỗi khi dữ liệu thay đổi, danh sách dài hoặc người dùng tăng cỡ chữ. Gỡ lỗi giúp tìm nguyên nhân thay vì sửa phỏng đoán; tối ưu hiệu năng tập trung vào phần thực sự gây chậm. Khả năng tiếp cận giúp nhiều người, kể cả người dùng trình đọc màn hình hoặc cần chữ lớn, hiểu và thao tác với giao diện. Bài này nối tiếp việc tích hợp quyền và khả năng nền tảng, trước khi bạn chuẩn bị bản build để phát hành.

## 2. Mục tiêu học tập

- [ ] Giải thích cách phối hợp log, breakpoint và Flutter DevTools để tìm lỗi.
- [ ] Nhận diện rebuild thừa và vận dụng cách tối ưu danh sách, hình ảnh phù hợp.
- [ ] Kiểm tra tương phản, nhãn trợ năng và kích thước chữ trong giao diện.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Quyền thiết bị và tích hợp nền tảng](./02-quyen-thiet-bi-va-tich-hop-nen-tang.md). Hãy nhớ rằng trạng thái là dữ liệu làm giao diện thay đổi, còn widget mô tả một phần giao diện tại thời điểm hiện tại. Khi một thao tác thiết bị hoặc yêu cầu mạng thất bại, cần quan sát cả lỗi lẫn trạng thái giao diện được tạo ra sau đó.

## 4. Thử đoán trước

1. Nếu một màn hình giật khi cuộn, bạn sẽ kiểm tra điều gì trước khi thay đổi mã?
2. Một biểu tượng chỉ có hình ảnh có đủ để người dùng trình đọc màn hình hiểu nút làm gì không?
3. Vì sao log hữu ích nhưng chưa chắc cho biết chính xác biến đổi nào dẫn tới lỗi?

## 5. Kiến thức cốt lõi

### 5.1. Tìm lỗi bằng nhiều góc quan sát

**Debugging** (gỡ lỗi) là quá trình tái hiện vấn đề, thu thập dấu hiệu, khoanh vùng nguyên nhân, sửa và kiểm tra lại. Log ghi lại sự kiện hoặc giá trị có ích; breakpoint (điểm dừng) tạm dừng chương trình tại dòng được chọn để xem biến và luồng thực thi. Flutter DevTools là bộ công cụ hỗ trợ quan sát ứng dụng đang chạy, gồm các góc nhìn về cây widget, hiệu năng, bộ nhớ và nhật ký tùy phiên bản/cấu hình.

| Công cụ | Giúp trả lời | Giới hạn |
|---|---|---|
| Log | Sự kiện nào xảy ra, thông báo lỗi nào xuất hiện? | Có thể thiếu ngữ cảnh hoặc quá nhiều dòng gây nhiễu. |
| Breakpoint | Giá trị và nhánh điều kiện ra sao tại một thời điểm? | Chỉ hữu ích khi tái hiện được đường chạy trong phiên gỡ lỗi. |
| DevTools | Widget nào đang được dựng, tài nguyên hay khung hình có bất thường? | Cần biết đang xem chỉ số nào; phép đo có thể thay đổi theo thiết bị và chế độ chạy. |

Ví dụ log Dart: `debugPrint('Đang tải mục: ${items.length}');`. Chỉ ghi dữ liệu cần thiết; không ghi bí mật như token truy cập. Đặt breakpoint tại nơi cập nhật trạng thái hoặc ngay trước nhánh nghi ngờ, rồi bước qua từng lệnh để theo dõi nguyên nhân.

### 5.2. Rebuild và hiệu năng

**Rebuild** (dựng lại giao diện) là việc Flutter tạo lại mô tả widget khi có thay đổi. Rebuild không mặc nhiên là lỗi; Flutter được thiết kế để dựng widget thường xuyên. Cần tìm vùng cập nhật quá rộng hoặc công việc nặng bị lặp trong quá trình dựng. DevTools có thể giúp kiểm tra cây widget và dấu hiệu hiệu năng. Hãy đo trong tình huống phù hợp, thay đổi từng điểm rồi quan sát lại.

Một **performance bottleneck** (điểm nghẽn hiệu năng) là phần giới hạn tốc độ hoặc độ mượt tổng thể. Một danh sách dài dựng toàn bộ phần tử cùng lúc có thể tốn tài nguyên. Với nội dung cuộn, `ListView.builder` tạo phần tử khi cần hiển thị:

```dart
ListView.builder(
  itemCount: items.length,
  itemBuilder: (context, index) {
    final item = items[index];
    return ListTile(title: Text(item.title));
  },
)
```

Đưa dữ liệu đúng phần tử vào builder, tránh thực hiện xử lý tốn kém lặp lại không cần thiết mỗi lần dựng. Tối ưu ảnh bằng cách chọn kích thước phù hợp vùng hiển thị, tránh giải mã ảnh quá lớn cho ô nhỏ; cân nhắc tải trễ khi danh sách có nhiều ảnh. Không thể kết luận một giải pháp luôn nhanh hơn nếu chưa xét kích thước dữ liệu, thiết bị và cách dùng.

### 5.3. Khả năng tiếp cận

**Accessibility** (khả năng tiếp cận) là thiết kế để người dùng với các khả năng và cách tương tác khác nhau vẫn nhận biết, hiểu và điều khiển được ứng dụng. Kiểm tra **contrast** (độ tương phản) giữa chữ và nền để nội dung dễ phân biệt. Không truyền đạt trạng thái chỉ bằng màu sắc; có thể bổ sung nhãn hoặc biểu tượng có ý nghĩa.

**Semantic label** (nhãn ngữ nghĩa/trợ năng) mô tả mục đích của thành phần cho công nghệ hỗ trợ. Nút chỉ chứa biểu tượng cần nhãn rõ như “Tìm kiếm” thay vì tên tệp biểu tượng hoặc nội dung mơ hồ. Kiểm tra với trình đọc màn hình để biết thứ tự đọc và nhãn thực tế.

**Text scaling** (thay đổi cỡ chữ) cho phép người dùng tăng chữ theo nhu cầu hệ thống. Không khóa chữ ở kích thước cố định một cách cứng nhắc. Kiểm tra màn hình ở cỡ chữ lớn: tiêu đề có tràn không, nút có còn bấm được, nội dung có bị che không? Bố cục linh hoạt và cho phép cuộn thường hữu ích hơn việc cắt bớt nội dung.

```mermaid
flowchart TD
  A["Tái hiện vấn đề"] --> B["Quan sát log và breakpoint"]
  B --> C["Khoanh vùng bằng DevTools"]
  C --> D["Sửa một nguyên nhân"]
  D --> E["Kiểm tra lại hiệu năng và khả năng tiếp cận"]
```

## 6. Giải thích chi tiết

Bắt đầu bằng cách mô tả điều kiện gây lỗi: thao tác nào, màn hình nào, dữ liệu nào, kết quả mong muốn và kết quả thực tế. Nếu lỗi không tái hiện ổn định, log có mốc sự kiện hoặc trạng thái liên quan có thể giúp tìm mẫu chung. Khi đã khoanh vùng dòng mã, breakpoint cho phép kiểm tra giả định như chỉ số có vượt phạm vi, dữ liệu có rỗng, hay nhánh lỗi có được chạy. Sau sửa, tái hiện đúng quy trình ban đầu để xác nhận.

Khi giao diện chậm, tách cảm giác “chậm” thành quan sát cụ thể: cuộn giật, mở màn hình trễ, hay ảnh xuất hiện muộn. DevTools cung cấp dữ liệu để điều tra, nhưng không thay thế việc kiểm tra trên thiết bị và tình huống sử dụng phù hợp. Phép đo trong chế độ debug có thể khác bản release; con số cũng phụ thuộc phiên bản Flutter, dữ liệu, phần cứng và điều kiện chạy. Tránh tối ưu dựa trên một dấu hiệu đơn lẻ.

> [!TIP] Tối ưu có căn cứ
> Ghi lại biểu hiện, đo hoặc quan sát, sửa một điểm, rồi đo lại cùng thao tác. Cách này giúp biết thay đổi nào có ích và hạn chế làm mã khó hiểu vì tối ưu sớm.

Rebuild là cơ chế bình thường. Nếu một vùng nhỏ đổi trạng thái nhưng cả màn hình lớn làm lại nhiều công việc, có thể chia widget theo trách nhiệm hoặc giới hạn vùng phụ thuộc trạng thái. Tuy nhiên, thêm nhiều lớp widget không tự động làm ứng dụng nhanh hơn. Ưu tiên mã dễ đọc và dùng công cụ để xác định chỗ tốn kém.

> [!WARNING] Không bỏ qua người dùng
> Giao diện đẹp ở cỡ chữ mặc định chưa đủ. Khi chữ phóng to hoặc trình đọc màn hình hoạt động, nội dung và hành động vẫn cần có tên, thứ tự hợp lý và không bị che khuất.

Với ảnh, kích thước tệp, kích thước điểm ảnh, định dạng và cách tải đều có thể ảnh hưởng tài nguyên. Không cần tải ảnh chất lượng cao hơn vùng hiển thị nếu không có lý do. Với danh sách, tạo phần tử theo nhu cầu giúp tránh dựng lượng lớn nội dung ngoài màn hình, nhưng mỗi hàng vẫn nên tránh công việc nặng không cần thiết.

## 7. Ví dụ minh họa

Giả sử màn hình danh sách sản phẩm cuộn giật và nút yêu thích chỉ có biểu tượng trái tim. Xử lý theo từng bước:

1. **Tái hiện:** mở danh sách, cuộn qua các sản phẩm và ghi nhận lúc nào giật. Kiểm tra xem danh sách đang tạo phần tử theo nhu cầu hay dựng toàn bộ cùng lúc.
2. **Quan sát:** dùng DevTools xem widget và dấu hiệu hiệu năng; thêm log tạm thời cho số mục hoặc sự kiện tải ảnh. Không ghi dữ liệu nhạy cảm.
3. **Khoanh vùng:** nếu mỗi hàng thực hiện xử lý ảnh lặp lại hoặc danh sách dựng nhiều mục, chuyển sang `ListView.builder` và giảm công việc không cần trong `itemBuilder`. So sánh lại cùng thao tác.
4. **Sửa khả năng tiếp cận:** đặt nhãn cho nút yêu thích, chẳng hạn “Thêm vào mục yêu thích” hoặc “Bỏ khỏi mục yêu thích” tùy trạng thái. Kiểm tra trình đọc màn hình đọc đúng hành động.
5. **Kiểm tra chữ và màu:** tăng cỡ chữ, xem tên sản phẩm có tràn và nút có bị che không; kiểm tra chữ trên nền để nội dung dễ phân biệt.

Lý do không sửa tất cả cùng lúc là để có thể liên hệ kết quả quan sát với từng thay đổi. Nếu cuộn vẫn giật, tiếp tục tìm điểm nghẽn thay vì giả định việc dùng builder đã giải quyết mọi nguyên nhân.

## 8. Thực hành

Tạo một màn hình danh sách gồm nhiều mục, mỗi mục có tiêu đề, ảnh và nút biểu tượng. Không cần thêm package. Hãy làm các việc sau:

- [ ] Dùng `ListView.builder` để tạo mục theo nhu cầu.
- [ ] Thêm log có ích cho thao tác tải hoặc thay đổi trạng thái, không ghi dữ liệu nhạy cảm.
- [ ] Đặt breakpoint ở nơi cập nhật trạng thái và quan sát giá trị liên quan.
- [ ] Mở Flutter DevTools và xác định một điều có thể kiểm tra về cây widget hoặc hiệu năng.
- [ ] Gán nhãn trợ năng mô tả hành động cho nút biểu tượng.
- [ ] Tăng cỡ chữ trên thiết bị hoặc môi trường kiểm thử, rồi sửa phần tràn hay bị che.
- [ ] Kiểm tra độ tương phản chữ và nền; không dùng màu làm dấu hiệu duy nhất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```dart
ListView.builder(
  itemCount: items.length,
  itemBuilder: (context, index) {
    final item = items[index];
    return ListTile(
      leading: Image.network(item.imageUrl, fit: BoxFit.cover),
      title: Text(item.title),
      trailing: IconButton(
        tooltip: item.isFavorite
            ? 'Bỏ khỏi mục yêu thích'
            : 'Thêm vào mục yêu thích',
        icon: Icon(item.isFavorite ? Icons.favorite : Icons.favorite_border),
        onPressed: () => toggleFavorite(item.id),
      ),
    );
  },
)
```

`items`, `toggleFavorite` và các thuộc tính trong ví dụ là dữ liệu/hàm có sẵn của màn hình. Trong ứng dụng thật, cần xử lý trạng thái tải hoặc lỗi ảnh phù hợp. Sau đó dùng breakpoint và DevTools để kiểm tra hành vi, thử cỡ chữ lớn và xác nhận nhãn nút được công nghệ hỗ trợ nhận biết.

</details>

## 9. Những lỗi thường gặp

- **Nhầm log với breakpoint** — log ghi dấu vết để xem lại; breakpoint dừng chương trình cho phép kiểm tra trạng thái tại chỗ.
- **Nhầm rebuild với lỗi hiệu năng** — rebuild thường xuyên là bình thường; chỉ tối ưu khi vùng dựng hoặc công việc lặp lại gây vấn đề quan sát được.
- **Nhầm dùng builder là đủ tối ưu** — builder tạo phần tử theo nhu cầu, nhưng ảnh quá lớn hoặc xử lý nặng trong mỗi hàng vẫn có thể gây chậm.
- **Nhầm nhãn trợ năng với văn bản hiển thị** — nhãn cần mô tả đúng hành động cho công nghệ hỗ trợ; một biểu tượng đẹp không tự nói lên ý nghĩa.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả quy trình bạn dùng để lần từ biểu hiện lỗi đến nguyên nhân.
2. Nêu khác biệt giữa log và breakpoint bằng một ví dụ.
3. Vì sao cần quan sát trước khi tối ưu rebuild, danh sách hoặc ảnh?
4. Bạn sẽ kiểm tra nhãn, tương phản và cỡ chữ ra sao trước khi coi giao diện sẵn sàng?

## 11. Câu hỏi ôn tập

### Câu 1

Công cụ nào phù hợp nhất khi bạn muốn dừng chương trình tại dòng cập nhật trạng thái và xem giá trị biến?

A. Breakpoint trong phiên gỡ lỗi  
B. Tăng kích thước ảnh đầu vào  
C. Đổi màu nền màn hình  
D. Chỉ xem giao diện sau khi đóng ứng dụng  

**Đáp án:** A. **Giải thích:** Breakpoint dừng luồng thực thi để kiểm tra giá trị tại thời điểm đó; các lựa chọn còn lại không cung cấp khả năng này.

### Câu 2

Khi một danh sách dài dựng nhiều phần tử, cách nào phù hợp để tạo mục khi cần hiển thị?

A. Bọc toàn bộ danh sách bằng một nút bấm  
B. Dùng `ListView.builder` với `itemCount` và `itemBuilder`  
C. Chuyển mọi tiêu đề thành ảnh  
D. Ghi từng mục ra log mỗi khung hình  

**Đáp án:** B. **Giải thích:** `ListView.builder` tạo các phần tử theo nhu cầu cuộn; các cách khác không giải quyết việc dựng danh sách hiệu quả.

### Câu 3

Giả sử một nút chỉ có biểu tượng kính lúp. Cải thiện nào giúp người dùng trình đọc màn hình hiểu mục đích nút?

A. Tăng độ phân giải của biểu tượng  
B. Đổi màu biểu tượng theo chủ đề  
C. Thêm nhãn trợ năng “Tìm kiếm”  
D. Đặt nút ở cuối danh sách  

**Đáp án:** C. **Giải thích:** Nhãn mô tả hành động cho công nghệ hỗ trợ; màu sắc hoặc vị trí không thay thế tên có ý nghĩa.

### Câu 4

Chọn nhiều: Những việc nào giúp điều tra màn hình cuộn giật một cách có căn cứ?

A. Tái hiện cùng thao tác và ghi nhận biểu hiện  
B. Đổi ngẫu nhiên nhiều widget cùng lúc  
C. Quan sát DevTools và khoanh vùng công việc lặp  
D. Sửa một điểm rồi kiểm tra lại cùng tình huống  

**Đáp án:** A, C, D. **Giải thích:** Tái hiện, quan sát và thay đổi có kiểm soát giúp xác định nguyên nhân; đổi nhiều thứ ngẫu nhiên khiến khó biết điều gì tác động.

### Câu 5

Đúng hay sai: Mọi lần rebuild widget đều chứng minh ứng dụng đang có lỗi hiệu năng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Rebuild là hoạt động bình thường của Flutter. Chỉ cần điều tra khi có dấu hiệu vấn đề và xác định công việc gây tốn kém.

### Câu 6

Khi kiểm tra hỗ trợ cỡ chữ lớn, điều gì cần quan sát?

A. Chỉ xem màu của thanh trạng thái  
B. Bỏ tiêu đề để nội dung vừa màn hình  
C. Khóa cỡ chữ để bố cục không đổi  
D. Kiểm tra tràn chữ, nội dung bị che và khả năng cuộn  

**Đáp án:** D. **Giải thích:** Cỡ chữ lớn có thể làm nội dung tràn hoặc che hành động; cần bảo đảm người dùng vẫn đọc và thao tác được.

### Câu 7

Tự luận ngắn: Hãy nêu một quy trình ngắn để xử lý lỗi giao diện và một điều cần kiểm tra về khả năng tiếp cận.

**Đáp án:** Tôi tái hiện lỗi, dùng log hoặc breakpoint để khoanh vùng, quan sát DevTools, sửa một nguyên nhân rồi kiểm tra lại cùng tình huống. Tôi cũng kiểm tra nhãn trợ năng, độ tương phản và giao diện khi tăng cỡ chữ.

## 12. Tóm tắt kiến thức

- Log, breakpoint và Flutter DevTools cung cấp các góc nhìn khác nhau để tìm nguyên nhân.
- Rebuild là bình thường; hãy xác định điểm nghẽn trước khi tối ưu.
- `ListView.builder` tạo phần tử theo nhu cầu, còn ảnh cần phù hợp vùng hiển thị.
- Nhãn trợ năng cần diễn đạt hành động; tương phản và cỡ chữ cần được kiểm tra thực tế.
- Sửa từng điểm và tái kiểm tra giúp hiểu rõ tác động của thay đổi.

## 13. Tài liệu tham khảo

- Lập trình ứng dụng di động với Flutter và Dart
- Flutter DevTools
- Flutter accessibility và semantics
- Dart debugging

## 14. Bài học tiếp theo

Tiếp tục với [Build, cấu hình và phát hành ứng dụng](./04-build-cau-hinh-va-phat-hanh-ung-dung.md) để đưa những cải thiện đã kiểm tra vào quy trình tạo bản ứng dụng phù hợp môi trường phát hành.
