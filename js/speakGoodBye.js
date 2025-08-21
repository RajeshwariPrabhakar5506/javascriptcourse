(function (window) {
  'use strict';

  var speakWord = 'Good Bye';

  var byeSpeaker = {
    speak: function (name) {
      console.log(speakWord + ' ' + name);
    },
    // Optional utility for the "harder" functional approach
    speakSimple: function (name) {
      return speakWord + ' ' + name;
    }
  };

  window.byeSpeaker = byeSpeaker;
})(window);
