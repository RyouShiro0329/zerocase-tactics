# UPDATE AUDIT — v5.3.218 人類協同／埋伏 AI

- 基準：ZeroCase_v5.3.217；389 files / 88 JS / 56 standalone modules。
- 修正實戰問題：槍手不再為理想距離貼到玩家面前才射擊；有射程與 LOS 時直接攻擊。
- 取消低血量一路後退；保留換彈安全位置判斷。
- 槍手新增有限深度位置搜尋與交叉火力評分；無射界時可往掩體、高處、不同射角移動。
- 近戰人類在有槍手隊友時會尋找無 LOS 的轉角／遮蔽物後伏擊位並等待玩家靠近；無槍手隊友時仍正常追擊。
- 不改人類／感染體 HP、傷害、命中、武器與存檔 schema；感染體完全不消費 human tactics。
- 功能修改：`js/enemies/enemy-registry.js`、`js/combat/cinematic-camera.js`；同步 Registry/runtime/standalone/version docs/tests。
- 未實測：Android content://、手機觸控、完整實機多人類協同／伏擊手感。
- 完成後：394 files / 89 JS / 56 standalone modules；既有檔案刪除 0。
