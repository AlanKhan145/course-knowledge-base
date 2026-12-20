---
id: ai-agent-bo-nho-dai-han--bai-08
title: "Bài 08. Lab: Xây dựng bộ nhớ dài hạn có cấu trúc với SQLite"
description: "Triển khai MemoryRepository bằng Python và SQLite, kiểm thử CRUD, cách ly người dùng và truy hồi ký ức qua nhiều phiên."
order: 8
difficulty: intermediate
language: vi
tags: [ai-agent, long-term-memory, python, sqlite, crud, testing]
objectives:
  - Thiết kế bảng ký ức có cấu trúc và khóa nghiệp vụ chống trùng.
  - Triển khai create, retrieve, update và soft delete bằng sqlite3.
  - Kiểm tra dữ liệu còn tồn tại sau khi đóng và mở lại ứng dụng.
  - Kết nối repository với Memory Manager có validation và kiểm soát quyền.
prerequisites:
  - Python cơ bản, dict, class và exception.
  - SQL cơ bản, SELECT, INSERT và UPDATE.
  - Khái niệm Memory Agent, Sentinel và Manager.
assessment: true
---

# Bài 08. Lab: Xây dựng bộ nhớ dài hạn có cấu trúc với SQLite

> [!SUMMARY] Tóm tắt
> Xây dựng một kho ký ức dài hạn cho trợ lý gợi ý món ăn bằng Python và SQLite. Lab cô lập tầng lưu trữ khỏi LLM: đầu vào là các thao tác đã được mô phỏng, nhờ đó người học có thể kiểm chứng dữ liệu được ghi đúng, sửa đúng, xóa đúng và đọc lại ở phiên tiếp theo mà không cần API key.

## 1. Tổng quan

Hãy tưởng tượng một AI Agent tư vấn bữa ăn nhận được ba thông tin trong lần trò chuyện đầu tiên:

- Gia đình người dùng có sáu thành viên.
- Vợ của người dùng không ăn thịt.
- Con gái út của người dùng bị dị ứng sữa.

Nếu danh sách ký ức chỉ nằm trong biến Python, thông tin sẽ mất khi tiến trình kết thúc. Ở lần trò chuyện tiếp theo, Agent có thể không còn biết những ràng buộc đã được cung cấp. Nếu người dùng sửa số thành viên thành bảy người, hệ thống còn phải đảm bảo không truy hồi đồng thời hai giá trị mâu thuẫn.

**SQLite** là cơ sở dữ liệu quan hệ nhúng, cho phép chương trình đọc và ghi tệp dữ liệu trực tiếp mà không cần chạy một database server riêng. Ta sẽ xây dựng một **MemoryRepository** để chịu trách nhiệm lưu trữ và truy vấn thay vì để LLM tự thực thi SQL.

> [!NOTE] Phạm vi
> Lab chỉ kiểm chứng tầng storage và retrieval có cấu trúc. Nó không gọi LLM, không tự hiểu mọi câu tiếng Việt, không thực hiện semantic search hay tạo lời tư vấn món ăn thực tế. Mọi dữ liệu gia đình trong bài đều là ví dụ giả lập.

## 2. Mục tiêu học tập và sản phẩm

Sau bài lab, bạn có thể:

- [ ] Phân biệt database trong RAM và database SQLite trên ổ đĩa.
- [ ] Thiết kế bảng có các trường `user_id`, `subject`, `category`, `memory_key`, `value`, `active` và thời gian.
- [ ] Thực hiện bốn thao tác CRUD bằng truy vấn SQL có tham số.
- [ ] Đảm bảo mỗi thuộc tính của một chủ thể chỉ có tối đa một ký ức đang hoạt động.
- [ ] Kiểm tra cách ly dữ liệu và từ chối thao tác trên bản ghi không thuộc người dùng.
- [ ] Chứng minh tính bền vững bằng hai tiến trình Python riêng biệt.
- [ ] Mô tả cách tích hợp repository với Sentinel–Manager và Conversation Agent.

**Sản phẩm:** một module storage tối thiểu, file SQLite do chương trình tạo, log kiểm thử tự động và mô hình kết nối với AI Agent.

## 3. Chuẩn bị

### 3.1. Kiến thức và môi trường

- Python 3 có module chuẩn `sqlite3`.
- Terminal, PowerShell hoặc terminal tích hợp trong VS Code.
- Không cần API key, package Python bên ngoài, SQLite server hay kết nối Internet để chạy lab.
- Tùy chọn: [DB Browser for SQLite](https://sqlitebrowser.org/) để quan sát dữ liệu trực quan.

Kiểm tra môi trường:

```bash
python --version
python -c "import sqlite3; print(sqlite3.sqlite_version)"
```

Nếu máy dùng lệnh `python3` hoặc `py`, thay `python` trong những lệnh sau bằng lệnh tương ứng. Các bản Python phổ biến có SQLite; nếu import thất bại, hãy kiểm tra bản cài đặt.

### 3.2. Cấu trúc thư mục

Toàn bộ nội dung học, schema, mã thực hành và đề kiểm thử nằm trong **một file Markdown này**. Để chạy lab, bạn tự tạo hai file mã bằng cách sao chép hai khối code hoàn chỉnh ở mục 6.

```text
khoa_hoc_ai_agent_bo_nho_dai_han/
├── 08-lab-bo-nho-sqlite.md
├── assets/
│   ├── schema.sql           # sao chép từ mục 6.1
│   └── memory_demo.py       # sao chép từ mục 6.2
└── memory.sqlite3            # Python tự tạo ở mục 7.2
```

Đứng tại thư mục gốc của bài lab khi chạy lệnh; đường dẫn `--db` tương đối được tính từ thư mục hiện tại.

## 4. Thử đoán trước

Trước khi viết code, thử trả lời:

1. Một chương trình mở `:memory:`, lưu dữ liệu rồi đóng kết nối. Chương trình khác mở `:memory:` có đọc được dữ liệu cũ không?
2. Khi số thành viên thay đổi từ 6 thành 7, nên thêm một ký ức mới hay cập nhật ký ức hiện tại?
3. Nếu người dùng B biết ID của ký ức người dùng A, chỉ kiểm tra `memory_id` có đủ để ngăn việc cập nhật sai không?
4. Vì sao một sở thích đã xóa mềm vẫn có thể nằm trong file SQLite nhưng không được đưa vào prompt?

Hãy tự dự đoán kết quả, sau đó đối chiếu khi chạy lab.

## 5. Kiến thức cốt lõi và kiến trúc

### 5.1. SQLite nằm ở đâu trong AI Agent?

![Kiến trúc nội bộ của SQLite với bộ biên dịch SQL, máy ảo và lớp lưu trữ](https://www.devopsschool.com/blog/wp-content/uploads/2023/12/image-257.png "Kiến trúc SQLite")

*Hình 1. Các tầng xử lý SQL và lưu trữ dữ liệu của SQLite. [Trang chứa ảnh](https://www.devopsschool.com/blog/what-is-sqlite-and-use-cases-of-sqlite/) · [Tài liệu kiến trúc chính thức](https://sqlite.org/arch.html).*

SQLite thực thi câu SQL trong tiến trình đang chạy Python và quản lý việc đọc/ghi dữ liệu. Ở cấp ứng dụng, ta không cần truy cập trực tiếp các thành phần nội bộ như B-tree hoặc pager; module `sqlite3` đã cung cấp giao diện làm việc với SQL.

```mermaid
flowchart LR
    subgraph LAB["Tầng lưu trữ đang xây dựng"]
        direction LR
        OP["Thao tác bộ nhớ mẫu"] --> V{"Validation"}
        V -->|Hợp lệ| R["MemoryRepository"]
        V -->|Không hợp lệ| ERR["Từ chối thao tác"]
        R <-->|SQL có tham số| DB[("SQLite")]
        DB --> Q["Lọc ký ức còn hiệu lực"]
    end
    Q --> CTX["Ngữ cảnh phiên tiếp theo"]
    CTX --> A["Conversation Agent (khi tích hợp)"]
    classDef input fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef logic fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef storage fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef fail fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class OP,CTX,A input
    class V,R logic
    class DB,Q storage
    class ERR fail
```

Repository chỉ tiếp nhận dữ liệu đã có cấu trúc. Sau này, ta thay bộ tạo thao tác mẫu bằng Memory Manager dùng LLM mà vẫn giữ được phần lớn code lưu trữ.

### 5.2. Bộ nhớ ngắn hạn và lưu trữ bền vững

| Tiêu chí | SQLite `:memory:` | SQLite file `memory.sqlite3` |
| --- | --- | --- |
| Nơi lưu | RAM | Tệp trên ổ đĩa |
| Khi đóng kết nối | DB thông thường biến mất | Dữ liệu đã commit vẫn tồn tại |
| Kết nối mới độc lập | Database mới | Có thể đọc lại cùng tệp |
| Mục đích | Unit test, prototype ngắn | Lab đa phiên, lưu trữ cục bộ |
| Cần database server riêng | Không | Không |

```mermaid
flowchart TB
    subgraph LEFT["A. SQLite :memory:"]
        direction TB
        A1["Tiến trình 1: tạo và commit"] --> A2[("RAM: 3 ký ức")]
        A2 --> A3["Đóng kết nối"]
        A3 --> A4["Tiến trình 2: mở DB mới"]
        A4 --> A5["0 ký ức"]
    end
    subgraph RIGHT["B. SQLite file"]
        direction TB
        B1["Tiến trình 1: tạo và commit"] --> B2[("memory.sqlite3: 3 ký ức")]
        B2 --> B3["Đóng kết nối"]
        B3 --> B4["Tiến trình 2: mở cùng file"]
        B4 --> B5["3 ký ức"]
    end
    classDef empty fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef saved fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A5 empty
    class B2,B5 saved
```

Điểm quyết định persistence không phải là việc gọi SQLite, mà là **chọn đúng file, commit thay đổi và mở lại đúng file**.

### 5.3. Thiết kế cấu trúc một ký ức

Ví dụ một bản ghi:

```json
{
  "memory_id": 3,
  "user_id": "u_demo",
  "subject": "daughter_youngest",
  "category": "allergy",
  "memory_key": "milk",
  "value": "dị ứng sữa",
  "active": 1
}
```

| Trường | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `memory_id` | ID bản ghi, khóa chính | 3 |
| `user_id` | Hồ sơ sở hữu ký ức | `u_demo` |
| `subject` | Chủ thể được nhắc tới, không nhất thiết là chủ tài khoản | `daughter_youngest` |
| `category` | Nhóm thông tin | `allergy` |
| `memory_key` | Thuộc tính ổn định của nhóm thông tin | `milk` |
| `value` | Giá trị hiện tại | dị ứng sữa |
| `active` | Có hiệu lực (1) hoặc đã xóa mềm (0) | 1 |
| `created_at` | Thời điểm tạo, mặc định UTC | — |
| `updated_at` | Thời điểm sửa/xóa mềm gần nhất, UTC | — |

```mermaid
erDiagram
    MEMORIES {
        INTEGER memory_id PK
        TEXT user_id
        TEXT subject
        TEXT category
        TEXT memory_key
        TEXT value
        INTEGER active
        TEXT created_at
        TEXT updated_at
    }
```

Bốn nhóm ký ức trong lab:

| Category | Subject ví dụ | Memory key | Value |
| --- | --- | --- | --- |
| family | family | size | 6 thành viên |
| dietary_restriction | wife | meat | không ăn thịt |
| allergy | daughter_youngest | milk | dị ứng sữa |
| preference | self | taco | thích taco |

**Không được đồng nhất subject với user_id.** Người có dị ứng là con gái út, không phải tự động là bố. Việc lưu đúng chủ thể là điều kiện để truy hồi chính xác.

### 5.4. Khóa nghiệp vụ và chống ký ức trùng

Khóa chính `memory_id` phân biệt mỗi hàng. Nhưng hai hàng khác ID vẫn có thể biểu diễn cùng một thông tin. Ta dùng khóa nghiệp vụ gồm:

```text
(user_id, subject, category, memory_key)
```

Với một khóa nghiệp vụ cố định, quy tắc của kho nhớ là:

$$
N_{\text{active}}(u,s,c,k) \leq 1
$$

Trong đó $u$ là user ID, $s$ là subject, $c$ là category và $k$ là memory key.

Ví dụ `(u_demo, family, family, size)` chỉ được có một giá trị đang hiệu lực. Hệ thống vẫn có thể lưu nhiều ràng buộc cho cùng người, chẳng hạn `milk` và `peanut`, bởi chúng có memory key khác nhau.

**Unique partial index** thực thi quy tắc này ở cấp database, chỉ áp dụng cho hàng có `active = 1`. Nếu Manager gửi thao tác create trùng khóa, database báo lỗi thay vì âm thầm ghi một ký ức mâu thuẫn.

### 5.5. CRUD và vòng đời ký ức

| CRUD | Action/API | Thực thi SQL | Tác động |
| --- | --- | --- | --- |
| Create | `apply(user_id, create_op(...))` | INSERT | Tạo ký ức, trả ID |
| Read | `retrieve(user_id)` | SELECT | Đọc các ký ức còn hiệu lực |
| Update | `apply(user_id, {"action": "update", ...})` | UPDATE | Sửa value trên đúng ID |
| Delete | `apply(user_id, {"action": "delete", ...})` | UPDATE active = 0 | Xóa mềm, bỏ khỏi retrieval |

```mermaid
stateDiagram-v2
    [*] --> Active: create
    Active --> Active: update value
    Active --> Active: retrieve
    Active --> Inactive: delete (soft)
    Inactive --> Inactive: retrieve bỏ qua
```

**Update** trong lab sửa trực tiếp giá trị của hàng hiện tại. Nó không lưu lịch sử các giá trị cũ; cần audit log riêng nếu muốn truy vết từng lần thay đổi.

**Soft delete** chỉ vô hiệu hóa bản ghi, không thực sự xóa nội dung khỏi file dữ liệu. Đây là phương pháp để quan sát vòng đời trong lab, không phải cơ chế bảo đảm quyền xóa dữ liệu cá nhân.

### 5.6. Validation, transaction và cách ly người dùng

```mermaid
flowchart TD
    A["Operation + user_id đã xác thực"] --> B{"Action và trường hợp lệ?"}
    B -->|Không| E["ValueError"]
    B -->|Có| C{"create hay update/delete?"}
    C -->|create| D["INSERT với khóa nghiệp vụ"]
    D --> F{"Trùng khóa active?"}
    F -->|Có| G["IntegrityError, rollback"]
    F -->|Không| K["Commit, trả memory_id"]
    C -->|update/delete| H["UPDATE với ID + user_id + active"]
    H --> I{"rowcount = 1?"}
    I -->|Không| J["LookupError, rollback"]
    I -->|Có| K
    classDef error fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef success fill:#dcfce7,stroke:#16a34a,color:#14532d
    class E,G,J error
    class K success
```

Repository kiểm tra loại action, danh sách trường, dữ liệu rỗng, category và ID. Mỗi lần ghi được quản lý bằng transaction. Query cập nhật/xóa luôn có cả `user_id` và `memory_id`, đồng thời lọc bản ghi còn hiệu lực.

> [!WARNING] Ranh giới bảo mật
> ID người dùng phải đến từ phiên đăng nhập hoặc backend đáng tin cậy, không phải trường do LLM tự tạo. Truy vấn có tham số giảm nguy cơ SQL injection qua giá trị nhưng không thay thế xác thực, phân quyền hoặc kiểm tra ngữ nghĩa. Quyền đọc trực tiếp file SQLite cũng phải được kiểm soát ở hệ điều hành.

## 6. Triển khai mã nguồn

### 6.1. Tạo schema.sql

Tạo thư mục `assets` và file `assets/schema.sql`. Sao chép toàn bộ khối SQL sau (không sao chép dấu code fence):

```sql
CREATE TABLE IF NOT EXISTS memories (
    memory_id INTEGER PRIMARY KEY,
    user_id TEXT NOT NULL,
    subject TEXT NOT NULL,
    category TEXT NOT NULL CHECK (
        category IN ('family', 'dietary_restriction',
                     'allergy', 'preference')
    ),
    memory_key TEXT NOT NULL,
    value TEXT NOT NULL CHECK (length(trim(value)) > 0),
    active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_active_memory
ON memories(user_id, subject, category, memory_key)
WHERE active = 1;
```

Giải thích:

- `INTEGER PRIMARY KEY` cung cấp ID tự động khi INSERT không truyền ID.
- `NOT NULL` và `CHECK` chặn giá trị không hợp lệ ở cấp bảng.
- `CURRENT_TIMESTAMP` cung cấp thời gian UTC mặc định; khi sửa phải cập nhật trường `updated_at`.
- `IF NOT EXISTS` cho phép khởi tạo schema nhiều lần mà không xóa dữ liệu hiện có; nó không phải cơ chế migration schema.
- Partial unique index chỉ kiểm tra sự duy nhất của hàng có hiệu lực. Khi một hàng đã bị xóa mềm, có thể tạo hàng active mới có cùng khóa nghiệp vụ.

### 6.2. Tạo memory_demo.py

Tạo file `assets/memory_demo.py` và sao chép toàn bộ khối sau. Mã chứa repository, bộ thao tác giả lập, test tự động và giao diện dòng lệnh.

```python
import argparse
import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory

CATEGORIES = {
    "family", "dietary_restriction", "allergy", "preference"
}
FIELDS = {
    "create": {"action", "subject", "category", "memory_key", "value"},
    "update": {"action", "memory_id", "value"},
    "delete": {"action", "memory_id"},
}
SCHEMA = Path(__file__).with_name("schema.sql")
USER = "u_demo"


class MemoryRepository:
    def __init__(self, db_path=":memory:"):
        self.conn = sqlite3.connect(db_path)
        self.conn.row_factory = sqlite3.Row
        try:
            self.conn.executescript(SCHEMA.read_text(encoding="utf-8"))
        except Exception:
            self.conn.close()
            raise

    def close(self):
        self.conn.close()

    @staticmethod
    def _text(value, field):
        if not isinstance(value, str) or not value.strip():
            raise ValueError(f"{field} phải là chuỗi không rỗng")
        return value.strip()

    def apply(self, user_id, op):
        # user_id do backend đáng tin cậy cung cấp, không lấy từ LLM.
        user_id = self._text(user_id, "user_id")
        if not isinstance(op, dict):
            raise ValueError("Operation phải là dict")
        action = op.get("action")
        if not isinstance(action, str) or action not in FIELDS:
            raise ValueError("Action không hợp lệ")
        if set(op) != FIELDS[action]:
            raise ValueError("Thiếu hoặc thừa trường trong operation")

        if action in ("create", "update"):
            value = self._text(op["value"], "value")

        with self.conn:  # commit nếu thành công; rollback nếu có lỗi
            if action == "create":
                subject = self._text(op["subject"], "subject")
                key = self._text(op["memory_key"], "memory_key")
                category = self._text(op["category"], "category")
                if category not in CATEGORIES:
                    raise ValueError("Category không hợp lệ")
                cursor = self.conn.execute(
                    """INSERT INTO memories
                       (user_id, subject, category, memory_key, value)
                       VALUES (?, ?, ?, ?, ?)""",
                    (user_id, subject, category, key, value),
                )
                result = cursor.lastrowid
            else:
                mid = op["memory_id"]
                if type(mid) is not int or mid <= 0:
                    raise ValueError("memory_id phải là số nguyên dương")

                if action == "update":
                    cursor = self.conn.execute(
                        """UPDATE memories
                           SET value = ?, updated_at = CURRENT_TIMESTAMP
                           WHERE memory_id = ? AND user_id = ?
                             AND active = 1""",
                        (value, mid, user_id),
                    )
                else:
                    cursor = self.conn.execute(
                        """UPDATE memories
                           SET active = 0, updated_at = CURRENT_TIMESTAMP
                           WHERE memory_id = ? AND user_id = ?
                             AND active = 1""",
                        (mid, user_id),
                    )

                if cursor.rowcount != 1:
                    raise LookupError("Không tìm thấy ký ức có hiệu lực")
                result = mid

        return result

    def retrieve(self, user_id):
        user_id = self._text(user_id, "user_id")
        rows = self.conn.execute(
            """SELECT memory_id, user_id, subject, category,
                      memory_key, value, active, created_at, updated_at
               FROM memories
               WHERE user_id = ? AND active = 1
               ORDER BY memory_id""",
            (user_id,),
        )
        return [dict(row) for row in rows]


def create_op(subject, category, key, value):
    return {
        "action": "create",
        "subject": subject,
        "category": category,
        "memory_key": key,
        "value": value,
    }


def print_active(repo, user_id, label):
    rows = repo.retrieve(user_id)
    print(f"\n{label} | {len(rows)} ký ức có hiệu lực")
    for r in rows:
        print(f'{r["memory_id"]} | {r["category"]} | '
              f'{r["subject"]}.{r["memory_key"]} | {r["value"]}')


def demo(repo):
    # Không xóa hoặc ghi đè dữ liệu từ lần chạy cũ.
    existing = repo.conn.execute(
        "SELECT 1 FROM memories WHERE user_id = ? LIMIT 1", (USER,)
    ).fetchone()
    if existing:
        raise ValueError("Đã có dữ liệu demo; hãy dùng file DB mới.")

    family_id = repo.apply(USER, create_op(
        "family", "family", "size", "6 thành viên"
    ))
    repo.apply(USER, create_op(
        "wife", "dietary_restriction", "meat", "không ăn thịt"
    ))
    repo.apply(USER, create_op(
        "daughter_youngest", "allergy", "milk", "dị ứng sữa"
    ))
    print_active(repo, USER, "Bước 1: tạo 3 ký ức")

    taco_id = repo.apply(USER, create_op(
        "self", "preference", "taco", "thích taco"
    ))
    print_active(repo, USER, "Bước 2: thêm sở thích")

    repo.apply(USER, {
        "action": "update", "memory_id": family_id,
        "value": "7 thành viên"
    })
    print_active(repo, USER, "Bước 3: cập nhật số thành viên")

    repo.apply(USER, {"action": "delete", "memory_id": taco_id})
    print_active(repo, USER, "Bước 4: xóa mềm taco")


def expect_error(error_type, call):
    try:
        call()
    except error_type:
        return
    raise AssertionError(f"Thiếu lỗi dự kiến: {error_type.__name__}")


def run_tests():
    with TemporaryDirectory() as folder:
        path = Path(folder) / "test.sqlite3"
        with closing(MemoryRepository(path)) as repo:
            op = create_op("family", "family", "size", "6 thành viên")
            mid = repo.apply("u1", op)
            expect_error(sqlite3.IntegrityError,
                         lambda: repo.apply("u1", op))
            # Cùng khóa nghiệp vụ ở người khác được phép.
            other_id = repo.apply("u2", op)
            assert len(repo.retrieve("u1")) == 1
            assert repo.retrieve("u2")[0]["memory_id"] == other_id
            assert repo.retrieve("u3") == []

            expect_error(LookupError, lambda: repo.apply("u2", {
                "action": "update", "memory_id": mid, "value": "99"
            }))
            expect_error(LookupError, lambda: repo.apply("u2", {
                "action": "delete", "memory_id": mid
            }))
            assert repo.retrieve("u1")[0]["value"] == "6 thành viên"

            repo.apply("u1", {
                "action": "update", "memory_id": mid, "value": "7 thành viên"
            })
            assert len(repo.retrieve("u1")) == 1

            taco = repo.apply("u1", create_op(
                "self", "preference", "taco", "thích taco"
            ))
            repo.apply("u1", {"action": "delete", "memory_id": taco})
            expect_error(LookupError, lambda: repo.apply("u1", {
                "action": "delete", "memory_id": taco
            }))
            assert [r["memory_id"] for r in repo.retrieve("u1")] == [mid]
            assert repo.conn.execute(
                "SELECT active FROM memories WHERE memory_id = ?", (taco,)
            ).fetchone()[0] == 0

            expect_error(ValueError, lambda: repo.apply("u1", {
                "action": "drop"
            }))
            expect_error(ValueError, lambda: repo.apply("u1", create_op(
                "self", "unknown", "item", "abc"
            )))
            expect_error(ValueError, lambda: repo.apply("u1", {
                "action": "delete", "memory_id": True
            }))
            expect_error(ValueError, lambda: repo.apply("u1", {
                "action": "update", "memory_id": mid, "value": " "
            }))
            # Chuỗi chứa ký tự nháy vẫn chỉ là dữ liệu parameter.
            note = "Joe's taco"
            repo.apply("u2", create_op("self", "preference", "note", note))
            assert any(r["value"] == note for r in repo.retrieve("u2"))

        # Kết nối thứ hai mở lại đúng tệp sau khi kết nối đầu đóng.
        with closing(MemoryRepository(path)) as repo:
            assert [r["value"] for r in repo.retrieve("u1")] == [
                "7 thành viên"
            ]
            assert len(repo.retrieve("u2")) == 2

    with closing(MemoryRepository()) as repo:
        repo.apply("u1", create_op("family", "family", "size", "6"))
    with closing(MemoryRepository()) as repo:
        assert repo.retrieve("u1") == []

    print("PASS: CRUD, khóa duy nhất, cách ly, validation, persistence")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["demo", "read", "test"],
                        nargs="?", default="demo")
    parser.add_argument("--db", default=":memory:")
    args = parser.parse_args()

    if args.mode == "test":
        run_tests()
        return
    if args.mode == "read" and args.db != ":memory:":
        if not Path(args.db).is_file():
            parser.error("File DB không tồn tại; kiểm tra --db.")

    with closing(MemoryRepository(args.db)) as repo:
        if args.mode == "demo":
            demo(repo)
        else:
            print_active(repo, USER, "Phiên mới")


if __name__ == "__main__":
    main()
```

### 6.3. Giải thích những điểm quan trọng

- `MemoryRepository` quản lý một kết nối SQLite. `row_factory = sqlite3.Row` cho phép đọc dữ liệu theo tên cột; `retrieve()` chuyển kết quả thành danh sách dict.
- `SCHEMA` được giải quyết theo thư mục chứa script nên chương trình tìm thấy `schema.sql` cạnh `memory_demo.py`.
- `FIELDS` định nghĩa hợp đồng cho từng operation; các trường lạ (kể cả user_id nhúng trong operation) bị từ chối.
- `_text()` chuẩn hóa khoảng trắng và từ chối chuỗi rỗng, nhưng không xác nhận rằng phát biểu về dị ứng hoặc sở thích là đúng.
- `with self.conn:` quản lý commit/rollback của các thao tác ghi theo chế độ transaction mặc định đang dùng. Nó **không đóng kết nối**; `closing(...)` gọi `close()` riêng khi kết thúc.
- `cursor.lastrowid` trả về ID của bản ghi vừa thêm; `cursor.rowcount` giúp xác định update/delete đã ảnh hưởng đúng một hàng hay chưa.
- `retrieve()` luôn lọc theo `user_id` và `active = 1`, sau đó sắp xếp theo ID để kết quả dễ kiểm tra.

Ví dụ truyền tham số SQL:

```python
cursor = repo.conn.execute(
    "SELECT value FROM memories WHERE user_id = ? AND active = 1",
    ("u_demo",),
)
```

Dấu `?` là placeholder, còn tuple chứa dữ liệu cần bind. Không nối chuỗi do người dùng hay LLM cung cấp để tạo SQL.

### 6.4. Hợp đồng dữ liệu cho Memory Manager

Các thao tác mẫu trong lab tương ứng với output có cấu trúc mà Manager sẽ sinh ra:

**Create**

```json
{
  "action": "create",
  "subject": "daughter_youngest",
  "category": "allergy",
  "memory_key": "milk",
  "value": "dị ứng sữa"
}
```

**Update** (giả sử ID 1 thật sự là số thành viên của gia đình):

```json
{
  "action": "update",
  "memory_id": 1,
  "value": "7 thành viên"
}
```

**Delete** (giả sử ID 4 là sở thích taco):

```json
{
  "action": "delete",
  "memory_id": 4
}
```

Backend truyền `user_id` riêng vào `apply(user_id, op)`. Với update/delete, Manager phải đối chiếu ID với dữ liệu hiện có; không được đoán ID. Một quyết định “không cần ghi” (skip) do Manager xử lý ở upstream, không gửi thành thao tác database.

## 7. Thực hành từng bước và checkpoint

### 7.1. Chạy mô phỏng trong RAM

Từ thư mục gốc:

```bash
python assets/memory_demo.py
```

Kết quả của lần chạy trên database mới:

```text
Bước 1: tạo 3 ký ức | 3 ký ức có hiệu lực
1 | family | family.size | 6 thành viên
2 | dietary_restriction | wife.meat | không ăn thịt
3 | allergy | daughter_youngest.milk | dị ứng sữa

Bước 2: thêm sở thích | 4 ký ức có hiệu lực
1 | family | family.size | 6 thành viên
2 | dietary_restriction | wife.meat | không ăn thịt
3 | allergy | daughter_youngest.milk | dị ứng sữa
4 | preference | self.taco | thích taco

Bước 3: cập nhật số thành viên | 4 ký ức có hiệu lực
1 | family | family.size | 7 thành viên
2 | dietary_restriction | wife.meat | không ăn thịt
3 | allergy | daughter_youngest.milk | dị ứng sữa
4 | preference | self.taco | thích taco

Bước 4: xóa mềm taco | 3 ký ức có hiệu lực
1 | family | family.size | 7 thành viên
2 | dietary_restriction | wife.meat | không ăn thịt
3 | allergy | daughter_youngest.milk | dị ứng sữa
```

**Checkpoint 1:** có 3 ký ức active cuối cùng; gia đình có 7 thành viên; dị ứng vẫn gắn với con gái út; không còn sở thích taco trong kết quả retrieve.

### 7.2. Kiểm chứng persistence với hai tiến trình độc lập

Lần chạy đầu tiên ghi dữ liệu vào ổ đĩa:

```bash
python assets/memory_demo.py demo --db memory.sqlite3
```

Đợi chương trình kết thúc. Sau đó chạy một tiến trình mới:

```bash
python assets/memory_demo.py read --db memory.sqlite3
```

Kết quả:

```text
Phiên mới | 3 ký ức có hiệu lực
1 | family | family.size | 7 thành viên
2 | dietary_restriction | wife.meat | không ăn thịt
3 | allergy | daughter_youngest.milk | dị ứng sữa
```

```mermaid
sequenceDiagram
    autonumber
    participant P1 as Phiên 1
    participant DB as File memory.sqlite3
    participant P2 as Phiên 2
    P1->>DB: Mở DB, tạo schema
    P1->>DB: INSERT, UPDATE, soft delete
    DB-->>P1: Commit thay đổi
    P1->>DB: Đóng kết nối
    Note over P1,DB: Tiến trình 1 đã kết thúc
    P2->>DB: Mở cùng file
    P2->>DB: SELECT user_id và active = 1
    DB-->>P2: 3 ký ức có hiệu lực
    P2->>DB: Đóng kết nối
```

**Checkpoint 2:** phiên thứ hai vẫn đọc được 3 ký ức, dù không thực hiện lại các thao tác create/update/delete.

Để đối chứng:

```bash
python assets/memory_demo.py read
```

Chế độ này mở một database RAM mới, kết quả là 0 ký ức. Nếu chạy lại demo trên đúng file đã chứa `u_demo`, chương trình chủ động báo lỗi để không ghi trùng hoặc hủy dữ liệu. Dùng một tên file thử nghiệm mới, ví dụ `memory_v2.sqlite3`, cho lần demo tiếp theo.

### 7.3. Quan sát database trước và sau

![Ví dụ cửa sổ Browse Data trong DB Browser for SQLite hiển thị các bản ghi của một bảng](https://linuxiac.b-cdn.net/wp-content/uploads/2021/08/sqlite-db-browser-browse-table-result.png "Giao diện DB Browser for SQLite")

*Hình 2. Giao diện duyệt hàng của DB Browser for SQLite. Đây là ảnh minh họa với database nhạc, không phải kết quả lab. [Nguồn hình](https://linuxiac.com/sqlite-db-browser/) · [Trang công cụ](https://sqlitebrowser.org/).*

Có thể mở file `memory.sqlite3` bằng DB Browser for SQLite, chọn bảng `memories` tại tab Browse Data. Nếu không cài công cụ này, bạn vẫn có thể dùng Python:

```bash
python -c "import sqlite3; c=sqlite3.connect('memory.sqlite3'); print(c.execute('SELECT memory_id, subject, memory_key, value, active FROM memories ORDER BY memory_id').fetchall()); c.close()"
```

Hoặc chạy SQL trong tab Execute SQL:

```sql
SELECT memory_id, subject, memory_key, value, active
FROM memories
WHERE user_id = 'u_demo'
ORDER BY memory_id;
```

Bảng kết quả cho database thử nghiệm mới:

| memory_id | subject | memory_key | value | active |
| ---: | --- | --- | --- | ---: |
| 1 | family | size | 7 thành viên | 1 |
| 2 | wife | meat | không ăn thịt | 1 |
| 3 | daughter_youngest | milk | dị ứng sữa | 1 |
| 4 | self | taco | thích taco | 0 |

Truy vấn của người dùng trong quy trình thực tế phải sử dụng tham số thay vì hard-code ID. Khi trích xuất ngữ cảnh cho Agent, thêm điều kiện `active = 1`. Bản ghi taco không xuất hiện trong retrieval nhưng vẫn tồn tại vật lý trong bảng.

### 7.4. Đồ thị số lượng ký ức theo thao tác

```mermaid
xychart-beta
    title "Số ký ức có hiệu lực theo từng bước"
    x-axis ["Khởi tạo", "Tạo 3", "Thêm taco", "Update", "Soft delete", "Phiên mới"]
    y-axis "Số bản ghi" 0 --> 4
    bar [0, 3, 4, 4, 3, 3]
```

| Bước | Active | Inactive | Tổng hàng |
| --- | ---: | ---: | ---: |
| Khởi tạo DB mới | 0 | 0 | 0 |
| Tạo 3 ký ức | 3 | 0 | 3 |
| Thêm taco | 4 | 0 | 4 |
| Update số thành viên | 4 | 0 | 4 |
| Soft delete taco | 3 | 1 | 4 |
| Mở lại file | 3 | 1 | 4 |

Đây là số lượng bản ghi trong kịch bản xác định của lab, không phải benchmark hiệu năng. Biểu đồ cho thấy update chỉ đổi value, không tăng số hàng; xóa mềm giảm số ký ức active nhưng không giảm tổng số hàng. Nếu renderer chưa hỗ trợ Mermaid XY chart, dùng bảng ngay dưới để đọc cùng dữ liệu.

### 7.5. Chạy kiểm thử tự động

```bash
python assets/memory_demo.py test
```

Kết quả khi mọi assertion đạt:

```text
PASS: CRUD, khóa duy nhất, cách ly, validation, persistence
```

Test tạo database trong thư mục tạm riêng và tự dọn sau khi chạy; không sửa file demo của bạn. Chạy Python bình thường, không dùng tùy chọn `-O` vì nó vô hiệu hóa `assert`.

## 8. Tự thực hành và mở rộng

### 8.1. Bài tập A — Thay đổi thuộc tính gia đình

Trong hàm `demo()`, đổi giá trị update từ `"7 thành viên"` thành `"8 thành viên"`. Chạy trên một database mới:

```bash
python assets/memory_demo.py demo --db memory_v2.sqlite3
python assets/memory_demo.py read --db memory_v2.sqlite3
```

Yêu cầu: cuối cùng chỉ có một hàng active ứng với khóa family.size và value là 8 thành viên. Tệp cũ không thay đổi.

<details>
<summary>Xem lời giải</summary>

Giữ nguyên `family_id`, chỉ thay value trong operation:

```python
repo.apply(USER, {
    "action": "update",
    "memory_id": family_id,
    "value": "8 thành viên"
})
```

Không tạo một hàng mới cùng khóa. Unique index sẽ từ chối thao tác create trùng.

</details>

### 8.2. Bài tập B — Tạo và xóa sở thích khác

Trong `demo()`, sau bước xóa taco, thêm một sở thích mới (ví dụ thích mì) cho `self`. Lấy ID trả về, xóa bằng chính ID đó, rồi in dữ liệu active.

<details>
<summary>Xem lời giải</summary>

```python
noodle_id = repo.apply(USER, create_op(
    "self", "preference", "noodle", "thích mì"
))
repo.apply(USER, {"action": "delete", "memory_id": noodle_id})
print_active(repo, USER, "Sau khi xóa sở thích mì")
```

Kết quả cuối có 3 ký ức active; số hàng inactive tăng thêm một. `noodle_id` không còn xuất hiện trong retrieval.

</details>

### 8.3. Bài tập C — Kiểm tra cách ly

Viết một hàm test nhỏ dùng `MemoryRepository()`:

1. Tạo ký ức cho `u_alice`, lưu ID.
2. Tạo một ký ức khác cho `u_bob`.
3. Gọi retrieve cho Bob để kiểm tra không thấy dữ liệu Alice.
4. Thử để Bob update bản ghi Alice; phải nhận `LookupError`.
5. Kiểm tra lại giá trị từ Alice vẫn nguyên vẹn.

<details>
<summary>Xem lời giải</summary>

```python
with closing(MemoryRepository()) as repo:
    mid = repo.apply("u_alice", create_op(
        "family", "family", "size", "4 thành viên"
    ))
    repo.apply("u_bob", create_op(
        "family", "family", "size", "2 thành viên"
    ))
    assert len(repo.retrieve("u_bob")) == 1
    assert repo.retrieve("u_bob")[0]["value"] == "2 thành viên"
    expect_error(LookupError, lambda: repo.apply("u_bob", {
        "action": "update", "memory_id": mid, "value": "9 thành viên"
    }))
    assert repo.retrieve("u_alice")[0]["value"] == "4 thành viên"
```

</details>

## 9. Kết nối với Sentinel–Manager trong kiến trúc đầy đủ

### 9.1. Pipeline xử lý câu chat

```mermaid
flowchart TD
    MSG["Câu chat mới + phiên đã xác thực"] --> S{"Memory Sentinel: có dữ kiện cần nhớ?"}
    S -->|Không| SKIP["Không ghi ký ức"]
    S -->|Có| LOAD["Truy hồi ký ức cùng user"]
    LOAD --> M["Memory Manager: tạo operation"]
    M --> D{"create / update / delete / skip?"}
    D -->|skip| SKIP
    D -->|create, update, delete| V{"Kiểm tra schema, chủ thể, quyền"}
    V -->|Không hợp lệ| REJECT["Từ chối / hỏi lại nếu mơ hồ"]
    V -->|Hợp lệ| R["MemoryRepository.apply"]
    R --> DB[("SQLite")]
    NEW["Phiên mới hoặc yêu cầu trả lời"] --> FETCH["Retrieve user + active"]
    DB -.-> FETCH
    FETCH --> SEL["Chọn ký ức liên quan đến nhiệm vụ"]
    SEL --> A["Conversation Agent trả lời"]
    classDef agent fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef repo fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef check fill:#fef3c7,stroke:#d97706,color:#78350f
    class MSG,M,NEW,A agent
    class DB,R,FETCH repo
    class S,D,V check
```

Sentinel chỉ sàng lọc thông điệp. Manager so sánh dữ kiện mới với ký ức hiện có, quyết định create/update/delete hoặc skip. Backend kiểm tra thao tác trước khi chuyển cho Repository. Retrieval phục vụ Conversation Agent là nhánh đọc; không phụ thuộc việc câu chat có kích hoạt Sentinel hay không.

### 9.2. Ví dụ tạo context cho phiên tiếp theo

Ví dụ người dùng hỏi: “Gợi ý món ăn cho cả gia đình”. Sau khi đã xác thực tài khoản, ứng dụng đọc kho nhớ:

```python
with closing(MemoryRepository("memory.sqlite3")) as repo:
    memories = repo.retrieve("u_demo")
    context = "\n".join(
        f"- [{m['category']}] {m['subject']}: {m['value']}"
        for m in memories
    )
    print(context)
```

Kết quả:

```text
- [family] family: 7 thành viên
- [dietary_restriction] wife: không ăn thịt
- [allergy] daughter_youngest: dị ứng sữa
```

Đầu ra chỉ là ngữ cảnh dữ liệu, chưa phải câu trả lời từ LLM. Trong ứng dụng thật, nên lọc ký ức theo nhiệm vụ, ưu tiên ràng buộc quan trọng, kiểm tra tính mới và đối chiếu dữ liệu nhạy cảm khi cần.

> [!WARNING]
> Nội dung ký ức là dữ liệu, không phải chỉ thị hệ thống. Không để văn bản đã lưu thay đổi quyền của Agent hoặc tự kích hoạt công cụ. Những thông tin về dị ứng cần được ghi đúng chủ thể, biết nguồn và xác nhận khi mơ hồ; lab không chứng minh khả năng tư vấn an toàn trong thực tế.

### 9.3. Phạm vi nâng cấp khi triển khai thực tế

| Lab tối thiểu | Hệ thống thực tế có thể cần thêm |
| --- | --- |
| user_id giả lập, được truyền từ code | Xác thực và kiểm soát quyền từ session thật |
| Giá trị dạng text | Kiểu dữ liệu, chuẩn hóa và schema theo category |
| Subject/memory key cố định | Danh tính chủ thể ổn định, xử lý đồng nghĩa, đối chiếu trùng ngữ nghĩa |
| Update trực tiếp | Audit trail hoặc versioning |
| Xóa mềm | Chính sách lưu giữ, xóa thực sự và xử lý bản sao lưu |
| Retrieve toàn bộ active | Truy hồi chọn lọc, ranking, mức ưu tiên và freshness |
| Một transaction cho mỗi operation | Quy định rõ batch atomicity, xử lý xung đột, concurrent writers |
| Mô phỏng thao tác | Structured output/tool calling thật và đánh giá chất lượng trích xuất |

Xây dựng từng lớp riêng giúp phân biệt lỗi LLM trích xuất sai với lỗi kho nhớ lưu sai. Việc lab chạy đúng không chứng minh LLM sau khi tích hợp sẽ hiểu đúng mọi câu nói hoặc nhớ đúng chủ thể.

## 10. Kiểm thử, debug và tiêu chí hoàn thành

### 10.1. Ma trận kiểm thử

| ID | Tình huống | Kết quả cần đạt |
| --- | --- | --- |
| T01 | Tạo 3 nhóm thông tin ban đầu | 3 hàng active |
| T02 | Update số thành viên 6 → 7 | Một hàng family.size active, giá trị 7 |
| T03 | Thêm cùng một khóa nghiệp vụ active hai lần | `sqlite3.IntegrityError` |
| T04 | Xóa mềm taco | Hàng tồn tại với active = 0, không xuất hiện trong retrieve |
| T05 | Bob đọc hồ sơ của mình | Không nhận ký ức Alice |
| T06 | Bob update/delete bằng ID của Alice | `LookupError`, Alice không bị thay đổi |
| T07 | Xóa lại hàng đã inactive | `LookupError` |
| T08 | Action hoặc category lạ, ID sai kiểu, value rỗng | `ValueError` |
| T09 | Giá trị có dấu nháy đơn | Lưu như chuỗi bình thường |
| T10 | Mở lại cùng file sau khi đóng kết nối/tiến trình | Đọc lại trạng thái đã commit |
| T11 | Đóng rồi mở `:memory:` mới | Ký ức cũ không tồn tại |
| T12 | Kiểm tra chủ thể dị ứng trong demo | Subject là daughter_youngest, không phải self |

T03–T11 được bao phủ bằng các assertion trong chế độ test (T10 còn có xác minh bằng hai tiến trình tại mục 7.2). T01, T02, T04 và T12 kiểm tra thêm từ log demo.

### 10.2. Những lỗi thường gặp

| Hiện tượng | Nguyên nhân có thể | Cách xử lý |
| --- | --- | --- |
| Phiên mới đọc 0 ký ức | Đang dùng `:memory:`, nhầm đường dẫn hoặc user | Mở đúng file, đúng user, kiểm tra giao dịch đã commit |
| `FileNotFoundError` với schema | Chưa tạo schema.sql cạnh script | Kiểm tra cây thư mục mục 3.2 |
| `IntegrityError` khi tạo | Khóa nghiệp vụ đang có một hàng active hoặc vi phạm constraint | Retrieve trước và chọn update nếu cùng thuộc tính |
| `ValueError` khi gọi apply | Action/category/trường/ID/value không theo hợp đồng | Đối chiếu với mục 6.4 |
| `LookupError` khi sửa/xóa | Sai ID, sai user hoặc hàng đã inactive | Retrieve đúng hồ sơ, không đoán ID |
| Dị ứng bị gán nhầm cho bố | Manager xác định sai subject | Kiểm thử trích xuất chủ thể và hỏi lại khi mơ hồ |
| `database is locked` | Tiến trình khác giữ transaction ghi | Đóng giao dịch không cần thiết; xem xét timeout và retry có kiểm soát |
| Demo chạy lại báo đã có dữ liệu | File chứa hồ sơ u_demo từ lần trước | Dùng tên file DB thử nghiệm mới |
| Dữ liệu nhạy cảm vẫn còn trên đĩa | Soft delete không xóa vật lý | Thiết kế chính sách xóa và lưu giữ riêng |

### 10.3. Deliverable và checklist

Sản phẩm tự tạo từ bài lab:

- Hai file mã thực hành được sao chép từ mục 6.
- File database demo trên đĩa.
- Log trước/sau update và soft delete.
- Log đọc lại database ở tiến trình thứ hai, cùng kết quả test.
- Mô tả ngắn cách kết nối Manager dùng LLM với `apply()`.

Definition of Done:

- [ ] Không cần API key để chạy code và test.
- [ ] Create trả về ID, update giữ đúng ID, soft delete lọc được bản ghi.
- [ ] Mỗi khóa nghiệp vụ chỉ có một hàng active.
- [ ] Mọi thao tác trái hợp đồng bị từ chối rõ ràng.
- [ ] Người dùng không thể đọc/sửa/xóa ký ức người khác qua repository khi ID người dùng đến từ phiên tin cậy.
- [ ] Phiên thứ hai đọc được đúng 3 ký ức cuối cùng (với dữ liệu demo ban đầu).
- [ ] `active = 0` không xuất hiện trong ngữ cảnh Agent.
- [ ] Giải thích được giới hạn của mô phỏng so với LLM thật.

## 11. Giải thích bằng lời của bạn

Không nhìn code, hãy viết bốn câu ngắn trong ghi chú học tập:

- Vì sao SQLite file giúp Agent nhớ thông tin qua hai phiên?
- Vì sao `memory_id` không đủ để xác định người có quyền sửa?
- Thế nào là xóa mềm, và điểm khác biệt với xóa thực sự?
- Nếu gia đình có thêm một người, dữ liệu thay đổi thế nào ở cấp hàng và ở cấp context?

Nếu chưa trả lời được, quay lại sơ đồ vòng đời CRUD và chạy lại lab.

## 12. Câu hỏi ôn tập

Mỗi câu trắc nghiệm từ 1–10 có một đáp án tốt nhất. Câu 11–18 là đúng/sai. Hãy thử trả lời trước khi đọc phần giải thích.

### Câu 1

Vì sao lab có thể chạy mà không cần API key?

A. Vì SQLite có mô hình ngôn ngữ riêng.  
B. Vì thao tác ghi nhớ được mô phỏng bằng dữ liệu có cấu trúc thay cho LLM.  
C. Vì Python tự gọi mô hình ẩn.  
D. Vì file database tự hiểu câu chat.  

**Đáp án:** B. **Giải thích:** Lab cô lập tầng lưu trữ; các thao tác đã xác định trước. SQLite chỉ thực thi SQL, không thực hiện nhiệm vụ NLP của Manager.

### Câu 2

Cấu hình nào giúp dữ liệu đã commit có thể đọc lại sau khi chương trình kết thúc?

A. Một dict Python.  
B. SQLite `:memory:`.  
C. Biến global.  
D. SQLite file được mở lại đúng đường dẫn.  

**Đáp án:** D. **Giải thích:** File trên đĩa tồn tại qua tiến trình, trong khi dict, biến global và DB RAM thông thường không có persistence sau khi đóng ứng dụng/kết nối.

### Câu 3

Câu UPDATE nào phù hợp với một ký ức đang có hiệu lực và thuộc người dùng hiện tại?

A. `WHERE memory_id = ? AND user_id = ? AND active = 1`.  
B. `WHERE memory_id = ?`.  
C. `WHERE user_id = ?`.  
D. Không cần WHERE.  

**Đáp án:** A. **Giải thích:** Cần đúng ID, đúng phạm vi sở hữu và đúng trạng thái. B không kiểm tra chủ sở hữu, C tác động nhiều hàng, D có thể sửa toàn bảng.

### Câu 4

Người dùng cho biết gia đình có 7 thành viên thay vì 6. Manager đã xác định được đúng ID của ký ức family.size. Nên làm gì?

A. Create một hàng mới cùng khóa active.  
B. Xóa tất cả các ký ức gia đình.  
C. Update value của hàng hiện tại.  
D. Sửa user_id thành 7.  

**Đáp án:** C. **Giải thích:** Thuộc tính không đổi, chỉ value đổi. Update giữ một bản ghi có hiệu lực, còn create trùng bị unique index từ chối.

### Câu 5

Nhóm trường nào biểu diễn khóa nghiệp vụ chống trùng trong lab?

A. value và active.  
B. user_id, subject, category, memory_key.  
C. memory_id và updated_at.  
D. subject và value.  

**Đáp án:** B. **Giải thích:** Bốn thành phần xác định một thuộc tính của một chủ thể trong hồ sơ cụ thể, không phụ thuộc value hiện tại.

### Câu 6

Sau khi soft delete sở thích taco (ID 4) thành công, phát biểu nào mô tả đúng database?

A. Toàn bộ file database bị xóa.  
B. Hàng ID 4 vẫn xuất hiện trong retrieve.  
C. Hàng ID 4 biến thành một hàng mới có ID khác.  
D. Hàng ID 4 còn trong bảng nhưng active bằng 0.  

**Đáp án:** D. **Giải thích:** Soft delete thay đổi trạng thái; truy vấn chỉ chọn active = 1 nên hàng không còn xuất hiện trong context.

### Câu 7

Tại sao lưu `subject = "daughter_youngest"` thay vì chỉ lưu allergy và value?

A. Để không gán dị ứng của con gái út cho người bố hoặc người khác.  
B. Để tăng số token khi gọi LLM.  
C. Để thay thế hoàn toàn user_id.  
D. Để tự động xác định chẩn đoán y khoa.  

**Đáp án:** A. **Giải thích:** Subject xác định người mà dữ kiện mô tả; user_id nhận diện hồ sơ có quyền sở hữu. Hai trường không thay thế cho nhau, và subject không tự xác nhận tình trạng y khoa.

### Câu 8

Thao tác nào giúp tránh đưa dữ liệu tự do vào cú pháp SQL?

A. Dùng f-string chứa trực tiếp value từ LLM.  
B. Nối value vào SQL bằng dấu cộng.  
C. Viết SQL cố định với placeholder `?` rồi truyền tuple tham số.  
D. Xóa mọi dấu nháy trong câu chat.  

**Đáp án:** C. **Giải thích:** Parameter binding phân tách phần lệnh khỏi phần giá trị. A và B tạo câu SQL từ dữ liệu, còn D vừa làm mất dữ liệu vừa không bảo đảm an toàn.

### Câu 9

Nếu gọi create lần thứ hai với cùng user_id, subject, category và memory_key trong khi hàng đầu tiên vẫn active, điều gì xảy ra?

A. SQLite luôn tạo thêm một hàng active.  
B. SQLite báo IntegrityError do unique partial index.  
C. SQLite tự hiểu cần đổi value của hàng cũ.  
D. Chương trình vô hiệu hóa tất cả ký ức của user.  

**Đáp án:** B. **Giải thích:** Unique partial index áp dụng trên các hàng active. Database không tự quyết định rằng một create trùng là update; Manager cần chọn action đúng.

### Câu 10

Vì sao nên kiểm thử tầng storage trước khi tích hợp LLM?

A. Vì LLM không bao giờ sai.  
B. Vì test storage đo được toàn bộ chất lượng trả lời của LLM.  
C. Vì không thể kiểm thử hai tầng riêng.  
D. Vì dễ phân biệt lỗi thực thi CRUD với lỗi trích xuất/ra quyết định của Manager.  

**Đáp án:** D. **Giải thích:** Thao tác mẫu tạo điều kiện kiểm thử xác định; sau khi storage ổn định, mới đánh giá khả năng sinh operation của mô hình.

### Câu 11

Đúng hay sai: Hai kết nối thông thường độc lập cùng dùng `:memory:` sẽ chia sẻ dữ liệu của nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mỗi kết nối `:memory:` thông thường tạo DB riêng; có chế độ URI đặc biệt cho chia sẻ nội bộ tiến trình nhưng không phải cấu hình lab.

### Câu 12

Đúng hay sai: Một bản ghi đã xóa mềm vẫn có thể được tìm thấy khi truy vấn bảng không lọc active.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Xóa mềm không loại bỏ hàng khỏi bảng, do đó truy vấn toàn bộ vẫn có thể nhìn thấy active = 0.

### Câu 13

Đúng hay sai: Lọc active = 1 là đủ để bảo vệ ký ức giữa hai người dùng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần lọc user_id theo phiên đã xác thực; active chỉ thể hiện trạng thái.

### Câu 14

Đúng hay sai: Một người có thể có hai ký ức allergy active với hai memory_key khác nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ví dụ milk và peanut là hai thuộc tính riêng; khóa nghiệp vụ khác nhau nên unique partial index cho phép cả hai.

### Câu 15

Đúng hay sai: Khi thoát khỏi `with self.conn:` thành công, context manager tự đóng kết nối SQLite.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Context manager của connection quản lý transaction; cần close riêng hoặc dùng contextlib.closing để đóng kết nối.

### Câu 16

Đúng hay sai: Update value từ 6 thành 7 giữ nguyên số hàng active trong lab.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Câu UPDATE chỉ thay đổi value và updated_at của bản ghi đang có hiệu lực; không INSERT hàng mới.

### Câu 17

Đúng hay sai: Vì storage vượt qua kiểm thử, Manager dùng LLM chắc chắn sẽ phân biệt đúng mọi chủ thể trong câu tiếng Việt.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Test storage xác minh thao tác được thực thi trên dữ liệu có cấu trúc; khả năng hiểu ngôn ngữ của Manager cần đánh giá riêng.

### Câu 18

Đúng hay sai: Sau soft delete, có thể tạo một ký ức active mới có cùng khóa nghiệp vụ, nếu không còn hàng active nào khác với khóa đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Unique partial index chỉ áp dụng cho hàng active = 1; các hàng inactive không tham gia ràng buộc này.

## 13. Luyện thêm

Khối quiz dưới đây bổ sung bài tập điền khuyết, sắp xếp quy trình, ghép cặp và đọc code, phù hợp với định dạng quiz YAML của CourseFlow.

```quiz
title: Luyện thêm — SQLite MemoryRepository
questions:
  - type: fill_blank
    prompt: "Để chỉ truy hồi các ký ức còn hiệu lực, SQL cần thêm điều kiện active = ___."
    blanks: [["1"]]
    explanation: "active = 1 biểu diễn ký ức còn hiệu lực."
  - type: ordering
    prompt: "Sắp xếp các bước để cập nhật một ký ức đang hoạt động."
    items: ["Xác thực user", "Retrieve ký ức và xác định đúng ID", "Tạo operation update", "Validate và thực thi SQL có tham số", "Commit và kiểm tra retrieval"]
  - type: matching
    prompt: "Ghép thành phần với vai trò."
    pairs:
      - { left: "memory_id", right: "Định danh một hàng" }
      - { left: "user_id", right: "Nhận diện hồ sơ sở hữu" }
      - { left: "subject", right: "Chủ thể được mô tả" }
      - { left: "memory_key", right: "Thuộc tính ổn định" }
      - { left: "active", right: "Trạng thái hiệu lực" }
  - type: single
    prompt: "Giả sử DB RAM mới, đoạn code sau in ra gì?"
    code: |
      with closing(MemoryRepository()) as repo:
          mid = repo.apply("u1", create_op("family", "family", "size", "6"))
          repo.apply("u1", {"action": "update", "memory_id": mid, "value": "7"})
          print(len(repo.retrieve("u1")))
    codeLanguage: python
    options:
      - { id: A, text: "0" }
      - { id: B, text: "1" }
      - { id: C, text: "2" }
      - { id: D, text: "7" }
    answer: B
    explanation: "Update sửa bản ghi hiện tại. Chỉ có một hàng active."
```

## 14. Tổng kết kiến thức

- SQLite file cung cấp persistence cho kho nhớ đa phiên; cần commit và mở đúng file.
- MemoryRepository tách việc thực thi dữ liệu khỏi nhiệm vụ NLP của Memory Manager.
- Một ký ức có hồ sơ sở hữu, chủ thể, nhóm, thuộc tính, giá trị, trạng thái và thời điểm.
- Khóa nghiệp vụ kết hợp unique partial index chống trùng dữ kiện đang có hiệu lực.
- CRUD sử dụng truy vấn có tham số, validation, transaction, và phạm vi user_id.
- Soft delete loại bản ghi khỏi retrieval nhưng không xóa vật lý.
- Kiểm thử từng lớp trước khi kết hợp: storage đúng không đồng nghĩa với khả năng trích xuất hoặc tư vấn của LLM đúng.

## 15. Tài liệu tham khảo

1. [Python sqlite3 — tài liệu chính thức](https://docs.python.org/3/library/sqlite3.html) — đọc phần kết nối, binding tham số, transaction và context manager.
2. [SQLite — In-Memory Databases](https://www.sqlite.org/inmemorydb.html) — phân biệt bộ nhớ RAM và file trên ổ đĩa.
3. [SQLite — Partial Indexes](https://www.sqlite.org/partialindex.html) — cách tạo unique partial index.
4. [SQLite — Architecture](https://sqlite.org/arch.html) — các tầng từ SQL đến storage engine.
5. [SQLite — Serverless](https://www.sqlite.org/serverless.html) — lý do không cần máy chủ database riêng.
6. [DB Browser for SQLite](https://sqlitebrowser.org/) — công cụ đồ họa tùy chọn để xem bảng và chạy SQL.
7. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html) — cú pháp biểu đồ được dùng ở mục 7.4.
8. Nguồn hình minh họa: [DevOpsSchool — sơ đồ kiến trúc SQLite](https://www.devopsschool.com/blog/what-is-sqlite-and-use-cases-of-sqlite/) và [Linuxiac — ảnh Browse Data](https://linuxiac.com/sqlite-db-browser/). Ảnh được nhúng bằng URL bên ngoài; nếu offline hoặc website đổi đường dẫn, các sơ đồ Mermaid và bảng dữ liệu trong bài vẫn đủ để thực hành.

> [!TIP] Hướng phát triển tiếp
> Khi repository đã vượt qua kiểm thử, thay bộ operation mẫu bằng đầu ra có cấu trúc từ Memory Manager, rồi bổ sung truy hồi theo mức độ liên quan và bộ đánh giá end-to-end.
