#!/usr/bin/env python3
"""Generate llms.txt: a curated index of the site for AI crawlers."""
import glob
import html
import os
import re

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://www.ux-guidelines.com/'
GROUPS = [
 ("Compose Pages", ['eye-scanning-patterns','visual-search','banner-blindness','gutenberg-principle','grid-and-hierarchy','golden-ratio','silver-ratio','aspect-ratio','rule-of-thirds','rule-of-odds','canons-of-page-construction','line-length','gestalt-principles','negative-space','von-restorff-effect','weber-fechner-law','ebbinghaus-illusion','muller-lyer-illusion']),
 ("Explain Data", ['data-visualization','chartjunk','universal-icons','picture-superiority-effect','processing-fluency','progressive-disclosure','cognitive-load-theory','millers-law','recognition-over-recall','serial-position-effect','curse-of-knowledge','mental-models']),
 ("Shape Choices", ['hicks-law','jakobs-law','principle-of-least-astonishment','paradox-of-choice','decision-fatigue','satisficing','choice-architecture','nudge-theory','psychological-reactance','default-effect','social-proof','scarcity-effect','anchoring-effect','decoy-effect','framing-effect','denomination-effect','ambiguity-effect','hyperbolic-discounting','automation-bias','algorithm-aversion','dark-patterns']),
 ("Design Controls", ['fitts-law','steering-law','stimulus-response-compatibility','contour-bias','stroop-effect','zipfs-law','navigation-patterns','cognitive-models-of-information-retrieval','information-foraging-theory','doherty-threshold','change-blindness','inattentional-blindness','alarm-fatigue','power-law-of-practice','yerkes-dodson-law']),
 ("Retain Users", ['aesthetic-usability-effect','mere-exposure-effect','peak-end-rule','uncanny-valley','zeigarnik-effect','flow','fogg-behavior-model','self-determination-theory','hook-model','variable-rewards','ikea-effect','labor-illusion','endowed-progress-effect','goal-gradient-effect','spacing-effect']),
 ("Build Systems", ['teslers-law','galls-law','conways-law','postels-law','goodharts-law','survivorship-bias','lindy-effect','hofstadters-law','human-in-the-loop','out-of-the-loop-problem','explainability','trust-calibration','principle-of-least-privilege','pareto-principle']),
 ("Apply Standards", ['nielsens-heuristics','normans-principles','rams-principles','shneiderman-eight-golden-rules','tognazzinis-first-principles','wcag-pour','curb-cut-effect','microsoft-ai-guidelines','chestertons-fence']),
]


def main():
    out = ['# UX Guidelines', '',
           '> A library of research-backed UX references (laws, heuristics, and design',
           '> patterns). Each one is explained with its origin, practice guidance, and what',
           '> changes in the age of AI. Available in English, German, Swedish, Spanish,',
           '> French, Chinese, Japanese, and Korean (language-prefixed URLs, e.g. /fr/).', '']
    for group, pages in GROUPS:
        out.append(f'## {group}')
        out.append('')
        for p in pages:
            s = open(f'{SITE}/{p}.html').read()
            title = re.search(r'<title>([^<]*)</title>', s).group(1).split(' — ')[0]
            desc = html.unescape(re.search(r'<meta property="og:description" content="([^"]*)"', s).group(1))
            out.append(f'- [{title}]({BASE}{p}.html): {desc}')
        out.append('')
    out.append('## Reference')
    out.append('')
    for p, label in [('glossary', 'Glossary of UX terms'), ('people', 'The researchers behind the laws'), ('by-year', 'Chronological timeline of the laws'), ('release-log', 'New pages and improvements, by date'), ('about', 'About the site'), ('privacy-policy', 'Privacy policy: what the site records, and who receives it')]:
        out.append(f'- [{label}]({BASE}{p}.html)')
    with open(f'{SITE}/llms.txt', 'w') as f:
        f.write('\n'.join(out) + '\n')
    print(f'llms.txt: {sum(len(p) for _, p in GROUPS)} pages indexed')


if __name__ == '__main__':
    main()
