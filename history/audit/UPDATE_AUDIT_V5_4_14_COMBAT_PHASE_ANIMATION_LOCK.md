# ZeroCase v5.4.14 更新稽核

- 基準：ZeroCase_v5.4.13.zip / Build 385 / SHA-256 c630d11be2013d38c3fddfbc0fea1aa58508b2de6e3d87bdee846b163fa5f487 / 186,214,867 bytes。
- 使用者實機錄影：攻擊或受擊完成前，鏡頭／下一階段已開始切換，造成仍在播放的角色頭頂浮字與角色視覺位置分離。
- 修正：共用 combat float owner 維護最晚動畫完成 deadline；cinematic 玩家攻擊在進入免費位移／清場／扣 AP／敵方回合前等待 settle；敵方一般攻擊與砲擊在下一 action／敵人／玩家回合前等待 settle。
- 保留：玩家與敵人角色頭頂 anchor、玩家 1800ms／1.55em、敵人 1100ms／1.35em、顏色、複數浮字、傷害／回血、AP、AI、武器、技能與 save schema 14 均不變。
- 新增 `scripts/test-v5.4.14-combat-phase-animation-lock.js`，鎖定等待入口、玩家 phase gate、敵人 attack／artillery gate 與既有浮字視覺契約。
- Android `content://`、手機實際鏡頭與完整動畫節奏：未測試，需使用者實機驗收。

- 封裝前驗證：180/180 接手必要 Node 命令通過；270 個 JS 語法、runtime owner 5/53、81 standalone、版本一致性與完整 SHA 通過。
