import{a as w,S as v,i as n}from"./assets/vendor-DcHCnVjq.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))u(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&u(d)}).observe(document,{childList:!0,subtree:!0});function o(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function u(t){if(t.ep)return;t.ep=!0;const s=o(t);fetch(t.href,s)}})();const S={key:"55964404-2a93521496c9cce28db3b5c43",q:"",image_type:"photo",orientation:"horizontal",safesearch:!0};async function m(r,e){const o={...S,per_page:15,page:e};return o.q=r,(await w.get("https://pixabay.com/api/",{params:o})).data}const f=document.querySelector(".gallery"),h=document.querySelector(".loader"),q=new v(".gallery a",{captionsData:"alt",captionDelay:250});function y(r){const e=r.map(o=>`<li class="gallery-item">
        <a href="${o.largeImageURL}">
            <img src="${o.webformatURL}" alt="${o.tags}"/>
            <div class="info">
                <p class="info-item">
                    <b>Likes</b>
                    <span>${o.likes}</span>
                </p>
                <p class="info-item">
                    <b>Views</b>
                    <span>${o.views}</span>
                </p>
                <p class="info-item">
                    <b>Comments</b>
                    <span>${o.comments}</span>
                </p>
                <p class="info-item">
                    <b>Downloads</b>
                    <span>${o.downloads}</span>
                </p>
            </div>
        </a>
    </li>`).join("");f.insertAdjacentHTML("beforeend",e),q.refresh()}function B(){f.innerHTML=""}function g(){h.classList.remove("is-hidden")}function i(){h.classList.add("is-hidden")}function b(){document.querySelector(".btn-load-more").classList.remove("is-hidden")}function c(){document.querySelector(".btn-load-more").classList.add("is-hidden")}let a,l="";const L=15,p=document.querySelector(".form"),M=document.querySelector('input[name="search-text"]'),R=document.querySelector(".btn-load-more");i();c();p.addEventListener("submit",async r=>{if(r.preventDefault(),l=M.value.trim(),a=1,l===""){n.error({message:"Please enter a search query!",position:"topRight"});return}B(),c(),g();try{const e=await m(l,a);if(i(),e.hits.length===0){n.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}y(e.hits),e.totalHits>L*a?b():(c(),n.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})),p.reset()}catch(e){i(),n.error({message:"Something went wrong. Please try again later!",position:"topRight"}),console.error(e)}});R.addEventListener("click",async()=>{a+=1,g(),c();try{const r=await m(l,a);i(),y(r.hits),r.totalHits>a*L?b():(c(),n.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}));const e=document.querySelector(".gallery-item");if(e){const o=e.getBoundingClientRect();window.scrollBy({top:o.height*2,behavior:"smooth"})}}catch(r){i(),n.error({message:"Something went wrong while loading more images.",position:"topRight"}),console.error(r)}});
//# sourceMappingURL=index.js.map
