# 🎨 Photoshop Automation Scripts Collection

> **ชุดสคริปต์อัตโนมัติสำหรับ Adobe Photoshop เพื่อลดงานซ้ำซ้อนและเพิ่มประสิทธิภาพในงานออกแบบ**

![Adobe Photoshop](https://img.shields.io/badge/Adobe%20Photoshop-31A8FF?style=for-the-badge&logo=Adobe%20Photoshop&logoColor=black)
![ExtendScript](https://img.shields.io/badge/ExtendScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## สารบัญ (Table of Contents)

- [ภาพรวมโปรเจกต์ (Project Overview)](#-ภาพรวมโปรเจกต์-project-overview)
- [ฟีเจอร์หลัก (Key Features)](#-ฟีเจอร์หลัก-key-features)
- [ความต้องการของระบบ (System Requirements)](#-ความต้องการของระบบ-system-requirements)
- [การติดตั้ง (Installation)](#-การติดตั้ง-installation)
- [คู่มือการใช้งาน (Usage Guide)](#-คู่มือการใช้งาน-usage-guide)
- [โครงสร้างการทำงานและ Data Flow](#-โครงสร้างการทำงานและ-data-flow)
- [การแก้ไขปัญหาเบื้องต้น (Troubleshooting)](#-การแก้ไขปัญหาเบื้องต้น-troubleshooting)
- [ลิขสิทธิ์ (License)](#-ลิขสิทธิ์-license)

---

## 📝 ภาพรวมโปรเจกต์ (Project Overview)

**Photoshop Automation Scripts Collection** คือคลังรวบรวมสคริปต์ (ExtendScript / `.jsx`) ที่เขียนขึ้นเพื่อทำงานร่วมกับ Adobe Photoshop โดยเฉพาะ เป้าหมายหลักคือการช่วย Designer, Photographer และ Retoucher ลดเวลาในการทำงานที่ต้องทำซ้ำๆ (Repetitive Tasks) เช่น การย่อรูป, การเปลี่ยนชื่อ Layer, การทำ Frequency Separation หรือการสร้าง Effect ต่างๆ

สคริปต์เหล่านี้ถูกออกแบบมาให้ใช้งานง่าย ผ่านหน้าต่าง Dialog หรือทำงานทันทีด้วยคลิกเดียว ช่วยให้ Workflow ของคุณลื่นไหลและเป็นมืออาชีพมากยิ่งขึ้น

---

## ✨ ฟีเจอร์หลัก (Key Features)

โปรเจกต์นี้ประกอบด้วยสคริปต์มากกว่า 15 ตัว ครอบคลุมการทำงานหลากหลายด้าน:

### 🛠️ Utilities & Workflow (เครื่องมือช่วยทำงาน)
- **Auto Save Incremental:** บันทึกไฟล์เวอร์ชันใหม่ให้อัตโนมัติ (เช่น `file_v1.psd` -> `file_v2.psd`) ป้องกันการเซฟทับ
- **Clean Up PSD:** ลบ Layer ที่ว่างเปล่า, Layer ที่ถูกซ่อน และ Group ที่ไม่มีข้อมูล เพื่อลดขนาดไฟล์
- **Smart Batch Rename:** เปลี่ยนชื่อ Layer ทั้งหมดในไฟล์ตาม Prefix ที่กำหนด พร้อมรันตัวเลขต่อท้าย
- **Grid Layout Maker:** สร้างเส้น Guide ตีตาราง Grid ตามจำนวนคอลัมน์และแถวที่ต้องการ

### 📤 Export & Batch Processing (การส่งออกและประมวลผลจำนวนมาก)
- **Auto Color Correction:** ปรับสีและแสงอัตโนมัติ (Auto Tone/Contrast/Color) ให้กับรูปภาพทั้งโฟลเดอร์
- **Export By Size:** Export ไฟล์ภาพปัจจุบันเป็น PNG ในขนาด 100%, 50%, และ 25% พร้อมกัน
- **Social Media Resizer:** ย่อ/ขยายภาพและ Export เป็นขนาดมาตรฐาน Social Media (Post, Story, FB Cover)
- **Layer To Individual PSD:** แยกทุก Layer ออกมาเป็นไฟล์ `.psd` แยกกัน
- **Contact Sheet:** นำรูปภาพจากโฟลเดอร์มาเรียงต่อกันเป็นตาราง (Contact Sheet) ในหน้ากระดาษเดียว
- **Sprite Sheet:** นำรูปภาพหลายๆ ไฟล์มาเรียงต่อกันแนวนอนเพื่อทำ Sprite Sheet สำหรับงาน Game/Web

### 🎨 Creative Effects (เอฟเฟกต์สร้างสรรค์)
- **Polaroid Maker:** เปลี่ยนรูปภาพให้กลายเป็นสไตล์โพลารอยด์พร้อมเงา
- **Random Glitch:** สร้างเอฟเฟกต์ Glitch แบบสุ่มบนภาพ
- **Typography Scatter:** กระจายตัวอักษร (Text Layer) แบบสุ่มขนาด หมุน และตำแหน่ง ทั่วหน้ากระดาษ
- **Color Palette Swatch:** สุ่มดูดสีจากภาพ 5 จุด และสร้างวงกลม Swatch สีสรุปไว้ที่มุมภาพ
- **Auto Logo Placer:** วางโลโก้ลงบนภาพอัตโนมัติที่มุมขวาล่างพร้อมเว้นระยะขอบ

### 🖌️ Retouching (งานรีทัช)
- **Frequency Separation:** แยก Layer ผิวและ Texture ออกจากกันเพื่อการรีทัชผิวที่เนียนละเอียด
- **Luminosity Mask:** สร้าง Channel Selection แยกตามความสว่าง (Highlights, Midtones, Shadows)
- **Selective Sharpener:** สร้าง Layer High Pass เพื่อเพิ่มความคมชัดเฉพาะจุด

### 📝 Content Generation (สร้างเนื้อหา)
- **Dynamic Text Loader:** อ่านไฟล์ Text (`.txt`) และสร้างไฟล์ PSD แยกตามบรรทัดข้อความ (คล้าย Data Merge)
- **Placeholder Gen:** สร้างรูปภาพ Placeholder สีเทาพร้อมระบุขนาด กว้าง x สูง ตรงกลางภาพ

---

## 💻 ความต้องการของระบบ (System Requirements)

- **OS:** Windows 10/11 หรือ macOS
- **Software:** Adobe Photoshop CS6, CC 2015 หรือใหม่กว่า (แนะนำ Photoshop 2020+)
- **RAM:** แนะนำ 8GB ขึ้นไป (ขึ้นอยู่กับขนาดไฟล์ภาพที่ทำงาน)

---

## 🚀 การติดตั้ง (Installation)

คุณสามารถติดตั้งสคริปต์ได้ 2 วิธี:

### วิธีที่ 1: ติดตั้งถาวร (แนะนำ)
เพื่อให้สคริปต์ปรากฏในเมนู `File > Scripts` ของ Photoshop

1. ดาวน์โหลดไฟล์ `.jsx` จากโฟลเดอร์ที่ต้องการ
2. นำไฟล์ไปวางที่โฟลเดอร์ Scripts ของ Photoshop:
   - **Windows:** `C:\Program Files\Adobe\Adobe Photoshop [Version]\Presets\Scripts\`
   - **macOS:** `/Applications/Adobe Photoshop [Version]/Presets/Scripts/`
3. ปิดและเปิดโปรแกรม Photoshop ใหม่

### วิธีที่ 2: เรียกใช้งานชั่วคราว
1. ดาวน์โหลดไฟล์ `.jsx` ไว้ที่ใดก็ได้ในเครื่อง
2. ใน Photoshop ไปที่เมนู `File > Scripts > Browse...`
3. เลือกไฟล์ `.jsx` ที่ต้องการรัน

---

## 📖 คู่มือการใช้งาน (Usage Guide)

1. **เปิดไฟล์งาน:** เปิดรูปภาพที่ต้องการแก้ไขใน Photoshop (สำหรับสคริปต์ส่วนใหญ่)
2. **เรียกใช้สคริปต์:**
   - ไปที่ `File > Scripts > [ชื่อสคริปต์]` (ถ้าติดตั้งตามวิธีที่ 1)
   - หรือ `File > Scripts > Browse...` แล้วเลือกไฟล์ (ถ้าใช้วิธีที่ 2)
3. **ทำตามคำแนะนำ:**
   - บางสคริปต์จะทำงานทันที (เช่น Auto Save, Frequency Separation)
   - บางสคริปต์จะมีหน้าต่าง Dialog เด้งขึ้นมาให้กรอกค่า (เช่น Grid Layout, Placeholder Gen)
   - บางสคริปต์จะให้เลือกโฟลเดอร์ (เช่น Auto Color Correction, Contact Sheet)
4. **รอผลลัพธ์:** สคริปต์จะแจ้งเตือนเมื่อทำงานเสร็จสิ้นด้วยข้อความ Alert

---

## 🏗️ โครงสร้างการทำงานและ Data Flow

แผนภาพด้านล่างแสดงกระบวนการทำงานทั่วไปของสคริปต์ในชุดนี้:

```mermaid
graph TD
    Start([Start Script]) --> CheckEnv{Check Environment}
    CheckEnv -- No Doc Open --> ErrorAlert[Alert: Please open document]
    ErrorAlert --> End([End])
    
    CheckEnv -- Doc Open / Ready --> UserInput{User Input Needed?}
    
    UserInput -- Yes --> ShowDialog[Show Dialog / Folder Select]
    ShowDialog -- Cancel --> End
    ShowDialog -- OK --> ProcessData[Process Data / Parameters]
    
    UserInput -- No --> ProcessData
    
    ProcessData --> LoopStart{Loop / Process}
    
    LoopStart -- Batch Files --> OpenFile[Open File]
    OpenFile --> Action[Perform Action\n(Resize, Filter, Layer Ops)]
    Action --> SaveClose[Save & Close]
    SaveClose --> LoopStart
    
    LoopStart -- Single Doc --> DocAction[Modify Active Document]
    DocAction --> LoopEnd
    
    LoopStart -- Finished --> LoopEnd
    
    LoopEnd --> SuccessAlert[Alert: Task Complete]
    SuccessAlert --> End
```

**คำอธิบาย:**
1. **Start:** เริ่มต้นทำงานเมื่อผู้ใช้สั่งรัน
2. **Check Environment:** ตรวจสอบว่าเปิด Photoshop อยู่หรือไม่ หรือมีไฟล์งานเปิดอยู่หรือไม่
3. **User Input:** รับค่าจากผู้ใช้ เช่น ขนาดที่ต้องการ, โฟลเดอร์รูปภาพ, หรือข้อความ
4. **Process:** ทำงานตามลอจิก เช่น วนลูปไฟล์ในโฟลเดอร์ หรือจัดการ Layer
5. **Output:** แสดงผลลัพธ์หรือบันทึกไฟล์ และแจ้งเตือนผู้ใช้เมื่อเสร็จสิ้น

---

## ❓ การแก้ไขปัญหาเบื้องต้น (Troubleshooting)

| ปัญหา (Issue) | สาเหตุ (Cause) | วิธีแก้ไข (Solution) |
| :--- | :--- | :--- |
| **Script ไม่ทำงาน / Error** | ไม่ได้เปิดไฟล์งานไว้ก่อนรัน | ให้เปิดไฟล์รูปภาพหรือสร้างไฟล์ใหม่ก่อนรันสคริปต์ |
| **หาไฟล์ไม่เจอ (File not found)** | Path ภาษาไทยหรือมีอักขระพิเศษ | ลองย้ายไฟล์ไปที่ Path ภาษาอังกฤษสั้นๆ หรือเปลี่ยนชื่อไฟล์ |
| **Permission Denied** | สิทธิ์การเขียนไฟล์ไม่พอ | รัน Photoshop ในโหมด Administrator หรือย้ายโฟลเดอร์งานไปที่ Desktop/Documents |
| **Dialog ไม่ขึ้น** | Photoshop บล็อก Dialog | ตรวจสอบว่าไม่ได้รัน Action อื่นค้างอยู่ หรือกด `Esc` เพื่อยกเลิก Dialog เก่า |

---

## 📜 ลิขสิทธิ์ (License)

โปรเจกต์นี้เผยแพร่ภายใต้สัญญาอนุญาตแบบ **MIT License**
อนุญาตให้ใช้งาน ดัดแปลง และแจกจ่ายได้ฟรี ทั้งเพื่อการศึกษาและเชิงพาณิชย์

---

## 👨‍💻 ผู้จัดทำ (Author)

**Developed by:** [GitHub Copilot / Your Name]
**Tools:** Visual Studio Code, Adobe ExtendScript Toolkit

---
*สร้างขึ้นด้วยความตั้งใจเพื่อชาวกราฟิกดีไซน์เนอร์ทุกคน* ❤️
