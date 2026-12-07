# ZeroCase v5.10.7｜玩家聽覺距離與迷霧格內標記
- 唯一母檔 ZeroCase_v5.10.6.zip；176601063 bytes；SHA-256 0344b4ae569b888f7807ba23487fe97112e87db2edee07bbe278d9b2fd920e51。直接 Parent5.10.6 Build442；本版PATCH5.10.7 Build443，發布時間 2026-10-11T05:06:47+08:00。
- 本輪使用者明確指定「只改玩家聽到的腳步距離」「只改玩家聽得範圍」：玩家腳步10格，手槍／MP5 20格，Model500／兩種霰彈25格，FAL28格，Model70 30格。Weapon Registry的playerHearingRange僅供玩家；原combat.noise、Noise strengths、敵人聽覺倍率／記憶／AI及牆格衰減2全部保持。裝填／點火／落地／搏鬥／警報不變。
- Noise原owner持有暫態聲源標記與renderMarkers／playerWeaponNoise API；Terrain在原render12與Visibility snapshot後消費標記，於cell直接子層z-index9中央顯示白色？／紅色！，不攔截操作、不揭露格子、不跟鏡頭。移除腳步與槍聲聽覺文字，其他聲音與正常攻擊紀錄保持。
- 同敵人同輪腳步只留下最新聽到的格子、槍聲優先；敵人發聲輪與緊接玩家操作輪可見，下一敵輪消失且不刷新，隔一輪再聽到才刷新。看見／揭露永久移除當次提示，隱藏後不復活；保留v5.10.6正式攻擊提前揭露。標記／冷卻使用Noise私有WeakMap，不寫S／SW／map／enemy，換圖、退出、讀檔清除；Save schema17／五槽／zcsave相容。
- 82HTTP模組／71CSS／277媒體／5事件owner／57critical APIs及載入順序不變；external-http單一根入口，不新增standalone。完整保留原資產與正常功能，四份前版metadata原bytes依規則歸檔。
- 母檔238必要命令、完整SHA／自身、Identity／版本／ZIP、329JS語法與ZIP逐檔一致性實際通過。白名單、前置SHA、紅綠、差異、完整回歸見docs/hearing-markers-v5.10.7/。新增永久必要回歸node scripts/test-v5.10.7-hearing-markers.js；舊v5.10.5只同步被本需求取代的玩家腳步／文字斷言，AI原槍聲強度與其餘回歸保持。
- Android實機、真實觸控、喇叭音量平衡與完整人工遊玩未測試；本環境無Android裝置，VM／DOM不替代實機。正式packager／最終ZIP新解壓／保存後重取全驗必須通過才交付。

本輪只修改玩家聽覺與迷霧提示；其他現行版本來源／測試僅同步5.10.7版號，資產路徑保持歷史版本。詳細證據見同版docs。

發布前239項必要命令＋SHA／版本發布共242項實際通過、330份非history JS語法通過、27組新專項通過；owner5／critical API57／HTTP82／CSS71／媒體277保持。兩次前置回歸失敗與修正證據完整保留，最終失敗0／略過0。原300份assets與71份CSS逐檔SHA保持，Save schema17／五槽／zcsave及新／舊／缺欄位／異常／載入同步必要回歸通過。
