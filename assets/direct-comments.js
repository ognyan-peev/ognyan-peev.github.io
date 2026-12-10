(() => {
const api='https://ognyan-books-reader.ognianpeev.workers.dev/v1/comments';
const form=document.getElementById('directForm'),status=document.getElementById('directStatus'),list=document.getElementById('directList');
function render(c){const article=document.createElement('article');article.style.cssText='padding:18px 0;border-bottom:1px solid #876f5b';const name=document.createElement('strong');name.textContent=c.name;const date=document.createElement('small');date.textContent=' '+new Date(c.createdAt).toLocaleString('bg-BG');const text=document.createElement('p');text.style.whiteSpace='pre-wrap';text.textContent=c.text;article.append(name,date,text);return article;}
async function load(){try{const r=await fetch(api,{cache:'no-store'});if(!r.ok)throw Error();const data=await r.json();list.replaceChildren(...data.comments.map(render));}catch(e){status.textContent='Мненията не се заредиха. Презареди страницата, за да опиташ отново.';}}
form.addEventListener('submit',async e=>{e.preventDefault();const button=form.querySelector('button');button.disabled=true;status.textContent='Публикуване…';try{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.elements.name.value,text:form.elements.text.value})});if(!r.ok)throw Error();const data=await r.json();list.prepend(render(data.comment));form.reset();status.textContent='Коментарът е публикуван.';}catch(e){status.textContent='Коментарът не беше публикуван. Текстът е запазен във формата — опитай отново.';}finally{button.disabled=false;}});
load();
})();
