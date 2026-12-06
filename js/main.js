/* =================================
------------------------------------
	EndGam - Gaming Magazine Template
	Version: 1.0
 ------------------------------------
 ====================================*/


'use strict';



(function($) {
	/*------------------
		Navigation
	--------------------*/
	// Ortak menü: site-navigation.js


	/*------------------
		Background Set
	--------------------*/
	$('.set-bg').each(function() {
		var bg = $(this).data('setbg');
		$(this).css('background-image', 'url(' + bg + ')');
	});



	/*------------------
		Hero Slider
	--------------------*/
	$('.hero-slider').owlCarousel({
		loop: true,
		nav: true,
		dots: true,
		navText: ['<span aria-hidden="true">‹</span>', '<span aria-hidden="true">›</span>'],
		mouseDrag: true,
		animateOut: 'fadeOut',
		animateIn: 'fadeIn',
		items: 1,
		autoplay: true,
		autoplayHoverPause: true,
		autoplayTimeout: 5000,
	});

	$('.hero-slider .owl-prev').attr('aria-label', 'Önceki oyun');
	$('.hero-slider .owl-next').attr('aria-label', 'Sonraki oyun');
	var dot = $('.hero-slider .owl-dot');
	dot.each(function() {
		var index = $(this).index() + 1;
		$(this).attr('aria-label', index + '. oyunu göster');
		if(index < 10){
			$(this).html('0').append(index + '.');
		}else{
			$(this).html(index + '.');
		}
	});



})(jQuery);
