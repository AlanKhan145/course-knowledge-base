---
id: stock-beginners-s02-l015
title: "Chỉ số chứng khoán (Stock Index)"
description: "Giải thích cách lựa chọn thành phần, tính chỉ số theo giá và vốn hóa, phân bổ đều và đánh giá hiệu suất so với benchmark."
order: 4
duration: 6
difficulty: beginner
language: vi
tags: [chi-so-chung-khoan, von-hoa, benchmark, thi-truong, alpha]
objectives:
  - Giải thích chỉ số chứng khoán đại diện cho một rổ tài sản.
  - Phân biệt chỉ số price-weighted, market-cap-weighted và equal-weighted.
  - Tính mức chỉ số, vốn hóa, trọng số và mức đóng góp của cổ phiếu.
  - Đánh giá mức độ phù hợp của benchmark và phân biệt lợi suất vượt chuẩn với alpha điều chỉnh rủi ro.
prerequisites:
  - "[Chứng khoán](03-securities.md)"
assessment: true
source: "Udemy 696616 — Stock Index"
---

# Chỉ số chứng khoán (Stock Index)

> [!SUMMARY] Một câu tóm tắt
> Chỉ số chứng khoán cô đọng biến động của một nhóm cổ phiếu thành một con số; cách chọn thành phần và cách gán trọng số quyết định con số đó phản ánh điều gì.

## 1. Tổng quan

Khi đọc tin thị trường, bạn thường gặp các câu như “Dow Jones tăng 1%” hoặc “VN-Index giảm 10 điểm”. Đằng sau những con số đó là một rổ cổ phiếu được lựa chọn và tổng hợp theo quy tắc nhất định. Nếu hai cổ phiếu cùng tăng 10%, chúng vẫn có thể tác động rất khác nhau lên chỉ số. Bài học này giúp bạn tự tính toán và giải thích hiện tượng đó, đồng thời sử dụng chỉ số đúng mục đích khi đánh giá danh mục đầu tư.

### 1.1. Lộ trình học

| Module nội bộ | Bài học nhỏ | Kết quả cần đạt |
|---|---|---|
| Module 1 — Nền tảng | Bài 1: Chỉ số đại diện cho điều gì? | Phân biệt chỉ số, thị trường và rổ thành phần |
| Module 2 — Phương pháp tính | Bài 2: Price-weighted; Bài 3: Market-cap-weighted; Bài 4: Equal-weighted và divisor | Tự tính trọng số và lợi suất chỉ số |
| Module 3 — Ứng dụng | Bài 5: Benchmark và alpha; Bài 6: Đọc và so sánh chỉ số | Nhận diện giới hạn và so sánh hiệu suất đúng cách |

Tất cả module, bài nhỏ, sơ đồ, biểu đồ, bài tập và câu hỏi được tích hợp trong tài liệu này. Thời lượng metadata 6 phút được giữ theo bài gốc; phần luyện tập cần thêm thời gian tùy người học.

### 1.2. Bản đồ kiến thức

```mermaid
flowchart TD
    A[Module 1: Rổ cổ phiếu và phạm vi] --> B[Module 2: Quy tắc tính]
    B --> C[Theo giá]
    B --> D[Theo vốn hóa]
    B --> E[Phân bổ đều]
    C --> F[Trọng số và lợi suất chỉ số]
    D --> F
    E --> F
    F --> G[Module 3: Benchmark và đánh giá hiệu suất]
    classDef main fill:#E0F2FE,stroke:#0369A1,color:#0C4A6E
    classDef method fill:#F0FDF4,stroke:#15803D,color:#14532D
    class A,B,F,G main
    class C,D,E method
```

Ba phương pháp tính cùng đi từ một rổ tài sản, nhưng khác nhau ở mức ảnh hưởng dành cho từng thành phần. Sau khi nắm điều này, bạn mới có thể đọc chỉ số và chọn chuẩn tham chiếu hợp lý.

## 2. Mục tiêu học tập

- [ ] Giải thích được phạm vi đại diện của chỉ số chung và chỉ số ngành.
- [ ] Tính được mức chỉ số theo giá trong mô hình đơn giản.
- [ ] Tính được vốn hóa, trọng số và mức đóng góp vào lợi suất chỉ số.
- [ ] Phân biệt được ba phương pháp gán trọng số và vai trò của divisor.
- [ ] Phân biệt điểm chỉ số, phần trăm thay đổi, lợi suất vượt chuẩn và alpha.
- [ ] Kiểm tra được tính phù hợp của benchmark trước khi so sánh.

## 3. Kiến thức cần chuẩn bị

- Bài trước: [Chứng khoán](03-securities.md).
- Giá cổ phiếu là giá của một cổ phần; số cổ phiếu lưu hành là số cổ phần đang tồn tại do công ty phát hành và được nắm giữ, không gồm cổ phiếu quỹ.
- Lợi suất giá: $r=(P_1-P_0)/P_0$; nhân 100 để biểu diễn phần trăm.
- Tỷ trọng là phần của một thành phần trong tổng thể. Tổng trọng số của rổ trong bài bằng 100%.

## 4. Thử đoán trước

1. A có giá 10, B có giá 10.000. Nếu mỗi mã lần lượt tăng 10%, mã nào làm chỉ số theo giá tăng nhiều hơn?
2. Một doanh nghiệp có giá cổ phiếu thấp hơn có thể lớn hơn doanh nghiệp giá cao không?
3. Nếu chỉ số tăng 5%, có bắt buộc tất cả cổ phiếu trong rổ đều tăng không?
4. Quỹ tăng 12%, benchmark tăng 8%: quỹ vượt chuẩn bao nhiêu điểm phần trăm? Có đủ dữ liệu để kết luận kỹ năng của quản lý quỹ không?

## 5. Kiến thức cốt lõi

### 5.1. Module 1 — Bài 1: Chỉ số là gì?

**Chỉ số chứng khoán (stock index)** là thước đo tổng hợp sự thay đổi của một nhóm chứng khoán theo phương pháp xác định. Tùy tiêu chí lựa chọn, chỉ số có thể đại diện cho một thị trường, một phân khúc hoặc một ngành cụ thể.

| Phạm vi | Ví dụ | Ý nghĩa |
|---|---|---|
| Thị trường hoặc nhóm cổ phiếu lớn | S&P 500, Nifty 50, VN-Index | Theo dõi thị trường/phân khúc theo quy tắc riêng |
| Ngành ngân hàng | Chỉ số ngành ngân hàng | Theo dõi nhóm doanh nghiệp ngân hàng |
| Ngành bất động sản | Chỉ số ngành bất động sản | Theo dõi nhóm doanh nghiệp bất động sản |

Chỉ số thường được truyền thông sử dụng như tín hiệu về diễn biến và tâm lý thị trường, nhưng không phải là phép đo trực tiếp của GDP, sức khỏe của mọi doanh nghiệp hay lợi suất của mọi nhà đầu tư.

![Biểu đồ lịch sử Dow Jones Industrial Average, trục tung theo thang logarit](https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/DJIA_historical_graph_%28log%29.svg/3840px-DJIA_historical_graph_%28log%29.svg.png "Dow Jones Industrial Average — biểu đồ lịch sử, thang logarit")

*Nguồn ảnh: [Lalala666 và các lần cập nhật trên Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DJIA_historical_graph_(log).svg), public domain. Biểu đồ lịch sử (phiên bản cập nhật năm 2018), không phải dữ liệu thời gian thực. Trục logarit giúp so sánh thay đổi tương đối qua các giai đoạn.*

**Cách một chỉ số được hình thành**

```mermaid
flowchart LR
    A[Thị trường] --> B[Chọn phạm vi]
    B --> C[Lọc thành phần]
    C --> D[Gán trọng số]
    D --> E[Tính mức chỉ số]
    E --> F[Công bố và theo dõi]
    G[Rà soát và tái cân bằng] --> C
    F --> G
    classDef step fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A
    class A,B,C,D,E,F,G step
```

Nhà cung cấp chỉ số xác định tiêu chí lựa chọn, phương pháp tính và lịch rà soát. Rà soát thành phần (reconstitution) có thể thay đổi danh sách cổ phiếu; tái cân bằng (rebalancing) điều chỉnh tỷ trọng theo quy tắc.

> [!NOTE] Chỉ số không phải cổ phiếu
> Bản thân chỉ số là một thước đo. Quỹ chỉ số hoặc ETF có thể được thiết kế để mô phỏng thước đo đó, nhưng kết quả thực tế của sản phẩm có thể khác chỉ số.

### 5.2. Module 2 — Bài 2: Chỉ số gia quyền theo giá (Price-weighted)

Trong mô hình nhập môn, với $n$ cổ phiếu và chưa có sự kiện cần điều chỉnh, mức chỉ số là trung bình cộng các mức giá:

$$
I=\frac{\sum_{i=1}^{n}P_i}{n}
$$

Trọng số theo giá tại đầu kỳ:

$$
w_i=\frac{P_i}{\sum_{j=1}^{n}P_j}
$$

**Ví dụ trọng tâm:** A có giá 10, B có giá 10.000 (đơn vị tiền giả định). Ban đầu chỉ số có giá trị:

$$
I_0=\frac{10+10.000}{2}=5.005\text{ điểm}
$$

| Kịch bản độc lập | Giá A | Giá B | Mức chỉ số | Thay đổi điểm | Lợi suất chỉ số |
|---|---:|---:|---:|---:|---:|
| Ban đầu | 10 | 10.000 | 5.005 | 0 | 0% |
| A tăng 10%, B đứng yên | 11 | 10.000 | 5.005,5 | +0,5 | +0,00999% |
| B tăng 10%, A đứng yên | 10 | 11.000 | 5.505 | +500 | +9,99001% |

Hai kịch bản đều xuất phát từ cùng mức ban đầu. Mặc dù mỗi cổ phiếu tăng cùng tỷ lệ 10%, B làm chỉ số thay đổi số điểm gấp 1.000 lần A do giá danh nghĩa cao hơn 1.000 lần.

```mermaid
xychart-beta
    title "Chỉ số theo giá trong ba kịch bản"
    x-axis ["Ban đầu", "A +10%", "B +10%"]
    y-axis "Điểm chỉ số" 0 --> 6000
    bar [5005, 5005.5, 5505]
```

Biểu đồ dùng trục bắt đầu từ 0 để không phóng đại chênh lệch. Mức 5.005,5 gần như trùng với 5.005 trên biểu đồ, nên cần đọc thêm bảng số liệu chính xác.

> [!WARNING] Điểm dễ nhầm
> Hai mã có cùng số lần xuất hiện trong công thức trung bình giá, nhưng **không có cùng trọng số lợi suất**. A chiếm khoảng 0,0999%, còn B chiếm 99,9001% tại đầu kỳ.

Ví dụ thực tế: [Dow Jones Industrial Average (DJIA)](https://www.spglobal.com/spdji/en/research-insights/index-literacy/the-sp-500-and-the-dow/) áp dụng phương pháp theo giá, với divisor được điều chỉnh theo quy tắc của nhà cung cấp.

### 5.3. Module 2 — Bài 3: Chỉ số gia quyền theo vốn hóa (Market-cap-weighted)

**Vốn hóa thị trường (market capitalization)** là giá trị thị trường của toàn bộ cổ phiếu đang lưu hành của một công ty.

$$
MC_i=P_i\times Q_i
$$

Trong đó $P_i$ là giá cổ phiếu và $Q_i$ là số cổ phiếu lưu hành. Trọng số theo vốn hóa toàn phần:

$$
w_i=\frac{MC_i}{\sum_{j=1}^{n}MC_j}
$$

Giữ nguyên giá của A và B ở bài 2, bổ sung số cổ phiếu lưu hành:

| Công ty | Giá | Cổ phiếu lưu hành | Vốn hóa | Trọng số |
|---|---:|---:|---:|---:|
| A | 10 | 100.000 | 1.000.000 | 90,9091% |
| B | 10.000 | 10 | 100.000 | 9,0909% |
| Tổng | — | — | 1.100.000 | 100% |

$$
w_A=\frac{1.000.000}{1.100.000}=\frac{10}{11},\quad w_B=\frac{1}{11}
$$

```mermaid
pie showData
    title Phân bổ vốn hóa của rổ A và B
    "A: 1.000.000" : 1000000
    "B: 100.000" : 100000
```

A có giá mỗi cổ phiếu rất thấp nhưng vốn hóa gấp 10 lần B. Vì vậy A có mức ảnh hưởng cao hơn khi tính theo vốn hóa.

**Từ trọng số đến mức chỉ số.** Để chuẩn hóa mức gốc thành 100 điểm, trong ví dụ đơn giản không thay đổi số lượng cổ phiếu và không có sự kiện điều chỉnh:

$$
I_t=100\times\frac{\sum_i P_{i,t}Q_i}{\sum_i P_{i,0}Q_i}
$$

| Kịch bản độc lập | Tổng vốn hóa mới | Mức chỉ số (gốc 100) | Lợi suất |
|---|---:|---:|---:|
| Ban đầu | 1.100.000 | 100 | 0% |
| A tăng 10% | 1.200.000 | 109,0909 | +9,0909% |
| B tăng 10% | 1.110.000 | 100,9091 | +0,9091% |

Trong một kỳ đơn giản, với trọng số đầu kỳ và không có sự kiện làm thay đổi cấu trúc rổ:

$$
r_I=\sum_{i=1}^{n}w_{i,0}r_i
$$

Mức đóng góp của mỗi mã vào lợi suất chỉ số là $w_{i,0}r_i$. Chẳng hạn A tăng 10% đóng góp $90,9091\%\times10\%=9,0909$ điểm phần trăm.

> [!NOTE] Vốn hóa điều chỉnh free float — kiến thức mở rộng
> Nhiều chỉ số thực tế sử dụng vốn hóa điều chỉnh theo tỷ lệ cổ phiếu đủ điều kiện giao dịch tự do: $MC_i^{float}=P_iQ_if_i$, với $f_i$ là hệ số free float theo phương pháp của chỉ số. Ví dụ nếu A có hệ số 0,5 thì vốn hóa điều chỉnh là 500.000. S&P 500 là ví dụ về phương pháp gia quyền theo vốn hóa điều chỉnh free float. Xem [phương pháp và ví dụ của S&P DJI](https://www.spglobal.com/spdji/en/research-insights/index-literacy/the-sp-500-and-the-dow/).

### 5.4. Module 2 — Bài 4: Equal-weighted và divisor

**Equal-weighted** phân bổ trọng số bằng nhau tại thời điểm tái cân bằng:

$$
w_i=\frac{1}{n}
$$

Rổ A và B có trọng số đầu kỳ 50% mỗi mã. Nếu một mã tăng 10% và mã còn lại đứng yên, chỉ số tăng 5% trong cả hai kịch bản. Sau khi giá thay đổi, tỷ trọng có thể lệch khỏi 50%; cần tái cân bằng theo lịch để đưa trọng số trở lại mục tiêu.

**So sánh ba phương pháp trên cùng dữ liệu A và B**

| Phương pháp | Trọng số A | Trọng số B | A +10% | B +10% |
|---|---:|---:|---:|---:|
| Price-weighted | 0,0999% | 99,9001% | +0,00999% | +9,99001% |
| Market-cap-weighted | 90,9091% | 9,0909% | +9,0909% | +0,9091% |
| Equal-weighted | 50% | 50% | +5% | +5% |

```mermaid
xychart-beta
    title "Trọng số của A và B theo từng phương pháp"
    x-axis ["Theo giá", "Theo vốn hóa", "Phân bổ đều"]
    y-axis "Trọng số (%)" 0 --> 100
    bar [0.0999, 90.9091, 50]
    bar [99.9001, 9.0909, 50]
```

*Chú giải: chuỗi cột thứ nhất là A; chuỗi cột thứ hai là B. Bảng phía trên ghi chính xác các giá trị, không phụ thuộc màu của trình hiển thị.*

```mermaid
xychart-beta
    title "Lợi suất chỉ số khi chỉ một mã tăng 10%"
    x-axis ["Theo giá", "Theo vốn hóa", "Phân bổ đều"]
    y-axis "Lợi suất (%)" 0 --> 10
    bar [0.00999, 9.0909, 5]
    bar [9.99001, 0.9091, 5]
```

*Chuỗi thứ nhất: A tăng 10%. Chuỗi thứ hai: B tăng 10%. Mỗi cặp cột là hai kịch bản riêng biệt.*

**Divisor (số chia chỉ số)** — kiến thức mở rộng. Công thức thực tế của chỉ số theo giá có dạng $I=\sum_i P_i/D$, trong đó $D$ không nhất thiết bằng số lượng cổ phiếu. Chỉ số theo vốn hóa cũng thường dùng số chia: $I=\sum_i MC_i/D$ (với vốn hóa được định nghĩa theo phương pháp của chỉ số). Divisor giúp duy trì tính liên tục khi có những sự kiện phi thị trường cần điều chỉnh.

Ví dụ: hai mã giá 100 và 100, divisor ban đầu bằng 2, chỉ số bằng 100. Nếu mã thứ nhất chia tách 2:1, giá lý thuyết còn 50, mã thứ hai vẫn 100. Để tránh chỉ số giảm giả tạo, divisor mới bằng $(50+100)/100=1,5$. Chỉ số vẫn bằng 100 nếu không có biến động giá thực tế khác.

### 5.5. Module 3 — Bài 5: Benchmark và alpha

**Benchmark** là chuẩn tham chiếu để đánh giá hiệu suất của một danh mục hoặc quỹ. Nếu một quỹ cổ phiếu tăng 12% trong năm còn chỉ số phù hợp tăng 8%, lợi suất vượt chuẩn đơn giản là:

$$
R_{excess}=R_p-R_b=12\%-8\%=4\text{ điểm phần trăm}
$$

Trong cách diễn giải nhập môn, chênh lệch này đôi khi được gọi là alpha so với benchmark. Chính xác hơn, đó là **active return** (lợi suất vượt chuẩn). Alpha điều chỉnh rủi ro phụ thuộc mô hình đánh giá, ví dụ Jensen's alpha theo CAPM:

$$
\alpha_p=R_p-[R_f+\beta_p(R_m-R_f)]
$$

Công thức minh họa sử dụng lợi suất cùng kỳ: $R_p$ là lợi suất danh mục, $R_f$ là lợi suất phi rủi ro, $R_m$ là lợi suất thị trường và $\beta_p$ đo độ nhạy với thị trường. Trong ước lượng thực nghiệm, alpha thường là hệ số chặn của hồi quy lợi suất vượt lãi suất phi rủi ro.

Ví dụ cùng kỳ: $R_p=12\%$, $R_m=8\%$, $R_f=2\%$, $\beta_p=1,5$. Lợi suất theo CAPM bằng $2\%+1,5(8\%-2\%)=11\%$, nên alpha minh họa là 1 điểm phần trăm, khác với 4 điểm phần trăm vượt chuẩn.

```mermaid
flowchart TD
    P[Lợi suất danh mục 12%] --> A[So sánh hiệu suất]
    B[Benchmark 8%] --> A
    A --> C[Vượt chuẩn 4 điểm phần trăm]
    P --> D[Điều chỉnh rủi ro theo CAPM]
    E[Lãi phi rủi ro, beta và lợi suất thị trường] --> D
    D --> F[Alpha minh họa 1 điểm phần trăm]
    classDef simple fill:#E0F2FE,stroke:#0284C7,color:#075985
    classDef risk fill:#F3E8FF,stroke:#7E22CE,color:#581C87
    class A,C simple
    class D,F risk
```

Một năm vượt chuẩn không tự chứng minh khả năng chọn cổ phiếu của quản lý quỹ: kết quả còn có thể chịu ảnh hưởng của rủi ro, yếu tố thị trường, phí hoặc may mắn.

### 5.6. Module 3 — Bài 6: Đọc và so sánh chỉ số

Để so sánh hai chỉ số có mức điểm ban đầu khác nhau, hãy chuẩn hóa về cùng một mức gốc, chẳng hạn 100 điểm. Không so sánh trực tiếp mức điểm tuyệt đối.

$$
R_I=\frac{I_1-I_0}{I_0}\times100\%
$$

| Kỳ giả định | Chỉ số X (gốc 100) | Danh mục Y (gốc 100) |
|---|---:|---:|
| T0 | 100 | 100 |
| T1 | 102 | 101 |
| T2 | 104 | 106 |
| T3 | 108 | 112 |

```mermaid
xychart-beta
    title "So sánh hiệu suất trên cùng mức gốc 100"
    x-axis [T0, T1, T2, T3]
    y-axis "Giá trị chuẩn hóa" 95 --> 115
    line [100, 102, 104, 108]
    line [100, 101, 106, 112]
```

*Đường thứ nhất: benchmark X; đường thứ hai: danh mục Y. Dữ liệu giả định, không phải lịch sử thị trường. Cuối kỳ Y tăng 12%, X tăng 8%; Y vượt chuẩn 4 điểm phần trăm.*

![Diễn biến lịch sử Dow Jones giai đoạn 1920–1954 với đỉnh năm 1929 và giai đoạn giảm sâu sau đó](https://www.federalreservehistory.org/-/media/Project/FedHistory/FedHistory/Images/crash_of_1929_2.jpg?h=600&hash=288A31451ACAFD12F96CA06664B15FE3&w=600 "Biến động Dow Jones qua khủng hoảng 1929")

*Nguồn: [Federal Reserve History — Stock Market Crash of 1929](https://www.federalreservehistory.org/essays/stock-market-crash-of-1929), dữ liệu FRED như ghi trên hình. Ảnh cho thấy một chỉ số có thể giảm sâu và phục hồi qua nhiều năm; không dùng để dự báo.*

Khi chọn benchmark, kiểm tra:

| Tiêu chí | Câu hỏi cần trả lời |
|---|---|
| Phạm vi | Có cùng thị trường, ngành và loại tài sản không? |
| Trọng số | Theo giá, vốn hóa, free float hay phân bổ đều? |
| Lợi suất | Price return hay total return (tính cổ tức tái đầu tư theo quy tắc)? |
| Thời gian, tiền tệ | Cùng kỳ đo lường và cùng cơ sở tiền tệ không? |
| Chi phí và rủi ro | Lợi suất quỹ đã trừ phí chưa? Có cùng mức rủi ro hay cần điều chỉnh? |

## 6. Giải thích chi tiết

### 6.1. Tại sao chỉ số tăng nhưng nhiều cổ phiếu giảm?

Hãy xét ba mã có trọng số đầu kỳ A = 80%, B = 10%, C = 10%. A tăng 5%, B và C đều giảm 10%.

$$
r_I=0,8\times5\%+0,1\times(-10\%)+0,1\times(-10\%)=2\%
$$

Hai trong ba mã giảm giá, nhưng chỉ số vẫn tăng 2%. **Độ rộng thị trường (market breadth)** cho biết mức độ lan tỏa của biến động (ví dụ số mã tăng và giảm), còn chỉ số có trọng số phản ánh mức biến động tổng hợp. Chúng trả lời hai câu hỏi khác nhau.

### 6.2. Ưu và nhược điểm

| Phương pháp | Ưu điểm | Hạn chế |
|---|---|---|
| Price-weighted | Công thức đơn giản | Giá danh nghĩa cao chi phối; cần điều chỉnh khi chia tách |
| Market-cap-weighted | Phản ánh quy mô vốn hóa theo phương pháp chọn | Có thể tập trung vào một số doanh nghiệp lớn |
| Equal-weighted | Mức ảnh hưởng ngang nhau lúc cân bằng | Trọng số trôi theo giá; tái cân bằng có thể tạo chi phí cho sản phẩm mô phỏng |

> [!TIP] Cách đọc một chỉ số trong 30 giây
> Xác định rổ → xem trọng số → xác định kỳ đo và loại lợi suất → đọc mức biến động → kiểm tra độ rộng thị trường nếu cần.

> [!WARNING] Không suy diễn
> Chỉ số không phải toàn bộ nền kinh tế, không đảm bảo lợi nhuận và không tự động là benchmark phù hợp cho mọi danh mục.

## 7. Ví dụ minh họa

**Ví dụ 1 — Phân biệt giá cao và vốn hóa lớn.** Công ty A có giá 20 đồng, 1.000.000 cổ phiếu; B có giá 100 đồng, 100.000 cổ phiếu.

1. $MC_A=20\times1.000.000=20.000.000$ đồng.
2. $MC_B=100\times100.000=10.000.000$ đồng.
3. Tổng vốn hóa: 30.000.000 đồng. Trọng số vốn hóa A = 66,67%, B = 33,33%.
4. Trọng số theo giá A = 20/120 = 16,67%, B = 83,33%; phân bổ đều là 50% mỗi mã.

Giả sử A tăng 6%, B giảm 3%, không có sự kiện điều chỉnh và sử dụng trọng số đầu kỳ:

| Phương pháp | Phép tính | Lợi suất |
|---|---|---:|
| Theo giá | $(1/6)\times6\%+(5/6)\times(-3\%)$ | −1,50% |
| Theo vốn hóa | $(2/3)\times6\%+(1/3)\times(-3\%)$ | +3,00% |
| Phân bổ đều | $0,5\times6\%+0,5\times(-3\%)$ | +1,50% |

Cùng một nhóm cổ phiếu nhưng ba chỉ số có thể cho kết quả khác dấu. Phương pháp tính giải thích sự khác biệt đó.

**Ví dụ 2 — Điểm và phần trăm.** Một chỉ số tăng từ 1.200 lên 1.230 điểm: tăng 30 điểm, tương đương $30/1.200\times100\%=2,5\%$. Không được gọi đó là tăng 30%.

## 8. Thực hành

**Bài tự làm 1 — Tính trọng số.** Rổ có X giá 12, 500.000 cổ phiếu và Y giá 60, 50.000 cổ phiếu.

- [ ] Tính vốn hóa mỗi mã và tổng vốn hóa.
- [ ] Tính trọng số theo giá, vốn hóa và phân bổ đều.
- [ ] Nếu X tăng 3%, Y giảm 6%, tính lợi suất của ba chỉ số.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

- X có vốn hóa 6.000.000; Y có vốn hóa 3.000.000; tổng là 9.000.000.
- Theo giá: X = 1/6, Y = 5/6. Theo vốn hóa: X = 2/3, Y = 1/3. Phân bổ đều: 1/2 mỗi mã.
- Theo giá: $(1/6)\times3\%+(5/6)\times(-6\%)=-4,5\%$.
- Theo vốn hóa: $(2/3)\times3\%+(1/3)\times(-6\%)=0\%$.
- Phân bổ đều: $0,5\times3\%+0,5\times(-6\%)=-1,5\%$.

</details>

**Bài tự làm 2 — Benchmark.** Quỹ tăng 9%, thị trường tăng 6%, lợi suất phi rủi ro 2%, beta 1,25. Tính lợi suất vượt chuẩn và alpha minh họa theo CAPM.

<details>
<summary>Xem lời giải</summary>

Lợi suất vượt chuẩn là 3 điểm phần trăm. Lợi suất theo CAPM: $2\%+1,25(6\%-2\%)=7\%$. Alpha minh họa bằng 2 điểm phần trăm.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Cách tránh |
|---|---|
| Giá cổ phiếu cao nghĩa là doanh nghiệp lớn | Tính vốn hóa bằng giá nhân số cổ phiếu lưu hành |
| Trung bình giá nghĩa là trọng số lợi suất bằng nhau | Tính trọng số theo giá đầu kỳ |
| Vốn hóa lớn nghĩa là giá mỗi cổ phiếu cao | Phân biệt quy mô công ty và giá đơn vị |
| Chỉ số tăng nghĩa là tất cả mã tăng | Xem trọng số, mức đóng góp và độ rộng thị trường |
| Equal-weighted luôn giữ đúng 50/50 với hai mã | Trọng số chỉ bằng nhau tại thời điểm cân bằng |
| Lấy tổng vốn hóa mới làm số điểm chỉ số | Xác định mức gốc hoặc divisor |
| Gọi mọi khoản vượt chuẩn là alpha điều chỉnh rủi ro | Phân biệt active return với alpha theo mô hình |
| So price return với total return mà không ghi chú | Đồng nhất cách tính cổ tức và kỳ so sánh |

## 10. Giải thích bằng lời của bạn

- Khái niệm: Chỉ số là gì? Nhà cung cấp chỉ số phải quyết định những gì?
- Vì sao: Tại sao A giá 10 vẫn có thể ảnh hưởng nhiều hơn B giá 10.000?
- Ví dụ của tôi: Tự tạo một rổ ba mã, tính trọng số và dự đoán chỉ số khi một mã tăng.
- Chỗ chưa chắc: Khi nào lợi suất vượt chuẩn khác alpha điều chỉnh rủi ro?

## 11. Câu hỏi ôn tập

**Hướng dẫn:** 18 câu gồm 12 câu chọn một, 2 câu chọn nhiều, 4 câu đúng/sai. Mục tiêu tự kiểm tra: ít nhất 15/18 câu đúng hoàn toàn (mỗi câu 1 điểm khi tự chấm; cách chấm của ứng dụng có thể khác). Làm trước khi xem đáp án. Ôn lại câu sai sau 1 ngày và 1 tuần.

### Câu 1

Chỉ số ngành ngân hàng được xây dựng chủ yếu để theo dõi điều gì?

A. Tất cả doanh nghiệp của nền kinh tế.  
B. Biến động của rổ chứng khoán ngân hàng được chọn.  
C. Lãi suất tiền gửi của mọi ngân hàng.  
D. Số lượng người gửi tiết kiệm.

**Đáp án:** B. **Giải thích:** Phạm vi là rổ thành phần ngân hàng, không phải toàn nền kinh tế hay dữ liệu lãi suất.

### Câu 2

Chỉ số theo giá có hai mã giá 10 và 10.000, divisor bằng 2. Mức chỉ số ban đầu là bao nhiêu?

A. 10.010.  
B. 5.000.  
C. 10.000.  
D. 5.005.

**Đáp án:** D. **Giải thích:** $(10+10.000)/2=5.005$; không lấy tổng hoặc bỏ qua giá mã A.

### Câu 3

Rổ theo giá có A giá 10, B giá 10.000, divisor bằng 2. Chỉ A tăng 10%. Mức chỉ số thay đổi bao nhiêu điểm?

A. +0,5 điểm.  
B. +5 điểm.  
C. +500 điểm.  
D. +10 điểm.

**Đáp án:** A. **Giải thích:** Giá A tăng từ 10 lên 11, mức chỉ số tăng $(11-10)/2=0,5$ điểm.

### Câu 4

Rổ theo giá có A giá 10, B giá 10.000, divisor bằng 2. Nếu chỉ B tăng 10% và divisor không đổi, mức chỉ số mới bằng bao nhiêu?

A. 5.005,5.  
B. 5.010.  
C. 5.505.  
D. 11.010.

**Đáp án:** C. **Giải thích:** B tăng lên 11.000; $(10+11.000)/2=5.505$. D là tổng giá chưa chia divisor.

### Câu 5

Một cổ phiếu có giá 25 đồng và 2 triệu cổ phiếu lưu hành. Vốn hóa là bao nhiêu?

A. 80.000 đồng.  
B. 50 triệu đồng.  
C. 2,025 triệu đồng.  
D. 500.000 đồng.

**Đáp án:** B. **Giải thích:** $25\times2.000.000=50.000.000$ đồng; vốn hóa là tích chứ không phải tổng hoặc thương.

### Câu 6

A có vốn hóa 1 triệu, B có vốn hóa 100 nghìn. Trọng số của A trong rổ gia quyền vốn hóa toàn phần là bao nhiêu?

A. 10%.  
B. 50%.  
C. 99,9%.  
D. Khoảng 90,91%.

**Đáp án:** D. **Giải thích:** $1.000.000/1.100.000=10/11\approx90,91\%$; 50% là phân bổ đều.

### Câu 7

Rổ vốn hóa có A chiếm 75%, B chiếm 25%. A tăng 8%, B giảm 4%. Lợi suất của rổ là bao nhiêu?

A. +5%.  
B. +2%.  
C. +4%.  
D. −4%.

**Đáp án:** A. **Giải thích:** $0,75\times8\%+0,25\times(-4\%)=5\%$; không lấy trung bình giản đơn khi trọng số khác nhau.

### Câu 8

Một rổ phân bổ đều gồm bốn cổ phiếu tại thời điểm cân bằng. Mỗi mã có trọng số bao nhiêu?

A. 10%.  
B. Phụ thuộc giá từng mã.  
C. 25%.  
D. Phụ thuộc vốn hóa từng mã.

**Đáp án:** C. **Giải thích:** Mỗi mã chiếm $1/4=25\%$ tại thời điểm cân bằng, không phụ thuộc giá hay vốn hóa.

### Câu 9

Chỉ số tăng từ 1.200 lên 1.230. Lợi suất giá là bao nhiêu?

A. 30%.  
B. 2,5%.  
C. 0,25%.  
D. 12,3%.

**Đáp án:** B. **Giải thích:** $(1.230-1.200)/1.200=0,025$; 30 là số điểm tăng, không phải tỷ lệ phần trăm.

### Câu 10

Một quỹ tăng 12%, benchmark phù hợp tăng 8% trong cùng kỳ. Active return bằng bao nhiêu?

A. 20 điểm phần trăm.  
B. 50 điểm phần trăm.  
C. 8 điểm phần trăm.  
D. 4 điểm phần trăm.

**Đáp án:** D. **Giải thích:** $12\%-8\%=4$ điểm phần trăm; phép so sánh này chưa điều chỉnh rủi ro.

### Câu 11

Quỹ tăng 12%, thị trường tăng 8%, lãi phi rủi ro 2% và beta 1,5. Alpha minh họa theo CAPM là bao nhiêu?

A. 1 điểm phần trăm.  
B. 4 điểm phần trăm.  
C. 11 điểm phần trăm.  
D. 2 điểm phần trăm.

**Đáp án:** A. **Giải thích:** Lợi suất theo CAPM là 11%; $12\%-11\%=1$ điểm phần trăm. B là lợi suất vượt thị trường đơn giản.

### Câu 12

Hai mã giá 100 và 100, divisor 2. Mã thứ nhất chia tách 2:1, giá lý thuyết còn 50. Divisor mới cần bằng bao nhiêu để giữ chỉ số tại 100?

A. 2.  
B. 0,5.  
C. 1,5.  
D. 3.

**Đáp án:** C. **Giải thích:** $(50+100)/100=1,5$. Giữ divisor cũ sẽ tạo mức giảm cơ học không phản ánh biến động thị trường.

### Câu 13

Những phát biểu nào đúng? (Chọn nhiều)

A. Chỉ số ngành có thể chỉ đại diện cho một phân khúc.  
B. Chỉ số tăng nghĩa là mọi mã thành phần đều tăng.  
C. Chỉ số vốn hóa có thể bị chi phối bởi doanh nghiệp rất lớn.  
D. Giá danh nghĩa luôn cho biết quy mô doanh nghiệp.

**Đáp án:** A, C. **Giải thích:** Phạm vi và trọng số quyết định tính đại diện; B sai vì trọng số khác nhau, D bỏ qua số cổ phiếu lưu hành.

### Câu 14

Khi chọn benchmark cho một danh mục, những yếu tố nào cần kiểm tra? (Chọn nhiều)

A. Chỉ số phải có mức điểm tuyệt đối cao nhất.  
B. Phạm vi và loại tài sản phù hợp.  
C. Cùng kỳ, cơ sở tiền tệ và cách tính lợi suất.  
D. Chỉ chọn chỉ số có lợi suất thấp hơn danh mục trong kỳ.

**Đáp án:** B, C. **Giải thích:** B và C giúp so sánh tương đương; điểm tuyệt đối không quyết định tính phù hợp và không nên chọn benchmark chỉ vì dễ vượt chuẩn.

### Câu 15

Phát biểu sau đúng hay sai: “Nếu hai cổ phiếu tăng cùng tỷ lệ 10%, chúng luôn tác động bằng nhau lên chỉ số price-weighted.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Mức tác động phụ thuộc giá đầu kỳ; cùng tỷ lệ tăng không đồng nghĩa cùng mức tăng giá tuyệt đối.

### Câu 16

Phát biểu sau đúng hay sai: “Equal-weighted cần tái cân bằng nếu muốn khôi phục trọng số mục tiêu bằng nhau sau biến động giá.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Khi lợi suất các mã khác nhau, trọng số trôi khỏi mục tiêu.

### Câu 17

Phát biểu sau đúng hay sai: “Chỉ số total return và price return luôn cho cùng kết quả dù có cổ tức.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Total return tính tác động của cổ tức theo quy tắc tái đầu tư, còn price return chỉ phản ánh biến động giá.

### Câu 18

Phát biểu sau đúng hay sai: “Chỉ số có thể tăng dù đa số cổ phiếu thành phần giảm nếu các mã tăng có trọng số đủ lớn.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Tổng đóng góp dương của các mã trọng số lớn có thể vượt tổng đóng góp âm của những mã còn lại.

## 12. Tóm tắt kiến thức

| Cần nhớ | Công thức hoặc nguyên tắc |
|---|---|
| Vốn hóa | $MC=P\times Q$ |
| Trọng số theo giá | $w_i=P_i/\sum P_j$ |
| Trọng số theo vốn hóa | $w_i=MC_i/\sum MC_j$ |
| Trọng số phân bổ đều | $w_i=1/n$ tại lúc cân bằng |
| Mức chỉ số | Tổng giá hoặc vốn hóa thích hợp chia divisor |
| Lợi suất chỉ số | $r_I=\sum w_{i,0}r_i$ trong mô hình một kỳ đơn giản |
| Lợi suất vượt chuẩn | $R_p-R_b$ |
| Jensen's alpha minh họa | $R_p-[R_f+\beta_p(R_m-R_f)]$ |

> [!SUMMARY] Ghi nhớ cuối bài
> Một chỉ số chỉ có ý nghĩa khi biết nó đại diện cho rổ nào và mỗi thành phần ảnh hưởng bao nhiêu. Muốn so sánh hiệu suất, phải đồng nhất phạm vi, kỳ đo, tiền tệ và phương pháp tính lợi suất.

## 13. Tài liệu tham khảo

1. Udemy, khóa 696616 — bài Stock Index (kiến thức và ví dụ A giá 10, B giá 10.000).
2. [S&P Dow Jones Indices — Index Mathematics Methodology](https://www.spglobal.com/spdji/en/methodology/article/index-mathematics-methodology/) — phương pháp trọng số, divisor và các dạng lợi suất.
3. [S&P Dow Jones Indices — Methodology Matters](https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/) — thành phần, trọng số và loại lợi suất.
4. [S&P Dow Jones Indices — The S&P 500 and The Dow](https://www.spglobal.com/spdji/en/research-insights/index-literacy/the-sp-500-and-the-dow/) — hai phương pháp trọng số thực tế và điều chỉnh free float.
5. [Wikimedia Commons — DJIA historical graph (log)](https://commons.wikimedia.org/wiki/File:DJIA_historical_graph_(log).svg) — biểu đồ lịch sử, giấy phép public domain.
6. [Federal Reserve History — Stock Market Crash of 1929](https://www.federalreservehistory.org/essays/stock-market-crash-of-1929) — biểu đồ lịch sử Dow Jones và bối cảnh.

*Ghi chú trình hiển thị:* Sơ đồ và đồ thị viết trực tiếp trong Markdown bằng Mermaid; `xychart-beta` yêu cầu phiên bản Mermaid có hỗ trợ loại biểu đồ này. Nếu trình đọc không hỗ trợ, dùng bảng dữ liệu ngay cạnh đồ thị. Hai ảnh dùng URL bên ngoài nên cần kết nối mạng và trình đọc cho phép tải ảnh từ xa. Phần equal-weighted, divisor, free float, cách phân biệt alpha và các bài tập bổ sung được mở rộng để làm rõ kiến thức; các ví dụ mô phỏng không phải dữ liệu đầu tư thật.

## 14. Bài học tiếp theo

[Quiz: Kiểm tra kiến thức về sở giao dịch (Stock Exchange Quiz)](05-quiz-stock-exchange-quiz.md) — củng cố sở giao dịch, trung gian, chứng khoán và cách đọc chỉ số.
