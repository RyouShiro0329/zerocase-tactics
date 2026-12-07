# 審查
玩家距離與敵人noise分離，combat.noise／strengths／AI unchanged；正規Visibility不受標記影響；DOM獨立子層高於fog且不攔截按鈕。標記只含當時聲源格，不跟移動或鏡頭。
完整輪區分敵人發聲輪與緊接玩家操作輪，冷卻按敵人防止換格繞過。看見／揭露刪除當次標記，讀檔／退出／換圖清除私有WeakMap，無持久欄位。
舊v5.10.5兩組測試合法同步玩家10格與不寫聽覺文字；原AI12/14/16格、牆衰減、警報、搜索、聲畫及其他數值斷言保留。版本測試只同步current字串，所有資產路徑與bytes保持。
DOM／VM不替代Android實機；實機未測試。

完整回歸發現Model70固定設定片段因插入新欄位而失配，改將playerHearingRange放在combat設定尾端，原正確測試保持不變並通過。兩份老獵人／Model10音效接線斷言依法同步玩家聽覺helper；原音效素材、播放事件與裝填斷言不變。失敗紀錄完整保留於regression.json。
