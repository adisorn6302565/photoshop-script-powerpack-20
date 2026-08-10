# Photoshop Script PowerPack 50

ชุดสคริปต์ ExtendScript (`.jsx`) สำหรับ Adobe Photoshop จำนวน 50 ตัว ช่วยลดงานซ้ำในงานออกแบบ รีทัช จัดเลย์เอาต์ และส่งออกไฟล์ สคริปต์ทุกตัวเป็นไฟล์แยก เปิดดู/แก้ค่าได้ง่าย และมีการตรวจสอบว่ามีเอกสารเปิดอยู่ก่อนทำงาน

> เป้าหมายของชุดนี้คือ “ใช้งานได้จริงในงานประจำ” ไม่ใช่เดโมอย่างเดียว แนะนำให้ทดลองกับไฟล์สำเนาก่อน โดยเฉพาะสคริปต์ที่ resize, trim, merge หรือ save ทับเอกสาร

## สิ่งที่มีในชุดนี้

มี 50 สคริปต์ แบ่งเป็น 5 กลุ่ม กลุ่มละ 10 ตัว:

### 1) Workflow เดิมที่ปรับปรุงแล้ว

| โฟลเดอร์ | หน้าที่ | ผลลัพธ์ |
|---|---|---|
| `AutoColorCorrection` | ปรับ Auto Tone/Contrast/Color | แก้สีภาพที่เปิดอยู่หรือชุดไฟล์ตาม dialog |
| `AutoLogoPlacer` | วางโลโก้ตามมุมและระยะขอบ | ได้เลเยอร์โลโก้จัดตำแหน่ง |
| `AutoSaveIncremental` | บันทึกเวอร์ชันถัดไป | `ชื่อไฟล์_v1.psd`, `v2.psd` |
| `CleanUpPSD` | เก็บเลเยอร์ที่ไม่ใช้ | PSD เป็นระเบียบขึ้น |
| `ColorPaletteSwatch` | สร้างชุดสีจากภาพ | กลุ่ม swatch บนเอกสาร |
| `ContactSheet` | เรียงภาพจากโฟลเดอร์ | contact sheet สำหรับตรวจงาน |
| `DynamicTextLoader` | สร้างเอกสารจากรายการข้อความ | PSD แยกตามบรรทัด |
| `ExportBySize` | ส่งออก 100/50/25% | PNG หลายขนาดข้างไฟล์ต้นฉบับ |
| `FrequencySeparation` | แยกสีผิว/texture | กลุ่มเลเยอร์รีทัช |
| `GridLayoutMaker` | สร้าง guides แบบตาราง | แนวไกด์ตามคอลัมน์/แถว |
| `LayerToIndividualPSD` | แยกเลเยอร์เป็น PSD | PSD ต่อเลเยอร์ |
| `LuminosityMask` | สร้าง selection ตามความสว่าง | ใช้ปรับ highlights/midtones/shadows |
| `PlaceholderGen` | สร้าง placeholder | กล่องเทาพร้อมขนาดที่ระบุ |
| `PolaroidMaker` | ทำกรอบภาพสไตล์โพลารอยด์ | ภาพพร้อมกรอบและเงา |
| `RandomGlitch` | สร้างเอฟเฟกต์ glitch | เลเยอร์เอฟเฟกต์สำหรับปรับต่อ |
| `SelectiveSharpener` | เพิ่มความคมเฉพาะจุด | เลเยอร์ sharpen แบบไม่ทำลายต้นฉบับ |
| `SmartBatchRename` | เปลี่ยนชื่อเลเยอร์เป็นชุด | ชื่อเรียงเลขอัตโนมัติ |
| `SocialMediaResizer` | ปรับขนาดงาน social | ไฟล์ตาม preset ที่เลือก |
| `SpriteSheet` | เรียงภาพเป็น sprite sheet | เอกสารรวมสำหรับเกม/เว็บ |
| `TypographyScatter` | กระจายตัวอักษร | text layer หลายตำแหน่ง |

### 2) Document และ Layer Utilities

`01_DuplicateActiveLayer` ทำสำเนาเลเยอร์ที่เลือก · `02_MergeVisibleCopy` รวมเลเยอร์ที่มองเห็น · `03_FlattenCopy` สร้างสำเนาแบบ flatten · `04_ConvertToSRGB` แปลงโปรไฟล์เป็น sRGB · `05_SetDPI` ตั้งความละเอียดโดยไม่ resample · `06_CanvasCenter` จัดเลเยอร์กลาง canvas · `07_TrimTransparent` ตัดขอบโปร่งใส · `08_AddWatermarkText` เพิ่มลายน้ำแบบ text layer · `09_AddLayerGroup` สร้างกลุ่มเลเยอร์ · `10_ToggleLayerVisibility` เปิด/ปิดการมองเห็นเลเยอร์

### 3) Layer Management

`11_SelectAllLayers` เลือกเลเยอร์ระดับบนทั้งหมด · `12_DeselectAllLayers` ยกเลิกการเลือก · `13_RenameSelectedLayer` เปลี่ยนชื่อเลเยอร์ปัจจุบัน · `14_RemoveEmptyGroups` ลบกลุ่มว่างแบบ recursive · `15_SortTopLayers` เรียงเลเยอร์ระดับบนตามชื่อ · `21_DocumentInfo` แสดงข้อมูลเอกสาร · `27_DropShadow` เตรียมชื่อเลเยอร์สำหรับงานเงา · `29_NumberedMarkers` สร้าง marker เป็น text layer

### 4) Export และ Production

`16_ExportJPG` ส่งออก JPEG คุณภาพสูง · `17_ExportPNGTransparent` ส่งออก PNG โปร่งใส · `18_ExportTIFF` ส่งออก TIFF แบบ LZW · `19_BatchExportLayersPNG` ส่งออกเลเยอร์บนสุดทีละไฟล์ · `20_BatchExportArtboards` ส่งออกกลุ่มบนสุดทีละไฟล์ · `22_ContactSheetLayers` รวมเลเยอร์เป็น contact sheet · `30_BackupDocument` บันทึกสำเนา PSD ไปยังที่เลือก

### 5) Creative Helpers

`23_ColorOverlay` สร้างเลเยอร์ color overlay · `24_Vignette` สร้างฐานเลเยอร์ vignette · `25_GradientMap` สร้างเลเยอร์สำหรับปรับ Gradient Map ต่อ · `26_AddBorder` สร้างเลเยอร์กรอบ · `28_CutoutGuide` สร้างไกด์กึ่งกลางสำหรับงานตัด/จัดวาง

## Flow การทำงาน

```text
เปิด Photoshop
    ↓
เปิดไฟล์งาน หรือสร้างเอกสารใหม่
    ↓
File > Scripts > Browse...
    ↓
เลือกโฟลเดอร์/ไฟล์ .jsx ที่ต้องการ
    ↓
สคริปต์ตรวจเอกสารและรับค่าใน dialog (ถ้ามี)
    ↓
แก้เลเยอร์ / สร้างสำเนา / ส่งออกไฟล์
    ↓
แจ้งผลด้วย Alert และตรวจไฟล์ปลายทาง
```

## การติดตั้ง

### ใช้งานครั้งเดียว (แนะนำสำหรับทดลอง)

1. เปิด Photoshop และเปิดไฟล์งาน
2. เลือก `File > Scripts > Browse...`
3. เลือกไฟล์ `.jsx` ใน repository เช่น `16_ExportJPG/exportJPG.jsx`
4. ทำตาม dialog แล้วตรวจผลลัพธ์

### ติดตั้งถาวร

คัดลอกไฟล์ `.jsx` ไปไว้ที่โฟลเดอร์ Scripts ของ Photoshop แล้ว restart โปรแกรม:

- Windows: `C:\Program Files\Adobe\Adobe Photoshop [รุ่น]\Presets\Scripts\`
- macOS: `/Applications/Adobe Photoshop [รุ่น]/Presets/Scripts/`

ถ้าต้องการเห็นชื่อเป็นหมวดในเมนู ให้คัดลอกไฟล์เข้าโฟลเดอร์ย่อยตามต้องการ หรือใช้ Browse เพื่อเรียกจากที่เก็บเดิม

## วิธีเลือกสคริปต์ให้ตรงงาน

1. งานแก้ภาพเดียว: เริ่มจาก `CanvasCenter`, `TrimTransparent`, `ConvertToSRGB`, `SelectiveSharpener`
2. งานหลายเลเยอร์: ใช้ `SmartBatchRename`, `RemoveEmptyGroups`, `LayerToIndividualPSD`
3. งานส่งลูกค้า: ใช้ `AutoSaveIncremental`, `DocumentInfo`, `ExportJPG`, `ExportPNGTransparent`, `ExportBySize`
4. งานทำคอนเทนต์หลายขนาด: ใช้ `SocialMediaResizer`, `ContactSheet`, `SpriteSheet`
5. งานรีทัช: ใช้ `FrequencySeparation`, `LuminosityMask`, `SelectiveSharpener`

## ข้อควรรู้ก่อนใช้งาน

- สคริปต์ที่แก้เอกสารโดยตรงควรใช้กับไฟล์สำเนา และกด Save เป็นระยะ
- `AutoSaveIncremental`, `ExportBySize`, `ExportJPG`, `ExportPNGTransparent`, `ExportTIFF`, `BackupDocument` ต้องมีสิทธิ์เขียนโฟลเดอร์ปลายทาง
- `SetDPI` ใช้ `ResampleMethod.NONE` จึงเปลี่ยนความหนาแน่นพิกเซลโดยไม่เพิ่ม/ลดจำนวนพิกเซล
- สคริปต์ batch จะทำกับเลเยอร์หรือกลุ่มระดับบนสุดเพื่อป้องกันการ export โครงสร้างซ้อนผิดคาด
- ชื่อเลเยอร์ที่มีอักขระต้องห้ามในชื่อไฟล์จะถูกแทนด้วย `_` ในงาน batch export
- Photoshop รุ่นต่างกันอาจมีความต่างของคำสั่งบางรายการ ถ้า error ให้ลองใช้ `File > Scripts > Browse...` และเปิดไฟล์ต้นฉบับไว้ก่อน

## Troubleshooting

| อาการ | วิธีแก้ |
|---|---|
| ไม่มี dialog หรือ error ทันที | เปิดเอกสารก่อน และยกเลิก Action/Modal dialog ที่ค้างอยู่ |
| บันทึกไฟล์ไม่ได้ | เลือกโฟลเดอร์ที่เขียนได้ เช่น Documents และตรวจชื่อไฟล์ |
| ฟอนต์/ภาษาไทยเพี้ยน | ใช้ชื่อไฟล์และชื่อเลเยอร์ภาษาอังกฤษก่อน แล้วค่อยเปลี่ยนใน Photoshop |
| ผลลัพธ์ไม่ตรงขนาด | ตรวจหน่วยเป็น px และดูความละเอียดใน `21_DocumentInfo` |
| สคริปต์หยุดกลาง batch | ตรวจว่าไฟล์ปลายทางไม่เปิดค้าง และลดจำนวนไฟล์เพื่อแยกหาสาเหตุ |

## โครงสร้างโครงการ

แต่ละโฟลเดอร์มีสคริปต์หลักหนึ่งไฟล์ ไม่มี dependency ภายนอก จึงเหมาะกับการ copy ไปใช้ในเครื่องอื่นหรือปรับต่อใน ExtendScript Toolkit/VS Code

## License

MIT License — ใช้งาน ดัดแปลง และแจกจ่ายได้ โดยควรทดสอบกับไฟล์สำเนาและรับผิดชอบผลลัพธ์ก่อนใช้ใน production
