document.addEventListener("DOMContentLoaded", function() {
  // code...
var slidercontents = '';
var projectcontent = '';
const holds_slider = document.getElementById('holds_slider');
const welditz_project_popover = document.getElementById('welditz_project_popover');
const welditz_holds_project_content = document.getElementById('welditz_holds_project_content');
const overhider = document.getElementById('overhider');
const blur_allstuff = document.getElementById('blur_allstuff');
const welditz_closes_popover = document.getElementById('welditz_closes_popover');


        var getAllContentOnClick = function(takesinitem){
        slidercontents = '';
        var nameofclickeditem = takesinitem.getAttribute('data_clickname');
        var hiddencont = takesinitem.querySelector('.welditz_hidden_content_holder');
        var multipleimagesdiv = hiddencont.querySelector('.welditz_hidden__multiple_images');
        var titleofclickeditem = hiddencont.querySelector('.welditz_hidden__title');
        var multipleimages = multipleimagesdiv.querySelector('.w-dyn-items');
        var images = multipleimages.querySelectorAll('img');


        var welditz_hiddenmainimage = hiddencont.querySelector('.welditz_hidden__main_image');


        var hiddencontent = takesinitem.querySelector('.welditz_hidden__content');
        projectcontent += `<h2>`+titleofclickeditem.innerHTML+`</h2><hr>`;
        projectcontent += hiddencontent.innerHTML;

        if(images.length>0){
        //build sliders
        slidercontents += `<div class="holds_top_slider">`;
        slidercontents +=`<div class="swiper swiperBig" id="swiped--`+nameofclickeditem+`"><div class="swiper-wrapper">`;

        for (var i = 0; i < images.length; i++) {
        slidercontents +=`<div class="swiper-slide"><img src="`+images[i].src+`"></div>`;
        }

        slidercontents += `</div></div>`;
        //thumbslider
        slidercontents += `<div class="custom-nav-prev"><img src="https://cdn.prod.website-files.com/67b338bc53859433ab3e98e1/6859297cff961a221ceff16b_new_green_arrow_slider_left.svg"></div><div class="custom-nav-next"><img src="https://cdn.prod.website-files.com/67b338bc53859433ab3e98e1/6859297b12201d87ec772ccd_new_green_arrow_slider_right.svg"></div>`;
        slidercontents += `</div>`;
        slidercontents += `<div thumbsSlider="" class="swiper swiperSmall" id="swipedthumb--`+nameofclickeditem+`"><div class="swiper-wrapper">`;

        for (var i = 0; i < images.length; i++) {
        slidercontents +=`<div class="swiper-slide"><img src="`+images[i].src+`"></div>`;
        }

        slidercontents += `</div>`

        slidercontents += `</div></div>`
        holds_slider.innerHTML = slidercontents;
        welditz_holds_project_content.innerHTML = projectcontent;
        //end build slider
        } else{
        slidercontents += `<div class="welditz_hiddenmainimage"><img src="`+welditz_hiddenmainimage.src+`"></div>`
        holds_slider.innerHTML = slidercontents;
        welditz_holds_project_content.innerHTML = projectcontent;
        console.log(welditz_hiddenmainimage.src);
        }



        // console.log(nameofclickeditem);
        setTimeout(function(){ useSwiperProjects(nameofclickeditem); }, 300);
        blur_allstuff.classList.remove('hidden')
        welditz_project_popover.classList.remove('hidepopover');
        };


var welditz_project_item_clickable = document.getElementsByClassName('welditz_project_item_clickable');

for (var i = 0; i < welditz_project_item_clickable.length; ++i) {
    
      welditz_project_item_clickable[i].addEventListener("click", function(){
        getAllContentOnClick(this);
      });
    
}




var useSwiperProjects = function(tookin){
let nameofslider = '#swiped--'+tookin;
let nameofthumbslider = '#swipedthumb--'+tookin;

  var swiper = new Swiper(nameofthumbslider, {
      spaceBetween: 10,
      slidesPerView: 5,
      freeMode: true,
      watchSlidesProgress: true,
    });
    var swiper2 = new Swiper(nameofslider, {
      spaceBetween: 10,
      navigation: {
        nextEl: ".custom-nav-next",
        prevEl: ".custom-nav-prev",
      },
      thumbs: {
        swiper: swiper,
      },
    });




    welditz_closes_popover.addEventListener("click", function(){
    blur_allstuff.classList.add('hidden')
welditz_project_popover.classList.add('hidepopover');
slidercontents = '';
projectcontent = '';
    });



};


console.log('snippet: running');



function truncateText(){
      const maxChars = 85; 
    const elements = document.querySelectorAll('.truncated-text');

    elements.forEach(el => {
      const fullText = el.innerText;
      if (fullText.length > maxChars) {
        const truncated = fullText.substring(0, maxChars).trim();
        const moreLink = document.createElement("span");
        moreLink.textContent = " ...more";
        moreLink.style.color = "#007BFF"; 
        moreLink.style.cursor = "pointer";

        el.innerHTML = truncated;
        el.appendChild(moreLink);

        moreLink.addEventListener("click", () => {
          el.innerText = fullText;
        });
      }
    });
}


truncateText();


});