# 玩家聽覺與迷霧標記定案
本輪唯一母檔 ZeroCase_v5.10.6.zip，176601063 bytes，SHA-256 0344b4ae569b888f7807ba23487fe97112e87db2edee07bbe278d9b2fd920e51，持久識別 libfile_bc8d57a3f17481918ed3909bf8106f96。母檔 Version5.10.6／Build442／Parent5.10.5 Build441。
玩家腳步10格；手槍與MP5 20格、Model500及兩種霰彈25格、FAL28格、Model70 30格。保留曼哈頓格距及原牆格衰減。敵人聽覺、combat.noise、倍率、AI、一般聲音全部保持。
Noise是暫態標記與玩家聽覺唯一owner，Weapon Registry持有玩家槍聲距離；Terrain消費Noise的標記API，在cell直接子層z-index9、格正中央顯示白色？／紅色！、pointer-events:none，不揭露任何格或敵人。
每個聲源只保留最新聽到的位置；同輪多次移動更新位置、槍聲優先。顯示聽見聲音的敵方回合及緊接的玩家操作回合，下一敵方回合清除且不得刷新，隔一輪再聽到才刷新。已看見／揭露永久移除當次標記；冷卻按聲源，不因換格繞過。換圖、退出、讀檔不保存標記，Save schema17不變。
保留既有攻擊提前揭露：攻擊已被正式揭露時沒有紅色標記。裝填／點火／落地／警報文字與距離維持。只移除腳步與槍聲的聽覺敘述。
正式PATCH Version5.10.7／Build443，直接Parent為本輪母檔。原82HTTP模組／71CSS／277媒體／5事件owner／57critical APIs保持；不新增standalone入口。
必要回歸：實际發聲→聽覺邊界／牆衰減→AI原記憶／噪音→迷霧標記DOM→完整輪清除／隔輪刷新→揭露／視野即消失→換圖／讀檔→全部接手必要回歸及版本／SHA／owner／HTTP。Android實機、觸控、喇叭音量及人工遊玩未測試。
