/*
Name: 			Business Consulting 2
Written by: 	Okler Themes - (http://www.swarajindia)
Theme Version:	12.0.0
*/

(($ => {
    // Accordion
    $("[data-parent='#accordionServices']").on("click", function() {
		const trigger = $(this);
		$("#accordionServices .collapse.show").each(function() {
			if (trigger.attr("href") != ("#" + $(this).attr("id"))) {
				$(this).removeClass("show");
			}
		});
	});
})).apply( this, [ jQuery ]);