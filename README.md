## 此專案目的

用於驗證 在 react + vite + react router dom + tanstack query 並且是 hash router 情況的專案下
嘗試透過網址逐步遷移至 new TechStack 即 TanStack 全家桶

#### 第一步

模擬既有專案 router

#### 第二步於 src 下多出一個新的 folder 表示於未來專案預計的 src

## 結論

1. 因為是透過 hash history, 導致無法觸發 App.tsx re-render, 需透過 window 的 hashchange 事件 來觸發 re-render
   1. 不能直接觸發 re-render 包含
