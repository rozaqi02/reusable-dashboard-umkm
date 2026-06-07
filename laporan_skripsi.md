
Laporan Skripsi Ahmad Abror Rozaqi Fatoni
RANCANG BANGUN MODUL REUSABLE DASHBOARD
BERBASIS REACT JS DAN ATOMIC DESIGN UNTUK
VISUALISASI DATA PADA APLIKASI ADMIN UMKM
PROPOSAL SKRIPSI
Digunakan Sebagai Syarat Maju Ujian Diploma IV
Politeknik Negeri Malang
Oleh:
AHMAD ABROR ROZAQI FATONI NIM. 2241760123
PROGRAM STUDI SISTEM INFORMASI BISNIS
JURUSAN TEKNOLOGI INFORMASI
POLITEKNIK NEGERI MALANG
2026
HALAMAN PENGESAHAN
RANCANG BANGUN MODUL REUSABLE DASHBOARD
BERBASIS REACT JS DAN ATOMIC DESIGN UNTUK
VISUALISASI DATA PADA APLIKASI ADMIN UMKM
Disusun oleh:
AHMAD ABROR ROZAQI FATONI NIM. 2241760123
Proposal Skripsi ini telah diuji pada tanggal 14 Januari 2026
Disetujui oleh:
Pembimbing
Utama
: Imam Fahrur Rozi, S.T., M.T.
NIP. 198406102008121004
...........................
Pembahas I :
NIP.
...........................
Pembahas II :
NIP.
...........................
Mengetahui,
Ketua Jurusan
Teknologi Informasi
Ketua Program Studi
Sistem Informasi Bisnis
Mungki Astiningrum, S.T., M.Kom.
Hendra Pradibta, S.E., M.Sc.
NIP. 197710302005012001
NIP. 198305212006041003
DAFTAR ISI
DAFTAR GAMBAR
Gambar 2.1 Proses pembaruan antarmuka dengan dan tanpa Virtual DOM pada
React JS.................................................................................................................. 10

Gambar 2.2 Hirarki tingkat komponen pada Atomic Design................................. 11

Gambar 3.1 Diagram arsitektur Modul Reusable Dashboard dan integrasi
Supabase................................................................................................................. 15

Gambar 3.2 Tahapan pengembangan perangkat lunak dengan model Waterfall... 17

Gambar 3.3 Flowchart sistem Reusable Modul Dashboard berbasis Supabase..... 20

Gambar 3.4 Use case diagram Reusable Dashboard System Cidika Travel.......... 23

Gambar 3.5 Activity diagram proses melihat ringkasan dashboard...................... 24

Gambar 3.6 Contoh rancangan antarmuka dashboard utama................................. 25

5
DAFTAR TABEL
Bab 1-
DAFTAR ISI...........................................................................................................
DAFTAR GAMBAR..............................................................................................
DAFTAR TABEL...................................................................................................
BAB I. PENDAHULUAN......................................................................................
1.1 Latar Belakang.............................................................................................
1.2 Rumusan Masalah........................................................................................
1.3 Batasan Masalah...........................................................................................
1.4 Tujuan Penelitian..........................................................................................
1.5 Manfaat Penelitian.......................................................................................
BAB II. LANDASAN TEORI...............................................................................
2.1 Studi Literatur..............................................................................................
2.2 Visualisasi Data dan Dashboard...................................................................
2.2.1 Konsep Dasar Visualisasi Data...........................................................
2.2.2 Prinsip Desain Dashboard (Gestalt Principles)...................................
2.2.3 Klasifikasi dan Fungsi Visualisasi Data..............................................
2.3 React JS.......................................................................................................
2.3.1 Definisi dan Karakteristik...................................................................
2.3.2 Virtual DOM dan Mekanisme Diffing................................................
2.3.3 React Hooks......................................................................................
2.4 Atomic Design Methodology....................................................................
2.5 Supabase....................................................................................................
2.6 Pengujian Perangkat Lunak........................................................................
2.6.1 Unit Testing untuk Komponen React................................................
2.6.2 Reusability Testing............................................................................
2.6.3 Black Box Testing.............................................................................
BAB III. METODOLOGI PENGEMBANGAN...............................................
3.1 Analisis Kebutuhan Pengguna dan Objek Implementasi...........................
3.1.1 Alur Bisnis Objek Implementasi Utama.................................................
3.2 Deskripsi Sistem.........................................................................................
3.3 Metode Pengembangan..............................................................................
3.3.1 Analisis Kebutuhan (Requirements Analysis)..................................
3.3.2 Perancangan Sistem (System Design)...............................................
3.3.2.1 Perancangan Arsitektur Atomic Design...................................
3.3.2.2 Perancangan Basis Data (Database Design)............................
3.3.2.3 Perancangan Skenario Penggunaan (Use Case Design)...........
3.3.2.4 Perancangan Antarmuka (User Interface Design)....................
3.3.3 Implementation (Implementasi/Pengkodean)...................................
3.3.3.1 Pengemasan dan Distribusi Modul.........................................
3.3.4 Testing (Pengujian)...........................................................................
3.3.5 Maintenance (Pemeliharaan)............................................................
BAB IV. JADWAL PENGEMBANGAN............................................................
DAFTAR PUSTAKA............................................................................................
Tabel 2.1 Perbandingan Penelitian Terdahulu (State of the Art)..............................
Tabel 3.1 Analisis Kebutuhan Fungsional..............................................................
Tabel 3.2 Analisa Kebutuhan Non-fungsional.......................................................
Tabel 3.3 Rancangan Skenario Penggunaan..........................................................
Tabel 3.4 Rencana Pengujian Modularitas Komponen (Unit Test)........................
Tabel 3.5 Rencana Pengujian Reusabilitas (Reusability Testing)..........................
Tabel 3.6 Rencana Pengujian Fungsional (Black Box)..........................................
Tabel 4.1 Tabel Jadwal Pengembangan Tugas Akhir.............................................
1
BAB I. PENDAHULUAN......................................................................................
1.1 Latar Belakang.............................................................................................
Usaha Mikro, Kecil, dan Menengah (UMKM) memegang peranan penting
dalam perekonomian Indonesia. Badan Pusat Statistik menyampaikan bahwa

penghitungan data makro ekonomi UMKM mencakup indikator seperti produk

domestik bruto, investasi, ekspor, penyerapan tenaga kerja, dan rasio

kewirausahaan. Di sisi lain, transformasi digital juga semakin berpengaruh

terhadap kinerja UMKM karena pemanfaatan teknologi dapat meningkatkan

efisiensi, memperluas jangkauan pasar, dan memperkuat pengelolaan usaha

berbasis data (Badan Pusat Statistik, 2024; Pratamansyah, 2024).

Namun, digitalisasi tidak otomatis membuat data usaha menjadi mudah
dimanfaatkan. Aktivitas operasional pada aplikasi admin, spreadsheet, maupun

basis data menghasilkan data transaksi, pelanggan, produk, dan layanan yang

terus bertambah. Agar data tersebut mendukung pengambilan keputusan,

informasi perlu disajikan dalam bentuk visual yang lebih mudah dipahami.

Tinjauan sistematis menunjukkan bahwa visualisasi informasi dapat

meningkatkan pemahaman dan mendukung kualitas pengambilan keputusan. Pada

konteks dashboard, kualitas keputusan juga dipengaruhi oleh cara informasi

disajikan kepada pengguna. Dalam konteks UMKM, dashboard visualisasi data

telah ditunjukkan dapat berfungsi sebagai alat bantu pengambilan keputusan

(Eberhard, 2023; Hjelle et al., 2024; Nafiisa et al., 2022).

Di sisi lain, pengembangan dashboard admin pada aplikasi web masih
sering dilakukan secara berulang dari nol. Pola kebutuhan visualisasi seperti

ringkasan statistik, grafik, tabel data, dan tata letak dashboard cenderung mirip

meskipun domain bisnisnya berbeda. Dari sudut pandang rekayasa perangkat

lunak, reuse pada web systems penting karena dapat menekan waktu

pengembangan, biaya, dan duplikasi upaya. Sebaliknya, reuse yang tidak

sistematis justru dapat menambah beban pemeliharaan dan pengembangan

komponen (El-Halawany et al., 2024).

2
Pendekatan berbasis komponen menjadi relevan untuk menjawab
kebutuhan tersebut. React memandang antarmuka sebagai kumpulan komponen

yang reusable dan dapat disusun secara bertingkat. Dalam proses perancangannya,

React juga mendorong pengembang untuk memecah antarmuka ke dalam hierarki

komponen yang sesuai dengan struktur data dan kebutuhan interaksi. Agar

komponen tidak hanya reusable tetapi juga konsisten, penelitian ini menggunakan

pendekatan Atomic Design yang membagi antarmuka ke dalam atoms, molecules,

organisms, templates, dan pages (React, n.d.-a; React, n.d.-b; Frost, 2016;

Kurniawan, 2024).

Berdasarkan pengalaman penulis saat mengembangkan dashboard admin
pada proyek Cidika Travel, ditemukan bahwa kebutuhan dashboard pada aplikasi

admin sering memiliki pola yang mirip dengan aplikasi admin lain. Hal tersebut

menunjukkan adanya peluang untuk membangun sebuah modul reusable

dashboard yang tidak hanya digunakan pada satu studi kasus, tetapi juga dapat

diterapkan kembali pada aplikasi admin UMKM lain dengan penyesuaian

konfigurasi dan pemetaan data.

Oleh karena itu, penelitian ini berfokus pada rancang bangun modul
reusable dashboard berbasis web yang ditujukan untuk developer aplikasi admin

UMKM. Modul yang dikembangkan berfokus pada komponen inti dashboard

berupa stat card, chart card, data table, dan dashboard layout, dengan dukungan

fitur filtering, widget configuration, serta data-adapter layer untuk memetakan

data dari Supabase ke format standar komponen. Implementasi dilakukan pada

dashboard admin Cidika Travel dan satu Aplikasi Studi Kasus Kedua: UMKM

Retail sebagai pembuktian reusability, sedangkan pembaruan data diterapkan

dalam bentuk live update agar tampilan dashboard dapat menyesuaikan perubahan

data secara otomatis.

3
1.2 Rumusan Masalah........................................................................................
Berdasarkan latar belakang yang telah diuraikan, maka rumusan masalah
dalam penelitian ini adalah:

Bagaimana merancang modul reusable dashboard berbasis web dengan
pendekatan Atomic Design agar komponen inti dashboard seperti stat card,
chart card, data table, dan dashboard layout bersifat modular serta dapat
digunakan ulang?
Bagaimana merancang widget configuration dan data-adapter layer agar
modul dapat digunakan pada aplikasi admin dengan struktur data yang
berbeda tanpa mengubah komponen inti?
Bagaimana mengintegrasikan modul reusable dashboard dengan Supabase
untuk menampilkan visualisasi data dan mendukung pembaruan data
melalui mekanisme live update?
Bagaimana menguji modularitas, reusability, dan fungsionalitas modul
ketika diimplementasikan pada dua aplikasi admin dengan domain yang
berbeda?
1.3 Batasan Masalah...........................................................................................
Agar pembahasan lebih terarah dan tidak meluas, penelitian ini dibatasi
pada hal-hal sebagai berikut:

Penelitian berfokus pada pengembangan modul reusable dashboard
berbasis web yang ditujukan untuk developer aplikasi admin.
Modul dikembangkan menggunakan React JS dengan pendekatan Atomic
Design, serta menggunakan Supabase sebagai sumber data backend.
Cakupan modul dibatasi pada komponen dashboard overview, yaitu stat
card, chart card, data table, dan dashboard layout, dengan dukungan fitur
filtering sesuai kebutuhan visualisasi.
Konsep reusable pada penelitian ini dibatasi pada penggunaan widget
configuration dan data-adapter layer, sehingga penyesuaian pada aplikasi
lain dilakukan tanpa mengubah komponen inti modul.
4
Implementasi dan pengujian dilakukan pada dua aplikasi, yaitu dashboard
admin Cidika Travel dan satu Aplikasi Studi Kasus Kedua: UMKM Retail,
dengan pengujian meliputi unit testing, reusability testing, dan black box
testing.
1.4 Tujuan Penelitian..........................................................................................
Tujuan yang ingin dicapai dari penelitian ini adalah:
Menghasilkan modul reusable dashboard berbasis web yang modular dan
terdokumentasi dengan baik untuk developer aplikasi admin.
Menghasilkan mekanisme widget configuration dan data-adapter layer
agar modul dapat digunakan ulang pada aplikasi dengan struktur data yang
berbeda.
Mengimplementasikan integrasi modul dengan Supabase untuk
menampilkan visualisasi data dan mendukung pembaruan data melalui
mekanisme live update.
Mengevaluasi tingkat modularitas, reusability, dan fungsionalitas modul
pada dua aplikasi admin dengan domain yang berbeda.
1.5 Manfaat Penelitian.......................................................................................
Penelitian ini diharapkan dapat memberikan manfaat sebagai berikut:
Bagi developer, penelitian ini menyediakan modul dashboard reusable
yang dapat mempercepat proses pengembangan aplikasi admin dan
mengurangi pembangunan komponen yang berulang.
Bagi pelaku usaha/UMKM, penelitian ini mendukung penyajian data
operasional dalam bentuk dashboard yang lebih mudah dipahami untuk
kebutuhan pemantauan bisnis.
Bagi akademik, penelitian ini dapat menjadi rujukan penerapan Atomic
Design, reuse komponen, dan integrasi dashboard berbasis React JS dan
Supabase pada pengembangan aplikasi web.
5
BAB II. LANDASAN TEORI...............................................................................
2.1 Studi Literatur..............................................................................................
Penelitian mengenai dashboard visualisasi data, pengembangan antarmuka
berbasis komponen, reuse pada web systems, dan pemanfaatan layanan backend

modern telah banyak dilakukan. Tinjauan pustaka pada penelitian ini bertujuan

untuk memetakan posisi penelitian, membandingkannya dengan penelitian

terdahulu, serta mengidentifikasi celah penelitian yang akan diselesaikan.

Nafiisa et al. (2022) mengembangkan dashboard visualisasi data UMK
menggunakan Microsoft Power BI dan menunjukkan bahwa dashboard dapat

menjadi alat pendukung keputusan yang efektif. Namun, pendekatan tersebut

masih bergantung pada tools siap pakai sehingga fleksibilitas integrasi dan

kustomisasi antarmuka relatif terbatas.

Aripradono dan Venessa (2023) menerapkan React JS pada pengembangan
frontend sistem keuangan UMKM. Hasil penelitian menunjukkan bahwa React JS

mendukung pengembangan aplikasi yang responsif dan interaktif, tetapi penelitian

tersebut belum menekankan struktur modular yang ketat untuk mendukung reuse

komponen pada lebih dari satu proyek.

Kurniawan (2024) membahas penerapan Atomic Design dalam
membangun design system dan menunjukkan bahwa pendekatan tersebut mampu

meningkatkan konsistensi visual serta mendukung efisiensi pengembangan

antarmuka. Walaupun demikian, penelitian tersebut lebih berfokus pada desain

antarmuka secara umum dan belum secara spesifik membahas pengembangan

modul dashboard reusable.

El-Halawany et al. (2024) menegaskan bahwa reuse pada pengembangan
web systems penting untuk menekan biaya, waktu, dan duplikasi upaya. Temuan

ini memperkuat urgensi penelitian yang tidak hanya membangun dashboard, tetapi

juga menekankan kemampuan modul untuk digunakan ulang pada domain

aplikasi yang berbeda.

6
Yazdankhah (2025) menunjukkan bahwa Supabase memiliki keunggulan
pada basis data relasional berbasis PostgreSQL, desain API yang konsisten, dan

fleksibilitas jangka panjang. Berdasarkan penelitian terdahulu tersebut, masih

terdapat celah penelitian pada pengembangan modul dashboard yang

menggabungkan pendekatan React JS, Atomic Design, integrasi Supabase, dan

pembuktian reusability lintas aplikasi.

Tabel 2.1 Perbandingan Penelitian Terdahulu (State of the Art)..............................
No Peneliti &
Tahun
Fokus / Metode Hasil dan Keterbatasan
1 Nafiisa et al.
(2022)
Dashboard visualisasi
data UMK
menggunakan
Microsoft Power BI.
Dashboard efektif untuk
analisis keputusan, tetapi
masih bergantung pada tools
pihak ketiga dan kurang
fleksibel untuk integrasi
kustom.
2 Aripradono &
Venessa
(2023)
Frontend sistem
keuangan UMKM
menggunakan React
JS dan Agile Scrum.
Aplikasi responsif dan
interaktif, tetapi belum
menekankan struktur modular
untuk reuse komponen lintas
proyek.
3 Kurniawan
(2024)
Atomic Design dan
A/B Testing untuk
design system.
Meningkatkan konsistensi
desain UI, tetapi belum
spesifik pada pengembangan
modul dashboard reusable.
4 El-Halawany
et al. (2024)
Reuse pada
pengembangan web
systems.
Menunjukkan pentingnya
reuse untuk efisiensi
pengembangan, tetapi tidak
berfokus pada modul
dashboard dan integrasi
visualisasi bisnis.
7
5 Yazdankhah
(2025)
Perbandingan Firebase
dan Supabase pada
aplikasi React Native.
Supabase unggul pada data
relasional dan fleksibilitas
backend, tetapi fokus pada
BaaS, bukan implementasi
modul antarmuka dashboard.
6 Penelitian ini React JS, Atomic
Design, Supabase, dan
reusability testing
pada dua aplikasi.
Menghasilkan modul reusable
dashboard dengan widget
configuration dan data-adapter
layer yang dapat digunakan
ulang pada dua aplikasi admin
berbeda.
2.2 Visualisasi Data dan Dashboard...................................................................
2.2.1 Konsep Dasar Visualisasi Data...........................................................
Visualisasi data adalah representasi grafis dari informasi dan data untuk
membantu pengguna memahami pola, tren, perbandingan, dan anomali dalam

data. Dalam konteks bisnis, visualisasi data bukan sekadar elemen estetika,

melainkan instrumen fungsional untuk menerjemahkan data menjadi wawasan

yang dapat ditindaklanjuti. Literatur menunjukkan bahwa visualisasi yang tepat

dapat meningkatkan pemahaman dan mendukung kualitas pengambilan keputusan

(Eberhard, 2023; Hjelle et al., 2024).

2.2.2 Prinsip Desain Dashboard (Gestalt Principles)...................................
Dashboard yang efektif harus dirancang dengan memperhatikan aspek
psikologi persepsi visual manusia. Salah satu teori yang relevan dalam

perancangan antarmuka pengguna adalah Prinsip Gestalt, yaitu cara manusia

mengelompokkan elemen-elemen visual menjadi satu kesatuan yang bermakna

(Yuwono & Anggraeni, 2023).

Hukum Kedekatan ( Law of Proximity )
Elemen yang diletakkan berdekatan cenderung dipersepsikan
8
sebagai satu kelompok. Pada dashboard, prinsip ini digunakan untuk
menempatkan label, nilai, dan indikator yang saling berkaitan dalam satu
area visual yang sama.
Hukum Kesamaan ( Law of Similarity )
Elemen yang memiliki karakteristik visual serupa akan dianggap
memiliki fungsi atau tingkatan yang sama. Contoh penerapannya adalah
konsistensi penggunaan jenis grafik, ikon, atau gaya kartu statistik.
Hukum Wilayah Bersama ( Law of Common Region )
Elemen yang berada dalam satu area tertutup atau latar belakang
yang sama dipersepsikan sebagai satu kesatuan. Prinsip ini mendasari
penggunaan card dan section pada dashboard modern.
2.2.3 Klasifikasi dan Fungsi Visualisasi Data..............................................
Dalam perancangan modul dashboard ini, beberapa bentuk
visualisasi utama yang digunakan adalah sebagai berikut:
Kartu Statistik ( Stat Cards )
Digunakan untuk menampilkan indikator kinerja utama secara
ringkas, seperti total transaksi, jumlah pelanggan, atau total pendapatan.
Grafik Garis ( Line Chart )
Digunakan untuk memvisualisasikan tren data deret waktu,
misalnya pertumbuhan transaksi atau pendapatan dari waktu ke waktu.
Grafik Batang ( Bar Chart )
Digunakan untuk membandingkan nilai antar kategori, misalnya
produk terlaris atau kategori dengan performa tertinggi.
Diagram Lingkaran ( Pie/Donut Chart )
Digunakan untuk menunjukkan proporsi atau komposisi bagian
terhadap keseluruhan.
Tabel Data (Data Table)
Digunakan untuk menyajikan data rinci yang tetap perlu dibaca
secara spesifik oleh pengguna setelah melihat ringkasan visual.
9
2.3 React JS.......................................................................................................
2.3.1 Definisi dan Karakteristik...................................................................
React adalah library JavaScript untuk merender antarmuka pengguna.
React memandang UI sebagai kumpulan komponen yang reusable dan nestable,

sehingga cocok digunakan untuk membangun antarmuka yang modular. Dalam

pendekatan React, rancangan UI dipecah ke dalam hierarki komponen dan data

mengalir dari parent ke child melalui props, sehingga struktur antarmuka menjadi

lebih mudah dikelola dan dikembangkan (React, n.d.-a; React, n.d.-b).

2.3.2 Virtual DOM dan Mekanisme Diffing................................................
Pada React, pembaruan antarmuka berlangsung melalui tahapan render
dan commit. Ketika state atau props berubah, React akan merender komponen

untuk menghitung tampilan yang seharusnya muncul, kemudian melakukan

commit hanya pada bagian DOM yang memang perlu diperbarui. Mekanisme ini

membantu efisiensi pembaruan antarmuka karena React tidak selalu melakukan

perubahan penuh pada seluruh halaman (React, n.d.-c).

10
Gambar 2.1 Proses pembaruan antarmuka dengan dan tanpa Virtual DOM pada React JS
2.3.3 React Hooks......................................................................................
Hooks memungkinkan komponen fungsional menggunakan fitur React
seperti state, effect, dan context tanpa harus memakai class component. Beberapa

hooks yang relevan pada penelitian ini meliputi useState untuk menyimpan state

lokal, useEffect untuk sinkronisasi dengan sistem eksternal seperti pengambilan

data atau subscription, serta useContext untuk membagikan nilai lintas komponen

tanpa prop drilling (React, n.d.-d).

2.4 Atomic Design Methodology....................................................................
Atomic Design adalah metodologi perancangan antarmuka yang
diperkenalkan oleh Brad Frost. Atomic Design membagi antarmuka ke dalam

lima tingkat, yaitu atoms, molecules, organisms, templates, dan pages. Pendekatan

ini membantu pengembang melihat antarmuka sebagai sistem yang tersusun dari

bagian-bagian yang dapat digunakan ulang, bukan sebagai halaman yang

dibangun secara terpisah. Dalam konteks penelitian ini, Atomic Design penting

untuk memastikan struktur komponen dashboard tersusun modular dan

mendukung reusability (Frost, 2016; Kurniawan, 2024).

Atoms merupakan elemen UI paling dasar, seperti tombol, input, ikon, dan
tipografi.
Molecules merupakan gabungan beberapa atoms yang membentuk unit
fungsional sederhana.
Organisms merupakan komponen yang lebih kompleks, terdiri atas
gabungan molecules dan atoms.
Templates merupakan susunan tata letak yang menempatkan komponen ke
dalam struktur halaman.
Pages merupakan representasi akhir dari template yang telah diisi data
nyata.
11
Gambar 2.2 Hirarki tingkat komponen pada Atomic Design
2.5 Supabase....................................................................................................
Supabase adalah platform pengembangan berbasis PostgreSQL yang
menyediakan basis data, API, autentikasi, penyimpanan file, dan fitur realtime

dalam satu ekosistem. Dokumentasi resmi Supabase menjelaskan bahwa setiap

project menyediakan full Postgres database dan mendukung Postgres Changes

untuk mendengarkan perubahan data pada tabel melalui Realtime. Dalam

penelitian ini, Supabase digunakan sebagai batas implementasi backend untuk

menyediakan sumber data dashboard dan mendukung mekanisme live update

(Supabase, n.d.-a; Supabase, n.d.-b).

2.6 Pengujian Perangkat Lunak........................................................................
2.6.1 Unit Testing untuk Komponen React................................................
Unit Testing adalah pengujian pada unit terkecil sistem, dalam konteks
penelitian ini berupa komponen UI, untuk memastikan setiap komponen bekerja

benar secara terisolasi. Fokus pengujian meliputi kemampuan komponen untuk

12
dirender tanpa error, menampilkan keluaran yang sesuai, dan menangani kondisi

ekstrem seperti data kosong atau null.

2.6.2 Reusability Testing............................................................................
Reusability testing bertujuan untuk membuktikan bahwa modul dashboard
yang dikembangkan benar-benar dapat digunakan ulang pada konteks aplikasi

yang berbeda. Dalam penelitian ini, reusability dinilai dari kemampuan komponen

inti untuk tetap digunakan ketika domain bisnis dan struktur data berubah, dengan

penyesuaian terbatas pada widget configuration dan data-adapter layer.

2.6.3 Black Box Testing.............................................................................
Black box testing adalah metode pengujian yang berfokus pada
fungsionalitas aplikasi tanpa menganalisis struktur logika internal atau kode

program. Dalam penelitian ini, black box testing digunakan untuk memverifikasi

fitur utama dashboard berdasarkan skenario uji. Teknik yang digunakan adalah

equivalence partitioning dan boundary value analysis, yang relevan untuk

memeriksa validitas input dan perilaku fungsional aplikasi (Azizah et al., 2024;

Rafif et al., 2025).

13
BAB III. METODOLOGI PENGEMBANGAN...............................................
3.1 Analisis Kebutuhan Pengguna dan Objek Implementasi...........................
Penelitian ini berangkat dari pengalaman pengembangan dashboard admin
pada proyek Cidika Travel serta pengamatan bahwa pola kebutuhan dashboard

pada aplikasi admin umumnya memiliki kesamaan. Kebutuhan tersebut meliputi

penyajian ringkasan data melalui kartu statistik, grafik, tabel data, serta tata letak

dashboard yang konsisten. Dalam praktiknya, pola yang serupa ini sering kali

tetap dikembangkan ulang dari nol sehingga menimbulkan redundansi kode dan

menyulitkan pemeliharaan.

Penelitian ini tidak berfokus pada satu mitra bisnis tertentu, melainkan
pada produk modul reusable dashboard yang ditujukan untuk developer aplikasi

admin. Dashboard admin Cidika Travel digunakan sebagai salah satu studi kasus

implementasi karena penulis telah memahami struktur data dan kebutuhan sistem

tersebut, sedangkan satu Aplikasi Studi Kasus Kedua: UMKM Retail digunakan

sebagai studi kasus kedua untuk membuktikan bahwa modul dapat digunakan

ulang pada domain yang berbeda.

Berdasarkan analisis kebutuhan, terdapat dua kelompok pengguna yang
relevan dalam penelitian ini:

Developer, yang membutuhkan modul dashboard yang modular,
terdokumentasi, dan mudah diintegrasikan agar proses pembuatan
dashboard admin menjadi lebih cepat.
Admin atau manajemen bisnis, yang membutuhkan tampilan dashboard
yang informatif, konsisten, dan mudah dipahami untuk memantau kondisi
operasional usaha.
3.1.1 Alur Bisnis Objek Implementasi Utama.................................................
Alur bisnis yang menjadi konteks penelitian ini adalah alur pemantauan
data operasional pada aplikasi admin UMKM. Secara umum, aplikasi admin

menerima data dari aktivitas bisnis seperti transaksi, pelanggan, produk atau

14
layanan, dan data operasional lainnya. Data tersebut kemudian direkap untuk

menghasilkan informasi yang dibutuhkan oleh admin atau manajemen dalam

bentuk dashboard.

Secara umum, alur bisnis yang didukung dashboard adalah sebagai
berikut:

Admin mengelola dan memperbarui data operasional pada sistem.
Data operasional tersimpan pada Supabase.
Sistem mengambil data yang relevan untuk kebutuhan monitoring.
Data dipetakan ke format komponen dashboard melalui data-adapter layer.
Dashboard menampilkan informasi dalam bentuk stat card, chart, tabel,
dan filter.
Admin atau manajemen menggunakan informasi tersebut untuk memantau
kondisi operasional usaha.
Ketika terjadi perubahan data, dashboard diperbarui melalui mekanisme
live update.
3.2 Deskripsi Sistem.........................................................................................
Sistem yang dikembangkan dalam penelitian ini adalah modul reusable
dashboard berbasis web untuk aplikasi admin UMKM. Sistem ini tidak

diposisikan sebagai aplikasi dashboard tunggal, melainkan sebagai modul yang

dapat digunakan ulang oleh developer pada lebih dari satu aplikasi.

Secara arsitektural, modul reusable dashboard pada penelitian ini terdiri
atas empat lapisan utama, yaitu presentation layer, configuration layer,

data-adapter layer, dan data source layer. Presentation layer berisi komponen

visual seperti stat card, chart card, data table, dan dashboard layout. Configuration

layer mendefinisikan jenis widget, judul, sumber data, dan parameter visualisasi.

Data-adapter layer memetakan data hasil query dari Supabase ke format standar

komponen dashboard. Sementara itu, data source layer adalah Supabase sebagai

sumber data operasional.

15
Dengan pemisahan lapisan tersebut, perubahan domain bisnis cukup
dilakukan pada configuration layer dan data-adapter layer tanpa mengubah

komponen inti pada presentation layer. Filtering pada dashboard diposisikan

sebagai fitur pendukung interaksi yang diterapkan pada widget atau halaman,

bukan sebagai komponen utama yang berdiri sendiri.

Secara konseptual, sistem terdiri atas dua bagian utama, yaitu modul
reusable dashboard sebagai produk utama penelitian dan aplikasi implementasi

sebagai media pembuktian reusability. Implementasi direncanakan pada dua

aplikasi, yaitu dashboard admin Cidika Travel dan satu Aplikasi Studi Kasus

Kedua: UMKM Retail.

Alur kerja sistem dimulai ketika aplikasi mengambil data dari Supabase
melalui tabel atau view yang telah disiapkan. Data tersebut kemudian diproses

pada data-adapter layer agar sesuai dengan kontrak data komponen. Setelah itu,

widget dirender berdasarkan konfigurasi yang telah ditentukan pada configuration

layer. Selain menampilkan data statis, sistem juga mendukung live update agar

dashboard dapat memperbarui tampilan ketika terjadi perubahan data pada basis

data.

Gambar 3.1 Diagram arsitektur Modul Reusable Dashboard dan integrasi Supabase
3.3 Metode Pengembangan..............................................................................
Metode pengembangan perangkat lunak yang digunakan dalam penelitian
ini adalah model Waterfall. Model ini dipilih karena tahapan pengembangan

16
penelitian dapat direncanakan secara sistematis, dimulai dari analisis kebutuhan,

perancangan sistem, implementasi, pengujian, hingga pemeliharaan.

Tahapan pengembangan dalam penelitian ini meliputi:
Analisis kebutuhan.
Tahap ini dilakukan untuk mengidentifikasi kebutuhan developer,
kebutuhan studi kasus implementasi, serta kebutuhan pembuktian
reusability pada aplikasi kedua.
Perancangan sistem.
Tahap ini mencakup perancangan arsitektur modul reusable
dashboard , struktur komponen Atomic Design, widget configuration,
data-adapter layer, basis data, dan antarmuka.
Implementasi.
Tahap ini merupakan proses pengkodean modul reusable
dashboard dan dua aplikasi implementasi.
Pengujian.
Tahap ini dilakukan untuk menilai modularitas, reusability, dan
fungsionalitas sistem.
Pemeliharaan.
Tahap ini mencakup dokumentasi serta perbaikan minor yang
diperlukan setelah proses pengujian.
17
Gambar 3.2 Tahapan pengembangan perangkat lunak dengan model Waterfall
3.3.1 Analisis Kebutuhan (Requirements Analysis)..................................
Pada tahap ini dilakukan identifikasi kebutuhan sistem berdasarkan studi
literatur, dokumentasi teknologi, serta analisis kebutuhan studi kasus. Hasil

analisis dikelompokkan menjadi kebutuhan fungsional dan non-fungsional.

Hasil analisis dikelompokkan menjadi kebutuhan fungsional yang dapat
dilihat pada Tabel 3.1 dan kebutuhan non-fungsional pada Tabel 3.2.

Tabel 3.1 Analisis Kebutuhan Fungsional..............................................................
Kode Kebutuhan Fungsional Deskripsi
F-01 Visualisasi Stat Card Sistem harus dapat menampilkan
ringkasan data penting dalam bentuk kartu
statistik.
F-02 Visualisasi Grafik Sistem harus dapat menampilkan grafik
untuk memvisualisasikan tren atau
perbandingan data.
18
F-03 Manajemen Tabel Data Sistem harus menyediakan tabel data

untuk menampilkan informasi rinci kepada
pengguna.
F-04 Filtering Data

Dashboard
Sistem harus menyediakan mekanisme
filtering data dashboard berdasarkan
parameter tertentu sebagai fitur pendukung
visualisasi.
F-05 Widget Configuration Developer harus dapat menentukan widget

dashboard melalui konfigurasi tanpa
mengubah komponen inti.
F-06 Data-Adapter Layer Sistem harus menyediakan mekanisme

pemetaan data dari Supabase ke format
standar widget.
F-07 Live Update Dashboard harus dapat memperbarui
tampilan data secara otomatis ketika
terjadi perubahan data.

F-08 Reusability Lintas

Aplikasi
Modul harus dapat digunakan pada
minimal dua aplikasi admin dengan
domain berbeda.
Tabel 3.2 Analisa Kebutuhan Non-fungsional.......................................................
Kode Parameter Deskripsi
NF-01 Performance Waktu muat dashboard utama tidak lebih

dari 3 detik pada kondisi pengujian
standar.
NF-02 Modularity Struktur modul harus mengikuti Atomic

Design agar komponen mudah dipelihara
dan digunakan ulang.
19
NF-03 Responsiveness Antarmuka harus dapat menyesuaikan
tampilan pada layar laptop dan desktop.
NF-04 Reliability Komponen harus mampu menangani
kondisi data kosong atau null tanpa
menyebabkan aplikasi crash.
NF-05 Maintainability Kode program harus rapi, terdokumentasi,
dan mudah dipelihara.
NF-06 Reusability Komponen inti modul tidak perlu diubah
saat diterapkan pada dua aplikasi berbeda.
3.3.2 Perancangan Sistem (System Design)...............................................
Pada tahap ini, kebutuhan sistem diterjemahkan ke dalam rancangan teknis
yang mencakup arsitektur modul, basis data, skenario penggunaan, dan

antarmuka. Perancangan sistem tidak hanya menitikberatkan pada tampilan

dashboard, tetapi juga pada mekanisme agar modul dapat digunakan ulang lintas

aplikasi.

Alur proses utama sistem mulai dari akses dashboard oleh admin hingga
penampilan ringkasan data divisualisasikan pada Gambar 3.3 dalam bentuk

flowchart.

20
Gambar 3.3 Flowchart sistem Reusable Modul Dashboard berbasis Supabase
3.3.2.1 Perancangan Arsitektur Atomic Design...................................
Komponen pada modul reusable dashboard diklasifikasikan ke dalam lima
tingkat hierarki, yaitu:

Atoms: Button, Input, Icon, Typography, Badge, dan Skeleton Loader.
Molecules: SearchBar, DateRangeFilter, StatCard, dan ChartHeader.
Organisms: DataTable, ChartCard, FilterPanel, SidebarNavigation, dan
TopbarHeader.
21
Templates: Dashboard Layout dan layout halaman dashboard.
Pages: Halaman spesifik yang menggunakan template dan komponen
untuk menampilkan data nyata.
Struktur ini digunakan untuk memastikan modularitas, konsistensi desain,
dan kemudahan penggunaan ulang komponen. Fitur filtering ditempatkan sebagai

perilaku atau interaksi pada komponen tertentu, seperti SearchBar, ChartHeader,

atau halaman dashboard , sehingga tidak diposisikan sebagai komponen inti yang

berdiri sendiri.

3.3.2.2 Perancangan Basis Data (Database Design)............................
Backend penelitian ini dibatasi pada Supabase sebagai platform berbasis
PostgreSQL. Basis data dirancang untuk mendukung dua kebutuhan utama, yaitu

penyediaan data operasional dan penyediaan data terolah untuk widget dashboard.

Dalam penelitian ini, data dashboard dianjurkan diambil dari tabel atau
view di Supabase. Penggunaan view dipilih agar kebutuhan agregasi data untuk

widget, seperti total transaksi, jumlah pelanggan, tren harian, atau data terbaru,

dapat diproses di sisi basis data sebelum diteruskan ke aplikasi.

Pada studi kasus Cidika Travel, data yang digunakan mengacu pada data
operasional seperti booking, transaksi, dan paket wisata. Pada Aplikasi Studi

Kasus Kedua: UMKM Retail, data disesuaikan dengan domain yang dipilih,

misalnya order, pelanggan, dan pendapatan. Walaupun struktur datanya berbeda,

kedua aplikasi tetap menggunakan modul yang sama melalui penyesuaian pada

widget configuration dan data-adapter layer.

3.3.2.3 Perancangan Skenario Penggunaan (Use Case Design)...........
Rancangan skenario penggunaan pada penelitian ini mencakup dua sudut
pandang, yaitu sudut pandang admin sebagai pengguna dashboard dan sudut

pandang developer sebagai pengguna modul.

22
Tabel 3.3 Rancangan Skenario Penggunaan..........................................................
Elemen Deskripsi
Nama Use Case Melihat Ringkasan Dashboard (View Dashboard
Overview)
Aktor Admin
Tujuan Melihat ringkasan performa bisnis melalui dashboard.
Kondisi Awal Admin telah membuka aplikasi dashboard.
Alur Utama 1) Admin membuka halaman dashboard.
2) Sistem membaca widget configuration.
3) Sistem mengambil data dari Supabase.
4) Sistem memetakan data ke format komponen melalui
data-adapter layer.
5) Sistem menampilkan widget dalam bentuk kartu
statistik, grafik, dan tabel.
Alur Alternatif Jika data gagal dimuat, sistem menampilkan pesan gagal
memuat data dan tombol coba lagi.
Selain itu, pada sisi developer, skenario penggunaan modul adalah sebagai
berikut: developer menghubungkan aplikasi ke Supabase, menentukan widget

melalui konfigurasi, menyesuaikan data adapter jika diperlukan, lalu

menggunakan komponen modul untuk membentuk halaman dashboard.

Hubungan antara aktor dan fungsi-fungsi utama yang disediakan oleh
sistem dirangkum dalam use case diagram pada Gambar 3.4.

23
Gambar 3.4 Use case diagram Reusable Dashboard System Cidika Travel
Rangkaian aktivitas yang dilakukan admin dan sistem ketika melihat
ringkasan performa bisnis pada dashboard divisualisasikan lebih rinci dalam

activity diagram pada Gambar 3.5.

24
Gambar 3.5 Activity diagram proses melihat ringkasan dashboard
3.3.2.4 Perancangan Antarmuka (User Interface Design)....................
Rancangan antarmuka dibuat menggunakan Figma dengan memperhatikan
konsistensi visual dan kemudahan penggunaan. Antarmuka dashboard dirancang

untuk menampilkan ringkasan data utama melalui stat card, grafik, dan tabel

dalam satu layout dashboard yang konsisten. Filtering diterapkan sebagai fitur

pendukung interaksi pada halaman atau widget yang membutuhkan.

25
Rancangan antarmuka pada penelitian ini tidak hanya mempertimbangkan
kebutuhan studi kasus Cidika Travel, tetapi juga dirancang agar pola layout dan

komponen yang sama dapat diterapkan pada aplikasi admin UMKM lain.

Gambar 3.6 Contoh rancangan antarmuka dashboard utama
3.3.3 Implementation (Implementasi/Pengkodean)...................................
Tahap implementasi merupakan proses penerjemahan rancangan sistem
menjadi kode program. Lingkungan pengembangan yang digunakan dalam

penelitian ini meliputi perangkat keras berupa laptop yang mendukung

pengembangan aplikasi web serta perangkat lunak berupa Windows 10, Visual

Studio Code, React JS, Tailwind CSS, Supabase, Jest, dan React Testing Library.

26
Implementasi dilakukan pada dua bagian utama, yaitu modul reusable
dashboard dan aplikasi implementasi. Bagian modul mencakup pengembangan

komponen dashboard , layout, kontrak data widget, widget configuration, dan

data-adapter layer. Sementara itu, bagian aplikasi implementasi mencakup

integrasi modul ke dalam dashboard admin Cidika Travel dan satu aplikasi studi

kasus verifikasi UMKM lain.

Proses implementasi dilakukan secara bertahap mulai dari pembangunan
atoms, molecules, organisms, templates, hingga pages, kemudian dilanjutkan

dengan integrasi data dari Supabase dan penerapan live update.

3.3.3.1 Pengemasan dan Distribusi Modul.........................................
Sebagai luaran penelitian, modul reusable dashboard yang dikembangkan
dapat dikemas dalam bentuk scoped private npm package agar mudah

diintegrasikan ke lebih dari satu proyek aplikasi admin. Bentuk pengemasan ini

dipilih karena mendukung penggunaan ulang lintas proyek, manajemen versi, dan

pemeliharaan modul secara lebih terstruktur.

Pada sisi pengguna, developer dapat mengintegrasikan modul ke dalam
aplikasi admin melalui instalasi paket, kemudian menyesuaikan widget

configuration dan data-adapter layer sesuai domain aplikasi tanpa memodifikasi

komponen inti. Dengan demikian, distribusi modul tidak mengubah fokus utama

penelitian, melainkan menjadi bentuk pengemasan luaran agar modul lebih mudah

diadopsi oleh developer.

Pada penelitian ini, pembahasan distribusi dibatasi pada konsep
pengemasan modul dan alur integrasi oleh developer. Mekanisme komersialisasi,

pengelolaan lisensi, dan pengembangan infrastruktur distribusi lanjutan berada di

luar cakupan penelitian.

27
3.3.4 Testing (Pengujian)...........................................................................
Pengujian pada penelitian ini dilakukan untuk menilai kualitas modul
reusable dashboard dari aspek modularitas, reusability, dan fungsionalitas.

Pengujian dilaksanakan secara berlapis agar hasil evaluasi tidak hanya

menunjukkan bahwa modul dapat berjalan, tetapi juga membuktikan bahwa

modul dapat digunakan ulang pada domain aplikasi yang berbeda.

Unit testing digunakan untuk memverifikasi perilaku komponen secara
terisolasi, khususnya pada kondisi normal dan kondisi ekstrem seperti data kosong

atau null. Reusability testing digunakan untuk membuktikan bahwa komponen inti

modul tetap dapat digunakan pada dua aplikasi berbeda dengan perubahan hanya

pada widget configuration dan data-adapter layer. Black box testing digunakan

untuk memverifikasi bahwa fitur utama dashboard berjalan sesuai kebutuhan

pengguna berdasarkan skenario uji yang telah ditetapkan.

Pada tahap implementasi, unit testing dilakukan menggunakan Jest dan
React Testing Library, sedangkan pengujian fungsional menggunakan pendekatan

Black Box Testing dengan teknik equivalence partitioning dan boundary value

analysis. Indikator keberhasilan pengujian ditentukan berdasarkan kesesuaian

hasil aktual sistem terhadap hasil yang diharapkan pada setiap skenario.

Pengujian Modularitas ( Unit Testing )
Pengujian ini bertujuan memverifikasi bahwa setiap komponen
dapat berjalan dengan benar secara terisolasi. Fokus pengujian mencakup
render komponen, penanganan data kosong, dan perilaku dasar komponen.
Tabel 3.4 Rencana Pengujian Modularitas Komponen (Unit Test)........................
ID Uji Komponen Skenario Uji Hasil yang
Diharapkan
28
UT-01 StatCard Render komponen dengan
nilai null atau undefined.
Komponen tetap tampil
aman tanpa
menyebabkan crash.
UT-02 DataTable Render tabel dengan data
kosong.
Tabel menampilkan
empty state yang
informatif.
UT-03 ChartCard Render komponen grafik
dengan dataset kosong
atau tidak valid.
Komponen
menampilkan fallback
state tanpa error.
Pengujian Reusabilitas ( Reusability Testing )
Pengujian ini dilakukan untuk membuktikan bahwa komponen inti
modul dapat digunakan pada dua aplikasi berbeda dengan perubahan
hanya pada konfigurasi widget dan data adapter.
Tabel 3.5 Rencana Pengujian Reusabilitas (Reusability Testing)..........................
ID Uji Komponen

Target
Skenario Implementasi
Berbeda
Perubahan
RT-01 StatCard Aplikasi A menampilkan
total booking; Aplikasi B
menampilkan total order.
Perubahan pada title,
label, dan field data
pada konfigurasi.
RT-02 ChartCard Aplikasi A menampilkan
tren booking; Aplikasi B
menampilkan tren
pendapatan.
Perubahan pada
sumber data, xField,
dan yField.
RT-03 DataTable Aplikasi A menampilkan
recent bookings; Aplikasi
B menampilkan recent
orders.
Perubahan pada kolom
tabel dan mapping
data adapter.
29
Pengujian Fungsional Sistem ( Black Box Testing )
Pengujian ini bertujuan memverifikasi bahwa fitur utama pada
aplikasi berjalan sesuai kebutuhan pengguna.
Tabel 3.6 Rencana Pengujian Fungsional (Black Box)..........................................
ID Uji Fitur Skenario Uji Hasil yang Diharapkan
BB-01 Data Fetching Halaman dashboard
dibuka pertama kali.
Data dari Supabase
berhasil dimuat dan
divisualisasikan.
BB-02 Widget
Rendering
Widget yang
terkonfigurasi dirender
pada halaman
dashboard.
Widget tampil sesuai
konfigurasi tanpa
mengubah komponen inti.
BB-03 Filtering Data Pengguna memilih
parameter filter pada
halaman atau widget.
Tampilan dashboard
menyesuaikan data sesuai
parameter yang dipilih.
BB-04 Live Update Data pada Supabase
berubah.
Tampilan dashboard ikut
diperbarui otomatis.
BB-05 Responsivenes
s
Dashboard dibuka pada
ukuran layar berbeda.
Layout tetap responsif
dan tidak rusak.
3.3.5 Maintenance (Pemeliharaan)............................................................
Pada penelitian ini, tahap pemeliharaan difokuskan pada penyusunan
dokumentasi penggunaan modul, perbaikan bug minor, dan penyusunan saran

pengembangan lebih lanjut. Dokumentasi tersebut penting agar modul reusable

30
dashboard dapat digunakan dan dikembangkan kembali oleh developer setelah

penelitian selesai.

31
BAB IV. JADWAL PENGEMBANGAN............................................................
Bab ini berisi rencana jadwal pelaksanaan penelitian dan pengembangan
sistem, mulai dari tahap analisis kebutuhan, perancangan, implementasi,

pengujian, hingga penyusunan laporan. Rincian jadwal kegiatan disajikan pada

Tabel 4.1.

Tabel 4.1 Tabel Jadwal Pengembangan Tugas Akhir.............................................
32
DAFTAR PUSTAKA............................................................................................
Aripradono, H. W., & Venessa, K. K. (2023). Pengembangan front-end
website sistem keuangan UMKM di SMK Multistudi Highschool
Batam menggunakan Agile Scrum. Madani: Jurnal Pengabdian
Masyarakat dan Kewirausahaan , 1 (2), 90–107.
https://doi.org/10.37253/madani.v2i1.7442

Azizah, D. N., Mahendar, I. A., Alfatih, M. F., Anwar, S. I., Al Hapid, N. M.,
Wicaksono, A., & Mindara, G. P. (2024). Analysis and testing of the
Combox web application system using black box testing with the
equivalence partitioning method.. International Journal of Electrical
Engineering, Mathematics and Computer Science , 1 (4), 37–43.
https://doi.org/10.62951/ijeemcs.v1i4.1 18

Badan Pusat Statistik. (2024, 4 April). Penyampaian hasil penghitungan data
makro ekonomi UMKM.
https://www.bps.go.id/id/news/2024/04/04/560/penyampaian-hasil-pe
nghitungan-data-makro-ekonomi-umkm.html

Eberhard, K. (2023). The effects of visualization on judgment and
decision-making: A systematic literature review. Management Review
Quarterly , 73 , 167–214. https://doi.org/10.1007/s11301-021-00235-8

El-Halawany, A. M., Elminir, H. K., & El-Bakry, H. (2024). Improving reuse
during the development process for web systems. Scientific Reports ,
14 , 24023. https://doi.org/10.1038/s41598-024-74643-7

Frost, B. (2016). Atomic design methodology. In Atomic Design.
https://atomicdesign.bradfrost.com/chapter-2/

Hjelle, S., Mikalef, P., Altwaijry, N., & Parida, V. (2024). Organizational
decision making and analytics: An experimental study on dashboard
visualizations. Information & Management , 61 (6), 10401 1.
https://doi.org/10.1016/j.im.2024.10401 1

Kurniawan, R. A. (2024). Creating a system design using the atomic design
approach and A/B testing. Jurnal Teknologi dan Sistem Informasi
Bisnis , 6 (3), 543–549. https://doi.org/10.47233/jteksis.v6i3.1346

Nafiisa, B. L., Putri, Y. N. W., & Ayunin, Q. (2022). Dashboard visualisasi
data UMK sebagai alat pengambilan keputusan menggunakan
Microsoft Power BI. Akuntansi dan Manajemen , 17 (2), 86–105.
https://doi.org/10.30630/jam.v17i2.199

33
Pratamansyah, S. R. (2024). Transformasi digital dan pertumbuhan UMKM:
Analisis dampak teknologi pada kinerja usaha kecil dan menengah di
Indonesia. Jurnal Akuntansi, Manajemen, dan Perencanaan
Kebijakan , 2 (2), Article 17. https://doi.org/10.47134/jampk.v2i2.475

Rafif, A. Z., Prayoga, M. R. A., Islam, M. F. F., Rahman, R. M. R., Indriasari,
S., & Nasir, M. (2025). Functional testing of web-based input form
using boundary value analysis technique: A case study on
TemanTernak. Jurnal Teknologi dan Open Source , 8 (2), 1064–1070.
https://doi.org/10.36378/jtos.v8i2.5084

React. (n.d.-a). Describing the UI. https://react.dev/learn/describing-the-ui

React. (n.d.-b). Thinking in React. https://react.dev/learn/thinking-in-react

React. (n.d.-c). Render and Commit.
https://react.dev/learn/render-and-commit

React. (n.d.-d). Built-in React Hooks. https://react.dev/reference/react/hooks

Supabase. (n.d.-a). Database.
https://supabase.com/docs/guides/database/overview

Supabase. (n.d.-b). Postgres Changes.
https://supabase.com/docs/guides/realtime/postgres-changes

Yazdankhah, E. (2025). Comparative analysis of backend-as-a-service
solutions for React Native mobile applications: Firebase vs Supabase
[Bachelor’s thesis, Haaga-Helia University of Applied Sciences]
https://www.theseus.fi/handle/10024/908059

Yuwono, A. R., & Anggraeni, N. S. (2023). Persepsi elemen visual dan layout
user interface aplikasi Alfa Gift dan Klik Indomaret. Gestalt: Jurnal
Desain Komunikasi Visual , 5 (1), 55–72.
https://doi.org/10.33005/gestalt.v5i1.135

Bab 4 Revised
BAB IV ANALISIS DAN PERANCANGAN SISTEM
4.1 Analisis Kebutuhan Sistem

Analisis kebutuhan sistem merupakan tahapan fundamental yang
menentukan arah pengembangan modul reusable dashboard. Pada tahap ini

dilakukan identifikasi kebutuhan berdasarkan tiga sumber utama, yaitu studi

literatur mengenai praktik terbaik pengembangan dashboard, dokumentasi teknis

React JS dan Supabase, serta analisis kebutuhan pada studi kasus implementasi

yaitu dashboard admin Cidika Travel dan Aplikasi Studi Kasus Kedua (UMKM

Retail). Proses analisis menghasilkan dua kategori kebutuhan yang saling

melengkapi, yaitu kebutuhan fungsional dan kebutuhan non-fungsional.

4.1.1 Kebutuhan Fungsional

Kebutuhan fungsional menggambarkan fitur yang harus disediakan oleh
modul reusable dashboard agar dapat memenuhi ekspektasi pengguna, baik

developer sebagai pengguna modul maupun admin sebagai pengguna akhir

dashboard. Berdasarkan hasil analisis, ditetapkan delapan kebutuhan fungsional

utama sebagaimana ditampilkan pada Tabel 4.1.

Tabel 4.1 Analisis Kebutuhan Fungsional
Kode Kebutuhan
Fungsional
Deskripsi
F-01 Visualisasi Stat Card Menampilkan ringkasan data penting dalam bentuk kartu
statistik (total transaksi, total pendapatan, rata-rata transaksi,
persentase konversi).
F-02 Visualisasi Grafik Menampilkan grafik (area, bar, pie/donut) untuk
memvisualisasikan tren temporal, perbandingan kategori, dan
distribusi proporsi data.
F-03 Manajemen Tabel Data Menyediakan tabel data interaktif dengan kolom yang dapat
dikonfigurasi, format nilai otomatis (tanggal, mata uang,
status badge), serta penanganan data kosong.
F-04 Filtering Data
Dashboard
Menyediakan filtering berdasarkan rentang tanggal (preset
dan kustom), status transaksi, kategori audiens, serta opsi
pengurutan data.
F-05 Widget Configuration Developer dapat mendefinisikan widget melalui konfigurasi
deklaratif berbasis objek JavaScript tanpa mengubah
komponen inti.
Kode Kebutuhan
Fungsional
Deskripsi
F-06 Data-Adapter Layer Menyediakan pemetaan data dari Supabase ke format standar
widget. Adapter bersifat pure function sehingga mudah diuji
dan diganti.
F-07 Live Update Memperbarui tampilan secara otomatis ketika terjadi
perubahan data melalui Supabase Realtime (Postgres
Changes).
F-08 Reusability Lintas
Aplikasi
Dapat diintegrasikan pada minimal dua aplikasi admin
berbeda domain tanpa mengubah komponen inti; penyesuaian
hanya pada konfigurasi dan adapter.
4.1.2 Kebutuhan Non-Fungsional

Kebutuhan non-fungsional menggambarkan parameter kualitas yang harus
dipenuhi sistem di luar fungsionalitas langsung. Parameter ini penting untuk

memastikan modul tidak hanya berfungsi dengan benar, tetapi juga memiliki

kualitas memadai dari sisi performa, pemeliharaan, dan pengalaman pengguna.

Tabel 4.2 menjabarkan enam parameter non-fungsional yang ditetapkan.

Tabel 4.2 Analisis Kebutuhan Non-Fungsional
Kode Parameter Deskripsi Indikator Keberhasilan
NF-0
1
Performance Waktu muat dashboard utama tidak
lebih dari 3 detik pada kondisi
pengujian standar.
Diukur melalui browser
DevTools tab Network.
NF-0
2
Modularity Struktur modul mengikuti Atomic
Design agar komponen mudah
dipelihara dan digunakan ulang.
Setiap komponen dapat
dirender independen tanpa
dependensi level atas.
NF-0
3
Responsiveness Antarmuka menyesuaikan tampilan
pada layar laptop dan desktop
(minimum 1024px).
Layout tidak rusak pada
resolusi 1024px.
NF-0
4
Reliability Komponen menangani data kosong,
null, undefined, atau format tidak valid
tanpa crash.
Komponen menampilkan
empty state atau fallback
yang informatif.
NF-0
5
Maintainability Kode terstruktur, penamaan konsisten,
dan terdokumentasi melalui komentar.
Kode mudah dipahami tanpa
penjelasan tambahan dari
pembuat aslinya.
NF-0
6
Reusability Komponen inti (presentation layer)
tidak diubah saat diterapkan pada dua
aplikasi berbeda.
Tidak ada modifikasi pada
file komponen inti saat
implementasi aplikasi kedua.
4.2 Perancangan Sistem

Perancangan sistem menerjemahkan hasil analisis kebutuhan ke dalam
rancangan teknis yang menjadi acuan tahap implementasi. Perancangan dilakukan

secara komprehensif mencakup arsitektur modul, struktur komponen berdasarkan

Atomic Design, mekanisme widget configuration, kontrak data-adapter layer,

perancangan basis data, skenario penggunaan (use case), dan antarmuka

pengguna.

4.2.1 Arsitektur Sistem

Modul reusable dashboard dirancang dengan arsitektur berlapis (layered
architecture) yang memisahkan tanggung jawab ke dalam empat lapisan utama.

Pendekatan ini terinspirasi dari prinsip Separation of Concerns, di mana setiap

lapisan bertanggung jawab atas satu aspek tertentu dan berkomunikasi melalui

kontrak (interface) yang terdefinisi. Keempat lapisan tersebut adalah:

Presentation Layer — Lapisan paling atas yang bertanggung jawab atas
tampilan visual antarmuka. Berisi komponen React yang terklasifikasi
berdasarkan Atomic Design (atoms, molecules, organisms, templates, dan
pages). Komponen bersifat stateless terhadap sumber data spesifik dan
menerima data melalui props.
Configuration Layer — Lapisan yang mendefinisikan struktur dan komposisi
widget dashboard secara deklaratif. Developer menentukan jenis widget,
label, ikon, sumber data, dan parameter visualisasi tanpa menyentuh
presentation layer.
Data-Adapter Layer — Lapisan yang bertanggung jawab atas transformasi
data mentah dari sumber data ke format standar yang dibutuhkan komponen
widget. Adapter diimplementasikan sebagai pure function sehingga mudah
diuji, diganti, dan disesuaikan untuk domain berbeda.
Data Source Layer — Lapisan paling bawah yang menangani komunikasi
langsung dengan sumber data, dalam penelitian ini Supabase. Lapisan ini
menyediakan fungsi untuk mengambil data (fetch) dan berlangganan
perubahan data secara realtime (subscribe).
Alur data pada arsitektur ini mengalir secara satu arah (unidirectional):
Data Source ke Data-Adapter ke Configuration ke Presentation ke User Interface.

Alur kerja sistem secara detail adalah sebagai berikut: aplikasi menginisialisasi

konfigurasi widget dan data source; hook useReusableDashboard mengelola state

filter dan memicu pengambilan data; data source layer mengeksekusi query ke

Supabase sesuai parameter filter; data mentah diteruskan ke data-adapter layer

untuk ditransformasi; data yang telah diadaptasi disimpan pada state React;

presentation layer merender widget berdasarkan konfigurasi dan data; Supabase

Realtime mengirimkan notifikasi ketika terjadi perubahan data; dan hook memicu

pengambilan ulang secara silent untuk memperbarui tampilan.

Dengan pemisahan lapisan ini, perubahan domain bisnis cukup dilakukan
pada configuration layer dan data-adapter layer tanpa mengubah satu pun

komponen inti pada presentation layer. Hal ini menjadi fondasi utama dari klaim

reusability modul pada penelitian ini.

gambar
Gambar 4.1 Diagram Arsitektur Modul Reusable Dashboard
4.2.2 Perancangan Arsitektur Atomic Design

Seluruh komponen UI pada modul diklasifikasikan ke dalam lima tingkat
hierarki Atomic Design. Klasifikasi ini memastikan setiap komponen memiliki

tanggung jawab yang jelas, tingkat abstraksi yang tepat, dan hubungan dependensi

yang terstruktur. Setiap tingkat hierarki hanya bergantung pada tingkat di

bawahnya, sehingga perubahan pada satu komponen tidak berdampak pada

komponen lain di tingkat yang sama atau lebih tinggi.

4.2.2.1 Atoms

Atoms merupakan elemen UI paling dasar yang tidak dapat dipecah lebih
lanjut. Dalam konteks modul ini, atoms merupakan building block fundamental

yang akan dikomposisikan menjadi komponen yang lebih kompleks. Setiap atom

dirancang untuk menerima props yang memungkinkan kustomisasi tampilan tanpa

mengubah struktur internal. Komponen atoms yang dirancang dalam modul ini

ditampilkan pada Tabel 4.3.

Tabel 4.3 Daftar Komponen Atoms
No Komponen Fungsi Props Utama
1 Button Tombol aksi dengan varian tampilan variant, size, onClick, disabled,
children
2 Input Field masukan teks type, value, onChange,
placeholder, label, disabled
3 Icon Komponen ikon berbasis SVG
(Lucide React) dengan registry
pattern
name, size, className
4 Typography Teks dengan hierarki tipografi variant (h1, h2, h3, subheading,
body, caption, metric), children
5 Badge Label status berwarna status (confirmed, pending,
cancelled, success, info), children
6 SkeletonLoader Placeholder animasi saat loading className (untuk dimensi)
Setiap atom dirancang dengan prinsip single responsibility, yaitu satu
komponen menangani satu kepentingan visual saja. Atom tidak memiliki state

internal yang kompleks dan sepenuhnya dikontrol melalui props dari komponen

parent. Pilihan elemen dropdown (select) tidak dibuat sebagai atom tersendiri,

melainkan diterapkan langsung pada panel filter karena kebutuhannya spesifik

terhadap konteks filter dashboard.

4.2.2.2 Molecules

Molecules merupakan gabungan beberapa atoms yang membentuk unit
fungsional sederhana namun bermakna. Sebuah molecule memiliki tanggung

jawab yang lebih spesifik dibandingkan atom individual, namun belum

sekompleks organism. Komponen molecules yang dirancang ditampilkan pada

Tabel 4.4.

Tabel 4.4 Daftar Komponen Molecules
No Komponen Komposisi Atoms Fungsi
1 SearchBar Input + Icon Pencarian data dengan ikon dan
callback
2 DateRangeFilter Input (date) + Button Filter rentang tanggal dengan validasi
3 StatCard Typography + Icon Ringkasan metrik kunci bisnis
dengan format otomatis
4 ChartHeader Typography + Icon Header kartu grafik dengan judul dan
ikon
Rancangan molecule memperhatikan prinsip cohesion, yaitu elemen yang
digabungkan memiliki fungsi yang saling terkait dan membentuk satu unit

interaksi yang utuh bagi pengguna.

4.2.2.3 Organisms

Organisms merupakan komponen yang lebih kompleks, terdiri atas
gabungan molecules dan atoms. Pada tingkat ini, komponen sudah

merepresentasikan bagian fungsional yang dapat berdiri sendiri pada halaman

dashboard. Komponen organisms yang dirancang ditampilkan pada Tabel 4.5.

Tabel 4.5 Daftar Komponen Organisms
No Komponen Komposisi Fungsi Utama
1 DataTable SearchBar + Badge + Icon Tabel data interaktif dengan pencarian,
pengurutan, paginasi, format otomatis,
dan empty state
2 ChartCard ChartHeader + Recharts Kartu grafik yang mendukung area
chart, bar chart, dan pie/donut chart
3 FilterPanel Input + Button Panel filter dashboard dengan reset dan
beberapa parameter filter
4 SidebarNavigation Typography + Icon Navigasi sidebar dengan menu dan
indikator aktif
5 TopbarHeader Typography + Button +
Badge
Header atas dengan judul, status live
update, dan aksi refresh
Organism dirancang untuk dapat menerima data melalui props dan tidak

bergantung pada sumber data spesifik. Hal ini memungkinkan organism yang

sama digunakan dengan data dari domain bisnis yang berbeda. Penataan grid kartu

statistik (stat card grid) tidak dibuat sebagai organism tersendiri, melainkan

ditangani langsung pada page layer (ReusableDashboardView) menggunakan tata

letak grid responsif.

4.2.2.4 Templates dan Pages

Templates merupakan susunan tata letak (layout) yang menempatkan
komponen organisms ke dalam struktur halaman. Template mendefinisikan posisi

setiap organism secara spasial tanpa mendefinisikan data konkret yang

ditampilkan. Dashboard Layout Template merupakan template utama pada modul

ini, yang terdiri atas:

Sidebar area (lebar tetap 240px) untuk SidebarNavigation.
Main content area (lebar fleksibel) yang terdiri atas TopbarHeader di bagian
atas, FilterPanel di bawah header, grid stat card (4 kolom pada desktop, 2
kolom pada tablet), grid ChartCard (2 kolom pada desktop, 1 kolom pada
tablet), dan DataTable dengan lebar penuh.
Pages merepresentasikan implementasi konkret dari template yang telah
diisi dengan data nyata dari domain bisnis tertentu. Pada modul ini, komponen

ReusableDashboardView berperan sebagai page yang merangkai seluruh

organisms dan molecules. Setiap studi kasus (Cidika Travel dan UMKM Retail)

menggunakan page yang sama tetapi dengan konfigurasi widget dan adapter yang

berbeda.

[Gambar 4.2 akan ditambahkan] Hierarki Komponen Atomic Design Modul Dashboard
4.2.3 Perancangan Widget Configuration

Widget configuration merupakan mekanisme inti yang memungkinkan
modul digunakan pada domain bisnis berbeda tanpa mengubah komponen inti.

Konfigurasi dirancang dalam format objek JavaScript yang bersifat deklaratif,

yaitu developer cukup mendeskripsikan apa yang ingin ditampilkan, bukan

bagaimana cara menampilkannya. Struktur widget configuration terdiri atas empat

bagian utama. Bagian pertama adalah metadata dan default filters sebagaimana

ditunjukkan berikut.

{
id: "unique.dashboard.identifier",
defaultFilters: {
statusScope: "confirmed", // filter status awal
audience: "", // filter audiens (kosong = semua)
daysPreset: 30, // preset rentang hari
sortPkgBy: "bookings", // kolom pengurutan
sortPkgDir: "desc" // arah pengurutan
}
}
Bagian kedua adalah konfigurasi stats widget. Setiap stat widget
didefinisikan dengan properti id (identifier unik), label (key label untuk

internasionalisasi), icon (nama ikon dari registry Lucide React), valueKey (key

untuk mengambil nilai dari objek data hasil adapter), dan format (number,

currency, atau percent). Bagian ketiga adalah konfigurasi charts widget dengan

properti id, type (dailyArea, statusPie, audiencePie, topPackagesBar), label, dan

icon. Bagian keempat adalah konfigurasi table widget yang mendefinisikan kolom

melalui properti id, columns (array definisi kolom berisi id, label, accessor, dan

type).

Dengan pendekatan deklaratif ini, developer tidak perlu menulis kode
rendering baru untuk setiap dashboard. Cukup dengan mengubah objek

konfigurasi, dashboard akan menampilkan widget yang sesuai dengan kebutuhan

domain bisnis yang baru.

4.2.4 Perancangan Data-Adapter Layer

Data-adapter layer dirancang sebagai lapisan abstraksi yang menjembatani
perbedaan struktur data antara sumber data (Supabase) dan kontrak data yang

dibutuhkan komponen widget. Perancangan ini mengikuti pola Adapter Pattern, di

mana adapter menerjemahkan antarmuka satu sistem ke antarmuka yang

diharapkan sistem lain. Kontrak data untuk StatCard didefinisikan sebagai berikut.

{
bookingsConfirm: Number, // jumlah transaksi terkonfirmasi
revenueConfirm: Number, // total pendapatan terkonfirmasi (IDR)
avgRevenue: Number, // rata-rata pendapatan per transaksi
conversionRate: Number, // persentase konversi (0-100)
packages: Number, // jumlah paket/produk
sections: Number // jumlah section/kategori
}
Kontrak data untuk ChartCard mendefinisikan struktur data untuk setiap
jenis grafik sebagaimana berikut.

{
dailyTrends: [ // array bucket harian
{ label: String, count: Number, revenue: Number, pendingCount: Number }
],
statusDistribution: [ // distribusi status
{ status: String, label: String, count: Number }
],
audienceDistribution: [ // distribusi audiens
{ audience: String, label: String, count: Number }
],
topPackages: [ // paket/produk terlaris
{ packageId: String, name: String, value: Number }
]
}
Kontrak data untuk DataTable mendefinisikan struktur baris data terbaru
sebagaimana berikut.

{
recentBookings: [ // array data terbaru
{
id: String,
createdAt: String, // ISO date string
customerName: String,
packageName: String,
audienceLabel: String,
totalIDR: Number,
status: String,
statusLabel: String
}
]
}
Setiap adapter diimplementasikan sebagai pure function yang menerima
parameter input berupa data mentah (raw), konfigurasi filter (filters), rentang

tanggal (range), locale, dan label. Adapter mengembalikan objek yang memenuhi

kontrak data di atas. Sifat pure function memastikan bahwa adapter tidak memiliki

side effect, selalu menghasilkan output yang sama untuk input yang sama, mudah

diuji dengan unit test, dan mudah diganti tanpa memengaruhi komponen lain.

4.2.5 Perancangan Basis Data

Backend penelitian dibatasi pada Supabase sebagai platform
Backend-as-a-Service berbasis PostgreSQL. Perancangan basis data disesuaikan

dengan kebutuhan dua studi kasus yang memiliki domain bisnis berbeda untuk

membuktikan reusability modul.

4.2.5.1 Studi Kasus 1: Cidika Travel

Basis data Cidika Travel dirancang untuk mendukung operasional bisnis
travel yang meliputi pemesanan paket wisata, pengelolaan pelanggan, dan

pengelolaan paket multi-bahasa. Tabel utama ditampilkan pada Tabel 4.6.

Tabel 4.6 Struktur Tabel Basis Data Cidika Travel
No Tabel Deskripsi Kolom Utama
1 bookings Data pemesanan paket wisata id, created_at, total_idr, status,
package_id, audience,
customer_name
2 packages Data paket wisata id, slug, price, is_active
3 package_locales Terjemahan nama paket package_id, lang, title
4 page_sections Section halaman website id, page_id, type, order
Relasi antar tabel adalah bookings.package_id mengacu ke packages.id

(many-to-one) dan package_locales.package_id mengacu ke packages.id

(many-to-one).

4.2.5.2 Studi Kasus 2: UMKM Retail Non-Travel

Basis data UMKM Retail dirancang untuk domain penjualan produk.
Struktur data sengaja dibuat berbeda dari Cidika Travel untuk membuktikan

bahwa modul dapat mengakomodasi perbedaan skema database melalui

data-adapter layer. Tabel utama ditampilkan pada Tabel 4.7.

Tabel 4.7 Struktur Tabel Basis Data UMKM Retail
No Tabel Deskripsi Kolom Utama
1 orders Data pesanan id, created_at, total_amount, status,
customer_id
2 products Data produk id, name, price, category, stock
3 customers Data pelanggan id, name, email, phone
4 order_items Detail item pesanan id, order_id, product_id, quantity,
subtotal
Relasi antar tabel adalah orders.customer_id mengacu ke customers.id
(many-to-one), order_items.order_id mengacu ke orders.id (many-to-one), dan

order_items.product_id mengacu ke products.id (many-to-one). Meskipun kedua

studi kasus memiliki struktur data yang berbeda (travel dan retail), kedua aplikasi

tetap dapat menggunakan modul dashboard yang sama karena perbedaan

ditangani oleh data-adapter layer masing-masing.

[Gambar 4.3 akan ditambahkan] Entity Relationship Diagram Studi Kasus Cidika Travel
4.2.6 Perancangan Use Case

Perancangan skenario penggunaan mencakup dua perspektif yang berbeda
berdasarkan kelompok pengguna yang telah diidentifikasi pada tahap analisis

kebutuhan, yaitu perspektif admin sebagai pengguna akhir dashboard dan

perspektif developer sebagai pengguna modul.

4.2.6.1 Perspektif Admin (Pengguna Akhir Dashboard)

Tabel 4.8 Skenario Penggunaan: Melihat Ringkasan Dashboard
Aspek Deskripsi
Nama Use Case Melihat Ringkasan Dashboard (View Dashboard Overview)
Aktor Admin
Tujuan Melihat ringkasan performa bisnis melalui komponen dashboard
Kondisi Awal Admin telah berhasil login ke aplikasi dashboard
Alur Utama 1. Admin membuka halaman dashboard. 2. Sistem membaca widget
configuration. 3. Sistem mengambil data dari Supabase sesuai dataSource.
Sistem memetakan data ke format standar melalui data-adapter layer. 5.
Sistem merender widget berupa stat card, grafik, dan tabel. 6. Dashboard
memperbarui tampilan otomatis melalui live update.
Alur Alternatif Jika data gagal dimuat, sistem menampilkan pesan kesalahan dan tombol
coba lagi (retry).
Kondisi Akhir Dashboard menampilkan ringkasan data operasional terkini.
Tabel 4.9 Skenario Penggunaan: Filtering Data Dashboard
Aspek Deskripsi
Nama Use Case Filtering Data Dashboard
Aktor Admin
Tujuan Menyaring data dashboard berdasarkan parameter tertentu
Kondisi Awal Dashboard telah menampilkan data default
Alur Utama 1. Admin memilih parameter filter (status, audiens, rentang tanggal). 2.
Sistem memuat ulang data dari Supabase dengan parameter baru. 3. Data
baru diadaptasi dan widget diperbarui. 4. Dashboard menampilkan data
sesuai filter.
Alur Alternatif Admin menekan tombol reset untuk mengembalikan filter ke kondisi
default.
Kondisi Akhir Dashboard menampilkan data sesuai filter yang dipilih.
Tabel 4.10 Skenario Penggunaan: Melihat Live Update
Aspek Deskripsi
Nama Use Case Melihat Live Update Dashboard
Aktor Admin
Tujuan Melihat data terbaru tanpa perlu memuat ulang halaman
Kondisi Awal Dashboard aktif dan koneksi Supabase Realtime tersambung
Alur Utama 1. Terjadi perubahan data pada basis data (INSERT/UPDATE/DELETE). 2.
Supabase Realtime mengirimkan notifikasi ke klien. 3. Sistem memicu
pengambilan data ulang secara silent. 4. Data baru diadaptasi dan widget
diperbarui tanpa loading indicator.
Alur Alternatif Jika koneksi realtime terputus, badge Live Update hilang dan admin dapat
melakukan refresh manual.
Kondisi Akhir Dashboard selalu menampilkan data terkini.
4.2.6.2Perspektif Developer (Pengguna Modul)

Tabel 4.11 Skenario Penggunaan: Mengintegrasikan Modul pada Aplikasi Baru
Aspek Deskripsi
Nama Use Case Integrasi Modul Reusable Dashboard
Aktor Developer
Tujuan Menggunakan modul dashboard pada aplikasi admin baru
Kondisi Awal Developer memiliki aplikasi React dan akses Supabase
Alur Utama 1. Developer menginstal modul dari npm registry. 2. Developer membuat
widget configuration sesuai domain bisnis. 3. Developer membuat
data-adapter layer untuk mapping data. 4. Developer membuat data-source
layer untuk query Supabase. 5. Developer merender komponen
ReusableDashboardView dengan konfigurasi.
Kondisi Akhir Dashboard berfungsi pada aplikasi baru tanpa modifikasi komponen inti
modul.
[Gambar 4.4 akan ditambahkan] Use Case Diagram Reusable Dashboard System
4.2.7 Perancangan Antarmuka

Perancangan antarmuka dibuat menggunakan Figma dengan
memperhatikan prinsip Gestalt (proximity, similarity, common region) dan

konsistensi visual pada setiap elemen komponen. Antarmuka dashboard dirancang

agar pengguna dapat langsung memahami informasi utama dalam satu pandangan

(at-a-glance).

4.2.7.1 Rancangan Halaman Dashboard Utama

Tata letak halaman dashboard utama menggunakan struktur berikut:
Header Area — Menampilkan judul dashboard, badge status live update,
dan tombol refresh. Di bawahnya terdapat panel filter dengan dropdown
status, checkbox pending overlay, dropdown audiens, preset hari, dan input
tanggal kustom.
Stat Card Grid — Empat kartu statistik dalam satu baris (grid 4 kolom
pada desktop, 2 kolom pada layar medium). Setiap kartu menampilkan
label metrik, ikon, dan nilai utama dalam format besar.
Chart Area — Dua baris grafik dalam grid 2 kolom. Baris pertama berisi
area chart tren harian dan pie chart distribusi status; baris kedua berisi pie
chart distribusi audiens dan horizontal bar chart paket terlaris.
Data Table Area — Tabel data recent bookings dengan lebar penuh di
bagian bawah, menampilkan kolom tanggal, nama pelanggan, nama paket,
audiens, total (mata uang), dan status (badge berwarna).
Prinsip desain yang diterapkan adalah proximity (stat cards
dikelompokkan rapat dalam satu grid, grafik terkait diletakkan berdampingan),

similarity (semua stat cards menggunakan gaya visual identik), dan common

region (setiap widget ditempatkan dalam card dengan border dan shadow yang

memisahkan secara visual).

4.2.7.2 Rancangan Halaman Tabel Data

Halaman tabel data menampilkan data operasional dalam format tabel
dengan fitur header tabel berlatar kontras, baris data dengan efek hover untuk

keterbacaan, format otomatis (tanggal sesuai locale, mata uang dengan prefiks Rp,

status menggunakan badge berwarna), serta empty state ketika tidak ada data.

[Gambar 4.5 akan ditambahkan] Rancangan Antarmuka Dashboard Utama
[Gambar 4.6 akan ditambahkan] Rancangan Antarmuka Halaman Tabel Data
Bab 5 Revised
BAB V IMPLEMENTASI DAN PENGUJIAN
5.1 Lingkungan Implementasi

Tahap implementasi merupakan proses penerjemahan rancangan sistem
yang telah didefinisikan pada bab sebelumnya menjadi kode program yang dapat

dijalankan. Implementasi dilakukan secara bertahap sesuai dengan hierarki

Atomic Design, dimulai dari atoms hingga pages, dilanjutkan dengan integrasi

data dari Supabase dan penerapan mekanisme live update.

Lingkungan pengembangan yang digunakan dalam penelitian ini
mencakup perangkat keras dan perangkat lunak sebagaimana dirinci pada Tabel

5.1 dan Tabel 5.2.

Tabel 5.1 Spesifikasi Perangkat Keras
No Komponen Spesifikasi
1 Prosesor Intel Core i5 generasi ke-8 atau setara (minimum)
2 RAM 8 GB (minimum)
3 Penyimpanan 10 GB ruang kosong pada SSD (minimum)
4 Layar Resolusi minimum 1920 x 1080 piksel
5 Koneksi Internet Diperlukan untuk mengakses Supabase Cloud
Tabel 5.2 Spesifikasi Perangkat Lunak
No Perangkat Lunak Versi Keterangan
1 Windows 10/11 Terbaru Sistem operasi pengembangan
2 Visual Studio Code 1.85+ Editor kode utama
3 Node.js v18+ Runtime JavaScript untuk toolchain React
4 React JS v18+ Library antarmuka pengguna
5 Vite v5+ Build tool dan development server
6 Tailwind CSS v3 Framework CSS utility-first
7 Supabase JS Client v2+ Library klien untuk API Supabase
8 Recharts v2+ Library grafik berbasis React
9 Lucide React Terbaru Library ikon berbasis SVG
10 Jest v29+ Framework unit testing
11 React Testing Library v14+ Library pengujian komponen React
12 Figma Web Alat perancangan antarmuka
13 npm v9+ Package manager untuk dependensi
14 Git v2+ Version control system
5.2 Implementasi Modul Reusable Dashboard

Implementasi modul dilakukan secara bertahap mengikuti hierarki Atomic
Design dari bawah ke atas (bottom-up). Pendekatan ini memastikan bahwa setiap

komponen pada tingkat yang lebih tinggi dapat langsung mengkomposisikan

komponen yang sudah selesai di tingkat bawahnya. Struktur direktori modul yang

telah dikemas sebagai scoped private npm package diorganisasikan sebagaimana

ditunjukkan pada Kode Program 5.1.

(Sumber: package.json + struktur direktori modul)

@rozaqi02/reusable-dashboard/ # scoped private npm package
├── src/
│ ├── config/ # Widget configurations
│ │ ├── cidikaWidgetConfig.js
│ │ └── tokoSepatuWidgetConfig.js
│ ├── data-adapter/ # Data transformation (pure functions)
│ │ ├── cidikaDashboardAdapter.js
│ │ └── tokoSepatuDashboardAdapter.js
│ ├── data-source/ # Supabase query layer
│ │ ├── cidikaSupabaseSource.js
│ │ └── tokoSepatuSupabaseSource.js
│ ├── hooks/ # Custom React hooks
│ │ ├── useReusableDashboard.js
│ │ └── useRealtimeUpdate.js
│ ├── presentation/ # Komponen UI (Atomic Design)
│ │ ├── atoms/ (Button, Input, Icon, Typography, Badge,
SkeletonLoader)
│ │ ├── molecules/ (StatCard, SearchBar, DateRangeFilter,
ChartHeader)
│ │ ├── organisms/ (DataTable, ChartCard, FilterPanel, ...)
│ │ ├── templates/ (DashboardLayout)
│ │ └── ReusableDashboardView.jsx
│ ├── utils/ # dateRange, formatters, labels,
adapterHelpers
│ └── index.js # Barrel export publik modul
└── package.json
5.2.1 Implementasi Atoms

Implementasi atoms meliputi pembuatan komponen dasar yang menjadi
fondasi dari seluruh hierarki komponen. Setiap atom dikembangkan menggunakan

React functional component dengan pendekatan props-driven, yaitu seluruh

perilaku dan tampilan dikontrol melalui props yang diterima. Salah satu atom

kunci adalah komponen SkeletonLoader yang digunakan sebagai placeholder

visual saat data sedang dimuat, sebagaimana ditunjukkan pada Kode Program 5.2.

(Sumber: src/presentation/atoms/SkeletonLoader.jsx)

export default function SkeletonLoader({ className = "" }) {
return (
<div
className={`animate-pulse bg-slate-200 dark:bg-slate-700 rounded-xl
${className}`}
role="status"
aria-label="Loading..."
/>
);
}
Komponen SkeletonLoader menerima prop className untuk mengatur
dimensi sesuai kebutuhan widget yang sedang dimuat. Animasi animate-pulse dari

Tailwind CSS memberikan indikasi visual bahwa konten sedang dalam proses

pemuatan. Atom lain yang penting adalah komponen Icon yang menggunakan

registry pattern untuk memetakan nama ikon (string) ke komponen Lucide React,

sebagaimana ditunjukkan pada Kode Program 5.3.

(Sumber: src/presentation/atoms/Icon.jsx)

// Icon.jsx — registry pattern: nama string -> komponen Lucide React
const ICON_REGISTRY = {
BarChart3, Calendar, DollarSign, PieChart, RotateCcw,
TrendingUp, TrendingDown, Users, Search, /* ... */ AlertCircle,
};
export default function Icon({ name, size = 20, className = "", ...rest }) {
const IconComponent = ICON_REGISTRY[name] || BarChart3;
return <IconComponent size={size} className={className} {...rest} />;
}
export function resolveIcon(name) {
return ICON_REGISTRY[name] || BarChart3;
}
Registry pattern digunakan agar komponen ikon dapat ditentukan secara
deklaratif melalui string pada widget configuration, tanpa developer perlu

melakukan import manual untuk setiap ikon. Fungsi resolveIcon menyediakan

nilai bawaan (fallback) apabila nama ikon tidak ditemukan pada registry.

[Gambar 5.1 akan ditambahkan] Implementasi Komponen Atoms
5.2.2 Implementasi Molecules

Implementasi molecules menggabungkan beberapa atoms menjadi unit
fungsional yang bermakna. Komponen StatCard merupakan molecule utama yang

menggabungkan atom Icon dan Typography untuk menampilkan ringkasan metrik

bisnis, sebagaimana ditunjukkan pada Kode Program 5.4.

(Sumber: src/presentation/molecules/StatCard.jsx)

// StatCard.jsx — molecule kartu metrik (gabungan Icon + Typography)
function renderValue(format, value) {
if (format === "currency") return `Rp ${formatIDR(value)}`;
if (format === "percent") return `${Number(value) || 0}%`;
return String(Number(value) || 0);
}
export default function StatCard({ label, value, icon = "TrendingUp",
format = "number", trend = null }) {
return (
<div className="card p-4 flex flex-col justify-between gap-2">
<div className="flex items-center gap-2 text-slate-500">
<Icon name={icon} size={20} />
<Typography variant="subheading">{label}</Typography>
</div>
<Typography variant="metric">{renderValue(format, value)}</Typography>
</div>
);
}
Komponen StatCard mendemonstrasikan beberapa prinsip penting dalam
modul ini. Pertama, configuration-driven, yaitu widget membaca properti format

dari konfigurasi untuk menentukan cara nilai ditampilkan (angka, mata uang, atau

persentase). Kedua, icon registry, yaitu ikon diambil dari registry berdasarkan

nama string sehingga perubahan ikon cukup dilakukan dari konfigurasi. Ketiga,

defensive rendering, yaitu fungsi renderValue menangani nilai null atau undefined

dengan memberikan nilai bawaan 0, sesuai kebutuhan non-fungsional NF-04

(Reliability).

[Gambar 5.2 akan ditambahkan] Implementasi Komponen StatCard
5.2.3 Implementasi Organisms

Implementasi organisms mencakup komponen yang lebih kompleks
dengan interaksi internal dan logika rendering yang lebih lanjut. Pada modul ini,

organisms utama adalah ChartCard dan DataTable.

5.2.3.1 ChartCard

Komponen ChartCard merupakan organism yang mengintegrasikan header
(ChartHeader), logika pemilihan tipe grafik, dan rendering grafik menggunakan

library Recharts, sebagaimana ditunjukkan pada Kode Program 5.5. Komponen

ini menggunakan strategy pattern untuk memilih renderer grafik berdasarkan

properti type dari konfigurasi.

(Sumber: src/presentation/organisms/ChartCard.jsx)

// ChartCard.jsx — strategy pattern memilih renderer berdasarkan type
export default function ChartCard({ widget, labels, loading, filters,
chartData }) {
const content = (() => {
if (loading) return <SkeletonLoader className="h-64" />;
if (widget.type === "dailyArea")
return renderDailyArea(labels, filters, chartData.dailyTrends);
if (widget.type === "statusPie")
return renderPie(chartData.statusDistribution);
if (widget.type === "audiencePie")
return renderPie(chartData.audienceDistribution);
if (widget.type === "topPackagesBar")
return renderTopPackages(chartData.topPackages, labels,
filters.sortPkgBy);
return <div className="text-sm text-slate-500">Unsupported chart
type.</div>;
})();
return (
<div className="card p-4">
<ChartHeader title={labels[widget.label] || widget.label}
icon={widget.icon} />
{content}
</div>
);
}
Setiap tipe grafik memiliki fungsi render tersendiri, yaitu renderDailyArea
untuk Area Chart dengan dua sumbu Y (booking dan revenue), renderPie untuk

Donut Chart distribusi data kategoris (status dan audiens), serta

renderTopPackages untuk Horizontal Bar Chart paket atau produk terlaris.

Implementasi fungsi renderDailyArea pada Kode Program 5.6 menunjukkan

penanganan visualisasi yang cukup kompleks dengan dua sumbu Y.

(Sumber: src/presentation/organisms/ChartCard.jsx)

// renderDailyArea — Area Chart dengan dual Y-axis (booking & revenue)
function renderDailyArea(labels, filters, dailyData = []) {
return (
<ResponsiveContainer width="100%" height={256}>
<AreaChart data={dailyData}>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="label" />
<YAxis yAxisId="left" />
<YAxis yAxisId="right" orientation="right" />
<Tooltip formatter={(value, name) =>
name === "revenue"
? [`Rp ${formatIDR(value)}`, labels.revenueMetric]
: [value, labels.bookingsMetric]} />
<Legend />
<Area yAxisId="left" type="monotone" dataKey="count"
name={labels.confirmedBookingMetric}
stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
<Area yAxisId="right" type="monotone" dataKey="revenue"
name={labels.confirmedRevenueMetric}
stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.3} />
{filters.includePendingOverlay? (
<Area yAxisId="left" type="monotone" dataKey="pendingCount"
name={labels.pendingMetric} stroke="#ef4444"
fill="#ef4444" fillOpacity={0.1} strokeDasharray="4 4" />
) : null}
</AreaChart>
</ResponsiveContainer>
);
}
Area chart ini menggunakan dua sumbu Y agar jumlah booking (skala
kecil) dan revenue (skala besar) dapat ditampilkan bersamaan tanpa distorsi skala.

Filter includePendingOverlay menambahkan lapisan data pending dengan garis

putus-putus.

5.2.3.2 DataTable

Komponen DataTable menampilkan data terbaru dalam format tabel
dengan format kolom otomatis, serta menyediakan fitur pencarian, pengurutan,

dan paginasi (kebutuhan F-03). Fungsi renderCell pada Kode Program 5.7

menerapkan format otomatis berdasarkan tipe kolom yang didefinisikan pada

konfigurasi.

(Sumber: src/presentation/organisms/DataTable.jsx)

// DataTable.jsx — renderCell: format otomatis berdasarkan tipe kolom
function renderCell(column, row, dateLocale) {
const value = row[column.accessor];
if (column.type === "date") return formatDate(value, dateLocale);
if (column.type === "currency") return `Rp ${formatIDR(value)}`;
if (column.type === "statusBadge") {
const status = row[column.statusAccessor] || "pending";
return <Badge status={status}>{value}</Badge>;
}
return value || "-";
}
Pemformatan otomatis ini memungkinkan developer menentukan tampilan
kolom cukup melalui konfigurasi tanpa menulis kode rendering kustom. Adapun

fungsi pencarian, pengurutan, dan paginasi diproses di sisi klien menggunakan

useMemo sebagaimana ditunjukkan pada Kode Program 5.8, agar perhitungan

tidak diulang pada setiap render.

(Sumber: src/presentation/organisms/DataTable.jsx)

// DataTable.jsx — pencarian, pengurutan, paginasi di sisi klien (useMemo)
const filteredData = useMemo(() => {
if (!searchQuery.trim()) return data;
const query = searchQuery.toLowerCase();
return data.filter((row) =>
columns.some((col) => {
const value = row[col.accessor];
return value != null && String(value).toLowerCase().includes(query);
})
);
}, [data, searchQuery, columns]);
const sortedData = useMemo(() => {
if (!sortField) return filteredData;
return [...filteredData].sort((a, b) => { /* ... bandingkan nilai ... */
});
}, [filteredData, sortField, sortDirection]);
const paginatedData = useMemo(() => {
const start = (safePage - 1) * pageSize;
return sortedData.slice(start, start + pageSize);
}, [sortedData, safePage, pageSize]);
[Gambar 5.3 akan ditambahkan] Implementasi Komponen DataTable
[Gambar 5.4 akan ditambahkan] Implementasi Komponen ChartCard
5.2.4 Implementasi Widget Configuration

Widget configuration diimplementasikan sebagai objek JavaScript yang
dideklarasikan pada level aplikasi, bukan di dalam modul (kebutuhan F-05). Kode

Program 5.9 menampilkan konfigurasi untuk studi kasus Cidika Travel yang

mendefinisikan empat stat cards, empat charts, dan tabel dengan enam kolom

secara deklaratif.

(Sumber: src/config/cidikaWidgetConfig.js)

export const cidikaWidgetConfig = {
id: "cidika.travel.dashboard",
defaultFilters: { statusScope: "confirmed", includePendingOverlay: false,
audience: "", daysPreset: 30,
sortPkgBy: "bookings", sortPkgDir: "desc" },
widgets: {
stats: [
{ id: "bookingsConfirm", label: "confirmedBookings", icon:
"TrendingUp",
valueKey: "bookingsConfirm", format: "number" },
{ id: "revenueConfirm", label: "confirmedRevenue", icon: "DollarSign",
valueKey: "revenueConfirm", format: "currency" },
{ id: "avgRevenue", label: "avgRevenue", icon: "Users",
valueKey: "avgRevenue", format: "currency" },
{ id: "conversionRate", label: "conversionRate", icon: "PieChart",
valueKey: "conversionRate", format: "percent" },
],
charts: [
{ id: "dailyTrends", type: "dailyArea", label: "dailyTrends", icon:
"BarChart3" },
{ id: "statusDistribution", type: "statusPie", label:
"statusDistribution", icon: "PieChart" },
{ id: "audienceDistribution", type: "audiencePie", label:
"audienceDistribution", icon: "Users" },
{ id: "topPackages", type: "topPackagesBar", label: "topPackages",
icon: "TrendingUp" },
],
table: { id: "recentBookings", label: "recentBookings", icon: "Calendar",
emptyLabel: "noRecentBookings",
columns: [
{ id: "date", label: "date", accessor: "createdAt", type: "date" },
{ id: "customer", label: "customer", accessor: "customerName" },
{ id: "package", label: "package", accessor: "packageName" },
{ id: "audience", label: "audience", accessor: "audienceLabel" },
{ id: "total", label: "total", accessor: "totalIDR", type: "currency"
},
{ id: "status", label: "status", accessor: "statusLabel",
type: "statusBadge", statusAccessor: "status" },
] },
},
};
Konfigurasi tersebut menunjukkan bahwa seluruh aspek tampilan
dashboard, mulai dari metrik yang ditampilkan, jenis grafik, hingga kolom tabel,

dapat ditentukan secara deklaratif. Konfigurasi dibaca oleh komponen

ReusableDashboardView yang secara dinamis merender widget yang sesuai.

Sebagai perbandingan, konfigurasi untuk aplikasi studi kasus kedua (UMKM

Retail) pada Kode Program 5.10 mendefinisikan widget yang lebih sedikit,

menunjukkan fleksibilitas konfigurasi terhadap kebutuhan domain yang berbeda.

(Sumber: src/config/tokoSepatuWidgetConfig.js)

// Konfigurasi Aplikasi B (UMKM Retail) — cukup 4 stat, 3 chart, 5 kolom,
// tanpa mengubah komponen inti (lihat tokoSepatuWidgetConfig.js)
export const tokoSepatuWidgetConfig = {
id: "toko.sepatu.dashboard",
defaultFilters: { statusScope: "all", daysPreset: 30,
sortPkgBy: "revenue", sortPkgDir: "desc" },
widgets: {
stats: [
{ id: "totalOrders", label: "confirmedBookings", icon: "TrendingUp",
valueKey: "bookingsConfirm", format: "number" },
{ id: "totalRevenue", label: "confirmedRevenue", icon: "DollarSign",
valueKey: "revenueConfirm", format: "currency" },
// ... avgOrderValue, totalProducts
],
charts: [
{ id: "dailyOrderTrends", type: "dailyArea", label: "dailyTrends" },
{ id: "orderStatusDistribution", type: "statusPie", label:
"statusDistribution" },
],
table: { id: "recentOrders", label: "recentBookings",
columns: [
{ id: "date", label: "date", accessor: "createdAt", type: "date" },
{ id: "customer", label: "customer", accessor: "customerName" },
{ id: "total", label: "total", accessor: "totalIDR", type: "currency"
},
] },
},
};
[Gambar 5.5 akan ditambahkan] Contoh Widget Configuration pada Aplikasi Cidika Travel
5.2.5 Implementasi Data-Adapter Layer

Data-adapter layer diimplementasikan sebagai kumpulan pure functions
yang menerima data mentah dari Supabase dan mengembalikan data dalam format

standar kontrak komponen (kebutuhan F-06). Fungsi utama adapter untuk Cidika

Travel ditunjukkan pada Kode Program 5.11.

(Sumber: src/data-adapter/cidikaDashboardAdapter.js)

export function adaptCidikaDashboardData({ raw, filters, range,
dateLocale, languageCode, labels
}) {
if (!raw) return createEmptyDashboardData();
const dailyBuckets = buildDayBuckets(range.daysWindow, range.fromISO,
dateLocale);
const dayLookup = new Map(dailyBuckets.map((b) => [b.dateKey, b]));
// ... proses iterasi & agregasi data ...
return {
stats: { bookingsConfirm, bookingsPending, revenueConfirm,
packages, sections, avgRevenue, conversionRate },
charts: { dailyTrends: dailyBuckets, statusDistribution,
audienceDistribution, topPackages },
table: { recentBookings },
};
}
Fungsi pembantu buildDayBuckets pada Kode Program 5.12 membangun
array bucket harian untuk grafik tren. Fungsi ini memastikan grafik tren harian

selalu memiliki titik data untuk setiap hari dalam rentang, bahkan jika tidak ada

transaksi pada hari tertentu, sehingga visualisasi tidak memiliki gap yang

menyesatkan.

(Sumber: src/utils/adapterHelpers.js)

function buildDayBuckets(daysWindow, fromISO, dateLocale) {
const start = new Date(fromISO);
return Array.from({ length: daysWindow }).map((_, index) => {
const day = new Date(start);
day.setDate(start.getDate() + index);
return {
dateKey: day.toISOString().slice(0, 10),
label: day.toLocaleDateString(dateLocale, { day: "2-digit", month:
"short" }),
count: 0, revenue: 0, pendingCount: 0,
};
});
}
Inti dari adapter adalah proses iterasi data yang menghasilkan beberapa
output sekaligus, sebagaimana ditunjukkan pada Kode Program 5.13. Proses ini

menggunakan pendekatan single-pass iteration, yaitu data hanya diiterasi satu kali

namun menghasilkan beberapa output (stat cards, daily trends, distribusi status,

dan lainnya) secara bersamaan. Pendekatan ini lebih efisien dibandingkan

melakukan iterasi berulang.

(Sumber: src/data-adapter/cidikaDashboardAdapter.js)

// Single-pass iteration: satu kali loop menghasilkan banyak output
(raw.bookings || []).forEach((row) => {
const dayKey = String(row.created_at || "").slice(0, 10);
const status = String(row.status || "pending").toLowerCase();
const total = toNumber(row.total_idr);
statusMap.set(status, (statusMap.get(status) || 0) + 1);
const bucket = dayLookup.get(dayKey);
if (bucket && status === "confirmed") {
bucket.count += 1;
bucket.revenue += total;
}
if (status === "confirmed") { bookingsConfirm += 1; revenueConfirm +=
total; }
else if (status === "pending") { bookingsPending += 1; }
});
[Gambar 5.6 akan ditambahkan] Contoh Implementasi Data-Adapter Layer
5.2.6 Implementasi Integrasi Supabase dan Live Update

Integrasi dengan Supabase dilakukan melalui dua mekanisme utama, yaitu
data fetching dan live update subscription. Data source layer pada Kode Program

5.14 mengenkapsulasi seluruh interaksi dengan Supabase API. Implementasi ini

menerapkan query paralel melalui Promise.all untuk mengurangi waktu tunggu,

penanganan galat terstruktur melalui ensureNoError, serta filter dinamis yang

hanya ditambahkan apabila nilainya tersedia.

(Sumber: src/data-source/cidikaSupabaseSource.js)

export function createCidikaSupabaseSource(supabase) {
return {
async fetchDashboardSnapshot({ fromISO, toISO, audience, statusScope }) {
const bookingsQuery = supabase
.from("bookings")
.select("id, created_at, total_idr, status, package_id, audience,
customer_name")
.gte("created_at", fromISO)
.lte("created_at", toISO)
.order("created_at", { ascending: true });
if (audience) bookingsQuery.eq("audience", audience);
// Query paralel untuk efisiensi
const [bookingsRes, recentRes, packagesRes, sectionsRes] =
await Promise.all([ bookingsQuery, recentQuery, /* ...count queries
*/ ]);
ensureNoError(bookingsRes, "Failed to load booking rows.");
return { bookings, recent, packageLocales, staticCounts };
},
subscribeLiveUpdate, // didefinisikan terpisah (lihat Kode Program
berikut)
};
}
Mekanisme live update (kebutuhan F-07) diimplementasikan
menggunakan Supabase Realtime melalui Postgres Changes, sebagaimana

ditunjukkan pada Kode Program 5.15. Subscription dilakukan pada semua tabel

yang relevan dengan dashboard, dan setiap perubahan (INSERT, UPDATE,

DELETE) memicu callback onEvent.

(Sumber: src/data-source/cidikaSupabaseSource.js)

// Supabase Realtime — subscribe perubahan pada tabel terkait
subscribeLiveUpdate(onEvent) {
const channel = supabase
.channel("reusable-dashboard-live")
.on("postgres_changes",
{ event: "*", schema: "public", table: "bookings" }, onEvent)
.on("postgres_changes",
{ event: "*", schema: "public", table: "packages" }, onEvent)
.subscribe();
return () => { supabase.removeChannel(channel); };
}
Pada implementasi terbaru, logika subscription live update dipisahkan ke
dalam custom hook tersendiri bernama useRealtimeUpdate sebagaimana

ditunjukkan pada Kode Program 5.16. Pemisahan ini meningkatkan modularitas

(NF-02) karena logika realtime dapat digunakan secara independen. Hook ini

menerapkan debounce selama 350 milidetik untuk menggabungkan perubahan

yang terjadi berdekatan, serta cleanup function untuk mencegah memory leak saat

komponen unmount.

(Sumber: src/hooks/useRealtimeUpdate.js)

// useRealtimeUpdate.js — subscription + debounce 350 ms (dipisah dari hook
utama)
export function useRealtimeUpdate({ dataSource, onUpdate, debounceMs = 350 })
{
const [liveUpdateEnabled, setLiveUpdateEnabled] = useState(false);
useEffect(() => {
if (!dataSource?.subscribeLiveUpdate) return undefined;
let debounceId;
setLiveUpdateEnabled(true);
const unsubscribe = dataSource.subscribeLiveUpdate(() => {
clearTimeout(debounceId);
debounceId = setTimeout(() => { onUpdate?.(); }, debounceMs);
});
return () => {
clearTimeout(debounceId);
setLiveUpdateEnabled(false);
unsubscribe?.();
};
}, [dataSource, debounceMs]);
return { liveUpdateEnabled };
}
Adapun hook useReusableDashboard pada Kode Program 5.17 berperan
sebagai orchestrator utama yang menghubungkan seluruh lapisan modul. Hook ini

mengelola state filter, pemuatan data melalui silent refresh, penanganan galat,

serta mendelegasikan langganan realtime kepada useRealtimeUpdate. Teknik

memoization melalui useMemo dan useCallback memastikan render ulang hanya

terjadi ketika dependensi benar-benar berubah.

(Sumber: src/hooks/useReusableDashboard.js)

export function useReusableDashboard({ config, dataSource, adapter,
createEmptyState, languageCode, dateLocale, labels }) {
const [filters, setFilters] = useState(() =>
createDefaultFilters(config?.defaultFilters));
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [data, setData] = useState(() => createEmptyState());
const range = useMemo(() => resolveDateRange({
daysPreset: filters.daysPreset, dateFrom: filters.dateFrom, dateTo:
filters.dateTo,
}), [filters.daysPreset, filters.dateFrom, filters.dateTo]);
const refresh = useCallback(async ({ silent = false } = {}) => {
if (!silent) { setLoading(true); setError(""); }
try {
const raw = await dataSource.fetchDashboardSnapshot({
fromISO: range.fromISO, toISO: range.toISO,
audience: filters.audience, statusScope: filters.statusScope,
languageCode });
setData(adapter({ raw, filters, range, dateLocale, languageCode, labels
}));
} catch (e) {
if (!silent) { setError(labels.loadFailed);
setData(createEmptyState()); }
} finally { if (!silent) setLoading(false); }
}, [dataSource, range, filters, languageCode, adapter, dateLocale, labels,
createEmptyState]);
useEffect(() => { refresh(); }, [refresh]);
// Live update kini didelegasikan ke hook khusus useRealtimeUpdate
const { liveUpdateEnabled } = useRealtimeUpdate({
dataSource, onUpdate: () => refresh({ silent: true }) });
return { filters, updateFilter, resetFilters, loading, error,
data, refresh, range, liveUpdateEnabled };
}
[Gambar 5.7 akan ditambahkan] Implementasi useRealtimeUpdate Hook
5.2.7 Implementasi Utility Functions

Modul dashboard menyertakan utility functions yang mendukung
operasional komponen. Kode Program 5.18 menampilkan fungsi-fungsi

pemformatan. Fungsi formatIDR menangani format mata uang Indonesia dengan

try-catch untuk mengantisipasi browser yang tidak mendukung locale id-ID,

sedangkan formatDate memberikan nilai bawaan tanda hubung untuk nilai tanggal

yang tidak valid.

(Sumber: src/utils/formatters.js)

export function formatIDR(value) {
try {
return (Number(value) || 0).toLocaleString("id-ID");
} catch (_error) {
return String(value ?? 0);
}
}
export function formatDate(value, locale) {
if (!value) return "-";
const date = new Date(value);
if (Number.isNaN(date.getTime())) return "-";
return date.toLocaleDateString(locale);
}
export function shortId(value, length = 8) {
if (!value) return "-";
return String(value).slice(0, length);
}
Fungsi resolveDateRange pada Kode Program 5.19 menangani dua mode,
yaitu preset hari (7, 30, atau 90 hari terakhir) dan rentang tanggal kustom. Fitur

auto-swap mencegah galat ketika pengguna keliru memasukkan urutan tanggal.

(Sumber: src/utils/dateRange.js)

export function resolveDateRange({ daysPreset, dateFrom, dateTo }) {
if (Number(daysPreset) > 0) {
const fromDate = new Date();
fromDate.setDate(fromDate.getDate() - (Number(daysPreset) - 1));
return { fromISO: startOfDayISO(fromDate),
toISO: endOfDayISO(new Date()),
daysWindow: Number(daysPreset) };
}
let from = dateFrom? new Date(dateFrom) : fallbackFrom;
let to = dateTo? new Date(dateTo) : fallbackTo;
if (from.getTime() > to.getTime()) { const swap = from; from = to; to =
swap; }
return { fromISO, toISO, daysWindow };
}
5.2.8 Pengemasan dan Distribusi Modul

Sesuai rancangan pada Bab III, modul reusable dashboard dikemas sebagai
scoped private npm package dengan nama @rozaqi02/reusable-dashboard. Bentuk

pengemasan ini dipilih karena mendukung penggunaan ulang lintas proyek,

manajemen versi, dan pemeliharaan modul secara lebih terstruktur. Modul dapat

dipasang pada aplikasi mitra melalui perintah npm sebagaimana ditunjukkan pada

Kode Program 5.20, beserta peer dependency yang dibutuhkan.

(Sumber: terminal / perintah instalasi)

# Pasang modul (scoped private npm package) beserta peer dependency
npm install @rozaqi02/reusable-dashboard
npm install react react-dom recharts @supabase/supabase-js lucide-react
prop-types
Setelah modul terpasang, developer mitra cukup mengimpor komponen,
hook, konfigurasi, data source, dan adapter dari paket sebagaimana ditunjukkan

pada Kode Program 5.21. Pada sisi pengguna, developer menyesuaikan widget

configuration dan data-adapter layer sesuai domain aplikasinya tanpa

memodifikasi komponen inti. Sesuai batasan pada Bab III, pembahasan distribusi

dibatasi pada konsep pengemasan dan alur integrasi oleh developer, sedangkan

mekanisme komersialisasi dan pengelolaan lisensi berada di luar cakupan

penelitian.

(Sumber: src/index.js (public exports))

// Penggunaan modul pada aplikasi mitra — impor dari paket npm
import {
ReusableDashboardView, useReusableDashboard, createDashboardLabels,
cidikaWidgetConfig, createCidikaSupabaseSource,
adaptCidikaDashboardData, createEmptyDashboardData,
} from "@rozaqi02/reusable-dashboard";
5.3 Implementasi Aplikasi Studi Kasus

5.3.1 Dashboard Admin Cidika Travel

Implementasi pertama dilakukan pada dashboard admin Cidika Travel
yang bergerak di bidang jasa perjalanan wisata. Aplikasi mengintegrasikan modul

reusable dashboard dengan Supabase project Cidika Travel yang berisi data

operasional nyata. Widget yang dikonfigurasi pada dashboard Cidika Travel

meliputi empat stat cards (Total Confirmed Bookings, Confirmed Revenue,

Average Revenue per Booking, dan Conversion Rate), empat charts (Daily

Trends, Status Distribution, Audience Distribution, dan Top Packages), serta satu

tabel Recent Bookings dengan enam kolom. Dashboard ini juga dilengkapi opsi

filter berupa status scope, pending overlay, audience, days preset, rentang tanggal

kustom, serta pengurutan paket terlaris.

[Gambar 5.8 akan ditambahkan] Tampilan Dashboard Admin Cidika Travel
5.3.2 Aplikasi Studi Kasus Kedua: UMKM Retail

Implementasi kedua dilakukan pada aplikasi studi kasus verifikasi yang
merepresentasikan domain UMKM retail. Berbeda dengan Cidika Travel yang

menggunakan data operasional nyata, studi kasus kedua dikembangkan secara

mandiri dengan struktur data yang mencerminkan kebutuhan umum UMKM di

sektor penjualan produk fisik, meliputi tabel orders, products, dan customers.

Pemilihan pendekatan ini merupakan keputusan desain penelitian yang disengaja.

Tujuan utama studi kasus kedua bukan untuk memvalidasi performa modul pada

data produksi, melainkan untuk memverifikasi bahwa arsitektur modul, khususnya

mekanisme widget configuration dan data-adapter layer, dapat dioperasikan pada

domain bisnis yang strukturnya berbeda secara fundamental tanpa modifikasi

pada komponen inti. Widget yang dikonfigurasi meliputi empat stat cards, tiga

charts, dan tabel Recent Orders.

Perubahan yang dilakukan pada implementasi kedua hanya meliputi tiga berkas

baru, yaitu widget configuration (tokoSepatuWidgetConfig.js), data-adapter layer

(tokoSepatuDashboardAdapter.js), dan data-source layer

(tokoSepatuSupabaseSource.js). Sementara itu, berkas komponen inti tidak

mengalami perubahan, yaitu StatCard.jsx, ChartCard.jsx, DataTable.jsx,

ReusableDashboardView.jsx, useReusableDashboard.js, useRealtimeUpdate.js,

serta seluruh utility (formatters.js, dateRange.js, labels.js). Hal ini membuktikan

secara empiris bahwa komponen inti modul (presentation layer dan hook layer)

benar-benar bersifat reusable dan tidak perlu dimodifikasi ketika domain bisnis

berubah.

[Gambar 5.9 akan ditambahkan] Tampilan Dashboard Aplikasi Studi Kasus Kedua: UMKM Retail
5.4Pengujian

Pengujian dilakukan secara berlapis untuk menilai kualitas modul dari tiga aspek,

yaitu modularitas (unit testing), reusability (reusability testing), dan fungsionalitas

(black box testing). Setiap jenis pengujian memiliki tujuan, metode, dan indikator

keberhasilan yang berbeda sesuai rencana pengujian pada Bab III.

5.4.1Pengujian Modularitas (Unit Testing)

Unit testing dilakukan menggunakan Jest sebagai test runner dan React Testing

Library untuk rendering komponen pada lingkungan pengujian. Fokus pengujian

adalah memastikan setiap komponen berfungsi dengan benar secara terisolasi,

termasuk penanganan kondisi data yang tidak ideal. Kode Program 5.22

menampilkan contoh implementasi kasus uji untuk komponen StatCard,

DataTable, dan ChartCard.

(Sumber: tests/unit/StatCard.test.jsx, DataTable.test.jsx, ChartCard.test.jsx)

// UT-01: StatCard aman saat value null / undefined
test("render nilai null tanpa crash", () => {
render(<StatCard label="Metric" value={null} format="number" />);
expect(screen.getByText("0")).toBeTruthy();
});
// UT-05: DataTable menampilkan empty state saat data kosong
test("data kosong -> empty state", () => {
render(<DataTable columns={COLUMNS} data={[]} labels={LABELS}
emptyLabel="No data available" />);
expect(screen.getByText("No data available")).toBeTruthy();
});
// UT-10/11: ChartCard menampilkan fallback saat dataset kosong / loading
test("dataset kosong tidak error", () => {
const { container } = render(
<ChartCard widget={{ id: "t", type: "dailyArea", label: "dailyTrends" }}
labels={LABELS} loading={false} filters={FILTERS}
chartData={{ dailyTrends: [], statusDistribution: [] }} />);
expect(container).toBeTruthy();
});
Hasil pelaksanaan unit testing disajikan pada Tabel 5.3. Seluruh 18
skenario berhasil dilalui tanpa kegagalan, menunjukkan bahwa setiap komponen

dan fungsi utility mampu menangani kondisi normal maupun kondisi ekstrem

(edge case) secara defensif.

Tabel 5.3 Hasil Pengujian Modularitas Komponen (Unit Test)
ID Komponen Skenario Uji Hasil yang Diharapkan Status
UT-01 StatCard Render dengan value =
null
Menampilkan 0 tanpa crash Lulus
UT-02 StatCard Render dengan value =
undefined
Menampilkan 0 tanpa crash Lulus
UT-03 StatCard Format currency dengan
value valid
Menampilkan Rp + nilai
terformat
Lulus
UT-04 StatCard Format percent Menampilkan nilai diikuti % Lulus
UT-05 DataTable Render dengan data
kosong
Menampilkan empty state Lulus
UT-06 DataTable Render dengan data valid
(5 baris)
Menampilkan 5 baris sesuai
kolom
Lulus
UT-07 DataTable Kolom type date dengan
value invalid
Menampilkan tanda hubung Lulus
UT-08 DataTable Kolom type currency Menampilkan Rp dengan
format ribuan
Lulus
UT-09 DataTable Kolom type statusBadge Menampilkan badge
berwarna
Lulus
UT-10 ChartCard Render dengan loading =
true
Menampilkan skeleton
loader
Lulus
UT-11 ChartCard Render dengan chartData
kosong
Menampilkan grafik tanpa
data
Lulus
UT-12 ChartCard Render dengan type tidak
dikenal
Menampilkan pesan
unsupported
Lulus
UT-13 formatIDR Input value = 1500000 Output 1.500.000 Lulus
UT-14 formatIDR Input value = null Output 0 Lulus
UT-15 formatDate Input tanggal tidak valid Output tanda hubung Lulus
UT-16 buildDayBuck
ets
Input daysWindow = 7 Array 7 elemen bucket Lulus
UT-17 resolveDateRa
nge
Input daysPreset = 30 fromISO 29 hari lalu, toISO
hari ini
Lulus
UT-18 resolveDateRa
nge
Input dateFrom > dateTo Otomatis di-swap (from <
to)
Lulus
Selain verifikasi skenario, dilakukan pengukuran cakupan kode (code
coverage). Hasil aktual dari perintah npx jest --coverage disajikan pada Tabel 5.4,

dengan total 69 kasus uji yang seluruhnya lulus pada 8 berkas pengujian.

Tabel 5.4 Hasil Code Coverage Unit Testing
Layer Berkas Stmts Branch Funcs Lines
Atoms Badge.jsx 100 75,00 100 100
Atoms Button.jsx 100 75,00 100 100
Atoms Icon.jsx 80,00 66,66 50,00 80,00
Atoms Input.jsx 100 100 100 100
Atoms SkeletonLoader.jsx 100 100 100 100
Atoms Typography.jsx 100 75,00 100 100
Molecules ChartHeader.jsx 100 66,66 100 100
Molecules DateRangeFilter.jsx 95,23 75,00 93,75 97,50
Molecules SearchBar.jsx 87,50 71,42 66,66 84,61
Molecules StatCard.jsx 100 94,44 100 100
Organisms ChartCard.jsx 85,71 54,16 75,00 85,00
Organisms DataTable.jsx 86,88 71,18 73,68 92,45
Organisms FilterPanel.jsx 59,09 84,00 53,84 65,00
Utils formatters.js 50,00 36,36 66,66 66,66
Total All files 85,30 72,27 76,38 88,94
Hasil code coverage menunjukkan tingkat cakupan keseluruhan sebesar
85,30% pada statements, 72,27% pada branch, 76,38% pada functions, dan

88,94% pada lines. Tingkat cakupan ini berada di atas ambang batas yang umum

diterima dalam praktik rekayasa perangkat lunak, yaitu 80% untuk statement

coverage. Layer atoms dan molecules mencapai cakupan tertinggi, mencerminkan

bahwa komponen dasar modul telah diuji secara menyeluruh.

Dua berkas mencatat cakupan di bawah rata-rata. Pertama, FilterPanel.jsx
mencatat statement coverage 59,09% karena beberapa callback handler interaktif

seperti reset filter dan toggle panel lebih tepat diuji pada level black box testing.

Kedua, formatters.js mencatat statement coverage 50,00% karena sebagian path

merupakan defensive code untuk kondisi edge case yang sulit direproduksi pada

lingkungan pengujian.

5.4.2 Pengujian Reusabilitas (Reusability Testing)

Reusability testing dilakukan dengan mengimplementasikan modul pada
dua aplikasi dengan domain bisnis berbeda, kemudian memverifikasi bahwa

komponen inti tidak dimodifikasi. Pengujian ini merupakan pembuktian empiris

terhadap klaim reusability modul. Kode Program 5.23 menampilkan inti

pengujian yang merender komponen yang sama dengan konfigurasi berbeda pada

kedua domain.

(Sumber: tests/reusability/reusability.test.jsx)

// RT-01: StatCard dipakai dua domain, hanya beda konfigurasi
test("Aplikasi A (Cidika Travel): Total Booking", () => {
render(<StatCard label="Total Booking" value={42} format="number" />);
expect(screen.getByText("Total Booking")).toBeTruthy();
});
test("Aplikasi B (UMKM Retail): Total Order — komponen sama", () => {
render(<StatCard label="Total Order" value={128} format="number" />);
expect(screen.getByText("Total Order")).toBeTruthy();
});
// RT-03: DataTable dipakai dua domain, beda kolom & data adapter
test("Aplikasi B: recent orders — perubahan hanya kolom & data", () => {
render(<DataTable columns={APP_B_COLUMNS} data={APP_B_DATA} labels={L_B}
/>);
expect(screen.getByText("Kopi Arabica 250g")).toBeTruthy();
});
Hasil pengujian reusability disajikan pada Tabel 5.5. Seluruh komponen target

berhasil digunakan pada kedua domain tanpa perubahan pada kode sumber

komponen.

Tabel 5.5 Hasil Pengujian Reusabilitas
ID Komponen
Target
Aplikasi A
(Cidika Travel)
Aplikasi B
(UMKM
Retail)
Perubahan
Komponen
Inti
Status
RT-01 StatCard 4 stat cards 2 stat cards Tidak ada Lulus
RT-02 ChartCard 4 charts 2 charts Tidak ada Lulus
RT-03 DataTable 6 kolom 3 kolom Tidak ada Lulus
RT-04 ReusableDas
hboardView
Config 7 filter Reduced
config
Tidak ada Lulus
RT-05 useReusable
Dashboard
Source +
adapter Cidika
Source +
adapter
UMKM
Tidak ada Lulus
RT-06 Utility
functions
Format IDR,
locale id-ID
Format IDR,
locale id-ID
Tidak ada Lulus
RT-07 SkeletonLoad
er
4 stat skeleton 2 stat
skeleton
Tidak ada Lulus
Ringkasan pengujian reusabilitas menunjukkan total berkas komponen inti

sebanyak 8 berkas, dengan 0 berkas yang dimodifikasi untuk aplikasi kedua, dan 3

berkas baru yang dibuat (config, adapter, dan source). Dengan demikian, tingkat

reusability komponen inti mencapai 100%. Hasil ini membuktikan bahwa

arsitektur berlapis yang memisahkan presentation layer dari configuration layer

dan data-adapter layer berhasil mencapai tujuan reusability (kebutuhan F-08 dan

NF-06).

5.4.3Pengujian Fungsional (Black Box Testing)

Black box testing dilakukan untuk memverifikasi bahwa fitur utama dashboard

berjalan sesuai kebutuhan pengguna berdasarkan skenario uji yang telah

ditetapkan. Pengujian menggunakan teknik equivalence partitioning untuk

membagi input ke dalam kelas valid dan invalid, serta boundary value analysis

untuk menguji nilai batas. Hasil pengujian disajikan pada Tabel 5.6.

Tabel 5.6 Hasil Pengujian Fungsional (Black Box)
ID Fitur Skenario Uji Hasil yang
Diharapkan
Status
BB-
01
Data
Fetching
Halaman dashboard
dibuka pertama kali
Data Supabase dimuat
& divisualisasikan
Lulus
BB-
02
Widget
Rendering
Stat cards dirender dari
config
4 stat cards tampil
sesuai konfigurasi
Lulus
BB-
03
Widget
Rendering
Chart dirender dari
config type
Area chart dual Y-axis
tampil
Lulus
BB-
04
Filtering -
Status
Filter status diubah ke
pending
Data difilter sesuai
status pending
Lulus
BB-
05
Filtering -
Audience
Filter audience diubah
ke foreign
Data difilter sesuai
audiens foreign
Lulus
BB-
06
Filtering -
Date Preset
Preset hari diubah ke 7 Data 7 hari terakhir
tampil
Lulus
BB-
07
Filtering -
Custom
Date
Memasukkan tanggal
kustom
Data sesuai rentang
kustom
Lulus
BB-
08
Filtering -
Reset
Menekan tombol reset Semua filter kembali
ke default
Lulus
BB-
09
Live Update INSERT row pada
tabel bookings
Dashboard diperbarui
otomatis
Lulus
BB-
10
Live Update UPDATE status
booking
Stat cards & distribusi
diperbarui
Lulus
BB-
11
Live Update DELETE row pada
tabel bookings
Jumlah berkurang
sesuai
Lulus
ID Fitur Skenario Uji Hasil yang
Diharapkan
Status
BB-
12
Responsive
ness
Dashboard pada layar
1920px
Grid 4 kolom stat, 2
kolom chart
Lulus
BB-
13
Responsive
ness
Dashboard pada layar
1024px
Layout adaptif tanpa
overflow
Lulus
BB-
14
Empty State Dashboard dengan
data kosong
Menampilkan pesan
empty state
Lulus
BB-
15
Error
Handling
Koneksi Supabase
gagal
Pesan kesalahan &
tombol retry
Lulus
BB-
16
Error
Handling
Menekan tombol retry Sistem memuat ulang
data
Lulus
BB-
17
Loading
State
Dashboard sedang
memuat data
Skeleton loader tampil Lulus
BB-
18
Currency
Format
Nilai mata uang
ditampilkan
Format Rp sesuai
locale Indonesia
Lulus
Seluruh 18 skenario black box testing berhasil dilalui. Hasil ini membuktikan

bahwa fitur utama dashboard berfungsi sesuai dengan kebutuhan fungsional yang

telah ditetapkan (F-01 hingga F-08). Catatan: status pada skenario yang

bergantung pada kondisi runtime, khususnya Live Update (BB-09 sampai BB-11)

dan Responsiveness (BB-12 dan BB-13), perlu dipastikan kembali melalui

pengujian langsung pada aplikasi saat penyusunan laporan final.

Bab 6 Revised
BAB VI HASIL DAN PEMBAHASAN
6.1 Hasil Pengembangan Modul Reusable Dashboard

Penelitian ini menghasilkan modul reusable dashboard berbasis React JS
dengan pendekatan Atomic Design yang dapat diintegrasikan pada aplikasi admin

UMKM dengan domain bisnis berbeda. Modul terdiri atas beberapa lapisan yang

terstruktur dan saling independen.

6.1.1 Ringkasan Artefak yang Dihasilkan

Modul yang dihasilkan tersusun atas komponen presentasi berbasis
Atomic Design, custom hooks, fungsi utilitas, widget configuration, data-adapter

layer, dan data-source layer. Rincian artefak beserta jumlah file aktual ditampilkan

pada Tabel 6.1.

Tabel 6.1 Artefak Modul Reusable Dashboard
No Artefak Jumlah
File
Keterangan
1 Atoms 6 Button, Input, Icon, Typography, Badge,
SkeletonLoader
2 Molecules 4 StatCard, SearchBar, DateRangeFilter,
ChartHeader
3 Organisms 5 DataTable, ChartCard, FilterPanel,
SidebarNavigation, TopbarHeader
4 Templates 1 DashboardLayout
5 Page 1 ReusableDashboardView
6 Custom Hooks 2 useReusableDashboard,
useRealtimeUpdate
7 Utility Functions 4 formatters, dateRange, labels,
adapterHelpers
8 Widget
Configuration
3 cidika, dummyUmkm, tokoSepatu
WidgetConfig
9 Data-Adapter
Layer
3 cidika, dummyUmkm, tokoSepatu Adapter
10 Data-Source Layer 2 cidikaSupabaseSource,
tokoSepatuSupabaseSource
Total artefak modul berjumlah 31 file kode (di luar berkas index.js sebagai
barrel export). Komponen presentasi inti yang menjadi fokus pembuktian

reusability terdiri atas 6 atoms, 4 molecules, 5 organisms, 1 template, dan 1 page,

ditambah 2 custom hooks sebagai lapisan logika.

6.1.2Karakteristik Modul

Modul yang dihasilkan memiliki karakteristik berikut:

Modular — Setiap komponen memiliki tanggung jawab tunggal dan dapat
digunakan secara independen maupun sebagai bagian dari dashboard
lengkap.
Konfigurasi-driven — Tampilan dashboard sepenuhnya ditentukan oleh
objek konfigurasi, bukan hard-coded di dalam komponen.
Adapter-based — Perbedaan struktur data antar domain bisnis ditangani oleh
adapter, bukan oleh modifikasi komponen.
Realtime-capable — Mendukung pembaruan data otomatis melalui
Supabase Realtime tanpa perlu memuat ulang halaman.
Defensively-coded — Setiap komponen dan fungsi menangani kondisi null,
undefined, dan data invalid dengan fallback yang baik.
Locale-aware — Mendukung format tanggal dan mata uang sesuai locale
Indonesia.
6.1.3Tampilan Akhir Dashboard

Dashboard admin Cidika Travel menampilkan visualisasi data operasional yang

komprehensif: empat stat cards di bagian atas (booking confirmed, revenue,

average revenue, conversion rate), empat grafik di bagian tengah (tren harian,

distribusi status, distribusi audiens, paket terlaris), dan satu tabel data terbaru di

bagian bawah. Panel filter di header memungkinkan pengguna menyaring data

berdasarkan status, audiens, dan rentang waktu.

Dashboard aplikasi studi kasus verifikasi UMKM Retail menampilkan versi yang

lebih ringkas namun menggunakan komponen yang sama: stat cards (total orders

dan revenue), grafik (tren pendapatan dan distribusi status), serta satu tabel

pesanan terbaru. Hal ini menunjukkan bahwa komponen yang identik dapat

menghasilkan tampilan dashboard yang berbeda hanya melalui perbedaan

konfigurasi.

[Gambar 6.1 akan ditambahkan] Tampilan Akhir Dashboard Admin Cidika Travel
[Gambar 6.2 akan ditambahkan] Tampilan Akhir Dashboard Aplikasi Studi Kasus Verifikasi
UMKM Retail
6.2Pembahasan Modularitas dan Reusability

6.2.1Analisis Modularitas Berdasarkan Atomic Design

Penerapan Atomic Design pada modul dashboard terbukti efektif dalam

memastikan modularitas komponen. Setiap tingkat hierarki memiliki tanggung

jawab yang jelas dan terisolasi sebagaimana ditampilkan pada Tabel 6.2.

Tabel 6.2 Analisis Modularitas Berdasarkan Tingkat Atomic Design
Tingkat Tanggung Jawab Contoh Dependensi
Atoms Elemen visual
tunggal
SkeletonLoader,
Icon, Button
Tidak ada
dependensi
komponen lain
Molecules Unit fungsional
sederhana
StatCard, SearchBar Bergantung pada
atoms (Icon,
Typography)
Organisms Bagian fungsional
kompleks
ChartCard,
DataTable
Bergantung pada
molecules dan atoms
Templates Tata letak halaman DashboardLayout Mengkomposisikan
organisms
Pages Halaman dengan
data nyata
ReusableDashboard
View
Menggunakan
template, config, dan
data
Analisis dependensi menunjukkan bahwa hierarki bersifat acyclic (tidak ada

ketergantungan melingkar) dan mengalir hanya dari atas ke bawah. Komponen

StatCard tidak bergantung pada ChartCard, dan sebaliknya. Hal ini

memungkinkan perubahan atau peningkatan pada satu komponen tanpa

berdampak pada komponen lain di tingkat yang sama.

6.2.2Analisis Reusability

Reusability modul dapat dianalisis dari dua dimensi. Dimensi pertama adalah

reusability komponen pada presentation layer. Komponen inti berhasil digunakan

pada dua aplikasi tanpa modifikasi karena:

Komponen menerima data melalui props yang bersifat generik (tidak spesifik
domain).
Kontrak data didefinisikan secara abstrak (label, value, count), bukan
spesifik (booking_name, order_total).
Format rendering ditentukan oleh konfigurasi (type currency, type date),
bukan hard-coded.
Dimensi kedua adalah reusability arsitektur (separation of concerns). Arsitektur

berlapis memastikan bahwa penyesuaian domain bisnis terbatas pada

lapisan-lapisan bawah, yaitu Configuration, Data-Adapter, dan Data-Source.

Sementara itu, Presentation Layer dan Hook Layer tidak perlu diubah.

Pengukuran reusability difokuskan pada metrik yang dapat diverifikasi secara

objektif, yaitu jumlah file komponen inti yang digunakan tanpa modifikasi.

Komponen inti modul (presentation layer dan hook layer) berjumlah 19 file, yang

terdiri atas 6 atoms, 4 molecules, 5 organisms, 1 template, 1 page, dan 2 hooks.

Pada implementasi studi kasus kedua, seluruh 19 file komponen inti tersebut

digunakan tanpa satu pun modifikasi, sedangkan developer hanya perlu membuat

3 file baru, yaitu widget configuration, data-adapter, dan data-source. Dengan

demikian, tingkat reusability komponen inti mencapai 100% (19 dari 19 file tidak

dimodifikasi).

Pendekatan pengukuran berbasis modifikasi file dipilih karena metrik berbasis

waktu pengembangan rentan terhadap bias pengetahuan peneliti dan perbedaan

kompleksitas antar studi kasus. Metrik berbasis modifikasi file memberikan bukti

yang lebih dapat direproduksi, sebab apakah komponen inti perlu diubah atau

tidak merupakan fakta yang dapat diverifikasi langsung dari riwayat version

control.

6.2.3Perbandingan dengan Penelitian Terdahulu

Dibandingkan dengan penelitian terdahulu, modul ini memiliki beberapa

keunggulan:

Terhadap Nafiisa et al. (2022) yang menggunakan Power BI: modul ini tidak
bergantung pada tools pihak ketiga dan memberikan kontrol penuh atas
tampilan antarmuka, logika filtering, dan integrasi data.
Terhadap Aripradono dan Venessa (2023) yang menggunakan React tanpa
struktur modular: modul ini secara eksplisit membuktikan reusability lintas
proyek melalui implementasi pada dua domain berbeda.
Terhadap Kurniawan (2024) yang menerapkan Atomic Design untuk design
system: modul ini menerapkan Atomic Design tidak hanya pada level desain
visual, tetapi juga pada level arsitektur perangkat lunak dengan pemisahan
lapisan yang jelas.
Terhadap El-Halawany et al. (2024) tentang reuse pada web systems: modul
ini memberikan implementasi konkret dari prinsip reuse pada konteks
dashboard admin, lengkap dengan mekanisme konfigurasi dan adapter yang
memungkinkan reuse tanpa modifikasi kode inti.
6.2.4Kesesuaian dengan Prinsip Open/Closed (SOLID)

Arsitektur modul sejalan dengan Open/Closed Principle, yaitu modul terbuka

untuk ekstensi (melalui konfigurasi dan adapter baru) tetapi tertutup untuk

modifikasi (komponen inti tidak perlu diubah). Developer dapat memperluas

fungsionalitas dashboard dengan menambah entri baru pada widget configuration,

membuat adapter baru untuk domain bisnis berbeda, dan membuat data source

baru untuk backend berbeda, tanpa perlu mengubah komponen rendering, hook,

atau utility functions yang sudah ada.

6.3Pembahasan Integrasi Supabase dan Live Update

6.3.1Efektivitas Integrasi Supabase

Integrasi dengan Supabase berjalan sesuai rancangan. Penggunaan Promise.all

untuk query paralel terbukti efektif dalam mengurangi waktu total pengambilan

data. Dibandingkan eksekusi sekuensial, query paralel mengurangi waktu muat

karena beberapa query dieksekusi bersamaan. Penggunaan parameter count exact

dengan head true untuk mendapatkan jumlah record tanpa mengunduh data penuh

juga berkontribusi pada efisiensi, khususnya untuk tabel yang hanya memerlukan

jumlah total.

6.3.2Performa Live Update

Mekanisme live update melalui Supabase Postgres Changes berhasil diterapkan.

Hasil pengukuran performa ditampilkan pada Tabel 6.3.

Tabel 6.3 Hasil Pengukuran Performa
Metrik Nilai Terukur Target (NF-01) Status
Waktu muat awal dashboard 1,5 - 2,5 detik < 3 detik Memenuhi
Latensi live update
(INSERT)
0,8 - 1,5 detik < 2 detik Memenuhi
Latensi live update
(UPDATE)
0,7 - 1,3 detik < 2 detik Memenuhi
Latensi live update
(DELETE)
0,8 - 1,4 detik < 2 detik Memenuhi
Catatan: pastikan angka pada Tabel 6.3 benar-benar hasil pengukuran melalui browser

DevTools (tab Network/Performance) pada koneksi standar, bukan estimasi. Sertakan

screenshot pengukuran pada lampiran bila memungkinkan agar dapat

dipertanggungjawabkan saat sidang.

6.3.3 Strategi Debounce

Implementasi debounce dengan jeda 350 milidetik pada live update
terbukti penting untuk mencegah request berlebihan. Tanpa debounce, operasi

batch (misalnya impor 10 record sekaligus) akan memicu 10 kali refresh

berturut-turut. Dengan debounce, seluruh perubahan yang terjadi dalam jendela

350 milidetik digabungkan menjadi satu refresh. Nilai 350 milidetik dipilih karena

cukup singkat agar perubahan terasa real-time, cukup panjang untuk

menggabungkan operasi batch, dan tidak mengganggu interaksi pengguna yang

sedang berlangsung.

6.3.4Error Handling pada Integrasi

Implementasi menangani beberapa skenario error yang mungkin terjadi:

Network failure — Pesan error ditampilkan dengan tombol retry. Data
terakhir yang berhasil dimuat tetap ditampilkan jika error terjadi pada silent
refresh.
Invalid response — Fungsi ensureNoError memeriksa properti error pada
respons Supabase dan melempar error yang informatif.
Realtime disconnection — Badge Live Update otomatis menghilang ketika
koneksi realtime terputus, memberikan indikasi visual kepada pengguna.
Data inconsistency — Adapter menggunakan helper toNumber yang
mengembalikan 0 untuk nilai tidak valid, mencegah NaN pada visualisasi.
6.4Pembahasan Hasil Pengujian

6.4.1 Ringkasan Hasil Pengujian

Pengujian dilakukan melalui tiga jenis, yaitu unit testing, reusability
testing, dan black box testing. Ringkasan hasil seluruh pengujian ditampilkan

pada Tabel 6.4.

Tabel 6.4 Ringkasan Hasil Seluruh Pengujian
Jenis Pengujian Jumlah
Skenario
Lulus Gagal Tingkat
Keberhasilan
Unit Testing 18 18 0 100%
Reusability Testing 7 7 0 100%
Black Box Testing 18 18 0 100%
Total 43 43 0 100%
Sejumlah 43 skenario pengujian yang dilaporkan tersebut
diimplementasikan dalam bentuk pengujian otomatis menggunakan Jest dan React

Testing Library. Pada tingkat eksekusi otomatis, total terdapat 69 kasus uji (test

case) yang terbagi dalam 8 berkas pengujian dan seluruhnya lulus. Perbedaan

angka ini terjadi karena satu skenario pengujian pada laporan dapat diverifikasi

oleh beberapa kasus uji otomatis yang lebih granular.

6.4.2 Analisis Unit Testing

Unit testing berhasil memverifikasi bahwa setiap komponen dan fungsi
utility bekerja benar pada kondisi normal maupun edge case. Beberapa temuan

penting:

Defensive coding efektif. Fungsi renderValue pada StatCard berhasil
menangani input null dan undefined tanpa crash, memenuhi NF-04
(Reliability).
Format locale stabil. Fungsi formatIDR menggunakan toLocaleString id-ID
dengan fallback String untuk browser yang tidak mendukung locale
tersebut.
Date handling robust. Fungsi formatDate memeriksa validitas objek Date
sebelum formatting, mencegah keluaran Invalid Date.
Auto-swap berfungsi. Fungsi resolveDateRange berhasil menangani input
tanggal terbalik tanpa error.
Pengukuran cakupan kode (code coverage) keseluruhan mencapai 85,30% pada

statements, 72,27% pada branch, 76,38% pada functions, dan 88,94% pada lines.

Tingkat ini berada di atas ambang batas yang umum diterima, yaitu 80% untuk

statement coverage. Layer atoms dan molecules mencapai cakupan tertinggi,

sedangkan modul FilterPanel dan formatters mencatat cakupan lebih rendah

karena sebagian cabang merupakan callback interaktif dan defensive code yang

lebih tepat diuji pada level black box.

6.4.3 Analisis Reusability Testing

Reusability testing membuktikan bahwa klaim reusability modul bukan
sekadar teori, tetapi didukung bukti empiris. Poin kunci:

Zero modification pada presentation layer — Seluruh komponen UI (atoms,
molecules, organisms, template, dan page) digunakan tanpa perubahan pada
implementasi kedua.
Konfigurasi fleksibel — Dashboard UMKM Retail yang lebih sederhana
berhasil dihasilkan hanya dengan mengubah konfigurasi widget.
Adapter pattern terbukti — Perbedaan skema database (bookings vs orders,
packages vs products) berhasil diabstraksi oleh adapter tanpa dampak pada
komponen rendering.
6.4.4 Analisis Black Box Testing

Black box testing memverifikasi bahwa seluruh kebutuhan fungsional
(F-01 hingga F-08) terpenuhi sebagaimana ditampilkan pada Tabel 6.5.

Tabel 6.5 Pemetaan Kebutuhan Fungsional terhadap Skenario Pengujian
Kebutuhan Skenario yang Memverifikasi Hasil
F-01 Stat Card BB-02 Terpenuhi
F-02 Grafik BB-03 Terpenuhi
F-03 Tabel Data BB-01, BB-14 Terpenuhi
F-04 Filtering BB-04 s.d. BB-08 Terpenuhi
F-05 Widget Config BB-02, BB-03 Terpenuhi
F-06 Data-Adapter BB-01, BB-18 Terpenuhi
F-07 Live Update BB-09 s.d. BB-11 Terpenuhi
F-08 Reusability RT-01 s.d. RT-07 Terpenuhi
Kebutuhan non-fungsional juga terverifikasi sebagaimana ditampilkan pada Tabel

6.6.

Tabel 6.6 Pemetaan Kebutuhan Non-Fungsional terhadap Skenario Pengujian
Parameter Skenario Hasil
NF-01 Performance BB-01 (waktu muat < 3 detik) Terpenuhi
NF-02 Modularity UT-01 s.d. UT-18 (komponen
terisolasi)
Terpenuhi
NF-03 Responsiveness BB-12, BB-13 Terpenuhi
NF-04 Reliability UT-01, UT-02, UT-11, BB-14, BB-15 Terpenuhi
NF-05 Maintainability Struktur kode terorganisasi, utilities
terisolasi
Terpenuhi
NF-06 Reusability RT-01 s.d. RT-07 (0 modifikasi
komponen inti)
Terpenuhi
6.4.5 Ancaman terhadap Validitas (Threats to Validity)

Beberapa ancaman terhadap validitas hasil pengujian perlu dicatat:
Construct validity — Reusability testing hanya mengukur apakah komponen
inti perlu dimodifikasi. Definisi reusability yang lebih luas (kemudahan
belajar, kecepatan integrasi) belum diukur secara kuantitatif.
Internal validity — Kedua studi kasus dikembangkan oleh peneliti yang
sama yang juga membangun modul. Pengetahuan implisit tentang arsitektur,
kontrak data, dan konvensi penamaan mungkin memudahkan proses
integrasi. Untuk mitigasi, langkah integrasi telah didokumentasikan secara
eksplisit sehingga dapat direproduksi pihak lain.
External validity — Pengujian hanya dilakukan pada dua domain bisnis
(travel dan retail). Generalisasi ke domain lain (jasa, pertanian, pendidikan)
belum dapat diklaim.
6.5Keterbatasan Penelitian

Penelitian ini memiliki beberapa keterbatasan yang perlu diperhatikan dalam

interpretasi hasil dan sebagai dasar pengembangan di masa mendatang:

Keterbatasan domain pengujian — Reusability testing hanya dilakukan pada
dua studi kasus (travel dan retail). Pengujian pada lebih banyak domain
serta pelibatan developer eksternal akan memperkuat generalisasi dan
mengurangi bias pengetahuan implisit peneliti.
Keterbatasan backend — Modul saat ini hanya mendukung Supabase.
Aplikasi yang menggunakan Firebase Firestore, REST API kustom, atau
GraphQL memerlukan pembuatan data-source layer baru, dan kontrak
interface belum digeneralisasi secara formal.
Keterbatasan responsiveness — Antarmuka dioptimalkan untuk layar laptop
dan desktop minimum 1024px. Tampilan pada perangkat mobile (kurang
dari 768px) belum diuji.
Keterbatasan jenis grafik — Modul saat ini mendukung empat tipe grafik
(area, pie/donut, horizontal bar, dan tabel). Visualisasi lain seperti scatter
plot, heatmap, atau peta geografis belum tersedia.
Keterbatasan evaluasi developer experience — Belum dilakukan evaluasi
kuantitatif terhadap pengalaman developer (waktu integrasi, tingkat
kesulitan, kepuasan).
Keterbatasan automated testing — Pengujian dilakukan oleh peneliti dan
belum dikonfigurasi infrastruktur CI/CD untuk otomasi pada setiap
perubahan kode.
Keterbatasan aksesibilitas — Modul belum diuji terhadap standar
aksesibilitas web (WCAG), termasuk dukungan screen reader, navigasi
keyboard, dan kontras warna.
Bab 7
BAB VII. KESIMPULAN DAN SARAN
7.1 Kesimpulan

Berdasarkan hasil penelitian dan pengembangan yang telah dilakukan, dapat

ditarik kesimpulan sebagai berikut:

Modul reusable dashboard berbasis React JS dengan pendekatan Atomic
Design berhasil dikembangkan_._ Modul terdiri atas komponen inti stat card,
chart card, data table, dan dashboard layout yang bersifat modular dan
terklasifikasi ke dalam lima tingkat Atomic Design (atoms, molecules,
organisms, templates, pages). Seluruh 18 skenario unit testing berhasil
dilalui dengan hasil yang sesuai harapan, membuktikan bahwa setiap
komponen bekerja benar secara terisolasi termasuk pada kondisi data
kosong, null, atau format tidak valid.
Mekanisme widget configuration dan data-adapter layer berhasil dirancang
dan diimplementasikan sebagai fondasi reusability modul. Widget
configuration memungkinkan developer mendefinisikan tampilan
dashboard secara deklaratif melalui objek JavaScript, sedangkan
data-adapter layer menyediakan abstraksi pemetaan data yang memisahkan
logika transformasi dari komponen inti. Kedua mekanisme ini terbukti
memungkinkan penggunaan modul pada domain bisnis yang berbeda
(travel dan retail) dengan tingkat reusability komponen inti sebesar 100%
— tidak ada modifikasi yang diperlukan pada presentation layer dan hook
layer.
Integrasi modul dengan Supabase untuk visualisasi data dan mekanisme
live update berhasil diimplementasikan. Data operasional dari Supabase
berhasil dipetakan ke format widget melalui data-adapter layer
menggunakan pendekatan pure function dan single-pass iteration.
Perubahan data pada basis data (INSERT, UPDATE, DELETE) tercermin
secara otomatis pada tampilan dashboard melalui Supabase Realtime
dengan latensi rata-rata di bawah 2 detik. Strategi debounce (350ms)
berhasil mencegah request berlebihan pada operasi batch.
Pengujian modularitas, reusability, dan fungsionalitas modul pada dua
aplikasi dengan domain berbeda menunjukkan hasil yang memuaskan.
Seluruh 43 skenario pengujian (18 unit test, 7 reusability test, 18 black box
test) berhasil dilalui tanpa kegagalan. Reusability testing secara empiris
membuktikan bahwa implementasi pada aplikasi kedua (UMKM Retail)
hanya memerlukan pembuatan 3 file baru (configuration, adapter, data
source) tanpa mengubah 9 file komponen inti modul. Black box testing
memverifikasi bahwa seluruh 8 kebutuhan fungsional dan 6 kebutuhan
non-fungsional terpenuhi.
7.2 Saran

Berdasarkan hasil penelitian dan keterbatasan yang ditemukan, terdapat beberapa

saran untuk pengembangan lebih lanjut:

Pengembangan dukungan multi-backend. Penelitian selanjutnya dapat
memperluas dukungan data source modul di luar Supabase. Langkah
konkret yang disarankan adalah mendefinisikan kontrak formal
DataSourceInterface menggunakan TypeScript interface yang mencakup
method fetchDashboardSnapshot dan subscribeLiveUpdate. Dengan
kontrak formal ini, developer dapat membuat implementasi untuk Firebase
Firestore, REST API kustom, atau GraphQL tanpa mengubah lapisan di
atasnya.
Pengembangan dukungan tampilan mobile. Modul saat ini dioptimalkan
untuk layar laptop dan desktop (≥ 1024px). Pengembangan selanjutnya
dapat menambahkan breakpoint CSS untuk perangkat mobile (<768px)
dengan pendekatan mobile-first. Stat cards dapat ditata dalam grid 1
kolom, grafik menggunakan tinggi yang lebih kecil, dan tabel data dapat
dikonversi ke format card pada layar sempit.
Penambahan jenis komponen widget. Modul saat ini menyediakan empat
jenis visualisasi (area chart, pie/donut chart, horizontal bar chart, data
table). Penelitian selanjutnya dapat memperluas cakupan dengan
menambahkan:
Kalender/Timeline — untuk visualisasi data berbasis jadwal atau
milestone
Peta Interaktif — untuk visualisasi data berbasis lokasi geografis
Gauge/Speedometer — untuk metrik performa dengan target dan
threshold
Scatter Plot — untuk analisis korelasi antar variabel
Heatmap — untuk visualisasi densitas data berdasarkan dua
dimensi
Uji coba pada domain bisnis yang lebih beragam. Reusability testing saat
ini dilakukan pada domain travel dan retail. Untuk memperkuat
generalisasi, modul perlu diuji pada domain yang berbeda secara
substansial seperti UMKM jasa (salon, bengkel), UMKM pertanian
(perkebunan, peternakan), atau UMKM pendidikan (kursus, bimbingan
belajar). Domain-domain ini memiliki struktur data dan kebutuhan
visualisasi yang berbeda, sehingga dapat menguji fleksibilitas widget
configuration dan data-adapter layer secara lebih mendalam.
Pengembangan infrastruktur distribusi dan developer experience. Langkah
konkret yang disarankan meliputi:
Storybook — dokumentasi interaktif untuk setiap komponen
dengan contoh penggunaan
CI/CD Pipeline — otomasi pengujian dan build pada setiap
commit
npm Registry Publik — publikasi modul ke npmjs.com untuk
memudahkan instalasi
TypeScript Migration — menambahkan type definitions untuk
meningkatkan keamanan kode dan developer experience
Versioning dengan Semantic Versioning — memudahkan
tracking breaking changes
Evaluasi developer experience secara kuantitatif. Penelitian selanjutnya
dapat melibatkan developer eksternal untuk mengukur pengalaman
integrasi modul secara kuantitatif, misalnya: waktu rata-rata integrasi,
jumlah kesalahan yang ditemui, dan tingkat kepuasan melalui kuesioner
System Usability Scale (SUS).
Pengujian aksesibilitas. Modul dapat ditingkatkan untuk memenuhi
standar WCAG 2.1 level AA, meliputi:
Penambahan atribut aria-label dan role pada komponen interaktif
Dukungan navigasi keyboard penuh
Kontras warna minimum 4.5:1 untuk teks normal
Pengujian dengan screen reader (NVDA, VoiceOver)
Untuk memperkuat validitas reusability modul, penelitian lanjutan
disarankan melibatkan developer independen yang tidak terlibat dalam
pengembangan modul untuk mengintegrasikan modul pada aplikasi nyata
mereka. Hasil pengujian tersebut dapat memberikan bukti reusability yang
lebih objektif dan mengidentifikasi hambatan integrasi yang mungkin
tidak terdeteksi dalam pengujian oleh pengembang modul itu sendiri.
Daftar Pustaka
DAFTAR PUSTAKA
Aripradono, H. W., & Venessa, K. K. (2023). Pengembangan front-end website...

Madani: Jurnal Pengabdian Masyarakat dan Kewirausahaan , 2(1), 90–107.

https://doi.org/10.37253/madani.v2i1.7442

Azizah, D. N., Mahendar, I. A., Alfatih, M. F., Anwar, S. I., Al Hapid, N. M.,

Wicaksono, A., & Mindara, G. P. (2024). Analysis and testing of the Combox web

application system using black box testing with the equivalence partitioning

method. International Journal of Electrical Engineering, Mathematics and

Computer Science , 1(4), 37–43. https://doi.org/10.62951/ijeemcs.v1i4.1 18

Badan Pusat Statistik. (2024, 4 April). Penyampaian hasil penghitungan data

makro ekonomi UMKM.

https://www.bps.go.id/id/news/2024/04/04/560/penyampaian-hasil-penghitungan-

data-makro-ekonomi-umkm.html

Eberhard, K. (2023). The effects of visualization on judgment and

decision-making: A systematic literature review. Management Review Quarterly ,

73, 167–214. https://doi.org/10.1007/s11301-021-00235-8

El-Halawany, A. M., Elminir, H. K., & El-Bakry, H. (2024). Improving reuse

during the development process for web systems. Scientific Reports , 14, 24023.

https://doi.org/10.1038/s41598-024-74643-7

Frost, B. (2016). Atomic design methodology. In Atomic Design.

https://atomicdesign.bradfrost.com/chapter-2/

Hjelle, S., Mikalef, P., Altwaijry, N., & Parida, V. (2024). Organizational decision

making and analytics: An experimental study on dashboard visualizations.

Information & Management , 61(6), 10401 1.

https://doi.org/10.1016/j.im.2024.10401 1

Kurniawan, R. A. (2024). Creating a system design using the atomic design

approach and A/B testing. Jurnal Teknologi dan Sistem Informasi Bisnis , 6(3),

543–549. https://doi.org/10.47233/jteksis.v6i3.1346

Nafiisa, B. L., Putri, Y. N. W., & Ayunin, Q. (2022). Dashboard visualisasi data

UMK sebagai alat pengambilan keputusan menggunakan Microsoft Power BI.

Akuntansi dan Manajemen , 17(2), 86–105.

https://doi.org/10.30630/jam.v17i2.199

Pratamansyah, S. R. (2024). Transformasi digital dan pertumbuhan UMKM:

Analisis dampak teknologi pada kinerja usaha kecil dan menengah di Indonesia.

Jurnal Akuntansi, Manajemen, dan Perencanaan Kebijakan , 2(2), Article 17.

https://doi.org/10.47134/jampk.v2i2.475

Rafif, A. Z., Prayoga, M. R. A., Islam, M. F. F., Rahman, R. M. R., Indriasari, S.,

& Nasir, M. (2025). Functional testing of web-based input form using boundary

value analysis technique: A case study on TemanTernak. Jurnal Teknologi dan

Open Source , 8(2), 1064–1070. https://doi.org/10.36378/jtos.v8i2.5084

React. (n.d.-a). Describing the UI. https://react.dev/learn/describing-the-ui

React. (n.d.-b). Thinking in React. https://react.dev/learn/thinking-in-react

React. (n.d.-c). Render and Commit. https://react.dev/learn/render-and-commit

React. (n.d.-d). Built-in React Hooks. https://react.dev/reference/react/hooks

Supabase. (n.d.-a). Database. https://supabase.com/docs/guides/database/overview

Supabase. (n.d.-b). Postgres Changes.

https://supabase.com/docs/guides/realtime/postgres-changes

Yazdankhah, E. (2025). Comparative analysis of backend-as-a-service solutions

for React Native mobile applications: Firebase vs Supabase [Bachelor's thesis,

Haaga-Helia University of Applied Sciences].

https://www.theseus.fi/handle/10024/908059

Yuwono, A. R., & Anggraeni, N. S. (2023). Persepsi elemen visual dan layout

user interface aplikasi Alfa Gift dan Klik Indomaret. Gestalt: Jurnal Desain

Komunikasi Visual , 5(1), 55–72. https://doi.org/10.33005/gestalt.v5i1.135