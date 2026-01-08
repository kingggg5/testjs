# TestJS - Data Transformation Tool

ระบบแปลงข้อมูล JSON แบบ Interactive ที่พัฒนาด้วยหลักการ **Clean Architecture** รองรับการ transform ข้อมูลหลายรูปแบบพร้อม UI ที่ใช้งานง่าย

## ✨ Features

- **Merge by Code** - รวม entries ที่มี key เดียวกัน และ merge field ที่ระบุเป็น array
- **Expand Contacts** - แปลง nested array เป็น flat objects พร้อม inherit parent fields
- **Filter & Sort** - กรองข้อมูลตามเงื่อนไข (age range, exclude values) และเรียงลำดับ
- **Bullet List** - สร้าง formatted list จาก array ของ names

## 🏗️ Architecture

โปรเจคนี้ใช้ **Clean Architecture** แบ่งโครงสร้างเป็น 4 layers:

```
src/
├── domain/                    # Business Logic Layer
│   ├── entities/              # Core business objects
│   │   └── TransformResult.js
│   ├── value-objects/         # Immutable value objects
│   │   └── TransformConfig.js
│   └── services/              # Pure business functions
│       └── TransformService.js
│
├── application/               # Use Cases Layer
│   ├── ports/                 # Interface definitions (DIP)
│   │   └── IDataRepository.js
│   └── use-cases/             # Application business rules
│       ├── MergeByCodeUseCase.js
│       ├── ExpandContactsUseCase.js
│       ├── FilterSortUseCase.js
│       └── BulletListUseCase.js
│
├── infrastructure/            # Frameworks & Drivers Layer
│   ├── repositories/          # Data implementations
│   │   └── SampleDataRepository.js
│   └── adapters/              # External service adapters
│       └── JsonParser.js
│
├── presentation/              # Interface Adapters Layer
│   ├── controllers/           # Request handlers
│   │   └── TransformController.js
│   ├── view-models/           # UI state management
│   │   └── TransformViewModel.js
│   └── services/              # UI services
│       └── NotificationService.js
│
└── main.js                    # Dependency Injection Container
```

### Layer Dependencies

```
[Domain] ←── [Application] ←── [Infrastructure]
                ↑
          [Presentation]
```

- **Domain Layer**: ไม่มี dependencies ใดๆ เป็น pure business logic
- **Application Layer**: depend on Domain เท่านั้น
- **Infrastructure Layer**: implement interfaces จาก Application
- **Presentation Layer**: ใช้ Use Cases จาก Application

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for development server)

### Installation

1. Clone repository:
```bash
git clone https://github.com/kingggg5/testjs.git
cd testjs
```

2. Start development server:
```bash
npx serve -l 8080
```

3. เปิด browser ไปที่ http://localhost:8080

### Alternative (No Server)

สามารถเปิดไฟล์ `index.html` ตรงๆ ใน browser ได้เลย (ต้องใช้ Live Server หรือ local server เนื่องจากใช้ ES modules)

## 📖 Usage Guide

### Section A: Merge by Code

**Input Example:**
```json
[
  {"code": "A001", "name": "John", "tel": "081-111-1111"},
  {"code": "A001", "name": "John", "tel": "082-222-2222"},
  {"code": "A002", "name": "Jane", "tel": "083-333-3333"}
]
```

**Output:**
```json
[
  {"code": "A001", "name": "John", "tel": ["081-111-1111", "082-222-2222"]},
  {"code": "A002", "name": "Jane", "tel": ["083-333-3333"]}
]
```

### Section B: Expand Contacts

**Input Example:**
```json
[
  {
    "customer": "ABC Corp",
    "address": "123 Main St",
    "contact": [
      {"name": "John", "tel": "081-111-1111"},
      {"name": "Jane", "tel": "082-222-2222"}
    ]
  }
]
```

**Output:**
```json
[
  {"customer": "ABC Corp", "address": "123 Main St", "name": "John", "tel": "081-111-1111"},
  {"customer": "ABC Corp", "address": "123 Main St", "name": "Jane", "tel": "082-222-2222"}
]
```

### Section C: Filter & Sort

กรองข้อมูลตามอายุ โดยสามารถกำหนด:
- Min/Max Age
- Exclude specific ages
- Sort order (Ascending/Descending)
- Output field

### Section D: Bullet List

สร้าง formatted list จากผลลัพธ์ใน Section C หรือ input ด้วยตัวเอง กดปุ่ม "Use C" เพื่อดึงผลลัพธ์จาก Section C มาใช้

## 🔧 Configuration

แต่ละ section มีปุ่ม ⚙️ สำหรับปรับ config:

| Section | Config Options |
|---------|----------------|
| A | Group By field, Merge Field |
| B | Array Field, Inherit Fields |
| C | Min Age, Max Age, Exclude Ages, Sort Order, Output Field |
| D | Template (ใช้ {name} เป็น placeholder) |

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom styling with CSS Variables
- **JavaScript ES6+** - Vanilla JS with ES Modules
- **Bootstrap 5.3** - UI framework (dark theme)
- **Bootstrap Icons** - Icon library

## 📁 File Structure

```
testjs/
├── index.html          # Main HTML file
├── style.css           # Custom styles
├── README.md           # Documentation
└── src/
    ├── main.js         # Entry point & DI container
    ├── domain/         # Business logic
    ├── application/    # Use cases
    ├── infrastructure/ # External implementations
    └── presentation/   # UI layer
```

## 🎯 Design Principles

โปรเจคนี้ยึดหลักการออกแบบซอฟต์แวร์:

1. **Single Responsibility Principle (SRP)**
   - แต่ละ class มีหน้าที่เดียว เปลี่ยนแปลงด้วยเหตุผลเดียว

2. **Dependency Inversion Principle (DIP)**
   - High-level modules ไม่ depend on low-level modules
   - ทั้งคู่ depend on abstractions (interfaces)

3. **Immutability**
   - Entities และ Value Objects ถูก freeze ป้องกันการ mutate

4. **Pure Functions**
   - Domain services ไม่มี side effects ทำให้ test และ debug ง่าย

5. **Lazy Initialization**
   - Resources ถูกสร้างเมื่อต้องการใช้จริงเท่านั้น

## 🌐 Live Demo

[View Demo](https://kingggg5.github.io/testjs/)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**kingggg5**

- GitHub: [@kingggg5](https://github.com/kingggg5)