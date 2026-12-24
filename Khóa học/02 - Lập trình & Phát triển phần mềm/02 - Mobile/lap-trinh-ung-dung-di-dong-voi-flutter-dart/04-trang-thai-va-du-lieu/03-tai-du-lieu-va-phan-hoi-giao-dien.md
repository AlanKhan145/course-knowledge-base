---
id: "flutter-dart--20"
title: "Tải dữ liệu và phản hồi giao diện"
description: "Thiết kế trạng thái tải dữ liệu, làm mới và phân trang để giao diện Flutter phản hồi rõ ràng, an toàn."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "async-state", "pagination"]
objectives:
  - "Giải thích được các trạng thái loading, success, empty và error khi tải dữ liệu."
  - "So sánh được tải lần đầu, làm mới và tải thêm theo trang."
  - "Vận dụng được cách chống gửi lặp và cập nhật giao diện an toàn sau tác vụ bất đồng bộ."
  - "Thiết kế được phản hồi giao diện phù hợp cho các tình huống tải dữ liệu phổ biến."
prerequisites:
  - "Gọi API và xử lý dữ liệu mạng"
assessment: true
---

# Tải dữ liệu và phản hồi giao diện
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn biến kết quả tải dữ liệu thành trạng thái giao diện dễ hiểu, từ đang tải đến thành công, rỗng hoặc lỗi. Bạn cũng sẽ học cách làm mới, tải thêm dữ liệu và tránh cập nhật màn hình không còn tồn tại.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ứng dụng thường phải đợi mạng hoặc một tác vụ bất đồng bộ trước khi biết cần hiển thị gì. Nếu màn hình chỉ im lặng trong lúc chờ, người dùng khó biết ứng dụng đang làm việc hay bị treo. Khi đã có dữ liệu, giao diện vẫn cần phân biệt danh sách có nội dung với kết quả rỗng; nếu tải thất bại, cần cho biết có thể thử lại. Bài này nối việc gọi API trong [Gọi API và xử lý dữ liệu mạng](./02-goi-api-va-xu-ly-du-lieu-mang.md) với cách trình bày trạng thái và điều khiển các lần tải tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích được các trạng thái loading, success, empty và error khi tải dữ liệu.
- [ ] So sánh được tải lần đầu, làm mới và tải thêm theo trang.
- [ ] Vận dụng được cách chống gửi lặp và cập nhật giao diện an toàn sau tác vụ bất đồng bộ.
- [ ] Thiết kế được phản hồi giao diện phù hợp cho các tình huống tải dữ liệu phổ biến.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ cách một yêu cầu mạng trả về dữ liệu hoặc phát sinh ngoại lệ từ [Gọi API và xử lý dữ liệu mạng](./02-goi-api-va-xu-ly-du-lieu-mang.md). Cũng cần biết **Future** (kết quả sẽ có trong tương lai) và `async`/`await` trong Dart: hàm bất đồng bộ có thể tạm nhường quyền điều khiển khi chờ, thay vì khóa giao diện.

## 4. Thử đoán trước
1. Nếu máy chủ trả về danh sách rỗng hợp lệ, màn hình nên hiển thị lỗi hay trạng thái rỗng?
2. Khi người dùng kéo làm mới, có nên xóa ngay nội dung đang xem không?
3. Điều gì có thể xảy ra nếu người dùng rời màn hình trước khi yêu cầu mạng hoàn tất?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình trạng thái tải dữ liệu
**Loading** (đang tải) cho biết ứng dụng đang chờ dữ liệu. **Success** (thành công) nghĩa là tác vụ hoàn tất và có dữ liệu để trình bày. **Empty** (rỗng) là một kết quả thành công nhưng không có mục nào để hiển thị. **Error** (lỗi) nghĩa là không thể hoàn tất tác vụ, chẳng hạn kết nối thất bại hoặc phản hồi không dùng được.

Empty không phải một loại lỗi. Với danh sách bài viết, kết quả rỗng có thể có nghĩa là chưa có bài nào hoặc bộ lọc không tìm thấy kết quả. Người dùng cần lời giải thích và hành động tiếp theo thích hợp, như bỏ bộ lọc hoặc tạo mục mới.

```mermaid
flowchart TD
  A["Bắt đầu tải"] --> B["Loading"]
  B --> C["Success có dữ liệu"]
  B --> D["Empty"]
  B --> E["Error"]
  E --> F["Thử lại"]
  F --> B
```

Một kiểu dữ liệu trạng thái rõ ràng giúp tránh các cờ rời rạc mâu thuẫn, ví dụ `isLoading == true` cùng lúc với `hasError == true`. Dạng khái niệm có thể là `loading`, `success(data)`, `empty` và `error(message)`. Trong Flutter, bạn có thể biểu diễn bằng enum kết hợp dữ liệu hoặc các lớp trạng thái; lựa chọn cụ thể tùy quy mô ứng dụng.

### 5.2. Tải lần đầu và phản hồi tương ứng
Khi màn hình chưa có dữ liệu, trạng thái loading thường dùng chỉ báo tiến trình hoặc khung giữ chỗ. Không nên hiển thị một danh sách cũ như thể đó là kết quả mới. Khi thành công, dựng nội dung. Khi rỗng, dùng thông điệp cụ thể. Khi lỗi, trình bày thông tin dễ hiểu cùng nút thử lại nếu thao tác có thể lặp.

| Trạng thái | Điều kiện thường gặp | Phản hồi phù hợp |
|---|---|---|
| Loading | Lần tải đầu đang chờ | Chỉ báo tiến trình hoặc khung giữ chỗ |
| Success | Tải xong, danh sách có mục | Hiển thị nội dung và thao tác liên quan |
| Empty | Tải xong, danh sách không có mục | Giải thích kết quả rỗng và gợi ý hành động |
| Error | Yêu cầu thất bại | Thông báo ngắn, giữ cách thử lại nếu phù hợp |

### 5.3. Làm mới dữ liệu
**Refresh** (làm mới) là tải lại dữ liệu hiện tại theo yêu cầu của người dùng, thường qua thao tác kéo xuống hoặc nút làm mới. Nếu đã có nội dung, giữ nội dung đó trong khi làm mới và cho biết tác vụ đang diễn ra. Nếu yêu cầu mới thất bại, có thể giữ nội dung cũ kèm thông báo lỗi; người dùng vẫn có thứ để đọc và có thể thử lại.

Làm mới cần xác định rõ dữ liệu nào sẽ được thay thế. Với danh sách trang đầu, phản hồi mới thường thay thế danh sách đang hiển thị, đồng thời đặt lại trạng thái phân trang. Tránh nối kết quả làm mới vào cuối danh sách cũ vì có thể tạo bản sao hoặc thứ tự sai.

### 5.4. Phân trang cơ bản
**Pagination** (phân trang) chia tập kết quả lớn thành nhiều phần. Ứng dụng tải trang đầu, rồi tải trang tiếp theo khi người dùng gần cuối danh sách hoặc bấm nút tải thêm. Cách này giảm lượng dữ liệu cần nhận và dựng trong một lần, nhưng phải quản lý trạng thái tải trang riêng với tải ban đầu.

Một mô hình đơn giản gồm danh sách đã nhận, số trang kế tiếp hoặc dấu hiệu còn trang, và cờ `isLoadingMore`. Khi tải thêm thành công, nối mục mới vào cuối. Khi lỗi, giữ các mục cũ và cho phép thử tải thêm lần nữa. Nếu phản hồi cho biết không còn trang, ngừng yêu cầu thêm. API có thể dùng số trang, con trỏ hoặc một quy ước khác; giao diện cần theo đúng hợp đồng của API.

### 5.5. Chống gửi lặp
**Duplicate request** (yêu cầu trùng lặp) có thể xuất hiện khi người dùng nhấn nút nhiều lần, cuộn liên tục gần cuối danh sách, hoặc nhiều sự kiện cùng kích hoạt tải. Trước khi bắt đầu tác vụ, kiểm tra cờ đang tải phù hợp; đặt cờ trước khi chờ kết quả và bỏ cờ trong `finally`, kể cả khi có lỗi.

Với tải thêm, chỉ chặn các yêu cầu tải thêm đang chạy; với làm mới, có thể vô hiệu hóa hoặc gộp các lần kích hoạt liên tiếp. Cờ này cải thiện trải nghiệm và tránh công việc thừa, nhưng không thay thế kiểm tra phía máy chủ cho thao tác ghi dữ liệu quan trọng.

### 5.6. Cập nhật giao diện an toàn
**Asynchronous operation** (tác vụ bất đồng bộ) có thể hoàn tất sau khi màn hình đã bị đóng. Trong `StatefulWidget`, gọi `setState` sau `await` chỉ khi `mounted` còn đúng. Nếu đối tượng `State` không còn gắn với cây widget, việc gọi `setState` là không hợp lệ.

Ngoài vòng đời, còn có vấn đề kết quả cũ về sau kết quả mới. Ví dụ người dùng đổi từ tìm “mèo” sang “chó”; phản hồi tìm “mèo” đến muộn có thể ghi đè danh sách chó. Có thể dùng mã yêu cầu tăng dần hoặc hủy yêu cầu nếu thư viện hỗ trợ, rồi chỉ áp dụng kết quả còn mới nhất. Khi màn hình bị hủy, giải phóng tài nguyên như controller hoặc subscription theo vòng đời của chúng.

## 6. Giải thích chi tiết
Thiết kế trạng thái là quyết định về ý nghĩa, không chỉ là chọn widget. Loading lần đầu khác với tải thêm: lần đầu chưa có nội dung nên chỉ báo lớn có thể phù hợp; tải thêm nên giữ danh sách và chỉ hiện tiến trình ở cuối. Làm mới cũng khác tải đầu: người dùng thường mong nội dung hiện tại vẫn có thể đọc trong lúc chờ.

Một thiết kế thường hữu ích là quản lý hai nhóm trạng thái: trạng thái nội dung chính (`loading`, `success`, `empty`, `error`) và trạng thái phụ như `refreshing` hoặc `loadingMore`. Không nhất thiết phải tạo mọi tổ hợp thành một lớp riêng, nhưng cần quy định rõ màn hình sẽ làm gì với từng tổ hợp. Chẳng hạn, danh sách có dữ liệu và đang làm mới vẫn hiển thị danh sách; danh sách có dữ liệu nhưng tải thêm lỗi vẫn giữ nội dung và đặt nút thử lại ở cuối.

> [!TIP] Giữ nội dung cũ
> Khi làm mới hoặc tải trang kế tiếp, giữ nội dung đang có nếu nó vẫn hữu ích. Chỉ báo tiến trình ở vị trí liên quan giúp người dùng hiểu thao tác nào đang diễn ra.

Thông báo lỗi nên đủ cụ thể để người dùng hiểu bước tiếp theo nhưng không phơi bày chi tiết kỹ thuật hoặc thông tin nhạy cảm. Lỗi mạng có thể cho phép thử lại; lỗi xác thực có thể cần đăng nhập; dữ liệu rỗng thì không nên gắn nhãn “lỗi”. Phân loại lỗi chi tiết cần dựa trên hợp đồng API và cách xử lý của ứng dụng.

> [!WARNING] Kiểm tra sau await
> Sau mỗi `await`, màn hình có thể đã bị tháo khỏi cây widget. Kiểm tra `mounted` trước `setState` hoặc trước khi dùng `BuildContext` cho điều hướng, hộp thoại hay thông báo.

Dưới đây là mẫu tải lần đầu gọn. `fetchItems` là hàm bất đồng bộ do ứng dụng cung cấp; ví dụ tập trung vào vòng đời và trạng thái, không quy định thư viện mạng cụ thể.

```dart
Future<void> loadItems() async {
  setState(() {
    isLoading = true;
    errorMessage = null;
  });

  try {
    final result = await fetchItems();
    if (!mounted) return;
    setState(() {
      items = result;
      isLoading = false;
    });
  } catch (error) {
    if (!mounted) return;
    setState(() {
      errorMessage = 'Không tải được dữ liệu. Hãy thử lại.';
      isLoading = false;
    });
  }
}
```

Đoạn mã giả định `isLoading`, `errorMessage`, `items` và `fetchItems` đã được khai báo trong lớp chứa hàm. Trong ứng dụng thực tế, nên bảo đảm cờ tải được dọn cả khi màn hình mất trước khi cập nhật; cách tổ chức có thể gom việc kết thúc vào `finally`, đồng thời không gọi `setState` nếu đã unmounted. Với mã tìm kiếm có thể phát sinh nhiều yêu cầu, cần thêm cơ chế loại bỏ kết quả cũ.

## 7. Ví dụ minh họa
Giả sử một màn hình hiển thị danh sách công thức nấu ăn lấy từ API. Người dùng mở màn hình, kéo làm mới, rồi cuộn xuống để xem thêm. Ta thiết kế từng bước như sau:

1. **Mở màn hình:** ban đầu danh sách chưa có, đặt trạng thái tải lần đầu. Hiển thị chỉ báo tiến trình để người dùng biết ứng dụng đang chờ.
2. **Nhận kết quả:** nếu API trả về các công thức, lưu danh sách và hiển thị nội dung. Nếu API trả về danh sách rỗng, chuyển sang trạng thái empty với lời nhắc điều chỉnh bộ lọc. Nếu ném ngoại lệ, hiện lỗi có thể thử lại.
3. **Kéo làm mới:** giữ danh sách cũ, bật cờ làm mới và gọi lại API cho trang đầu. Khi thành công, thay danh sách cũ bằng kết quả mới và đặt trang tiếp theo về trạng thái ban đầu. Nếu thất bại, giữ danh sách, tắt cờ và báo làm mới chưa thành công.
4. **Tải thêm:** khi gần cuối danh sách, kiểm tra `isLoadingMore` và dấu hiệu còn trang. Nếu đang tải hoặc đã hết trang thì không gửi yêu cầu. Nếu tải thành công, nối mục mới; nếu lỗi, giữ nội dung và cho tải lại phần tiếp theo.
5. **Rời màn hình:** nếu một yêu cầu vừa hoàn tất, kiểm tra `mounted` trước khi cập nhật giao diện. Với yêu cầu tìm kiếm thay đổi theo từ khóa, chỉ nhận kết quả thuộc từ khóa mới nhất.

Lý do giữ danh sách khi làm mới hoặc tải thêm là nội dung cũ vẫn hữu ích trong thời gian chờ. Việc thay thế danh sách chỉ nên xảy ra khi kết quả mới của trang đầu đã sẵn sàng.

## 8. Thực hành
Tạo thiết kế trạng thái cho màn hình danh sách việc cần làm lấy từ API. Chưa cần viết toàn bộ giao diện; hãy mô tả dữ liệu và phản hồi trong các tình huống dưới đây.

- [ ] Ghi ra trạng thái khi mở màn hình lần đầu.
- [ ] Phân biệt kết quả rỗng hợp lệ với lỗi mạng.
- [ ] Mô tả cách làm mới khi đã có danh sách.
- [ ] Mô tả cách chặn hai yêu cầu tải thêm đồng thời.
- [ ] Nêu điều kiện trước khi cập nhật giao diện sau `await`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lần tải đầu dùng loading; nếu nhận danh sách rỗng thì dùng empty, còn lỗi mạng thì dùng error cùng hành động thử lại. Khi làm mới, giữ danh sách cũ và bật chỉ báo làm mới; thay danh sách sau khi tải trang đầu thành công. Tải thêm chỉ bắt đầu khi chưa có yêu cầu tải thêm đang chạy và còn trang, sau đó nối mục mới hoặc giữ danh sách nếu lỗi. Sau `await`, kiểm tra `mounted` trước `setState`; nếu có nhiều yêu cầu tìm kiếm, chỉ áp dụng kết quả mới nhất.

</details>

## 9. Những lỗi thường gặp
- **Nhầm empty với error** — empty là phản hồi thành công nhưng không có mục; error là tác vụ không hoàn tất.
- **Nhầm loading lần đầu với loading thêm** — lần đầu chưa có nội dung, còn tải thêm nên giữ danh sách hiện tại và đặt tiến trình ở cuối.
- **Nhầm làm mới với nối trang** — làm mới thay dữ liệu trang đầu; tải trang tiếp theo nối các mục mới vào danh sách.
- **Nhầm có `await` là giao diện an toàn** — tác vụ không khóa giao diện, nhưng màn hình có thể đã bị tháo hoặc kết quả cũ có thể về muộn.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bằng ví dụ vì sao empty không phải error.
2. Hãy mô tả điều gì nên xảy ra với nội dung đang xem khi làm mới.
3. Hãy giải thích cách cờ tải giúp chống gửi lặp.
4. Hãy viết lại bằng lời vì sao cần kiểm tra `mounted` sau `await`.

## 11. Câu hỏi ôn tập

### Câu 1
Một API trả về thành công với danh sách sản phẩm không có phần tử. Trạng thái phù hợp nhất là gì?

A. Empty, vì yêu cầu thành công nhưng không có mục để hiển thị  
B. Error, vì danh sách rỗng luôn cho thấy máy chủ gặp sự cố  
C. Loading, vì ứng dụng cần chờ thêm trước khi kết luận  
D. Success có dữ liệu, vì danh sách vẫn là một đối tượng hợp lệ  

**Đáp án:** A. **Giải thích:** Empty mô tả kết quả thành công không có mục; danh sách rỗng tự nó không chứng minh có lỗi.

### Câu 2
Khi người dùng làm mới danh sách đang hiển thị, cách phản hồi nào thường hợp lý?

A. Xóa danh sách và hiện màn hình trắng cho đến khi yêu cầu xong  
B. Giữ nội dung cũ, báo đang làm mới rồi thay bằng kết quả mới khi thành công  
C. Nối kết quả mới vào cuối danh sách để không mất dữ liệu nào  
D. Đánh dấu lỗi ngay khi yêu cầu mới chưa trả lời  

**Đáp án:** B. **Giải thích:** Nội dung hiện tại vẫn hữu ích trong lúc chờ; dữ liệu trang đầu mới thường thay thế danh sách cũ khi đã tải thành công.

### Câu 3
(chọn nhiều) Những cách nào giúp hạn chế yêu cầu tải thêm trùng lặp?

A. Bắt đầu tải thêm mỗi lần sự kiện cuộn được gọi, không cần kiểm tra trạng thái  
B. Kiểm tra cờ đang tải thêm trước khi bắt đầu yêu cầu  
C. Đặt cờ tải trước khi chờ và dọn cờ sau khi tác vụ kết thúc  
D. Cho mọi yêu cầu cùng ghi kết quả vào danh sách bất kể thứ tự hoàn tất  

**Đáp án:** B, C. **Giải thích:** Cờ ngăn tác vụ tải thêm thứ hai khởi động khi tác vụ trước còn chạy; dọn cờ sau khi hoàn tất để lần sau có thể tiếp tục.

### Câu 4
Đúng hay sai: Sau `await`, một `StatefulWidget` luôn còn gắn với cây widget nên có thể gọi `setState` trực tiếp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Màn hình có thể bị tháo trong lúc chờ; cần kiểm tra `mounted` trước khi cập nhật trạng thái.

### Câu 5
Phản hồi nào phù hợp nhất khi tải trang kế tiếp thất bại nhưng danh sách trước đó đã có nội dung?

A. Xóa toàn bộ danh sách vì một phần tải mới không thành công  
B. Chuyển cả màn hình về loading lần đầu và ẩn nội dung cũ  
C. Giữ các mục hiện có và cho người dùng thử tải thêm lần nữa  
D. Nối một mục rỗng để giữ vị trí cuộn không đổi  

**Đáp án:** C. **Giải thích:** Lỗi của trang tiếp theo không làm mất giá trị của các mục đã tải; có thể hiển thị lỗi ở cuối danh sách và cho thử lại.

### Câu 6
Một người dùng đổi từ khóa tìm kiếm trước khi phản hồi của từ khóa cũ về. Vì sao cần chỉ áp dụng kết quả mới nhất?

A. Để phản hồi cũ đến muộn không ghi đè kết quả của từ khóa hiện tại  
B. Để mọi phản hồi đều được nối vào danh sách và giữ nguyên thứ tự  
C. Để chuyển lỗi mạng thành một trạng thái empty có thể sử dụng  
D. Để yêu cầu mới không cần chờ dữ liệu từ máy chủ  

**Đáp án:** A. **Giải thích:** Các tác vụ bất đồng bộ có thể hoàn tất không theo thứ tự khởi chạy; kết quả của từ khóa cũ không còn phù hợp với giao diện hiện tại.

### Câu 7
Nêu ngắn gọn sự khác nhau giữa trạng thái empty và error, và một phản hồi phù hợp cho mỗi trạng thái.

**Đáp án:** Empty là yêu cầu thành công nhưng không có mục để hiển thị, nên giao diện có thể giải thích rằng chưa có kết quả và gợi ý điều chỉnh bộ lọc. Error là yêu cầu không hoàn tất, nên giao diện cần thông báo dễ hiểu và cho thử lại nếu thao tác có thể lặp.

## 12. Tóm tắt kiến thức
- Loading, success, empty và error diễn tả các kết quả khác nhau; empty là thành công không có mục.
- Lần tải đầu, làm mới và tải thêm cần chỉ báo riêng vì chúng ảnh hưởng đến nội dung đang có khác nhau.
- Phân trang giữ danh sách cũ, nối trang mới khi thành công và dừng khi không còn trang.
- Cờ đang tải giúp ngăn yêu cầu lặp; cần được dọn cả khi tác vụ thất bại.
- Sau tác vụ bất đồng bộ, kiểm tra vòng đời widget và tránh để kết quả cũ ghi đè dữ liệu mới.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart
- Flutter: `StatefulWidget` và `State`
- Dart: `Future`, `async` và `await`
- Các mẫu giao diện tải dữ liệu và phân trang

## 14. Bài học tiếp theo
Tiếp tục với [Lưu trữ cục bộ và tùy chọn ngoại tuyến](./04-luu-tru-cuc-bo-va-tuy-chon-ngoai-tuyen.md) để tìm hiểu cách ứng dụng giữ và dùng dữ liệu khi không thể luôn dựa vào kết nối mạng.
