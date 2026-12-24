#!/usr/bin/env python3
"""Build citations.json: the paper or book behind each guideline, ready to paste
in APA, MLA, and BibTeX. The Cite this page panel (tokens.js) shows it beside the
citation for the page itself.

Every guideline needs a row in SOURCES; py/check.py stops the deploy without one.
Take the details from the DOI's own record (https://api.crossref.org/works/<doi>)
or a library catalog, never from memory or from another site's reference list.

A row is the slug, how the source relates to the guideline, and the source:
  'original'  where the idea was first published, or the study that named it
  'key'       no single paper started it; this is the one to cite
  None        nothing to cite but the page: a craft tradition or a roundup

Titles are typed in sentence case, as APA prints them; MLA's title case is worked
out. '=' in front of a title leaves its capitals alone (German, French, names).
Ampersands appear only where APA requires one, before the last author.

  python3 py/gen_citations.py
"""
import html
import json
import os
import re

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MONTHS = 'January February March April May June July August September October November December'.split()


def article(authors, year, title, journal, vol, issue, pages, doi=None, **kw):
    return dict(kind='article', authors=authors, year=year, title=title, journal=journal, vol=vol, issue=issue, pages=pages, doi=doi, **kw)


def paper(authors, year, title, book, pages, publisher, doi=None, **kw):
    return dict(kind='inproceedings', authors=authors, year=year, title=title, book=book, pages=pages, publisher=publisher, doi=doi, **kw)


def chapter(authors, year, title, book, pages, publisher, editors=(), doi=None, **kw):
    return dict(kind='incollection', authors=authors, year=year, title=title, book=book, pages=pages, publisher=publisher, editors=editors, doi=doi, **kw)


def book(authors, year, title, publisher, doi=None, **kw):
    return dict(kind='book', authors=authors, year=year, title=title, publisher=publisher, doi=doi, **kw)


def report(authors, year, title, publisher, doi=None, **kw):
    return dict(kind='techreport', authors=authors, year=year, title=title, publisher=publisher, doi=doi, **kw)


def web(authors, date, title, site, url, **kw):
    return dict(kind='misc', authors=authors, year=date[0] if date else None, date=date, title=title, site=site, url=url, **kw)


NUDGE = book(['Thaler, Richard H.', 'Sunstein, Cass R.'], 2008, 'Nudge: Improving decisions about health, wealth, and happiness', 'Yale University Press')
SHEPARD = article(['Shepard, Roger N.'], 1967, 'Recognition memory for words, sentences, and pictures', 'Journal of Verbal Learning and Verbal Behavior', 6, 1, '156–163', '10.1016/S0022-5371(67)80067-7')
HEURISTICS = paper(['Nielsen, Jakob'], 1994, 'Enhancing the explanatory power of usability heuristics', 'Proceedings of the SIGCHI Conference on Human Factors in Computing Systems', '152–158', 'ACM', '10.1145/191666.191729')

SOURCES = {
    'aesthetic-usability-effect': ('original', paper(['Kurosu, Masaaki', 'Kashimura, Kaori'], 1995, 'Apparent usability vs. inherent usability: Experimental analysis on the determinants of the apparent usability', 'Conference Companion on Human Factors in Computing Systems', '292–293', 'ACM', '10.1145/223355.223680')),
    'alarm-fatigue': ('key', article(['Bliss, James P.', 'Gilson, Richard D.', 'Deaton, John E.'], 1995, 'Human probability matching behaviour in response to alarms of varying reliability', 'Ergonomics', 38, 11, '2300–2312', '10.1080/00140139508925269')),
    'algorithm-aversion': ('original', article(['Dietvorst, Berkeley J.', 'Simmons, Joseph P.', 'Massey, Cade'], 2015, 'Algorithm aversion: People erroneously avoid algorithms after seeing them err', 'Journal of Experimental Psychology: General', 144, 1, '114–126', '10.1037/xge0000033')),
    'ambiguity-effect': ('original', article(['Ellsberg, Daniel'], 1961, 'Risk, ambiguity, and the Savage axioms', 'The Quarterly Journal of Economics', 75, 4, '643–669', '10.2307/1884324')),
    'anchoring-effect': ('original', article(['Tversky, Amos', 'Kahneman, Daniel'], 1974, 'Judgment under uncertainty: Heuristics and biases', 'Science', 185, 4157, '1124–1131', '10.1126/science.185.4157.1124')),
    'aspect-ratio': (None, None),
    'automation-bias': ('original', chapter(['Mosier, Kathleen L.', 'Skitka, Linda J.'], 1996, 'Human decision makers and automated decision aids: Made for each other?', 'Automation and human performance: Theory and applications', '201–220', 'Lawrence Erlbaum Associates', ['Parasuraman, Raja', 'Mouloua, Mustapha'])),
    'banner-blindness': ('original', article(['Benway, Jan Panero', 'Lane, David M.'], 1998, 'Banner blindness: Web searchers often miss “obvious” links', 'Internetworking', 1, 3, None, url='http://www.ruf.rice.edu/~lane/papers/banner_blindness.pdf')),
    'canons-of-page-construction': ('key', book(['Tschichold, Jan'], 1991, 'The form of the book: Essays on the morality of good design', 'Hartley and Marks')),
    'change-blindness': ('original', article(['Rensink, Ronald A.', 'O’Regan, J. Kevin', 'Clark, James J.'], 1997, 'To see or not to see: The need for attention to perceive changes in scenes', 'Psychological Science', 8, 5, '368–373', '10.1111/j.1467-9280.1997.tb00427.x')),
    'chartjunk': ('original', book(['Tufte, Edward R.'], 1983, 'The visual display of quantitative information', 'Graphics Press')),
    'chestertons-fence': ('original', book(['Chesterton, G. K.'], 1929, 'The thing', 'Sheed and Ward')),
    'choice-architecture': ('original', NUDGE),
    'cognitive-load-theory': ('original', article(['Sweller, John'], 1988, 'Cognitive load during problem solving: Effects on learning', 'Cognitive Science', 12, 2, '257–285', '10.1207/s15516709cog1202_4')),
    'cognitive-models-of-information-retrieval': ('key', article(['Bates, Marcia J.'], 1989, 'The design of browsing and berrypicking techniques for the online search interface', 'Online Review', 13, 5, '407–424', '10.1108/eb024320')),
    'contour-bias': ('original', article(['Bar, Moshe', 'Neta, Maital'], 2006, 'Humans prefer curved visual objects', 'Psychological Science', 17, 8, '645–648', '10.1111/j.1467-9280.2006.01759.x')),
    'conways-law': ('original', article(['Conway, Melvin E.'], 1968, 'How do committees invent?', 'Datamation', 14, None, '28–31', url='https://www.melconway.com/Home/Committees_Paper.html')),
    'curb-cut-effect': ('original', article(['Blackwell, Angela Glover'], 2017, 'The curb-cut effect', 'Stanford Social Innovation Review', 15, 1, '28–33', '10.48558/YVMS-CC96')),
    'curse-of-knowledge': ('original', article(['Camerer, Colin', 'Loewenstein, George', 'Weber, Martin'], 1989, 'The curse of knowledge in economic settings: An experimental analysis', 'Journal of Political Economy', 97, 5, '1232–1254', '10.1086/261651')),
    'dark-patterns': ('original', web(['Brignull, Harry'], (2010,), 'Dark patterns', 'Deceptive Patterns', 'https://www.deceptive.design/')),
    'data-visualization': ('key', article(['Cleveland, William S.', 'McGill, Robert'], 1984, 'Graphical perception: Theory, experimentation, and application to the development of graphical methods', 'Journal of the American Statistical Association', 79, 387, '531–554', '10.1080/01621459.1984.10478080')),
    'decision-fatigue': ('key', article(['Vohs, Kathleen D.', 'Baumeister, Roy F.', 'Schmeichel, Brandon J.', 'Twenge, Jean M.', 'Nelson, Noelle M.', 'Tice, Dianne M.'], 2008, 'Making choices impairs subsequent self-control: A limited-resource account of decision making, self-regulation, and active initiative', 'Journal of Personality and Social Psychology', 94, 5, '883–898', '10.1037/0022-3514.94.5.883')),
    'decoy-effect': ('original', article(['Huber, Joel', 'Payne, John W.', 'Puto, Christopher'], 1982, 'Adding asymmetrically dominated alternatives: Violations of regularity and the similarity hypothesis', 'Journal of Consumer Research', 9, 1, '90–98', '10.1086/208899')),
    'default-effect': ('original', article(['Samuelson, William', 'Zeckhauser, Richard'], 1988, 'Status quo bias in decision making', 'Journal of Risk and Uncertainty', 1, 1, '7–59', '10.1007/BF00055564')),
    'denomination-effect': ('original', article(['Raghubir, Priya', 'Srivastava, Joydeep'], 2009, 'The denomination effect', 'Journal of Consumer Research', 36, 4, '701–713', '10.1086/599222')),
    'doherty-threshold': ('original', report(['Doherty, Walter J.', 'Thadani, Ahrvind J.'], 1982, 'The economic value of rapid response time', 'IBM', url='https://jlelliotton.blogspot.com/p/the-economic-value-of-rapid-response.html')),
    'ebbinghaus-illusion': ('key', book(['Titchener, Edward Bradford'], 1901, 'Experimental psychology: A manual of laboratory practice', 'Macmillan')),
    'endowed-progress-effect': ('original', article(['Nunes, Joseph C.', 'Drèze, Xavier'], 2006, 'The endowed progress effect: How artificial advancement increases effort', 'Journal of Consumer Research', 32, 4, '504–512', '10.1086/500480')),
    'explainability': ('key', paper(['Ribeiro, Marco Tulio', 'Singh, Sameer', 'Guestrin, Carlos'], 2016, '“Why should I trust you?” Explaining the predictions of any classifier', 'Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining', '1135–1144', 'ACM', '10.1145/2939672.2939778')),
    'eye-scanning-patterns': ('original', web(['Nielsen, Jakob'], (2006, 4, 17), 'F-shaped pattern for reading web content', 'Nielsen Norman Group', 'https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/')),
    'fitts-law': ('original', article(['Fitts, Paul M.'], 1954, 'The information capacity of the human motor system in controlling the amplitude of movement', 'Journal of Experimental Psychology', 47, 6, '381–391', '10.1037/h0055392')),
    'flow': ('original', book(['Csikszentmihalyi, Mihaly'], 1975, 'Beyond boredom and anxiety', 'Jossey-Bass')),
    'fogg-behavior-model': ('original', paper(['Fogg, BJ'], 2009, 'A behavior model for persuasive design', 'Proceedings of the 4th International Conference on Persuasive Technology', '1–7', 'ACM', '10.1145/1541948.1541999')),
    'framing-effect': ('original', article(['Tversky, Amos', 'Kahneman, Daniel'], 1981, 'The framing of decisions and the psychology of choice', 'Science', 211, 4481, '453–458', '10.1126/science.7455683')),
    'galls-law': ('original', book(['Gall, John'], 1975, 'General systemantics: An essay on how systems work, and especially how they fail', 'General Systemantics Press')),
    'gestalt-principles': ('original', article(['Wertheimer, Max'], 1923, '=Untersuchungen zur Lehre von der Gestalt. II', 'Psychologische Forschung', 4, 1, '301–350', '10.1007/BF00410640')),
    'goal-gradient-effect': ('original', article(['Hull, Clark L.'], 1932, 'The goal-gradient hypothesis and maze learning', 'Psychological Review', 39, 1, '25–43', '10.1037/h0072640')),
    'golden-ratio': ('key', book(['Euclid'], 1908, '=The Thirteen Books of Euclid’s Elements', 'Cambridge University Press', translator='Heath, Thomas L.', note='Original work published ca. 300 BCE')),
    'goodharts-law': ('original', chapter(['Goodhart, C. A. E.'], 1976, 'Problems of monetary management: The U.K. experience', 'Papers in monetary economics', None, 'Reserve Bank of Australia', bookvol=1, note='Paper presented July 1975')),
    'grid-and-hierarchy': ('key', book(['Müller-Brockmann, Josef'], 1981, 'Grid systems in graphic design', 'Verlag Arthur Niggli')),
    'gutenberg-principle': (None, None),
    'hicks-law': ('original', article(['Hick, W. E.'], 1952, 'On the rate of gain of information', 'Quarterly Journal of Experimental Psychology', 4, 1, '11–26', '10.1080/17470215208416600')),
    'hofstadters-law': ('original', book(['Hofstadter, Douglas R.'], 1979, '=Gödel, Escher, Bach: An Eternal Golden Braid', 'Basic Books')),
    'hook-model': ('original', book(['Eyal, Nir'], 2014, 'Hooked: How to build habit-forming products', 'Portfolio')),
    'human-in-the-loop': ('original', report(['Sheridan, Thomas B.', 'Verplank, William L.'], 1978, 'Human and computer control of undersea teleoperators', 'MIT Man-Machine Systems Laboratory', '10.21236/ADA057655')),
    'hyperbolic-discounting': ('original', article(['Ainslie, George'], 1975, 'Specious reward: A behavioral theory of impulsiveness and impulse control', 'Psychological Bulletin', 82, 4, '463–496', '10.1037/h0076860')),
    'ikea-effect': ('original', article(['Norton, Michael I.', 'Mochon, Daniel', 'Ariely, Dan'], 2012, 'The IKEA effect: When labor leads to love', 'Journal of Consumer Psychology', 22, 3, '453–460', '10.1016/j.jcps.2011.08.002')),
    'inattentional-blindness': ('original', book(['Mack, Arien', 'Rock, Irvin'], 1998, 'Inattentional blindness', 'MIT Press', '10.7551/mitpress/3707.001.0001')),
    'information-foraging-theory': ('original', article(['Pirolli, Peter', 'Card, Stuart'], 1999, 'Information foraging', 'Psychological Review', 106, 4, '643–675', '10.1037/0033-295X.106.4.643')),
    'jakobs-law': ('original', web(['Nielsen, Jakob'], (2000, 7, 22), 'End of web design', 'Nielsen Norman Group', 'https://www.nngroup.com/articles/end-of-web-design/')),
    'labor-illusion': ('original', article(['Buell, Ryan W.', 'Norton, Michael I.'], 2011, 'The labor illusion: How operational transparency increases perceived value', 'Management Science', 57, 9, '1564–1579', '10.1287/mnsc.1110.1376')),
    'lindy-effect': ('original', article(['Goldman, Albert'], 1964, '=Lindy’s Law', 'The New Republic', None, None, '34–35', date=(1964, 6, 13), url='https://gwern.net/doc/statistics/probability/1964-goldman.pdf')),
    'line-length': ('original', article(['Tinker, Miles A.', 'Paterson, Donald G.'], 1929, 'Studies of typographical factors influencing speed of reading. III. Length of line', 'Journal of Applied Psychology', 13, 3, '205–219', '10.1037/h0073597')),
    'mental-models': ('original', book(['Craik, Kenneth J. W.'], 1943, 'The nature of explanation', 'Cambridge University Press')),
    'mere-exposure-effect': ('original', article(['Zajonc, Robert B.'], 1968, 'Attitudinal effects of mere exposure', 'Journal of Personality and Social Psychology', 9, '2, Pt. 2', '1–27', '10.1037/h0025848')),
    'microsoft-ai-guidelines': ('original', paper(['Amershi, Saleema', 'Weld, Dan', 'Vorvoreanu, Mihaela', 'Fourney, Adam', 'Nushi, Besmira', 'Collisson, Penny', 'Suh, Jina', 'Iqbal, Shamsi', 'Bennett, Paul N.', 'Inkpen, Kori', 'Teevan, Jaime', 'Kikin-Gil, Ruth', 'Horvitz, Eric'], 2019, 'Guidelines for human-AI interaction', 'Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems', '1–13', 'ACM', '10.1145/3290605.3300233')),
    'millers-law': ('original', article(['Miller, George A.'], 1956, 'The magical number seven, plus or minus two: Some limits on our capacity for processing information', 'Psychological Review', 63, 2, '81–97', '10.1037/h0043158')),
    'muller-lyer-illusion': ('original', article(['Müller-Lyer, Franz Carl'], 1889, '=Optische Urteilstäuschungen', 'Archiv für Physiologie', None, None, '263–270', supplement=True, url='https://www.biodiversitylibrary.org/page/35372625')),
    'navigation-patterns': (None, None),
    'negative-space': (None, None),
    'nielsens-heuristics': ('original', HEURISTICS),
    'normans-principles': ('original', book(['Norman, Donald A.'], 1988, 'The psychology of everyday things', 'Basic Books', note='Later editions are titled The Design of Everyday Things')),
    'nudge-theory': ('original', NUDGE),
    'out-of-the-loop-problem': ('original', article(['Endsley, Mica R.', 'Kiris, Esin O.'], 1995, 'The out-of-the-loop performance problem and level of control in automation', 'Human Factors', 37, 2, '381–394', '10.1518/001872095779064555')),
    'paradox-of-choice': ('original', book(['Schwartz, Barry'], 2004, 'The paradox of choice: Why more is less', 'Ecco')),
    'pareto-principle': ('original', book(['Pareto, Vilfredo'], 1896, '=Cours d’économie politique', 'F. Rouge')),
    'peak-end-rule': ('original', article(['Kahneman, Daniel', 'Fredrickson, Barbara L.', 'Schreiber, Charles A.', 'Redelmeier, Donald A.'], 1993, 'When more pain is preferred to less: Adding a better end', 'Psychological Science', 4, 6, '401–405', '10.1111/j.1467-9280.1993.tb00589.x')),
    'picture-superiority-effect': ('original', SHEPARD),
    'postels-law': ('original', report(['Postel, Jon'], 1980, '=DoD Standard Transmission Control Protocol', 'RFC Editor', '10.17487/RFC0761', number='RFC 761')),
    'power-law-of-practice': ('original', chapter(['Newell, Allen', 'Rosenbloom, Paul S.'], 1981, 'Mechanisms of skill acquisition and the law of practice', 'Cognitive skills and their acquisition', '1–55', 'Lawrence Erlbaum Associates', ['Anderson, John R.'])),
    'principle-of-least-astonishment': ('key', chapter(['Bergeron, R. Daniel', 'Gannon, John D.', 'Shecter, D. P.', 'Tompa, Frank W.', 'van Dam, Andries'], 1972, 'Systems programming languages', 'Advances in computers', '175–284', 'Academic Press', doi='10.1016/S0065-2458(08)60510-0', bookvol=12)),
    'principle-of-least-privilege': ('original', article(['Saltzer, Jerome H.'], 1974, 'Protection and the control of information sharing in Multics', 'Communications of the ACM', 17, 7, '388–402', '10.1145/361011.361067')),
    'processing-fluency': ('original', article(['Jacoby, Larry L.', 'Dallas, Mark'], 1981, 'On the relationship between autobiographical memory and perceptual learning', 'Journal of Experimental Psychology: General', 110, 3, '306–340', '10.1037/0096-3445.110.3.306')),
    'progressive-disclosure': ('original', article(['Carroll, John M.', 'Carrithers, Caroline'], 1984, 'Training wheels in a user interface', 'Communications of the ACM', 27, 8, '800–806', '10.1145/358198.358218')),
    'psychological-reactance': ('original', book(['Brehm, Jack W.'], 1966, 'A theory of psychological reactance', 'Academic Press')),
    'rams-principles': ('key', web(['Rams, Dieter'], None, 'The power of good design', '=Vitsœ', 'https://www.vitsoe.com/us/about/good-design')),
    'recognition-over-recall': ('original', HEURISTICS),
    'rule-of-odds': (None, None),
    'rule-of-thirds': ('original', book(['Smith, John Thomas'], 1797, 'Remarks on rural scenery', 'Nathaniel Smith', url='https://archive.org/details/remarksonruralsc00smit')),
    'satisficing': ('original', article(['Simon, Herbert A.'], 1956, 'Rational choice and the structure of the environment', 'Psychological Review', 63, 2, '129–138', '10.1037/h0042769')),
    'scarcity-effect': ('original', article(['Worchel, Stephen', 'Lee, Jerry', 'Adewole, Akanbi'], 1975, 'Effects of supply and demand on ratings of object value', 'Journal of Personality and Social Psychology', 32, 5, '906–914', '10.1037/0022-3514.32.5.906')),
    'self-determination-theory': ('original', book(['Deci, Edward L.', 'Ryan, Richard M.'], 1985, 'Intrinsic motivation and self-determination in human behavior', 'Springer', doi='10.1007/978-1-4899-2271-7')),
    'serial-position-effect': ('original', book(['Ebbinghaus, Hermann'], 1885, '=Über das Gedächtnis: Untersuchungen zur experimentellen Psychologie', 'Duncker und Humblot')),
    'shneiderman-eight-golden-rules': ('original', book(['Shneiderman, Ben'], 1987, 'Designing the user interface: Strategies for effective human-computer interaction', 'Addison-Wesley')),
    'silver-ratio': (None, None),
    'social-proof': ('original', book(['Cialdini, Robert B.'], 1984, 'Influence: How and why people agree to things', 'William Morrow')),
    'spacing-effect': ('original', book(['Ebbinghaus, Hermann'], 1913, 'Memory: A contribution to experimental psychology', 'Teachers College, Columbia University', note='Translated by Henry A. Ruger and Clara E. Bussenius. Original work published 1885', url='https://psychclassics.yorku.ca/Ebbinghaus/index.htm')),
    'steering-law': ('original', paper(['Accot, Johnny', 'Zhai, Shumin'], 1997, 'Beyond Fitts’ law: Models for trajectory-based HCI tasks', 'Proceedings of the ACM SIGCHI Conference on Human Factors in Computing Systems', '295–302', 'ACM', '10.1145/258549.258760')),
    'stimulus-response-compatibility': ('original', article(['Fitts, Paul M.', 'Seeger, Charles M.'], 1953, 'S-R compatibility: Spatial characteristics of stimulus and response codes', 'Journal of Experimental Psychology', 46, 3, '199–210', '10.1037/h0062827')),
    'stroop-effect': ('original', article(['Stroop, John Ridley'], 1935, 'Studies of interference in serial verbal reactions', 'Journal of Experimental Psychology', 18, 6, '643–662', '10.1037/h0054651')),
    'survivorship-bias': ('original', report(['Wald, Abraham'], 1943, 'A method of estimating plane vulnerability based on damage of survivors', 'Statistical Research Group, Columbia University', url='https://web.archive.org/web/20190713234909/https://apps.dtic.mil/docs/citations/ADA091073')),
    'teslers-law': ('key', book(['Saffer, Dan'], 2006, 'Designing for interaction', 'New Riders', note='Includes an interview with Larry Tesler on the law')),
    'tognazzinis-first-principles': ('original', web(['Tognazzini, Bruce'], (2014, 3, 5), 'First principles of interaction design (revised and expanded)', '=askTog', 'https://asktog.com/atc/principles-of-interaction-design/')),
    'trust-calibration': ('original', article(['Lee, John D.', 'See, Katrina A.'], 2004, 'Trust in automation: Designing for appropriate reliance', 'Human Factors', 46, 1, '50–80', '10.1518/hfes.46.1.50_30392')),
    'uncanny-valley': ('original', article(['Mori, Masahiro'], 1970, '=Bukimi no Tani [The Uncanny Valley]', 'Energy', 7, 4, '33–35', url='https://doi.org/10.1109/MRA.2012.2192811', note='The link opens the 2012 English translation')),
    'universal-icons': (None, None),
    'variable-rewards': ('original', book(['Ferster, C. B.', 'Skinner, B. F.'], 1957, 'Schedules of reinforcement', 'Appleton-Century-Crofts', '10.1037/10627-000')),
    'visual-search': ('original', article(['Treisman, Anne M.', 'Gelade, Garry'], 1980, 'A feature-integration theory of attention', 'Cognitive Psychology', 12, 1, '97–136', '10.1016/0010-0285(80)90005-5')),
    'von-restorff-effect': ('original', article(['von Restorff, Hedwig'], 1933, '=Über die Wirkung von Bereichsbildungen im Spurenfeld', 'Psychologische Forschung', 18, 1, '299–342', '10.1007/BF02409636')),
    'wcag-pour': ('original', web(['=World Wide Web Consortium'], (2008, 12, 11), '=Web Content Accessibility Guidelines (WCAG) 2.0', 'W3C', 'https://www.w3.org/TR/WCAG20/')),
    'weber-fechner-law': ('original', book(['Fechner, Gustav Theodor'], 1860, '=Elemente der Psychophysik', 'Breitkopf und Härtel')),
    'yerkes-dodson-law': ('original', article(['Yerkes, Robert M.', 'Dodson, John D.'], 1908, 'The relation of strength of stimulus to rapidity of habit-formation', 'Journal of Comparative Neurology and Psychology', 18, 5, '459–482', '10.1002/cne.920180503')),
    'zeigarnik-effect': ('original', article(['Zeigarnik, Bluma'], 1927, '=Das Behalten erledigter und unerledigter Handlungen', 'Psychologische Forschung', 9, 1, '1–85', '10.1007/BF02409755')),
    'zipfs-law': ('original', book(['Zipf, George Kingsley'], 1935, 'The psycho-biology of language: An introduction to dynamic philology', 'Houghton Mifflin')),
}

SMALL = set('a an the and but or nor for so yet as at by in of off on per to up via vs vs. from into with'.split())
esc = lambda s: html.escape(s, quote=False)
em = lambda s: f'<em>{esc(s)}</em>'


def bare(s):
    return s.lstrip('=')


def title_case(s):
    if s.startswith('='):
        return s[1:]
    words, out, first = s.split(' '), [], True
    for w in words:
        core = w.strip('“”().,:?!').lower()
        keep = not first and core in SMALL and '-' not in core
        if not keep:
            parts = w.split('-')
            w = '-'.join(p if i and p.lower() in SMALL else re.sub(r'^([“(]*)([a-zà-ü])', lambda m: m.group(1) + m.group(2).upper(), p)
                         for i, p in enumerate(parts))
        out.append(w)
        first = bool(re.search(r'[:.?!]”?$', w)) and w.lower() not in ('vs.', 'pt.')
    return ' '.join(out)


def initials(name):
    if name.startswith('=') or ', ' not in name:
        return bare(name)
    last, given = name.split(', ', 1)
    if given == 'BJ':
        return f'{last}, B. J.'
    ini = ' '.join('-'.join(p[0] + '.' for p in g.split('-')) for g in given.split())
    return f'{last}, {ini}'


def forward(name, short=False):
    """'Fitts, Paul M.' -> 'Paul M. Fitts', or 'P. M. Fitts'."""
    if ', ' not in name:
        return bare(name)
    last, given = (initials(name) if short else name).split(', ', 1)
    return f'{given} {last}'


def end(s):
    return s if re.search(r'[.?!]$', re.sub(r'”?(</em>)?$', '', s)) else s + '.'


def link(s):
    return f"https://doi.org/{s['doi']}" if s.get('doi') else s.get('url')


def date_of(s):
    return s.get('date') or ((s['year'],) if s['year'] else None)


def apa(s):
    names = [initials(a) for a in s['authors']]
    who = names[0] if len(names) == 1 else ', '.join(names[:-1]) + ', & ' + names[-1]
    d = date_of(s)
    when = 'n.d.' if not d else str(d[0]) + (f', {MONTHS[d[1] - 1]} {d[2]}' if len(d) == 3 else '')
    t = bare(s['title'])
    k = s['kind']
    out = [end(esc(who)), f'({when}).']
    if k == 'article':
        ref = em(s['journal'])
        if s['vol']:
            ref += ', ' + em(str(s['vol'])) + (f"({s['issue']})" if s['issue'] else '')
        elif s.get('supplement'):
            ref += ', Supplement'
        out += [end(esc(t)), ref + (f", {s['pages']}" if s['pages'] else '') + '.']
    elif k in ('inproceedings', 'incollection'):
        ed = s.get('editors') or ()
        eds = ''
        if ed:
            eds = ' & '.join(forward(e, True) for e in ed) + (' (Eds.), ' if len(ed) > 1 else ' (Ed.), ')
        extra = ', '.join(x for x in (f"Vol. {s['bookvol']}" if s.get('bookvol') else '', f"pp. {s['pages']}" if s['pages'] else '') if x)
        out += [end(esc(t)), f"In {esc(eds)}{em(bare(s['book']))}" + (f' ({extra})' if extra else '') + '.', end(esc(s['publisher']))]
    elif k == 'misc':
        out += [end(em(t)), end(esc(bare(s['site'])))]
    else:
        num = f" ({s['number']})" if s.get('number') else ''
        tr = f" ({forward(s['translator'], True)}, Trans.)" if s.get('translator') else ''
        out += [end(em(t) + num + tr), end(esc(s['publisher']))]
    if link(s):
        out.append(link(s))
    if s.get('note'):
        out.append(f"({esc(s['note'])})")
    return ' '.join(out)


def short_pages(p):
    """MLA prints 381–391 as 381–91."""
    a, _, b = p.partition('–')
    return f'{a}–{b[-2:]}' if len(b) > 2 and len(a) == len(b) and a[:-2] == b[:-2] else p


def mla(s):
    a = s['authors']
    who = bare(a[0]) + (', et al' if len(a) > 2 else f', and {forward(a[1])}' if len(a) == 2 else '')
    t = title_case(s['title'])
    d = date_of(s)
    day = ''
    if d:
        day = str(d[0]) if len(d) < 3 else f'{d[2]} {MONTHS[d[1] - 1] if d[1] in (5, 6, 7) else MONTHS[d[1] - 1][:3] + "."} {d[0]}'
    quoted = '“' + esc(end(t.replace('“', '‘').replace('”', '’'))) + '”'
    pp = f"pp. {short_pages(s['pages'])}" if s.get('pages') else ''
    k = s['kind']
    if k == 'article':
        bits = [em(s['journal']), f"vol. {s['vol']}" if s['vol'] else 'supplement' if s.get('supplement') else '', f"no. {s['issue']}" if s['issue'] else '', day, pp]
    elif k in ('inproceedings', 'incollection'):
        ed = [forward(e) for e in s.get('editors') or ()]
        bits = [em(title_case(s['book'])), 'edited by ' + ' and '.join(ed) if ed else '', f"vol. {s['bookvol']}" if s.get('bookvol') else '', esc(s['publisher']), day, pp]
    elif k == 'misc':
        bits = [em(bare(s['site'])), day]
    else:
        quoted = end(em(t))
        bits = [f"Translated by {forward(s['translator'])}" if s.get('translator') else '', esc(s['publisher']), s.get('number', ''), day]
    if link(s):
        bits.append(link(s))
    return ' '.join([end(esc(who)), quoted, end(', '.join(b for b in bits if b))])


def bibtex(s):
    plain = lambda x: x.replace('’', "'").replace('‘', "'").replace('“', '``').replace('”', "''").replace('–', '--')
    first = bare(s['authors'][0]).split(', ')[0]
    fold = str.maketrans('äöüéè', 'aouee')
    skip = SMALL | {'how', 'when', 'das', 'der', 'die', 'über'}
    word = next(w for w in re.findall(r'\w+', bare(s['title']).lower()) if w not in skip and len(w) > 1)
    key = re.sub(r'[^a-z0-9]', '', (first if ' ' not in first or first[0].islower() else first.split()[0]).lower().translate(fold)) + str(s['year'] or 'nd') + re.sub(r'[^a-z0-9]', '', word.translate(fold))
    f = [('author', ' and '.join('{' + bare(a) + '}' if a.startswith('=') else a for a in s['authors'])),
         ('title', '{' + title_case(s['title']) + '}')]
    k = s['kind']
    if k == 'article':
        f += [('journal', s['journal']), ('volume', s['vol']), ('number', s['issue'])]
    elif k in ('inproceedings', 'incollection'):
        f += [('booktitle', title_case(s['book'])), ('editor', ' and '.join(s.get('editors') or ())), ('volume', s.get('bookvol')), ('publisher', s['publisher'])]
    elif k == 'misc':
        f += [('howpublished', bare(s['site']))]
    elif k == 'techreport':
        f += [('institution', s['publisher']), ('number', s.get('number'))]
    else:
        f += [('publisher', s['publisher'])]
    note = '; '.join(x for x in ('Supplement' if s.get('supplement') else '', f"Translated by {forward(s['translator'])}" if s.get('translator') else '', s.get('note', '')) if x)
    f += [('year', s['year']), ('pages', s.get('pages')), ('doi', s.get('doi')), ('url', None if s.get('doi') else s.get('url')), ('note', note)]
    return f'@{k}{{{key},\n' + ',\n'.join(f'  {n} = {{{plain(str(v))}}}' for n, v in f if v) + '\n}'


def main():
    out = {}
    for slug, (kind, s) in sorted(SOURCES.items()):
        out[slug] = {'kind': kind, 'apa': apa(s), 'mla': mla(s), 'bibtex': bibtex(s), 'url': link(s)} if kind else {'kind': None}
    with open(f'{SITE}/citations.json', 'w') as f:
        json.dump(out, f, ensure_ascii=False, indent=0, separators=(',', ':'))
        f.write('\n')
    print(f'citations.json: {len(out)} guidelines, {sum(1 for v in out.values() if v["kind"])} with a source')


if __name__ == '__main__':
    main()
