( function () {
	var toggle = document.querySelector( '.menu-toggle' );
	var nav = document.querySelector( '.main-navigation' );

	if ( ! toggle || ! nav ) return;

	var CLOSE_ANIMATION_MS = 320; // must be at least the CSS lpd-menu-out duration (0.3s)
	var closeTimer = null;

	// The page scrolls on <html> (it has overflow-x: hidden), so locking only
	// <body> let the page move behind the open menu. Lock both.
	function setLocked( on ) {
		document.documentElement.classList.toggle( 'lpd-menu-open', on );
		document.body.classList.toggle( 'lpd-menu-open', on );
	}

	function openMenu() {
		clearTimeout( closeTimer );
		nav.classList.remove( 'is-closing' );
		nav.classList.add( 'is-open' );
		toggle.setAttribute( 'aria-expanded', 'true' );
		setLocked( true );
	}

	function closeMenu() {
		if ( ! nav.classList.contains( 'is-open' ) ) return;
		clearTimeout( closeTimer );
		nav.classList.remove( 'is-open' );
		nav.classList.add( 'is-closing' );
		toggle.setAttribute( 'aria-expanded', 'false' );
		setLocked( false );
		closeTimer = setTimeout( function () {
			nav.classList.remove( 'is-closing' );
		}, CLOSE_ANIMATION_MS );
	}

	toggle.addEventListener( 'click', function () {
		if ( nav.classList.contains( 'is-open' ) ) {
			closeMenu();
		} else {
			openMenu();
		}
	} );

	// Close the mobile menu if a nav link is tapped
	nav.addEventListener( 'click', function ( e ) {
		if ( e.target.tagName === 'A' ) {
			closeMenu();
		}
	} );

	// Widening past the menu-button breakpoint (rotating a tablet, resizing a
	// window) closes the menu at once, so it cannot reappear later or leave the
	// page locked.
	var desktop = window.matchMedia( '(min-width: 1101px)' );
	var onBreakpoint = function () {
		if ( ! desktop.matches ) return;
		clearTimeout( closeTimer );
		nav.classList.remove( 'is-open', 'is-closing' );
		toggle.setAttribute( 'aria-expanded', 'false' );
		setLocked( false );
	};
	if ( desktop.addEventListener ) desktop.addEventListener( 'change', onBreakpoint );
	else if ( desktop.addListener ) desktop.addListener( onBreakpoint ); // Safari before 14

	// Close on Escape for keyboard users
	document.addEventListener( 'keydown', function ( e ) {
		if ( e.key === 'Escape' && nav.classList.contains( 'is-open' ) ) {
			closeMenu();
			toggle.focus();
		}
	} );
} )();
