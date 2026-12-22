function recommend(mood) {

    const movies = {
        action: {
            name: "Extraction",
            description: "فيلم مليء بالأكشن والمغامرات والمطاردات.",
            image: "images/extraction.jpg",
            trailer: "https://www.youtube.com/results?search_query=Extraction+official+trailer"
        },
        comedy: {
            name: "Home Alone",
            description: "فيلم كوميدي ممتع مليء بالمواقف المضحكة.",
            image: "images/home-alone.jpg",
            trailer: "https://www.youtube.com/results?search_query=Home+Alone+official+trailer"
        },
        horror: {
            name: "The Conjuring",
            description: "فيلم رعب وغموض مليء بالإثارة.",
            image: "images/conjuring.jpg",
            trailer: "https://www.youtube.com/results?search_query=The+Conjuring+official+trailer"
        },
        drama: {
            name: "The Notebook",
            description: "قصة رومانسية مؤثرة عن الحب والذكريات.",
            image: "images/notebook.jpg",
            trailer: "https://www.youtube.com/results?search_query=The+Notebook+official+trailer"
        },
        mystery: {
            name: "Knives Out",
            description: "قصة تحقيق مليئة بالألغاز والمفاجآت.",
            image: "images/knives-out.jpg",
            trailer: "https://www.youtube.com/results?search_query=Knives+Out+official+trailer"
        },
        relax: {
            name: "The Intern",
            description: "فيلم لطيف ومريح لمشاهدة هادئة.",
            image: "images/intern.jpg",
            trailer: "https://www.youtube.com/results?search_query=The+Intern+official+trailer"
        }
    };

    const movie = movies[mood];

    document.getElementById("result").innerHTML = `
        <h2>✨ اقتراح سهرتك</h2>

        <img
            src="${movie.image}"
            alt="${movie.name}"
            class="result-poster"
            onerror="this.style.display='none'"
        >

        <h3>${movie.name}</h3>

        <p>${movie.description}</p>

        <a href="${movie.trailer}"
           target="_blank"
           class="btn">
           ▶ مشاهدة الإعلان
        </a>
    `;
}

