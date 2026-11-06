"use strict";
console.log("動いた！");
const title = document.querySelector("#site-title");
if (title) {
    title.textContent = "1日24時間(JSから変更)";
}
const btn = document.querySelector('.submit-btn');
const message = document.querySelector('#form-message');
if (btn && message) {
    btn.addEventListener('click', () => {
        message.textContent = 'リアクションありがとうございます！';
    });
}
let count = 0;
const likeBtn = document.querySelector('#like-btn');
const likeCount = document.querySelector('#like-count');
if (likeBtn && likeCount) {
    likeBtn.addEventListener('click', () => {
        count++;
        likeCount.textContent = String(count);
        if (count === 9) {
            likeCount.textContent = 'あと一声！';
        }
        if (count === 10) {
            likeCount.textContent = '10いいね達成！ありがとうございます！';
        }
        if (count >= 50) {
            likeCount.textContent = '暇そうですね。。';
        }
        if (count === 100) {
            likeCount.textContent = '100いいね達成！ありがとうございます！';
        }
    });
}
const items = [
    { title: 'ゴッホ', category: '交友', description: 'オランダ出身の後期印象派の画家', id: 1 },
    { title: 'モネ', category: '交友', description: 'フランス印象派の中心的な画家', id: 2 },
];
const renderItems = (itemList) => {
    const container = document.querySelector('#item-list');
    if (!container)
        return;
    container.innerHTML = '';
    itemList.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
      <h3 class="item-title">${item.title}</h3>
      <p class="item-description">${item.description}</p>
    `;
        container.appendChild(card);
    });
};
renderItems(items);

const SUPABASE_URL = "https://tuwstvtlcrpootvvjeks.supabase.co";
const SUPABASE_KEY = "sb_publishable_E9ZLLg7ZIu9uO_TTV8Ky_w_6XUyGB8H";

async function loadItems() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/items?select=*`, {
    headers: {
      apikey: SUPABASE_KEY
    }
  });
  const data = await res.json();
  renderItmes(data);
}

loadItems();

function renderItems(items) {
  const list = document.getElementById("item-list");
  list.innerHTML = "";

  for (const item of items) {
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <h3>${item.title}</h3>
      <p class="category">${item.category}</p>
      <p>${item.description ?? ""}</p>
    `;
    list.appendChild(card);
  }
