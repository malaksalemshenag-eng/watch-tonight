const SUPABASE_URL = "https://ksbybimqsmubazhspkxx.supabase.co";
const SUPABASE_KEY = "sb_publishable_goon54wDTn9HVAhvc9ytEg_ceQdKclW";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

function tr(ar, en) {
    return (localStorage.getItem("watchTonightLanguage") || "ar") === "en"
        ? en : ar;
}

// ==============================
// تنسيق النوافذ والأزرار
// ==============================

function addBrowseStyles() {
    if (document.getElementById("browse-extra-styles")) return;

    const style = document.createElement("style");
    style.id = "browse-extra-styles";

    style.textContent = `
        .movie-card {
            cursor: pointer;
            transition: transform .25s, box-shadow .25s;
        }

        .movie-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 0 20px rgba(141,66,216,.35);
        }

        .details-modal {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 99990;
            background: rgba(5,3,12,.94);
            backdrop-filter: blur(9px);
            justify-content: center;
            align-items: center;
            padding: 12px;
            overflow-y: auto;
        }

        .details-content {
            width: 100%;
            max-width: 650px;
            max-height: 94vh;
            overflow-y: auto;
            background: linear-gradient(145deg,#211331,#0d0815);
            border: 1px solid #f4c75e;
            border-radius: 20px;
            padding: 20px;
            box-shadow: 0 0 35px rgba(141,66,216,.35);
            color: #fff;
        }

        .details-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            margin-bottom: 15px;
        }

        .details-top h2 {
            color: #f4c75e;
            font-size: 21px;
            margin: 0;
        }

        .details-close {
            background: #8d42d8;
            border: 1px solid #f4c75e;
            color: white;
            padding: 9px 15px;
            border-radius: 10px;
            cursor: pointer;
        }

        .details-image {
            display: block;
            width: 100%;
            max-width: 230px;
            max-height: 300px;
            object-fit: cover;
            border-radius: 14px;
            margin: 0 auto 18px;
            box-shadow: 0 5px 20px rgba(0,0,0,.4);
        }

        .details-description {
            color: #ddd;
            line-height: 1.9;
            text-align: center;
            margin: 12px 0 20px;
            white-space: pre-wrap;
        }

        .details-actions {
            display: grid;
            grid-template-columns: repeat(2,minmax(0,1fr));
            gap: 12px;
            margin: 18px 0;
        }

        .details-action {
            min-height: 85px;
            padding: 14px 8px;
            border: 1px solid #f4c75e;
            border-radius: 14px;
            background: linear-gradient(145deg,#8d42d8,#55228b);
            color: white;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0,0,0,.25);
            transition: .2s;
        }

        .details-action:hover {
            background: linear-gradient(145deg,#a85bea,#7134a7);
            transform: translateY(-3px);
            box-shadow: 0 0 17px rgba(244,199,94,.25);
        }

        .details-action .action-icon {
            display: block;
            color: #f4c75e;
            font-size: 25px;
            margin-bottom: 7px;
        }

        .episodes-heading {
            color: #f4c75e;
            border-bottom: 1px solid #7650a3;
            padding-bottom: 10px;
            margin-top: 24px;
        }

        .episode-item {
            background: rgba(141,66,216,.13);
            border: 1px solid #7650a3;
            border-radius: 12px;
            padding: 13px;
            margin: 10px 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }

        .episode-item h4 {
            color: white;
            margin: 0;
        }

        .episode-watch {
            background: #8d42d8;
            color: white;
            border: 1px solid #f4c75e;
            border-radius: 10px;
            padding: 10px 15px;
            cursor: pointer;
            font-weight: bold;
        }

        .episode-watch:hover {
            background: #a85bea;
        }

        .movie-empty {
            color: #ddd;
            text-align: center;
            padding: 25px;
        }

        .video-modal {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 100000;
            background: rgba(5,3,12,.97);
            justify-content: center;
            align-items: center;
            padding: 12px;
        }

        .video-content {
            width: 100%;
            max-width: 1000px;
            background: #160d20;
            border: 1px solid #f4c75e;
            border-radius: 18px;
            padding: 14px;
        }

        .video-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 12px;
        }

        .video-heading {
            color: #f4c75e;
            margin: 0;
        }

        .video-close {
            background: #8d42d8;
            border: 1px solid #f4c75e;
            color: white;
            border-radius: 9px;
            padding: 9px 14px;
            cursor: pointer;
        }

        .video-screen {
            width: 100%;
            aspect-ratio: 16/9;
            background: black;
            border-radius: 12px;
            overflow: hidden;
        }

        .video-screen iframe,
        .video-screen video {
            width: 100%;
            height: 100%;
            border: 0;
            display: block;
            background: black;
        }

        @media(max-width:500px) {
            .details-content {
                padding: 13px;
            }

            .details-top h2 {
                font-size: 17px;
            }

            .details-action {
                font-size: 13px;
                min-height: 75px;
            }

            .episode-item {
                align-items: stretch;
            }

            .episode-watch {
                width: 100%;
            }
        }
    `;

    document.head.appendChild(style);
}

// ==============================
// إنشاء نافذة التفاصيل
// ==============================

function createDetailsWindow() {
    if (document.getElementById("detailsModal")) return;

    const modal = document.createElement("div");
    modal.id = "detailsModal";
    modal.className = "details-modal";

    const content = document.createElement("div");
    content.className = "details-content";

    const top = document.createElement("div");
    top.className = "details-top";

    const heading = document.createElement("h2");
    heading.id = "details-title";
    heading.textContent = tr("تفاصيل العمل 🎬", "Movie details 🎬");

    const close = document.createElement("button");
    close.className = "details-close";
    close.textContent = tr("✖ إغلاق", "✖ Close");
    close.onclick = closeDetails;

    top.append(heading, close);

    const body = document.createElement("div");
    body.id = "details-body";

    content.append(top, body);
    modal.appendChild(content);
    document.body.appendChild(modal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeDetails();
    });
}

function closeDetails() {
    const modal = document.getElementById("detailsModal");
    if (modal) modal.style.display = "none";

    document.body.style.overflow = "";
}

// ==============================
// إنشاء نافذة مشغل الفيديو
// ==============================

function createPlayerWindow() {
    if (document.getElementById("videoModal")) return;

    const modal = document.createElement("div");
    modal.id = "videoModal";
    modal.className = "video-modal";

    const content = document.createElement("div");
    content.className = "video-content";

    const top = document.createElement("div");
    top.className = "video-top";

    const heading = document.createElement("h3");
    heading.className = "video-heading";
    heading.textContent = "🎬 شاهد الليلة";

    const close = document.createElement("button");
    close.className = "video-close";
    close.textContent = tr("✖ إغلاق", "✖ Close");
    close.onclick = closeVideo;

    top.append(heading, close);

    const screen = document.createElement("div");
    screen.className = "video-screen";
    screen.id = "videoPlayer";

    content.append(top, screen);
    modal.appendChild(content);
    document.body.appendChild(modal);

    modal.addEventListener("click", event => {
        if (event.target === modal) closeVideo();
    });
}

// ==============================
// تحويل روابط الفيديو إلى روابط تضمين
// ==============================

function getEmbedUrl(url) {
    try {
        const parsed = new URL(url);

        if (!["https:", "http:"].includes(parsed.protocol)) {
            return null;
        }

        let videoId = "";

        if (
            parsed.hostname === "youtu.be" ||
            parsed.hostname === "www.youtu.be"
        ) {
            videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
        }

        else if (
            parsed.hostname.includes("youtube.com") ||
            parsed.hostname.includes("youtube-nocookie.com")
        ) {
            if (parsed.pathname === "/watch") {
                videoId = parsed.searchParams.get("v") || "";
            }

            else if (parsed.pathname.startsWith("/embed/")) {
                videoId = parsed.pathname.split("/")[2] || "";
            }

            else if (parsed.pathname.startsWith("/shorts/")) {
                videoId = parsed.pathname.split("/")[2] || "";
            }
        }

        if (videoId) {
            const embed = new URL(
                "https://www.youtube.com/embed/" + videoId
            );

            embed.searchParams.set("playsinline", "1");

            if (
                window.location.protocol === "http:" ||
                window.location.protocol === "https:"
            ) {
                embed.searchParams.set("origin", window.location.origin);
            }

            return embed.href;
        }

        if (parsed.hostname.includes("vimeo.com")) {
            const id = parsed.pathname.split("/").filter(Boolean).pop();

            if (/^\d+$/.test(id)) {
                return "https://player.vimeo.com/video/" + id;
            }
        }

        return parsed.href;

    } catch (error) {
        console.error("Video URL error:", error);
        return null;
    }
}

// ==============================
// تشغيل الفيديو داخل الموقع
// ==============================

function openVideo(url) {
    if (!url) {
        alert(tr(
            "لم تتم إضافة رابط الفيديو بعد.",
            "No video link has been added."
        ));
        return;
    }

    let parsed;

    try {
        parsed = new URL(url);

        if (!["https:", "http:"].includes(parsed.protocol)) {
            throw new Error("Invalid URL");
        }

    } catch {
        alert(tr("رابط الفيديو غير صالح.", "Invalid video link."));
        return;
    }

    createPlayerWindow();

    const modal = document.getElementById("videoModal");
    const player = document.getElementById("videoPlayer");

    player.replaceChildren();

    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname + parsed.search)) {

        const video = document.createElement("video");

        video.src = parsed.href;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.preload = "metadata";

        player.appendChild(video);

        video.play().catch(error => {
            console.log("Autoplay was prevented:", error);
        });

    } else {

        const embedUrl = getEmbedUrl(parsed.href);

        if (!embedUrl) {
            alert(tr(
                "تعذر فتح رابط الفيديو.",
                "Unable to open video link."
            ));
            return;
        }

        const iframe = document.createElement("iframe");

        iframe.src = embedUrl;
        iframe.title = "شاهد الليلة";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        iframe.allow =
            "autoplay; encrypted-media; fullscreen; picture-in-picture; web-share";

        iframe.allowFullscreen = true;

        player.appendChild(iframe);
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// ==============================
// إغلاق مشغل الفيديو
// ==============================

function closeVideo() {
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("videoPlayer");

    if (modal) modal.style.display = "none";
    if (player) player.replaceChildren();

    document.body.style.overflow = "";
}

// ==============================
// أزرار التفاصيل
// ==============================

function createActionButton(icon, label, callback) {
    const button = document.createElement("button");
    button.className = "details-action";

    const iconElement = document.createElement("span");
    iconElement.className = "action-icon";
    iconElement.textContent = icon;

    const text = document.createElement("span");
    text.textContent = label;

    button.append(iconElement, text);
    button.addEventListener("click", callback);

    return button;
}

// ==============================
// عرض تفاصيل الفيلم أو المسلسل
// ==============================

async function openDetails(item) {
    createDetailsWindow();

    const modal = document.getElementById("detailsModal");
    const body = document.getElementById("details-body");
    const heading = document.getElementById("details-title");

    body.replaceChildren();

    heading.textContent = item.title || tr(
        "تفاصيل العمل",
        "Details"
    );

    if (item.image_url) {
        const image = document.createElement("img");

        image.className = "details-image";
        image.src = item.image_url;
        image.alt = item.title || "";

        body.appendChild(image);
    }

    const description = document.createElement("p");

    description.className = "details-description";

    description.textContent = item.description || tr(
        "لا يوجد وصف لهذا العمل.",
        "No description available."
    );

    body.appendChild(description);

    const actions = document.createElement("div");
    actions.className = "details-actions";

    if (item.trailer_url) {
        actions.appendChild(
            createActionButton(
                "🎞️",
                tr("مشاهدة الإعلان", "Watch trailer"),
                () => openVideo(item.trailer_url)
            )
        );
    }

    if (item.category === "series") {

        const episodesButton = createActionButton(
            "📺",
            tr("عرض الحلقات", "View episodes"),
            () => loadSeriesEpisodes(item.id, body)
        );

        actions.appendChild(episodesButton);

    } else if (item.watch_url) {

        actions.appendChild(
            createActionButton(
                "▶️",
                tr("مشاهدة الفيلم", "Watch movie"),
                () => openVideo(item.watch_url)
            )
        );
    }

    if (actions.children.length > 0) {
        body.appendChild(actions);
    }

    if (item.category === "series") {

        const episodeNote = document.createElement("p");

        episodeNote.className = "movie-empty";

        episodeNote.textContent = tr(
            "اضغطي على عرض الحلقات لمشاهدة حلقات المسلسل.",
            "Press View episodes to see the series episodes."
        );

        body.appendChild(episodeNote);
    }

    if (
        !item.trailer_url &&
        !item.watch_url &&
        item.category !== "series"
    ) {

        const note = document.createElement("p");

        note.className = "movie-empty";

        note.textContent = tr(
            "لم تتم إضافة روابط المشاهدة لهذا الفيلم بعد.",
            "Viewing links have not been added yet."
        );

        body.appendChild(note);
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// ==============================
// تحميل حلقات المسلسل
// ==============================

async function loadSeriesEpisodes(seriesId, body) {
    let section = document.getElementById("series-episodes");

    if (!section) {
        section = document.createElement("div");
        section.id = "series-episodes";
        body.appendChild(section);
    }

    section.replaceChildren();

    const loading = document.createElement("p");

    loading.className = "movie-empty";
    loading.textContent = tr(
        "جاري تحميل الحلقات...",
        "Loading episodes..."
    );

    section.appendChild(loading);

    const { data, error } = await supabaseClient
        .from("episodes")
        .select("id, episode_number, episode_title, episode_url")
        .eq("movie_id", seriesId)
        .order("episode_number", { ascending: true });

    section.replaceChildren();

    const heading = document.createElement("h3");

    heading.className = "episodes-heading";
    heading.textContent = tr(
        "📺 حلقات المسلسل",
        "📺 Series episodes"
    );

    section.appendChild(heading);

    if (error) {

        const message = document.createElement("p");

        message.className = "movie-empty";

        message.textContent =
            tr("تعذر تحميل الحلقات: ", "Unable to load episodes: ") +
            error.message;

        section.appendChild(message);

        console.error(error);
        return;
    }

    if (!data || data.length === 0) {

        const message = document.createElement("p");

        message.className = "movie-empty";

        message.textContent = tr(
            "لا توجد حلقات مضافة لهذا المسلسل حتى الآن.",
            "No episodes have been added to this series yet."
        );

        section.appendChild(message);
        return;
    }

    data.forEach(item => {

        const episode = document.createElement("div");
        episode.className = "episode-item";

        const title = document.createElement("h4");

        title.textContent =
            tr("الحلقة ", "Episode ") +
            item.episode_number +
            (item.episode_title ? " - " + item.episode_title : "");

        const watch = document.createElement("button");

        watch.className = "episode-watch";

        watch.textContent = tr(
            "▶️ مشاهدة الحلقة",
            "▶️ Watch episode"
        );

        watch.addEventListener("click", () => {
            openVideo(item.episode_url);
        });

        episode.append(title, watch);
        section.appendChild(episode);
    });
}

// ==============================
// إنشاء بطاقة العمل
// ==============================

function createMovieCard(item) {
    const card = document.createElement("article");

    card.className = "movie-card";
    card.dataset.type = item.category;

    if (item.image_url) {

        const img = document.createElement("img");

        img.src = item.image_url;
        img.alt = item.title || "صورة العمل";
        img.loading = "lazy";

        card.appendChild(img);
    }

    const title = document.createElement("h2");

    title.textContent = item.title || tr(
        "بدون عنوان",
        "Untitled"
    );

    const description = document.createElement("p");

    const fullDescription = item.description || "";

    description.textContent = fullDescription.length > 110
        ? fullDescription.substring(0, 110) + "..."
        : fullDescription;

    const type = document.createElement("p");

    type.textContent = item.category === "series"
        ? tr("📺 مسلسل", "📺 Series")
        : tr("🎬 فيلم", "🎬 Movie");

    const hint = document.createElement("p");

    hint.textContent = tr(
        "✨ اضغطي لاكتشاف التفاصيل",
        "✨ Click to view details"
    );

    hint.style.color = "#f4c75e";

    card.append(title, description, type, hint);

    card.addEventListener("click", () => openDetails(item));

    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            openDetails(item);
        }
    });

    return card;
}

// ==============================
// تصفية الأفلام والمسلسلات
// ==============================

function filterMovies(type) {
    document.querySelectorAll(".movie-card").forEach(card => {

        card.style.display =
            type === "all" || card.dataset.type === type
                ? ""
                : "none";
    });
}

// ==============================
// تحميل المحتويات من Supabase
// ==============================

async function loadDatabaseMovies() {
    const grid = document.getElementById("movieGrid");

    if (!grid) return;

    addBrowseStyles();
    createDetailsWindow();

    grid.replaceChildren();

    const loading = document.createElement("p");

    loading.className = "movie-empty";

    loading.textContent = tr(
        "جاري تحميل الأفلام والمسلسلات...",
        "Loading movies and series..."
    );

    grid.appendChild(loading);

    const { data, error } = await supabaseClient
        .from("movies")
        .select("*")
        .order("created_at", { ascending: false });

    grid.replaceChildren();

    if (error) {

        console.error("Movies loading error:", error);

        const message = document.createElement("p");

        message.className = "movie-empty";

        message.textContent = tr(
            "حدث خطأ أثناء تحميل المحتوى. حاولي تحديث الصفحة.",
            "Unable to load content. Please refresh the page."
        );

        grid.appendChild(message);
        return;
    }

    if (!data || data.length === 0) {

        const message = document.createElement("p");

        message.className = "movie-empty";

        message.textContent = tr(
            "لا توجد أفلام أو مسلسلات حالياً.",
            "There are no movies or series yet."
        );

        grid.appendChild(message);
        return;
    }

    data.forEach(item => {
        grid.appendChild(createMovieCard(item));
    });
}

// ==============================
// إغلاق النوافذ بزر Escape
// ==============================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeVideo();
        closeDetails();
    }
});

// ==============================
// بدء تحميل الموقع
// ==============================

loadDatabaseMovies();