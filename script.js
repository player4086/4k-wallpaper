(function () {
  const UNSPLASH_BASE = "https://images.unsplash.com";

  // Curated 4K wallpaper collection (Unsplash direct CDN URLs — no auth needed)
  const WALLPAPERS = {
    nature: [
      { id: "n1", url: "photo-1506744038136-46273834b3fb", w: 3840, h: 2160, photographer: "Luca Bravo", tags: "nature,mountain,lake" },
      { id: "n2", url: "photo-1469474968028-56623f02e42e", w: 3840, h: 2160, photographer: "David Kato", tags: "nature,forest,path" },
      { id: "n3", url: "photo-1470071459604-3b5ec3a7fe05", w: 3840, h: 2160, photographer: "Tom Winckels", tags: "nature,mountain,fog" },
      { id: "n4", url: "photo-1441974231531-c6227db76b6e", w: 3840, h: 2160, photographer: "Lukasz Szmigiel", tags: "nature,forest,sunlight" },
      { id: "n5", url: "photo-1472214103451-9374bd1c798e", w: 3840, h: 2160, photographer: "Robert Lukeman", tags: "nature,landscape,sunset" },
      { id: "n6", url: "photo-1501785888041-af3ef285b470", w: 3840, h: 2160, photographer: "Simon Berger", tags: "nature,night,stars" },
    ],
    city: [
      { id: "c1", url: "photo-1514565131-f0160804b71f", w: 3840, h: 2160, photographer: "Thomas Haber", tags: "city,night,lights" },
      { id: "c2", url: "photo-1477959858617-67f85cf4fc43", w: 3840, h: 2160, photographer: "Liam Martens", tags: "city,skyline,building" },
      { id: "c3", url: "photo-1449824913935-59a10b8d2000", w: 3840, h: 2160, photographer: "Alexandre Chambon", tags: "city,urban,street" },
      { id: "c4", url: "photo-1480714378408-67cf0d13bc1b", w: 3840, h: 2160, photographer: "Patrick Tomasso", tags: "city,architecture,modern" },
      { id: "c5", url: "photo-1494522855154-9297ac14b55f", w: 3840, h: 2160, photographer: "Alex Knight", tags: "city,tokyo,neon" },
      { id: "c6", url: "photo-1478436127897-769e1b3f0f36", w: 3840, h: 2160, photographer: "Jezael Melgoza", tags: "city,newyork,skyline" },
    ],
    abstract: [
      { id: "a1", url: "photo-1558470598-a5dda9640f68", w: 3840, h: 2160, photographer: "Jr Korpa", tags: "abstract,colorful,wave" },
      { id: "a2", url: "photo-1618005182384-a83a8bd57fbe", w: 3840, h: 2160, photographer: "Milad Fakurian", tags: "abstract,gradient,fluid" },
      { id: "a3", url: "photo-1550745165-9bc0b252726f", w: 3840, h: 2160, photographer: "Shubham Dhage", tags: "abstract,neon,cyberpunk" },
      { id: "a4", url: "photo-1533035353720-f1c6a75cd8ab", w: 3840, h: 2160, photographer: "Steve Johnson", tags: "abstract,paint,color" },
      { id: "a5", url: "photo-1620641788421-7a1c342ea42e", w: 3840, h: 2160, photographer: "Pawel Czerwinski", tags: "abstract,geometry,pattern" },
      { id: "a6", url: "photo-1541701494587-cb58502866ab", w: 3840, h: 2160, photographer: "Adrien Converse", tags: "abstract,smoke,swirl" },
    ],
    space: [
      { id: "s1", url: "photo-1419242902214-272b3e66b6d7", w: 3840, h: 2160, photographer: "Vincentiu Solomon", tags: "space,galaxy,stars" },
      { id: "s2", url: "photo-1462331940025-496dfbfc7564", w: 3840, h: 2160, photographer: "NASA", tags: "space,nebula,purple" },
      { id: "s3", url: "photo-1446776811953-b23d57bd21aa", w: 3840, h: 2160, photographer: "SpaceX", tags: "space,rocket,launch" },
      { id: "s4", url: "photo-1451187580459-43490279c0fa", w: 3840, h: 2160, photographer: "NASA", tags: "space,earth,blue" },
      { id: "s5", url: "photo-1614732414444-096e5f1122d5", w: 3840, h: 2160, photographer: "Aldebaran S", tags: "space,moon,crater" },
      { id: "s6", url: "photo-1506702315538-700e4de648a1", w: 3840, h: 2160, photographer: "NASA", tags: "space,milkyway,night" },
    ],
    technology: [
      { id: "t1", url: "photo-1518770660439-4636190af475", w: 3840, h: 2160, photographer: "Alexandre Debiève", tags: "tech,circuit,board" },
      { id: "t2", url: "photo-1550751827-4bd374c3f58b", w: 3840, h: 2160, photographer: "Markus Spiske", tags: "tech,code,screen" },
      { id: "t3", url: "photo-1517430816458-2c25a0c6d2a6", w: 3840, h: 2160, photographer: "Markus Spiske", tags: "tech,server,data" },
      { id: "t4", url: "photo-1558494949-ef010cbdcc31", w: 3840, h: 2160, photographer: "Michael Dziedzic", tags: "tech,fiber,optic" },
      { id: "t5", url: "photo-1535223289827-42f1e9919769", w: 3840, h: 2160, photographer: "Christian Wiediger", tags: "tech,laptop,workspace" },
      { id: "t6", url: "photo-1555664424-778a1e5e1b48", w: 3840, h: 2160, photographer: "Compare Fibre", tags: "tech,network,abstract" },
    ],
    animals: [
      { id: "an1", url: "photo-1474511320723-9a56873867b5", w: 3840, h: 2160, photographer: "Peter Neumann", tags: "animals,fox,wildlife" },
      { id: "an2", url: "photo-1552728089-57bdde30beb3", w: 3840, h: 2160, photographer: "Sagar Paranjape", tags: "animals,bird,tropical" },
      { id: "an3", url: "photo-1564349683136-77e08dba1ef7", w: 3840, h: 2160, photographer: "Matthew Cabret", tags: "animals,tiger,bigcat" },
      { id: "an4", url: "photo-1437622368342-7a3d73a34c8f", w: 3840, h: 2160, photographer: "Geran de Klerk", tags: "animals,deer,nature" },
      { id: "an5", url: "photo-1484557985045-edf25e08daab", w: 3840, h: 2160, photographer: "Joel Holland", tags: "animals,whale,ocean" },
      { id: "an6", url: "photo-1470093851219-69951fc8a6dc", w: 3840, h: 2160, photographer: "Hans-Jurgen Mager", tags: "animals,wolf,wild" },
    ],
    minimal: [
      { id: "m1", url: "photo-1507901747481-84a4f64fda6d", w: 3840, h: 2160, photographer: "Anders Jilden", tags: "minimal,mountain,snow" },
      { id: "m2", url: "photo-1507003211169-0a1dd7228f2d", w: 3840, h: 2160, photographer: "Ivana Cajina", tags: "minimal,desert,sand" },
      { id: "m3", url: "photo-1518837695005-2083093ee35b", w: 3840, h: 2160, photographer: "Lachlan Dempsey", tags: "minimal,ocean,sunset" },
      { id: "m4", url: "photo-1518837695005-2083093ee35b", w: 3840, h: 2160, photographer: "Lachlan Dempsey", tags: "minimal,sea,calm" },
      { id: "m5", url: "photo-1497366811353-6870744d04b2", w: 3840, h: 2160, photographer: "Ivan Bandura", tags: "minimal,lines,architecture" },
      { id: "m6", url: "photo-1506905925346-21bda4d32df4", w: 3840, h: 2160, photographer: "Tim Swaan", tags: "minimal,lake,reflection" },
    ],
    anime: [
      { id: "ak1", url: "photo-1579547621706-1ee16d43a4bf", w: 3840, h: 2160, photographer: "Shu", tags: "anime,art,colorful" },
      { id: "ak2", url: "photo-1558618666-fcd25c85f82e", w: 3840, h: 2160, photographer: "Javier Martinez", tags: "anime,style,neon" },
      { id: "ak3", url: "photo-1578632767115-351d5c2fd37a", w: 3840, h: 2160, photographer: "Hinson Chiu", tags: "anime,illustration,art" },
    ],
  };

  // Flatten and deduplicate for "recommended"
  function getRecommended() {
    const seen = new Set();
    const all = [];
    const keys = Object.keys(WALLPAPERS);
    // Take 2 from each category
    for (let i = 0; i < 6; i++) {
      const cat = WALLPAPERS[keys[i % keys.length]];
      const item = cat[i % cat.length];
      if (!seen.has(item.id)) {
        seen.add(item.id);
        all.push(item);
      }
    }
    return all;
  }

  function getWallpapersByCategory(cat) {
    if (cat === "recommended") return getRecommended();
    return WALLPAPERS[cat] || getRecommended();
  }

  function searchWallpapers(query) {
    const q = query.toLowerCase();
    const results = [];
    const seen = new Set();
    Object.values(WALLPAPERS).forEach((list) => {
      list.forEach((item) => {
        if (seen.has(item.id)) return;
        const haystack = `${item.tags} ${item.photographer}`.toLowerCase();
        if (haystack.includes(q)) {
          seen.add(item.id);
          results.push(item);
        }
      });
    });
    return results;
  }

  const PER_PAGE = 20;

  // ---- DOM refs ----
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  const apiOverlay = $("#apiOverlay");
  const apiKeyInput = $("#apiKeyInput");
  const saveApiKeyBtn = $("#saveApiKey");
  const changeApiKeyBtn = $("#changeApiKey");

  const searchInput = $("#searchInput");
  const searchBtn = $("#searchBtn");
  const gallery = $("#gallery");
  const loader = $("#loader");
  const loadMoreWrap = $("#loadMoreWrap");
  const loadMoreBtn = $("#loadMore");
  const noResults = $("#noResults");

  const modal = $("#modal");
  const modalImg = $("#modalImg");
  const modalPhotographer = $("#modalPhotographer");
  const modalDownload = $("#modalDownload");
  const modalOriginal = $("#modalOriginal");
  const closeModalBtn = $("#closeModal");
  const modalBackdrop = $(".modal-backdrop");

  const toast = $("#toast");

  // ---- State ----
  let apiKey = "";
  let currentMode = "local"; // "local" | "pexels"
  let currentCategory = "recommended";
  let currentQuery = "";
  let currentPage = 1;
  let localResults = [];
  let pexelsPhotos = [];
  let pexelsTotal = 0;
  let toastTimer = null;

  // ---- Build image URL ----
  function buildUnsplashUrl(photo, width, height) {
    return `${UNSPLASH_BASE}/${photo.url}?w=${width}&h=${height}&fit=crop&auto=format&q=85`;
  }

  function getThumbUrl(photo) {
    return buildUnsplashUrl(photo, 640, 360);
  }

  function getPreviewUrl(photo) {
    return buildUnsplashUrl(photo, 1920, 1080);
  }

  function getOriginalUrl(photo) {
    return buildUnsplashUrl(photo, 3840, 2160);
  }

  // ---- API Key ----
  function getApiKey() {
    return localStorage.getItem("pexels_api_key") || "";
  }

  function setApiKey(key) {
    localStorage.setItem("pexels_api_key", key);
    apiKey = key;
  }

  function showApiOverlay() {
    apiOverlay.classList.remove("hidden");
    apiKeyInput.focus();
  }

  function hideApiOverlay() {
    apiOverlay.classList.add("hidden");
  }

  function validateAndSaveKey() {
    const key = apiKeyInput.value.trim();
    if (!key) {
      showToast("请输入 API Key，或点击「跳过」直接浏览");
      return;
    }
    setApiKey(key);
    hideApiOverlay();
    currentMode = "pexels";
    currentPage = 1;
    pexelsPhotos = [];
    loadContent();
  }

  function skipApiKey() {
    apiKey = "";
    localStorage.removeItem("pexels_api_key");
    hideApiOverlay();
    currentMode = "local";
    loadContent();
  }

  saveApiKeyBtn.addEventListener("click", validateAndSaveKey);
  apiKeyInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") validateAndSaveKey();
  });

  document.getElementById("skipApiKey").addEventListener("click", skipApiKey);

  changeApiKeyBtn.addEventListener("click", () => {
    apiKeyInput.value = apiKey;
    document.getElementById("apiStatus").textContent = apiKey
      ? "当前已配置 API Key，可更换"
      : "可配置 Pexels API Key 解锁在线搜索更多壁纸";
    showApiOverlay();
  });

  // ---- Toast ----
  function showToast(msg) {
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.classList.remove("hidden");
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
  }

  // ---- Content loading ----
  function loadContent() {
    if (currentMode === "pexels" && apiKey) {
      fetchPexels();
    } else {
      loadLocal();
    }
  }

  // Local (no API key needed)
  function loadLocal() {
    loader.classList.remove("hidden");
    loadMoreWrap.classList.add("hidden");
    noResults.classList.add("hidden");
    gallery.innerHTML = "";

    let results;
    if (currentQuery) {
      results = searchWallpapers(currentQuery);
    } else {
      results = getWallpapersByCategory(currentCategory);
    }

    localResults = results;
    currentPage = 1;

    if (results.length === 0) {
      noResults.classList.remove("hidden");
      loader.classList.add("hidden");
      return;
    }

    const page = results.slice(0, PER_PAGE);
    renderLocalPhotos(page);
    loader.classList.add("hidden");

    if (results.length > PER_PAGE) {
      loadMoreWrap.classList.remove("hidden");
    }
  }

  function loadMoreLocal() {
    currentPage++;
    const start = (currentPage - 1) * PER_PAGE;
    const page = localResults.slice(start, start + PER_PAGE);
    renderLocalPhotos(page);

    if (currentPage * PER_PAGE >= localResults.length) {
      loadMoreWrap.classList.add("hidden");
    }
  }

  function renderLocalPhotos(photos) {
    photos.forEach((photo) => {
      const item = createLocalGalleryItem(photo);
      gallery.appendChild(item);
    });
  }

  function createLocalGalleryItem(photo) {
    const item = document.createElement("div");
    item.className = "gallery-item skeleton";

    const img = document.createElement("img");
    img.dataset.src = getThumbUrl(photo);
    img.alt = photo.tags || "Wallpaper";

    const overlay = document.createElement("div");
    overlay.className = "item-overlay";

    const photographer = document.createElement("span");
    photographer.className = "photographer";
    photographer.textContent = `Photo by ${photo.photographer}`;

    const downloadBtn = document.createElement("button");
    downloadBtn.className = "download-btn";
    downloadBtn.textContent = "下载 4K";
    downloadBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      downloadLocalImage(photo);
    });

    overlay.appendChild(photographer);
    overlay.appendChild(downloadBtn);
    item.appendChild(img);
    item.appendChild(overlay);
    item.addEventListener("click", () => openLocalPreview(photo));

    return item;
  }

  // Pexels (API key required)
  async function fetchPexels() {
    if (!apiKey) {
      currentMode = "local";
      loadLocal();
      return;
    }

    const PEXELS_API = "https://api.pexels.com/v1";
    loader.classList.remove("hidden");
    loadMoreWrap.classList.add("hidden");
    noResults.classList.add("hidden");

    try {
      const query = currentQuery || currentCategory === "recommended"
        ? "4K Wallpaper"
        : `${currentCategory} 4K`;
      const url = `${PEXELS_API}/search?query=${encodeURIComponent(query)}&per_page=${PER_PAGE}&page=${currentPage}&orientation=landscape&size=large`;
      const res = await fetch(url, {
        headers: { Authorization: apiKey },
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          setApiKey("");
          currentMode = "local";
          showToast("API Key 无效，已切换到本地模式");
          loadLocal();
        }
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      pexelsTotal = data.total_results;

      if (currentPage === 1) {
        pexelsPhotos = data.photos;
        gallery.innerHTML = "";
      } else {
        pexelsPhotos = pexelsPhotos.concat(data.photos);
      }

      renderPexelsPhotos(data.photos);

      if (currentPage === 1 && data.photos.length === 0) {
        noResults.classList.remove("hidden");
      }

      if (pexelsPhotos.length < pexelsTotal) {
        loadMoreWrap.classList.remove("hidden");
      } else {
        loadMoreWrap.classList.add("hidden");
      }
    } catch (err) {
      console.error(err);
      showToast("加载失败，请稍后重试");
    } finally {
      loader.classList.add("hidden");
    }
  }

  function renderPexelsPhotos(photos) {
    photos.forEach((photo) => {
      const item = createPexelsGalleryItem(photo);
      gallery.appendChild(item);
    });
  }

  function createPexelsGalleryItem(photo) {
    const item = document.createElement("div");
    item.className = "gallery-item skeleton";

    const img = document.createElement("img");
    img.dataset.src = photo.src.large2x || photo.src.large;
    img.alt = photo.alt || "Wallpaper";

    const overlay = document.createElement("div");
    overlay.className = "item-overlay";

    const photographer = document.createElement("span");
    photographer.className = "photographer";
    photographer.textContent = `Photo by ${photo.photographer}`;

    const downloadBtn = document.createElement("button");
    downloadBtn.className = "download-btn";
    downloadBtn.textContent = "下载";
    downloadBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      downloadPexelsImage(photo);
    });

    overlay.appendChild(photographer);
    overlay.appendChild(downloadBtn);
    item.appendChild(img);
    item.appendChild(overlay);
    item.addEventListener("click", () => openPexelsPreview(photo));

    return item;
  }

  // ---- Lazy loading ----
  const imageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.onload = () => {
            img.classList.add("loaded");
            img.parentElement.classList.remove("skeleton");
          };
          img.onerror = () => {
            img.parentElement.classList.remove("skeleton");
          };
          imageObserver.unobserve(img);
        }
      });
    },
    { rootMargin: "200px" }
  );

  const galleryObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          const img = node.querySelector("img");
          if (img && img.dataset.src) {
            imageObserver.observe(img);
          }
        }
      });
    });
  });
  galleryObserver.observe(gallery, { childList: true });

  // ---- Download ----
  async function downloadLocalImage(photo) {
    try {
      showToast("正在下载 4K 壁纸...");
      const url = getOriginalUrl(photo);
      const res = await fetch(url);
      const blob = await res.blob();
      const filename = `4k-wallpaper-${photo.photographer.replace(/\s+/g, "-").toLowerCase()}-${photo.id}.jpg`;

      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(a.href);

      showToast("下载完成！");
    } catch (err) {
      window.open(getOriginalUrl(photo), "_blank");
      showToast("已在新标签页打开原图");
    }
  }

  async function downloadPexelsImage(photo) {
    try {
      showToast("正在下载...");
      const res = await fetch(photo.src.original);
      const blob = await res.blob();
      const ext = blob.type.split("/")[1] || "jpg";
      const filename = `4k-wallpaper-${photo.photographer.replace(/\s+/g, "-").toLowerCase()}-${photo.id}.${ext}`;

      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(a.href);

      showToast("下载完成");
    } catch (err) {
      window.open(photo.src.original, "_blank");
      showToast("已在新标签页打开原图");
    }
  }

  // ---- Preview (Local) ----
  function openLocalPreview(photo) {
    modal.classList.remove("hidden");
    modalImg.src = getPreviewUrl(photo);
    modalPhotographer.textContent = `Photo by ${photo.photographer} on Unsplash`;
    modalDownload.onclick = (e) => {
      e.preventDefault();
      downloadLocalImage(photo);
    };
    modalOriginal.href = getOriginalUrl(photo);
    document.body.style.overflow = "hidden";
  }

  // ---- Preview (Pexels) ----
  function openPexelsPreview(photo) {
    modal.classList.remove("hidden");
    modalImg.src = photo.src.large2x || photo.src.large;
    modalPhotographer.textContent = `Photo by ${photo.photographer} on Pexels`;
    modalDownload.onclick = (e) => {
      e.preventDefault();
      downloadPexelsImage(photo);
    };
    modalOriginal.href = photo.src.original;
    document.body.style.overflow = "hidden";
  }

  function closePreview() {
    modal.classList.add("hidden");
    modalImg.src = "";
    document.body.style.overflow = "";
  }

  $(".modal-content").addEventListener("click", (e) => e.stopPropagation());

  closeModalBtn.addEventListener("click", closePreview);
  modalBackdrop.addEventListener("click", closePreview);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closePreview();
    }
  });

  // ---- Search ----
  function doSearch() {
    const query = searchInput.value.trim();
    currentQuery = query;
    currentPage = 1;

    // Clear active category
    $$(".cat-btn").forEach((b) => b.classList.remove("active"));

    if (currentMode === "pexels" && apiKey) {
      pexelsPhotos = [];
      gallery.innerHTML = "";
      fetchPexels();
    } else {
      loadLocal();
    }
  }

  searchBtn.addEventListener("click", doSearch);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") doSearch();
  });

  // ---- Categories ----
  $$(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      currentCategory = btn.dataset.category;
      currentQuery = "";
      currentPage = 1;
      searchInput.value = "";
      gallery.innerHTML = "";

      if (currentMode === "pexels" && apiKey) {
        pexelsPhotos = [];
        fetchPexels();
      } else {
        loadLocal();
      }
    });
  });

  // ---- Load More ----
  loadMoreBtn.addEventListener("click", () => {
    if (currentMode === "pexels" && apiKey) {
      currentPage++;
      fetchPexels();
    } else {
      loadMoreLocal();
    }
  });

  // ---- Init ----
  function init() {
    apiKey = getApiKey();
    if (apiKey) {
      currentMode = "pexels";
      hideApiOverlay();
      loadContent();
    } else {
      // Show overlay but allow skip
      currentMode = "local";
      // Auto-skip if already used before
      if (localStorage.getItem("pexels_skipped") === "1") {
        hideApiOverlay();
        loadLocal();
      } else {
        showApiOverlay();
        localStorage.setItem("pexels_skipped", "1");
      }
    }
  }

  init();
})();
