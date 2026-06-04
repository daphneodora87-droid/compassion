$(".hamburger").click(function(){

    $(this).toggleClass("active");
    $(".menu_wrap").toggleClass("active");

    if(!$(this).hasClass("active")){

        $(".menu_wrap").removeClass("sub_open");
        $(".top_menu > li").removeClass("active");

    }

});


$(".top_menu > li > a").click(function(e){

    e.preventDefault();

    $(".menu_wrap").addClass("sub_open");

    $(".top_menu > li").removeClass("active");

    $(this).parent().addClass("active");

});