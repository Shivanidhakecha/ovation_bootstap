
$(document).ready(function(){

  // ...................loader................

  setTimeout(function(){
    $('.bg-loader').slideUp();
  },2000);

  // ..................scroll to top................

  // $('.scroll_btn').hide()
  // $('..scroll_btn').click(function(){
  //   $('html,body').animate({screenTop:0},800)
  // })

    $("#banner_section").owlCarousel({
        items:1
    });
    var owl = $('#banner_section');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();

    $("#about_section").owlCarousel({
        items:1
    });
    var owl = $('#about_section');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();
 
    $("#about_text").owlCarousel({
        items:1
    });
    var owl = $('#about_text');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();


    $("#video").owlCarousel({
        items:1
    });
    var owl = $('#video');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();

    $("#portfolio_text").owlCarousel({
        items:1
    });
    var owl = $('#portfolio_text');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();

    $("#portfolio").owlCarousel({
        items:1
    });
    var owl = $('#portfolio');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();

    $("#text").owlCarousel({
        items:1
    });
    var owl = $('#text');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();

    $("#text1").owlCarousel({
        items:1
    });
    var owl = $('#text1');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();

    $("#product_title").owlCarousel({
        items:1
    });
    var owl = $('#product_title');
      owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
     })
    new WOW().init();

    $("#product").owlCarousel({
       items:1
    });
    var owl = $('#product');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();
        
      $("#product_text").owlCarousel({
            items:1
        });
        var owl = $('#product_text');
        owl.owlCarousel();
        owl.on('changed.owl.carousel', function(event) {
            new WOW().init();
        })
        new WOW().init();

        $("#product2").owlCarousel({
              items:1
          });
          var owl = $('#product2');
          owl.owlCarousel();
          owl.on('changed.owl.carousel', function(event) {
              new WOW().init();
          })
          new WOW().init();
          
        $("#product_text2").owlCarousel({
              items:1
          });
          var owl = $('#product_text2');
          owl.owlCarousel();
          owl.on('changed.owl.carousel', function(event) {
              new WOW().init();
          })
          new WOW().init();

          $("#product3").owlCarousel({
              items:1
          });
          var owl = $('#product3');
          owl.owlCarousel();
          owl.on('changed.owl.carousel', function(event) {
              new WOW().init();
          })
          new WOW().init();
        
      $("#product_text3").owlCarousel({
              items:1
          });
          var owl = $('#product_text3');
          owl.owlCarousel();
          owl.on('changed.owl.carousel', function(event) {
              new WOW().init();
          })
          new WOW().init();

        $("#product4").owlCarousel({
              items:1
          });
          var owl = $('#product4');
          owl.owlCarousel();
          owl.on('changed.owl.carousel', function(event) {
              new WOW().init();
          })
          new WOW().init();
          
        $("#product_text4").owlCarousel({
              items:1
          });
          var owl = $('#product_text4');
          owl.owlCarousel();
          owl.on('changed.owl.carousel', function(event) {
              new WOW().init();
          })
          new WOW().init();

    // $("#contact_title").owlCarousel({
    //   items:1
    // });
    // var owl = $('#contact_title');
    // owl.owlCarousel();
    // owl.on('changed.owl.carousel', function(event) {
    //   new WOW().init();
    // })
    // new WOW().init();

    $("#Testimonial_text").owlCarousel({
      items:1
    });
    var owl = $('#Testimonial_text');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
    })
    new WOW().init();
    
    $("#Testimonials").owlCarousel({
      items:3,
      autoplay:true,
      autoplayTimeout:5000,
      autoplaySpeed:1500,
      dots:false,
      margin:30,
      loop:true,
      responsive:{
        0:{
          items: 1
        },
        600:{
          items:2
        },
        768:{
          items:2
        },
        992:{
          items:2
        },
        1024:{
          items:2
        },
        1140:{
          items:3
        }
      }
  });
    
    // $("#portfolio_hover_text").owlCarousel({
    //     items:1
    // });
    // var owl = $('#portfolio_hover_text');
    // owl.owlCarousel();
    // owl.on('changed.owl.carousel', function(event) {
    //     new WOW().init();
    // })
    // new WOW().init();

    // $('.owl-carousel').owlCarousel({
    //     items:1
    // });
    // var owl = $('.owl-carousel');
    // owl.owlCarousel();
    // owl.on('changed.owl.carousel', function(event) {
    //     new WOW().init();
    // })
    // new WOW().init();

});

$(document).ready(function(){
    $("#social_section").owlCarousel({
       items:3
    });
    var owl = $('#social_section');
    owl.owlCarousel();
    owl.on('changed.owl.carousel', function(event) {
        new WOW().init();
    })
    new WOW().init();
});

// .......................about page........................

$(document).ready(function(){
  $("#about_image").owlCarousel({
     items:1
  });
  var owl = $('#about_image');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

$(document).ready(function(){
  $("#about_sec").owlCarousel({
     items:1
  });
  var owl = $('#about_sec');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

$(document).ready(function(){
  $("#title_text").owlCarousel({
     items:1
  });
  var owl = $('#title_text');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

$(document).ready(function(){
  $("#member_section").owlCarousel({
     items:3
  });
  var owl = $('#member_section');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

$(document).ready(function(){
  $("#member_section1").owlCarousel({
     items:3
  });
  var owl = $('#member_section1');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

$(document).ready(function(){
  $("#member_section2").owlCarousel({
     items:3,
     responsive:{
      0:{ items:1 },
      768:{ items:2 },
      992:{ items:3 }}
  });
  var owl = $('#member_section2');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

// .......................portfolio detail........................

$(document).ready(function(){
  $("#port_page_img").owlCarousel({
     items:3,
     responsive:{
      0:{ items:1 },
      768:{ items:2 },
      992:{ items:3 }}
  });
  var owl = $('#port_page_img');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

$(document).ready(function(){
  $("#port_page_detail").owlCarousel({
     items:3,
     responsive:{
      0:{ items:1 },
      768:{ items:2 },
      992:{ items:3 }}
  });
  var owl = $('#port_page_detail');
  owl.owlCarousel();
  owl.on('changed.owl.carousel', function(event) {
      new WOW().init();
  })
  new WOW().init();
});

// $(document).ready(function(){
//     $("#Testimonials").owlCarousel({
//         items:3,
//         margin:30,
//         loop:true,
//         //center:true,
//         //nav:true,
//         dots:true,
//         autoplay:true,
//         autoplayTimeout:5000,
//         autoplaySpeed:1500,
//         animateIn:'animate_fadeIn'
//     }); 
// });

// $(document).ready(function(){
//     $("#slider").owlCarousel({
//         items:2,
//         loop: true,
//         autoplay:true,
//         autoplaySpeed:3000
//     });
// });


// ..........................counter ...........................

var a = 0;
$(window).scroll(function() {

  var oTop = $('#counter').offset().top - window.innerHeight;
  if (a == 0 && $(window).scrollTop() > oTop) {
    $('.counter-value').each(function() {
      var $this = $(this),
        countTo = $this.attr('data-count');
      $({
        countNum: $this.text()
      }).animate({
          countNum: countTo
        },

        {

          duration: 2000,
          easing: 'swing',
          step: function() {
            $this.text(Math.floor(this.countNum));
          },
          complete: function() {
            $this.text(this.countNum);
            //alert('finished');
          }

        });
    });
    a = 1;
  }

});

$(document).ready(function(){

  // .......................case studies page.....................

  // init Isotope
  var $grid = $('.grid').isotope({
    // options
  });
  // filter items on button click
  $('.filter-button-group').on( 'click', 'button', function() {
    var filterValue = $(this).attr('data-filter');
    $grid.isotope({ filter: filterValue });
  });

})


// .....................fixed header....................

window.addEventListener("scroll", function(){
  const header = this.document.querySelector(".bottom_header");
  if(window.scrollY > 550){
    header.classList.add("fixed-header");
  } else {
    header.classList.remove("fixed-header");
  }
})

