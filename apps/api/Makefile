SHELL = /bin/bash

manage = venv/bin/python manage.py

host = 0
port = 8000

migrate:
	$(manage) migrate_schemas

migrations:
	$(manage) makemigrations

tenant:
	$(manage) create_tenant

run:
	$(manage) runserver $(host):$(port)

shell:
	$(manage) shell

celery:
	celery -A shbackend worker