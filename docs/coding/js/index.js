$(function(){

    $('.slider').slick({
        autoplay: true,
        fade: true,
        arrows: false,
        pauseOnHover: false,
        pauseOnFocus: false,
        autoplaySpeed: 4000,
        speed:2000
    });

    $(".question").click(function(){

        $(".answer").not($(this).next()).slideUp(300);
        $(".question").not(this).find(".plus").text("+");

        $(this).next().slideToggle(300, () => {

            if($(this).next().is(":visible")){
                $(this).find(".plus").text("-");
            }else{  
                $(this).find(".plus").text("+");
            } 
        });

    });

    $(".hamburger").on("click", function(){
        $("nav").toggleClass("active");
    });
    $("nav a").on("click", function(){
        $("nav").removeClass("active");
    });

    $(window).on("scroll", function(){
        $(".menu-box").each(function(index){

            let position = $(this).offset().top;
            let scroll = $(window).scrollTop();
            let windowHeight = $(window).height();

            if(scroll > position - windowHeight + 100){
                
                let item = $(this);

                setTimeout(function(){
                    item.addClass("show");
                },index * 200);
            }

        });
    });

    $(window).on("scroll", function(){
        $(".fade-up").each(function(){

            let position = $(this).offset().top;
            let scroll = $(window).scrollTop();
            let windowHeight = $(window).height();

            if(scroll > position - windowHeight + 100){
                $(this).addClass("show");
            }
        });
    });

    $(window).on("scroll", function(){
        $(".plan-card").each(function(index){

            let position = $(this).offset().top;
            let scroll = $(window).scrollTop();
            let windowHeight = $(window).height();

            if(scroll > position - windowHeight + 100){
                
                let item = $(this);

                setTimeout(function(){
                    item.addClass("show");
                },index * 200);
            }

        });
    });

    $(window).on("scroll", function(){
        $(".flow-card").each(function(index){

            let position = $(this).offset().top;
            let scroll = $(window).scrollTop();
            let windowHeight = $(window).height();

            if(scroll > position - windowHeight + 100){
                
                let item = $(this);

                setTimeout(function(){
                    item.addClass("show");
                },index * 200);
            }

        });
    });

    // $(window).scroll(function(){

    //     if($(this).scrollTop() > 200){
    //         $(".to-top").fadeIn();
    //     }else{
    //         $(".to-top")fadeOut();
    //     }
    // });

    //$("html,body").animate({
    //    scrollTop: 0
    //}, 500);

    //  $(".to-top a").on('click', function () {                 
    //     $("html,body").animate({ scrollTop: 0 }, 500);    
    //     return false;
    // });

    

});
