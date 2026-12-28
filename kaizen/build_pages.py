"""Собирает отдельные страницы тестов из kaizen/index.html.

Запуск после любой правки index.html:  python3 kaizen/build_pages.py
Каждая страница — копия сайта, которая сразу открывает свой тест
(window.KT_PAGE), со своим заголовком и описанием для ссылок.
"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = {
    'testy': ('Бесплатные тесты Kaizen Track',
              'Четыре теста по 2–3 минуты: что просело, почему цели не доживают до весны, куда уходят силы и кто у руля.'),
    'karta': ('Колесо жизни: что у Вас просело · тест Kaizen Track',
              '8 сфер жизни за 3 минуты. Увидите, какая тянет вниз остальные и с чего начать.'),
    'fevral': ('Дойдёте ли Вы до своих годовых целей? · тест Kaizen Track',
               'За 3 минуты покажет, на чём именно Вы срываетесь: источник целей, формулировка, план или ритм.'),
    'energiya': ('Куда уходит Ваша энергия · тест Kaizen Track',
                 'Почему к вечеру нет сил и что прикрыть первым. 5 зон: тело, эмоции, внимание, дело, смысл.'),
    'rul': ('Кто у руля Вашей жизни · тест Kaizen Track',
            '12 вопросов, 2 минуты. Какая из трёх ролей ведёт Вашу жизнь, а какая молчит.'),
}

src = open(os.path.join(HERE, 'index.html'), encoding='utf-8').read()
for slug, (title, desc) in PAGES.items():
    s = src
    s = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, s, count=1)
    s = re.sub(r'(<meta name="description" content=")[^"]*', r'\g<1>' + desc, s, count=1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', r'\g<1>' + title, s, count=1)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', r'\g<1>' + desc, s, count=1)
    s = s.replace('</head>', "<script>window.KT_PAGE='%s';</script>\n</head>" % slug, 1)
    s = re.sub(r'<body([^>]*)>', lambda m: '<body%s class="%s">' % (m.group(1), 'hub' if slug == 'testy' else 'testing') if 'class=' not in m.group(1) else m.group(0), s, count=1)
    os.makedirs(os.path.join(HERE, slug), exist_ok=True)
    open(os.path.join(HERE, slug, 'index.html'), 'w', encoding='utf-8').write(s)
    print('kaizen/%s/index.html' % slug)
