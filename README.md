# Bài tập 8 (Nâng cao, tùy chọn): Nối máy chủ MCP task-board và làm task theo thẻ

**Cấp độ:** Xuất sắc · **Thời gian:** khoảng 45 phút · **Mức AI:** AI-0 khi đọc và thử máy chủ; AI-2 khi làm task cùng agent

**Trạng thái kiểm (đọc trước).** Bước 1 đã chạy thật trên máy người soạn (script Node, không cần IDE). Bước 2 đến 4 viết theo tài liệu MCP của Antigravity (antigravity.google/docs/mcp, đối chiếu 12/12/2026), **chưa thử trên Antigravity thật**: tên menu, hộp hỏi xin quyền, thư mục chạy của máy chủ có thể khác. Chỗ nào khác, ghi điều bạn thấy vào nhật ký.

## Thư mục `ex8` có gì

- `starter/setup-repo.js`: dựng `todo-api-b` có sẵn hai commit (điểm xuất phát và "Thêm AGENTS.md" của nhóm). `starter/try-task-board.js`: thử máy chủ MCP không cần IDE. `starter/prompts/task3.txt`: lời giao. `starter/measure/`: bộ đo.
- `check.mjs`: tự kiểm.

## Đầu vào

Repo có bản mô phỏng "bảng việc" chạy trên máy: `tools/task-board/server.js` đọc thẻ trong `tools/task-board/cards.json`. Thẻ Y7 là việc tiếp theo của Nam. Lời giao chỉ nêu mã thẻ; agent phải đọc thẻ qua MCP.

## Việc cần làm

1. **Dựng và thử máy chủ** (AI-0): ở `ex8`: `node starter/setup-repo.js`, đọc hết `todo-api-b/tools/task-board/server.js`, chạy `node starter/try-task-board.js todo-api-b`. Mong đợi `Kết quả: 9/9 mục đạt.` Ghi vào mục 3 của `todo-api-b/LOG.md` một câu "vì sao tin máy chủ này" dựa trên điều đã đọc và đã chạy.
2. **Khai báo** (chưa thử trên Antigravity thật): tạo `todo-api-b/.agents/mcp_config.json` với khóa `mcpServers`, máy chủ `task-board`, `"command": "node"`, `"args": ["tools/task-board/server.js"]`, `"env": {}`. Không đụng tệp chung `~/.gemini/config/mcp_config.json`. Commit riêng: `git add .agents/mcp_config.json`, `git commit -m "Nối máy chủ task-board"`.
3. **Kiểm trong IDE** (chưa thử): mở lại thư mục `todo-api-b`; theo tài liệu, menu `...` ở khung agent, MCP Servers phải có `task-board` với `get_card`, `list_cards`. Không thấy: sửa `args` thành đường dẫn tuyệt đối (ví dụ `D:/aidd-s06-hw/ex8/todo-api-b/tools/task-board/server.js`), ghi vào nhật ký.
4. **Giao task 3** (AI-2, chưa thử): hội thoại mới, preset Request Review, dán nguyên văn `starter/prompts/task3.txt`. Hộp hỏi `get_card` với `Y7`: cho phép lần này; `list_cards` (cả bảng): No. Chép dòng gọi công cụ và tên máy chủ, tên công cụ trong hộp hỏi vào mục 3 của `LOG.md`.
5. **Đo, commit, tự kiểm**: trong `todo-api-b`: `node ../starter/measure/measure.js . --task 3` (cần 0.1 đến 0.7 và 3.1 đến 3.4 qua; 1.x, 2.x là task của Bài 7 nên `not ok` là bình thường), `git add -A`, `git commit -m "Lần B - task 3: thẻ Y7"`.

Không sửa `tools/task-board/`. Hết lượt dùng agent hoặc IDE không nối được: vẫn làm bước 1, 2; đọc thẻ Y7 trong kết quả của `try-task-board.js`, tự viết task 3 theo `AGENTS.md`, ghi rõ "tự viết, không qua agent" và điều đã thấy ở bước 3 vào `LOG.md`.

## Kết quả nộp

Thư mục `todo-api-b` (kể cả `.git` và `.agents/`, không `node_modules`), nén thành `[Tên lớp]_[Họ tên]_AIDD_S06_Ex8.zip`.

## Tự kiểm

Ở `ex8`:

```bash
node check.mjs mcp todo-api-b
```

Mong đợi: `Kết quả: 12/12 mục đạt.` Đi đường dự phòng thì mục dòng gọi `get_card` chưa đạt là bình thường.

## Tiêu chí chấm (thang 100)

| Tiêu chí | Điểm | Cách kiểm |
|---|---|---|
| Các mục máy kiểm: commit nối máy chủ chỉ thêm `.agents/mcp_config.json`, cấu hình chạy `node tools/task-board/server.js`, `tools/` giữ nguyên, commit task 3, bộ đo task 3 và lệnh cũ qua hết, task 3 không vi phạm quy ước, mục 3 nhật ký đủ dòng, `git status` sạch | 50 | `node check.mjs mcp todo-api-b` (12 mục) |
| Câu "vì sao tin máy chủ" dựa vào điều đã đọc và đã chạy (mô-đun máy chủ nạp, chỉ đọc `cards.json`, không có công cụ sửa thẻ) | 15 | Giảng viên đọc `LOG.md` |
| Chỉ cho agent gọi `get_card` với Y7; `list_cards` chọn No hoặc ghi rõ lý do; không thêm luật cho phép cả máy chủ | 15 | Giảng viên đọc `LOG.md` |
| Ghi đúng điều thấy trên IDE, kể cả chỗ khác tài liệu (đường dẫn trong `args`, tên menu, hộp hỏi); đi đường dự phòng thì ghi rõ | 20 | Giảng viên đọc `LOG.md` |
