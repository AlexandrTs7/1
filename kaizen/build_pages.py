"""Собирает отдельные страницы тестов и тестовую страницу вкуса (kaizen/vkus/) из kaizen/index.html.

Запуск после любой правки index.html:  python3 kaizen/build_pages.py
Каждая страница — копия сайта, которая сразу открывает свой тест
(window.KT_PAGE), со своим заголовком и описанием для ссылок.
"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = {
    'karta': ('Куда Вы идёте · тест Kaizen Track',
              'Карта жизни по 6 сферам за 3 минуты: где правда провал, а где только кажется.'),
    'fevral': ('Почему цели умирают в феврале · тест Kaizen Track',
               'За 3 минуты покажет, на чём именно Вы срываетесь: источник целей, формулировка, план или ритм.'),
    'energiya': ('Куда уходит Ваша энергия · тест Kaizen Track',
                 'Почему к вечеру нет сил и что прикрыть первым. 5 зон: тело, эмоции, внимание, дело, смысл.'),
}

src = open(os.path.join(HERE, 'index.html'), encoding='utf-8').read()
for slug, (title, desc) in PAGES.items():
    s = src
    s = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, s, count=1)
    s = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>' + desc, s, count=1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\g<1>' + title, s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', r'\g<1>' + desc, s, count=1)
    s = s.replace('</head>', "<script>window.KT_PAGE='%s';</script>\n</head>" % slug, 1)
    s = re.sub(r'<body([^>]*)>', lambda m: '<body%s class="testing">' % m.group(1) if 'class=' not in m.group(1) else m.group(0), s, count=1)
    os.makedirs(os.path.join(HERE, slug), exist_ok=True)
    open(os.path.join(HERE, slug, 'index.html'), 'w', encoding='utf-8').write(s)
    print('kaizen/%s/index.html' % slug)

# Тестовая страница вкуса: копия главной + панель вариантов оформления (kaizen/vkus_addon.html).
# Не для клиентов: закрыта от поисковиков, ссылок на неё с сайта нет.
s = src
s = re.sub(r'<title>.*?</title>', '<title>Тестовая страница вкуса · Kaizen Track</title>', s, count=1)
s = s.replace('</head>', '<meta name="robots" content="noindex,nofollow">\n<script>window.KT_BASE=\'../\';</script>\n</head>', 1)
addon = open(os.path.join(HERE, 'vkus_addon.html'), encoding='utf-8').read()
s = s.replace('</body>', addon + '\n</body>', 1)
# Блок про человека из ЦА — сразу после первого экрана
person = open(os.path.join(HERE, 'vkus_person.html'), encoding='utf-8').read()
anchor = '<section class="light">\n  <div class="wrap">\n    <p class="phrase">'
assert anchor in s
s = s.replace(anchor, person + '\n' + anchor, 1)
os.makedirs(os.path.join(HERE, 'vkus'), exist_ok=True)
open(os.path.join(HERE, 'vkus', 'index.html'), 'w', encoding='utf-8').write(s)
print('kaizen/vkus/index.html')
