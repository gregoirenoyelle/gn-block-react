/**
 * Auto table of contents block - toggle button functionality.
 * Handles collapsing/expanding the table of contents list.
 *
 * @package gn-block-react
 * @since 2.2.0
 */

document.addEventListener('DOMContentLoaded', () => {
    const ARROW_DOWN = String.fromCharCode(0xea04);
    const ARROW_UP = String.fromCharCode(0xea1f);
    const toggleButtons = document.querySelectorAll('.gn-sommaire-auto-toggle');

    toggleButtons.forEach((button) => {
        const icon = button.querySelector('.gn-sommaire-auto-toggle-icon');

        button.addEventListener('click', () => {
            const listId = button.getAttribute('aria-controls');
            const list = document.getElementById(listId);
            if (!list) return;

            const isExpanded = button.getAttribute('aria-expanded') === 'true';

            button.setAttribute('aria-expanded', String(!isExpanded));
            list.classList.toggle('is-collapsed', isExpanded);

            if (icon) {
                icon.textContent = isExpanded ? ARROW_DOWN : ARROW_UP;
            }
        });
    });
});
