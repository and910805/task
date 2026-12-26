# TaskGo｜工程日報與報價管理

TaskGo 把施作地點、工作紀錄、用料與報價放在同一個工程管理專案中。現場人員記錄工作內容，辦公室人員可以用 Windows 報價工具查詢或建立報價單。

## 先看一筆工作的流程

以「一樓照明更換」為例，現場記錄地點、施作人員與用料。辦公室人員可在報價工具選取價目表品項、填入數量，再查看報價單的 PDF 或 Excel 檔。這是用途示例，報價金額仍須由使用者核對。

## 專案入口

| 想做的事 | 從這裡開始 |
| --- | --- |
| 了解前端與可用指令 | [前端](frontend) · [前端腳本](frontend/package.json) |
| 找工作紀錄、地點與用料的 API | [後端路由](backend/routes) · [Python 相依套件](backend/requirements.txt) |
| 用 Windows 查詢或建立報價 | [桌面報價工具操作說明](desktop_quote_tool/README.md) |
| 查看測試範圍 | [測試目錄](tests) |

## 前端開發

安裝 Node.js 與 npm，從專案根目錄切換到前端再執行開發指令。

```sh
cd frontend
npm install
npm run dev
```

這只會啟動前端。登入、查詢與儲存工作紀錄還需要已設定的後端和測試資料庫。開發時請使用虛構的工地、客戶和報價資料。
