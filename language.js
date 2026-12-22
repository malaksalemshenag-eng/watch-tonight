function applyLanguage(lang) {
    const isEnglish = lang === "en";

    document.documentElement.lang = lang;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";

    localStorage.setItem("watchTonightLanguage", lang);

    const languageBtn = document.getElementById("languageBtn");

    if (languageBtn) {
        languageBtn.textContent = isEnglish ? "العربية" : "English";
    }

    // القائمة الرئيسية
    const navNames = {
        "index.html": isEnglish ? "Home" : "الرئيسية",
        "page1.html": isEnglish ? "Choose Your Mood" : "اختاري مزاجك",
        "page2.html": isEnglish ? "Movies" : "الأفلام",
        "contact.html": isEnglish ? "Contact Us" : "تواصل معنا",
        "admin.html": isEnglish ? "🔐 Admin Panel" : "🔐 لوحة الإدارة"
    };

    document.querySelectorAll("nav a").forEach(link => {
        const page = link.getAttribute("href");
        if (navNames[page]) link.textContent = navNames[page];
    });

    // الصفحة الرئيسية
    if (document.querySelector(".hero")) {
        document.querySelector(".hero h1").textContent =
            isEnglish
            ? "Your Night, Without the Confusion!"
            : "سهرتك علينا... بدون حيرة!";

        document.querySelector(".hero p").textContent =
            isEnglish
            ? "Choose your mood and let us suggest your next movie night."
            : "اختاري مزاجك ودعينا نقترح عليكِ سهرتك القادمة.";

        document.querySelector(".hero .btn").textContent =
            isEnglish ? "Start Choosing" : "ابدئي الاختيار";

        const footer = document.querySelectorAll("footer p");

        if (footer[0]) {
            footer[0].textContent = isEnglish
                ? "Prepared by: Malak Salem Al-Shannaq"
                : "إعداد الطالبة: ملاك سالم الشناق";
        }
    }

    // صفحة اختيار المزاج
    if (document.querySelector(".quiz-page")) {
        document.querySelector(".quiz-header h1").textContent =
            isEnglish ? "🎬 Choose Your Mood" : "🎬 اختاري أجواء سهرتك";

        document.querySelector(".quiz-header p").textContent =
            isEnglish
            ? "Your night is on us! Choose your mood and let us find the perfect movie."
            : "سهرتك علينا... اختاري مزاجك ودعينا نختار لكِ الفيلم المناسب.";

        const moods = isEnglish
            ? [
                "🔥 Action & Adventure",
                "😂 Comedy & Fun",
                "👻 Horror & Thriller",
                "❤️ Drama & Romance",
                "🔍 Mystery & Suspense",
                "🌙 Relax & Unwind"
            ]
            : [
                "🔥 أكشن ومغامرة",
                "😂 كوميديا وضحك",
                "👻 رعب وإثارة",
                "❤️ دراما ورومانسية",
                "🔍 غموض وتشويق",
                "🌙 هدوء واسترخاء"
            ];

        document.querySelectorAll(".quiz button").forEach((button, i) => {
            if (moods[i]) button.textContent = moods[i];
        });

        const previous = document.querySelector(".page-navigation a:first-child");
        const next = document.querySelector(".page-navigation a:last-child");

        if (previous) previous.textContent =
            isEnglish ? "❮ Previous" : "❮ السابق";

        if (next) next.textContent =
            isEnglish ? "Next ❯" : "التالي ❯";
    }

    // صفحة التواصل
    if (document.getElementById("form-result")) {
        document.querySelector(".contact-header h1").textContent =
            isEnglish ? "💌 Contact Us" : "💌 تواصلي معنا";

        document.querySelector(".contact-header p").textContent =
            isEnglish
            ? "Your opinion matters! Share your suggestions and feedback."
            : "رأيك يهمنا، شاركينا اقتراحاتك وآراءك.";

        const labels = document.querySelectorAll(".contact-form label");

        const englishLabels = ["Name", "Email Address", "Your Message"];
        const arabicLabels = ["الاسم", "البريد الإلكتروني", "رسالتك"];

        labels.forEach((label, i) => {
            label.textContent = isEnglish
                ? englishLabels[i]
                : arabicLabels[i];
        });

        document.getElementById("name").placeholder =
            isEnglish ? "Enter your name" : "اكتبي اسمك";

        document.getElementById("message").placeholder =
            isEnglish ? "Write your message here..." : "اكتبي رسالتك هنا...";

        document.querySelector(".contact-form button").textContent =
            isEnglish ? "Send Message" : "إرسال الرسالة";

        const navigation = document.querySelectorAll(".page-navigation a");

        if (navigation.length >= 2) {
            navigation[0].textContent =
                isEnglish ? "❮ Previous" : "❮ السابق";

            navigation[1].textContent =
                isEnglish ? "Home ❯" : "الرئيسية ❯";
        }
    }

    // صفحة الأفلام والمسلسلات
    if (document.querySelector(".browse-page")) {
        document.querySelector(".browse-header h1").textContent =
            isEnglish
            ? "🎬 Discover the World of Cinema"
            : "🎬 اكتشفي عالم السينما";

        document.querySelector(".browse-header p").textContent =
            isEnglish
            ? "Choose your next movie and enjoy your night"
            : "اختاري فيلمك القادم واستمتعي بسهرتك";

        const categoryButtons =
            document.querySelectorAll(".browse-categories button");

        const englishCategories = ["All", "Movies", "Series"];
        const arabicCategories = ["الكل", "أفلام", "مسلسلات"];

        categoryButtons.forEach((button, i) => {
            if (englishCategories[i]) {
                button.textContent = isEnglish
                    ? englishCategories[i]
                    : arabicCategories[i];
            }
        });

        const genres = {
            "أكشن ومغامرة": "Action & Adventure",
            "كوميديا": "Comedy",
            "رعب وإثارة": "Horror & Thriller",
            "دراما ورومانسية": "Drama & Romance",
            "غموض وتشويق": "Mystery & Suspense",
            "كوميديا ودراما": "Comedy & Drama",
            "غموض وفانتازيا": "Mystery & Fantasy",
            "خيال علمي ورعب": "Science Fiction & Horror",
            "دراما وتشويق": "Drama & Suspense",
            "إثارة وغموض": "Thriller & Mystery"
        };

        document.querySelectorAll(".movie-card p").forEach(paragraph => {
            const arabicGenre = Object.keys(genres).find(
                genre =>
                    genre === paragraph.textContent ||
                    genres[genre] === paragraph.textContent
            );

            if (arabicGenre) {
                paragraph.textContent = isEnglish
                    ? genres[arabicGenre]
                    : arabicGenre;
            }
        });

        const navigation = document.querySelectorAll(".page-navigation a");

        if (navigation.length >= 2) {
            navigation[0].textContent =
                isEnglish ? "❮ Previous" : "❮ السابق";

            navigation[1].textContent =
                isEnglish ? "Next ❯" : "التالي ❯";
        }
    }

    // لوحة الإدارة
    if (document.getElementById("login-section")) {
        document.querySelector(".contact-header h1").textContent =
            isEnglish
            ? "🎬 Watch Tonight Admin Panel"
            : "🎬 لوحة مديرة شاهد الليلة";

        document.querySelector(".contact-header .btn").textContent =
            isEnglish
            ? "🏠 Back to Home"
            : "🏠 العودة إلى الصفحة الرئيسية";

        document.querySelector(".contact-header p").textContent =
            isEnglish
            ? "Log in to manage the website and visitor messages"
            : "تسجيل الدخول لإدارة الموقع ورسائل الزوار";

        const loginLabels =
            document.querySelectorAll("#login-section label");

        const englishLogin = ["Email Address", "Password"];
        const arabicLogin = ["البريد الإلكتروني", "كلمة المرور"];

        loginLabels.forEach((label, i) => {
            label.textContent = isEnglish
                ? englishLogin[i]
                : arabicLogin[i];
        });

        document.getElementById("admin-email").placeholder =
            isEnglish ? "Email Address" : "البريد الإلكتروني";

        document.getElementById("admin-password").placeholder =
            isEnglish ? "Password" : "كلمة المرور";

        document.querySelector("#login-form button").textContent =
            isEnglish ? "Log In" : "تسجيل الدخول";

        const dashboardHeadings =
            document.querySelectorAll("#dashboard h2");

        if (dashboardHeadings[0]) {
            dashboardHeadings[0].textContent =
                isEnglish
                ? "Welcome to the Admin Panel ❤️"
                : "مرحباً بكِ في لوحة الإدارة ❤️";
        }

        if (dashboardHeadings[1]) {
            dashboardHeadings[1].textContent =
                isEnglish
                ? "🎬 Manage Movies & Series"
                : "🎬 إدارة الأفلام والمسلسلات";
        }

        const dashboardButtons =
            document.querySelectorAll("#dashboard > button");

        if (dashboardButtons[0]) {
            dashboardButtons[0].textContent =
                isEnglish ? "View Visitor Messages" : "عرض رسائل الزوار";
        }

        if (dashboardButtons[1]) {
            dashboardButtons[1].textContent =
                isEnglish ? "Log Out" : "تسجيل الخروج";
        }

        const movieLabels =
            document.querySelectorAll("#movie-form label");

        const englishMovieLabels = [
            "Movie or Series Title",
            "Story and Description",
            "Image URL",
            "Content Type"
        ];

        const arabicMovieLabels = [
            "اسم الفيلم أو المسلسل",
            "القصة والوصف",
            "رابط الصورة",
            "نوع المحتوى"
        ];

        movieLabels.forEach((label, i) => {
            label.textContent = isEnglish
                ? englishMovieLabels[i]
                : arabicMovieLabels[i];
        });

        const options =
            document.querySelectorAll("#movie-category option");

        if (options[0]) {
            options[0].textContent = isEnglish ? "Movie" : "فيلم";
        }

        if (options[1]) {
            options[1].textContent = isEnglish ? "Series" : "مسلسل";
        }

        document.querySelector("#movie-form button").textContent =
            isEnglish ? "Add Content" : "إضافة المحتوى";
    }
}

// تغيير اللغة من الصفحة الرئيسية
function toggleLanguage() {
    const current = document.documentElement.lang;
    applyLanguage(current === "ar" ? "en" : "ar");
}

// تطبيق اللغة المحفوظة عند فتح أي صفحة
const savedLanguage =
    localStorage.getItem("watchTonightLanguage") || "ar";

applyLanguage(savedLanguage);