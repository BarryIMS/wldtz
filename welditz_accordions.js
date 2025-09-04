
document.addEventListener("DOMContentLoaded", function() {
  // code...

var welditz_accordion_item = document.getElementsByClassName('welditz_accordion_item');

for (var i = 0; i < welditz_accordion_item.length; ++i) {
welditz_accordion_item[i].addEventListener("click", function(){
    this.classList.toggle('welditz_accord_closed');
});

}



});