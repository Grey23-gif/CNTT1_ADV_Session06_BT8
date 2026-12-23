// Bài 8 - dựng repo todo-api-b đã có sẵn AGENTS.md của nhóm (trạng thái sau khi viết file quy ước).
// Đứng ở thư mục ex8 rồi gõ:   node starter/setup-repo.js
//
// Repo có hai commit: "Điểm xuất phát: todo-api của nhóm chị Linh" và "Thêm AGENTS.md" (file quy ước của Bình,
// starter/AGENTS.md). Tác giả và ngày cố định nên mã commit giống nhau trên mọi máy. Không sửa tệp này.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const STARTER = __dirname;
const BASE_DIR = path.join(STARTER, 'todo-api-base');
const BASE_TITLE = 'Điểm xuất phát: todo-api của nhóm chị Linh';
const dest = path.resolve(path.dirname(STARTER), process.argv[2] || 'todo-api-b');

if (fs.existsSync(dest)) {
  console.log(`Đã có ${dest}. Muốn dựng lại từ đầu thì đổi tên hoặc xóa thư mục đó trước.`);
  process.exit(1);
}

function copyTree(source, target) {
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(to, { recursive: true });
      copyTree(from, to);
    } else fs.copyFileSync(from, to);
  }
}

function git(args, author, email, date) {
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: author, GIT_AUTHOR_EMAIL: email, GIT_AUTHOR_DATE: date,
    GIT_COMMITTER_NAME: author, GIT_COMMITTER_EMAIL: email, GIT_COMMITTER_DATE: date,
  };
  return execFileSync('git', ['-c', 'core.autocrlf=false', '-c', 'core.quotepath=false', ...args], {
    cwd: dest, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  });
}

fs.mkdirSync(dest, { recursive: true });
copyTree(BASE_DIR, dest);
fs.copyFileSync(path.join(STARTER, 'templates', 'LOG.md'), path.join(dest, 'LOG.md'));
git(['init', '-q', '-b', 'main'], 'Linh', 'linh@example.com', '2026-12-14T08:00:00+07:00');
git(['config', 'core.autocrlf', 'false'], 'Linh', 'linh@example.com', '2026-12-14T08:00:00+07:00');
git(['config', 'core.quotepath', 'false'], 'Linh', 'linh@example.com', '2026-12-14T08:00:00+07:00');
git(['add', '-A'], 'Linh', 'linh@example.com', '2026-12-14T08:00:00+07:00');
git(['commit', '-q', '-m', BASE_TITLE], 'Linh', 'linh@example.com', '2026-12-14T08:00:00+07:00');

fs.copyFileSync(path.join(STARTER, 'AGENTS.md'), path.join(dest, 'AGENTS.md'));
git(['add', 'AGENTS.md'], 'Bình', 'binh@example.com', '2026-12-14T09:00:00+07:00');
git(['commit', '-q', '-m', 'Thêm AGENTS.md'], 'Bình', 'binh@example.com', '2026-12-14T09:00:00+07:00');

console.log(`Đã dựng repo ${dest}`);
console.log(git(['log', '--oneline'], 'Linh', 'linh@example.com', '2026-12-14T08:00:00+07:00').trim());
