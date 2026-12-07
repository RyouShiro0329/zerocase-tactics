# 攻擊揭露與聲畫演出實作計畫
> 執行方式：本工作階段由主代理直接依 executing-plans 實作；使用者已指示整理好即開始。
目標：揭露與鏡頭在真正出手前準備好，並完成已定案朝向及音效。
架構：Visibility唯一寫入揭露；Cinematic先prepare再播放；Noise區分物理聽覺及可見演出；Local SFX唯一持有Boss／radio音效與取消生命週期；Runtime共用射擊中心及圖片朝向。
技術：既有JavaScript／HTTP／Node VM／Python封裝。規格：spec.md。
限制：最小白名單變更；schema17；82模組；不改傷害、AI感知或原資產。
審查重點：miss／reload／aim、換圖／死亡、遠端可見與靜音、女性感染者原朝向、Boss多次render及無收件者radio。
- [x] 唯一母檔全新解壓、baseline、SHA快照與白名單。
- [x] 寫實際AI／音效／DOM回歸，原母檔重現失敗。
- [x] Visibility.revealAttacker(map,enemy)及Cinematic.prepareEnemyAttack(e,target)：揭露→render→鏡頭來源→320ms→確認場景→attack。測試未命中／普通與高處／取消／瞄準不揭露。
- [x] SHOOTING_VISUALS.move(actor,from,to)在位置提交前呼叫；muzzle取格中心；測男女感染者、正面圖與上下移動。
- [x] Noise.canPlayAction(slot,intensity)、actionVolume(slot,intensity)由可見或自身、原audible消費；投擲、裝填、腳步及攻擊播放同步，測遠可見／不可見／靜音。
- [x] Audio Cues.opening()與radio(enemy)沿registry播放，兩原確認WAV納入manifest；測新map一次、無Boss、無收件者、同輪去重、換圖取消。
- [x] 完整必要回歸／save／語法、獨立審查、白名單差異、版本441→442／Parent441及SHA。
- [ ] 正式packager、最終ZIP新解壓、保存後取回全部驗證；結果於ZIP外交付回報。
此項以最終ZIP與保存後取回報告的實際執行結果為準；避免為填入事後ZIP雜湊而改寫已驗證ZIP。
