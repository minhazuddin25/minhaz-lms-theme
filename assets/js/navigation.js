/**
 * Accessible mobile navigation.
 */
( function() {
        const toggle = document.querySelector( '.minhaz-lms-menu-toggle' );
        const navigation = document.querySelector( '.minhaz-lms-primary-menu' );

        if ( ! toggle || ! navigation ) {
                return;
        }

        const getFocusableElements = function() {
                return Array.from(
                        navigation.querySelectorAll(
                                'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                        )
                ).filter( function( element ) {
                        return element.offsetParent !== null;
                } );
        };

        const closeMenu = function( returnFocus ) {
                toggle.setAttribute( 'aria-expanded', 'false' );
                navigation.classList.remove( 'is-open' );
                document.body.classList.remove( 'menu-open' );

                if ( returnFocus ) {
                        toggle.focus();
                }
        };

        const openMenu = function() {
                toggle.setAttribute( 'aria-expanded', 'true' );
                navigation.classList.add( 'is-open' );
                document.body.classList.add( 'menu-open' );

                const focusableElements = getFocusableElements();

                if ( focusableElements.length ) {
                        focusableElements[0].focus();
                }
        };

        toggle.addEventListener( 'click', function() {
                const isExpanded = 'true' === toggle.getAttribute( 'aria-expanded' );

                if ( isExpanded ) {
                        closeMenu( true );
                        return;
                }

                openMenu();
        } );

        document.addEventListener( 'keydown', function( event ) {
                const isExpanded = 'true' === toggle.getAttribute( 'aria-expanded' );

                if ( ! isExpanded ) {
                        return;
                }

                if ( 'Escape' === event.key ) {
                        event.preventDefault();
                        closeMenu( true );
                        return;
                }

                if ( 'Tab' !== event.key ) {
                        return;
                }

                const focusableElements = getFocusableElements();

                if ( ! focusableElements.length ) {
                        event.preventDefault();
                        toggle.focus();
                        return;
                }

                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                const activeElement = document.activeElement;

                /*
                 * Keep keyboard focus inside the mobile navigation.
                 * The menu toggle acts as the close/focus-return control.
                 */
                if ( activeElement === toggle && event.shiftKey ) {
                        event.preventDefault();
                        lastElement.focus();
                        return;
                }

                if ( activeElement === toggle && ! event.shiftKey ) {
                        event.preventDefault();
                        firstElement.focus();
                        return;
                }

                if ( activeElement === firstElement && event.shiftKey ) {
                        event.preventDefault();
                        toggle.focus();
                        return;
                }

                if ( activeElement === lastElement && ! event.shiftKey ) {
                        event.preventDefault();
                        toggle.focus();
                }
        } );

        document.addEventListener( 'click', function( event ) {
                if ( ! navigation.contains( event.target ) && ! toggle.contains( event.target ) ) {
                        closeMenu( false );
                }
        } );

        navigation.addEventListener( 'click', function( event ) {
                if ( event.target.closest( 'a' ) ) {
                        closeMenu( false );
                }
        } );

        window.addEventListener( 'resize', function() {
                if ( window.innerWidth >= 768 ) {
                        closeMenu( false );
                }
        } );
}() );
