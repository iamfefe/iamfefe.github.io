// ============================================================
//  Fefe 教學網站｜教材清單
//  新增教材：在 PROJECTS 裡加一筆即可，首頁會自動顯示。
//  - cat     ：分類代碼（見 CATEGORIES 的 id）
//  - url     ：本機相對路徑，或外部完整網址（https://...）；YouTube 連結會自動用播放器開
//  - featured：true = 還沒有點擊數據時，先放在首頁「最常用」區
//              （有數據後，首頁會自動改成點擊數最多的前 3 名）
//  - frame   ：false = 這個網站不允許嵌入（例如 Canva），點了直接開新分頁
//  - date    ：建立日期（YYYY-MM-DD）；每個分類裡愈新的排愈前面，同一天的照這裡的順序；7 天內的卡片會自動標紅字 NEW
//  - id      ：（選填）點擊數的代號；改標題時填舊標題，點擊數就不會歸零
//  分類加上 lock: true（目前是「其他」、「專題」和「多媒體」），裡面的教材要輸入密碼才看得到。
//  「多媒體」用學號登入，只有資二一能進（老師學號留空、輸入主密碼）。
//  「專題」用學號登入：網頁組（和資二一重複的人同一組帳密）開整個專題，多一一只會打開 AI 生活解題設計師；「其他」的密碼每一區都能開。
//  單一教材加上 login: "da"（數應作業上傳區）：點下去要用資二一、國二二的學號登入才會打開。
//  密碼由伺服器檢查（iamfefe.kulimi.tw），不寫在這裡；要改密碼請跟 Claude 說。
// ============================================================

window.CATEGORIES = [
  { id: "cert",  char: "檢", en: "CERTIFY",   name: "檢定類", desc: "丙級術科、學科刷題，證照一次拿。", color: "#f36fa8", icon: "badge" },
  { id: "dt",    char: "概", en: "DIGITAL",   name: "數概",   desc: "數位科技概論的複習站與練習。",     color: "#ffc533", icon: "chip" },
  { id: "da",    char: "應", en: "APPLY",     name: "數應",   desc: "Office、簡報、AI 工具的實作應用。", color: "#ff7a3d", icon: "window" },
  { id: "mm",    char: "媒", en: "MEDIA",     name: "多媒體", desc: "攝影、影像與視覺創作的互動教室。", color: "#2f8cf0", icon: "camera", lock: true },
  { id: "web",   char: "網", en: "WEB",       name: "網頁",   desc: "網頁設計課的範例與練習。",         color: "#3fb36b", icon: "code" },
  { id: "type",  char: "打", en: "TYPING",    name: "打字",   desc: "中英文輸入練習與測驗系統。",       color: "#8b6cf0", icon: "keyboard" },
  { id: "path",  char: "升", en: "FUTURE",    name: "升學",   desc: "設計群升學地圖、統測選採與指引。", color: "#e8453c", icon: "cap" },
  { id: "proj",  char: "專", en: "PROJECT",   name: "專題",   desc: "專題實作、研究方法與觀察練習。",   color: "#20b2aa", icon: "bulb", lock: true },
  { id: "misc",  char: "他", en: "OTHERS",    name: "其他",   desc: "小工具、手記，還有各種實驗。",     color: "#d9d2c5", icon: "dice", lock: true }   // 每張卡片都要有 pic（card-pics.js 裡的彩色圖示，新工具畫新的；連到別的網站而且它有圖示，就用 pic:"site" 加 icon:"圖檔"）和 sub: 數概｜數應｜數概＋數應｜多媒體｜打字｜班級經營｜個人（首頁依此分組）
];

window.PROJECTS = [
  // ---- 檢定類 ----
  { cat: "cert", pic: "award", title: "電腦軟體應用丙級", desc: "互動式網站教材，術科題組一步步帶著做。", url: "classC/classC/index.html?v=20261209", date: "2026-03-01", featured: true, tag: "互動教材" },
  { cat: "cert", pic: "zany", title: "GoGo421 搞怪版", desc: "丙級學科刷題機，一直刷到全部答對。", url: "gogo421/index.html", date: "2026-03-01", tag: "刷題" },

  // ---- 數概 ----
  { cat: "dt", pic: "ear", title: "數概語音重點複習", desc: "在手機上直接用聽的：一章約 6 分鐘，把第四、五、十章的重點講一遍，每段最後有一題考考你，停 4 秒再公布答案；鎖螢幕也能繼續聽，可以調速度、重複播、點句子跳著聽。", url: "listen/index.html?s=dt", frame: false, date: "2026-12-28", tag: "用聽的" },
  { cat: "dt", pic: "buzzer", title: "班級搶答", desc: "上課搶答用：用闖關系統的學號登入，自動進到自己那一組，看大螢幕的題目在這裡作答，時間到一起揭曉。", url: "https://iamfefe.kulimi.tw/live/", frame: false, date: "2026-12-14", tag: "課堂遊戲" },
  { cat: "dt", pic: "site", icon: "pics/fisp.png", title: "旗立速登", desc: "旗立線上測驗與練習，帳號已經幫你填好老師的帳號，按確定就能進入。", url: "fisp.html", frame: false, pin: true, date: "2026-12-11", tag: "線上測驗" },
  { cat: "dt", pic: "bookmark", title: "數概第三章複習站", desc: "第三章重點整理與每日複習挑戰。", url: "bcc_ch3_adv.html", date: "2026-03-01", tag: "複習" },
  { cat: "dt", pic: "target", title: "數概第三章進階複習系統", desc: "第三章進階題目，一題一題練到熟。", url: "https://iamfefe.github.io/bcc-ch3-review/", date: "2026-11-27", tag: "複習系統" },
  { cat: "dt", pic: "site", icon: "pics/canva.png", title: "數概第三章必背重點", desc: "Canva 重點整理，考前快速看一遍。", url: "https://canva.link/gropzbjvyvybc24", frame: false, date: "2026-11-27", tag: "重點" },
  { cat: "dt", pic: "match", title: "數概第三章重點記憶卡", desc: "翻卡片背重點，邊玩邊記。", url: "https://iamfefe.github.io/bcc-chp3-mgame/", date: "2026-11-27", tag: "記憶卡" },
  { cat: "dt", pic: "laptop", id: "數概第十章教學網頁", title: "數概第十章：教學網頁", desc: "智慧財產權與軟體授權：著作權計時器、合法還是違法、軟體類型判斷器、CC 授權產生器等互動實驗，學號登入 7 關闖關拿結業證書。", url: "https://iamfefe.kulimi.tw/ch10/", frame: false, date: "2026-12-11", tag: "闖關學習" },
  { cat: "dt", pic: "island", id: "寶箱大冒險：數概第十章", title: "數概第十章：寶藏島", desc: "資一三、商一三用學號登入（密碼預設就是學號）：答對第十章 113 題（著作權、軟體授權、創用 CC）就挖寶、開寶箱，錯的題目變成螃蟹要回來趕走；島嶼每天累積，有補給船、航海考驗、航海日誌、寶物館和船員排行。", url: "https://iamfefe.kulimi.tw/island/?ch=10", frame: false, date: "2026-12-21", tag: "複習遊戲" },
  { cat: "dt", pic: "cards", id: "寶箱速記卡：數概第十章", title: "數概第十章：速記卡", desc: "課本畫記重點＋課本習題＋歷年統測必背，105 張翻卡，一張一個重點：兩大權利、期限與合理使用、生活中的著作權、公用與免費軟體、共享與自由軟體、軟體版本與綠色軟體、創用 CC，還有看英文說中文的縮寫卡。", url: "bcc-ch10/cards.html?v=20261211", date: "2026-12-11", tag: "記憶卡" },
  { cat: "dt", pic: "island", id: "寶箱大冒險：數概第五章", title: "數概第五章：寶藏島", desc: "資一三、商一三用學號登入（密碼預設就是學號）：答對第五章 65 題（系統運作、平行處理、雲端與 AI）就挖寶、開寶箱，錯的題目變成螃蟹要回來趕走；島嶼每天累積，有補給船、航海考驗、航海日誌、寶物館和船員排行。", url: "https://iamfefe.kulimi.tw/island/?ch=5", frame: false, date: "2026-12-21", tag: "複習遊戲" },
  { cat: "dt", pic: "heart", title: "學習反思與建議箱", desc: "用闖關的學號登入：上課前寫期待、下課前寫 3-2-1，還可以給網站建議、幫複習系統出題。", url: "https://iamfefe.kulimi.tw/reflect/", frame: false, date: "2026-12-09", tag: "反思回饋" },
  { cat: "dt", pic: "laptop", id: "數概第五章教學網頁", title: "數概第五章：教學網頁", desc: "系統平台的運作與未來發展：程序狀態、排程、工作管理員、平行處理、AI 等互動實驗，學號登入 7 關闖關拿結業證書。", url: "https://iamfefe.kulimi.tw/ch5/", frame: false, date: "2026-12-06", tag: "闖關學習" },
  { cat: "dt", pic: "laptop", id: "數概第四章教學網頁", title: "數概第四章：教學網頁", desc: "學生用學號登入闖關：讀完一節、答對 3 題考題、寫下自己的筆記，7 關完成拿結業證書。", url: "https://iamfefe.kulimi.tw/ch4/", frame: false, date: "2026-12-06", tag: "闖關學習" },
  { cat: "dt", pic: "cards", id: "寶箱速記卡：數概第五章", title: "數概第五章：速記卡", desc: "課本畫記重點＋基本考題＋歷年統測必背，112 張翻卡，一張一個重點：運作流程、工作排程、資源與檔案管理、保護與網路、平行處理、雲端與微型化、人工智慧，還有看英文說中文的縮寫卡。", url: "bcc-ch5/cards.html?v=20261211-2", date: "2026-12-11", tag: "記憶卡" },
  { cat: "dt", pic: "cards", id: "寶箱速記卡：數概第四章", title: "數概第四章：速記卡", desc: "課本畫記重點＋歷年統測必背，124 張翻卡，一張一個重點：軟體分類、作業系統、公用程式、網路、雲端服務，還有看英文說中文的縮寫卡。", url: "bcc-ch4/cards.html?v=20261220-3", date: "2026-12-09", tag: "記憶卡" },
  { cat: "dt", pic: "island", id: "寶箱大冒險：數概第四章", title: "數概第四章：寶藏島", desc: "資一三、商一三用學號登入（密碼預設就是學號）：答對第四章 70 題就挖寶、開寶箱，錯的題目變成螃蟹要回來趕走；島嶼每天累積，有補給船、航海考驗、航海日誌、寶物館和船員排行。", url: "https://iamfefe.kulimi.tw/island/?ch=4", frame: false, date: "2026-12-21", tag: "複習遊戲" },
  { cat: "dt", pic: "dumbbell", title: "GoGoBCC 數概複習", desc: "選項亂序、錯題解析與記憶口訣，一路練到全部答對。", url: "https://iamfefe.github.io/GoGoBCC/", date: "2026-10-29", tag: "刷題" },
  { cat: "dt", pic: "site", icon: "pics/youtube.png", title: "數概第一章總複習", desc: "影片：第一章重點一次複習。", url: "https://www.youtube.com/watch?v=mnJHcTpqvGc", date: "2026-11-27", tag: "影片" },
  { cat: "dt", pic: "site", icon: "pics/youtube.png", title: "數概第二章總複習", desc: "影片：第二章重點一次複習。", url: "https://www.youtube.com/watch?v=IkaaMXUL1mY", date: "2026-11-27", tag: "影片" },
  { cat: "dt", pic: "hourglass", title: "電腦時間單位", desc: "影片：電腦常用的時間單位與換算。", url: "https://youtu.be/WLRC0O2cqeU", date: "2026-11-27", tag: "影片" },
  { cat: "dt", pic: "pulse", title: "時脈頻率", desc: "影片：時脈與頻率的觀念說明。", url: "https://youtu.be/hz6nymgWgBU", date: "2026-11-27", tag: "影片" },

  // ---- 數應 ----
  { cat: "da", pic: "site", icon: "pics/fisp.png", title: "旗立速登", desc: "旗立線上測驗與練習，帳號已經幫你填好老師的帳號，按確定就能進入。", url: "fisp.html", frame: false, pin: true, date: "2026-12-11", tag: "線上測驗" },
  { cat: "da", pic: "site", icon: "pics/gdrive.png", title: "數應作業上傳區（資二一・國二二）", desc: "資二一、國二二的作業交到這個雲端資料夾，進去後點自己班級的資料夾再上傳。", url: "https://drive.google.com/drive/folders/1QQ7yeKVGdbhuNHWDWxdv_MANwkpFg9Jh", frame: false, login: "da", date: "2026-12-09", tag: "上傳" },
  { cat: "da", pic: "ear", title: "數應語音重點複習", desc: "在手機上直接用聽的：一章約 6 分鐘，把第八、九、十章的重點講一遍，每段最後有一題考考你，停 4 秒再公布答案；鎖螢幕也能繼續聽，可以調速度、重複播、點句子跳著聽。", url: "listen/index.html?s=da", frame: false, date: "2026-12-28", tag: "用聽的" },
  { cat: "da", pic: "buzzer", title: "班級搶答", desc: "上課搶答用（數應第八、九、十章）：用學號登入，自動進到自己那一組，看大螢幕的題目在這裡作答，時間到一起揭曉；遊戲結束答對一題送 10 花幣到你的數應花園。", url: "https://iamfefe.kulimi.tw/live/", frame: false, date: "2026-12-21", tag: "課堂遊戲" },
  { cat: "da", pic: "heart", title: "學習反思與建議箱", desc: "資二一、國二二用學號登入（密碼預設就是學號）：上課前寫心情和期待、下課前寫 3-2-1，還可以給建議、幫複習系統出題。", url: "https://iamfefe.kulimi.tw/reflect/", frame: false, date: "2026-12-09", tag: "反思回饋" },
  { cat: "da", pic: "cards", title: "數應第十章：速記卡", desc: "課本畫記重點＋基本考題＋歷年統測必背，80 張翻卡，一張一個重點：公式與運算符號、相對／絕對／混合參照、統計函數、ROUND／IF／SUMIF、VLOOKUP 與文字日期函數，還有看函數英文說用途的卡。", url: "da-ch10/cards.html?v=20261219d", date: "2026-12-19", tag: "記憶卡" },
  { cat: "da", pic: "cards", title: "數應第九章：速記卡", desc: "課本畫記重點＋基本考題＋歷年統測必背，88 張翻卡，一張一個重點：認識試算表、選取與輸入、填滿控點與工作表、欄列與自訂格式、格式化條件與凍結窗格，還有常用快速鍵卡。", url: "da-ch9/cards.html?v=20261219d", date: "2026-12-19", tag: "記憶卡" },
  { cat: "da", pic: "cards", title: "數應第八章：速記卡", desc: "課本畫記重點＋基本考題＋歷年統測必背，83 張翻卡，一張一個重點：轉場與動畫、影音檔案、超連結與動作按鈕、投影片放映、列印與頁首頁尾，還有放映快速鍵卡。", url: "da-ch8/cards.html?v=20261219d", date: "2026-12-19", tag: "記憶卡" },
  { cat: "da", pic: "sunflower", title: "數應第十章複習：數應花園", desc: "資二一、國二二用學號登入：同一座花園，換成第十章 Excel 公式與函數的題目（運算順序、相對／絕對／混合參照、SUM、COUNTIF、RANK、ROUND、IF、VLOOKUP、MID、DATEDIF），答對澆水、開種子包，錯的長成雜草，有模擬考、花語卡和班上排行。", url: "https://iamfefe.kulimi.tw/garden/?ch=10", frame: false, date: "2026-12-19", tag: "複習遊戲" },
  { cat: "da", pic: "sunflower", title: "數應第九章複習：數應花園", desc: "資二一、國二二用學號登入：同一座花園，換成第九章 Excel 的題目（試算表的基本操作、填滿控點、資料類別與自訂格式、格式化條件、凍結窗格），答對澆水、開種子包，錯的長成雜草，有模擬考、花語卡和班上排行。", url: "https://iamfefe.kulimi.tw/garden/?ch=9", frame: false, date: "2026-12-14", tag: "複習遊戲" },
  { cat: "da", pic: "sunflower", id: "數應花園：第八章複習", title: "數應第八章複習：數應花園", desc: "資二一、國二二用學號登入（密碼預設就是學號）：答對 PowerPoint 特效與放映的題目幫花澆水、開種子包，錯的題目會長成雜草，花園每天累積，還有模擬考和班上排行。", url: "https://iamfefe.kulimi.tw/garden/?ch=8", frame: false, date: "2026-12-13", tag: "複習遊戲" },
  { cat: "da", pic: "calc", id: "第十章園遊會算帳", title: "數應第十章實作：園遊會算帳", desc: "Excel 公式與函數闖關：接著第九章的飲料攤資料，分公式、參照、函數三關共 21 個任務，每題寫一個公式，算對了表格會自動打勾。", url: "ch10-calc/index.html", date: "2026-12-18", tag: "試算表實作" },
  { cat: "da", pic: "drink", id: "第九章園遊會飲料攤", title: "數應第九章實作：園遊會飲料攤", desc: "Excel 試算表實作：下載一張壞掉的銷售記錄表，不用打資料，跟著 12 個任務把它修好、美化成報表。", url: "ch9-fair/index.html", date: "2026-12-13", tag: "試算表實作" },
  { cat: "da", pic: "map", id: "第八章校園尋寶", title: "數應第八章實作：校園尋寶", desc: "PowerPoint 互動闖關簡報：下載學生練習版，跟著製作指南一步步做出轉場、動畫、超連結與影音。", url: "ch8-treasure/index.html", date: "2026-12-07", tag: "簡報實作" },
  { cat: "da", pic: "target", title: "數應二段複習系統", desc: "二段範圍的線上複習系統。", url: "https://iamfefe.github.io/bcc-app47-review/", date: "2026-11-27", tag: "複習系統" },
  { cat: "da", pic: "site", icon: "pics/canva.png", title: "數應二段必背重點", desc: "Canva 重點整理，二段必背一次看完。", url: "https://canva.link/rd5zacqggkyk49r", frame: false, date: "2026-11-27", tag: "重點" },
  { cat: "da", pic: "match", title: "數應二段速背記憶卡", desc: "翻卡片速背二段重點。", url: "https://iamfefe.github.io/bcc-app47-mgame/", date: "2026-11-27", tag: "記憶卡" },
  { cat: "da", pic: "hotkey", title: "Word 快速鍵配對大挑戰", desc: "把常用快速鍵配對起來，越快越好。", url: "hotkey.html", date: "2026-03-01", tag: "小遊戲" },

  // ---- 多媒體 ----
  { cat: "mm", pic: "clapper", title: "分鏡表編輯器", desc: "資二一用學號登入：每一鏡直接用滑鼠畫或上傳擺拍照片，填秒數、景別、運鏡、口白、字幕、配音、特效，自動存到伺服器，一鍵輸出正式版分鏡表。", url: "https://iamfefe.kulimi.tw/storyboard/", frame: false, date: "2026-12-14", tag: "分鏡表" },
  { cat: "mm", pic: "site", icon: "pics/gdrive.png", title: "多媒體作業上傳區", desc: "實作任務、作品檔案都交到這個雲端資料夾，檔名寫上學號姓名。", url: "https://drive.google.com/drive/folders/1mrgwcnPYfdYfZ6UWsC-dDYFlIeowmO3a", frame: false, date: "2026-12-14", pin: true, tag: "上傳" },
  { cat: "mm", pic: "site", icon: "pics/gsheet.png", title: "多媒體回報區", desc: "你的筆記連結、作品集連結都貼到這張回報表。", url: "https://docs.google.com/spreadsheets/d/1OJRvrrhk7U9SqhmxdNz2fhSOhvQ0a5VRojRcltIrZ1M/edit?usp=sharing", frame: false, date: "2026-12-15", pin: true, tag: "回報" },
  { cat: "mm", pic: "charm", title: "把台灣刻進木頭裡：AI 雷雕設計", desc: "看老師怎麼用說的，和 AI 一起改出雷雕手機架和旋轉小花吊飾：拆開三層木板、比較修改前後、學會把想法說清楚，還有雷雕檔要注意的事。", url: "laser-taiwan/index.html", date: "2027-01-01", featured: true, tag: "互動教材" },
  { cat: "mm", pic: "sticker", title: "AI 做 LINE 貼圖", desc: "蒐集風格、設計原創角色，用 ChatGPT 生出 8 種表情，再用貼圖工具去背、加字、打包成 LINE 要的檔案，一步一步準備上架。附提示詞產生器和交件檢核表。", url: "line-sticker/index.html", date: "2026-12-15", featured: true, tag: "互動教材" },
  { cat: "mm", pic: "bolt", title: "節電影片三部曲：電力合夥人", desc: "資二一：第 27 屆瓩設計獎節電影片，3 節課完成腳本、拍攝、威力導演 2024 剪輯。靈感抽抽樂、60 秒腳本表與分鏡表可下載貼進 Canva，附拍攝與交件檢核表。", url: "power-video/index.html?v=20261215-1", date: "2026-12-14", featured: true, tag: "互動教材" },
  { cat: "mm", pic: "photo", title: "光影練習室", desc: "攝影互動教室：主體、構圖、光線與背景。", url: "photo/index.html", date: "2026-03-01", featured: true, tag: "互動教材" },

  // ---- 網頁 ----
  { cat: "web", pic: "code", title: "常用網頁基礎語法", desc: "網頁課講義：HTML 標籤、路徑、CSS 三種寫法與常用屬性、手機版 RWD、選擇器、圖示、Bootstrap、F12 除錯，附學習單（填空、名片實作、除錯題，答案可點開），每段程式可複製，還有練習區即時看結果，也能直接列印。", url: "webbasics.html", date: "2026-12-16", tag: "講義" },
  { cat: "web", pic: "plane", title: "期末上機模擬考", desc: "網頁課期末上機模擬考「紙飛機書局」：點一下就下載壓縮檔，解壓縮後有題目說明、規定說明圖、圖片素材，還有小島咖啡的完整程式檔可以參考。考試時間兩節課，可以帶一張紙本參考資料。", url: "tools/web-mock-exam.zip?v=20261231c", frame: false, date: "2026-12-30", tag: "模擬考" },
  { cat: "web", pic: "medal", title: "網頁選手集訓", desc: "技藝競賽網頁設計選手專用：職種介紹、訓練時程、116 集訓公告與記錄、常用語法和 CSS 新功能。學號登入，只開放給有意成為選手的種子群。", url: "https://iamfefe.kulimi.tw/webteam/", frame: false, date: "2026-12-16", tag: "選手集訓" },
  { cat: "web", pic: "idcard", title: "Modern UI Team Card", desc: "網頁課範例：做一張有音樂、影片的團隊名片。", url: "sample.html", date: "2026-03-01", tag: "範例" },
  { cat: "web", pic: "letter", title: "可愛留言板", desc: "網頁範例：輸入名字和留言的小留言板。", url: "https://iamfefe.github.io/board/", date: "2026-09-29", tag: "範例" },
  { cat: "web", pic: "quiz", title: "專業測驗系統", desc: "串接 Google 試算表的隨機測驗與成績表。", url: "https://iamfefe.github.io/construct/", date: "2026-04-15", tag: "範例" },
  { cat: "web", pic: "shapes", title: "角色設計講者提醒", desc: "角色設計課堂重點：叫 AI 只改一處、用形狀決定角色個性。", url: "role.html", date: "2026-03-01", tag: "講義" },

  // ---- 打字 ----
  { cat: "type", pic: "keys", title: "打字練習 Fefe 版", desc: "中英文打字練習與教室考試，用學號登入（只開放上課的班級）；練完可以自己決定要不要把成績送給老師。", url: "https://iamfefe.kulimi.tw/typing/#practice", frame: false, date: "2026-11-27", tag: "線上練習" },
  { cat: "type", pic: "fighter", title: "星際打字戰隊", desc: "邊打字邊開戰機的太空冒險：英文、中文詞語、成語，新手到高手三種難度。用學號登入（只開放上課的班級），金幣和戰機會保留，成績自動記錄給老師。", url: "https://iamfefe.kulimi.tw/typing/star/", frame: false, date: "2027-01-02", tag: "打字遊戲" },

  // ---- 升學 ----
  { cat: "path", pic: "talk", title: "115-1第二次課程諮詢", desc: "高一選課說明會簡報：12/14–12/16 線上選課、彈性學習 13 門課介紹、學習歷程上傳時間與設計群升學管道。", url: "site/115-1-course-consult-2.pdf", date: "2026-12-08", tag: "課程諮詢" },
  { cat: "path", pic: "compass", title: "設計群升學地圖", desc: "多媒體設計科高一必看的升學路線圖。", url: "site/index.html", date: "2026-03-01", tag: "指引" },
  { cat: "path", pic: "search", title: "設計群統測選採科目", desc: "各校系統測選採科目一覽。", url: "site/設計群統測選採科目_1151022.html", date: "2026-03-01", tag: "資料" },

  // ---- 專題 ----
  { cat: "proj", pic: "site", icon: "pics/gsheet.png", title: "115各組回報區", desc: "各組在這張試算表回報進度。", url: "https://docs.google.com/spreadsheets/d/1VwgsmS5ApHELaufgcJLOqMEJh5n9ibnX4tL5_C2ej0U/edit?usp=sharing", frame: false, date: "2026-12-09", tag: "回報" },
  { cat: "proj", pic: "site", icon: "pics/gdrive.png", title: "115各組上傳區", desc: "各組作品與檔案上傳到這個雲端資料夾。", url: "https://drive.google.com/drive/folders/1g3fgN_ef2nMlWAeY2BXgZh2VM2sxC4QJ?usp=sharing", frame: false, date: "2026-12-09", tag: "上傳" },
  { cat: "proj", pic: "heart", title: "學習反思與建議箱", desc: "用學號登入：上課前寫期待、下課前寫 3-2-1，還可以給網站建議、幫複習系統出題。", url: "https://iamfefe.kulimi.tw/reflect/", frame: false, date: "2026-12-09", tag: "反思回饋" },
  { cat: "proj", pic: "linechat", title: "LINE 官方帳號一步一步做", desc: "跟著步驟做出自己的 LINE 官方帳號：歡迎訊息、關鍵字自動回答、圖文選單；進階版教 LIFF 寫程式。", url: "line-oa/index.html", date: "2026-12-08", tag: "專題實作" },
  { cat: "proj", pic: "nfc", title: "NFC 貼片怎麼設定", desc: "用手機把網址寫進 NFC 貼片，一靠就打開 LINE 官方帳號、作品網站或表單：Android／iPhone 的 NFC Tools 步驟、測試與上鎖、iPhone 捷徑，附推薦影片。", url: "nfc/index.html", date: "2026-12-15", tag: "互動教材" },
  { cat: "proj", pic: "site", icon: "pics/canva.png", title: "小小貼片，大大創意！迷你物聯網 × 互動專題", desc: "Canva 簡報：不用花大錢也能做出實用的作品，學會找問題、選工具、算成本、做出第一版。", url: "https://canva.link/nehmxqs4xiuk5o2", frame: false, date: "2026-12-08", tag: "專題實作" },
  { cat: "proj", pic: "robot", title: "AI 生活解題設計師", desc: "四人一組，用 Canva 跟著四個階段完成提案簡報。", url: "mdproject.html", date: "2026-03-01", tag: "專題實作" },
  { cat: "proj", pic: "survey", title: "問卷研究所", desc: "高中專題闖關自學：12 個問卷研究任務。", url: "query.html", date: "2026-03-01", tag: "研究方法" },
  { cat: "proj", pic: "detective", title: "AEIOU 空間偵探", desc: "圖書館大搜查！用 AEIOU 觀察空間。", url: "game1.html", date: "2026-03-01", tag: "觀察練習" },
  { cat: "proj", pic: "sortbox", title: "AEIOU 圖書館分類挑戰", desc: "AEIOU Library Challenge 分類闖關。", url: "game2.html", date: "2026-03-01", tag: "觀察練習" },

  // ---- 其他（要輸入密碼才看得到）----
  { cat: "misc", pic: "keydt", title: "數概第4-5-10章學習單（講解版）", sub: "數概", subFirst: 1, desc: "上課投影講解用：紅字答案先遮住，按一下打開、再按一下遮回去；也可以按空白鍵一個一個打開，或整個大題一起打開。", url: "https://iamfefe.kulimi.tw/review-key/dt.html", frame: false, date: "2026-12-31", tag: "講解" },
  { cat: "misc", pic: "keyda", title: "數應第8-9-10章總複習（講解版）", sub: "數應", subFirst: 1, desc: "上課投影講解用：學習單和 50 題模擬考卷，答案先遮住，按一下打開；選擇題按一下會同時出現答案和解析，也可以按空白鍵一個一個打開。", url: "https://iamfefe.kulimi.tw/review-key/da.html", frame: false, date: "2026-12-31", tag: "講解" },
  { cat: "misc", pic: "importq", title: "題庫匯入（Excel）", sub: "數概＋數應", desc: "請 ChatGPT、Gemini 等 AI 照格式出題做成 Excel，上傳檢查後直接加進速記卡、數應花園、寶藏島和班級搶答；加錯了可以收回。", url: "https://iamfefe.kulimi.tw/import-admin/", date: "2027-01-02", tag: "出題" },
  { cat: "misc", pic: "seats", title: "各組座位表", sub: "班級經營", desc: "資一3、商一3、資二1、國二2 依段考成績分組的座位表：講桌在下方、組長在最後面、第 1 組靠右；可單班列印，或四班一起印（每班一張 A4）。", url: "https://iamfefe.kulimi.tw/learn-admin/seating", date: "2026-12-14", tag: "座位表" },
  { cat: "misc", pic: "site", icon: "pics/fisp.png", title: "旗立速登（老師版）", sub: "數概＋數應", subFirst: 2, desc: "旗立教學快易雲（QE）老師登入：帳號密碼自動代入，按登入就能進去管理線上考試、看學生成績、找教學資源。", url: "https://iamfefe.kulimi.tw/fisp-teacher/", frame: false, date: "2026-12-15", tag: "線上測驗" },
  { cat: "misc", pic: "buzzer", title: "班級搶答（老師大螢幕）", sub: "數概＋數應", desc: "像 Kahoot 的分組搶答：選班級、章節、題數開房間，學生在自己電腦作答，大螢幕只顯示各組作答進度，時間到一起揭曉；全組答對率換金幣、全對開寶箱、有道具商店，結束存進寶箱金庫並列出個人成績。", url: "https://iamfefe.kulimi.tw/learn-admin/live", frame: false, date: "2026-12-14", tag: "課堂遊戲" },
  { cat: "misc", pic: "trophy", title: "寶箱金庫排行", sub: "數概＋數應", desc: "寶箱大冒險分組對抗的各組累積金幣（資一3、商一3、資二1、國二2），每場比賽的紀錄可以刪除復原，也能手動加減（兌換獎勵、表現加分）。", url: "https://iamfefe.kulimi.tw/learn-admin/vault", date: "2026-12-14", tag: "儀表板" },
  { cat: "misc", pic: "abcd", title: "寶箱大冒險舉牌 ABCD", sub: "數概＋數應", desc: "寶箱大冒險各組答題用的舉牌：第 1～5 組，每組 A、B、C、D 各一張，共 20 張 A4，大字、顏色和遊戲答案按鈕一樣。", url: "https://iamfefe.kulimi.tw/teach-files/", frame: false, date: "2026-12-14", tag: "上課用品" },
  { cat: "misc", pic: "book", title: "課本電子書", sub: "數概＋數應＋資訊科技", subFirst: true, desc: "數概、數應、資訊科技課本電子書，直接在網站上翻書上課；螢光筆、畫筆、文字畫記會自動存回 PDF，下次打開還在。", url: "https://iamfefe.kulimi.tw/books/", frame: false, date: "2026-12-11", tag: "電子書" },
  { cat: "misc", pic: "keys", title: "打字成績儀表板", sub: "打字", desc: "看學生回家練習送來的打字成績（每人次數、中英文最佳、每一次的輸入內容），還有教室考試成績與考試試卷設定，可匯出 Excel。", url: "https://iamfefe.kulimi.tw/typing-admin/", date: "2026-12-11", tag: "儀表板" },
  { cat: "misc", pic: "battle", title: "數應花園：分組對抗", sub: "數應", desc: "第八、九、十章複習的上課投影版：先選章節，2～6 組搶答，答對的組開種子包種花，有蜜蜂採花、交換花圃、蟲蟲來搗蛋，花圃總分最高的組獲勝。", url: "https://iamfefe.kulimi.tw/garden/battle.html", frame: false, date: "2026-12-13", tag: "課堂遊戲" },
  { cat: "misc", pic: "island", title: "寶藏島儀表板", sub: "數概", desc: "看資一三、商一三每位學生的寶藏島：今天和累積答對幾題、正確率、金幣、螃蟹、航海考驗最佳成績、誰挖到王冠和三叉戟，還有全班最常答錯的題目。", url: "https://iamfefe.kulimi.tw/island-admin/", frame: false, date: "2026-12-21", tag: "儀表板" },
  { cat: "misc", pic: "sunflower", title: "數應花園儀表板", sub: "數應", desc: "看資二一、國二二每位學生的花園：今天和累積答對幾題、正確率、花幣、雜草、模擬考最佳成績，還有全班最常答錯的題目。", url: "https://iamfefe.kulimi.tw/garden-admin/", date: "2026-12-13", tag: "儀表板" },
  { cat: "misc", pic: "calc", id: "第十章園遊會算帳：老師答案版", title: "數應第十章實作：園遊會算帳（老師答案版）", sub: "數應", desc: "數應第十章 Excel 公式與函數練習的完整答案檔（21 個任務都已完成、沒有鎖定，可以看檢查公式），需密碼才能下載。", url: "https://iamfefe.kulimi.tw/ch10-teacher/", frame: false, date: "2026-12-18", tag: "教師解答" },
  { cat: "misc", pic: "drink", id: "第九章園遊會飲料攤：老師答案版", title: "數應第九章實作：園遊會飲料攤（老師答案版）", sub: "數應", desc: "數應第九章 Excel 練習的完整答案檔（12 個任務都已完成，另附學生拿到的原樣），需密碼才能下載。", url: "https://iamfefe.kulimi.tw/ch9-teacher/", frame: false, date: "2026-12-13", tag: "教師解答" },
  { cat: "misc", pic: "map", id: "第八章校園尋寶：老師答案版", title: "數應第八章實作：校園尋寶（老師答案版）", sub: "數應", desc: "數應第八章 PowerPoint 闖關簡報的完整答案檔（含隱藏的任務頁與三組自訂放映），需密碼才能下載。", url: "https://iamfefe.kulimi.tw/ch8-teacher/", frame: false, date: "2026-12-07", tag: "教師解答" },
  { cat: "misc", pic: "lock", title: "學生密碼重設", id: "二年級學生密碼重設", sub: "班級經營", desc: "我上的每個班級（資二1、國二2、資一3、商一3、多一1、網頁組）分班列出，學生忘記密碼時按「重設」改回學號，學生再登入設新密碼。", url: "https://iamfefe.kulimi.tw/learn-admin/pw", date: "2026-12-15", tag: "帳號" },
  { cat: "misc", pic: "screenrec", title: "螢幕錄影", sub: "班級經營", desc: "錄操作電腦的畫面，錄完選分類就變成圖卡；同一堂課可以分好幾段，也在這裡換段落順序、改名、下載和刪除。", url: "https://iamfefe.kulimi.tw/record/", frame: false, date: "2027-01-01", tag: "錄影" },
  { cat: "misc", pic: "chat", title: "課程討論區", sub: "班級經營", desc: "替每個課程分類、每個班開橫向話題的討論區；可以開放留言、只能看或隱藏，也能看誰還沒留言。", url: "https://iamfefe.kulimi.tw/forum-admin/", date: "2026-12-31", tag: "討論區" },
  { cat: "misc", pic: "board", title: "白板牆", sub: "班級經營", desc: "替每個課程分類、每個班開多場景的共用白板：畫筆、便條紙、形狀、連線、圖片、貼圖和 17 種範本，大家同時編輯；也能看誰還沒動手。", url: "https://iamfefe.kulimi.tw/wall-admin/", date: "2027-01-01", tag: "討論區" },
  { cat: "misc", pic: "medal", title: "網頁選手名單", sub: "班級經營", desc: "用學號加入或移除可以進「網頁選手集訓」的同學，輸入學號會先顯示是哪一位，移除後馬上不能再進去。", url: "https://iamfefe.kulimi.tw/webteam-admin/", date: "2026-12-30", tag: "帳號" },
  { cat: "misc", pic: "chart", title: "網站瀏覽統計", sub: "班級經營", desc: "後端儀表板：每日瀏覽、教材點擊、訪客從哪裡來、什麼時候在看。", url: "https://iamfefe.kulimi.tw/", date: "2026-12-06", tag: "儀表板" },
  { cat: "misc", pic: "steps", title: "數概闖關進度", sub: "數概", desc: "老師儀表板（第 4、5 章可切換）：即時看每位學生闖到第幾關、答題狀況和筆記，可退回重寫、重設密碼。", url: "https://iamfefe.kulimi.tw/learn-admin/", date: "2026-12-06", tag: "儀表板" },
  { cat: "misc", pic: "clapper", title: "分鏡表總覽（資二一）", sub: "多媒體", desc: "每位資二一同學的節電影片分鏡表：作品名稱、鏡數、總秒數、最後儲存時間，點開看正式版並下載。", url: "https://iamfefe.kulimi.tw/storyboard-admin/", date: "2026-12-14", tag: "儀表板" },
  { cat: "misc", pic: "timer", title: "課堂反思摘要（最近 30 分鐘）", sub: "班級經營", desc: "上課當下看最近 30 分鐘（可切 1 小時、今天）學生填的課前期待和課後 3-2-1：心情、想得到什麼、常出現的詞、每個人的句子和問題；建議箱照時間流水全部列出，30 秒自動更新。", url: "https://iamfefe.kulimi.tw/reflect-admin/now/", date: "2026-12-14", tag: "儀表板" },
  { cat: "misc", pic: "heart", title: "學習反思儀表板", sub: "班級經營", desc: "學生最期待的課程排行（可依期待程度、類型、達成率排序）、今天誰沒填、3-2-1、學生問題、建議箱與學生出的題目，可下載 Excel。", url: "https://iamfefe.kulimi.tw/reflect-admin/", date: "2026-12-09", tag: "儀表板" },
  { cat: "misc", pic: "site", icon: "vocab/icon-192.png?v=1", title: "單字本：查字・單字卡・每日 10 字", sub: "個人", desc: "輸入中文自動查英文、輸入英文查中文（英文句子會順便檢查文法、拼字並給修正建議），按「查詢」的字存成單字卡可以翻卡複習；以背完 20,000 字為目標，有總進度條、每天背了幾個字的進度紀錄與預計完成日；每天出 10 個沒出過的新字，背過的字隔 1 天、3 天、1 週、1 個月各再複習一次，都答對才算熟記；選擇題隨機考英翻中或中翻英，答錯的字另外記在單字卡的錯題區，答對一次後一星期、一個月各再考一次，兩次都對才移除。資料存在自己的瀏覽器。", url: "vocab/", date: "2026-12-14", tag: "小工具" },
  { cat: "misc", pic: "site", icon: "https://iamfefe.github.io/ccalendar/icon-192.png?v=2", title: "快記行事曆", sub: "個人", desc: "打一句「12/5 15:00 看牙醫」就記好行程，資料存在自己的瀏覽器。", url: "https://iamfefe.github.io/ccalendar/", date: "2026-11-25", tag: "小工具" },
  { cat: "misc", pic: "note", title: "教學網站開發記錄", sub: "個人", desc: "教學網站和 k-server 後端每次的重點製作與修改歷程，依日期排、可搜尋。原稿在本機「教學網站開發記錄」資料夾。", url: "https://iamfefe.kulimi.tw/devlog/", frame: false, date: "2026-12-16", tag: "記錄" },
  { cat: "misc", pic: "cactus", title: "德州日光 · 2026 旅行手記", sub: "個人", desc: "從奧斯汀到休士頓，德州旅行與進修生活的互動影像手記。", url: "https://iamfefe.kulimi.tw/texas/", frame: false, date: "2026-10-24", tag: "手記" }
];
