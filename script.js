
//get elements
const buttons=document.querySelectorAll('.rate');
const submit=document.getElementById('submit-button');
const before=document.querySelector('.before-submition');
const after=document.querySelector('.after-submition');
const selectedspan=document.getElementById('selected-rating');
let selectedrating=0;

buttons.forEach(button => {
    button.addEventListener('click',function(){
selectedrating=parseInt(this.textContent);  });
});
submit.addEventListener('click',function(){
   if(selectedrating===0){return;
   } else{
    before.style.display='none';
    after.style.display='';
    selectedspan.textContent=selectedrating;
   }

});