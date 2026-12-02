(function($) {
    // marquee js
    if (matchMedia('only screen and (max-width: 991px)').matches) {
        var $mwo = jQuery('.marquee_with_options');
        jQuery('.marquee').marquee();
        jQuery('.marquee_with_options').marquee({
            speed: 30,
            gap: 0,
            delayBeforeStart: 0,
            direction: 'left',
            startVisible: true,
            pauseOnHover: true
        });

        //pause and resume links
        jQuery('.pause').click(function(e) {
            e.preventDefault();
            $mwo.trigger('pause');
        });

        jQuery('.resume').click(function(e) {
            e.preventDefault();
            $mwo.trigger('resume');
        });

        //toggle
        jQuery('.toggle').hover(function(e) {
                $mwo.trigger('pause');
            }, function() {
                $mwo.trigger('resume');
            })
            .click(function(e) {
                e.preventDefault();
            })
    }
})(jQuery);

jQuery(window).scroll(function() {
    if (jQuery(window).scrollTop() >= 70) {
        // jQuery('.footer-sticky').addClass('is_stuck');
        // jQuery('.footer-sticky').removeClass('is_stuck2');
        // console.log('Hello')
    } else {
        // jQuery('.footer-sticky').removeClass('is_stuck');
        // jQuery('.footer-sticky').addClass('is_stuck2');
    }
});



(function($) {
    $('.helder_slider').owlCarousel({
        loop: true,
        nav: true,
        dots: true,
        items: 1,
        dotsEach: 2,
    })
    $('.partner_carousel').owlCarousel({
        loop: true,
        // margin: 10,
        nav: true,
        dots: true,
        items: 7,
        responsive: {
            0: {
                items: 1,
                dotsEach: 3
            },

            600: {
                items: 1,
                dotsEach: 3
            },
            800: {
                items: 1,
                dotsEach: 3
            },
            992: {
                items: 4,
            },
            1250: {
                items: 6
            }
        }
    })
    jQuery('.why_thuisborg_carousel').owlCarousel({
        loop: true,
        nav: true,
        margin: 0,
        stagePadding: 0,
        items: 2.5,
        dots: true,
        responsiveClass: true,
        responsive: {
            0: {
                items: 1,
                dotsEach: 3
            },
            992: {
                items: 2.5,
            },
        }
    });
})(jQuery);


// Toggle content area custom code
jQuery(".toggle_item_heading").click(function(e) {
    if (jQuery(this).parent('.toggle_item').hasClass('active')) {} else {
        jQuery(".toggle_item_heading").each(function() {
            if (jQuery(this).parent('.toggle_item').hasClass('active')) {
                jQuery(this).parent('.toggle_item').toggleClass('active');
                jQuery(this).next('.toggle_item_details').slideToggle('hide');
            }
        });
    }
    jQuery(this).parent('.toggle_item').toggleClass('active');
    jQuery(this).next('.toggle_item_details').slideToggle('slow');
    e.preventDefault();
});


// Banner form submit
let nextIndex = 0;
jQuery('.banner_form_button .submit_btn').click(function(e) {
    // e.preventDefault();
    nextIndex++;
    console.log(nextIndex)
    if (nextIndex == 1) {
        jQuery('.form_step_item1').removeClass('active');
        jQuery('.form_step_item1').addClass('done');
        jQuery('.form_step_item2').addClass('active');

        // banner form
        jQuery('.banner_form_item1').hide()
        jQuery('.banner_form_item2').show()

        // Button text
        jQuery('.submit_btn span').text('naar de laatste stap');
    }
    if (nextIndex == 2) {
        jQuery('.form_step_item2').removeClass('active');
        jQuery('.form_step_item2').addClass('done');
        jQuery('.form_step_item3').addClass('active');


        // banner form
        jQuery('.banner_form_item2').hide()
        jQuery('.banner_form_item3').show()

        // Button text
        jQuery('.submit_btn span').text('Dien uw aanvraag in! ');
        if (matchMedia('only screen and (max-width: 1350px)').matches) {
            jQuery('.banner_form_buttons').css("paddingTop", "24px")
        }

    }

    if (nextIndex == 3) {
        jQuery('.form_step_item3').removeClass('active');
        jQuery('.form_step_item3').addClass('done');
        jQuery('.form_step_item4').addClass('done');


        // banner form
        jQuery('.banner_form_item3').hide()
        jQuery('.banner_form_item4').show()


        // Banner form submit button
        jQuery('.banner_form_buttons').hide()
    }
})


jQuery.fn.isInViewport = function() {
    var elementTop = jQuery(this).offset().top;
    var elementBottom = elementTop + jQuery(this).outerHeight();

    var viewportTop = jQuery(window).scrollTop();
    var viewportBottom = viewportTop + jQuery(window).height();

    return elementBottom > viewportTop && elementTop < viewportBottom;
};

jQuery(window).on('resize scroll', function() {
    if (jQuery('.sticky-footer-view').length > 0) {
        if (jQuery('.sticky-footer-view').isInViewport()) {
            // jQuery('.banner_form_buttons').removeClass('is_stuck');
            jQuery('.header_btn').removeClass('header_btn_active')
            jQuery('.header_floating_btn_wrap').removeClass('active')
        } else {
            // jQuery('.banner_form_buttons').addClass('is_stuck');
            jQuery('.header_btn').addClass('header_btn_active')
            jQuery('.header_floating_btn_wrap').addClass('active')
        }
    }
});