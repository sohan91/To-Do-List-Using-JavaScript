
const input = document.querySelector('.add-item');
const btn = document.querySelector('.add-btn');
const list = document.querySelector('ul');
const clearAll = document.querySelector('.btn-clear');

input.addEventListener('input', (e) => {
  console.log("Typing:", e.target.value);
});

btn.addEventListener('click', () => {
  const value = input.value.trim();
  if (value === "") return;
  const placeholder = document.querySelector('li.no-details');
  if (placeholder) placeholder.remove();
  const div = document.createElement('div');
  div.className = 'items';

  const span = document.createElement('span');
  span.innerText = value;

  const img = document.createElement('img');
  img.src = 'https://tse1.mm.bing.net/th/id/OIP.Ge82Gb6Hh9lwRilppr4eHAHaHa?pid=Api&P=0&h=180';
   img.className='wrong';
  div.appendChild(span);
  div.appendChild(img);
  list.appendChild(div);

  console.log("Added:", value);
  input.value = '';
});
list.addEventListener('click', (e) => {
  if (e.target.tagName === 'IMG') {
    const div = e.target.closest('.items');
    const itemText = div.querySelector('span').innerText;
    alert(`Removed: ${itemText}`);
    div.remove();
  }
   if (list.children.length === 0) {
    alert('All items are Deleted');

    const img = document.createElement('img');
    img.src = 'https://tse1.mm.bing.net/th/id/OIP.jepHMggv1x20NS6qu7pasAHaE8?pid=Api&P=0&h=180';
    img.className = 'no-details';
    img.style.width = '180px';
    img.style.height = '170px';
     img.style.borderRadius = '50%';
     img.style.top = '0px'
    img.style.paddingBottom='20px';
    const li = document.createElement('li');
    li.className = 'no-details';
    li.appendChild(img);
    list.appendChild(li);
  }
});
clearAll.addEventListener('click',
   () => {
  list.innerHTML = "";
  console.log("All items cleared!");
  if (list.children.length === 0) {
    alert('All items are Deleted');

    const img = document.createElement('img');
    img.src = 'https://tse1.mm.bing.net/th/id/OIP.jepHMggv1x20NS6qu7pasAHaE8?pid=Api&P=0&h=180';
    img.className = 'no-details';
    img.style.width = '180px';
    img.style.height = '170px';
    img.style.borderRadius = '50%';
    img.style.position = 'relative';
    img.style.top = '20px';

    const li = document.createElement('li');
    li.className = 'no-details';
    li.appendChild(img);
    list.appendChild(li);
  }
});