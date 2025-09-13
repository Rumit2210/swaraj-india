/*
Name: 			Style Switcher Initializer
Written by: 	Okler Themes - (http://www.swarajindia)
Version: 		2.0
*/

if (typeof localStorage !== "undefined") {
	if (localStorage.getItem('swarajind-skin.css') !== null && !document.querySelector('html').hasAttribute('data-style-switcher-options')) {

		const css = localStorage.getItem('swarajind-skin.css'), head = document.head || document.getElementsByTagName('head')[0], style = document.createElement('style');

		style.type = 'text/css';
		if (style.styleSheet) {
		    style.styleSheet.cssText = css;
		} else {
		    style.appendChild(document.createTextNode(css));
		}

		head.appendChild(style);

	}

	if (localStorage.getItem('swarajind-layout') !== null && !document.querySelector('html').hasAttribute('data-style-switcher-options')) {

		if (localStorage.getItem('swarajind-layout') == 'boxed') {
			document.querySelector('html').className += ' '+'boxed';
		}

	}
}