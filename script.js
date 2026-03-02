const api_URL='https://quotes15.p.rapidapi.com/quotes/random/?language_code=en';

const quoteDisplay=document.querySelector('.quote');
const authorDisplay=document.querySelector('.author');
const newQuoteBtn=document.querySelector('.new-quote-btn');
const teewtBtn=document.querySelector('.teewt-btn');
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '2e2de22e78msh37e247fe4e03f48p15a721jsn9e23a4295106',
		'x-rapidapi-host': 'quotes15.p.rapidapi.com'
	}
};

async function getQuote(URL,options){
    const response=await fetch(URL,options);
    const quoteData=await response.json();
    const quote=quoteData.content;
    const authorName=quoteData.originator.name;
    quoteDisplay.innerHTML=quote;
    authorDisplay.innerHTML=authorName;
    console.log(quote,authorName,quoteData);
}

getQuote(api_URL,options);

newQuoteBtn.addEventListener('click',()=>{
    getQuote(api_URL,options);
});

function tweet(){
    window.open("https://api.whatsapp.com/send?text="+
        encodeURIComponent("Today Quote For You\n" + quoteDisplay.innerHTML + "\n--- by"+authorDisplay.innerHTML),"Tweet Window","width=600","height=300");
}

teewtBtn.addEventListener('click',tweet);

