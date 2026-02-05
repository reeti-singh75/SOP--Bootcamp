const magicInput = document.getElementById('magicInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todo-list');
const bgm = document.getElementById('magicBGM');
const createSFX = document.getElementById('createSound');
const deleteSFX = document.getElementById('deleteSound');
let container=document.createElement("div");
let isPlaying=false;

// document.body.addEventListener("click",()=>{
//   if(!isPlaying){
//     bgm.play();
//     isPlaying=true;
//   }else{
//     bgm.pause();
//     isPlaying=false;
//   }
// })

addBtn.addEventListener("click", () => {
  let taskText=magicInput.value; 

  if(taskText===""){
    alert("No ink, no magic. 🖋️✨");
    return;
  }

  let todoItem=document.createElement("li");
  todoItem.classList.add("todo-item");
   todoItem.textContent=taskText;
   let deleteBtn=document.createElement("span");
   deleteBtn.classList.add("delete-btn");
   deleteBtn.textContent="❌";

   deleteBtn.addEventListener("click",()=>{
  todoItem.remove();
});
   todoItem.appendChild(deleteBtn);
   todoList.appendChild(todoItem);


magicInput.value = "";
// bgm.play();


});







