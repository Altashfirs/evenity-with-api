# Requirement Fungsional Evenity

## Role User

- **Event Organizer**
  
  User yang membuat sebuah event itulah Event Organizer. Dalam satu event, terdapat satu EO.

- **Inti**
  
  User yang memiliki kemampuan seperti EO, namun dengan kekuasaan yang lebih terbatas.

- **Member**
  
  Setiap user yang diundang oleh EO adalah member.

---

## User

### Authentication

- User dapat login

- User dapat register

### Profile

- User dapat mengganti foto profile

- User dapat mengganti name

### Dashbaord

- User dapat melihat seluruh event yang dimiliki

- User dapat membuat event

- User dapat bergabung suatu event dengan kode event

### Project

#### Members

- User dapat melihat seluruh member yang terdapat dalam event.

- User dapat melihat role dari masing-masing member.

#### Assignment

- User dapat melihat seluruh assignment.

- User dapat memfilter assignment yang diberikan pada dirinya.

- User mendapatkan notifikasi ketika mendapatkan assign dari EO

---

### Kemampuan Khusus EO & Inti

#### Manajemen User (EO only)

- Dapat mengeluarkan user

- Dapat memberi role **Inti** ke user

- Dapat mencabut role **Inti** ke user

- EO mendapatkan notifikasi jika ada user baru join

#### Tugas

- Dapat membuat tugas baru

- Dapat mengedit tugas

- Dapat menghapus tugas

#### Assignment

- EO dapat membuat assignment

- EO dapat memberikan assignment ke member

- EO dapat menghapus assignment dari member

- EO mendapatkan notifikasi kalau suatu tugas sudah selesai

---

# Data Requirement

## User

- email

- nama

- profile picture

## Event

- nama

- EO

## Task

- nama
  
  - deadline
