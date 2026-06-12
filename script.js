let books =
JSON.parse(localStorage.getItem("books")) || [

{
title:"JavaScript Guide",
author:"John Smith",
category:"Technology",
borrowed:false
},

{
title:"History Of India",
author:"R. Sharma",
category:"History",
borrowed:false
}

];

let history =
JSON.parse(localStorage.getItem("history")) || [];

function saveData(){

localStorage.setItem(
"books",
JSON.stringify(books)
);

localStorage.setItem(
"history",
JSON.stringify(history)
);

}

function addBook(){

let title =
document.getElementById("title").value;

let author =
document.getElementById("author").value;

let category =
document.getElementById("category").value;

if(title === "" || author === ""){
alert("Please fill all fields");
return;
}

books.push({
title,
author,
category,
borrowed:false
});

saveData();

document.getElementById("title").value = "";
document.getElementById("author").value = "";

displayBooks();
}

function borrowBook(index){

books[index].borrowed = true;

history.push(
`Borrowed "${books[index].title}" on ${new Date().toLocaleString()}`
);

saveData();

displayBooks();
displayHistory();
}

function returnBook(index){

books[index].borrowed = false;

history.push(
`Returned "${books[index].title}" on ${new Date().toLocaleString()}`
);

saveData();

displayBooks();
displayHistory();
}

function displayBooks(){

let grid =
document.getElementById("bookGrid");

grid.innerHTML = "";

let search =
document.getElementById("search")
.value.toLowerCase();

let category =
document.getElementById("filterCategory").value;

books.forEach((book,index)=>{

let matchSearch =
book.title.toLowerCase().includes(search)
||
book.author.toLowerCase().includes(search);

let matchCategory =
category === "All"
||
book.category === category;

if(matchSearch && matchCategory){

grid.innerHTML += `

<div class="book-card">

<h3>${book.title}</h3>

<p><strong>Author:</strong> ${book.author}</p>

<div class="category">
${book.category}
</div>

<p class="${book.borrowed ? 'borrowed' : 'available'}">
${book.borrowed ? 'Borrowed' : 'Available'}
</p>

${book.borrowed ?

`<button class="return-btn"
onclick="returnBook(${index})">
Return Book
</button>`

:

`<button class="borrow-btn"
onclick="borrowBook(${index})">
Borrow Book
</button>`

}

</div>

`;

}

});

}

function displayHistory(){

let list =
document.getElementById("historyList");

list.innerHTML = "";

history.slice().reverse().forEach(item=>{

list.innerHTML += `

<div class="history-item">
${item}
</div>

`;

});

}

displayBooks();
displayHistory();