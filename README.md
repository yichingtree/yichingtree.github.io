# 森林動態實驗室 Forest Dynamics Lab

東海大學生命科學系林宜靜老師實驗室網站。純 HTML，不需安裝或編譯；在 GitHub 上改完存檔，網站約一兩分鐘後更新。

## 常見修改

| 想改什麼 | 改哪個檔案 |
|---|---|
| 新增論文 | `data/publications.js`，複製一行貼在最上面 |
| 最新消息 | `index.html`，搜尋 `class="news"`，複製整段 `<article>` |
| 成員 | `members.html`，在學成員的範本放在註解裡 |
| 學生專題與論文 | `students.html`，複製一個 `<li>` |
| 課程 | `teaching.html` |
| 研究計畫 | `projects.html`，複製一個 `<li>` |
| 研究介紹 | `research.html` |
| 配色 | `assets/style.css` 最上方的 `:root` |

中文寫在 `class="zh"`，英文寫在 `class="en"`，兩個都要改。

## 照片

首頁四張照片與老師照片目前直接連到生科系網站。若系網更換檔名，照片會消失。建議把原始照片上傳到 `assets/img/`，再把網頁中的圖片網址改成 `assets/img/檔名.jpg`。

## 上線設定

若儲存庫不是 `帳號.github.io`，請到 Settings → Pages，Source 選 Deploy from a branch，Branch 選 `main`、`/ (root)`。
