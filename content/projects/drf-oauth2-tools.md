---
title: drf-oauth2-tools
description: Social login for Django REST Framework, with replaceable providers and callback handlers.
date: 2025-07-10
preview: /images/projects/drf-oauth2-tools/preview.png
kind: opensource
order: 13
color: "#8f1414"
ink: light
stack: [django, drf, python]
repoUrl: https://github.com/AstralMortem/drf-oauth2-tools
docUrl: https://pypi.org/project/drf-oauth2-tools/
category: Open-source library
timeline: 1 month, 2025
---

## What it does

It adds sign-in with Google, Facebook, GitHub and Twitter to a Django REST Framework project.

```bash
pip install drf-oauth2-tools
```

- **Any session style**: JWT, Django sessions or DRF tokens
- **Your own providers and handlers**, when the ready ones do not fit
- **CSRF protection** in the sign-in flow
- **Social accounts in the Django admin**

## Quick start

Add the app and your provider keys to `settings.py`:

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

Connect the URLs and run the migrations:

```python
urlpatterns = [
    path('api/auth/', include('drf_oauth2.urls')),
]
```
