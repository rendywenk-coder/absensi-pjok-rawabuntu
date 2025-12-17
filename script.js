/**
 * @application Absensi Harian PJOK Online (Firebase Version)
 * @author Rendi Rahadian, S.Pd
 * @school UPTD SDN Rawabuntu 03
 * @version 2.0 (Online Realtime)
 * @copyright 2025 Rendi Rahadian. All Rights Reserved.
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onValue, remove, update } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDXYaoTPJuXtqcaD7aC23ncd4jGh31gW98",
  authDomain: "absensi-pjok-rawabuntu-af634.firebaseapp.com",
  databaseURL: "https://absensi-pjok-rawabuntu-af634-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "absensi-pjok-rawabuntu-af634",
  storageBucket: "absensi-pjok-rawabuntu-af634.firebasestorage.app",
  messagingSenderId: "547613032408",
  appId: "1:547613032408:web:6543f54da52da1cefa7cad",
  measurementId: "G-RF22PS66WF"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dbRef = ref(db, 'data_absensi');

// --- DATABASE SISWA ---
const dataSiswaSekolah = {
    "1A": ["ABIZARD AHMAD AL KAHFI", "ADINDA JIHAN NURHALIMAH", "AFIFAH HILYA NAFISAH", "AISYAH AZZAHRA", "ALLANA FARANISA PUTRI", "ALYA QINARA", "ANANDA GISEL BAHTIAR", "ANDRYYA ABIMANYU", "ASHABUL KAHFI HENZY AL JONES", "ASSYFA KHAERUNNISA", "ASYAFIA HERDIANTO", "ATTAYA MIKAYLA SALSABILA", "AVIKA NURROHMAH PUTRI", "AYESHA QIERA MAHVEEN", "AZRIEL FARIQ ALNASRI", "AZZAHRA SABINNA HUMAIRAH", "DEFARRA LIANITA WILUTAMI", "DELMAR BASHYAR AVIANDRE", "JOSHUA AGUSTAVARIANTO", "KAILA ADHA AZHAR", "KIMI ANJANI PUTRI", "M SYAFIR DAFANDRA ISMAIL", "MAULANA IBRAHIM", "MUHAMAD HAFIIZ", "MUHAMMAD ARSHAD FIQAR ABQARY", "MUHAMMAD IRSYAAD AUFAA", "MYESHA LIN ADEEVA AFSHEEN", "NADHIRA AIZA IZDIHAR", "NATALIA", "NATHAN DAVIN ALGHIFARI", "QIARA AFIA SETIAWAN", "RAJENDRA ABHIMATTA RIYADI", "RAYYANDRA PRANADIPA SYAZWANAZ", "REVALINA CANTIKA", "SALMA NAFISHA SHAREEN", "SARASEFEIKA SABEEA ANDRIANA", "SHEZAN GHAYDA ARANIA", "THALIA QUEENSHA WINARTA", "ZHAFRAN RAFIF PUTRA ADHIANTA"],
    "1B": ["ADIVA CAESSA RAMADHANI", "AINAYYA FATHIYYATURAHMA", "AISYAH ZAHRA TUNISA RAMADANI", "Alby gibran hirawan", "ALISHA RAMADHANI", "AMARACHI QUEEN LOVELY BEN OKEHIE", "AMIRA SABRINA", "Arsyila naura khanza", "ASSYIFA PUTRIYANTI IRAWAN", "ATIFAH HILYA NADHIF ANISA", "AYESHA MAFAZA", "Azelea khalika dzahin", "AZRIL RAHANDIKA ALFAREZI", "Azzura aquilla syajid", "Daffa Wildan Fadilah", "DIMAS AL-FAJRI", "DINESHA PUTRI ADISCARRA", "ERVANO RAYYAN ALTHAIR", "FRISKA PUTRI ABDULLOH", "INARA HAURA SAKHI", "KAYLA NADHIFA ALMAIRA", "KENZO DEKA ADELIO", "M. DAFI ATHAALLAH", "MOCHAMAD LEONEL ARKHA ANWAR", "MOHAMAD AHNAF MUTAWAKKIL", "MUHAMMAD BILAL ZAIDAN", "MUHAMMAD REVAN ALFARIZI", "MUHAMMAD YANSEN AL MUDZAKIR", "NADZIRA ASSYIFA YULYANSYAH", "NAFEESA ALEEYA AZAHRA", "NATASHA SETIANI", "RANIA CAHAYA PRASETYO", "RAZAN ALFARIZQI FITRIANSYAH", "Rindu Citra Laras Ayu", "SALMA PUTRI NAZWA S", "SHAKIRA ALMAHYRA", "SITI ALESHA KIRANA SETIAWAN", "Yulia Fitri Nuraeni", "YUSUF ARKAN RIANSAH", "ZAYN RIFQI AMRI"],
    "1C": ["ADIBA NUR AINA IZZATI", "ADRESYA NAURA WARDAH", "AHNAFI ADLI TAEFURI", "AISYAH AYUDIA AZZAHRA", "ALESHA ARUNA RIZKY", "ALESHA KHAIRA SEPTIANI", "ALMIERRA NUR ALLIVA", "ANNAILA AISYAH IRFANDRI", "ARDIAZ KANAKA SHAKI", "ARKANANTA ADZAM AHYPRA", "ASIYAH JAVA KUSUMAH", "Assyfa putri Aura Zaskia", "AUFA KENDRICK MALEAKHI", "AZAHRA FITRIA", "AZKAHIRA NAQIYATUL JANNAH", "CALISTTA QYNDRA WINARDI", "DJANITA HANDARU WAHYUDI", "FARAH RENATA", "FRANSISKA NUR VIORA", "HAIDAR SAYHAN AL FARIZI", "KAYSAN FAVIANDANIL", "MAHARDIKA AHMAD ALTAN M", "MALIQ AHSAN HAFIZHAT RIZKIADI", "MARYAMA KAUTSAR ELHAKIM", "MUHAMAD KIANO ALZIFARY", "MUHAMAD RASYA ATHAYA", "MUHAMAMMAD ARSYAD P", "NADHIRA QIRANA PUTRI", "NAINA MIKAYLA AURORA", "NAUFA AZZAHRA FIOLINA", "PUTU ALVARO ARSYANENDRA", "RAJENDRA ARSENIO YUSUF", "RAYLA ALIFAH CALLA", "RAYYAN PUTRA RAMADHAN", "REVAN REVANDI", "SANSA HARPIANI", "SHENA QILLA DAVIRA", "SHEZA ARTA MEDINA", "Syahila Naura Fadhil", "VALLERRY GLORYA SUSANTO"],
    "1D": ["ADAM ANANDA YUDISTIRA", "AFIFAH FITRIYA", "AISYAH RASTY MARSHA SALEH", "ALNAYRA RUMAIQA PUTRI PRIBAWA", "AMAYRA IYRENA ADEEVA", "ANINDYA KHALISA PUTRI", "AQILA MISHA SHAFANA", "ARSENIO MAHARDIKA ADRIAN P", "ARSYILA AZZALEA ERLANGGA", "ASQALANI ZYAIRE ALPHACINO", "ASYILA ANANDA OKTAVIANI", "AUDRY AZALIA SHAFANA", "AURORA HANIFAH PUTRI H", "AZALEA KHALIQA DZAHIN", "AZZAHRA PUTRI SALSABILA P", "AZ-ZORA APRILLIO ERLANGGA", "DAVIN MAULANA AL-FATIH", "DEA ANANDA MUHLIS", "FAHRENA ALEESYA KHARISMA", "FREYA AOZORA", "IBRAHIM MALIQ ATTHAFARIZ", "KIRANIA QUIRA ALAIKA", "M ARSHAQ AL-FACHRIZZI", "MEISYA ANASTASYA WONG", "MUHAMAD AZZAM ATHARAYHAN", "MUHAMAD YUSUF", "MUHAMMAD HABEELT AIZAT SETIAWAN", "NADIEN CAHYA DWI LESTARI", "NAJWA SYAKAYLA MADINA", "NARENDRA AURELINO PRIAMBODO", "NAYLA SALSABILA AZZAHRA", "OCEAN EL ZHAFRAN WIBOWO", "RAFASSYA SHAQUILLE MALIQUE", "RANIA SHEZA AZZAHRA", "RAYYANKA ZAVAIR RAFALIN", "RUMY AINIYA SYAQILA", "SADARA MILAN NOOR FANETTA", "SARAH JINGGA PUTRI PRADANA", "SYARA FAKHIRAH PUTRI AFRIZAL", "TISYA FAYYOLA NADHIFA"],
    "2A": ["ADRIAN PRADIPTA MALARIS", "AIDAN TJUNG", "AISYAH YASMINE NAKHIAN", "ALIQA PUTRI ALEXANDRIA", "ALULA SHAQUEENA MECCA", "ANGGA SAPUTRA", "ANINDYA RAHMADINA GARINI", "ARRAFIF ALIM RAMADHAN", "ARSYILA NAFEEZA EL FAHMI", "ARZETA RUSMAYU I", "AZZA ARAFAH FRIZI", "FARREL JOVIAN GUNAWAN", "HAFIDZ FADILLA DEVIN A", "HANIA APRILIA", "KHALEEV GIBRAN AVIANDRE", "MIKAELA RIZKIA FAIRUZ", "MUHAMMAD ADZKA ALFARIZQI", "MUHAMMAD ATTAR SAHIL", "MUMTHAZA ALMUMTAHANNA", "NAIRA ALULA MALAEKA", "NATHANIEL ADRIAN KHALFANI", "NAUFAL REFANDRA AIDIRA", "NIBRAS DANADYAKSA P", "RAIHAN AQELL PRATAMA", "ROBI'ATUL ADAWIYAH", "SITI ASSYIFA NUR RAHMA", "SITI HAYATUN NUFUUS", "UBAIDILLAH KHALIF IBNU ADYA", "Zain Al Farizi", "IRSYAD VYRENDRA ZAYN", "ARSYLA MUTIARA", "ARSYLA MAHREEN"],
    "2B": ["ABIZAR RAFIT HANAFI", "ADLY ARFAN HASHIF", "AFNAN AL-MALIQ", "AFNAN PUTRA RAMADHAN", "ALDINO ARAUJO DE JESUS", "ALDIVO BAMBANG DIRGANTARA", "ALESHA SEA SUMARNO", "ANNASYA FATIMAH", "ARFAN NAUFAL RAFASYA", "ARSYA KURNIAWAN", "ASSYIFA PUTRI ZASKIA PRATAMA", "AZKADINA KHANZIA", "CLARETTA AERILYN BELLVANIA ZAHRA", "DINDA RAISYA", "EL GYBRAN RADITYA FAUZI", "FATIA FEBRIANICA NUR", "FATIMAH AZZAHRA", "GHAZI RAHMAT AR RASYID", "HAUZAN ADHA GHIFARI", "HUTAMA REVAN PUTRA ISMAIL", "JASMINE ELMIAS PUTRI", "KHANAYA SAKHIAZHARA S", "KHAYLA AZ ZAHRA APRILIA", "MELISA PUTRI RAMADANI", "MUHAMMAD DARRELL UWAIS", "RABIZA HANANIA NADIFA", "RAISYA PUTRI DWI", "RHAKA YUSUF HIDAYAH", "SAFIYA ARADELLIA AMRI", "UMAR SAYF RAMADHAN", "AISYAH KIRANA FREDYANSYAH", "GIRISH ARYA MASSAL"],
    "2C": ["ADELIA PUTRI", "AHMAD GHIFFARY RAMADHAN", "ATHAYA KAMILA PUTRI SATRIADY", "AZAHRA FAUZA ASHALINA", "BILQIS UFAIRAH", "DINDA PERMATA SALIM", "ELFAREL ARZIKI", "FIRAZ HIBATULLOH", "GAURI KHOIRUL ANWAR", "GERY BINTANG RAMADHAN", "GUNTUR NALENDRA AGUSTIAN", "KENISA FADILAH", "KHANAYA WULANDARI HASTOMO", "MUHAMMAD BINTANG WAHYUDI", "MUHAMMAD CALIEF ARVINZA", "MUHAMMAD DIAS INSANI TAQWIN", "MUHAMMAD IRHAB FAKHREZA A", "NAEYLA GHANI PUTRI SHAFIQA", "NAKULA YUDHA", "NATHANAEL JAMES CHIRSTIAN R", "NESYA AYUDIA SOPIANI", "PUTU KENISHA ARETHA SANTIKA", "RAFASSYA AHMAD KAFEEL", "STEVHANIE OKTARIA PUTRI", "SYAKILA NAURA PUTRI", "ZIHAN ALMAIRA ASYIFA", "ZOYA AMANDANIA KARTOYO", "RADEN MAHARAGA BRAHMANA", "AINAYA PUTRI LAMIA", "JOAQUIN CHRISTIAN HANSEL S", "RY FACHTA AL LUQMAN", "SYAIMAA TSUROYYA"],
    "2D": ["AHMAD THORIQ HAQQANI", "ALESHA PUTRI DESTIANA", "ALGHI JULIAN GAARA", "ALIFA MISHA SHAFANA", "ARIO ZAYIDAN ALI", "ARKA SAPUTRA", "ARSYAD HAQQUN ATTIJI", "ASSYIFA ANINDYA ALESHA SAID", "AZCA RAFASYA", "CALIEF ALFAREZEL GUNAWAN", "DEVA RAJENDRA KRISNANDA", "DIANATUL ILA", "FAYDA YUMNAA AKHTARASYA", "GHAIZZADIJAA SHEYNALEIFA N", "KHUMAIRA AZZAHRA", "LUTHFI EL-RASYID SURYANEGARA", "MILKA SYAREEFA ANINDYA", "MUHAMMAD ARSHAKA FEBRIZIO", "MUHAMMAD AZFAR HENDRIK", "NAEEMA RUCI ARHABURRIZQI", "NATASYA AUDREY SHAKILA", "RAFFAZA ALFARIZQI AZHAR", "SAKHER FIKAR ABHQARI", "SALSABILA QURANI ARAFAH", "SITI AYRA RAMADHANI", "YAUMI RHAMIEL NORIN", "ZHAFRAN FAZA ALFARIQ", "HAIFA SEKAR RANIA PRAMESWARI", "NADIRA ALULA PRIGADANI", "NADIVA ARUMI PRIGADANI", "KESYA RENJELITA PITRI"],
    "2E": ["ADARA QUEEN ORLIN MYIESA", "AGAM ALI SABARA", "ALESHA ASSYIFA ZAHRA", "ANDHARA KIRANA PUTRI", "ANDREA XAVIER RIZKI", "AYRA SOFIE SYADANA", "AZAHRA RAMADHANI", "AZLAN SALADIN VIKRAMADITYA", "BHAYISQA SYAFIYA AGISTY", "DEV NAZEEF MUFTI", "IBRAHIM SAID", "IDA BAGUS LAKSHYA DHARMA W", "ISWARA EKA PUTRI", "KAMANDAKAEL ARYASTYA F", "MARY NAMORA RAVEENDAR S", "MUHAMAD ARSYA SYAPUTRA", "MUHAMMAD FAREL AL FATIH", "MUHAMMAD KHALID HASIBUAN", "MUHAMMAD KINZA SHAQUILLE", "MUHAMMAD ZAIN ABI", "NAZWA ANGELA SUGIANTO", "NUALA ADZANIA SHANUM", "RAFIF AZKA RAFFASYA", "RAHMAD AURELIO RIZKI", "REN GAYUH MAHNAZ", "SHAQUEENA ARSYILA GHASSANI", "WENING KINASIH YOGASWARA", "ARSYLA MARSHA FARZANA", "KEANU KANZEE DWIHANNA D", "MENTARI JINGGA ARHAM", "RAFA KUSUMA AKBAR H"]
};

let globalData = [];
let html5QrcodeScanner = null;

// --- LOGIN ---
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (document.getElementById('password').value === '123') {
            document.getElementById('login-page').style.display = 'none';
            document.getElementById('app-page').style.display = 'block';
            document.getElementById('welcome-message').textContent = 'Selamat Datang, ' + document.getElementById('username').value;
            document.getElementById('tanggal-absen').value = new Date().toISOString().split('T')[0];
            initFirebaseListener();
        } else { alert('Password Salah!'); }
    });
}
document.getElementById('logout-btn').addEventListener('click', () => location.reload());

// --- FIREBASE LISTENER ---
function initFirebaseListener() {
    const loadText = document.getElementById('loading-text');
    if(loadText) loadText.style.display = 'block';

    onValue(dbRef, (snapshot) => {
        globalData = [];
        const data = snapshot.val();
        if (data) {
            Object.keys(data).forEach(key => globalData.push({ id: key, ...data[key] }));
        }
        if(loadText) loadText.style.display = 'none';
        renderAbsensiMassal();
    });
}

// --- NAVIGASI ---
window.showTab = function(name) {
    document.getElementById('input-absensi').style.display = 'none';
    document.getElementById('rekap-data').style.display = 'none';
    document.getElementById(name).style.display = 'block';
    
    const btns = document.getElementsByClassName('tab-btn');
    for(let b of btns) b.classList.remove('active');
    event.target.classList.add('active');
    
    if (name !== 'input-absensi') tutupScanner();
}

// --- PILIH KELAS ---
window.pilihKelas = function(btn, val) {
    document.getElementById('kelas-siswa').value = val;
    document.getElementById('display-kelas').value = val;
    
    const btns = document.getElementsByClassName('btn-kelas');
    for(let b of btns) b.classList.remove('active');
    btn.classList.add('active');
    
    document.getElementById('area-absen-massal').style.display = 'block';
    document.getElementById('menu-tombol-canggih').style.display = 'flex'; // Munculkan tombol scan & wa
    document.getElementById('judul-kelas-tabel').innerText = val;
    renderAbsensiMassal();
}

// --- LOGIKA SCANNER ---
window.bukaScanner = function() {
    document.getElementById('area-scanner').style.display = 'block';
    document.getElementById('menu-tombol-canggih').style.display = 'none';
    document.getElementById('scan-result').innerText = "Arahkan kamera ke QR Code...";
    html5QrcodeScanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 });
    html5QrcodeScanner.render(onScanSuccess);
}

window.tutupScanner = function() {
    if (html5QrcodeScanner) {
        html5QrcodeScanner.clear().then(() => {
            document.getElementById('area-scanner').style.display = 'none';
            document.getElementById('menu-tombol-canggih').style.display = 'flex';
        }).catch(error => console.error("Gagal menutup kamera", error));
    }
}

function onScanSuccess(decodedText) {
    const namaSiswa = decodedText.trim().toUpperCase();
    const kelasAktif = document.getElementById('kelas-siswa').value;
    const tanggalAktif = document.getElementById('tanggal-absen').value;

    if (!kelasAktif) { alert("Pilih Kelas dulu!"); tutupScanner(); return; }

    const daftarSiswa = dataSiswaSekolah[kelasAktif] || [];
    const namaValid = daftarSiswa.find(n => n === namaSiswa);

    if (namaValid) {
        const sudahAbsen = globalData.some(item => item.tanggal === tanggalAktif && item.nama === namaValid && item.kelas === kelasAktif);
        if (!sudahAbsen) {
            const safeNama = namaValid.replace(/'/g, "\\'");
            setAbsen(safeNama, kelasAktif, tanggalAktif, 'Hadir', null);
            document.getElementById('audio-beep').play();
            document.getElementById('scan-result').innerHTML = `✅ ${namaValid} Berhasil Diabsen!`;
            html5QrcodeScanner.pause(); setTimeout(() => html5QrcodeScanner.resume(), 1500);
        } else {
             document.getElementById('scan-result').innerHTML = `⚠️ ${namaValid} Sudah absen.`;
        }
    } else {
        document.getElementById('scan-result').innerHTML = `❌ Siswa tidak ditemukan di kelas ini.`;
    }
}

// --- RENDER TABEL MASSAL ---
window.renderAbsensiMassal = function() {
    const kls = document.getElementById('kelas-siswa').value;
    const tgl = document.getElementById('tanggal-absen').value;
    const tbody = document.getElementById('body-massal');
    if (!kls || !tbody) return;
    tbody.innerHTML = '';
    
    const siswaList = dataSiswaSekolah[kls] || [];

    siswaList.forEach(nama => {
        const record = globalData.find(item => item.tanggal === tgl && item.nama === nama && item.kelas === kls);
        const currentStatus = record ? record.status : '';
        const recordId = record ? record.id : null; 
        const safeNama = nama.replace(/'/g, "\\'"); 

        let row = document.createElement('tr');
        row.innerHTML = `
            <td style="text-align:left;">${nama}</td>
            <td class="status-buttons">
                <button class="btn-circle ${currentStatus === 'Hadir' ? 'h-active' : ''}" onclick="setAbsen('${safeNama}', '${kls}', '${tgl}', 'Hadir', '${recordId}')">H</button>
                <button class="btn-circle ${currentStatus === 'Sakit' ? 's-active' : ''}" onclick="setAbsen('${safeNama}', '${kls}', '${tgl}', 'Sakit', '${recordId}')">S</button>
                <button class="btn-circle ${currentStatus === 'Izin' ? 'i-active' : ''}" onclick="setAbsen('${safeNama}', '${kls}', '${tgl}', 'Izin', '${recordId}')">I</button>
                <button class="btn-circle ${currentStatus === 'Alpa' ? 'a-active' : ''}" onclick="setAbsen('${safeNama}', '${kls}', '${tgl}', 'Alpa', '${recordId}')">A</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// --- SIMPAN DATA (Unescape nama) ---
window.setAbsen = function(nama, kelas, tanggal, status, id) {
    const cleanNama = nama.replace(/\\'/g, "'");
    if (id && id !== 'null') {
        update(ref(db, 'data_absensi/' + id), { status: status });
    } else {
        push(dbRef, { tanggal: tanggal, nama: cleanNama, kelas: kelas, status: status });
    }
}

// --- LAPORAN WA ---
window.salinLaporanWA = function() {
    const kls = document.getElementById('kelas-siswa').value;
    const tgl = document.getElementById('tanggal-absen').value;
    if (!kls) { alert("Pilih kelas dulu!"); return; }

    const dataHariIni = globalData.filter(item => item.tanggal === tgl && item.kelas === kls);
    const sakit = dataHariIni.filter(i => i.status === 'Sakit').map(i => i.nama);
    const izin = dataHariIni.filter(i => i.status === 'Izin').map(i => i.nama);
    const alpa = dataHariIni.filter(i => i.status === 'Alpa').map(i => i.nama);
    const totalSiswa = dataSiswaSekolah[kls].length;
    const hadir = dataHariIni.filter(i => i.status === 'Hadir').length;

    let pesan = `*LAPORAN KEHADIRAN PJOK*\n📅 Tanggal: ${tgl}\n🏫 Kelas: ${kls}\n--------------------------\n`;
    if (sakit.length > 0) { pesan += `🤒 *SAKIT (${sakit.length}):*\n`; sakit.forEach((n,i) => pesan += `${i+1}. ${n}\n`); pesan += `\n`; }
    if (izin.length > 0) { pesan += `📩 *IZIN (${izin.length}):*\n`; izin.forEach((n,i) => pesan += `${i+1}. ${n}\n`); pesan += `\n`; }
    if (alpa.length > 0) { pesan += `❌ *ALPA (${alpa.length}):*\n`; alpa.forEach((n,i) => pesan += `${i+1}. ${n}\n`); pesan += `\n`; }
    if (sakit.length===0 && izin.length===0 && alpa.length===0) { pesan += `✅ *NIHIL* (Semua Hadir)\n`; }
    pesan += `--------------------------\nTotal Hadir: ${hadir} dari ${totalSiswa} Siswa.\n\n_Laporan otomatis Aplikasi PJOK_`;

    navigator.clipboard.writeText(pesan).then(() => alert("Laporan disalin! Tempel di WA.")).catch(err => alert("Gagal menyalin."));
}

// --- REKAP & EXCEL ---
window.filterData = function() {
    const start = document.getElementById('filter-start').value;
    const end = document.getElementById('filter-end').value;
    const filterKelas = document.getElementById('filter-kelas').value; 
    const tbody = document.getElementById('rekap-body');
    const tfoot = document.getElementById('rekap-foot');
    if (start === '' || end === '') { alert('Pilih tanggal dulu!'); return; }

    tbody.innerHTML = ''; tfoot.innerHTML = '';
    let laporan = {}; let dataDitemukan = false;
    let grandH = 0, grandS = 0, grandI = 0, grandA = 0;

    globalData.forEach(item => {
        let isDateMatch = (item.tanggal >= start && item.tanggal <= end);
        let isClassMatch = (filterKelas === '' || item.kelas === filterKelas);
        if (isDateMatch && isClassMatch) {
            dataDitemukan = true;
            let key = item.nama + "_" + item.kelas;
            if (!laporan[key]) { laporan[key] = { nama: item.nama, kelas: item.kelas, H:0, S:0, I:0, A:0 }; }
            if (item.status === 'Hadir') laporan[key].H++;
            else if (item.status === 'Sakit') laporan[key].S++;
            else if (item.status === 'Izin') laporan[key].I++;
            else if (item.status === 'Alpa') laporan[key].A++;
        }
    });

    if (!dataDitemukan) { tbody.innerHTML = '<tr><td colspan="6" align="center">Tidak ada data.</td></tr>'; return; }

    Object.values(laporan).sort((a,b) => a.kelas.localeCompare(b.kelas) || a.nama.localeCompare(b.nama)).forEach(siswa => {
        grandH += siswa.H; grandS += siswa.S; grandI += siswa.I; grandA += siswa.A;
        let row = tbody.insertRow();
        row.innerHTML = `
            <td style="text-align:left;">${siswa.nama}</td><td>${siswa.kelas}</td>
            <td style="color:#155724;">${siswa.H}</td><td style="color:#856404;">${siswa.S}</td>
            <td style="color:#0c5460;">${siswa.I}</td><td style="color:#721c24;">${siswa.A}</td>
        `;
    });
    tfoot.innerHTML = `<tr><td colspan="2" style="text-align:right;">TOTAL:</td><td style="background:#d4edda;">${grandH}</td><td style="background:#fff3cd;">${grandS}</td><td style="background:#d1ecf1;">${grandI}</td><td style="background:#f8d7da;">${grandA}</td></tr>`;
}

window.downloadExcel = function() {
    const tabel = document.getElementById('tabel-rekap');
    if (tabel.rows.length <= 1) { alert('Hitung dulu!'); return; }
    let kls = document.getElementById('filter-kelas').value;
    let namaKls = kls === '' ? 'SEMUA_KELAS' : `KELAS_${kls}`;
    let a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(['\ufeff', tabel.outerHTML], {type: 'application/vnd.ms-excel'}));
    a.download = `Rekap_PJOK_${namaKls}.xls`;
    a.click();
}

window.hapusSemuaData = function() {
    let pass = prompt("Hapus Database? Password:");
    if(pass === '123') { if(confirm("YAKIN?")) remove(dbRef); } else if(pass !== null) alert("Salah");
}