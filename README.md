# Week 3 TypeScript - User Account

Tugas study group week 3 tentang TypeScript basics.

## Yang Dipelajari
- Interface di TypeScript
- Class dan Constructor
- Method
- Type annotation

## File Utama
- `index.ts` - Source code TypeScript
- `tsconfig.json` - Konfigurasi TypeScript

## Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Compile TypeScript ke JavaScript:
```bash
npx tsc
```

3. Jalankan program:
```bash
node index.js
```

Atau langsung pake ts-node (kalo udah install):
```bash
npx ts-node index.ts
```

## Penjelasan Code

### Interface User
Interface yang define struktur data user dengan 3 property:
- id (number)
- username (string)  
- email (string)

### Class UserAccount
Class yang implement interface User. Punya:
- Constructor buat inisialisasi data user
- Method `getProfile()` buat nampilin username sama email

## Contoh Output
```
=== Profile User ===
Username: budi123
Email: budi@email.com

=== Profile User 2 ===
Username: kesi_cantik
Email: kesi@kesmail.com
```
# GDGoC-BackEnd-Dev
