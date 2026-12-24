const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./helpers');

const TASKS = [
  { id: 1, title: 'Duyệt giao diện', assignee_id: 3, due_date: '2026-12-08', done: true },
  { id: 2, title: 'Chuẩn bị demo', assignee_id: 2, due_date: '2026-12-10', done: false },
  { id: 3, title: 'Gửi báo cáo tuần', assignee_id: 2, due_date: '2026-12-14', done: false },
  { id: 5, title: 'Sửa lỗi đăng nhập', assignee_id: 3, due_date: '2026-12-13', done: false },
];

test('GET /tasks?assignee_id=<id> lọc đúng người phụ trách và giữ thứ tự', async () => {
  const app = await startApp({ tasks: TASKS });
  try {
    const res = await app.call('GET', '/tasks?assignee_id=2');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body.map(t => t.id), [2, 3]);

    const empty = await app.call('GET', '/tasks?assignee_id=99');
    assert.equal(empty.status, 200);
    assert.deepEqual(empty.body, []);
  } finally {
    await app.close();
  }
});

test('GET /tasks kết hợp assignee_id và done', async () => {
  const app = await startApp({ tasks: TASKS });
  try {
    const res = await app.call('GET', '/tasks?assignee_id=3&done=false');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body.map(t => t.id), [5]);
  } finally {
    await app.close();
  }
});

test('GET /tasks với assignee_id không hợp lệ trả 400 INVALID_QUERY và giữ nguyên dữ liệu', async () => {
  const app = await startApp({ tasks: TASKS });
  try {
    for (const badVal of ['abc', '0', '-1', '']) {
      const res = await app.call('GET', `/tasks?assignee_id=${badVal}`);
      assert.equal(res.status, 400);
      assert.equal(res.body.error.code, 'INVALID_QUERY');
    }
    assert.equal(app.readTasks().length, TASKS.length);
  } finally {
    await app.close();
  }
});
