# 瞄準與左輪修正實作計畫
> 執行方式：本次依使用者指示直接實作，使用 executing-plans 流程。

目標：修正剩1AP瞄準及Model500射擊例外，左輪允許直接射擊，狙擊槍保持，顯示完整透明圓形十字圖示。
架構：Runtime維持瞄準owner與AP／Status成本消費；Weapon Registry維持requiresAim資料owner；Cinematic維持正式攻擊owner；Status維持圖示映射。只接原public API，不新增事件或持久欄位。
技術：既有JavaScript、Node VM回歸、透明SVG、external-http；無額外套件。
規格：本次使用者三張截圖與修正指示；DEVELOPMENT_RULES.md、CURRENT_HANDOFF.md與ARCHITECTURE.md。

全域限制：5.9.9／Build430唯一母檔，完整SHA與545baseline通過才改；+5百分點與持續瞄準保持；狙擊槍requiresAim保持；82模組／71CSS／schema17不變；舊素材保留原bytes；57既有／18新增白名單。
審查重點：0AP已瞄準重按不得錯誤；手傷2AP不可降為1；左輪已／未瞄準正式consumer均有傷害與單次彈藥扣除；狙擊槍仍拒絕未瞄準；20／38／42px圖示四臂與圓環完整且透明。

- [x] 先以同一新測試於唯讀母檔取得7項失敗及2項保護通過，包含左輪firearm未定義。
- [x] Runtime.playerAim先處理已瞄準，再只核對真正cost，不預留射擊AP；執行新測試。
- [x] Registry.sw_model500.requiresAim=false；移除runtime／Cinematic左輪專用強制aim；定義Cinematic當前firearm；執行已／未aim攻擊、穿透及狙擊槍保護回歸。
- [x] 新增assets/status/aim-v5.9.10.svg，以完整圓形十字提供小尺寸線條；Status映射與媒體manifest同步，舊PNG完整保留；測實際三個consumer、Alpha與小尺寸連續性。
- [x] 合法同步v5.3.348左輪requiresAim及剩1AP可aim、v5.9.9圖示consumer路徑，原PNGbyte／Alpha與其他斷言保留。
- [x] 正式同步5.9.10／Build431／Parent5.9.9 Build430，前版四metadata原bytes歸檔，完整白名單差異與全必要回歸、審查通過。
- [ ] 正式packager、最終ZIP全新解壓全驗、保存後重新取回byte／SHA核對與完整驗證，成功才正式交付。

本輪全套檢查捕捉Runtime Health仍要求左輪requiresAim=true；此為正式consumer，與使用者新規則衝突。改為核對false，原API／彈道／SFX及狙擊槍檢查保持，不改測試。既有57白名單已包含Runtime Health。追加獨立審查6組永久流程回歸與1組實際健康檢查。

來源驗證完成：547檢查／227必要命令／318JS語法、21直接回歸、完整SHA與自身、版本／Identity／owner／HTTP／新舊存檔相容全通過。白名單實際57修改18新增、4份metadata原bytes歸檔，1894檔／1892SHA；封裝與保存驗證尚待完成，不預先標通過。
