---
id: "ursa--03"
title: "Đánh giá hệ đa tác tử"
description: "Thiết kế bộ tiêu chí để đo chất lượng, độ tin cậy và chi phí của hệ đa tác tử nghiên cứu, đồng thời nhận diện khi cần con người duyệt."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "evaluation", "reliability"]
objectives:
  - "Giải thích các chiều đánh giá đầu ra và vận hành của hệ đa tác tử."
  - "So sánh tỷ lệ hoàn thành, độ ổn định, độ trễ, chi phí và khả năng truy vết."
  - "Nhận diện lỗi phối hợp và dấu hiệu lặp vô hạn trong workflow."
  - "Vận dụng giới hạn thực thi và điểm duyệt con người vào một quy trình nghiên cứu."
prerequisites:
  - "Mô hình hóa phối hợp nhiều tác tử"
assessment: true
---

# Đánh giá hệ đa tác tử
> [!SUMMARY] Tóm tắt nhanh
> Một hệ nhiều tác tử có thể tạo câu trả lời trông thuyết phục nhưng vẫn thất bại ở nhiệm vụ, vận hành hoặc khả năng kiểm tra. Bài này giúp chọn tiêu chí đo lường và đặt giới hạn, điểm duyệt để hệ chạy có kiểm soát.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một hệ đa tác tử gồm nhiều thành phần trao đổi kết quả, phân chia việc và có thể dùng công cụ để hoàn thành nhiệm vụ nghiên cứu. Đánh giá hệ như vậy không thể chỉ nhìn vào câu trả lời cuối: cần biết nó có hoàn thành đúng yêu cầu không, chạy ổn định không, tốn bao nhiêu nguồn lực và có giải thích được đường đi của kết quả không. Việc đo lường còn giúp phát hiện lỗi phối hợp như giao việc trùng, mất thông tin hoặc các tác tử trao đổi mãi không tiến triển. Bài này nối tiếp [Mô hình hóa phối hợp nhiều tác tử](./02-mo-hinh-hoa-phoi-hop-nhieu-tac-tu.md), tập trung vào cách đánh giá và kiểm soát thay vì thiết kế vai trò.

## 2. Mục tiêu học tập
- [ ] Giải thích các chiều đánh giá đầu ra và vận hành của hệ đa tác tử.
- [ ] So sánh tỷ lệ hoàn thành, độ ổn định, độ trễ, chi phí và khả năng truy vết.
- [ ] Nhận diện lỗi phối hợp và dấu hiệu lặp vô hạn trong workflow.
- [ ] Vận dụng giới hạn thực thi và điểm duyệt con người vào một quy trình nghiên cứu.

## 3. Kiến thức cần chuẩn bị
Bài trước [Mô hình hóa phối hợp nhiều tác tử](./02-mo-hinh-hoa-phoi-hop-nhieu-tac-tu.md) giới thiệu cách biểu diễn tác tử, nhiệm vụ và luồng phối hợp. Hai ý cần nhớ: đầu ra của một tác tử thường trở thành đầu vào cho tác tử khác; vì vậy lỗi ở bước đầu có thể lan truyền. Thứ hai, một workflow có nhiều bước hơn chưa chắc tốt hơn: mỗi bước cần có mục đích và tiêu chí hoàn tất.

## 4. Thử đoán trước
1. Nếu hệ tạo câu trả lời đúng nhưng không ghi lại tài liệu đã dùng, bạn còn thiếu căn cứ nào để tin kết quả?
2. Hai lần chạy cùng yêu cầu cho kết quả khác nhau. Điều đó luôn có nghĩa hệ kém chất lượng không?
3. Bạn sẽ dừng một vòng phản biện giữa các tác tử bằng tín hiệu nào?

## 5. Kiến thức cốt lõi

### 5.1. Đánh giá nhiều chiều
**Evaluation** (đánh giá) là quá trình xác định mức độ hệ đáp ứng mục tiêu, bằng tiêu chí và bằng chứng có thể kiểm tra. Chất lượng đầu ra xét tính đúng, đầy đủ, phù hợp câu hỏi và mức độ có căn cứ. Với nghiên cứu, câu trả lời nên phân biệt điều được chứng cứ hỗ trợ với suy luận, đồng thời chỉ rõ giới hạn khi có.

**Completion rate** (tỷ lệ hoàn thành) là tỷ lệ nhiệm vụ đạt điều kiện hoàn tất đã định trên tổng số nhiệm vụ được thử. Cần định nghĩa “hoàn thành” trước khi đo: chẳng hạn báo cáo phải có câu trả lời, dẫn chứng kiểm tra được và định dạng hợp lệ. Một phản hồi không rỗng chưa chắc là nhiệm vụ hoàn tất.

**Stability** (độ ổn định) mô tả mức nhất quán của hành vi qua các lần chạy hoặc các tình huống tương tự. Có thể xem xét hệ có thường xuyên bỏ bước, đổi cấu trúc đầu ra hoặc đưa kết luận mâu thuẫn không. Độ ổn định không đòi mọi câu chữ giống hệt; điều cần nhất quán là các thuộc tính quan trọng đã xác định.

### 5.2. Chi phí và khả năng vận hành
**Latency** (độ trễ) là thời gian từ lúc nhận yêu cầu đến lúc có kết quả hoặc đến một mốc được định nghĩa. Với hệ nhiều tác tử, các bước tuần tự thường cộng dồn thời gian; bước chạy song song có thể giảm thời gian chờ nhưng cần điều phối và tổng hợp.

**Cost** (chi phí) gồm tài nguyên cần để xử lý nhiệm vụ, ví dụ số lượt gọi mô hình, token, truy vấn công cụ và tài nguyên tính toán. Chi phí phụ thuộc mô hình, thư viện, dữ liệu và phần cứng. Vì thế cần ghi cách đo, không so sánh hai con số nếu điều kiện khác nhau. Có thể tính tay chi phí tương đối bằng cách cộng chi phí các bước, nhưng đó chỉ là ước lượng nếu chưa tính lượt thử lại hoặc bước thất bại.

**Traceability** (khả năng truy vết) là khả năng lần theo cách hệ đi đến kết quả: yêu cầu, bước thực hiện, tác tử phụ trách, công cụ gọi, đầu vào/đầu ra quan trọng và lý do kết thúc. Nhật ký hữu ích cần đủ để điều tra mà không ghi tràn lan dữ liệu nhạy cảm. Truy vết tốt giúp phân biệt lỗi mô hình, lỗi công cụ và lỗi giao thức phối hợp.

| Chiều đánh giá | Câu hỏi cần trả lời | Dấu hiệu cần quan sát |
|---|---|---|
| Chất lượng đầu ra | Kết quả đúng và có căn cứ không? | Sai sót, thiếu ý, nguồn không hỗ trợ |
| Tỷ lệ hoàn thành | Bao nhiêu nhiệm vụ đạt điều kiện? | Trạng thái hoàn tất theo tiêu chí |
| Độ ổn định | Kết quả quan trọng có nhất quán? | Bỏ bước, đổi kết luận, lỗi lặp |
| Độ trễ | Mất bao lâu đến mốc kết quả? | Thời gian từng bước và tổng thời gian |
| Chi phí | Dùng bao nhiêu tài nguyên? | Lượt gọi, token, công cụ, tính toán |
| Truy vết | Có biết hệ đã làm gì? | Nhật ký có liên kết bước và kết quả |

### 5.3. Lỗi phối hợp và vòng lặp
Lỗi phối hợp xảy ra khi các tác tử không khớp về mục tiêu, định dạng hoặc trạng thái. Một tác tử có thể giao câu hỏi nghiên cứu nhưng tác tử sau hiểu thành yêu cầu tìm mọi tài liệu; tác tử tổng hợp có thể bỏ qua cảnh báo của tác tử rà soát; hai tác tử có thể cùng làm một việc trong khi một phần nhiệm vụ bị bỏ trống. Đánh giá cần tìm lỗi ở từng ranh giới bàn giao, không chỉ ở báo cáo cuối.

**Infinite loop** (vòng lặp vô hạn) là tình trạng workflow tiếp tục lặp mà không đạt tiến triển hay điều kiện dừng. Trong hệ thực, cần chú ý vòng lặp kéo dài do bất đồng, thử lại liên tục hoặc một bước luôn trả trạng thái chưa hoàn tất. Hãy đặt giới hạn số vòng, thời gian, lượt gọi hoặc ngân sách; đồng thời định nghĩa kết quả khi chạm giới hạn, ví dụ dừng và chuyển sang chờ người xem xét.

### 5.4. Đặt điểm duyệt con người
**Human review** (duyệt bởi con người) là bước người có trách nhiệm kiểm tra hoặc quyết định trước khi hệ tiếp tục hay công bố kết quả. Điểm duyệt phù hợp với hành động có hậu quả lớn, kết luận thiếu căn cứ, bất đồng chưa giải quyết, nguồn mâu thuẫn hoặc khi hệ chạm giới hạn. Người duyệt cần thấy bằng chứng và lịch sử quyết định đủ dùng, không chỉ một bản tóm tắt tự tin.

```mermaid
flowchart TD
A["Nhận nhiệm vụ"] --> B["Chạy workflow có giới hạn"]
B --> C["Đánh giá đầu ra và nhật ký"]
C --> D["Đạt tiêu chí và rủi ro thấp"]
C --> E["Thiếu căn cứ hoặc chạm giới hạn"]
D --> F["Trả kết quả"]
E --> G["Con người duyệt hoặc yêu cầu sửa"]
```

## 6. Giải thích chi tiết
Các chiều đánh giá bổ sung cho nhau. Chất lượng cao trong một lần chạy không chứng minh hệ đáng tin nếu tỷ lệ hoàn thành thấp hoặc kết quả dao động mạnh. Tỷ lệ hoàn thành cao cũng không đủ nếu hệ thường hoàn thành bằng cách bỏ qua tiêu chí chất lượng. Vì vậy, nên định nghĩa một bộ tiêu chí với điều kiện đạt rõ ràng, rồi báo cáo từng chiều thay vì gộp mọi thứ vào một điểm duy nhất.

Đánh giá nên bao gồm cả trường hợp bình thường lẫn trường hợp dễ làm lộ điểm yếu: yêu cầu thiếu dữ kiện, công cụ không trả kết quả, nguồn không thống nhất, hoặc một tác tử không thể hoàn thành phần việc. Khi có thể, chạy cùng bộ nhiệm vụ qua nhiều lần để quan sát độ ổn định; ghi lại cấu hình và điều kiện để người khác hiểu phép đo. Không tự suy ra rằng chênh lệch nhỏ có ý nghĩa nếu chưa có thiết kế đo phù hợp.

> [!TIP] Mẹo
> Viết điều kiện hoàn tất thành câu kiểm tra được. “Báo cáo tốt” khó đo; “nêu kết luận, ít nhất một căn cứ cho mỗi nhận định chính và đánh dấu điều chưa xác minh” dễ rà soát hơn.

Chi phí và độ trễ có thể xung đột. Thêm bước phản biện có thể tăng thời gian và tài nguyên nhưng giúp phát hiện sai sót. Bỏ bước đó có thể nhanh hơn, song không nên quyết định chỉ dựa vào tốc độ. Hãy xác định mức rủi ro của nhiệm vụ và cân nhắc lợi ích của bước kiểm tra. Các con số đo chỉ có ý nghĩa cùng điều kiện chạy và cách tính.

> [!WARNING] Cảnh báo
> Giới hạn lượt gọi không tự bảo đảm workflow an toàn. Cần quy định khi hết giới hạn: dừng, lưu trạng thái, báo lý do và chuyển việc cho người phù hợp; tránh tự động lặp lại vô hạn với cùng đầu vào.

Một nhật ký tốt giúp cải thiện hệ, nhưng ghi quá nhiều có thể khiến việc rà soát khó hơn và làm lộ dữ liệu. Chỉ lưu trường cần cho mục tiêu đánh giá, đặt quyền truy cập phù hợp và liên kết các sự kiện bằng mã nhiệm vụ. Điểm duyệt con người cũng cần có tiêu chí: ai duyệt, họ xem gì, có thể yêu cầu sửa hay từ chối, và hệ làm gì sau quyết định.

## 7. Ví dụ minh họa
Giả sử một nhóm nghiên cứu dùng hệ gồm tác tử tìm tài liệu, tác tử tổng hợp và tác tử phản biện để lập bản ghi nhớ về một câu hỏi khoa học. Nhóm muốn biết hệ có đủ tin cậy để tạo bản nháp nội bộ hay không.

1. **Định nghĩa hoàn tất.** Bản ghi nhớ phải trả lời đúng câu hỏi, nêu căn cứ cho nhận định chính, ghi điểm chưa chắc chắn và tuân theo cấu trúc nhóm yêu cầu. Lý do: nếu không có tiêu chí trước, nhóm có thể đánh giá mỗi lần theo cảm tính.
2. **Đo đầu ra và hoàn thành.** Người rà soát kiểm tra từng điều kiện và ghi trạng thái đạt hoặc chưa đạt. Lý do: một bản trông đầy đủ nhưng thiếu căn cứ không nên tính là hoàn thành.
3. **Theo dõi phối hợp.** Nhật ký cho biết tác tử tìm tài liệu đã bàn giao gì, tác tử tổng hợp có sử dụng không, và phản biện yêu cầu sửa điểm nào. Lý do: khi kết quả sai, nhóm định vị được nơi thông tin bị mất.
4. **Đặt giới hạn.** Nhóm quy định số vòng phản biện tối đa và dừng khi không có thay đổi hữu ích; trường hợp còn bất đồng được đưa cho người duyệt. Lý do: bất đồng không phải lúc nào cũng tự biến mất khi thêm lượt.
5. **Cân nhắc vận hành.** Ghi độ trễ và tài nguyên theo từng bước, rồi so sánh với mức chấp nhận của nhóm. Lý do: nhóm cần biết chi phí đến từ bước nào trước khi tối ưu.

## 8. Thực hành
**Đề:** Thiết kế bảng đánh giá cho workflow ba tác tử: lập câu hỏi, tìm tài liệu và tổng hợp. Nêu điều kiện hoàn tất, một tiêu chí cho mỗi chiều chất lượng, tỷ lệ hoàn thành, độ ổn định, độ trễ, chi phí và truy vết. Chỉ rõ hai điều kiện dừng và một điểm duyệt con người.

- [ ] Điều kiện hoàn tất có thể kiểm tra được.
- [ ] Mỗi chiều có cách quan sát hoặc ghi nhận.
- [ ] Nêu cách xử lý khi tác tử bàn giao thiếu hoặc trùng việc.
- [ ] Nêu kết quả khi chạm giới hạn và khi cần người duyệt.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án: hoàn tất khi bản tổng hợp trả lời câu hỏi, gắn căn cứ cho nhận định chính và ghi điều chưa xác minh. Chất lượng: người rà soát kiểm tra căn cứ; hoàn thành: trạng thái đạt đủ điều kiện; ổn định: so sánh các lần chạy trên cùng yêu cầu; độ trễ: ghi thời gian toàn workflow và từng bước; chi phí: ghi lượt gọi và tài nguyên theo cấu hình; truy vết: lưu mã nhiệm vụ, bàn giao và kết quả công cụ. Dừng khi đạt điều kiện hoặc vượt giới hạn vòng/lượt gọi. Chuyển người duyệt nếu nguồn mâu thuẫn hoặc hệ chạm giới hạn mà vẫn chưa đủ căn cứ. Khi tác tử bàn giao thiếu, đánh dấu lỗi ở ranh giới đó thay vì chỉ sửa âm thầm bản cuối.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tỷ lệ hoàn thành với chất lượng** — hệ có thể trả kết quả cho mọi yêu cầu nhưng kết quả sai; đo cả tiêu chí nội dung.
- **Nhầm độ ổn định với câu chữ giống nhau** — văn phong có thể đổi mà kết luận và căn cứ vẫn nhất quán; xác định thuộc tính cần ổn định.
- **Nhầm truy vết với lưu toàn bộ nội dung** — nhật ký cần đủ điều tra theo mục tiêu và được quản lý phù hợp, không phải càng nhiều càng tốt.
- **Nhầm tăng số lượt với tiến triển** — một vòng lặp chỉ có ích nếu giảm bất định hoặc cải thiện đầu ra; đặt điều kiện dừng và chuyển người khi cần.

## 10. Giải thích bằng lời của bạn
1. Vì sao không nên đánh giá hệ đa tác tử chỉ bằng câu trả lời cuối?
2. Tỷ lệ hoàn thành và chất lượng đầu ra khác nhau ở điểm nào?
3. Bạn sẽ ghi những sự kiện nào để truy vết một lỗi bàn giao?
4. Khi nào nên dừng tự động và yêu cầu con người duyệt?

## 11. Câu hỏi ôn tập

### Câu 1
Một nhóm muốn đo tỷ lệ nhiệm vụ hệ hoàn thành. Cách làm nào phù hợp nhất?

A. Đếm mọi phản hồi không rỗng là thành công.  
B. Định nghĩa điều kiện hoàn tất rồi đếm nhiệm vụ đạt đủ điều kiện.  
C. Chỉ ghi nhận những nhiệm vụ mất ít thời gian.  
D. Hỏi tác tử cuối xem nó có hài lòng với kết quả không.  

**Đáp án:** B. **Giải thích:** Tỷ lệ hoàn thành cần có tiêu chí hoàn tất rõ ràng; phản hồi có nội dung hoặc tự đánh giá không chứng minh nhiệm vụ đạt yêu cầu.

### Câu 2
Điều gì mô tả tốt nhất khả năng truy vết của hệ đa tác tử?

A. Hệ tạo câu trả lời có văn phong nhất quán.  
B. Hệ hoàn thành nhiều yêu cầu trong một phiên.  
C. Hệ dùng ít lượt gọi mô hình hơn các hệ khác.  
D. Có thể lần theo bước, bàn giao, công cụ và lý do kết thúc.  

**Đáp án:** D. **Giải thích:** Truy vết tập trung vào khả năng tái dựng quá trình tạo kết quả, không đồng nghĩa với chất lượng, số lượng nhiệm vụ hay chi phí.

### Câu 3
Một workflow phản biện lặp lại nhưng không giải quyết được bất đồng. Hành động nào phù hợp?

A. Đặt giới hạn vòng và chuyển trạng thái chưa giải quyết cho người duyệt.  
B. Cho các tác tử tiếp tục cho đến khi cùng dùng một cách diễn đạt.  
C. Xóa nhật ký các vòng trước để lượt mới tự đánh giá lại.  
D. Tăng số tác tử phản biện mà không đổi điều kiện dừng.  

**Đáp án:** A. **Giải thích:** Giới hạn vòng ngăn lặp không tiến triển; bất đồng còn lại cần được ghi nhận và chuyển cho người có trách nhiệm.

### Câu 4
Khi đánh giá độ ổn định, nhóm nên làm gì? (chọn nhiều)

A. So sánh các thuộc tính quan trọng qua những lần chạy hoặc tình huống tương tự.  
B. Yêu cầu mọi câu chữ phải giống hệt nhau mới xem là ổn định.  
C. Ghi nhận các lần bỏ bước, đổi kết luận hoặc thay đổi cấu trúc quan trọng.  
D. Bỏ qua điều kiện chạy vì độ ổn định chỉ thuộc về mô hình.  

**Đáp án:** A, C. **Giải thích:** Độ ổn định liên quan đến hành vi và thuộc tính mục tiêu, không đòi câu chữ giống hệt; điều kiện chạy vẫn cần được ghi nhận.

### Câu 5
Đúng hay sai: Hệ có tỷ lệ hoàn thành cao chắc chắn tạo ra đầu ra chất lượng cao.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hoàn thành chỉ cho biết hệ đạt điều kiện nhiệm vụ đã định; chất lượng nội dung cần được đánh giá riêng.

### Câu 6
Một workflow nghiên cứu nên ghi độ trễ và chi phí theo điều kiện chạy vì lý do nào?

A. Hai phép đo này luôn giống nhau giữa các cấu hình.  
B. Độ trễ có thể thay cho việc kiểm tra chất lượng.  
C. Tài nguyên và thời gian phụ thuộc mô hình, công cụ, dữ liệu và phần cứng.  
D. Ghi điều kiện chạy giúp bỏ bước duyệt đầu ra.  

**Đáp án:** C. **Giải thích:** Các phép đo vận hành phụ thuộc điều kiện; muốn diễn giải hoặc so sánh cần biết cấu hình và cách tính.

### Câu 7
Nêu hai lý do nên đưa con người vào quy trình đánh giá hệ đa tác tử.**

**Đáp án:** Con người có thể kiểm tra căn cứ khi nguồn mâu thuẫn hoặc kết luận còn rủi ro. Họ cũng có thể quyết định bước tiếp theo khi hệ chạm giới hạn mà chưa đạt điều kiện hoàn tất.

## 12. Tóm tắt kiến thức
- Đánh giá hệ đa tác tử cần xem chất lượng đầu ra và các chiều vận hành, không chỉ câu trả lời cuối.
- Tỷ lệ hoàn thành chỉ có nghĩa khi điều kiện hoàn tất được định nghĩa trước.
- Độ ổn định, độ trễ, chi phí và truy vết trả lời các câu hỏi khác nhau, nên cần đo và báo cáo riêng.
- Lỗi phối hợp cần được tìm ở các bước bàn giao; giới hạn vòng, lượt gọi và thời gian giúp chặn lặp không tiến triển.
- Điểm duyệt con người cần có điều kiện kích hoạt, bằng chứng để xem và cách xử lý sau quyết định.

## 13. Tài liệu tham khảo
- Hệ tác tử nghiên cứu khoa học với URSA
- Multi-Agent Systems
- Evaluation of Large Language Model Based Agents
- Human-in-the-Loop Systems

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Nền tảng hệ đa tác tử](./04-on-tap-nen-tang-he-da-tac-tu.md) để hệ thống hóa các khái niệm về tác tử, phối hợp và đánh giá trước khi chuyển sang kiến trúc URSA.
