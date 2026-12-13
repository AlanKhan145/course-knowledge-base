---
id: "gda-share--29"
title: "Dữ liệu tĩnh và dữ liệu trực tiếp (live data): chọn cái nào và khi nào"
description: "Sau bài này, bạn có thể so sánh dữ liệu tĩnh với dữ liệu trực tiếp và chọn nhịp cập nhật phù hợp với quyết định kinh doanh."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu-tinh", "du-lieu-truc-tiep"]
objectives:
  - "Giải thích dữ liệu tĩnh và dữ liệu trực tiếp bằng tình huống cụ thể."
  - "So sánh ưu điểm, hạn chế và yêu cầu vận hành của hai cách sử dụng dữ liệu."
  - "Vận dụng ba tiêu chí để đề xuất cách cập nhật phân tích phù hợp."
  - "Nêu cách nhà phân tích cân bằng tính mới, độ tin cậy và câu chuyện dữ liệu."
prerequisites:
  - "Bảng điều khiển dữ liệu: vai trò, các bước thiết kế và bộ lọc"
assessment: true
---

# Dữ liệu tĩnh và dữ liệu trực tiếp (live data): chọn cái nào và khi nào
> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn quyết định khi nào nên dùng ảnh chụp dữ liệu đã chốt và khi nào cần dữ liệu tự cập nhật. Chọn đúng nhịp cập nhật giúp người xem vừa có thông tin hữu ích, vừa tránh chi phí và nhầm lẫn không cần thiết.

## 1. Tổng quan
Bảng điều khiển có thể trình bày một tập dữ liệu đã chốt tại một thời điểm hoặc kết nối với dữ liệu liên tục đổi mới. Hai cách này phục vụ những nhu cầu khác nhau: một cách giúp kiểm soát câu chuyện và giải thích kỹ, cách kia giúp theo dõi tình hình mới nhất để hành động đúng lúc. Dữ liệu mới hơn không phải lúc nào cũng hữu ích hơn; điều quan trọng là nó còn phù hợp với quyết định cần đưa ra hay không. Bài này nối tiếp bài “Bảng điều khiển dữ liệu: vai trò, các bước thiết kế và bộ lọc”, tập trung vào một lựa chọn thiết kế và vận hành quan trọng.

## 2. Mục tiêu học tập
- [ ] Giải thích dữ liệu tĩnh và dữ liệu trực tiếp bằng tình huống cụ thể.
- [ ] So sánh ưu điểm, hạn chế và yêu cầu vận hành của hai cách sử dụng dữ liệu.
- [ ] Vận dụng ba tiêu chí để đề xuất cách cập nhật phân tích phù hợp.
- [ ] Nêu cách nhà phân tích cân bằng tính mới, độ tin cậy và câu chuyện dữ liệu.

## 3. Kiến thức cần chuẩn bị
Nên học trước [Bảng điều khiển dữ liệu: vai trò, các bước thiết kế và bộ lọc](./05-bang-dieu-khien-du-lieu-vai-tro-buoc-thiet-ke-va-bo-loc.md). Hãy nhớ rằng bảng điều khiển sắp xếp thông tin để hỗ trợ theo dõi hoặc ra quyết định; bộ lọc cho phép xem một phần dữ liệu theo điều kiện. Cả hai đều cần dữ liệu phù hợp với câu hỏi kinh doanh.

## 4. Thử đoán trước
1. Một báo cáo tháng đã chốt dùng trong buổi họp tuần sau nên là dữ liệu tĩnh hay trực tiếp?
2. Nếu nhân viên phải xử lý biến động ngay trong ngày, dữ liệu cũ một ngày có thể gây vấn đề gì?
3. Dữ liệu cập nhật liên tục có tự động đồng nghĩa với dữ liệu đáng tin cậy hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Ba câu hỏi để chọn nhịp cập nhật
Trước hết, hãy hỏi: dữ liệu hiện đã cũ bao lâu? Kế đến, thông tin sẽ trở nên lỗi thời hoặc không còn giá trị cho quyết định vào lúc nào? Cuối cùng, dữ liệu hoặc phân tích có cần cập nhật thường xuyên để giữ giá trị không? Các câu trả lời phụ thuộc vào hoạt động doanh nghiệp và quyết định cụ thể, chứ không chỉ phụ thuộc vào công nghệ.

### 5.2. Dữ liệu tĩnh là ảnh chụp tại một thời điểm
**Static data** (dữ liệu tĩnh) là dữ liệu được chốt ở một thời điểm, không kết nối để cập nhật liên tục. Có thể hình dung nó như “ảnh chụp nhanh” của tình hình khi báo cáo được tạo. Sau khi chốt, phiên bản đó không đổi theo thời gian.

Dữ liệu tĩnh thường xuất hiện trong bài trình bày hoặc bảng điều khiển dùng để phân tích một giai đoạn đã kết thúc. Người làm báo cáo có thể kiểm soát chính xác câu chuyện tại thời điểm đó. Phân tích phức tạp cũng có thể được giải thích chi tiết, phù hợp với nhiều đối tượng. Đổi lại, thông tin có thể mất giá trị ngay khi tình hình đổi khác và tiếp tục giảm giá trị theo thời gian; nó không theo kịp dữ liệu biến động.

### 5.3. Dữ liệu trực tiếp cập nhật theo kết nối
**Live data** (dữ liệu trực tiếp) là dữ liệu được kết nối tự động và cập nhật liên tục hoặc theo nhịp gần thời gian thực. Nó thường được dùng trong bảng điều khiển hoặc báo cáo động để người cần có thông tin mới vào đúng lúc.

Cách này có thể mở rộng và linh hoạt khi xây dựng bảng điều khiển, hỗ trợ hành động ngay trên tình hình đang đổi, đồng thời giảm thời gian và tài nguyên dành cho quy trình phân tích lặp lại. Nếu nhiều nhóm cùng dùng một tập dữ liệu đã được quản trị, nó tạo ra **single source of truth** (một nguồn dữ liệu sự thật thống nhất) cho nhiều trường hợp sử dụng.

### 5.4. So sánh hai lựa chọn
| Khía cạnh | Dữ liệu tĩnh | Dữ liệu trực tiếp |
|---|---|---|
| Cách vận hành | Chốt tại một thời điểm, không tự cập nhật | Kết nối tự động, cập nhật liên tục hoặc theo lịch gần thực tế |
| Điểm mạnh | Kiểm soát câu chuyện; giải thích phân tích phức tạp kỹ lưỡng | Thông tin mới đúng lúc; hỗ trợ hành động và mở rộng sử dụng |
| Điểm yếu | Nhanh lỗi thời; không theo kịp biến động | Cần tài nguyên kỹ thuật; cập nhật sai có thể làm giảm lòng tin |
| Rủi ro về diễn giải | Người xem có thể quên thời điểm chốt | Nhóm khác nhau có thể đưa ra kết luận mâu thuẫn nếu thiếu quản trị |
| Thường phù hợp | Báo cáo giai đoạn đã kết thúc, cần trình bày có chủ đích | Theo dõi hoạt động thay đổi thường xuyên, cần phản ứng nhanh |

### 5.5. Nhịp cập nhật là một quyết định phân tích
Nhà phân tích cần hiểu doanh nghiệp và dữ liệu để đề xuất thời điểm làm mới phân tích tĩnh. Họ cũng nên đề xuất kiểu phân tích, hình ảnh hóa và dữ liệu bổ sung phù hợp với quyết định kinh doanh. Có khi dữ liệu nên cập nhật liên tục; có khi lịch làm mới định kỳ là đủ; có khi một ảnh chụp đã chốt là lựa chọn rõ ràng nhất.

## 6. Giải thích chi tiết
Khả năng dữ liệu trở nên lỗi thời khác nhau theo bối cảnh. Nếu một quyết định liên quan đến diễn biến đang thay đổi nhanh, dữ liệu mới có thể rất quan trọng. Nếu câu hỏi là nhìn lại một kỳ đã kết thúc, việc dữ liệu tiếp tục đổi có thể gây mất ổn định cho báo cáo mà không giúp trả lời tốt hơn. Vì vậy cần phân biệt “thời điểm dữ liệu được cập nhật” với “thời điểm dữ liệu còn hữu ích”.

Dữ liệu tĩnh giúp nhóm thống nhất câu chuyện khi thảo luận. Mọi người có thể tham chiếu cùng một phiên bản, lần theo phép tính và tập trung vào ý nghĩa. Tuy nhiên, người trình bày cần ghi rõ kỳ dữ liệu và ngày chốt để người xem không tưởng đó là tình hình hiện tại. Khi bối cảnh đổi, phân tích tĩnh cần được làm mới theo lịch hoặc theo sự kiện phù hợp.

Dữ liệu trực tiếp giúp người dùng kiểm tra thay đổi và hành động sớm. Nhưng kết nối tự động không giải quyết thay cho việc kiểm tra chất lượng. Nếu pipeline bị lỗi, trường dữ liệu đổi nghĩa, hoặc các nhóm dùng định nghĩa khác nhau, bảng điều khiển có thể cập nhật rất nhanh nhưng vẫn gây hiểu sai. Một nguồn dùng chung chỉ hữu ích nếu các nhóm thống nhất về định nghĩa, quyền truy cập và cách xử lý dữ liệu.

> [!TIP] Chọn theo quyết định
> Hãy viết rõ người xem cần quyết định gì và khi nào cần quyết định đó. Từ đó mới xác định dữ liệu cần mới đến mức nào.

> [!WARNING] Cập nhật không bảo đảm đúng
> Dữ liệu mới nhất vẫn có thể sai, thiếu hoặc chưa được kiểm tra. Nêu rõ thời điểm cập nhật và theo dõi chất lượng trước khi khuyến nghị hành động.

> [!NOTE] Câu chuyện và quản trị
> Với báo cáo động, hãy thống nhất chỉ số và định nghĩa giữa các nhóm. Nếu không, cùng một nguồn có thể bị diễn giải thành những kết luận trái ngược.

## 7. Ví dụ minh họa
Giả sử một nhóm điều hành cửa hàng cần hai sản phẩm phân tích: tổng kết hiệu quả tháng đã kết thúc và bảng theo dõi lượng đơn đang chờ xử lý.

1. **Xác định quyết định.** Báo cáo tháng dùng để thảo luận nguyên nhân và kế hoạch; bảng đơn chờ dùng để phân công xử lý trong ngày.
2. **Đánh giá tuổi dữ liệu.** Với tổng kết tháng, dữ liệu của tháng đã hoàn tất vẫn trả lời đúng câu hỏi. Với đơn chờ, số liệu buổi sáng có thể đã lỗi thời trước khi ca làm kết thúc.
3. **Chọn cách trình bày.** Dùng ảnh chụp tĩnh đã chốt cho tổng kết để mọi người xem cùng một phiên bản và thảo luận phân tích. Dùng kết nối trực tiếp cho bảng theo dõi đơn để nhân viên biết tình hình mới nhất.
4. **Đặt kiểm soát.** Ghi ngày chốt trong tổng kết; với bảng trực tiếp, kiểm tra cập nhật, định nghĩa trạng thái đơn và phân quyền. Nếu dữ liệu không làm mới, người dùng cần biết thời điểm cập nhật gần nhất.

Lý do không phải vì một loại luôn tốt hơn loại kia. Mỗi loại được chọn theo tốc độ thay đổi của thông tin và thời điểm ra quyết định.

## 8. Thực hành
Một nhóm khảo sát khách hàng đã chốt kết quả để trình bày các chủ đề phản hồi trong buổi họp. Nhóm vận hành cũng muốn theo dõi yêu cầu hỗ trợ mới để phân công xử lý. Hãy đề xuất loại dữ liệu cho mỗi nhu cầu và giải thích.

- [ ] Nêu quyết định mà mỗi sản phẩm cần hỗ trợ.
- [ ] Trả lời ba câu hỏi: dữ liệu cũ bao lâu, khi nào lỗi thời, có cần cập nhật thường xuyên không.
- [ ] Chọn tĩnh hoặc trực tiếp cho từng sản phẩm.
- [ ] Nêu một kiểm soát để giữ độ tin cậy và tránh hiểu nhầm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Kết quả khảo sát đã chốt phù hợp với dữ liệu tĩnh vì buổi họp cần một phiên bản ổn định để giải thích chủ đề phản hồi. Ghi ngày hoặc kỳ chốt để người xem hiểu phạm vi. Yêu cầu hỗ trợ mới phù hợp với dữ liệu trực tiếp nếu nhân viên cần phân công kịp thời; cần theo dõi thời điểm cập nhật và thống nhất định nghĩa trạng thái. Nếu hai nhu cầu không đòi hỏi cập nhật thường xuyên, có thể dùng lịch làm mới định kỳ thay vì duy trì kết nối liên tục.

</details>

## 9. Những lỗi thường gặp
- **Nhầm dữ liệu trực tiếp với dữ liệu chính xác** — cập nhật tự động chỉ nói về độ mới, không chứng minh dữ liệu đã sạch hoặc đúng.
- **Nhầm dữ liệu tĩnh với dữ liệu vô dụng** — ảnh chụp tại thời điểm phù hợp vẫn hữu ích cho tổng kết và phân tích đã chốt.
- **Nhầm cập nhật thường xuyên với cập nhật liên tục** — nếu quyết định chỉ cần dữ liệu mới mỗi kỳ, lịch làm mới có thể đáp ứng tốt.
- **Nhầm một nguồn dùng chung với một cách diễn giải thống nhất** — các nhóm vẫn cần thống nhất định nghĩa và quy tắc quản trị.

## 10. Giải thích bằng lời của bạn
1. Dữ liệu tĩnh là gì? Hãy nêu một tình huống mà nó hữu ích.
2. Dữ liệu trực tiếp mang lại lợi ích nào khi quyết định cần được đưa ra nhanh?
3. Ba câu hỏi nào giúp bạn đánh giá dữ liệu có cần cập nhật thường xuyên?
4. Nhà phân tích nên làm gì để dữ liệu trực tiếp không gây mất lòng tin hoặc kết luận mâu thuẫn?

## 11. Câu hỏi ôn tập

### Câu 1
Đặc điểm nào mô tả đúng dữ liệu tĩnh?

A. Tự làm mới liên tục từ nguồn kết nối  
B. Là ảnh chụp dữ liệu tại một thời điểm, không kết nối cập nhật liên tục  
C. Luôn chứa dữ liệu mới nhất  
D. Chỉ dùng được cho bảng tính  

**Đáp án:** B. **Giải thích:** B mô tả dữ liệu đã chốt tại một thời điểm. A và C nói về cập nhật trực tiếp; D giới hạn sai nơi có thể dùng dữ liệu tĩnh.

### Câu 2
Khi nào dữ liệu trực tiếp thường phù hợp hơn?

A. Khi cần theo dõi yêu cầu mới để phân công xử lý kịp thời  
B. Khi muốn bảo đảm mọi phép phân tích đều đúng  
C. Khi cần giữ nguyên báo cáo của một kỳ đã kết thúc  
D. Khi không có nguồn dữ liệu kết nối  

**Đáp án:** A. **Giải thích:** A cần thông tin mới để hành động. B là hiểu lầm vì cập nhật không bảo đảm đúng; C hợp với ảnh chụp tĩnh; D không phù hợp vì dữ liệu trực tiếp cần kết nối.

### Câu 3
Lợi ích nào có thể đến từ một nguồn dữ liệu dùng chung được quản trị tốt?

A. Loại bỏ nhu cầu kiểm tra chất lượng  
B. Bảo đảm các nhóm không bao giờ bất đồng  
C. Cung cấp một nguồn dữ liệu sự thật thống nhất cho nhiều nhu cầu  
D. Tự quyết định thay cho người dùng  

**Đáp án:** C. **Giải thích:** C diễn đạt vai trò của single source of truth. A, B và D phóng đại tác dụng của nguồn dùng chung; chất lượng và cách diễn giải vẫn cần quản trị.

### Câu 4
Chọn tất cả lợi ích có thể có của dữ liệu trực tiếp (chọn nhiều).

A. Hỗ trợ hành động ngay khi dữ liệu biến động  
B. Không cần tài nguyên kỹ thuật để duy trì  
C. Có thể giảm thời gian và tài nguyên cho quy trình phân tích lặp lại  
D. Luôn kiểm soát câu chuyện tốt hơn dữ liệu tĩnh  

**Đáp án:** A, C. **Giải thích:** Dữ liệu mới có thể hỗ trợ hành động và giảm thao tác lặp. B sai vì cần tài nguyên kỹ thuật; D sai vì dữ liệu tĩnh thường giúp kiểm soát câu chuyện tốt hơn.

### Câu 5
Dữ liệu trực tiếp có thể làm giảm lòng tin nếu không được xử lý đúng cách.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kết nối sai, dữ liệu không được kiểm tra hoặc các nhóm hiểu chỉ số khác nhau có thể làm người dùng mất lòng tin.

### Câu 6
Một nhóm có thể kiểm soát câu chuyện của báo cáo tĩnh bằng cách nào, và hạn chế nào cần lưu ý?

**Đáp án:** Nhóm có thể chốt một phiên bản dữ liệu tại thời điểm xác định và giải thích phân tích trên cùng phiên bản đó. Hạn chế là thông tin có thể lỗi thời khi tình hình thay đổi, nên cần ghi rõ ngày chốt và đề xuất thời điểm làm mới.

### Câu 7
Nêu ba câu hỏi cần cân nhắc trước khi chọn dữ liệu tĩnh hay trực tiếp.

**Đáp án:** Dữ liệu đã cũ bao lâu? Thông tin sẽ lỗi thời hoặc mất giá trị cho quyết định vào lúc nào? Dữ liệu hoặc phân tích có cần cập nhật thường xuyên để duy trì giá trị không?

## 12. Tóm tắt kiến thức
- Dữ liệu tĩnh là ảnh chụp tại một thời điểm; nó giúp kiểm soát câu chuyện và giải thích phân tích kỹ.
- Dữ liệu tĩnh mất giá trị khi bối cảnh đổi và không tự theo kịp biến động.
- Dữ liệu trực tiếp tự cập nhật, hỗ trợ hành động kịp thời và dùng chung dữ liệu cho nhiều mục đích.
- Dữ liệu trực tiếp cần tài nguyên kỹ thuật, kiểm tra chất lượng và quản trị định nghĩa để duy trì lòng tin.
- Chọn nhịp cập nhật dựa trên tuổi dữ liệu, thời điểm thông tin lỗi thời và nhu cầu ra quyết định.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Năm yếu tố của một câu chuyện dữ liệu và ví dụ của Libby](./07-nam-yeu-to-cua-cau-chuyen-du-lieu-va-vi-du-libby.md) để tìm hiểu cách kết hợp các thành phần giúp một câu chuyện dữ liệu trở nên rõ ràng và thuyết phục.
