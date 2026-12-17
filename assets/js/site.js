// MiloSec Consulting: mobile navigation and footer year. Everything else works without JavaScript.
(function () {
	'use strict';

	var year = document.getElementById('year');
	if (year) {
		year.textContent = String(new Date().getFullYear());
	}

	var toggle = document.querySelector('.menu-toggle');
	var nav = document.getElementById('site-nav');
	if (!toggle || !nav) {
		return;
	}

	var mobile = window.matchMedia('(max-width: 760px)');

	function setOpen(open) {
		toggle.setAttribute('aria-expanded', String(open));
		toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
		nav.classList.toggle('is-open', open);
	}

	toggle.addEventListener('click', function () {
		setOpen(toggle.getAttribute('aria-expanded') !== 'true');
	});

	nav.addEventListener('click', function (event) {
		if (event.target.closest('a')) {
			setOpen(false);
		}
	});

	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
			setOpen(false);
			toggle.focus();
		}
	});

	document.addEventListener('click', function (event) {
		if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
			setOpen(false);
		}
	});

	var onChange = function () {
		if (!mobile.matches) {
			setOpen(false);
		}
	};
	if (mobile.addEventListener) {
		mobile.addEventListener('change', onChange);
	} else {
		mobile.addListener(onChange);
	}

	document.documentElement.classList.add('js');
})();
