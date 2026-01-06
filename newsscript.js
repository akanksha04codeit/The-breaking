const API_KEY = "0627eaae00b540389433b0d2dff1331f";
const url = "https://newsapi.org/v2/everything?q=";

window.addEventListener('load', () => fetchNews("Cryptocurrency"));

async function fetchNews (query){
    const res = await fetch(`${url}${query}&apiKey=${API_KEY}`);
    const data = await res.json();
    bindData(data.articles);
}

function bindData(articles){
    const cardContainer = document.getElementById('card-container');
    const newsCardTemplet = document.getElementById('temp-news-card');

    cardContainer.innerHTML = '';

    articles.forEach(articles =>{
        if(!articles.urlToImage) return;
        const cardClone = newsCardTemplet.content.cloneNode(true);
        fillDataInCard(cardClone, articles);
        cardContainer.appendChild(cardClone);
    });
}

function fillDataInCard(cardClone, articles){
    const newsImg = cardClone.querySelector('#news-image');
    const newsTitle = cardClone.querySelector('#news-title');
    const newsSource = cardClone.querySelector('#news-source');
    const newsDesc = cardClone.querySelector('#news-desc');

    newsImg.src = articles.urlToImage;
    newsTitle.innerHTML = articles.title;
    newsDesc.innerHTML = articles.description;

    const date = new Date(articles.publishedAt).toLocaleString("en-US",{
        timezone: "Asia/Jakarta"
    });

    newsSource.innerHTML = `${articles.source.name} . ${date}`;

    cardClone.firstElementChild.addEventListener('click', () => {
        window.open(articles.url, "_blank");
    })
}