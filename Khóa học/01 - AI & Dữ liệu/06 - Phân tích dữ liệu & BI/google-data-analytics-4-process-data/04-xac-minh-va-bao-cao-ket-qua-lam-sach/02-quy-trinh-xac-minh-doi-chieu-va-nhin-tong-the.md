---
id: "gda-process--25"
title: "Quy trình xác minh: đối chiếu dữ liệu gốc, nhìn tổng thể dự án và nhận diện bất thường"
description: "Thực hiện quy trình xác minh bằng cách đối chiếu dữ liệu gốc, kiểm tra mục tiêu dự án và phát hiện bất thường còn sót."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "xac-minh-du-lieu", "lam-sach-du-lieu"]
objectives:
  - "Liệt kê các bước xác minh dữ liệu sau khi làm sạch."
  - "So sánh dữ liệu gốc với dữ liệu đã làm sạch bằng kiểm tra thủ công và công cụ."
  - "Đánh giá mức độ phù hợp của dữ liệu với vấn đề kinh doanh và mục tiêu dự án."
  - "Nhận diện bất thường còn sót và đề xuất bước kiểm tra tiếp theo."
prerequisites:
  - "Xác minh dữ liệu là gì và vì sao cần xác minh"
assessment: true
---

# Quy trình xác minh: đối chiếu dữ liệu gốc, nhìn tổng thể dự án và nhận diện bất thường

> [!SUMMARY] Tóm tắt nhanh
> Xác minh không dừng ở việc rà lỗi từng ô: cần đối chiếu dữ liệu trước và sau làm sạch, kiểm tra dữ liệu có phục vụ đúng mục tiêu dự án, rồi tìm những bất thường còn sót. Quy trình này giúp tránh đưa ra quyết định kinh doanh từ dữ liệu sai hoặc lệch hướng.

## 1. Tổng quan

Sau khi sửa định dạng, lỗi chính tả hoặc bản ghi trùng, công việc chưa kết thúc. Bạn cần kiểm tra xem thay đổi có chính xác không và dữ liệu kết quả còn dùng được cho câu hỏi ban đầu hay không. Bài này nằm sau phần giải thích xác minh dữ liệu và trước phần xử lý các lỗi lặp lại. Trọng tâm là một quy trình ba bước: quay về dữ liệu gốc, nhìn toàn cảnh dự án và nhận diện bất thường.

## 2. Mục tiêu học tập

- [ ] Liệt kê các bước xác minh dữ liệu sau khi làm sạch.
- [ ] So sánh dữ liệu gốc với dữ liệu đã làm sạch bằng kiểm tra thủ công và công cụ.
- [ ] Đánh giá mức độ phù hợp của dữ liệu với vấn đề kinh doanh và mục tiêu dự án.
- [ ] Nhận diện bất thường còn sót và đề xuất bước kiểm tra tiếp theo.

## 3. Kiến thức cần chuẩn bị

Đọc [Xác minh dữ liệu là gì và vì sao cần xác minh](./01-xac-minh-du-lieu-la-gi.md) để nhớ mục đích của bước này. Hai khái niệm cần giữ trong đầu: dữ liệu gốc là trạng thái trước khi xử lý; dữ liệu đã làm sạch là phiên bản đã được biến đổi theo quy tắc có chủ đích. Việc so sánh hai phiên bản giúp kiểm tra thay đổi có hợp lý và có thể giải thích được hay không.

## 4. Thử đoán trước

1. Nếu khảo sát gửi cho 1.000 khách hàng nhưng có hơn 1.000 phản hồi, điều đó chứng minh chắc chắn có lỗi gì không?
2. Vì sao cần hỏi dữ liệu đang giải quyết vấn đề kinh doanh nào sau khi hoàn tất làm sạch?
3. Làm sao kiểm tra các ô trống và lỗi chính tả mà không chỉ dựa vào một phương pháp?

## 5. Kiến thức cốt lõi

### 5.1. Quy trình xác minh gồm ba bước

**Data verification** (xác minh dữ liệu) là kiểm tra có hệ thống để xác nhận công việc làm sạch được thực hiện chính xác và kết quả đủ đáng tin cậy, hữu ích. Có thể hình dung quy trình như sau:

```mermaid
flowchart TD
    A["Đối chiếu dữ liệu gốc"] --> B["Nhìn tổng thể dự án"]
    B --> C["Tìm bất thường còn sót"]
    C --> D["Kiểm tra và sửa nếu cần"]
```

Bước đầu tiên phát hiện thay đổi không mong muốn. Bước thứ hai kiểm tra dữ liệu vẫn phục vụ mục tiêu. Bước thứ ba rà tìm lỗi còn lại, kể cả những lỗi không hiện rõ khi chỉ xem vài dòng.

### 5.2. Đối chiếu trước và sau làm sạch

Quay lại bộ dữ liệu chưa xử lý và so sánh với bộ đã làm sạch. Tập trung vào các lỗi phổ biến như giá trị trống, lỗi chính tả, khoảng trắng thừa, dấu ngoặc kép không mong muốn và bản ghi trùng. Đừng chỉ hỏi “đã sửa chưa”; hãy hỏi “sửa theo quy tắc nào, và kết quả có còn phản ánh dữ liệu ban đầu đúng cách không?”.

Có thể tìm giá trị trống bằng cách xem thủ công, dùng định dạng có điều kiện để làm nổi bật ô, hoặc lọc dữ liệu. Muốn kiểm tra lỗi chính tả, dùng **Find and replace** (Tìm và thay thế): công cụ tìm một cụm từ rồi thay bằng một cụm khác. Trước khi thay, cần xác nhận cụm tìm thấy thực sự là lỗi; một từ giống nhau có thể hợp lệ trong ngữ cảnh khác.

### 5.3. Kiểm tra số lượng và các phép làm sạch

**COUNTA** là hàm đếm số ô không trống trong một phạm vi. So sánh kết quả trước và sau làm sạch có thể giúp nhận ra số lượng giá trị thay đổi bất thường. COUNTA không tự xác định ô nào sai, cũng không phân biệt giá trị hợp lệ với giá trị lỗi; nó chỉ cung cấp một phép kiểm tra tổng số ô có nội dung.

**TRIM** (hàm loại bỏ khoảng trắng thừa) thường được dùng để bỏ khoảng trắng ở đầu, cuối và khoảng trắng dư giữa các từ theo cách triển khai của bảng tính. Công cụ **Remove duplicates** (xóa bản ghi trùng lặp) tìm và loại bỏ các mục trùng theo cột hoặc phạm vi được chọn. Hai công cụ có thể tiết kiệm thời gian, nhưng kết quả vẫn cần được rà lại: hai dòng giống nhau chưa chắc là bản ghi trùng nếu chúng đại diện cho hai giao dịch riêng biệt.

| Cách kiểm tra | Có thể phát hiện | Giới hạn cần nhớ |
|---|---|---|
| Xem thủ công | Giá trị trống, lỗi dễ nhận thấy, nội dung bất thường | Khó rà toàn bộ bảng lớn |
| Định dạng có điều kiện hoặc bộ lọc | Ô trống, giá trị ngoài quy tắc, nhóm cần rà soát | Phụ thuộc vào quy tắc đã đặt |
| Find and replace | Cụm từ cần tìm và thay thế | Có thể thay nhầm nếu không kiểm tra ngữ cảnh |
| COUNTA | Số ô không trống trong phạm vi | Không chỉ ra ô nào sai hoặc có trùng hay không |
| Remove duplicates | Các hàng trùng theo trường đã chọn | Có thể xóa bản ghi hợp lệ nếu chọn khóa không phù hợp |

### 5.4. Nhìn lại vấn đề kinh doanh và mục tiêu

Một dự án có thể thay đổi hoặc chuyển hướng mà nhóm không nhận ra. Hãy hỏi: “Dữ liệu này được dùng để giải quyết vấn đề gì?”. Nếu không trả lời được, nhóm khó biết cần phân tích trường dữ liệu nào và tiêu chí nào để đánh giá kết quả.

Tiếp theo, xác nhận mục tiêu cụ thể. Chẳng hạn, nếu mục tiêu là thu thập phản hồi khách hàng để cải thiện sản phẩm, dữ liệu thu thập và làm sạch phải phù hợp với mục tiêu đó. Xem lại nguồn dữ liệu, quy trình thu thập, những gì có thể bị bỏ sót và các giả định đang được dùng. Một đồng nghiệp có thể phát hiện điều mà người làm sạch đã quen mắt bỏ qua.

### 5.5. Tìm những bất thường còn sót

Hãy tự hỏi: “Các con số có hợp lý không?”. Ví dụ, nếu khảo sát gửi tới 1.000 khách hàng nhưng có hơn 1.000 phản hồi, cần điều tra. Có thể một khách hàng đã trả lời nhiều lần; cũng có thể lỗi làm sạch khiến bản ghi hoặc trường dữ liệu bị nhân đôi. Con số vượt kỳ vọng là dấu hiệu cần kiểm tra, chứ tự nó chưa xác định nguyên nhân.

## 6. Giải thích chi tiết

### Đối chiếu là kiểm tra thay đổi, không chỉ kiểm tra lỗi

Bản dữ liệu gốc đóng vai trò mốc tham chiếu. Khi dữ liệu sạch có ít ô trống hơn, đó có thể là kết quả của việc xử lý đúng; nhưng cũng có thể ai đó đã điền giá trị không có căn cứ. Khi số dòng giảm sau khi xóa trùng, cần biết quy tắc xác định trùng là gì và những dòng nào bị loại. Nếu không thể giải thích thay đổi, cần kiểm tra lại trước khi dùng kết quả.

Một cách thực tế là lấy vài trường hợp đã sửa và lần theo từ giá trị gốc tới giá trị cuối. Với vấn đề áp dụng hàng loạt, đối chiếu số lượng, lọc các giá trị bị tác động và kiểm tra những trường hợp ngoại lệ. Kết hợp các cách này giúp giảm nguy cơ bỏ lọt lỗi mà một phép đếm tổng không thể nhìn ra.

### Nhìn tổng thể giữ dự án đúng hướng

Một bảng dữ liệu có thể sạch về mặt định dạng nhưng không trả lời được câu hỏi của dự án. Ví dụ, nhóm có thể tốn thời gian xử lý phản hồi về website trong khi mục tiêu là cải thiện một sản phẩm khác. Nếu không quay lại câu hỏi kinh doanh và mục tiêu cụ thể, nhóm có thể hoàn thành phần làm sạch nhưng không giải quyết đúng vấn đề.

> [!TIP] Kiểm tra mục tiêu
> Viết một câu mô tả vấn đề kinh doanh và một câu mô tả mục tiêu dự án. Sau đó chỉ ra các trường dữ liệu nào đóng góp trực tiếp vào mục tiêu đó.

### Bất thường là tín hiệu để điều tra

Số phản hồi lớn hơn số người được mời là dấu hiệu cần tìm nguyên nhân, không phải bằng chứng tự động rằng có gian lận hoặc dữ liệu sai. Kiểm tra mã người trả lời, thời điểm gửi, quy tắc một người được trả lời bao nhiêu lần và lịch sử biến đổi dữ liệu. Đồng nghiệp xem độc lập cũng có thể nhận ra giả định sai trong quy tắc làm sạch.

> [!WARNING] Đừng xóa vội
> Không xóa dòng chỉ vì nó trông giống dòng khác. Xác định trường nào dùng để nhận diện một thực thể hoặc giao dịch, rồi kiểm tra các trường liên quan trước khi loại bản ghi.

> [!NOTE] Giới hạn công cụ
> COUNTA và các công cụ tìm kiếm giúp khoanh vùng, nhưng không thay thế việc xác định quy tắc nghiệp vụ. Một phép đếm hợp lý vẫn có thể che giấu lỗi phân loại hoặc thay thế sai giá trị.

## 7. Ví dụ minh họa

Một công ty thương mại điện tử khảo sát 1.000 khách hàng để cải thiện sản phẩm. Nhiều phản hồi phàn nàn về nền tảng website. Nếu nhóm chuyển toàn bộ sự chú ý sang website mà không kiểm tra lại mục tiêu, dự án có thể đi lệch khỏi câu hỏi ban đầu. Trong tình huống này, nhóm phải tạm dừng và quay lại giải quyết vấn đề chính.

Có thể xử lý theo từng bước:

1. **Đối chiếu dữ liệu:** Mở bản gốc và bản đã làm sạch. Kiểm tra các ô trống, lỗi tên sản phẩm, khoảng trắng và thay đổi số dòng. Dùng lọc hoặc định dạng có điều kiện để khoanh vùng giá trị cần rà.
2. **Kiểm tra thay thế:** Nếu tên sản phẩm bị nhập sai, dùng Find and replace để tìm cụm sai và thay bằng cách viết chuẩn. Xem lại các kết quả thay để chắc rằng không làm đổi trường hợp hợp lệ.
3. **So sánh số lượng:** Dùng COUNTA trên phạm vi phản hồi trước và sau xử lý. Nếu số ô có nội dung thay đổi, xác định thay đổi đến từ ô trống được xử lý, giá trị bị xóa hay một biến đổi khác; không kết luận nguyên nhân chỉ từ tổng số.
4. **Nhìn lại mục tiêu:** Đọc lại câu hỏi kinh doanh và mục tiêu cải thiện sản phẩm. Xác định phản hồi về website có liên quan trực tiếp, là một phát hiện phụ, hay đang làm nhóm lệch khỏi phạm vi dự án.
5. **Tìm bất thường:** Nếu số phản hồi lớn hơn số khách hàng được mời, kiểm tra phản hồi lặp theo mã khách hàng và thời gian. Xem xét cả khả năng một người trả lời nhiều lần lẫn lỗi trùng lặp do xử lý.
6. **Nhờ người khác rà soát:** Đề nghị đồng nghiệp xem quy tắc làm sạch và kết luận về phạm vi. Góc nhìn khác có thể phát hiện dữ liệu bị bỏ sót hoặc giả định chưa được xác nhận.

Lý do của từng bước là tách ba câu hỏi: dữ liệu đã bị biến đổi ra sao, dữ liệu có còn trả lời đúng vấn đề không, và còn dấu hiệu nào cần điều tra. Nhờ vậy, một con số lạ không lập tức biến thành kết luận, còn một phát hiện hấp dẫn cũng không tự động thay thế mục tiêu dự án.

## 8. Thực hành

**Đề bài:** Một nhóm mời 1.000 khách hàng trả lời khảo sát cải thiện sản phẩm. Sau làm sạch, nhóm thấy một số tên sản phẩm có lỗi chính tả, một số ô phản hồi trống, có các hàng trông giống nhau và tổng phản hồi cao hơn 1.000. Mục tiêu ban đầu là cải thiện sản phẩm. Hãy lập các bước xác minh trước khi nhóm dùng kết quả.

- [ ] Nêu cách đối chiếu bản gốc với bản đã làm sạch.
- [ ] Chọn ít nhất hai cách kiểm tra ô trống hoặc lỗi chính tả.
- [ ] Giải thích cách dùng COUNTA và một giới hạn của hàm.
- [ ] Nêu điều cần kiểm tra trước khi xóa hàng trông giống nhau.
- [ ] Đề xuất cách quay lại mục tiêu dự án và điều tra số phản hồi cao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Mở bản gốc và bản đã làm sạch để so sánh các trường bị tác động, số hàng và một số trường hợp cụ thể. Dùng bộ lọc hoặc định dạng có điều kiện để tìm ô trống; tìm lỗi chính tả bằng Find and replace sau khi xác nhận cụm từ cần sửa. Dùng COUNTA để so sánh số ô không trống trong cùng phạm vi trước và sau xử lý, nhưng nhớ hàm không chỉ ra ô nào sai hay vì sao số lượng đổi. Trước khi xóa các hàng giống nhau, xác định khóa nhận diện khách hàng hoặc phản hồi và kiểm tra các trường liên quan. Cuối cùng, nhắc lại mục tiêu cải thiện sản phẩm, xem nguồn và quy trình thu thập, rồi điều tra phản hồi lặp theo mã khách hàng hoặc thời gian. Nhờ đồng nghiệp rà lại quy tắc và kết luận.</p>
</details>

## 9. Những lỗi thường gặp

- **Nhầm đối chiếu với đếm tổng** — đếm giúp phát hiện thay đổi về số lượng, còn đối chiếu cần kiểm tra cả giá trị và quy tắc đã áp dụng.
- **Nhầm dấu hiệu với kết luận** — hơn 1.000 phản hồi là bất thường cần điều tra, chưa đủ để khẳng định một người trả lời nhiều lần hay dữ liệu bị nhân đôi.
- **Nhầm dữ liệu sạch với dữ liệu phù hợp** — dữ liệu có thể không còn lỗi định dạng nhưng vẫn không trả lời vấn đề kinh doanh.
- **Nhầm Find and replace với kiểm tra ngữ cảnh** — công cụ tìm và thay cụm từ; người phân tích vẫn phải xác nhận mỗi cách thay là đúng.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả ba bước chính của quy trình xác minh bằng lời của bạn.
2. Vì sao nên giữ dữ liệu gốc để so sánh sau làm sạch?
3. Hãy giải thích một tình huống mà COUNTA hữu ích và một điều hàm này không thể kết luận.
4. Bạn sẽ làm gì khi một kết quả phân tích có vẻ lệch khỏi mục tiêu dự án?

## 11. Câu hỏi ôn tập

### Câu 1

Bước đầu tiên nên làm khi xác minh một bộ dữ liệu đã được làm sạch là gì?

A. Quay lại dữ liệu gốc và so sánh với dữ liệu đã làm sạch  
B. Xóa mọi dòng có giá trị trống  
C. Thay đổi mục tiêu dự án theo kết quả hiện có  
D. Gộp các cột có tên gần giống nhau  

**Đáp án:** A. **Giải thích:** So sánh với dữ liệu gốc giúp nhận ra thay đổi và lỗi còn sót. B có thể loại bỏ dữ liệu hợp lệ; C làm dự án lệch hướng; D không phải bước xác minh mặc định.

### Câu 2

Find and replace thực hiện chức năng nào?

A. Đếm số ô không trống trong một vùng  
B. Tìm một cụm từ rồi thay bằng cụm khác  
C. Xóa mọi hàng có nội dung giống nhau  
D. Đánh dấu ô trống bằng màu nền  

**Đáp án:** B. **Giải thích:** Find and replace tìm một cụm từ và thay bằng cụm khác. A là chức năng của COUNTA; C gần với Remove duplicates; D có thể thực hiện bằng định dạng có điều kiện.

### Câu 3

COUNTA giúp kiểm tra điều gì khi so sánh trước và sau làm sạch?

A. Số lỗi chính tả đã được sửa chính xác  
B. Số khách hàng duy nhất trong khảo sát  
C. Số ô không trống trong một phạm vi  
D. Mục tiêu dự án có còn phù hợp không  

**Đáp án:** C. **Giải thích:** COUNTA đếm ô không trống. Hàm không xác nhận chính tả, tính duy nhất của khách hàng hay mức độ phù hợp với mục tiêu.

### Câu 4

Nhóm khảo sát 1.000 khách hàng nhưng nhận hơn 1.000 phản hồi. (chọn nhiều) Những khả năng nào nên được kiểm tra?

A. Một khách hàng có thể đã trả lời nhiều lần  
B. Mọi phản hồi đều chắc chắn hợp lệ  
C. Lỗi làm sạch có thể đã nhân đôi dữ liệu  
D. Mục tiêu dự án chắc chắn đã thay đổi  

**Đáp án:** A, C. **Giải thích:** Trả lời lặp và lỗi trùng lặp do làm sạch đều là khả năng cần điều tra. Số lượng cao không chứng minh mọi phản hồi hợp lệ, cũng không tự chứng minh mục tiêu đã thay đổi.

### Câu 5

Một bảng không còn lỗi định dạng thì chắc chắn đã phù hợp với vấn đề kinh doanh của dự án. (đúng/sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Định dạng sạch không đảm bảo dữ liệu trả lời đúng câu hỏi kinh doanh. Cần xem lại mục tiêu, nguồn và quy trình thu thập.

### Câu 6

Vì sao cần nhờ đồng nghiệp xem dữ liệu và quy tắc làm sạch?

A. Để đồng nghiệp tự đổi mục tiêu dự án  
B. Để thay thế hoàn toàn việc so sánh dữ liệu gốc  
C. Để xác nhận mọi hàng trùng đều có thể xóa  
D. Để có góc nhìn khác và phát hiện giả định hoặc thiếu sót  

**Đáp án:** D. **Giải thích:** Người khác có thể nhận ra điều người xử lý đã quen mắt bỏ qua. Việc rà soát bổ sung cho đối chiếu, không thay thế nó hay trao quyền đổi mục tiêu tùy ý.

### Câu 7

Nêu ngắn gọn cách xác minh khi bản dữ liệu sau làm sạch có ít ô trống hơn bản gốc.

**Đáp án:** So sánh các ô đã thay đổi với dữ liệu gốc và quy tắc xử lý. Dùng COUNTA để so sánh số ô không trống, sau đó kiểm tra từng thay đổi quan trọng để biết giá trị được xử lý có căn cứ hay không.

## 12. Tóm tắt kiến thức

- Xác minh gồm đối chiếu dữ liệu gốc, nhìn tổng thể mục tiêu dự án và tìm bất thường còn sót.
- Ô trống có thể được tìm bằng kiểm tra thủ công, định dạng có điều kiện hoặc bộ lọc.
- Find and replace tìm một cụm từ rồi thay bằng cụm khác; cần kiểm tra ngữ cảnh trước khi thay hàng loạt.
- COUNTA đếm ô không trống trong một phạm vi, hữu ích để so sánh số lượng trước và sau làm sạch nhưng không giải thích nguyên nhân.
- Bất thường như số phản hồi vượt số người được mời là tín hiệu điều tra, không tự nó là kết luận.
- Nhìn lại vấn đề kinh doanh, mục tiêu, nguồn dữ liệu và quy trình thu thập giúp dự án giữ đúng hướng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 4: Process Data from Dirty to Clean (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Xử lý lỗi lặp lại: bảng tổng hợp, CASE và danh sách kiểm tra làm sạch](./03-loi-lap-lai-bang-tong-hop-case-va-danh-sach-kiem-tra.md) để nhận diện các vấn đề xuất hiện lặp lại và xử lý chúng nhất quán.
