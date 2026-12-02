if (matchMedia('only screen and (max-width: 991px)').matches) {
    $('.stp_check_field:radio').on('change', function() {

        var nextQuestion = $(this).closest('.filter_widget_box').next();

        if (nextQuestion.length !== 0) {
            $('html, body').animate({
                scrollTop: nextQuestion.offset().top - (jQuery('.header_area').height())
            }, 1000);
        }
    })
}

console.log(jQuery('.vs_tables .show_more_text a'));