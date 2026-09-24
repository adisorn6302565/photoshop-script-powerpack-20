# KANAO Photoshop PowerPack 50

[![Syntax check](https://github.com/adisorn6302565/KANAO-Photoshop-PowerPack/actions/workflows/check.yml/badge.svg)](https://github.com/adisorn6302565/KANAO-Photoshop-PowerPack/actions/workflows/check.yml)
![Photoshop](https://img.shields.io/badge/Photoshop-CC%202018%2B-31A8FF)
![ExtendScript](https://img.shields.io/badge/ExtendScript-ES3-lightgrey)
![License](https://img.shields.io/badge/license-MIT-green)

ชุดสคริปต์ ExtendScript (`.jsx`) สำหรับ Adobe Photoshop **50 ตัว** ช่วยลดงานซ้ำในงานออกแบบ รีทัช จัดเลย์เอาต์ และส่งออกไฟล์

> **v2.0** — เขียนสคริปต์ `01`–`30` ใหม่ทั้งหมด: อ่านง่าย, กด **Ctrl+Z ครั้งเดียวย้อนได้ทั้งสคริปต์**, ไม่เขียนทับไฟล์เดิม, และเปลี่ยนสคริปต์ที่เคยเป็นแค่ "placeholder" ให้ทำงานจริง ดู [มีอะไรใหม่ใน v2](#มีอะไรใหม่ใน-v2)

---

## สารบัญ

- [เริ่มใช้งานใน 1 นาที](#เริ่มใช้งานใน-1-นาที)
- [สถาปัตยกรรม](#สถาปัตยกรรม)
- [ลำดับการทำงานของสคริปต์](#ลำดับการทำงานของสคริปต์)
- [เลือกสคริปต์ให้ตรงงาน](#เลือกสคริปต์ให้ตรงงาน)
- [รายการสคริปต์ทั้งหมด](#รายการสคริปต์ทั้งหมด)
- [Workflow ตัวอย่าง](#workflow-ตัวอย่าง)
- [การติดตั้ง](#การติดตั้ง)
- [เขียนสคริปต์ใหม่ด้วย `lib/common.jsxinc`](#เขียนสคริปต์ใหม่ด้วย-libcommonjsxinc)
- [Troubleshooting](#troubleshooting)

---

## เริ่มใช้งานใน 1 นาที

1. ดาวน์โหลด **`KANAO-Photoshop-PowerPack-vX.Y.Z.zip`** จากหน้า [**Releases**](../../releases/latest) แล้วแตกไฟล์
2. ปิด Photoshop → ดับเบิลคลิก **`install.bat`** → กด **Yes** ที่หน้าต่าง UAC
3. เปิด Photoshop → เมนู **File › Scripts › `KANAO PowerPack - …`** จะมีสคริปต์ครบ 50 ตัว
4. ถ้าผลไม่ถูกใจ กด **Ctrl+Z** ครั้งเดียวก็ย้อนกลับทั้งหมด

ถอนการติดตั้ง: ดับเบิลคลิก **`uninstall.bat`**

```mermaid
flowchart LR
    Z[ZIP จาก Releases] --> B[install.bat]
    B -->|UAC| P[install.ps1]
    P -->|หา Photoshop ทุกเวอร์ชัน| S["Presets\Scripts\<br/>KANAO PowerPack - *.jsx (50 ไฟล์)"]
    P --> L["Presets\lib\<br/>common.jsxinc"]
    S -. "#include ../lib" .-> L
    S --> M[File › Scripts เมนู]
```

---

## สถาปัตยกรรม

สคริปต์ `01`–`30` ใช้ไลบรารีกลาง `lib/common.jsxinc` ผ่าน `#include` ส่วนสคริปต์ชื่อ (เช่น `ContactSheet`) เป็นไฟล์เดี่ยว ไม่พึ่งไฟล์อื่น

```mermaid
flowchart LR
    subgraph Repo["KANAO-Photoshop-PowerPack/"]
        direction TB
        LIB["lib/common.jsxinc<br/><i>PP.* helpers</i>"]
        N["01_… – 30_…<br/>30 numbered scripts"]
        W["AutoColorCorrection … TypographyScatter<br/>20 standalone scripts"]
        T["tools/check-syntax.js"]
    end
    N -- "#include" --> LIB
    N --> PS[("Adobe Photoshop<br/>DOM + Action Manager")]
    W --> PS
    T -. "CI: GitHub Actions" .-> N
    T -.-> W
    T -.-> LIB
```

### Helper หลักใน `PP`

```mermaid
classDiagram
    class PP {
        +run(title, fn, opts)
        +requireDoc() Document
        +form(title, fields) Object|null
        +num(text, label, min, max) Number
        +pickColor(hex) SolidColor|null
        +outputFolder(doc) Folder
        +uniqueFile(folder, name, ext) File
        +safeName(name) String
        +withCopy(doc, fn)
        +allLayers(container) Layer[]
        +pngOptions() / jpgOptions(q)
        +exec(stringID, desc)
        +cancel()
    }
```

| Helper | ทำอะไร |
|---|---|
| `PP.run` | ตั้งหน่วยเป็น px ชั่วคราว, รวมทุกขั้นเป็น **History step เดียว** (`suspendHistory`), แสดง error เป็น alert, คืนค่าตั้งค่าเดิมเสมอ |
| `PP.withCopy` | ทำงานบนสำเนาเอกสาร แล้ว **ปิดสำเนาให้เสมอ** แม้เกิด error — ต้นฉบับไม่ถูกแตะ |
| `PP.uniqueFile` | ถ้ามีไฟล์ชื่อเดิมแล้ว จะเป็น `name_2.png`, `name_3.png` … **ไม่เขียนทับ** |
| `PP.outputFolder` | ใช้โฟลเดอร์เดียวกับ PSD; ถ้ายังไม่เคย save จะถามโฟลเดอร์ |
| `PP.form` | dialog กรอกค่าหลายช่อง พร้อมปุ่ม OK/Cancel |

---

## ลำดับการทำงานของสคริปต์

ทุกสคริปต์ในชุด `01`–`30` ทำงานตามลำดับเดียวกัน:

```mermaid
sequenceDiagram
    actor U as ผู้ใช้
    participant S as script.jsx
    participant PP as lib/common.jsxinc
    participant PS as Photoshop

    U->>PS: File › Scripts › Browse… เลือก .jsx
    PS->>S: รันสคริปต์
    S->>PP: PP.run('ชื่อ', fn)
    PP->>PS: เก็บ rulerUnits / displayDialogs เดิม → ตั้งเป็น px
    PP->>PS: doc.suspendHistory('ชื่อ', …)
    activate PS
    PP->>S: fn()
    S->>PP: PP.requireDoc()
    alt ไม่มีเอกสารเปิด
        PP-->>U: ⚠ Please open a document first.
    else มีเอกสาร
        S->>U: PP.form(...) รับค่า
        alt กด Cancel
            U-->>S: null → PP.cancel() (หยุดเงียบ ๆ)
        else กด OK
            S->>PS: แก้เลเยอร์ / สร้างสำเนา / ส่งออก
        end
    end
    deactivate PS
    PP->>PS: คืนค่าตั้งค่าเดิม (finally)
    PS-->>U: History มี 1 รายการ → Ctrl+Z ย้อนได้ทันที
```

### Export pipeline (สคริปต์ 16, 17, 19, 20)

ส่งออกผ่าน **สำเนาชั่วคราว** เสมอ เอกสารที่เปิดอยู่จึงไม่ถูก flatten, แปลงสี หรือ crop

```mermaid
flowchart LR
    A[เอกสารต้นฉบับ] -->|PP.withCopy| B[สำเนาชั่วคราว]
    B --> C{ประเภท}
    C -->|JPEG| D[flatten → 8-bit → RGB → sRGB]
    C -->|PNG layers| E[ซ่อนเลเยอร์อื่น → trim]
    C -->|Groups/Artboards| F[ซ่อนกลุ่มอื่น → crop ตาม bounds]
    D & E & F --> G[PP.uniqueFile<br/>กันชื่อซ้ำ]
    G --> H[(ไฟล์ปลายทาง)]
    B -. "finally: close without saving" .-> X((ปิดสำเนา))
```

---

## เลือกสคริปต์ให้ตรงงาน

```mermaid
flowchart TD
    Start([อยากทำอะไร?]) --> Q1{ส่งออกไฟล์?}
    Q1 -->|ใช่| Q2{กี่ไฟล์?}
    Q2 -->|ไฟล์เดียว| E1["16 ExportJPG<br/>17 ExportPNGTransparent<br/>18 ExportTIFF"]
    Q2 -->|แยกตามเลเยอร์/กลุ่ม| E2["19 BatchExportLayersPNG<br/>20 BatchExportArtboards<br/>LayerToIndividualPSD"]
    Q2 -->|หลายขนาด| E3["ExportBySize<br/>SocialMediaResizer"]
    Q1 -->|ไม่| Q3{จัดการเลเยอร์?}
    Q3 -->|ใช่| L1["01 Duplicate · 09 Group · 13 Rename<br/>14 RemoveEmptyGroups · 15 Sort<br/>SmartBatchRename · CleanUpPSD"]
    Q3 -->|ไม่| Q4{รีทัช / เอฟเฟกต์?}
    Q4 -->|รีทัช| R1["FrequencySeparation<br/>LuminosityMask<br/>SelectiveSharpener"]
    Q4 -->|เอฟเฟกต์| R2["23 ColorOverlay · 24 Vignette<br/>25 GradientMap · 26 Border<br/>27 DropShadow · RandomGlitch"]
    Q4 -->|เลย์เอาต์| R3["06 CanvasCenter · 28 Guides<br/>GridLayoutMaker · ContactSheet"]
    Q4 -->|เก็บงาน| R4["30 BackupDocument<br/>AutoSaveIncremental<br/>21 DocumentInfo"]
```

---

## รายการสคริปต์ทั้งหมด

สัญลักษณ์: ↩️ = ย้อนได้ด้วย Ctrl+Z ครั้งเดียว · 🛡️ = ไม่แก้เอกสารที่เปิดอยู่ · 💬 = มี dialog ให้กรอกค่า

### 1) Document & Layer Utilities (01–10)

| # | สคริปต์ | หน้าที่ | |
|---|---|---|---|
| 01 | `DuplicateActiveLayer` | ทำสำเนาเลเยอร์/กลุ่มที่เลือก วางไว้เหนือต้นฉบับ | ↩️ |
| 02 | `MergeVisibleCopy` | **Stamp Visible** — รวมทุกเลเยอร์ที่มองเห็นเป็นเลเยอร์ใหม่ (Ctrl+Alt+Shift+E) ต้นฉบับอยู่ครบ | ↩️ |
| 03 | `FlattenCopy` | สร้างเอกสารใหม่ที่ flatten แล้ว | 🛡️ |
| 04 | `ConvertToSRGB` | แปลงเป็น sRGB (Relative Colorimetric + BPC) | ↩️ |
| 05 | `SetDPI` | เปลี่ยน ppi โดย **ไม่** resample | ↩️ 💬 |
| 06 | `CanvasCenter` | จัดเลเยอร์ที่เลือกไว้กลาง canvas | ↩️ |
| 07 | `TrimTransparent` | ตัดขอบโปร่งใสทั้ง 4 ด้าน | ↩️ |
| 08 | `AddWatermarkText` | ลายน้ำ text: ขนาด % ของภาพ, opacity, มุม TL/TR/BL/BR/C | ↩️ 💬 |
| 09 | `AddLayerGroup` | จัดเลเยอร์ที่เลือกเข้ากลุ่มใหม่พร้อมตั้งชื่อ | ↩️ 💬 |
| 10 | `ToggleLayerVisibility` | เปิด/ปิดการมองเห็นเลเยอร์ | ↩️ |

### 2) Layer Management (11–15, 21)

| # | สคริปต์ | หน้าที่ | |
|---|---|---|---|
| 11 | `SelectAllLayers` | เลือกทุกเลเยอร์ (Alt+Ctrl+A) | |
| 12 | `DeselectAllLayers` | ยกเลิกการเลือกเลเยอร์ | |
| 13 | `RenameSelectedLayer` | เปลี่ยนชื่อ + prefix/suffix | ↩️ 💬 |
| 14 | `RemoveEmptyGroups` | ลบกลุ่มว่างแบบ recursive | ↩️ |
| 15 | `SortTopLayers` | เรียงเลเยอร์บนสุด A–Z แบบ natural (`Layer 2` ก่อน `Layer 10`) | ↩️ |
| 21 | `DocumentInfo` | ขนาด px/MP, ppi, ขนาดพิมพ์ (cm), โหมดสี, bit depth, profile, จำนวนเลเยอร์ | 🛡️ |

### 3) Export & Production (16–20, 22, 30)

| # | สคริปต์ | หน้าที่ | |
|---|---|---|---|
| 16 | `ExportJPG` | JPEG คุณภาพ 0–12 แปลง sRGB/8-bit อัตโนมัติ | 🛡️ 💬 |
| 17 | `ExportPNGTransparent` | PNG โปร่งใส | 🛡️ |
| 18 | `ExportTIFF` | TIFF LZW แบบเก็บเลเยอร์ | 🛡️ |
| 19 | `BatchExportLayersPNG` | PNG ต่อเลเยอร์บนสุด (ข้ามเลเยอร์ที่ซ่อน) เลือก trim ได้ | 🛡️ 💬 |
| 20 | `BatchExportArtboards` | PNG ต่อกลุ่ม/artboard ครอปตามขอบเนื้อหา | 🛡️ |
| 22 | `ContactSheetLayers` | สร้าง contact sheet จากเลเยอร์ จัดกริด + ป้ายชื่อ | 🛡️ 💬 |
| 30 | `BackupDocument` | บันทึก PSD พร้อม timestamp ลง `_backup/` | 🛡️ |

### 4) Creative Helpers (23–29)

| # | สคริปต์ | หน้าที่ | |
|---|---|---|---|
| 23 | `ColorOverlay` | Solid Color fill layer (แก้สีได้ภายหลัง) + color picker | ↩️ 💬 |
| 24 | `Vignette` | vignette จริงแบบ feather ปรับความเข้ม/ความนุ่มได้ | ↩️ 💬 |
| 25 | `GradientMap` | Gradient Map adjustment layer จริง (ขาว-ดำ หรือเลือก 2 สี) | ↩️ 💬 |
| 26 | `AddBorder` | กรอบสีทึบ N px บนเลเยอร์แยก | ↩️ 💬 |
| 27 | `DropShadow` | ใส่ Drop Shadow layer style (แก้ต่อได้) | ↩️ 💬 |
| 28 | `CutoutGuide` | ไกด์กึ่งกลาง + safe-area margin (%) | ↩️ 💬 |
| 29 | `NumberedMarkers` | ตัวเลข marker 1–99 ในกลุ่ม `Markers` ขึ้นบรรทัดใหม่อัตโนมัติ | ↩️ 💬 |

### 5) Workflow Scripts (ไฟล์เดี่ยว)

| โฟลเดอร์ | หน้าที่ | ผลลัพธ์ |
|---|---|---|
| `AutoColorCorrection` | Auto Tone/Contrast/Color | แก้สีภาพที่เปิดอยู่หรือชุดไฟล์ |
| `AutoLogoPlacer` | วางโลโก้ตามมุมและระยะขอบ | เลเยอร์โลโก้จัดตำแหน่ง |
| `AutoSaveIncremental` | บันทึกเวอร์ชันถัดไป | `ชื่อไฟล์_v1.psd`, `_v2.psd` … |
| `CleanUpPSD` | เก็บเลเยอร์ที่ไม่ใช้ | PSD เป็นระเบียบขึ้น |
| `ColorPaletteSwatch` | สร้างชุดสีจากภาพ | กลุ่ม swatch บนเอกสาร |
| `ContactSheet` | เรียงภาพจากโฟลเดอร์ | contact sheet ตรวจงาน |
| `DynamicTextLoader` | สร้างเอกสารจากรายการข้อความ | PSD แยกตามบรรทัด |
| `ExportBySize` | ส่งออก 100/50/25% | PNG หลายขนาดข้างไฟล์ต้นฉบับ |
| `FrequencySeparation` | แยกสีผิว/texture | กลุ่มเลเยอร์รีทัช |
| `GridLayoutMaker` | guides แบบตาราง | ไกด์ตามคอลัมน์/แถว |
| `LayerToIndividualPSD` | แยกเลเยอร์เป็น PSD | PSD ต่อเลเยอร์ |
| `LuminosityMask` | selection ตามความสว่าง | channel Highlights/Midtones/Shadows |
| `PlaceholderGen` | สร้าง placeholder | กล่องเทาพร้อมขนาด |
| `PolaroidMaker` | กรอบสไตล์โพลารอยด์ | ภาพพร้อมกรอบและเงา |
| `RandomGlitch` | เอฟเฟกต์ glitch | เลเยอร์เอฟเฟกต์ |
| `SelectiveSharpener` | เพิ่มความคมแบบ High Pass | เลเยอร์ sharpen ไม่ทำลายต้นฉบับ |
| `SmartBatchRename` | เปลี่ยนชื่อเลเยอร์เป็นชุด | ชื่อเรียงเลขอัตโนมัติ |
| `SocialMediaResizer` | Post 1080², Story 1080×1920, Facebook 1200×630 | PNG แบบ **cover + crop กลาง** (ไม่ยืดภาพ) |
| `SpriteSheet` | รวมภาพเป็น sprite sheet | เอกสารรวมสำหรับเกม/เว็บ |
| `TypographyScatter` | กระจายตัวอักษร | text layer หลายตำแหน่ง |

---

## Workflow ตัวอย่าง

### ส่งงานลูกค้า

```mermaid
flowchart LR
    A[เปิด PSD] --> B[21 DocumentInfo<br/>เช็คขนาด/สี]
    B --> C[30 BackupDocument]
    C --> D[08 AddWatermarkText]
    D --> E[16 ExportJPG]
    E --> F[AutoSaveIncremental]
```

### ทำคอนเทนต์โซเชียลหลายขนาด

```mermaid
flowchart LR
    A[งานต้นฉบับ] --> B[04 ConvertToSRGB]
    B --> C[28 CutoutGuide<br/>safe area 5%]
    C --> D[จัดตำแหน่งให้อยู่ใน safe area]
    D --> E[SocialMediaResizer]
    E --> F["_Post_1080x1080.png<br/>_Story_1080x1920.png<br/>_Facebook_1200x630.png"]
```

### รีทัชภาพพอร์ตเทรต

```mermaid
flowchart LR
    A[ภาพดิบ] --> B[AutoColorCorrection]
    B --> C[FrequencySeparation]
    C --> D[LuminosityMask]
    D --> E[02 Stamp Visible]
    E --> F[SelectiveSharpener]
    F --> G[24 Vignette]
```

---

## การติดตั้ง

### วิธีที่ 1 — ตัวติดตั้งอัตโนมัติ (Windows, แนะนำ)

1. ดาวน์โหลด ZIP ล่าสุดจาก [Releases](../../releases/latest) แล้วแตกไฟล์
2. ปิด Photoshop
3. ดับเบิลคลิก `install.bat` → กด Yes ที่ UAC
4. เปิด Photoshop → `File › Scripts › KANAO PowerPack - …`

ตัวติดตั้งจะหา Photoshop **ทุกเวอร์ชัน** ใน `Program Files\Adobe` แล้ววาง:

| ไฟล์ | ปลายทาง |
|---|---|
| สคริปต์ 50 ตัว | `…\Adobe Photoshop <รุ่น>\Presets\Scripts\KANAO PowerPack - <ชื่อ>.jsx` |
| ไลบรารีกลาง | `…\Adobe Photoshop <รุ่น>\Presets\lib\common.jsxinc` |

- ถอนการติดตั้ง: `uninstall.bat`
- อัปเดตเวอร์ชัน: รัน `install.bat` จาก ZIP ใหม่ทับได้เลย (ลบของเก่าให้อัตโนมัติ)
- Photoshop ติดตั้งไว้ที่อื่น:

```powershell
powershell -ExecutionPolicy Bypass -File install.ps1 -PresetsPath "D:\Apps\Adobe Photoshop 2025\Presets"
```

### วิธีที่ 2 — Browse (ไม่ต้องติดตั้ง, ใช้ได้ทั้ง Windows/macOS)

`File › Scripts › Browse...` แล้วเลือกไฟล์ `.jsx` จากโฟลเดอร์ที่แตกไว้

> ⚠️ อย่าย้ายไฟล์ `.jsx` ของ `01`–`30` ออกจากโฟลเดอร์เดิม เพราะต้องหา `../lib/common.jsxinc` เจอ ไม่งั้นจะขึ้น `Unable to open file`

### วิธีที่ 3 — ติดตั้งเองบน macOS

```bash
PS="/Applications/Adobe Photoshop 2025/Presets"
mkdir -p "$PS/lib" && cp lib/common.jsxinc "$PS/lib/"
for d in */; do f=$(ls "$d"*.jsx 2>/dev/null | head -1); [ -n "$f" ] && cp "$f" "$PS/Scripts/KANAO PowerPack - ${d%/}.jsx"; done
```

แล้ว restart Photoshop

### สร้าง ZIP สำหรับแจกเอง (build)

push tag แล้ว GitHub Actions จะตรวจ syntax และสร้าง ZIP แนบในหน้า Releases ให้อัตโนมัติ:

```bash
git tag v2.0.0 && git push origin v2.0.0
```

### ผูกคีย์ลัด

`Edit > Keyboard Shortcuts… > Application Menus > File > Scripts` แล้วกำหนดคีย์ให้สคริปต์ที่ใช้บ่อย (ต้องติดตั้งแบบถาวรก่อน)

---

## เขียนสคริปต์ใหม่ด้วย `lib/common.jsxinc`

```javascript
#target photoshop
#include "../lib/common.jsxinc"
// My Script
// อธิบายสั้น ๆ ว่าทำอะไร

app.bringToFront();

PP.run('My Script', function () {
    var doc = PP.requireDoc();
    var r = PP.form('My Script', [{ key: 'size', label: 'Size (px)', value: 100 }]);
    if (!r) PP.cancel();                         // ผู้ใช้กด Cancel
    var size = PP.num(r.size, 'Size', 1, 5000);  // ตรวจช่วงค่า
    // ... ทำงานกับ doc — ทุกอย่างจะเป็น 1 history step
});
```

- ใช้ ES3 เท่านั้น (ไม่มี `let`, `const`, arrow function, `Array.map`)
- สคริปต์ที่ไม่แก้เอกสารปัจจุบัน (export, info) ให้ส่ง `{ history: false }` เป็นพารามิเตอร์ที่ 3
- ก่อน commit รัน `node tools/check-syntax.js` (CI จะรันให้ทุก push)

```text
KANAO-Photoshop-PowerPack/
├── lib/
│   └── common.jsxinc          # helpers ที่ 01–30 ใช้ร่วมกัน
├── 01_DuplicateActiveLayer/ … 30_BackupDocument/
├── AutoColorCorrection/ … TypographyScatter/   # สคริปต์เดี่ยว
├── install.bat / uninstall.bat / install.ps1   # ตัวติดตั้ง
├── tools/check-syntax.js      # ตรวจ syntax ทุกไฟล์
└── .github/workflows/         # check.yml (CI) · release.yml (ZIP)
```

---

## มีอะไรใหม่ใน v2

| เดิม (v1) | ใหม่ (v2) |
|---|---|
| 01–30 เป็นโค้ดบรรทัดเดียว (minified) อ่าน/แก้ยาก | จัดรูปแบบใหม่ มีคอมเมนต์ ใช้ helper ร่วม |
| แต่ละขั้นขึ้น History แยก ต้องกด Undo หลายครั้ง | 1 สคริปต์ = 1 History step |
| `02` ใช้ `mergeVisible` → **รวมเลเยอร์ต้นฉบับทิ้ง** | Stamp Visible ลงเลเยอร์ใหม่ ต้นฉบับอยู่ครบ |
| `11`/`12` ใช้ property `layer.selected` ซึ่งไม่มีใน DOM → ไม่ทำงาน | ใช้ Action Manager `selectAllLayers` / `selectNoLayers` |
| `23`–`27` เป็นแค่ placeholder (เติมสีทึบทั้งภาพ / เปลี่ยนชื่อเลเยอร์) | Solid Color layer, vignette จริง, Gradient Map จริง, กรอบจริง, Drop Shadow style จริง |
| `22` แค่คัดลอกเลเยอร์ซ้อนกัน | จัดกริด ย่อพอดีช่อง พร้อมป้ายชื่อ |
| export เขียนทับไฟล์ชื่อเดิม | `PP.uniqueFile` เติม `_2`, `_3` อัตโนมัติ |
| `16` ส่งออก JPEG จากเอกสาร 16-bit/CMYK ได้สีเพี้ยนหรือ error | แปลงเป็น 8-bit sRGB บนสำเนา |
| `doc.saved` ถูกใช้เช็ค "เคย save หรือยัง" (จริง ๆ คือ "มีการแก้ที่ยังไม่ save หรือไม่") → เอกสารที่แก้ค้างอยู่ถูกปฏิเสธ | เช็คจาก `doc.path` แทน (AutoSaveIncremental, DynamicTextLoader, ExportBySize, LayerToIndividualPSD, SocialMediaResizer) |
| `SocialMediaResizer` ยืดภาพให้ได้สัดส่วน | ขยายแบบ cover แล้ว crop กลาง |
| `AutoSaveIncremental` จาก `x_v3.psd` ได้ `x_v3_v1.psd` | ได้ `x_v4.psd` |
| หน่วย ruler ของผู้ใช้ (cm/in) ทำให้ตำแหน่งเพี้ยน | บังคับ px ระหว่างรัน แล้วคืนค่าเดิม |

---

## Troubleshooting

| อาการ | วิธีแก้ |
|---|---|
| `Unable to open file ../lib/common.jsxinc` | คัดลอกโฟลเดอร์ `lib/` ไปด้วย (ดู [การติดตั้ง](#การติดตั้ง)) |
| `Please open a document first.` | เปิดเอกสารก่อน และปิด modal dialog ที่ค้างอยู่ |
| บันทึกไฟล์ไม่ได้ | เลือกโฟลเดอร์ที่เขียนได้ เช่น Documents; ตรวจว่าไฟล์ปลายทางไม่ได้เปิดค้างในโปรแกรมอื่น |
| Drop Shadow / Gradient Map error | ต้องเลือกเลเยอร์ปกติ (ไม่ใช่ Background) และเอกสารต้องเป็น RGB |
| ฟอนต์/ภาษาไทยในชื่อไฟล์เพี้ยน | ใช้ชื่อเลเยอร์ภาษาอังกฤษสำหรับ batch export |
| ผลลัพธ์ไม่ตรงขนาด | ดู `21_DocumentInfo` ว่าขนาด px และ ppi ถูกต้อง |
| ผลไม่ถูกใจ | กด Ctrl+Z ครั้งเดียว (สคริปต์ที่มี ↩️) |

**รองรับ:** Photoshop CC 2018 ขึ้นไป (Windows/macOS) · ควรทดสอบกับไฟล์สำเนาก่อนใช้ใน production

## License

MIT License — ใช้งาน ดัดแปลง และแจกจ่ายได้
