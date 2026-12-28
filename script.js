const username = "fikyy0";
const wadah = document.getElementById("daftar-proyek");

async function ambilProyek() {
  wadah.innerHTML = "";
  const loading = document.createElement("p");
  loading.className = "pesan-info";
  loading.textContent = "Memuat proyek dari GitHub...";
  wadah.appendChild(loading);

  try {
    const respon = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`);
    if (!respon.ok) {
      throw new Error(`HTTP error: ${respon.status}`);
    }

    const data = await respon.json();
    wadah.innerHTML = "";

    if (data.length === 0) {
      const kosong = document.createElement("p");
      kosong.className = "pesan-info";
      kosong.textContent = "Belum ada repositori publik di GitHub.";
      wadah.appendChild(kosong);
      return;
    }

    for (const repo of data) {
      const kartu = document.createElement("div");
      kartu.className = "kartu-proyek";

      const judul = document.createElement("h3");
      judul.textContent = repo.name;

      const deskripsi = document.createElement("p");
      deskripsi.textContent = repo.description || "Belum ada deskripsi.";

      const meta = document.createElement("div");
      meta.className = "meta-proyek";

      const bahasa = document.createElement("span");
      bahasa.className = "bahasa";
      bahasa.textContent = repo.language || "Lainnya";

      const link = document.createElement("a");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Lihat Repo →";

      meta.appendChild(bahasa);
      meta.appendChild(link);

      kartu.appendChild(judul);
      kartu.appendChild(deskripsi);
      kartu.appendChild(meta);

      wadah.appendChild(kartu);
    }
  } catch (error) {
    wadah.innerHTML = "";
    const pesanError = document.createElement("p");
    pesanError.className = "pesan-info";
    pesanError.textContent = "Gagal memuat proyek. Cek koneksi internet atau coba lagi nanti.";
    wadah.appendChild(pesanError);
  }
}

ambilProyek();