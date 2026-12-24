---
id: "flutter-dart--18"
title: "Quản lý trạng thái trong ứng dụng"
description: "Phân biệt trạng thái cục bộ và dùng chung, cập nhật giao diện bằng setState, rồi chọn cách quản lý phù hợp với độ phức tạp của ứng dụng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["flutter", "dart", "state-management", "setstate"]
objectives:
  - "Giải thích trạng thái và luồng dữ liệu một chiều trong Flutter."
  - "Phân biệt trạng thái cục bộ với trạng thái dùng chung qua phạm vi sử dụng."
  - "Vận dụng setState và nâng trạng thái lên widget cha để đồng bộ giao diện."
  - "So sánh và chọn giải pháp quản lý trạng thái theo độ phức tạp."
prerequisites:
  - "Ôn tập: Giao diện và tương tác"
assessment: true
---

# Quản lý trạng thái trong ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Trạng thái là dữ liệu có thể thay đổi và quyết định giao diện hoặc hành vi hiện tại của ứng dụng. Bài này giúp bạn đặt trạng thái đúng phạm vi, cập nhật giao diện có chủ đích và chọn cách quản lý vừa đủ cho ứng dụng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một ứng dụng không chỉ vẽ giao diện một lần: người dùng chạm nút, nhập nội dung, chọn mục hoặc chuyển màn hình, và giao diện cần phản hồi theo dữ liệu mới. Dữ liệu đang quyết định giao diện ấy được gọi là trạng thái. Nếu mỗi widget tự giữ một bản dữ liệu mà không đồng bộ, các phần giao diện có thể hiển thị thông tin mâu thuẫn. Flutter cung cấp `setState` cho trạng thái đơn giản trong một widget; khi nhiều widget cần cùng dữ liệu, ta có thể đặt dữ liệu ở widget cha hoặc dùng giải pháp quản lý trạng thái phù hợp. Đây là bước đệm để các bài tiếp theo xử lý dữ liệu mạng và lưu trữ.

## 2. Mục tiêu học tập

- [ ] Giải thích trạng thái và luồng dữ liệu một chiều trong Flutter.
- [ ] Phân biệt trạng thái cục bộ với trạng thái dùng chung qua phạm vi sử dụng.
- [ ] Vận dụng `setState` và nâng trạng thái lên widget cha để đồng bộ giao diện.
- [ ] So sánh và chọn giải pháp quản lý trạng thái theo độ phức tạp.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Giao diện và tương tác](../03-giao-dien-va-tuong-tac/06-on-tap-giao-dien-va-tuong-tac.md), nhất là cách widget nhận dữ liệu và xử lý thao tác. Hai ý cần nhớ: widget mô tả một phần giao diện; dữ liệu đầu vào có thể làm phần giao diện đó thay đổi. Trong Flutter, widget thường bất biến sau khi được tạo, còn dữ liệu có thể đổi được giữ ở một đối tượng trạng thái.

## 4. Thử đoán trước

1. Nếu chỉ một nút và một dòng chữ cần cập nhật, trạng thái nên được đặt ở đâu?
2. Nếu hai màn hình cùng hiển thị số lượng sản phẩm trong giỏ, điều gì có thể xảy ra nếu mỗi màn hình giữ một bản số riêng?
3. Khi dữ liệu thay đổi, vì sao chỉ gán một biến mới chưa chắc làm giao diện vẽ lại?

## 5. Kiến thức cốt lõi

### 5.1. Trạng thái là gì?

**State** (trạng thái) là dữ liệu thay đổi theo thời gian và ảnh hưởng đến giao diện hoặc hành vi. Ví dụ: số lượt thích, mục đang chọn, nội dung ô tìm kiếm, trạng thái bật/tắt, hoặc danh sách việc cần làm. Một hằng số như tiêu đề cố định thường không phải trạng thái, vì nó không thay đổi trong quá trình tương tác.

Trong Flutter, giao diện có thể hiểu như kết quả của dữ liệu hiện tại: dữ liệu đổi thì widget cần được dựng lại để phản ánh dữ liệu. Việc dựng lại không đồng nghĩa toàn bộ ứng dụng bị xóa rồi mở lại; framework so sánh cây widget mới với cũ và cập nhật phần cần thiết.

### 5.2. Trạng thái cục bộ và dùng chung

**Local state** (trạng thái cục bộ) chỉ cần trong một widget hoặc một vùng giao diện nhỏ. Ví dụ minh họa: một nút mở/đóng phần mô tả có thể tự quản lý biến `isExpanded`. Nếu một trạng thái được nhiều widget độc lập cần đọc hoặc cập nhật, đó là **shared state** (trạng thái dùng chung). Số sản phẩm trong giỏ hàng có thể xuất hiện ở biểu tượng trên thanh tiêu đề và ở màn hình giỏ.

| Tiêu chí | Trạng thái cục bộ | Trạng thái dùng chung |
|---|---|---|
| Phạm vi dùng | Một widget hoặc vùng nhỏ | Nhiều widget hoặc màn hình |
| Ví dụ | Mở/đóng một khối nội dung | Danh sách sản phẩm trong giỏ |
| Cách bắt đầu | Thường dùng `StatefulWidget` và `setState` | Nâng state lên cha hoặc dùng công cụ quản lý state |
| Rủi ro khi đặt sai | Widget ôm quá nhiều trách nhiệm | Nhiều bản dữ liệu lệch nhau nếu sao chép tùy tiện |

### 5.3. `setState` và `StatefulWidget`

**StatefulWidget** (widget có trạng thái) là widget có phần `State` giữ dữ liệu thay đổi. Khi dữ liệu cục bộ thay đổi, gọi `setState` để báo Flutter rằng cần dựng lại giao diện liên quan. Ví dụ:

```dart
class CounterPanel extends StatefulWidget {
  const CounterPanel({super.key});

  @override
  State<CounterPanel> createState() => _CounterPanelState();
}

class _CounterPanelState extends State<CounterPanel> {
  int count = 0;

  void increment() {
    setState(() {
      count += 1;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text('Lượt: $count'),
        ElevatedButton(onPressed: increment, child: const Text('Tăng')),
      ],
    );
  }
}
```

`setState` nhận một hàm đồng bộ. Ta cập nhật biến bên trong hàm đó; sau đó Flutter gọi lại `build` để tạo mô tả giao diện mới. Không gọi `setState` sau khi đối tượng `State` đã bị loại khỏi cây widget, chẳng hạn sau một thao tác bất đồng bộ kéo dài mà người dùng đã rời màn hình.

### 5.4. Luồng dữ liệu một chiều

**Unidirectional data flow** (luồng dữ liệu một chiều) nghĩa là dữ liệu đi theo hướng rõ ràng: widget cha truyền dữ liệu xuống widget con; widget con phát sự kiện hoặc gọi callback lên cha; nơi giữ trạng thái quyết định dữ liệu mới rồi dựng giao diện lại. Cách này giúp xác định nơi cần sửa khi giao diện không đúng.

```mermaid
flowchart TD
  A["Widget cha giữ trạng thái"] --> B["Truyền dữ liệu xuống widget con"]
  B --> C["Người dùng tạo thao tác"]
  C --> D["Callback báo sự kiện lên cha"]
  D --> A
```

### 5.5. Nâng trạng thái lên widget cha

**Lifting state up** (nâng trạng thái lên) là chuyển dữ liệu đến widget cha gần nhất mà mọi widget cần dữ liệu đó đều nằm bên dưới. Cha truyền giá trị xuống qua constructor và truyền hàm callback xuống để con báo thay đổi. Nhờ chỉ có một nơi làm chủ dữ liệu, các widget cùng hiển thị một giá trị nhất quán. Không nên nâng mọi trạng thái lên tận gốc ứng dụng nếu chỉ một khối nhỏ cần dùng.

### 5.6. Chọn giải pháp theo độ phức tạp

Không có một công cụ phù hợp cho mọi quy mô. `setState` thường đủ cho tương tác cục bộ. Khi cần phối hợp một vài widget, nâng state lên cha có thể rõ ràng hơn. Khi cây widget sâu, nhiều màn hình cùng đọc/ghi dữ liệu, hoặc quy tắc nghiệp vụ phát triển, có thể cân nhắc giải pháp quản lý state chuyên dụng như `Provider`/`ChangeNotifier`, `Riverpod`, hoặc `Bloc`. Chọn dựa trên phạm vi, khả năng bảo trì và mức quen thuộc của nhóm; không cần thêm thư viện chỉ để đổi một dòng chữ.

## 6. Giải thích chi tiết

State nên nằm gần nơi sử dụng nhất có thể, nhưng vẫn phải đủ cao để mọi phần cần nó cùng truy cập. Hãy hình dung một bộ đếm trong thẻ sản phẩm: nếu chỉ con số và nút tăng nằm trong một widget, trạng thái cục bộ giảm việc truyền dữ liệu lòng vòng. Nếu thanh tiêu đề cũng cần hiển thị tổng số, hai widget không nên tự duy trì hai số độc lập. Đặt số ở cha chung sẽ làm một nguồn dữ liệu tạo ra cả hai phần giao diện.

Việc gọi `setState` không có nghĩa “chỉ vẽ lại đúng một dòng”. Nó đánh dấu vùng `State` cần dựng lại; các widget con trong kết quả `build` có thể được tạo lại. Vì vậy, giữ `build` dễ hiểu và tránh đặt thao tác nặng hoặc tác dụng phụ vào trong đó. Tác dụng phụ như gọi mạng sẽ được học ở phần dữ liệu mạng; không nên gọi lại tùy tiện mỗi lần `build` chạy.

> [!TIP] Chọn phạm vi
> Hỏi “ai cần đọc dữ liệu này?” và “ai được phép đổi nó?”. Đặt state ở nơi nhỏ nhất trả lời được cả hai câu hỏi mà không phải tạo các bản sao lệch nhau.

> [!WARNING] Tránh cập nhật muộn
> Với callback bất đồng bộ, kiểm tra widget còn `mounted` trước khi gọi `setState`. Nếu màn hình đã đóng, cập nhật state của nó không còn hợp lệ.

```dart
Future<void> loadLabel() async {
  final result = await fetchLabel();
  if (!mounted) return;
  setState(() {
    label = result;
  });
}
```

Ví dụ trên giả định `fetchLabel` và biến `label` đã được khai báo trong lớp phù hợp. `mounted` chỉ giải quyết việc widget đã bị loại khỏi cây; nó không thay thế xử lý lỗi mạng hay trạng thái tải.

Một luồng một chiều cũng giúp kiểm thử và gỡ lỗi: thay vì lần theo nhiều nơi tự sửa dữ liệu, ta tìm nơi sở hữu state và callback nhận sự kiện. Tuy nhiên, nâng state quá cao có thể khiến nhiều widget nhận cập nhật không cần thiết và làm cấu trúc khó đọc. Khi phạm vi rộng, công cụ quản lý state có thể tách dữ liệu, sự kiện và giao diện rõ hơn, nhưng thêm khái niệm và cấu hình. Hãy bắt đầu bằng giải pháp đơn giản, rồi nâng cấp khi nhu cầu thực sự xuất hiện.

> [!NOTE] Quy tắc thực hành
> Widget con nên nhận dữ liệu cần hiển thị và thông báo sự kiện qua callback. Nơi sở hữu dữ liệu mới quyết định cách cập nhật, thay vì để nhiều widget âm thầm ghi các bản riêng.

## 7. Ví dụ minh họa

Giả sử một màn hình danh sách món có nút thêm vào giỏ. Thanh tiêu đề hiển thị tổng số món, còn từng thẻ món hiển thị nút tương tác. Cả thanh tiêu đề và danh sách cần phản ánh cùng một giỏ hàng.

1. Xác định dữ liệu: một danh sách mã món trong giỏ. Đây là state dùng chung vì nhiều phần giao diện cần biết.
2. Chọn nơi sở hữu: widget màn hình danh sách, vì nó là cha chung gần nhất của thanh tiêu đề và các thẻ món.
3. Truyền xuống: màn hình truyền số lượng hiện tại và callback thêm món cho các widget con.
4. Khi chạm nút, callback báo mã món lên cha. Cha thêm mã vào danh sách trong `setState`.
5. Flutter dựng lại giao diện từ danh sách mới. Thanh tiêu đề và thẻ món nhận dữ liệu nhất quán.

Nếu chỉ có một nút mở/đóng phần mô tả bên trong một thẻ, không cần đưa biến đó lên màn hình. Cách đặt state phụ thuộc nơi cần dùng, không phụ thuộc việc biến có vẻ quan trọng hay không.

## 8. Thực hành

Tự thiết kế một widget bộ đếm lượt đọc, có dòng hiển thị số hiện tại và nút tăng. Sau đó quyết định liệu một widget khác ở cùng màn hình cũng cần số này không; nếu có, nêu vị trí phù hợp để giữ state.

- [ ] Tạo `StatefulWidget` và biến số nguyên khởi đầu bằng 0.
- [ ] Viết hàm tăng biến trong `setState`.
- [ ] Hiển thị biến trong `Text` và nối hàm với nút.
- [ ] Giải thích khi nào biến nên được nâng lên widget cha.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Nếu chỉ bộ đếm tự hiển thị số và nút, giữ biến trong lớp `State` của bộ đếm và gọi `setState` khi tăng. Nếu một widget anh em cũng cần số, đặt biến ở cha chung; truyền số xuống cả hai widget và truyền callback cập nhật xuống nơi có nút. Cha cập nhật state một lần để các phần dùng chung giá trị.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu với giao diện** — biến là dữ liệu; widget là mô tả giao diện được tạo từ dữ liệu đó.
- **Nhầm gán biến với cập nhật giao diện** — thay biến mà không thông báo cơ chế quản lý state có thể khiến giao diện chưa dựng lại.
- **Nhầm state cục bộ với state dùng chung** — nhìn vào số widget cần đọc/ghi dữ liệu, không nhìn vào tên biến.
- **Nhầm nâng state lên với đưa mọi thứ lên gốc** — chỉ đưa dữ liệu lên cha chung gần nhất đủ phục vụ các bên liên quan.

## 10. Giải thích bằng lời của bạn

1. Hãy viết lại định nghĩa trạng thái bằng ví dụ từ một ứng dụng bạn từng dùng.
2. Nêu dấu hiệu cho thấy một dữ liệu không còn phù hợp để giữ cục bộ.
3. Mô tả bằng lời đường đi của dữ liệu và callback trong luồng một chiều.
4. Giải thích vì sao nên bắt đầu đơn giản rồi mới chọn công cụ quản lý state lớn hơn.

## 11. Câu hỏi ôn tập

### Câu 1

State trong ứng dụng Flutter là gì?

A. Dữ liệu thay đổi và có thể ảnh hưởng đến giao diện hoặc hành vi  
B. Một thư mục bắt buộc trong mọi dự án Flutter  
C. Mọi widget bất biến được dùng để dựng màn hình  
D. Một yêu cầu chỉ xuất hiện khi ứng dụng gọi API  

**Đáp án:** A. **Giải thích:** State là dữ liệu có thể thay đổi và ảnh hưởng kết quả ứng dụng; các lựa chọn còn lại nhầm state với cấu trúc dự án, widget hoặc mạng.

### Câu 2

Trường hợp nào phù hợp nhất với state cục bộ?

A. Tổng số món được dùng ở nhiều màn hình  
B. Trạng thái mở rộng của một khối nội dung trong một widget  
C. Danh sách tài khoản đăng nhập dùng toàn ứng dụng  
D. Cấu hình cần đồng bộ giữa nhiều thiết bị  

**Đáp án:** B. **Giải thích:** Trạng thái mở rộng chỉ phục vụ một vùng nhỏ; các trường hợp còn lại có phạm vi rộng hơn.

### Câu 3

Trong luồng dữ liệu một chiều, widget con thường báo thao tác làm thay đổi dữ liệu bằng cách nào?

A. Tự sửa mọi bản dữ liệu của widget cha  
B. Dựng lại toàn bộ ứng dụng bằng một lệnh riêng  
C. Gọi callback mà widget cha truyền xuống  
D. Ghi trực tiếp vào constructor của cha  

**Đáp án:** C. **Giải thích:** Callback đưa sự kiện từ con lên nơi sở hữu state; các lựa chọn khác không mô tả cơ chế một chiều thông thường.

### Câu 4

Khi hai widget anh em cần dùng chung một số lượng giỏ hàng, đâu là cách hợp lý?

A. Mỗi widget tự giữ một số lượng riêng  
B. Đặt một số bất biến trong từng widget  
C. Gọi `setState` ở cả hai widget mà không chia sẻ dữ liệu  
D. Đặt state ở cha chung rồi truyền dữ liệu và callback xuống  

**Đáp án:** D. **Giải thích:** Cha chung có thể giữ một nguồn dữ liệu và cấp cho cả hai widget; hai bản riêng dễ mất đồng bộ.

### Câu 5

Khi nào nên cân nhắc giải pháp quản lý state chuyên dụng như Provider, Riverpod hoặc Bloc? (chọn nhiều)

A. Nhiều màn hình cần đọc và cập nhật cùng dữ liệu  
B. Một tiêu đề cố định không thay đổi  
C. Cây widget sâu khiến việc truyền dữ liệu và callback khó bảo trì  
D. Một nút cục bộ chỉ bật hoặc tắt một vùng nhỏ  

**Đáp án:** A, C. **Giải thích:** Phạm vi dùng chung rộng và truyền state qua cây sâu có thể hưởng lợi từ công cụ chuyên dụng; tiêu đề cố định và tương tác nhỏ thường chưa cần.

### Câu 6

Đúng hay sai: Gọi `setState` báo Flutter dựng lại phần giao diện liên quan đến đối tượng `State` đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `setState` đánh dấu state cần dựng lại; nó không đảm bảo chỉ một dòng được cập nhật.

### Câu 7

Vì sao nên đặt state ở widget cha chung gần nhất có thể thay vì sao chép cùng dữ liệu vào nhiều widget?

**Đáp án:** Một nơi sở hữu state giúp các widget cùng hiển thị dữ liệu nhất quán và nhận cập nhật qua luồng rõ ràng. Đặt ở cha gần nhất cũng tránh nâng state lên quá cao khiến cấu trúc khó hiểu.

## 12. Tóm tắt kiến thức

- State là dữ liệu thay đổi có thể ảnh hưởng giao diện hoặc hành vi.
- State cục bộ phục vụ một vùng nhỏ; state dùng chung cần một nơi sở hữu nhất quán.
- `setState` báo Flutter dựng lại giao diện dựa trên dữ liệu mới.
- Luồng một chiều đưa dữ liệu từ cha xuống con và sự kiện qua callback lên nơi sở hữu state.
- Bắt đầu bằng giải pháp đơn giản, chỉ dùng công cụ chuyên dụng khi phạm vi hoặc độ phức tạp yêu cầu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart
- Flutter: State management; Flutter API: `State`, `setState`; Provider, Riverpod và Bloc

## 14. Bài học tiếp theo

Tiếp tục với [Gọi API và xử lý dữ liệu mạng](./02-goi-api-va-xu-ly-du-lieu-mang.md) để đưa dữ liệu từ dịch vụ bên ngoài vào ứng dụng và chuẩn bị quản lý trạng thái tải.
