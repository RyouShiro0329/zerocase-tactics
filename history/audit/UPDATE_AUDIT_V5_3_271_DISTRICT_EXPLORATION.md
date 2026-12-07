# ZeroCase v5.3.271 更新稽核

基準：正式 `ZeroCase_v5.3.270.zip`。

本版建立第一個正式城市探索區域「街區」。旅館正式出口既有流程解鎖 `district` 後，世界地圖上的街區可進入，不再顯示為尚未建立。街區包含「街區入口」與「廢棄街廓」兩個持久節點，沿用 Region System 的節點、敵人、迷霧、連接點與重返保存規則，並使用街道型 authored map，不改旅館 authored map。

街區加入兩個固定一次性材料來源：街區入口「翻覆工具箱」首次調查取得金屬零件 ×1；廢棄街廓「廢棄住家」首次調查取得布料 ×1。來源仍由 `ZERO_CASE_MATERIAL_SOURCES` 定義，Region System 只引用 source ID，既有 investigated 狀態阻止重複領取。

本版不解鎖其他城市區域、不加入隨機掉落、敵人材料掉落、製作數值或新存檔欄位；save schema 維持 7。
