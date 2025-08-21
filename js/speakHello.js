(function (window) {
  'use strict';

  var speakWord = 'Hello';

  var helloSpeaker = {
    speak: function (name) {
      console.log(speakWord + ' ' + name);
    },
    // Optional utility for the "harder" functional approach
    speakSimple: function (name) {
      return speakWord + ' ' + name;
    }
  };

  window.helloSpeaker = helloSpeaker;
})(window);
