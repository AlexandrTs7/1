# Где живёт сайт kaizen-track.pro

Сайт клуба (папка `kaizen/` этого репозитория) лежит на хостинге hoster.kz
(Plesk pkz25.hoster.kz, подписка bonmio-food.kz, тариф «Эконом-1»).
Домен kaizen-track.pro добавлен в ту же подписку, файлы приходят из GitHub
через Plesk → kaizen-track.pro → Git (репозиторий `1.git`).

- Корень сайта: `/kaizen-track.pro/kaizen` (главная клуба), тесты — `/testy/` (все тесты), `/karta/`, `/fevral/`, `/energiya/`, `/rul/`; все собирает build_pages.py.
- Обновить сайт: Plesk → kaizen-track.pro → Git → «Получить сейчас»
  (после правок и пересборки `python3 kaizen/build_pages.py`).
- DNS: домен на ns1–ns3.hoster.kz, A-записи kaizen-track.pro и www → IP сервера Plesk.
- HTTPS: Plesk → kaizen-track.pro → SSL/TLS → Let's Encrypt.

- Практики «Итоги 2026» для участников клуба: `/itogi/` (папка `kaizen/itogi/`, закрыта от поисковиков, ссылку давать только участникам).

Ссылки для роликов: `https://kaizen-track.pro/rul/?src=КОДОВОЕ_СЛОВО`.
