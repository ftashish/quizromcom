let questions = [
  {
    numb: 1,
    question: "In '10 Things I Hate About You', what is the name of the poem Kat reads at the end?",
    answer: "10 Things I Hate About You",
    options: ["My Hateful Love", "The Shrew's Poem", "10 Things I Hate About You", "Patrick's Song"]
  },
  {
    numb: 2,
    question: "In 'How to Lose a Guy in 10 Days', what is Andie’s job at Composure Magazine?",
    answer: "How-to columnist",
    options: ["Fashion Editor", "How-to columnist", "Food Critic", "Advice Columnist"]
  },
  {
    numb: 3,
    question: "In '13 Going on 30', what is the name of the dollhouse Jenna uses for the 'Thriving 30' presentation?",
    answer: "Jenna's Dream House",
    options: ["Jenna's Dream House", "The Sparkle Box", "Matt's Creation", "The Magic Attic"]
  },
  {
    numb: 4,
    question: "In 'Notting Hill', what is William Thacker's profession?",
    answer: "Bookstore Owner",
    options: ["Journalist", "Baker", "Bookstore Owner", "Teacher"]
  },
  {
    numb: 5,
    question: "In 'Pride and Prejudice', what is Mr. Darcy's first name?",
    answer: "Fitzwilliam",
    options: ["Charles", "George", "Fitzwilliam", "William"]
  },
  {
    numb: 6,
    question: "In Disney's 'Tangled', what is Rapunzel's chameleon's name?",
    answer: "Pascal",
    options: ["Maximus", "Pascal", "Sebastian", "Flounder"]
  },
  {
    numb: 7,
    question: "In 'Five Feet Apart', what is the strict distance rule for CF patients?",
    answer: "6 feet",
    options: ["5 feet", "6 feet", "10 feet", "3 feet"]
  },
  {
    numb: 8,
    question: "In 'Anne with an E', what is the name of the farm where Anne lives?",
    answer: "Green Gables",
    options: ["Green Gables", "Loch Gall", "Avonlea Meadows", "Bright River"]
  },
  {
    numb: 9,
    question: "In 'Chemical Hearts', what is the name of the school newspaper?",
    answer: "The Page",
    options: ["The Daily Pulse", "The Voice", "The Page", "Highland News"]
  },
  {
    numb: 10,
    question: "In 'Hasee Toh Phasee', what is Meeta’s profession?",
    answer: "Chemical Engineer",
    options: ["Doctor", "Architect", "Chemical Engineer", "Fashion Designer"]
  },
  {
    numb: 11,
    question: "In '27 Dresses', how many times has Jane been a bridesmaid?",
    answer: "27",
    options: ["20", "25", "27", "30"]
  },
  {
    numb: 12,
    question: "In 'Stranger Things', what is Eleven's favorite snack?",
    answer: "Eggo Waffles",
    options: ["Pop-Tarts", "Chocolate Pudding", "Eggo Waffles", "Pizza"]
  },
  {
    numb: 13,
    question: "In 'Bridgerton', who is revealed to be Lady Whistledown?",
    answer: "Penelope Featherington",
    options: ["Eloise Bridgerton", "Cressida Cowper", "Penelope Featherington", "Madame Delacroix"]
  },
  {
    numb: 14,
    question: "In 'Letters to Juliet', where is the wall where people leave letters?",
    answer: "Verona",
    options: ["Rome", "Verona", "Florence", "Venice"]
  },
  {
    numb: 15,
    question: "In 'Dear Zindagi', what is Kaira's profession?",
    answer: "Cinematographer",
    options: ["Writer", "Cinematographer", "Graphic Designer", "Chef"]
  },
  {
    numb: 16,
    question: "In 'Bangalore Days', which of the three cousins is a bike racer?",
    answer: "Arjun (Aju)",
    options: ["Kuttan", "Arjun (Aju)", "Das", "Shiva"]
  },
  {
    numb: 17,
    question: "In the 'After' series, what is the name of the male protagonist played by Hero Fiennes Tiffin?",
    answer: "Hardin Scott",
    options: ["Hardin Scott", "Trevor Matthews", "Landon Gibson", "Zed Evans"]
  },
  {
    numb: 18,
    question: "In '10 Things I Hate About You', where does Patrick take Kat on their first date?",
    answer: "Paintballing",
    options: ["A Concert", "The Movies", "Paintballing", "A Party"]
  },
  {
    numb: 19,
    question: "In 'How to Lose a Guy in 10 Days', what color is Andie's iconic silk dress?",
    answer: "Yellow",
    options: ["Green", "Yellow", "Red", "Blue"]
  },
  {
    numb: 20,
    question: "In '13 Going on 30', which Michael Jackson song does Jenna lead a dance to?",
    answer: "Thriller",
    options: ["Billie Jean", "Beat It", "Thriller", "Bad"]
  },
  {
    numb: 21,
    question: "In 'Notting Hill', what is the title of the movie Anna Scott is promoting?",
    answer: "Helix",
    options: ["Helix", "Space Love", "The Star", "London Love"]
  },
  {
    numb: 22,
    question: "In 'Tangled', what restores the flower's power in Rapunzel's hair?",
    answer: "Singing",
    options: ["Crying", "Singing", "Sunshine", "Braiding it"]
  },
  {
    numb: 23,
    question: "In 'Stranger Things', what is the name of the alternate dimension?",
    answer: "The Upside Down",
    options: ["The Dark Realm", "The Upside Down", "The Void", "The Shadow"]
  },
  {
    numb: 24,
    question: "In 'Bridgerton' Season 1, what is the Duke of Hastings' name?",
    answer: "Simon Basset",
    options: ["Anthony Bridgerton", "Simon Basset", "Colin Bridgerton", "Nigel Berbrooke"]
  },
  {
    numb: 25,
    question: "In 'Dear Zindagi', who plays the role of Dr. Jehangir 'Jug' Khan?",
    answer: "Shah Rukh Khan",
    options: ["Aamir Khan", "Shah Rukh Khan", "Salman Khan", "Ranbir Kapoor"]
  },
  {
    numb: 26,
    question: "In 'Five Feet Apart', what is Will’s favorite hobby?",
    answer: "Drawing/Cartooning",
    options: ["Singing", "Drawing/Cartooning", "Reading", "Gaming"]
  },
  {
    numb: 27,
    question: "In 'Anne with an E', who is Anne's 'Bosom Friend'?",
    answer: "Diana Barry",
    options: ["Ruby Gillis", "Diana Barry", "Josie Pye", "Jane Andrews"]
  },
  {
    numb: 28,
    question: "In 'Hasee Toh Phasee', what does Meeta steal from her own house?",
    answer: "Money",
    options: ["Jewelry", "Money", "A car", "A laptop"]
  },
  {
    numb: 29,
    question: "In 'Bangalore Days', who does Kuttan fall in love with at the end?",
    answer: "Meenakshi",
    options: ["Sarah", "Meenakshi", "Michelle", "Anjali"]
  },
  {
    numb: 30,
    question: "In '27 Dresses', what is the name of the reporter Jane falls for?",
    answer: "Kevin Doyle",
    options: ["George", "Kevin Doyle", "Eric", "Dave"]
  }
];