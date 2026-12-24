---
id: "kientruc-backend--07"
title: "Modular monolith với Java và Spring Boot"
description: "Bạn sẽ thiết kế ranh giới module trong một ứng dụng Spring Boot và kiểm tra để module chỉ truy cập dữ liệu qua giao diện được phép."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "java", "spring-boot"]
objectives:
  - "Giải thích modular monolith và phân biệt ranh giới module logic với ranh giới triển khai."
  - "Tổ chức module theo miền nghiệp vụ bằng package và interface nội bộ."
  - "Vận dụng quy tắc quản lý phụ thuộc và giao dịch giữa module đơn hàng và thanh toán."
  - "Liệt kê cách kiểm tra module không truy cập trái phép dữ liệu của module khác."
prerequisites:
  - "Nhược điểm, ngưỡng chuyển đổi và cải thiện monolith"
assessment: true
---

# Modular monolith với Java và Spring Boot

> [!SUMMARY] Tóm tắt nhanh
> Modular monolith giữ ứng dụng trong một đơn vị triển khai nhưng chia code thành các module có ranh giới rõ. Cách này giúp phát triển và vận hành đơn giản như monolith, đồng thời hạn chế phụ thuộc rối khi hệ thống lớn dần.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một monolith có thể vẫn khó bảo trì nếu mọi phần cùng đọc, ghi và gọi lẫn nhau. Mô-đun hóa giải quyết vấn đề tổ chức bên trong, không nhất thiết chia ứng dụng thành nhiều dịch vụ. Bài này thuộc Module 2, sau phần nhận diện hạn chế và cải thiện monolith, trước phần ôn tập. Ta sẽ dùng ứng dụng bán hàng để thiết kế hai module đơn hàng và thanh toán bằng Java cùng Spring Boot.

## 2. Mục tiêu học tập

- [ ] Giải thích modular monolith và phân biệt ranh giới module logic với ranh giới triển khai.
- [ ] Tổ chức module theo miền nghiệp vụ bằng package và interface nội bộ.
- [ ] Vận dụng quy tắc quản lý phụ thuộc và giao dịch giữa module đơn hàng và thanh toán.
- [ ] Liệt kê cách kiểm tra module không truy cập trái phép dữ liệu của module khác.

## 3. Kiến thức cần chuẩn bị

Nên ôn [Nhược điểm, ngưỡng chuyển đổi và cải thiện monolith](./02-nhuoc-diem-nguong-chuyen-doi-va-cai-thien-monolith.md). Hãy nhớ monolith thường được build và triển khai như một đơn vị; lời gọi giữa các phần trong cùng tiến trình thường là lời gọi nội bộ. **Miền nghiệp vụ** là một nhóm khái niệm và quy tắc cùng phục vụ một trách nhiệm, chẳng hạn xử lý vòng đời đơn hàng.

## 4. Thử đoán trước

1. Nếu module thanh toán cần biết một đơn hàng tồn tại, nó nên đọc trực tiếp bảng đơn hàng hay gọi qua một giao diện?
2. Hai module nằm trong cùng ứng dụng có bắt buộc phải dùng chung giao dịch cơ sở dữ liệu không?
3. Chia code thành package đã đủ để ngăn truy cập trái phép chưa?

## 5. Kiến thức cốt lõi

### 5.1. Modular monolith là gì?

**Modular monolith** (nguyên khối mô-đun hóa) là một ứng dụng được triển khai như một khối, nhưng bên trong có các module được phân chia theo trách nhiệm và có quy tắc phụ thuộc. Người dùng thường chỉ thấy một ứng dụng; đội phát triển nhìn thấy những khu vực nghiệp vụ riêng.

Điểm khác biệt nằm ở chất lượng ranh giới nội bộ. Một monolith có package tên đẹp nhưng mọi lớp vẫn gọi mọi lớp khác thì chưa có mô-đun hóa thực chất. Module cần sở hữu quy tắc nghiệp vụ và cách lưu dữ liệu của mình; phần khác chỉ tương tác qua **giao diện công khai của module** (module public interface).

### 5.2. Chia theo miền nghiệp vụ

Ví dụ cửa hàng có thể có module `orders` quản lý tạo đơn, dòng hàng và trạng thái đơn; module `payments` quản lý yêu cầu thanh toán, kết quả và trạng thái giao dịch. Chia theo nghiệp vụ giúp đặt quy tắc ở nơi có trách nhiệm giải thích chúng. Đừng chia chỉ theo loại kỹ thuật như một package chứa toàn bộ controller, một package chứa mọi repository, vì khi ấy một thay đổi nghiệp vụ phải lần theo nhiều khu vực và ranh giới trách nhiệm dễ mờ.

### 5.3. Package là ranh giới tổ chức; API là ranh giới sử dụng

Một cấu trúc đơn giản có thể là:

```text
com.shop
  orders
    api
    internal
  payments
    api
    internal
  application
```

Package `api` chứa kiểu và thao tác module khác được phép dùng. `internal` chứa entity, repository, dịch vụ và chi tiết triển khai riêng. Tùy quy mô, có thể dùng một module Java riêng hoặc package trong cùng module Maven/Gradle. Package giúp người đọc hiểu ý định, nhưng nếu lớp nội bộ vẫn để public thì Java có thể không ngăn được mọi lời gọi. Cần kết hợp quy ước, giới hạn khả kiến, cấu hình build và kiểm tra tự động.

### 5.4. Hướng phụ thuộc và lời gọi

**Quản lý phụ thuộc** (dependency management) ở cấp kiến trúc nghĩa là quyết định module nào được biết module nào. Một quy tắc dễ giữ là ứng dụng điều phối gọi API của module; module không gọi ngược vào chi tiết nội bộ của nhau. Nếu cần dữ liệu, module sở hữu dữ liệu trả thông tin cần thiết qua API.

```mermaid
flowchart LR
  A["Ứng dụng điều phối"] --> B["API đơn hàng"]
  A --> C["API thanh toán"]
  B --> D["Dữ liệu đơn hàng nội bộ"]
  C --> E["Dữ liệu thanh toán nội bộ"]
  C --> B
```

Sơ đồ có thể biểu diễn việc thanh toán hỏi API đơn hàng để xác thực hoặc lấy thông tin cần thiết. Trong thiết kế khác, ứng dụng điều phối có thể gọi cả hai API. Điều cần tránh là module thanh toán lấy repository đơn hàng hoặc tự sửa bảng đơn hàng.

### 5.5. Dữ liệu và giao dịch

Mỗi module nên chịu trách nhiệm ghi dữ liệu thuộc miền của mình. Có thể dùng chung một hệ quản trị cơ sở dữ liệu, nhưng quyền sở hữu logic vẫn tách biệt: bảng hay repository đơn hàng thuộc module đơn hàng; dữ liệu giao dịch thanh toán thuộc module thanh toán. Không để module khác cập nhật trực tiếp chỉ vì cùng kết nối database.

**Giao dịch ACID** là giao dịch có tính nguyên tử, nhất quán, cô lập và bền vững. Trong một ứng dụng đơn thể, Spring có thể thực hiện giao dịch cơ sở dữ liệu qua nhiều lời gọi nội bộ nếu các thao tác nằm trong cùng phạm vi giao dịch và dùng cùng tài nguyên giao dịch. Tuy vậy, không nên mặc định mọi tương tác module đều phải nằm trong một giao dịch lớn. Cần chọn ranh giới theo quy tắc nghiệp vụ và hậu quả khi một bước thất bại.

### 5.6. Kiểm tra ranh giới

Một module bị xâm phạm khi code khác dùng repository, entity hoặc bảng nội bộ thay vì API. Có thể giảm nguy cơ bằng cách để lớp nội bộ ở phạm vi package, chỉ công khai API cần thiết, đặt quy tắc phụ thuộc trong công cụ kiểm tra kiến trúc, và rà soát cấu hình module build. Kiểm tra nên bắt cả phụ thuộc sai chiều lẫn truy cập trực tiếp dữ liệu.

## 6. Giải thích chi tiết

Mô-đun hóa hữu ích khi một monolith bắt đầu có nhiều chức năng, thay đổi ở khu vực này thường gây lỗi khu vực khác, hoặc nhiều người cùng làm và cần hiểu ai chịu trách nhiệm cho quy tắc nào. Nó giữ được một quy trình build/deploy chính và lời gọi nội bộ đơn giản, trong khi làm codebase dễ đọc, kiểm thử và thay đổi hơn. Đây là bước cải thiện monolith, không phải cam kết chuyển thành microservices.

Ranh giới tốt không đồng nghĩa module hoàn toàn không biết gì về nhau. Đơn hàng và thanh toán có quan hệ nghiệp vụ; điều quan trọng là quan hệ đó đi qua một hợp đồng nhỏ, rõ, thay vì phụ thuộc vào cấu trúc lưu trữ của nhau. Hợp đồng nên trả những thông tin cần thiết, chẳng hạn mã đơn và số tiền phải thu, thay vì phơi toàn bộ entity.

> [!TIP] Giữ API nhỏ
> Đưa vào API công khai đúng thao tác mà module khác cần. Mỗi phương thức công khai thêm vào đều là một phụ thuộc mà sau này cần duy trì.

Giao dịch là lựa chọn thiết kế, không phải công tắc tự động bảo đảm toàn bộ quy trình bán hàng. Nếu tạo đơn và ghi nhận thanh toán cùng database trong một thao tác đồng bộ, một giao dịch chung có thể phù hợp, nhưng kéo dài phạm vi giao dịch hoặc gom quá nhiều module sẽ làm chúng phụ thuộc chặt. Nếu thanh toán qua cổng bên ngoài, giao dịch database không thể tự hoàn tác thao tác đã xảy ra ở hệ thống đó. Khi ấy cần trạng thái và quy trình xử lý thất bại phù hợp; phần này sẽ được học sâu hơn trong kiến trúc phân tán.

> [!WARNING] Không nhầm package với bảo vệ
> Tên package `internal` tự nó không phải cơ chế bảo mật. Nếu mã khác vẫn truy cập được lớp hoặc repository, ranh giới chỉ là lời hứa của đội ngũ. Hãy kiểm tra bằng quy tắc kiến trúc hoặc giới hạn visibility trong cấu trúc Java/module build.

Khi tải tăng, monolith vẫn có thể chạy nhiều instance giống nhau sau load balancer. Nhưng các instance thường cùng chứa mọi module, nên khó scale riêng phần thanh toán hay tìm kiếm. Khi nhiều team cần phát hành độc lập hoặc ranh giới vận hành đòi hỏi tách riêng, có thể đánh giá việc tách dịch vụ. Đừng tách chỉ vì số lượng module tăng; cần cân nhắc năng lực vận hành, dữ liệu, giao tiếp mạng và nhu cầu triển khai độc lập.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có API tạo đơn và thanh toán. Ta muốn module thanh toán kiểm tra số tiền trước khi bắt đầu giao dịch, nhưng không được đọc bảng đơn hàng trực tiếp.

1. **Xác định quyền sở hữu.** Module `orders` tạo đơn, tính tổng và quản lý trạng thái đơn. Module `payments` tạo yêu cầu thanh toán và lưu kết quả giao dịch.
2. **Định nghĩa giao diện nhỏ.** Module đơn hàng cung cấp thao tác đọc thông tin cần để thanh toán. API trả về dữ liệu bất biến, không trả repository hay entity để module khác sửa.
3. **Gọi qua API.** Dịch vụ thanh toán gọi `OrderQuery`; nếu không có đơn hoặc số tiền không khớp, nó từ chối yêu cầu.
4. **Ghi dữ liệu đúng nơi.** Thanh toán lưu trạng thái của mình. Khi cần cập nhật trạng thái đơn, nó gọi thao tác công khai của module đơn hàng hoặc để lớp điều phối gọi cả hai theo quy tắc đã chọn.
5. **Chặn đường tắt.** Không công khai `OrderRepository`; kiểm tra kiến trúc để package `payments` không phụ thuộc `orders.internal`.

Mã phác thảo phần API và lời gọi:

```java
package com.shop.orders.api;

import java.math.BigDecimal;
import java.util.Optional;

public interface OrderQuery {
    Optional<OrderPaymentInfo> findPaymentInfo(String orderId);
}

public record OrderPaymentInfo(String orderId, BigDecimal amount) {}
```

```java
package com.shop.payments.internal;

import com.shop.orders.api.OrderQuery;
import java.math.BigDecimal;

public class PaymentService {
    private final OrderQuery orders;

    public PaymentService(OrderQuery orders) {
        this.orders = orders;
    }

    public boolean amountMatches(String orderId, BigDecimal amount) {
        return orders.findPaymentInfo(orderId)
                .map(info -> info.amount().compareTo(amount) == 0)
                .orElse(false);
    }
}
```

Trong Spring Boot, có thể đăng ký implementation của `OrderQuery` như bean và inject vào `PaymentService`. Mã chỉ minh họa hợp đồng và hướng phụ thuộc; chưa mô tả toàn bộ cấu hình ứng dụng. Cả hai vẫn chạy trong cùng tiến trình, nhưng module thanh toán không cần biết đơn hàng được lưu bằng bảng hay repository nào.

## 8. Thực hành

Thiết kế ranh giới cho ứng dụng đặt hàng gồm module đơn hàng và thanh toán. Viết ra API mà thanh toán cần, dữ liệu mỗi module sở hữu và cách ngăn truy cập trái phép.

- [ ] Nêu trách nhiệm riêng của hai module.
- [ ] Chọn thông tin đơn hàng tối thiểu cần trả qua API.
- [ ] Chỉ ra một lời gọi bị cấm giữa hai module.
- [ ] Chọn nơi điều phối cập nhật trạng thái khi thanh toán thành công.
- [ ] Nêu một kiểm tra tự động có thể phát hiện phụ thuộc trái phép.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Module đơn hàng sở hữu tổng tiền và trạng thái đơn; module thanh toán sở hữu phương thức, mã giao dịch và trạng thái thanh toán. API đơn hàng có thể trả mã đơn, số tiền cần thu và trạng thái có cho phép thanh toán hay không. Module thanh toán không được gọi repository đơn hàng hoặc ghi trực tiếp bảng đơn hàng. Khi thanh toán thành công, lớp điều phối gọi API cập nhật trạng thái đơn theo quy tắc nghiệp vụ. Một kiểm tra kiến trúc có thể cấm mọi package dưới `payments` phụ thuộc vào `orders.internal`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm modular monolith với microservices** — modular monolith có module nội bộ nhưng vẫn thường build và triển khai cùng ứng dụng; microservices có các đơn vị dịch vụ triển khai độc lập hơn.
- **Nhầm package với ranh giới cưỡng chế** — package thể hiện tổ chức; muốn ngăn truy cập cần visibility phù hợp và kiểm tra phụ thuộc.
- **Nhầm dùng chung database với sở hữu chung dữ liệu** — cùng hạ tầng không có nghĩa mọi module được sửa dữ liệu của nhau.
- **Nhầm giao dịch lớn với nhất quán tốt** — giao dịch bao trùm nhiều trách nhiệm có thể tăng kết dính và không bao phủ được tác động ở hệ thống bên ngoài.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích modular monolith cho người đã biết monolith nhưng chưa biết mô-đun hóa.
2. Vì sao module nên sở hữu dữ liệu và quy tắc nghiệp vụ của mình?
3. Mô tả một cách kiểm tra để phát hiện truy cập vào package nội bộ.
4. Nêu tình huống mà một giao dịch chung có thể hữu ích và một giới hạn của nó.

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả đúng modular monolith?

A. Các module được chia thành tiến trình riêng và giao tiếp qua mạng  
B. Ứng dụng triển khai như một khối, bên trong có module với ranh giới rõ  
C. Mọi module bắt buộc dùng ngôn ngữ lập trình khác nhau  
D. Mỗi package phải có cơ sở dữ liệu vật lý riêng  

**Đáp án:** B. **Giải thích:** Modular monolith giữ một đơn vị triển khai chính và tổ chức code thành module có trách nhiệm rõ; các lựa chọn khác mô tả yêu cầu không bắt buộc hoặc kiến trúc dịch vụ.

### Câu 2

Trong ứng dụng Spring Boot có module `orders` và `payments`, module thanh toán cần biết số tiền của đơn. Cách nào giữ ranh giới tốt nhất?

A. Inject trực tiếp repository nội bộ của đơn hàng  
B. Chạy truy vấn SQL lên bảng đơn hàng từ package thanh toán  
C. Sao chép entity đơn hàng vào module thanh toán rồi tự cập nhật  
D. Gọi API đơn hàng trả về thông tin thanh toán tối thiểu  

**Đáp án:** D. **Giải thích:** API công khai giúp module đơn hàng giữ quyền kiểm soát dữ liệu và cách triển khai; ba cách còn lại tạo truy cập hoặc phụ thuộc trực tiếp vào nội bộ.

### Câu 3

Điều nào đúng về package tên `internal` trong Java?

A. Tên package tự động cấm mọi module khác truy cập  
B. Package chỉ có thể chứa lớp kiểm thử  
C. Tên package diễn đạt ý định nhưng cần visibility và kiểm tra để bảo vệ ranh giới  
D. Mọi lớp trong package phải được khai báo public  

**Đáp án:** C. **Giải thích:** Tên gọi giúp con người hiểu cấu trúc nhưng không tự tạo ra quy tắc kiến trúc cưỡng chế; các lựa chọn khác gán cho package hành vi không có hoặc sai.

### Câu 4

Module thanh toán có thể ghi trực tiếp bảng đơn hàng vì cả hai cùng dùng một database. Nhận định này đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dùng chung hạ tầng database không xóa quyền sở hữu dữ liệu. Module thanh toán nên gọi API đơn hàng thay vì sửa dữ liệu nội bộ của đơn hàng.

### Câu 5

Chọn các biện pháp giúp phát hiện truy cập trái phép giữa module (chọn nhiều).

A. Ẩn repository nội bộ và chỉ công khai API cần thiết  
B. Đặt tên package ngắn để giảm số dòng code  
C. Thêm kiểm tra kiến trúc cấm phụ thuộc vào package nội bộ  
D. Cho mọi module cùng sửa mọi bảng để tăng tính linh hoạt  

**Đáp án:** A, C. **Giải thích:** Giới hạn khả kiến và kiểm tra phụ thuộc giúp ranh giới được duy trì. Tên package ngắn không kiểm soát truy cập, còn quyền sửa chung khiến ranh giới dữ liệu yếu đi.

### Câu 6

Vì sao không nên mặc định gom mọi thao tác đơn hàng và thanh toán vào một giao dịch database lớn?

A. Giao dịch chỉ dùng được trong kiến trúc microservices  
B. Giao dịch lớn có thể làm các module kết dính và không hoàn tác được tác động ở hệ thống ngoài  
C. Spring Boot không hỗ trợ giao dịch trong cùng tiến trình  
D. Mỗi module bắt buộc phải dùng một máy chủ database riêng  

**Đáp án:** B. **Giải thích:** Phạm vi giao dịch cần theo quy tắc nghiệp vụ; nó có thể tăng phụ thuộc và không thể tự hoàn tác thao tác ở cổng thanh toán bên ngoài. Các lựa chọn kia không đúng.

### Câu 7

Giải thích ngắn gọn cách modular monolith cân bằng giữa đơn giản triển khai và khả năng bảo trì.

**Đáp án:** Ứng dụng vẫn được build và triển khai như một khối, nên vận hành ban đầu không cần nhiều dịch vụ riêng. Bên trong, module theo miền nghiệp vụ có API và dữ liệu do mình sở hữu, nhờ vậy hạn chế phụ thuộc lẫn nhau và giúp thay đổi dễ kiểm soát hơn.

## 12. Tóm tắt kiến thức

- Modular monolith là một ứng dụng triển khai thống nhất với các module nội bộ có trách nhiệm và ranh giới rõ.
- Chia module theo miền nghiệp vụ; dùng API công khai cho tương tác giữa module.
- Package giúp tổ chức code nhưng cần visibility và kiểm tra kiến trúc để ngăn phụ thuộc trái phép.
- Dữ liệu thuộc trách nhiệm của module sở hữu; chung database không có nghĩa chung quyền ghi.
- Chọn phạm vi giao dịch theo quy tắc nghiệp vụ; giao dịch database không thể tự hoàn tác hệ thống bên ngoài.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Kiến trúc hệ thống back-end
- Modular Monolith Architecture
- Spring Framework Reference Documentation
- Java Language Specification

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Thiết kế ứng dụng nguyên khối](./04-on-tap-thiet-ke-ung-dung-nguyen-khoi.md) để củng cố cách chọn và cải thiện kiến trúc monolith.
