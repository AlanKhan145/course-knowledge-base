---
id: "flutter-dart--19"
title: "Gọi API và xử lý dữ liệu mạng"
description: "Bạn sẽ biết cách gửi HTTP request, đọc response JSON và tổ chức xử lý lỗi mạng qua repository trong Flutter."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "http", "api"]
objectives:
  - "Giải thích được request, response và vai trò của HTTP trong giao tiếp với API."
  - "Phân biệt được các nhóm mã trạng thái HTTP thường gặp và cách xử lý chúng."
  - "Vận dụng package http để gửi request, đặt timeout và giải mã JSON an toàn."
  - "Mô tả được cách repository tách giao tiếp mạng khỏi giao diện và trạng thái."
prerequisites:
  - "Quản lý trạng thái trong ứng dụng"
assessment: true
---

# Gọi API và xử lý dữ liệu mạng
> [!SUMMARY] Tóm tắt nhanh
> Ứng dụng thường cần lấy hoặc gửi dữ liệu qua mạng, nhưng kết nối có thể chậm, thất bại hoặc trả dữ liệu không như mong đợi. Bài này trình bày cách giao tiếp HTTP, đọc JSON và gom logic mạng vào repository để các phần khác của ứng dụng sử dụng rõ ràng hơn.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ứng dụng di động có thể cần danh sách sản phẩm, bài viết hoặc hồ sơ từ máy chủ. Máy chủ thường cung cấp một **API** (giao diện lập trình ứng dụng) để ứng dụng gửi yêu cầu và nhận dữ liệu. Trong bài trước, bạn đã học rằng trạng thái mô tả dữ liệu và tình trạng hiện tại của ứng dụng; bài này tập trung vào cách dữ liệu từ mạng đi vào ứng dụng. Ta sẽ dùng HTTP, định dạng JSON và một lớp repository để giữ phần giao tiếp mạng có thể kiểm soát. Việc hiển thị trạng thái tải, thành công hay lỗi trên giao diện sẽ được học sâu hơn trong bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích được request, response và vai trò của HTTP trong giao tiếp với API.
- [ ] Phân biệt được các nhóm mã trạng thái HTTP thường gặp và cách xử lý chúng.
- [ ] Vận dụng package http để gửi request, đặt timeout và giải mã JSON an toàn.
- [ ] Mô tả được cách repository tách giao tiếp mạng khỏi giao diện và trạng thái.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Quản lý trạng thái trong ứng dụng](./01-quan-ly-trang-thai-trong-ung-dung.md). Hãy nhớ rằng trạng thái có thể thay đổi theo kết quả của một thao tác bất đồng bộ, và `Future` biểu diễn một kết quả sẽ có sau này. Khi gọi mạng, không nên giả định dữ liệu đến ngay lập tức hoặc luôn thành công.

## 4. Thử đoán trước
1. Nếu máy chủ trả mã 404, điều đó có giống mất kết nối Internet không?
2. Vì sao ứng dụng cần giới hạn thời gian chờ cho một request?
3. Nên để widget tự tạo JSON thành đối tượng hay gọi qua một lớp trung gian?

## 5. Kiến thức cốt lõi

### 5.1. HTTP, request và response
**HTTP** (giao thức truyền siêu văn bản) là một giao thức phổ biến để trao đổi dữ liệu giữa ứng dụng khách và máy chủ. Một **request** (yêu cầu) thường gồm phương thức, địa chỉ tài nguyên, các header và đôi khi có phần thân. **Response** (phản hồi) gồm mã trạng thái, header và có thể có phần thân dữ liệu.

Các phương thức thường gặp gồm `GET` để đọc dữ liệu, `POST` để gửi hoặc tạo dữ liệu, `PUT`/`PATCH` để cập nhật, và `DELETE` để yêu cầu xóa. Ý nghĩa chính xác phụ thuộc API. HTTPS là HTTP được bảo vệ bằng mã hóa truyền tải; ứng dụng nên dùng HTTPS cho dữ liệu thực tế.

```mermaid
flowchart LR
A["Ứng dụng Flutter"] --> B["HTTP request"]
B --> C["API máy chủ"]
C --> D["HTTP response"]
D --> E["Kiểm tra và chuyển dữ liệu"]
```

### 5.2. REST và tài nguyên
**REST** (kiểu kiến trúc chuyển trạng thái đại diện) tổ chức API quanh các tài nguyên có địa chỉ, chẳng hạn `/products` hoặc `/products/42`. Request kết hợp tài nguyên với phương thức HTTP: `GET /products` có thể đọc danh sách, còn `GET /products/42` có thể đọc một sản phẩm. REST không đồng nghĩa với JSON; JSON chỉ là một định dạng dữ liệu thường dùng trong response.

Một API có thể yêu cầu header như `Accept: application/json`, hoặc token xác thực trong `Authorization`. Không đặt bí mật lâu dài trực tiếp vào mã ứng dụng vì gói cài đặt có thể bị phân tích. Chi tiết đăng nhập và bảo vệ thông tin xác thực phụ thuộc thiết kế dịch vụ.

### 5.3. Mã trạng thái HTTP
Mã trạng thái cho biết kết quả ở mức giao thức. Nhóm `2xx` thường báo thành công; `3xx` liên quan chuyển hướng; `4xx` cho biết request có vấn đề hoặc không được phép; `5xx` cho biết máy chủ gặp lỗi. Một số mã hay gặp là `200` thành công, `201` tạo mới, `400` request không hợp lệ, `401` chưa xác thực, `403` bị từ chối, `404` không tìm thấy, `429` bị giới hạn tần suất, và `500` lỗi máy chủ.

| Tình huống | Ví dụ mã | Ý nghĩa thực tế |
|---|---:|---|
| Thành công | 200, 201 | Dữ liệu đã được xử lý; vẫn cần kiểm tra phần thân |
| Lỗi từ request hoặc quyền | 400, 401, 403, 404 | Có thể cần sửa dữ liệu, đăng nhập hoặc xử lý tài nguyên vắng mặt |
| Giới hạn hoặc sự cố máy chủ | 429, 500 | Có thể thử lại có kiểm soát hoặc báo lỗi phù hợp |

Đừng suy ra rằng request thành công chỉ vì đã nhận được response: hãy xem `statusCode`. Ngược lại, một lỗi HTTP như 404 vẫn là response hợp lệ ở tầng HTTP, khác với lỗi không thể kết nối máy chủ.

### 5.4. JSON và mô hình Dart
**JSON** (ký hiệu đối tượng JavaScript) là văn bản có cấu trúc gồm object, array, chuỗi, số, boolean và null. Dart cung cấp `dart:convert` để giải mã JSON. Kết quả giải mã thường là `dynamic`; cần kiểm tra kiểu và chuyển thành mô hình có tên trường rõ ràng trước khi dùng trong phần còn lại của ứng dụng.

Ví dụ JSON `{"id": 7, "title": "Ghi chú"}` có thể chuyển thành đối tượng `Article`. Khi API thay đổi trường, dữ liệu null hoặc sai kiểu có thể khiến việc chuyển đổi thất bại. Vì vậy, hàm `fromJson` nên phản ánh dữ liệu thực tế và xử lý trường tùy chọn có chủ đích.

### 5.5. Package http và bất đồng bộ
Package `http` của Dart/Flutter là một lựa chọn để gửi request; có thể dùng giải pháp tương đương nếu dự án đã chọn thư viện khác. Gọi `http.get` trả về `Future<Response>`, nên cần `await` trong hàm `async`. Thêm dependency theo cách quản lý package của dự án, sau đó import `package:http/http.dart` với bí danh để tránh nhầm kiểu `Response`.

Một thao tác mạng không nên chạy đồng bộ trên luồng giao diện. `await` giúp viết luồng xử lý dễ đọc nhưng không biến mạng thành thao tác chắc chắn thành công. Dùng `.timeout(...)` để giới hạn thời gian chờ; timeout chỉ dừng việc chờ ở phía ứng dụng, không đảm bảo máy chủ đã hủy công việc đang xử lý.

### 5.6. Repository
**Repository** (lớp truy cập dữ liệu) là nơi cung cấp các thao tác dữ liệu cho phần khác của ứng dụng, ví dụ `fetchArticles()`. Repository có thể gọi HTTP, kiểm tra mã, giải mã JSON và trả mô hình Dart. Widget hoặc bộ quản lý trạng thái gọi repository thay vì tự ghép URL và đọc JSON.

Việc này tập trung logic mạng, giúp giao diện ít phụ thuộc chi tiết API và đơn giản hóa việc thay nguồn dữ liệu. Repository không nhất thiết phải là một lớp lớn; có thể bắt đầu bằng một lớp nhỏ với trách nhiệm rõ ràng. Không nên nhét mọi logic nghiệp vụ vào repository nếu nó không liên quan đến truy cập dữ liệu.

## 6. Giải thích chi tiết
Luồng xử lý an toàn có thể chia thành các bước: tạo request, chờ response có giới hạn, kiểm tra status code, giải mã phần thân, rồi chuyển dữ liệu thành mô hình. Mỗi bước có kiểu lỗi riêng. Lỗi mạng có thể do thiết bị ngoại tuyến, DNS, kết nối bị ngắt hoặc timeout. Lỗi HTTP là máy chủ đã phản hồi với mã không thành công. Lỗi giải mã xảy ra khi phần thân không phải JSON hợp lệ hoặc không đúng cấu trúc mong đợi. Lỗi nghiệp vụ có thể nằm trong một response thành công về HTTP nhưng báo nội dung không hợp lệ theo quy ước API.

> [!TIP] Chia nhỏ lỗi
> Tách các bước kiểm tra giúp thông báo và xử lý phù hợp: lỗi kết nối có thể gợi ý kiểm tra mạng, còn 401 có thể yêu cầu xác thực lại. Không biến mọi lỗi thành một danh sách rỗng vì người dùng và phần gọi sẽ không biết dữ liệu thật sự vắng mặt hay request đã thất bại.

> [!WARNING] Timeout và thử lại
> Chỉ thử lại thao tác đọc hoặc thao tác được thiết kế idempotent một cách thận trọng. Gửi lại một `POST` tạo đơn hàng sau timeout có thể tạo bản ghi trùng nếu máy chủ đã xử lý lần đầu. Với thao tác ghi, cần quy ước phía API như khóa chống lặp hoặc xác minh kết quả trước khi thử lại.

HTTP status không thay thế việc xác thực dữ liệu. Một response 200 vẫn có thể chứa JSON sai schema. Tương tự, JSON hợp lệ không chứng minh nghiệp vụ thành công. Hãy kiểm tra các điều kiện mà API cam kết và ném hoặc trả lỗi có ý nghĩa khi dữ liệu không đáp ứng.

Trong ứng dụng thực tế, nên tránh đưa exception thô hoặc nội dung nhạy cảm lên giao diện. Repository có thể chuyển lỗi kỹ thuật thành lỗi miền ứng dụng rõ ràng hơn. Tuy nhiên, log nội bộ cũng cần tránh token và thông tin cá nhân. Bài tiếp theo sẽ dùng kết quả này để phản hồi trạng thái tải và lỗi trên giao diện.

## 7. Ví dụ minh họa
Giả sử ứng dụng ghi chú cần tải một bài viết từ API và response JSON có dạng `{"id": 7, "title": "Ghi chú"}`. Ta viết mô hình, repository và kiểm tra response. Ví dụ dưới đây minh họa cấu trúc; dự án cần khai báo package `http` trước khi dùng.

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class Article {
  const Article({required this.id, required this.title});
  final int id;
  final String title;

  factory Article.fromJson(Map<String, dynamic> json) {
    return Article(
      id: json['id'] as int,
      title: json['title'] as String,
    );
  }
}

class ArticleRepository {
  Future<Article> fetchArticle(Uri uri) async {
    final response = await http.get(uri).timeout(
      const Duration(seconds: 8),
    );
    if (response.statusCode != 200) {
      throw Exception('Không tải được bài viết');
    }
    final data = jsonDecode(response.body) as Map<String, dynamic>;
    return Article.fromJson(data);
  }
}
```

Bước một, caller tạo `Uri` cho tài nguyên cần đọc và gọi `fetchArticle`; URI được truyền vào để repository không phải tự suy đoán cấu hình môi trường. Bước hai, `http.get` gửi request và `.timeout` giới hạn thời gian chờ. Bước ba, repository chỉ tiếp tục khi status là 200; nếu không, nó báo lỗi thay vì giải mã một body không phù hợp. Bước bốn, `jsonDecode` chuyển văn bản thành map rồi `Article.fromJson` xác nhận các trường cần thiết.

Trong ứng dụng hoàn chỉnh, caller bắt các lỗi timeout, kết nối, HTTP và giải mã để cập nhật trạng thái thích hợp. Con số 8 giây trong mã là tham số minh họa có thể cấu hình, không phải chuẩn tốc độ hay khuyến nghị chung; hãy chọn theo yêu cầu dịch vụ và trải nghiệm ứng dụng.

## 8. Thực hành
Tự thiết kế một repository đọc danh sách công việc. Mỗi phần tử JSON có `id` là số nguyên và `label` là chuỗi. Chưa cần kết nối dịch vụ thật; viết khung xử lý hoặc mô tả các bước bằng Dart.

- [ ] Chọn phương thức và tài nguyên phù hợp để đọc danh sách.
- [ ] Đặt timeout cho thao tác bất đồng bộ.
- [ ] Kiểm tra status code trước khi giải mã JSON.
- [ ] Chuyển mỗi object thành mô hình Dart có kiểu rõ ràng.
- [ ] Nêu cách phân biệt lỗi mạng, lỗi HTTP và lỗi JSON.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một hướng giải là tạo `TaskItem.fromJson`, sau đó viết `TaskRepository.fetchTasks()` dùng `http.get` và timeout. Nếu status nằm ngoài nhóm thành công mà API quy định, repository ném lỗi HTTP; nếu status thành công, giải mã body thành `List<dynamic>`, ép từng phần tử thành `Map<String, dynamic>` rồi tạo mô hình. Bọc từng loại lỗi hoặc chuyển chúng thành kiểu lỗi ứng dụng để caller trình bày trạng thái phù hợp. Không trả danh sách rỗng cho mọi lỗi, vì như vậy sẽ nhầm thất bại với kết quả thật sự không có công việc.

</details>

## 9. Những lỗi thường gặp
- **Nhầm lỗi HTTP với lỗi mạng** — lỗi HTTP có response và status code; lỗi mạng có thể khiến không nhận được response.
- **Nhầm status 200 với dữ liệu luôn hợp lệ** — vẫn phải giải mã và xác thực cấu trúc JSON.
- **Nhầm timeout với máy chủ đã hủy request** — timeout giới hạn chờ ở ứng dụng, không xác nhận trạng thái xử lý phía máy chủ.
- **Nhầm repository với widget** — repository truy cập dữ liệu; widget trình bày giao diện và phát sự kiện.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả request và response bằng ví dụ lấy một tài nguyên.
2. Hãy phân biệt lỗi mạng, lỗi HTTP và lỗi giải mã JSON.
3. Vì sao cần repository ở giữa giao diện và package HTTP?
4. Khi nào thử lại request có thể gây tác dụng phụ?

## 11. Câu hỏi ôn tập

### Câu 1
Ứng dụng muốn đọc danh sách tài nguyên từ API. Phương thức HTTP nào thường phù hợp nhất?

A. GET  
B. DELETE  
C. PATCH  
D. POST  

**Đáp án:** A. **Giải thích:** GET thường dùng để đọc tài nguyên; DELETE yêu cầu xóa, PATCH cập nhật một phần, còn POST thường gửi dữ liệu hoặc tạo tài nguyên.

### Câu 2
Mã trạng thái nào thuộc nhóm lỗi máy chủ?

A. 201  
B. 404  
C. 500  
D. 302  

**Đáp án:** C. **Giải thích:** 500 thuộc nhóm 5xx, biểu thị sự cố phía máy chủ; 201 là thành công, 404 là lỗi phía request/tài nguyên, 302 là chuyển hướng.

### Câu 3
Điều gì nên làm trước khi giải mã JSON từ response?

A. Hiển thị nguyên body lên giao diện  
B. Kiểm tra status code và kỳ vọng dữ liệu  
C. Chuyển body thành chuỗi viết thường  
D. Tạo widget mới cho từng trường  

**Đáp án:** B. **Giải thích:** Cần kiểm tra response phù hợp trước khi xử lý body; các lựa chọn khác không xác nhận kết quả hay cấu trúc dữ liệu.

### Câu 4
Chọn các nhận định đúng về timeout (chọn nhiều).

A. Giới hạn khoảng thời gian ứng dụng chờ kết quả  
B. Chứng minh máy chủ chưa nhận request  
C. Có thể phát sinh dù máy chủ xử lý xong nhưng response không tới kịp  
D. Tự động làm JSON sai trở thành hợp lệ  

**Đáp án:** A, C. **Giải thích:** Timeout giới hạn thời gian chờ của caller và không cho biết chắc chắn máy chủ đã xử lý đến đâu; nó không kiểm tra hay sửa JSON.

### Câu 5
Đúng hay sai: response có mã 404 là bằng chứng thiết bị không kết nối được Internet.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** 404 là một response HTTP cho biết tài nguyên không tìm thấy theo cách máy chủ/API biểu diễn; không thể suy ra thiết bị mất kết nối.

### Câu 6
Vai trò phù hợp nhất của repository trong ứng dụng Flutter là gì?

A. Vẽ mọi nút và bố cục trên màn hình  
B. Thay thế hoàn toàn HTTP và JSON  
C. Cung cấp thao tác dữ liệu, gom logic truy cập nguồn dữ liệu  
D. Tự quyết định màu chủ đề của ứng dụng  

**Đáp án:** C. **Giải thích:** Repository che giấu chi tiết truy cập dữ liệu và cung cấp thao tác rõ ràng cho phần gọi; giao diện, giao thức và chủ đề là trách nhiệm khác.

### Câu 7
Vì sao `jsonDecode` không đủ để đảm bảo một response có thể dùng an toàn trong ứng dụng?

**Đáp án:** `jsonDecode` chỉ phân tích văn bản thành cấu trúc JSON; dữ liệu vẫn có thể thiếu trường, sai kiểu hoặc không đúng quy ước API. Ứng dụng cần chuyển đổi và kiểm tra cấu trúc thành mô hình Dart phù hợp.

## 12. Tóm tắt kiến thức
- HTTP request mang phương thức và thông tin cần thiết; response chứa status cùng dữ liệu tùy trường hợp.
- REST thường tổ chức endpoint quanh tài nguyên; JSON là định dạng phổ biến nhưng không phải REST.
- Kiểm tra status code, cấu trúc JSON và lỗi mạng như các vấn đề riêng biệt.
- Dùng package `http` hoặc giải pháp tương đương với `Future` và timeout phù hợp.
- Repository gom truy cập dữ liệu, giúp phần giao diện và trạng thái ít phụ thuộc chi tiết mạng.

## 13. Tài liệu tham khảo
- Khóa học Lập trình ứng dụng di động với Flutter và Dart.
- HTTP Semantics.
- Dart `http` package.
- Dart `dart:convert` library.
- Representational State Transfer (REST).

## 14. Bài học tiếp theo
Học tiếp [Tải dữ liệu và phản hồi giao diện](./03-tai-du-lieu-va-phan-hoi-giao-dien.md) để biểu diễn trạng thái đang tải, thành công và lỗi dựa trên kết quả repository.
