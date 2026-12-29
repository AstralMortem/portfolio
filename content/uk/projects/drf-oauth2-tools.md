---
title: drf-oauth2-tools
description: Вхід через соцмережі для Django REST Framework зі змінними провайдерами та обробниками.
category: Бібліотека з відкритим кодом
timeline: 1 місяць, 2025
---

## Що це

Бібліотека додає до проєкту на Django REST Framework вхід через Google, Facebook, GitHub і Twitter.

```bash
pip install drf-oauth2-tools
```

- **Будь-який тип сесії**: JWT, сесії Django або токени DRF
- **Власні провайдери й обробники**, якщо готові не підходять
- **Захист від CSRF** під час входу
- **Соціальні акаунти в адмінці Django**

## Швидкий старт

Додайте застосунок і ключі провайдера в `settings.py`:

```python
INSTALLED_APPS = [
    # ...
    'rest_framework',
    'drf_oauth2',
]

OAUTH_PROVIDERS = {
    'GOOGLE': {
        'CLIENT_ID': 'your-google-client-id',
        'CLIENT_SECRET': 'your-google-client-secret',
    },
}
```

Підключіть адреси й виконайте міграції:

```python
urlpatterns = [
    path('api/auth/', include('drf_oauth2.urls')),
]
```
