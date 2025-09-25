import{a as f}from"./assets/vendor-CWxt7QI6.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(e){if(e.ep)return;e.ep=!0;const r=n(e);fetch(e.href,r)}})();const d="https://api.themoviedb.org/3",p="/trending/movie/week",g="345007f9ab440e5b86cef51be6397df1",a=document.querySelector(".js-movie-list"),m=document.querySelector(".js-guard");let c=1;const h={root:null,rootMargin:"300px",threshold:0},v=new IntersectionObserver(y,h);async function l(t=1){const{data:s}=await f(`${d}${p}`,{params:{api_key:g,page:t}});return s}function u(t){return t.map(({poster_path:s,release_date:n,original_title:o,vote_average:e})=>`
        <li class="movie-card">
            <img src="https://image.tmdb.org/t/p/w300${s}" alt="${o}"/>
            <div class="movie-info">
            <h2>${o}</h2>
            <p>Release Date: ${n}</p>
            <p>Vote Average: ${e}</p>
            </div>
        </li>
    `).join("")}l(c).then(t=>{console.log(t),a.insertAdjacentHTML("beforeend",u(t.results)),t.page<t.total_pages&&v.observe(m)}).catch(t=>{console.log(t)});function y(t,s){t.forEach(async n=>{if(n.isIntersecting){c+=1;try{const o=await l(c);a.insertAdjacentHTML("beforeend",u(o.results)),o.page>+o.total_pages&&s.unobserve(n.target)}catch(o){console.log(o)}}})}
//# sourceMappingURL=index.js.map
