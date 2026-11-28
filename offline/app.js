/* Sen Business Studio — small vanilla enhancements.
   The page itself is semantic HTML; this script only adds the mobile menu
   behaviour and client-side form validation. No network requests are made. */

(function () {
  'use strict';

  function setupMobileMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var menu = document.getElementById('mobile-navigation');

    if (!toggle || !menu) {
      return;
    }

    var firstLink = menu.querySelector('a');

    function setMenuState(isOpen, returnFocusToToggle) {
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      menu.hidden = !isOpen;

      if (isOpen && firstLink) {
        firstLink.focus();
      }

      if (!isOpen && returnFocusToToggle) {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!isOpen, false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setMenuState(false, true);
      }
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false, false);
      });
    });

    var desktopViewport = window.matchMedia('(min-width: 769px)');
    desktopViewport.addEventListener('change', function (event) {
      if (event.matches) {
        setMenuState(false, false);
      }
    });
  }

  function setupRegistrationForm() {
    var form = document.getElementById('discovery-form');
    var successMessage = document.getElementById('form-success');

    if (!form || !successMessage) {
      return;
    }

    var fields = [
      {
        element: document.getElementById('fullName'),
        error: document.getElementById('fullName-error'),
        validate: function () {
          var name = this.element.value.trim();
          if (name.length < 2 || name.length > 80) {
            return 'Enter a name between 2 and 80 characters.';
          }
          return '';
        },
      },
      {
        element: document.getElementById('workEmail'),
        error: document.getElementById('workEmail-error'),
        validate: function () {
          var email = this.element.value.trim();
          if (!email) {
            return 'Enter your work email.';
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            return 'Enter a valid email address.';
          }
          return '';
        },
      },
      {
        element: document.getElementById('businessFocus'),
        error: document.getElementById('businessFocus-error'),
        validate: function () {
          var validOptions = ['Strategy', 'Operations', 'Growth planning', 'Other'];
          if (validOptions.indexOf(this.element.value) === -1) {
            return 'Select a business focus.';
          }
          return '';
        },
      },
      {
        element: document.getElementById('consent'),
        error: document.getElementById('consent-error'),
        validate: function () {
          if (!this.element.checked) {
            return 'Please agree to be contacted about your request.';
          }
          return '';
        },
      },
    ];

    function showError(field, message) {
      field.error.textContent = message;
      field.error.hidden = false;
      field.element.setAttribute('aria-invalid', 'true');
    }

    function clearError(field) {
      field.error.textContent = '';
      field.error.hidden = true;
      field.element.setAttribute('aria-invalid', 'false');
    }

    fields.forEach(function (field) {
      var eventName = field.element.type === 'checkbox' || field.element.tagName === 'SELECT'
        ? 'change'
        : 'input';

      field.element.addEventListener(eventName, function () {
        clearError(field);
        successMessage.hidden = true;
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalidField = null;

      fields.forEach(function (field) {
        var message = field.validate();
        if (message) {
          showError(field, message);
          if (!firstInvalidField) {
            firstInvalidField = field.element;
          }
        } else {
          clearError(field);
        }
      });

      if (firstInvalidField) {
        successMessage.hidden = true;
        firstInvalidField.focus();
        return;
      }

      form.reset();
      fields.forEach(clearError);
      successMessage.hidden = false;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupMobileMenu();
    setupRegistrationForm();
  });
})();
