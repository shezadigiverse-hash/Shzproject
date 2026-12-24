/* =========================================================
   NUSANTARA — Buku Game Sejarah Indonesia
   Data bab, kuis, lencana, dan logika permainan.
   ========================================================= */

const CHAPTERS = [
  {
    title: "Jejak Pertama",
    subtitle: "Masa Praaksara",
    emoji: "🦴",
    badge: { icon: "🦴", name: "Penjelajah Purba" },
    pages: [
      {
        heading: "Sebelum Tulisan Ada",
        text: "Bayangkan kamu berdiri di tepi Sungai Bengawan Solo, ratusan ribu tahun lalu. Belum ada kerajaan, belum ada buku, belum ada huruf. Hanya hutan, sungai, dan manusia yang bertahan hidup dengan berburu dan meramu.<br><br>Di lembah inilah <b>Eugene Dubois</b> menemukan fosil <span class=\"term\">Pithecanthropus erectus</span> di Trinil pada tahun <b>1891</b>. Pada tahun <b>2003</b>, para peneliti menemukan <span class=\"term\">Homo floresiensis</span> di Liang Bua, Flores. Fosil itu dijuluki \"manusia kerdil\" karena tubuhnya kecil. Penemuan-penemuan ini menjadi bukti bahwa Nusantara sudah dihuni sejak zaman purba."
      },
      {
        heading: "Zaman Batu",
        text: "Masyarakat praaksara melewati beberapa zaman. Pada <span class=\"term\">Paleolitikum</span> (zaman batu tua), manusia memakai alat batu kasar dan masih berpindah-pindah tempat. Pada <span class=\"term\">Mesolitikum</span> (zaman batu tengah), mereka mulai menetap di tepi pantai dan meninggalkan tumpukan kerang bernama <b>kjokkenmoddinger</b>.<br><br>Pada <span class=\"term\">Neolitikum</span> (zaman batu muda), alat batu sudah halus, seperti beliung persegi. Manusia mulai bercocok tanam dan tinggal di rumah. Pada <span class=\"term\">Megalitikum</span> (zaman batu besar), mereka membuat menhir, dolmen, dan sarkofagus untuk menghormati roh leluhur."
      },
      {
        heading: "Zaman Logam dan Jejak Kebudayaan",
        text: "Setelah batu, manusia mengenal logam. Pada <span class=\"term\">zaman perundagian</span>, mereka membuat nekara, kapak corong, dan moko dari perunggu. Masyarakat juga sudah pandai berlayar dengan perahu bercadik. Kemampuan ini kelak menjadi bekal penting dalam <b>jalur rempah</b>.<br><br>Jejak lain yang menakjubkan adalah lukisan cadas di Maros, Sulawesi Selatan. Lukisan ini termasuk yang tertua di dunia. Semua peninggalan itu menunjukkan bahwa nenek moyang bangsa Indonesia sudah cerdas dan kreatif sejak dahulu."
      }
    ],
    fact: "Kisah masa praaksara tidak ditulis dengan huruf, tetapi dengan alat, fosil, dan lukisan di dinding gua.",
    quiz: {
      question: "Manusia purba dari Trinil, Jawa Tengah, yang ditemukan Eugene Dubois pada tahun 1891 adalah ...",
      options: ["Pithecanthropus erectus", "Homo floresiensis", "Homo sapiens", "Australopithecus africanus"],
      answer: 0,
      explain: "Eugene Dubois menemukan fosil Pithecanthropus erectus di Trinil pada 1891. Homo floresiensis ditemukan di Liang Bua, Flores, pada 2003."
    }
  },
  {
    title: "Cahaya Dharma",
    subtitle: "Kerajaan Hindu-Buddha",
    emoji: "🛕",
    badge: { icon: "🛕", name: "Saksi Candi" },
    pages: [
      {
        heading: "Kutai dan Tarumanagara",
        text: "Sekitar awal abad ke-4, pengaruh budaya India masuk ke Nusantara lewat jalur perdagangan laut. Lahirlah kerajaan-kerajaan bercorak Hindu dan Buddha.<br><br><b>Kutai Martadipura</b> di Kalimantan Timur dianggap sebagai kerajaan tertua di Nusantara. Rajanya yang terkenal adalah <b>Mulawarman</b>. Buktinya berupa tujuh <span class=\"term\">Prasasti Yupa</span> yang ditulis di tiang batu. Di Jawa Barat berdiri <b>Tarumanagara</b> dengan raja terkenal <b>Purnawarman</b>, yang meninggalkan Prasasti Ciaruteun."
      },
      {
        heading: "Sriwijaya dan Mataram Kuno",
        text: "Di Sumatera berdiri <b>Sriwijaya</b>, kerajaan maritim yang berpusat di Palembang. Sriwijaya menguasai jalur pelayaran dan menjadi pusat agama Buddha pada masa pemerintahan <b>Balaputradewa</b>.<br><br>Di Jawa Tengah berdiri <b>Mataram Kuno</b>. Dinasti Sanjaya membangun candi-candi Hindu, sedangkan Dinasti Sailendra membangun <b>Borobudur</b>, candi Buddha terbesar di dunia. Pada masa <b>Rakai Pikatan</b>, dibangun pula <b>Prambanan</b>, candi Hindu yang megah. Kamu bisa membayangkan betapa besar kekuatan dan keahlian mereka."
      },
      {
        heading: "Singasari dan Majapahit",
        text: "Pada tahun 1222, <b>Ken Arok</b> mendirikan <b>Singasari</b>. Kerajaan itu runtuh, lalu berdirilah <b>Majapahit</b> pada tahun 1293 oleh <b>Raden Wijaya</b>.<br><br>Majapahit mencapai puncak kejayaan pada masa <b>Hayam Wuruk</b> dengan Mahapatih <b>Gajah Mada</b>. Gajah Mada terkenal dengan <span class=\"term\">Sumpah Palapa</span>: tekadnya untuk mempersatukan Nusantara. Di era ini lahir <i>Negarakertagama</i> karya Mpu Prapanca dan <i>Sutasoma</i> karya Mpu Tantular. Dari <i>Sutasoma</i> lahir semboyan <b>Bhinneka Tunggal Ika</b>. Majapahit mulai melemah pada abad ke-15."
      }
    ],
    fact: "Borobudur dibangun pada abad ke-8 sampai ke-9. Candi ini sekarang menjadi Situs Warisan Dunia UNESCO.",
    quiz: {
      question: "Mahapatih Majapahit yang bersumpah mempersatukan Nusantara dikenal sebagai ...",
      options: ["Gajah Mada", "Ken Arok", "Mpu Prapanca", "Raden Wijaya"],
      answer: 0,
      explain: "Gajah Mada adalah Mahapatih Majapahit yang mengucapkan Sumpah Palapa. Ken Arok adalah pendiri Singasari. Mpu Prapanca adalah penulis Negarakertagama."
    }
  },
  {
    title: "Islam Menyapa Nusantara",
    subtitle: "Kerajaan Islam",
    emoji: "🕌",
    badge: { icon: "🕌", name: "Penjaga Jalur Rempah" },
    pages: [
      {
        heading: "Jalur Rempah dan Pedagang Muslim",
        text: "Islam masuk ke Nusantara dengan cara damai. Pedagang muslim dari Arab, Persia, Gujarat, dan Tiongkok membawa agama ini lewat jalur pelayaran dan perdagangan rempah.<br><br>Penyebaran Islam juga terjadi melalui pernikahan, dakwah, pendidikan pesantren, dan seni budaya. Di pesisir utara Sumatera berdiri <b>Samudra Pasai</b>, kerajaan Islam pertama di Nusantara. Rajanya yang terkenal adalah <b>Sultan Malik as-Saleh</b>. Kamu sedang berjalan di pasar pelabuhan yang ramai, penuh aroma rempah dan bunyi azan."
      },
      {
        heading: "Demak, Aceh, dan Gowa-Tallo",
        text: "Di Jawa berdiri <b>Kesultanan Demak</b> yang dipimpin <b>Raden Patah</b>. Demak dibantu oleh para ulama yang dikenal sebagai <b>Wali Songo</b>, seperti Sunan Kalijaga yang berdakwah lewat wayang.<br><br>Di ujung barat berdiri <b>Aceh Darussalam</b> dengan raja terkenal <b>Sultan Iskandar Muda</b>. Di Sulawesi Selatan berdiri <b>Gowa-Tallo</b> di bawah <b>Sultan Hasanuddin</b>, yang dijuluki \"Ayam Jantan dari Timur\". Di Maluku, <b>Ternate</b> dan <b>Tidore</b> menjadi penguasa jalur rempah."
      },
      {
        heading: "Warisan Islam Nusantara",
        text: "Islam membawa perubahan besar dalam kehidupan masyarakat. Lahir tradisi seperti <b>sekaten</b> dan <b>grebeg</b>, bangunan seperti <b>Masjid Agung Demak</b>, serta lembaga pendidikan seperti <b>pesantren</b>.<br><br><b>Sultan Agung</b> dari Mataram Islam (1613–1645) berani menyerang markas VOC di Batavia pada 1628 dan 1629. Meskipun gagal, serangan itu menunjukkan perlawanan rakyat terhadap penjajah. Warisan budaya Islam masih hidup dalam masyarakat Indonesia hari ini."
      }
    ],
    fact: "Sunan Kalijaga menyebarkan Islam di Jawa melalui seni wayang kulit dan tembang.",
    quiz: {
      question: "Kerajaan Islam pertama di Nusantara adalah ...",
      options: ["Samudra Pasai", "Kesultanan Demak", "Aceh Darussalam", "Gowa-Tallo"],
      answer: 0,
      explain: "Samudra Pasai di pesisir utara Sumatera adalah kerajaan Islam pertama di Nusantara. Demak adalah kerajaan Islam pertama di Jawa."
    }
  },
  {
    title: "Masa Kelam",
    subtitle: "Penjajahan Bangsa Eropa",
    emoji: "⚓",
    badge: { icon: "⚔️", name: "Pejuang Nusantara" },
    pages: [
      {
        heading: "Rempah, Portugis, dan VOC",
        text: "Nusantara terkenal karena rempah-rempahnya: cengkih, pala, dan lada. Bangsa Eropa datang untuk menguasai perdagangan itu.<br><br><b>Portugis</b> menguasai Malaka pada <b>1511</b>. Pada <b>1596</b>, orang Belanda pertama kali tiba di Banten. Pada tahun <b>1602</b>, Belanda mendirikan <span class=\"term\">VOC</span> (Vereenigde Oostindische Compagnie), kongsi dagang yang memonopoli rempah. Gubernur Jenderal <b>Jan Pieterszoon Coen</b> merebut Jayakarta pada 1619 dan mengganti namanya menjadi <b>Batavia</b>."
      },
      {
        heading: "Tanam Paksa dan Politik Etis",
        text: "Pada tahun 1830, penjajah Belanda menjalankan <span class=\"term\">Tanam Paksa</span> (cultuurstelsel) di bawah <b>Johannes van den Bosch</b>. Rakyat wajib menanam kopi, tebu, dan nila di tanahnya. Hasilnya diserahkan kepada pemerintah kolonial. Kebijakan ini mendatangkan keuntungan besar bagi Belanda, tetapi rakyat menderita.<br><br>Pada tahun <b>1901</b>, Belanda menjalankan <b>Politik Etis</b>: irigasi, emigrasi, dan edukasi. Kebijakan edukasi melahirkan golongan terdidik. Kaum terdidik inilah yang kelak memimpin pergerakan nasional."
      },
      {
        heading: "Perlawanan Rakyat",
        text: "Di seluruh Nusantara, rakyat melawan penjajah. Di Maluku, <b>Pattimura</b> memimpin perlawanan pada 1817. Di Sumatera Barat, <b>Tuanku Imam Bonjol</b> memimpin Perang Padri. Di Jawa, <b>Pangeran Diponegoro</b> memimpin Perang Jawa pada tahun <b>1825–1830</b>. Di Aceh, <b>Cut Nyak Dhien</b> dan <b>Teuku Umar</b> berjuang gigih. Di tanah Batak, <b>Sisingamangaraja XII</b> melawan penjajah hingga gugur.<br><br>Pada tahun <b>1942</b>, Jepang menduduki Indonesia. Rakyat makin menderita karena kerja paksa atau <span class=\"term\">romusha</span>. Namun Jepang juga melatih pemuda dalam organisasi <b>PETA</b>. Kelak, latihan itu berguna untuk mempertahankan kemerdekaan."
      }
    ],
    fact: "Perang Jawa (1825–1830) dikenal juga sebagai Perang Diponegoro. Perang ini menjadi perlawanan terbesar di Jawa pada masa kolonial.",
    quiz: {
      question: "Siapa pemimpin Perang Jawa yang berlangsung pada tahun 1825–1830?",
      options: ["Pangeran Diponegoro", "Pattimura", "Tuanku Imam Bonjol", "Teuku Umar"],
      answer: 0,
      explain: "Pangeran Diponegoro memimpin Perang Jawa (1825–1830). Pattimura memimpin perlawanan di Maluku, dan Tuanku Imam Bonjol memimpin Perang Padri di Sumatera Barat."
    }
  },
  {
    title: "Bangkit",
    subtitle: "Pergerakan Nasional",
    emoji: "✊",
    badge: { icon: "✊", name: "Pemuda Bangsa" },
    pages: [
      {
        heading: "Kebangkitan Nasional",
        text: "Awal abad ke-20, kaum terdidik mulai bergerak. Pada <b>20 Mei 1908</b>, para pelajar STOVIA mendirikan <b>Budi Utomo</b> di bawah pimpinan <b>dr. Soetomo</b>. Tanggal ini diperingati sebagai <b>Hari Kebangkitan Nasional</b>.<br><br>Berdirilah organisasi-organisasi lain. <b>Sarekat Islam</b> menyuarakan nasib rakyat. <b>Indische Partij</b> didirikan oleh Tiga Serangkai: Douwes Dekker, Tjipto Mangoenkoesoemo, dan Ki Hajar Dewantara. <b>Muhammadiyah</b> berdiri pada 1912 dan bergerak di bidang pendidikan serta sosial."
      },
      {
        heading: "Sumpah Pemuda",
        text: "Pada <b>28 Oktober 1928</b>, Kongres Pemuda II digelar di Jakarta. Para pemuda dari berbagai daerah berkumpul dan mengucapkan ikrar yang dikenal sebagai <b>Sumpah Pemuda</b>. Isinya: satu tanah air, satu bangsa, dan satu bahasa, yaitu bahasa Indonesia.<br><br>Pada kongres itu juga diperdengarkan lagu <b>Indonesia Raya</b> ciptaan <b>W.R. Supratman</b>. Kamu bisa merasakan semangat persatuan yang menyalakan keberanian para pemuda Indonesia."
      },
      {
        heading: "Menuju Kemerdekaan",
        text: "Pada tahun <b>1927</b>, <b>Soekarno</b> mendirikan <b>PNI</b> (Partai Nasional Indonesia) dan memakai taktik nonkooperatif terhadap Belanda. Organisasi <b>Perhimpunan Indonesia</b> di Belanda juga menyuarakan kemerdekaan.<br><br>Saat Jepang berkuasa, dibentuk <b>BPUPK</b> untuk membahas rencana kemerdekaan. Pada <b>1 Juni 1945</b>, Soekarno menyampaikan gagasan dasar negara yang disebut <b>Pancasila</b>. Tanggal 22 Juni 1945 lahir Piagam Jakarta. Pada 7 Agustus 1945, Jepang membentuk <b>PPKI</b>. Persiapan kemerdekaan makin matang."
      }
    ],
    fact: "Ki Hajar Dewantara mendirikan Taman Siswa. Ia dikenal sebagai Bapak Pendidikan Nasional dengan semboyan \"Tut Wuri Handayani\".",
    quiz: {
      question: "Sumpah Pemuda diikrarkan pada tanggal ...",
      options: ["28 Oktober 1928", "20 Mei 1908", "17 Agustus 1945", "1 Juni 1945"],
      answer: 0,
      explain: "Sumpah Pemuda diikrarkan pada 28 Oktober 1928 dalam Kongres Pemuda II. Tanggal 20 Mei 1908 adalah berdirinya Budi Utomo."
    }
  },
  {
    title: "Detik Proklamasi",
    subtitle: "17 Agustus 1945",
    emoji: "🇮🇩",
    badge: { icon: "📜", name: "Saksi Kemerdekaan" },
    pages: [
      {
        heading: "Akhir Perang Dunia II",
        text: "Perang Dunia II memasuki babak akhir. Pada <b>6 Agustus 1945</b>, bom atom jatuh di Hiroshima. Tiga hari kemudian, <b>9 Agustus 1945</b>, bom atom jatuh di Nagasaki. Pada <b>14 Agustus 1945</b>, Jepang menyerah kepada Sekutu.<br><br>Kabar itu membuka peluang emas. Para pemuda mendesak agar kemerdekaan segera diproklamasikan tanpa menunggu Jepang. Pada <b>16 Agustus 1945</b>, golongan muda membawa Soekarno dan Hatta ke <b>Rengasdengklok</b>, Karawang. Mereka mendesak agar proklamasi dilakukan secepatnya."
      },
      {
        heading: "Malam Penuh Sejarah",
        text: "Pada malam 16 Agustus 1945, rombongan tiba di rumah Laksamana Jepang, <b>Tadashi Maeda</b>, di Jalan Imam Bonjol No. 1, Jakarta. Di ruang makan rumah itu, teks Proklamasi disusun oleh <b>Soekarno</b>, <b>Mohammad Hatta</b>, dan <b>Ahmad Soebardjo</b>.<br><br>Teks itu kemudian diketik oleh <b>Sayuti Melik</b>. Sang istri, <b>Fatmawati</b>, menjahit bendera merah putih. Langit malam seakan ikut menahan napas menyambut lahirnya sebuah bangsa."
      },
      {
        heading: "17 Agustus 1945",
        text: "Pada pagi hari, <b>17 Agustus 1945</b>, pukul <b>10.00</b> waktu Indonesia bagian barat, di Jalan Pegangsaan Timur No. 56, Jakarta, <b>Soekarno</b> membacakan teks Proklamasi didampingi <b>Mohammad Hatta</b>.<br><br>Bendera merah putih dikibarkan oleh <b>Latief Hendraningrat</b> dan <b>Suhud Sastrosuyoso</b>. Rakyat menyanyikan lagu Indonesia Raya. Berita kemerdekaan menyebar lewat radio dan surat kabar. Keesokan harinya, 18 Agustus 1945, PPKI mengesahkan UUD 1945 dan memilih Soekarno sebagai Presiden serta Mohammad Hatta sebagai Wakil Presiden. Hari itu menandai lahirnya <b>Negara Kesatuan Republik Indonesia</b>."
      }
    ],
    fact: "Teks Proklamasi disusun di rumah Laksamana Tadashi Maeda di Jalan Imam Bonjol No. 1, Jakarta.",
    quiz: {
      question: "Siapa yang mengetik teks Proklamasi?",
      options: ["Sayuti Melik", "Ahmad Soebardjo", "Fatmawati", "Latief Hendraningrat"],
      answer: 0,
      explain: "Teks Proklamasi diketik oleh Sayuti Melik. Ahmad Soebardjo ikut menyusun teksnya, Fatmawati menjahit bendera, dan Latief Hendraningrat mengibarkan bendera."
    }
  },
  {
    title: "Mempertahankan Kemerdekaan",
    subtitle: "Perang dan Diplomasi (1945–1959)",
    emoji: "🎖️",
    badge: { icon: "🎖️", name: "Pahlawan Diplomasi" },
    pages: [
      {
        heading: "Perang dan Diplomasi",
        text: "Belanda ingin kembali berkuasa. Rakyat Indonesia harus berjuang lagi. Pada <b>10 November 1945</b>, terjadi <b>Pertempuran Surabaya</b>. Semangat rakyat dibakar oleh pidato <b>Bung Tomo</b> lewat radio. Tanggal itu diperingati sebagai <b>Hari Pahlawan</b>.<br><br>Perjuangan juga ditempuh lewat jalur diplomasi. Ada <b>Perjanjian Linggarjati</b> (1946), <b>Perjanjian Renville</b> (1948), dan <b>Perjanjian Roem-Royen</b> (1949). Pada <b>1 Maret 1949</b>, TNI melancarkan <b>Serangan Umum</b> di Yogyakarta untuk menunjukkan kekuatan Indonesia."
      },
      {
        heading: "Pembantaian Westerling",
        text: "Pada <b>Desember 1946 sampai Februari 1947</b>, terjadi tragedi berdarah di Sulawesi Selatan. Pasukan khusus KNIL, <span class=\"term\">Depot Speciale Troepen</span>, dipimpin Kapten <b>Raymond Westerling</b> melancarkan operasi untuk menghancurkan perlawanan rakyat.<br><br>Operasi itu berubah menjadi pembantaian. Banyak pejuang dan warga sipil ditembak atau dibunuh tanpa pengadilan di desa-desa sekitar Makassar, Jeneponto, dan daerah lain. Korban diperkirakan antara <b>3.000 sampai 40.000</b> orang. Hingga kini, keluarga korban masih menunggu keadilan."
      },
      {
        heading: "Kedaulatan dan NKRI",
        text: "Pada tahun 1949, digelar <b>Konferensi Meja Bundar</b> (KMB) di Den Haag, Belanda. Hasilnya, Belanda mengakui kedaulatan Indonesia pada <b>27 Desember 1949</b>.<br><br>Saat itu, bentuk negara adalah <b>RIS</b> (Republik Indonesia Serikat). Pada <b>17 Agustus 1950</b>, Indonesia kembali menjadi <b>NKRI</b> (Negara Kesatuan Republik Indonesia). Pada tahun <b>1955</b>, Indonesia menggelar pemilihan umum pertama. Pemilu itu diikuti banyak partai dan berlangsung damai."
      },
      {
        heading: "Demokrasi Liberal dan Demokrasi Terpimpin",
        text: "Pada masa Demokrasi Liberal (1950–1959), kabinet sering berganti. Pemerintahan terasa tidak stabil. Pada <b>5 Juli 1959</b>, Presiden Soekarno mengeluarkan <b>Dekrit Presiden</b>. Isinya: membubarkan Konstituante, kembali ke UUD 1945, dan membentuk MPRS serta DPAS.<br><br>Sejak itu, Indonesia memakai sistem <b>Demokrasi Terpimpin</b>. Soekarno memimpin dengan dukungan militer dan PKI. Ketegangan politik makin meningkat, terutama setelah Indonesia keluar dari PBB pada 1965 dan konfrontasi dengan Malaysia."
      }
    ],
    fact: "Bung Tomo membakar semangat rakyat Surabaya lewat siaran radio dengan seruan \"Merdeka atau Mati\".",
    quiz: {
      question: "Pertempuran yang diperingati sebagai Hari Pahlawan terjadi pada 10 November 1945 di kota ...",
      options: ["Surabaya", "Bandung", "Yogyakarta", "Medan"],
      answer: 0,
      explain: "Pertempuran Surabaya pada 10 November 1945 diperingati sebagai Hari Pahlawan. Bandung dikenal dengan peristiwa Bandung Lautan Api."
    }
  },
  {
    title: "Tragedi dan Duka Bangsa",
    subtitle: "Peristiwa Kelam dalam Sejarah",
    emoji: "🕯️",
    badge: { icon: "🕯️", name: "Penjaga Ingatan" },
    pages: [
      {
        heading: "Peristiwa 1965",
        text: "Pada malam 30 September 1965, terjadi peristiwa yang dikenal sebagai <b>G30S</b>. Sejumlah perwira tinggi TNI Angkatan Darat diculik dan dibunuh. Kondisi negara menjadi kacau dan penuh ketegangan.<br><br>Setelah itu, terjadi penangkapan dan pembunuhan massal di berbagai daerah, terutama di Jawa, Bali, dan Sumatera, sepanjang <b>1965–1966</b>. Banyak orang ditahan tanpa pengadilan. Jumlah korban diperkirakan ratusan ribu orang, meskipun angka pastinya masih diperdebatkan. Banyak keluarga tidak pernah tahu di mana kerabat mereka dimakamkan."
      },
      {
        heading: "Penembakan Misterius (Petrus)",
        text: "Pada tahun <b>1983 sampai 1985</b>, terjadi gelombang <span class=\"term\">petrus</span>, yaitu penembakan misterius. Banyak orang yang dicap penjahat ditemukan tewas di sungai, jalan, atau tempat sepi. Mereka dibunuh tanpa pengadilan.<br><br>Jumlah korban diperkirakan ratusan hingga ribuan orang. Korban tidak selalu penjahat. Ada juga orang miskin, gelandangan, dan orang yang dituduh tanpa bukti. Pelaku penembakan tidak pernah diadili secara terbuka, dan keluarga korban masih memperjuangkan keadilan sampai sekarang."
      },
      {
        heading: "Kerusuhan Mei 1998",
        text: "Pada awal 1998, krisis ekonomi membuat harga naik dan rakyat makin sulit hidup. Mahasiswa turun ke jalan menuntut Reformasi. Pada <b>12 Mei 1998</b>, empat mahasiswa Universitas Trisakti meninggal dalam aksi: Elang Mulia Lesmana, Heri Hertanto, Hafidin Royan, dan Hendriawan Sie.<br><br>Pada <b>13–15 Mei 1998</b>, kerusuhan besar terjadi di Jakarta dan beberapa kota. Toko-toko dijarah dan dibakar. Rakyat Tionghoa menjadi sasaran dalam banyak serangan. Korban jiwa jatuh, dan banyak perempuan mengalami kekerasan. Korban dan keluarga masih memperjuangkan keadilan sampai sekarang."
      },
      {
        heading: "Bencana dan Serangan",
        text: "Indonesia juga sering ditimpa bencana. Pada <b>12 Oktober 2002</b>, bom meledak di Bali dan menewaskan 202 orang. Pada <b>26 Desember 2004</b>, gempa besar di lepas pantai Aceh memicu <span class=\"term\">tsunami</span>. Gelombang itu menghancurkan kota-kota di Aceh dan menewaskan lebih dari 200 ribu orang. Pada <b>27 Mei 2006</b>, gempa mengguncang Yogyakarta dan sekitarnya.<br><br>Di beberapa daerah, konflik antarkelompok juga menimbulkan korban, misalnya di Ambon, Poso, dan Sampit. Bangsa Indonesia belajar bahwa perpecahan selalu membawa luka. Karena itu, perdamaian dan keadilan harus terus dijaga."
      }
    ],
    fact: "Pada 2022, pemerintah membentuk tim penyelesaian non-yudisial untuk 12 peristiwa pelanggaran HAM berat. Peristiwa 1965–1966 dan kerusuhan Mei 1998 termasuk di dalamnya.",
    quiz: {
      question: "Tsunami besar yang melanda Aceh terjadi pada tanggal ...",
      options: ["26 Desember 2004", "12 Oktober 2002", "27 Mei 2006", "13 Mei 1998"],
      answer: 0,
      explain: "Tsunami Aceh terjadi pada 26 Desember 2004 setelah gempa di lepas pantai. Bom Bali terjadi pada 12 Oktober 2002, gempa Yogyakarta pada 27 Mei 2006, dan kerusuhan Mei 1998 dimulai pada 13 Mei 1998."
    }
  },
  {
    title: "Konflik dan Luka Daerah",
    subtitle: "Pertikaian yang Membelah Bangsa",
    emoji: "🤝",
    badge: { icon: "🤝", name: "Pembawa Damai" },
    pages: [
      {
        heading: "Madiun 1948 dan DI/TII",
        text: "Pada <b>September 1948</b>, terjadi <b>Peristiwa Madiun</b>. Partai Komunis Indonesia (PKI) dan pendukungnya bentrok dengan pemerintah. Kota Madiun dikuasai pemberontak selama beberapa hari. Pemerintah lalu mengirim tentara untuk merebutnya kembali.<br><br>Konflik ini menewaskan ribuan orang, dan banyak yang ditangkap tanpa pengadilan. Setelah itu muncul gerakan <b>DI/TII</b>. <b>Sekarmadji Maridjan Kartosuwirjo</b> memproklamasikan Negara Islam Indonesia pada 1949 di Jawa Barat. Perlawanan DI/TII juga terjadi di Aceh, Sulawesi Selatan, dan Kalimantan Selatan. Kartosuwirjo tertangkap dan dihukum pada 1962."
      },
      {
        heading: "Ambon, Poso, dan Sampit",
        text: "Pada tahun <b>1999</b>, konflik antarkelompok pecah di <b>Ambon</b> dan Maluku Utara. Pertikaian kecil berubah menjadi perang agama yang panjang. Ribuan orang tewas dan ratusan ribu orang mengungsi dari rumahnya. Perjanjian <b>Malino II</b> pada 2002 membantu meredakan konflik.<br><br>Konflik serupa terjadi di <b>Poso</b>, Sulawesi Tengah, sejak 1998. Perjanjian <b>Malino I</b> pada 2001 menandai upaya perdamaian. Pada <b>Februari 2001</b>, kerusuhan antara warga Dayak dan Madura terjadi di <b>Sampit</b>, Kalimantan Tengah. Ratusan orang tewas, dan ribuan warga Madura harus mengungsi."
      },
      {
        heading: "Aceh, Papua, dan Perdamaian",
        text: "Gerakan Aceh Merdeka (GAM) memproklamasikan kemerdekaan Aceh pada <b>1976</b>. Konflik bersenjata berlangsung bertahun-tahun, terutama pada masa <b>Daerah Operasi Militer</b> (1989–1998). Banyak warga sipil menjadi korban. Setelah gempa dan tsunami 2004, kedua pihak berunding. Pada <b>15 Agustus 2005</b>, Indonesia dan GAM menandatangani <b>Perjanjian Helsinki</b>. GAM membubarkan sayap militernya, dan mantan anggotanya ikut serta dalam pemerintahan Aceh.<br><br>Di <b>Papua</b>, konflik bersenjata terjadi sejak tahun 1960-an. Banyak warga sipil menjadi korban, dan pembangunan terhambat. Berbagai pihak terus mendorong dialog agar rakyat Papua hidup aman dan sejahtera."
      }
    ],
    fact: "Perjanjian Malino I (2001) meredakan konflik Poso. Perjanjian Malino II (2002) meredakan konflik Ambon. Perjanjian Helsinki (2005) mengakhiri konflik Aceh.",
    quiz: {
      question: "Perjanjian damai yang mengakhiri konflik Aceh pada tahun 2005 ditandatangani di kota ...",
      options: ["Helsinki", "Malino", "Paris", "Jenewa"],
      answer: 0,
      explain: "Perjanjian perdamaian Aceh ditandatangani di Helsinki, Finlandia, pada 15 Agustus 2005. Perjanjian Malino I (2001) dan Malino II (2002) meredakan konflik di Poso dan Ambon."
    }
  },
  {
    title: "Reformasi dan Indonesia Kini",
    subtitle: "Orde Baru sampai Era Modern",
    emoji: "🌏",
    badge: { icon: "🕊️", name: "Penjaga Demokrasi" },
    pages: [
      {
        heading: "Lahirnya Orde Baru",
        text: "Pada malam 30 September 1965, terjadi peristiwa <b>G30S</b>. Sejumlah perwira tinggi TNI AD diculik dan dibunuh. Peristiwa itu memicu gejolak politik besar.<br><br>Pada 11 Maret 1966, Soekarno menyerahkan mandat kepada Soeharto lewat <b>Supersemar</b>. Soeharto lalu memimpin <b>Orde Baru</b> (1966–1998). Pemerintah fokus pada pembangunan. Indonesia meraih swasembada pangan pada 1984. Namun, pemerintahan ini juga membatasi kebebasan pers dan politik, serta hidup dalam praktik korupsi, kolusi, dan nepotisme."
      },
      {
        heading: "Reformasi 1998",
        text: "Tahun 1997, <b>krisis moneter</b> melanda Asia. Nilai rupiah jatuh dan harga barang naik drastis. Ekonomi Indonesia terpuruk, lalu muncul demonstrasi besar oleh mahasiswa dan rakyat di berbagai kota.<br><br>Pada <b>21 Mei 1998</b>, Presiden Soeharto mengundurkan diri. Wakil Presiden <b>B.J. Habibie</b> menggantikannya. Dimulailah <b>Reformasi</b>: amandemen UUD 1945, pemilu damai 1999, kebebasan pers, dan otonomi daerah. Pada 1999, rakyat Timor Timur memilih merdeka lewat referendum. Timor Leste lahir sebagai negara merdeka pada 2002."
      },
      {
        heading: "Indonesia Hari Ini",
        text: "Sejak Reformasi, Indonesia makin demokratis. Pada tahun <b>2004</b>, rakyat memilih presiden secara langsung untuk pertama kali. Presiden setelah Soeharto adalah B.J. Habibie, Abdurrahman Wahid, Megawati Soekarnoputri, Susilo Bambang Yudhoyono, Joko Widodo, lalu Prabowo Subianto (2024–).<br><br>Indonesia juga aktif di dunia internasional dan menjadi tuan rumah KTT <b>G20</b> pada 2022. Salah satu proyek besar saat ini adalah pembangunan ibu kota baru, <b>Nusantara</b>, di Kalimantan Timur. Sejarah Indonesia terus ditulis oleh generasi baru, termasuk olehmu."
      }
    ],
    fact: "Reformasi 1998 membawa perubahan besar: pemilu damai, kebebasan pers, dan otonomi daerah.",
    quiz: {
      question: "Apa yang memicu gelombang Reformasi 1998?",
      options: ["Krisis moneter 1997–1998", "Pemilihan umum 1955", "Konferensi Asia-Afrika", "Sumpah Pemuda 1928"],
      answer: 0,
      explain: "Krisis moneter yang dimulai pada 1997 membuat ekonomi terpuruk. Rakyat turun ke jalan, lalu Presiden Soeharto mundur pada 21 Mei 1998."
    }
  }
];

const MAX_SCORE = CHAPTERS.length * 10;

const state = {
  chapter: 0,
  page: 0,        // 0 .. pages.length (pages.length = kuis)
  score: 0,
  firstTry: true,
  quizLocked: false,
  answeredCorrect: false,
  badges: CHAPTERS.map(() => false),
  lastEarned: -1,
  inGame: false,
  menuFromGame: false
};

/* ---------- elemen ---------- */
const els = {
  cover: document.getElementById("cover"),
  menu: document.getElementById("menu"),
  menuList: document.getElementById("menu-list"),
  menuBack: document.getElementById("btn-menu-back"),
  btnMenu: document.getElementById("btn-menu"),
  btnOpenMenu: document.getElementById("btn-open-menu"),
  game: document.getElementById("game"),
  ending: document.getElementById("ending"),
  book: document.getElementById("book"),
  progressFill: document.getElementById("progress-fill"),
  progressLabel: document.getElementById("progress-label"),
  starCount: document.getElementById("star-count"),
  medalCount: document.getElementById("medal-count"),
  endingCard: document.getElementById("ending-card")
};

/* ---------- util ---------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function totalSteps() {
  return CHAPTERS[state.chapter].pages.length + 1;
}

function showScreen(name) {
  els.cover.classList.toggle("hidden", name !== "cover");
  els.menu.classList.toggle("hidden", name !== "menu");
  els.game.classList.toggle("hidden", name !== "game");
  els.ending.classList.toggle("hidden", name !== "ending");
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ---------- pilih pelajaran ---------- */
function renderMenu() {
  els.menuList.innerHTML = CHAPTERS.map((c, i) => {
    const earned = state.badges[i];
    const cls = ["menu-item"];
    if (earned) cls.push("done");
    return `
      <button class="${cls.join(" ")}" type="button" data-chapter="${i}">
        <span class="menu-icon" aria-hidden="true">${c.emoji}</span>
        <span class="menu-text">
          <span class="menu-item-label">Bab ${i + 1}${earned ? " • Selesai" : ""}</span>
          <span class="menu-item-title">${escapeHtml(c.title)}</span>
          <span class="menu-item-sub">${escapeHtml(c.subtitle)}</span>
        </span>
        <span class="menu-status" aria-hidden="true">${earned ? "\u2705" : "\u25B6\uFE0F"}</span>
      </button>`;
  }).join("");

  els.menuList.querySelectorAll(".menu-item").forEach((btn) => {
    btn.addEventListener("click", () => startChapter(Number(btn.dataset.chapter)));
  });
}

function openMenu(fromGame) {
  state.menuFromGame = Boolean(fromGame);
  renderMenu();
  showScreen("menu");
}

function closeMenu() {
  if (state.menuFromGame && state.inGame) {
    showScreen("game");
    renderBook();
  } else {
    showScreen("cover");
  }
}

function startChapter(idx) {
  state.inGame = true;
  state.chapter = idx;
  state.page = 0;
  state.firstTry = true;
  state.quizLocked = false;
  state.answeredCorrect = false;
  showScreen("game");
  renderBook();
}

/* ---------- render ---------- */
function renderLeftPage() {
  const ch = CHAPTERS[state.chapter];
  const steps = totalSteps();
  const dots = [];
  for (let i = 0; i < steps; i++) {
    const isQuiz = i === steps - 1;
    const cls = ["dot"];
    if (i === state.page) cls.push("active");
    else if (i < state.page) cls.push("done");
    if (isQuiz) cls.push("quiz");
    dots.push(`<span class="${cls.join(" ")}"></span>`);
  }

  const badges = CHAPTERS.map((c, i) => {
    const earned = state.badges[i];
    const cls = ["badge"];
    if (earned) cls.push("earned");
    if (earned && i === state.lastEarned) cls.push("just-earned");
    return `<span class="${cls.join(" ")}" title="${earned ? escapeHtml(c.badge.name) : "Belum terbuka"}">${c.badge.icon}</span>`;
  }).join("");

  const earnedCount = state.badges.filter(Boolean).length;

  return `
    <section class="left-page">
      <div class="medallion" aria-hidden="true">${ch.emoji}</div>
      <div class="left-heading">
        <p class="chapter-label">Bab ${state.chapter + 1}</p>
        <h2 class="left-title">${escapeHtml(ch.title)}</h2>
        <p class="left-subtitle">${escapeHtml(ch.subtitle)}</p>
      </div>
      <div class="page-dots" aria-label="Halaman ${state.page + 1} dari ${steps}">${dots.join("")}</div>
      <div class="badge-shelf" aria-label="Lencana ${earnedCount} dari ${CHAPTERS.length}">
        <p class="badge-shelf-label">Lencana (${earnedCount}/${CHAPTERS.length})</p>
        <div class="badges">${badges}</div>
      </div>
    </section>
  `;
}

function renderStoryPage() {
  const ch = CHAPTERS[state.chapter];
  const page = ch.pages[state.page];
  const steps = totalSteps();
  const isLast = state.page === ch.pages.length - 1;

  return `
    <section class="right-page">
      <div class="page-content">
        <p class="page-kicker">Bab ${state.chapter + 1} • Halaman ${state.page + 1}</p>
        <h3 class="page-heading">${escapeHtml(page.heading)}</h3>
        <p class="page-text">${page.text}</p>
        ${isLast ? `<div class="fact-box"><span class="fact-label">Tahukah kamu?</span>${escapeHtml(ch.fact)}</div>` : ""}
        <div class="page-actions">
          <button id="btn-next" class="btn btn-red" type="button">
            ${isLast ? "Mulai Kuis 🧠" : "Lanjut →"}
          </button>
          <span class="page-number">${state.page + 1} / ${steps}</span>
        </div>
      </div>
    </section>
  `;
}

function renderQuizPage() {
  const ch = CHAPTERS[state.chapter];
  const quiz = ch.quiz;
  const steps = totalSteps();
  const letters = ["A", "B", "C", "D"];
  const locked = state.answeredCorrect;

  const options = quiz.options.map((opt, i) => {
    const cls = ["option"];
    if (locked) cls.push(i === quiz.answer ? "correct" : "dimmed");
    return `<button class="${cls.join(" ")}" type="button" data-index="${i}"${locked ? " disabled" : ""}>
      <span class="letter">${letters[i]}</span>
      <span class="option-text">${escapeHtml(opt)}</span>
    </button>`;
  }).join("");

  const feedback = locked
    ? `<div class="feedback ok" id="feedback" aria-live="polite">Sudah dijawab dengan benar ⭐</div>`
    : `<div class="feedback" id="feedback" aria-live="polite"></div>`;
  const explain = locked
    ? `<p class="explain"><b>Penjelasan:</b> ${escapeHtml(quiz.explain)}</p>`
    : "";

  return `
    <section class="right-page">
      <div class="page-content">
        <span class="quiz-tag">🧠 Kuis Bab ${state.chapter + 1}</span>
        <h3 class="quiz-question">${escapeHtml(quiz.question)}</h3>
        <div class="options" id="options">${options}</div>
        ${feedback}
        <div id="quiz-explain">${explain}</div>
        <div class="page-actions" id="quiz-actions">
          <span class="page-number">${steps} / ${steps}</span>
        </div>
      </div>
    </section>
  `;
}

function addContinueButton() {
  const actions = document.getElementById("quiz-actions");
  if (!actions || document.getElementById("btn-continue")) return;

  const isLastChapter = state.chapter === CHAPTERS.length - 1;
  const othersDone = state.badges.every((b, i) => i === state.chapter || b);

  const cont = document.createElement("button");
  cont.type = "button";
  cont.className = "btn btn-primary";
  cont.id = "btn-continue";
  cont.textContent = (isLastChapter && othersDone)
    ? "Selesaikan Buku 🏆"
    : isLastChapter
      ? "Kembali ke Daftar Pelajaran 📚"
      : "Lanjut ke Bab Berikutnya →";
  cont.addEventListener("click", completeChapter);
  actions.insertBefore(cont, actions.firstChild);

  const pick = document.createElement("button");
  pick.type = "button";
  pick.className = "btn btn-ghost btn-pick";
  pick.id = "btn-pick-menu";
  pick.textContent = "📚 Pilih Pelajaran";
  pick.addEventListener("click", () => openMenu(true));
  actions.insertBefore(pick, cont);

  cont.focus({ preventScroll: true });
}

function renderBook() {
  const ch = CHAPTERS[state.chapter];
  const isQuiz = state.page >= ch.pages.length;
  els.book.innerHTML = renderLeftPage() + (isQuiz ? renderQuizPage() : renderStoryPage());

  if (isQuiz) {
    if (state.answeredCorrect) addContinueButton();
    else bindQuizEvents();
  } else {
    const btn = document.getElementById("btn-next");
    btn.addEventListener("click", nextPage);
    btn.focus({ preventScroll: true });
  }

  updateHud();
}

function updateHud() {
  const ch = CHAPTERS[state.chapter];
  const steps = totalSteps();
  const earned = state.badges.filter(Boolean).length;
  const partial = state.badges[state.chapter] ? 0 : Math.min(state.page, steps) / steps;
  const done = earned + partial;
  const pct = Math.min(100, (done / CHAPTERS.length) * 100);
  els.progressFill.style.width = pct.toFixed(1) + "%";
  els.progressLabel.textContent = `Bab ${state.chapter + 1} dari ${CHAPTERS.length}`;
  els.starCount.textContent = `⭐ ${state.score}`;
  els.medalCount.textContent = `🏅 ${state.badges.filter(Boolean).length}/${CHAPTERS.length}`;
}

/* ---------- aksi ---------- */
function nextPage() {
  const ch = CHAPTERS[state.chapter];
  if (state.page < ch.pages.length) {
    state.page += 1;
    renderBook();
  }
}

function bindQuizEvents() {
  const buttons = Array.from(document.querySelectorAll(".option"));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => handleAnswer(btn));
  });
  const first = buttons[0];
  if (first) first.focus({ preventScroll: true });
}

function handleAnswer(btn) {
  if (state.quizLocked) return;
  const ch = CHAPTERS[state.chapter];
  const quiz = ch.quiz;
  const picked = Number(btn.dataset.index);
  const feedback = document.getElementById("feedback");

  if (picked === quiz.answer) {
    state.quizLocked = true;
    state.answeredCorrect = true;

    btn.classList.add("correct");
    document.querySelectorAll(".option").forEach((b) => {
      b.disabled = true;
      if (b !== btn) b.classList.add("dimmed");
    });

    const points = state.firstTry ? 10 : 5;
    state.score += points;

    feedback.className = "feedback ok";
    feedback.textContent = state.firstTry
      ? `Tepat sekali! +${points} poin ⭐`
      : `Tepat! +${points} poin ⭐`;

    document.getElementById("quiz-explain").innerHTML =
      `<p class="explain"><b>Penjelasan:</b> ${escapeHtml(quiz.explain)}</p>`;

    addContinueButton();
    updateHud();
  } else {
    state.firstTry = false;
    btn.classList.add("wrong");
    btn.disabled = true;
    btn.classList.remove("shake");
    void btn.offsetWidth;
    btn.classList.add("shake");

    const remaining = document.querySelectorAll(".option:not([disabled])").length;
    feedback.className = "feedback no";
    feedback.textContent = remaining > 0
      ? "Belum tepat. Coba pilihan lain!"
      : "Belum tepat.";
  }
}

function completeChapter() {
  const idx = state.chapter;
  state.badges[idx] = true;
  state.lastEarned = idx;

  if (state.badges.every(Boolean)) {
    showEnding();
    return;
  }

  if (idx === CHAPTERS.length - 1) {
    openMenu(true);
    return;
  }

  state.chapter += 1;
  state.page = 0;
  state.firstTry = true;
  state.quizLocked = false;
  state.answeredCorrect = false;
  renderBook();
}

/* ---------- akhir ---------- */
function getRank(score) {
  if (score >= 90) return { title: "Profesor Sejarah Nusantara", icon: "🏆", text: "Luar biasa! Jawabanmu hampir sempurna. Kamu pantas menjadi penjaga cerita bangsa." };
  if (score >= 70) return { title: "Ahli Sejarah Nusantara", icon: "🥇", text: "Hebat! Kamu memahami banyak peristiwa penting dalam sejarah Indonesia." };
  if (score >= 50) return { title: "Penjelajah Sejarah", icon: "🥈", text: "Bagus! Kamu sudah menempuh perjalanan panjang. Baca lagi untuk memperdalam cerita." };
  return { title: "Sejarawan Muda", icon: "🥉", text: "Kamu sudah menyelesaikan buku ini. Baca lagi dan coba jawab kuis tanpa salah!" };
}

function showEnding() {
  const rank = getRank(state.score);
  const badges = CHAPTERS.map((c) => `
    <div class="ending-badge">
      <span class="b-icon">${c.badge.icon}</span>
      <span>${escapeHtml(c.badge.name)}</span>
    </div>
  `).join("");

  els.endingCard.innerHTML = `
    <p class="ending-kicker">Buku Selesai</p>
    <h2 class="ending-rank">${rank.icon} ${rank.title}</h2>
    <p class="ending-score">Skor akhir: <b>${state.score}</b> / ${MAX_SCORE} poin &nbsp;•&nbsp; Lencana: <b>${CHAPTERS.length}</b> / ${CHAPTERS.length}</p>
    <p class="ending-text">${escapeHtml(rank.text)}</p>
    <div class="ending-badges">${badges}</div>
    <div class="ending-actions">
      <button id="btn-again" class="btn btn-primary" type="button">🔄 Baca Lagi</button>
    </div>
  `;

  document.getElementById("btn-again").addEventListener("click", restart);
  showScreen("ending");
  els.progressFill.style.width = "100%";
}

function restart() {
  state.chapter = 0;
  state.page = 0;
  state.score = 0;
  state.firstTry = true;
  state.quizLocked = false;
  state.answeredCorrect = false;
  state.badges = CHAPTERS.map(() => false);
  state.lastEarned = -1;
  showScreen("game");
  renderBook();
}

/* ---------- mulai ---------- */
function startGame() {
  state.inGame = true;
  showScreen("game");
  renderBook();
}

els.cover.querySelector("#btn-start").addEventListener("click", startGame);
els.btnMenu.addEventListener("click", () => openMenu(false));
els.btnOpenMenu.addEventListener("click", () => openMenu(true));
els.menuBack.addEventListener("click", closeMenu);

/* Keyboard: Enter atau panah kanan untuk lanjut */
document.addEventListener("keydown", (e) => {
  if (els.cover.classList.contains("hidden") === false) {
    if (e.key === "Enter") {
      e.preventDefault();
      startGame();
    }
    return;
  }
  if (els.ending.classList.contains("hidden") === false) {
    return;
  }
  if (els.menu.classList.contains("hidden") === false) {
    return;
  }
  if (e.key === "ArrowRight" || e.key === "Enter") {
    const active = document.activeElement;
    // jangan ganggu tombol yang sedang fokus (biar tidak dobel)
    if (active && active.tagName === "BUTTON") return;
    if (state.page < CHAPTERS[state.chapter].pages.length) {
      e.preventDefault();
      nextPage();
    }
  }
});
