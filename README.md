# Naviguide — Low-Fi Prototype

HCDE Coursework
Aim to help Imperial College London students find their preferred study seats more conveniently.


# Naviguide - Required Extension
菜单 **Terminal → New Terminal**，下面出现终端面板，输入：

```
npm install
```

按回车。会下载 1-2 分钟，结束后看到 `found 0 vulnerabilities` 就是成功了。

---

## 每次启动

```
npm run dev
```

终端会输出一行 `Local: http://localhost:5173/`，按住 **Ctrl** 点击这个链接，浏览器打开就能看到网页。

按 **Ctrl + C** 在终端里可以停掉服务器。

---

## 当前功能

- A minimalist user interface design
- Five floors, each divided into different zones (Silent / Whisper / Computer / Group)
- Displays real-time occupancy rates (updated every 30 seconds)
- Assigns a High / Medium / Low occupancy label to each zone based on real-time occupancy rates.
  LOW < 40% MED 40–74% HIGH ≥ 75%
- Feature-based seat filtering (window seat, near restroom, power outlet, corner seat, near printer)
- Provide Filter for showing only with available seats

---

# Floor 3 Silent Study Area 标记为 LIVE（对应将来要接的 ESP32 + ToF 硬件）

---

## Positive Feedback from users

- The "Show only zones with available seats" toggle matches her exact mental model — she doesn't care about details, she just wants somewhere to sit. --- Sarah
- The bar visualization (██████░░░░) gives her a fast visual scan without reading numbers. --- Sarah
- The feature filter for "power outlet" matches a real daily friction point for him. -- Andy
- The multi-select feature filter (window + power outlet + corner) precisely matches her workflow. She would likely apply 2–3 features by default every session. -- Elisa

---

## Negative Feedback from users

- The "Available only" filter currently returns zero results when th library is extremely busy. She would interpret the empty state as "system broken" rather than "no zones are relatively empty right now." --- Sarah
- He would expect the ability to reserve a group study room, not just see availability. This implies a feature gap. --Andy
- Lack of spatial awareness: without a floor map or clear navigation guidance, she can't easily determine how to reach locations such as "Floor 03 – Silent Study" from the library entrance. -- Elisa
- 
- 

---

## 后续升级方向（待定）

- [ ] 接入真实 MQTT 数据
- [ ] Hi-fi 版本（颜色 + 真实视觉设计）
- [ ] 替换为 Imperial 真实平面图
- [ ] 做导航系统 把图书馆平面图画出来 提供去指定Zone的路线
- [ ] NFC Tag
