(function () {
  'use strict';

  var names = [
    'Yaakov', 'John', 'Jen', 'Jason', 'Paul',
    'Frank', 'Larry', 'Paula', 'Laura', 'Jim'
  ];

  // ---------- Easier (loop) ----------
  for (var i = 0; i < names.length; i++) {
    var name = names[i];
    var firstLetter = name.charAt(0).toLowerCase();

    if (firstLetter === 'j') {
      // j or J -> say Good Bye
      byeSpeaker.speak(name);
    } else {
      // everyone else -> say Hello
      helloSpeaker.speak(name);
    }
  }

  // ---------- Harder (functional) ----------
  // Uncomment this block if you want the map/forEach version in addition
  /*
  var greetings = names.map(function (name) {
    var firstLetter = name.charAt(0).toLowerCase();
    return (firstLetter === 'j')
      ? byeSpeaker.speakSimple(name)
      : helloSpeaker.speakSimple(name);
  });

  greetings.forEach(function (greeting) {
    console.log(greeting);
  });
  */
})();
