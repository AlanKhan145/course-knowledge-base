---
id: "ursa--07"
title: "Tác tử thực thi công cụ, workspace, kiểm tra lệnh và tổng kết kết quả"
description: "Giải thích cách tác tử URSA chọn công cụ Python, làm việc trong workspace, kiểm tra lệnh và chuyển kết quả cho người dùng hoặc tác tử tiếp theo."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "tool-use", "workspace"]
objectives:
  - "Giải thích vai trò và vòng lặp của tác tử thực thi trong URSA."
  - "Mô tả cách workspace, hàm bọc Python và hai công cụ mặc định phối hợp."
  - "Phân tích mục đích và giới hạn của bước kiểm tra an toàn lệnh."
  - "Vận dụng quy trình thực thi, ghi nhận và tổng kết kết quả cho một nhiệm vụ nghiên cứu."
prerequisites:
  - "Kiến trúc URSA và tác tử lập kế hoạch có phản biện, chuẩn hóa đầu ra"
assessment: true
---

# Tác tử thực thi công cụ, workspace, kiểm tra lệnh và tổng kết kết quả

> [!SUMMARY] Tóm tắt nhanh
> Tác tử thực thi biến một bước trong kế hoạch thành thao tác cụ thể với mã, tệp hoặc lệnh hệ thống. Workspace, lớp bọc Python, kiểm tra an toàn và phần tổng kết giúp thao tác có thể theo dõi và kết quả có thể chuyển tiếp.

## 1. Tổng quan

Một kế hoạch nghiên cứu chỉ hữu ích khi các bước cần tính toán hoặc thao tác dữ liệu được thực hiện. Trong URSA, tác tử thực thi nhận một yêu cầu tổng quát hoặc một bước riêng từ kế hoạch lớn, rồi dùng công cụ để hoàn thành việc đó. Nó có thể viết tệp, chạy lệnh, xem lỗi và điều chỉnh lần thử tiếp theo. Bài này nối tiếp bài về kiến trúc URSA và tác tử lập kế hoạch; bài sau sẽ tập trung vào tác tử nghiên cứu web.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò và vòng lặp của tác tử thực thi trong URSA.
- [ ] Mô tả cách workspace, hàm bọc Python và hai công cụ mặc định phối hợp.
- [ ] Phân tích mục đích và giới hạn của bước kiểm tra an toàn lệnh.
- [ ] Vận dụng quy trình thực thi, ghi nhận và tổng kết kết quả cho một nhiệm vụ nghiên cứu.

## 3. Kiến thức cần chuẩn bị

Nên đọc [Kiến trúc URSA và tác tử lập kế hoạch có phản biện, chuẩn hóa đầu ra](./02-kien-truc-ursa-va-tac-tu-lap-ke-hoach-co-phan-bien.md). Cần nhớ hai ý: tác tử lập kế hoạch chia vấn đề thành các bước; một công cụ là khả năng được cung cấp qua giao diện có đầu vào và đầu ra xác định. Tác tử thực thi làm việc ở tầng hành động, còn kế hoạch cung cấp mục đích và bối cảnh.

## 4. Thử đoán trước

1. Vì sao tác tử cần được phép xem kết quả lỗi rồi thử điều chỉnh, thay vì chỉ gửi một lệnh duy nhất?
2. Workspace nên được tạo lúc nào và có thể dựa trên thông tin nào?
3. Kiểm tra lệnh bằng một mô hình ngôn ngữ có đảm bảo lệnh an toàn tuyệt đối không?

## 5. Kiến thức cốt lõi

### 5.1. Vai trò của tác tử thực thi

**Execution agent** (tác tử thực thi) chịu trách nhiệm làm các thao tác cần thiết để giải quyết vấn đề. Đầu vào có thể là lời nhắc nêu toàn bộ bài toán hoặc một bước cụ thể trong kế hoạch lớn hơn. Tác tử chọn công cụ phù hợp, gửi dữ liệu đầu vào, quan sát kết quả và có thể thử chẩn đoán, sửa lỗi ở những lần đầu.

Đây là một dạng **tool calling** (gọi công cụ): mô hình quyết định gọi khả năng nào, nhưng phần thực thi thực tế do chương trình công cụ đảm nhiệm. Vì thế, lời nhắc tốt không thay thế được giao diện công cụ rõ ràng, và đầu ra của mô hình không tự biến thành kết quả tính toán đáng tin nếu chưa chạy hoặc kiểm tra.

### 5.2. Hàm bọc Python và công cụ

URSA dùng các hàm Python làm công cụ. Muốn bổ sung công cụ, cần tạo một **Python wrapper** (hàm bọc Python): lớp giao tiếp nhận yêu cầu từ tác tử, gọi khả năng bên dưới, rồi trả kết quả theo dạng mà tác tử xử lý được. Hàm bọc có thể hỗ trợ ghi nhật ký, kiểm tra an toàn và đơn giản hóa cấu hình mô phỏng vật lý để tăng độ bền vững.

Theo cấu hình mặc định được mô tả, có hai công cụ: ghi tệp vào workspace và thực thi lệnh hệ thống. Tác tử nhận nội dung mã dưới dạng chuỗi cùng tên tệp khi ghi tệp; với lệnh hệ thống, nó gửi lệnh dưới dạng chuỗi. Hai công cụ này là điểm khởi đầu, không phải danh sách đầy đủ mọi công cụ URSA có thể được mở rộng.

### 5.3. Workspace và vòng đời thao tác

**Workspace** (không gian làm việc) là thư mục nơi tác tử tạo hoặc làm việc với tệp cho nhiệm vụ. Workspace được tạo ở lần gọi công cụ đầu tiên. Thư mục có thể do người dùng chỉ định hoặc được hệ thống tự tạo. Việc khởi tạo muộn tránh cần tạo thư mục khi chưa phát sinh thao tác tệp hay lệnh.

```mermaid
flowchart TD
A["Yêu cầu hoặc bước kế hoạch"] --> B["Khởi tạo workspace khi gọi công cụ đầu tiên"]
B --> C["Tác tử chọn công cụ và cung cấp đầu vào"]
C --> D["Ghi tệp hoặc kiểm tra lệnh"]
D --> E["Chạy thao tác, quan sát kết quả"]
E --> F["Điều chỉnh nếu cần, rồi tổng kết"]
```

Sơ đồ cho thấy việc kiểm tra lệnh thuộc trước khâu thực thi lệnh hệ thống, còn khả năng lặp lại phát sinh khi tác tử nhận được phản hồi hữu ích như lỗi cú pháp hoặc tệp thiếu.

### 5.4. Kiểm tra lệnh và tổng kết

Trước khi chạy lệnh hệ thống, chuỗi lệnh được chuyển tới một mô hình ngôn ngữ khác với lời nhắc đánh giá mức an toàn. Bước này giảm nguy cơ hậu quả vô tình hoặc có chủ đích xấu. Nó là một lớp giảm rủi ro, không phải bằng chứng rằng lệnh chắc chắn an toàn: chất lượng đánh giá phụ thuộc vào ngữ cảnh được cung cấp và khả năng nhận diện của bộ kiểm tra.

Sau khi hoàn tất các lần thực thi mã, tác tử tổng kết kết quả cho người dùng hoặc cho bước giao tiếp tiếp theo trong workflow. Tổng kết nên phân biệt thao tác đã chạy, kết quả quan sát được, lỗi còn tồn tại và giới hạn. Không nên trình bày điều mô hình dự đoán như thể đó là đầu ra đã được công cụ xác nhận.

## 6. Giải thích chi tiết

Tách tác tử khỏi công cụ giúp hệ thống có cấu trúc rõ hơn. Tác tử quyết định thao tác nào phù hợp với mục tiêu; hàm bọc chuẩn hóa đầu vào, thực hiện và trả phản hồi. Nếu công cụ được thiết kế chỉ nhận chuỗi lệnh tùy ý, việc đánh giá và ghi nhật ký trở nên khó hơn. Một giao diện hẹp, có kiểu đầu vào và phạm vi rõ, thường dễ kiểm soát hơn.

Vòng lặp thử và sửa có ích vì lệnh đầu tiên có thể sai đường dẫn, thiếu thư viện hoặc tạo đầu ra sai định dạng. Tác tử có thể đọc phản hồi rồi chỉnh bước tiếp theo. Tuy nhiên, lặp không đồng nghĩa với tự sửa đúng: nếu phản hồi mơ hồ, tác tử có thể lặp lại lỗi hoặc tạo thêm thay đổi không cần thiết. Cần đặt giới hạn số lần thử, ghi lại đầu vào và đầu ra, và xác định điều kiện dừng.

> [!TIP] Mẹo
> Khi thiết kế wrapper, hãy làm rõ đầu vào, quyền thao tác, phản hồi thành công và phản hồi lỗi. Điều này giúp tác tử chọn hành động có căn cứ và giúp người đọc truy vết kết quả.

Kiểm tra an toàn bằng mô hình ngôn ngữ có giá trị như một bước rà soát bổ sung. Một lệnh có thể xóa tệp, ghi đè kết quả hoặc truy cập ngoài thư mục dự kiến; bộ kiểm tra cần nhận đủ ngữ cảnh để nhận ra tác động đó. Dù vậy, mô hình có thể bỏ sót rủi ro hoặc hiểu sai lệnh. Biện pháp kỹ thuật như giới hạn quyền, sandbox, danh sách thao tác cho phép và xác nhận của con người vẫn có vai trò riêng.

> [!WARNING] Cảnh báo
> Một lệnh được đánh giá là an toàn không có nghĩa nó đã được kiểm chứng về tính đúng đắn khoa học. An toàn vận hành và độ đúng của kết quả là hai câu hỏi khác nhau.

Ghi nhật ký giúp tái dựng chuỗi hành động: tác tử đã nhận nhiệm vụ gì, gọi công cụ nào, với đầu vào nào, nhận phản hồi gì và đã sửa gì. Đơn giản hóa cấu hình mô phỏng vật lý trong wrapper cũng có thể giảm số tham số dễ sai và làm quy trình ổn định hơn. Nhưng sự đơn giản hóa cần giữ nguyên giả định khoa học quan trọng; nếu thay đổi mô hình vật lý, kết quả có thể không còn trả lời cùng một câu hỏi.

| Thành phần | Trách nhiệm chính | Câu hỏi cần kiểm tra |
|---|---|---|
| Tác tử thực thi | Chọn công cụ và điều phối lần thử | Thao tác có phục vụ bước kế hoạch không? |
| Wrapper Python | Chuẩn hóa, gọi công cụ, ghi nhận và trả kết quả | Đầu vào và quyền có bị giới hạn rõ không? |
| Bộ kiểm tra lệnh | Rà soát rủi ro trước khi chạy | Đã có đủ ngữ cảnh về tác động của lệnh chưa? |
| Workspace | Chứa tệp của nhiệm vụ | Tệp nào được tạo hoặc sửa? |
| Phần tổng kết | Truyền đạt kết quả và trạng thái | Điều gì đã chạy và điều gì còn chưa chắc? |

## 7. Ví dụ minh họa

Giả sử một nhóm nghiên cứu muốn tính trung bình một cột số trong tệp CSV đã đặt trong workspace. Kế hoạch giao cho tác tử thực thi bước kiểm tra dữ liệu và tính giá trị trung bình.

1. Tác tử nhận bước kế hoạch cùng tên tệp và cột cần xử lý. Vì đây là lần gọi công cụ đầu tiên, hệ thống khởi tạo workspace theo thư mục người dùng chỉ định hoặc thư mục tự tạo.
2. Tác tử dùng công cụ ghi tệp để lưu một đoạn mã Python vào một tên tệp phù hợp. Nội dung mã và tên tệp được gửi như các chuỗi đầu vào.
3. Khi cần chạy mã, tác tử gửi lệnh dưới dạng chuỗi. Trước khi thực thi lệnh hệ thống, lệnh được chuyển tới mô hình đánh giá an toàn. Nếu lệnh có hành động ngoài phạm vi dự kiến, quy trình cần dừng hoặc yêu cầu xem xét.
4. Công cụ trả lỗi nếu đường dẫn không tồn tại. Tác tử đọc lỗi, kiểm tra lại đường dẫn trong workspace và thử lại khi có căn cứ. Đây là chẩn đoán dựa trên phản hồi, không phải đảm bảo mọi lỗi đều được sửa.
5. Sau khi chạy thành công, tác tử tổng kết tệp đã dùng, phép tính đã thực hiện, giá trị quan sát được từ công cụ và mọi giới hạn như ô trống hoặc dữ liệu không phải số. Kết quả được chuyển cho người dùng hoặc tác tử kế tiếp.

Lý do quy trình này hữu ích là mỗi bước để lại dấu vết, từ nội dung tệp đến lệnh và phản hồi. Người đọc có thể phân biệt kết quả được tính thật với lời giải thích do mô hình tạo ra.

## 8. Thực hành

Thiết kế quy trình cho yêu cầu: “Tạo tệp Python trong workspace để đọc một CSV, tính trung bình một cột và báo cáo nếu cột có giá trị không hợp lệ.” Không cần chạy mã. Viết ra công cụ, đầu vào, điểm kiểm tra và nội dung tổng kết.

- [ ] Xác định lúc workspace được tạo và cách chọn thư mục.
- [ ] Nêu dữ liệu tác tử gửi cho công cụ ghi tệp.
- [ ] Mô tả lệnh cần được kiểm tra trước khi chạy và rủi ro cần rà soát.
- [ ] Nêu cách xử lý lỗi và thông tin phải có trong phần tổng kết.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Workspace được tạo ở lần gọi công cụ đầu tiên, từ thư mục người dùng chỉ định hoặc thư mục tự sinh. Tác tử gửi nội dung mã dạng chuỗi và tên tệp cho công cụ ghi tệp. Khi chạy lệnh hệ thống, chuyển chuỗi lệnh qua bước đánh giá an toàn trước khi thực thi; wrapper nên ghi nhận lệnh và phản hồi. Nếu lỗi, tác tử chỉ thử sửa khi phản hồi chỉ ra hướng chẩn đoán. Phần tổng kết nêu tệp và cột được xử lý, phép tính, kết quả công cụ trả về, số hoặc dạng giá trị không hợp lệ nếu đã kiểm tra, cùng lỗi còn lại và giới hạn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kiểm tra an toàn với xác minh kết quả** — kiểm tra an toàn rà rủi ro của thao tác; xác minh kết quả cần đối chiếu phép tính, dữ liệu và mục tiêu khoa học.
- **Nhầm wrapper với tác tử** — wrapper thực hiện giao diện công cụ; tác tử chọn và điều phối công cụ theo nhiệm vụ.
- **Nhầm workspace với kết quả cuối** — workspace là nơi chứa tệp làm việc; phần tổng kết phải giải thích kết quả và trạng thái.
- **Nhầm thử lại với bảo đảm thành công** — lặp lại có thể giúp chẩn đoán, nhưng cần phản hồi hữu ích và điều kiện dừng rõ ràng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao tác tử thực thi nhận được cả yêu cầu tổng quát lẫn một bước riêng trong kế hoạch.
2. Hãy mô tả đường đi từ chuỗi lệnh do tác tử tạo ra đến kết quả được tổng kết.
3. Hãy nêu hai việc wrapper Python có thể hỗ trợ để thao tác bền vững hơn.
4. Hãy giải thích giới hạn của việc nhờ một mô hình ngôn ngữ đánh giá an toàn lệnh.

## 11. Câu hỏi ôn tập

### Câu 1

Trong URSA, tác tử thực thi chủ yếu làm gì?

A. Chọn và gọi công cụ để thực hiện thao tác cần cho vấn đề  
B. Thay thế mọi bước lập kế hoạch bằng một câu trả lời cuối  
C. Chỉ lưu trữ tài liệu nghiên cứu mà không chạy thao tác  
D. Đảm bảo mọi kết quả khoa học đúng trước khi công cụ chạy  

**Đáp án:** A. **Giải thích:** Tác tử thực thi dùng công cụ cho các bước giải quyết vấn đề. Lập kế hoạch là vai trò khác; lưu trữ đơn thuần không đủ; việc chạy công cụ không tự đảm bảo tính đúng khoa học.

### Câu 2

Workspace mặc định được tạo khi nào?

A. Khi khóa học bắt đầu  
B. Ở lần gọi công cụ đầu tiên  
C. Sau khi mọi lệnh đã chạy xong  
D. Chỉ khi tác tử báo lỗi  

**Đáp án:** B. **Giải thích:** Workspace được tạo ở lần gọi công cụ đầu tiên và có thể dựa trên thư mục người dùng chỉ định hoặc thư mục tự sinh. Các thời điểm còn lại không khớp vòng đời đã mô tả.

### Câu 3

Hai công cụ được hỗ trợ mặc định trong mô tả URSA là gì?

A. Tìm kiếm web và tải bài báo  
B. Vẽ biểu đồ và gửi email  
C. Ghi tệp vào workspace và chạy lệnh hệ thống  
D. Huấn luyện mô hình và quản lý tài khoản  

**Đáp án:** C. **Giải thích:** Hai công cụ mặc định là ghi tệp và thực thi lệnh hệ thống. Các cặp còn lại không phải cặp công cụ được nêu.

### Câu 4

Vì sao lệnh hệ thống được chuyển tới một mô hình ngôn ngữ để đánh giá trước khi chạy?

A. Để chứng minh lệnh tạo ra kết quả khoa học đúng  
B. Để thay workspace bằng vùng lưu trữ trực tuyến  
C. Để tự động bổ sung mọi thư viện còn thiếu  
D. Để giảm nguy cơ hậu quả vô tình hoặc có chủ đích xấu  

**Đáp án:** D. **Giải thích:** Bước này nhằm giảm rủi ro khi chạy lệnh. Nó không xác minh kết quả khoa học, không thay workspace và không tự giải quyết phụ thuộc phần mềm.

### Câu 5

Chọn các nhận định đúng về wrapper Python trong tác tử thực thi (chọn nhiều).

A. Có thể hỗ trợ ghi nhật ký thao tác.  
B. Luôn bảo đảm mã do mô hình tạo ra không có lỗi.  
C. Có thể hỗ trợ kiểm tra an toàn.  
D. Có thể đơn giản hóa thiết lập mô phỏng vật lý để tăng độ bền vững.  

**Đáp án:** A, C, D. **Giải thích:** Wrapper có thể hỗ trợ ghi nhật ký, kiểm tra an toàn và đơn giản hóa thiết lập mô phỏng. Nó không bảo đảm mã không lỗi.

### Câu 6

Đúng hay sai: sau khi hoàn tất các lần thực thi mã, tác tử có thể tổng kết kết quả cho người dùng hoặc cho bước giao tiếp tiếp theo trong workflow.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phần tổng kết được dùng để truyền đạt kết quả cho người dùng hoặc downstream communication trong workflow. Nhận định mô tả đúng vai trò đó.

### Câu 7

Vì sao vòng lặp thử, quan sát lỗi rồi điều chỉnh có thể hữu ích, và giới hạn nào cần nhớ?

**Đáp án:** Vòng lặp cho phép tác tử dùng phản hồi từ công cụ để chẩn đoán và sửa lỗi ở lần thử sau. Tuy nhiên, phản hồi có thể mơ hồ và việc thử lại không bảo đảm sửa đúng, nên cần ghi nhận thao tác và có điều kiện dừng.

## 12. Tóm tắt kiến thức

- Tác tử thực thi nhận bài toán hoặc một bước kế hoạch, rồi điều phối công cụ để làm việc.
- Python wrapper cung cấp giao diện cho công cụ và có thể hỗ trợ nhật ký, kiểm tra an toàn, đơn giản hóa mô phỏng.
- Mặc định có công cụ ghi tệp vào workspace và công cụ chạy lệnh hệ thống; workspace được tạo ở lần gọi công cụ đầu tiên.
- Lệnh hệ thống được rà soát an toàn trước khi chạy, nhưng bước này chỉ giảm rủi ro.
- Sau khi thực thi, tác tử tổng kết kết quả và trạng thái để người dùng hoặc workflow tiếp tục xử lý.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Hệ tác tử nghiên cứu khoa học với URSA.
- The Universal Research and Scientific Agent (URSA).
- Tool use in large language model agents.
- Sandboxing and least privilege in computing systems.
- Logging and reproducibility in computational research.

## 14. Bài học tiếp theo

Đọc [Tác tử nghiên cứu web với thu thập, rà soát và tổng hợp](./04-tac-tu-nghien-cuu-web-voi-thu-thap-ra-soat-va-tong.md) để tìm hiểu cách URSA thu thập và tổng hợp thông tin web trong workflow nghiên cứu.
