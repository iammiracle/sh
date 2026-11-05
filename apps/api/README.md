# Sh Backend

## Python version

Python 3.8.5

---

## Install Project
### Setup Postgres Database (just the first time)
```
$ sudo su postgres -c psql

postgres$ CREATE USER shbackend_user WITH PASSWORD 'shbackend_password';
postgres$ CREATE DATABASE shbackend_db OWNER shbackend_user ENCODING 'UTF8' LC_COLLATE = 'en_US.UTF-8' LC_CTYPE = 'en_US.UTF-8' TEMPLATE template0;
postgres$ GRANT ALL PRIVILEGES ON DATABASE shbackend_db TO shbackend_user;
postgres$ GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO shbackend_user;
postgres$ ALTER USER shbackend_user CREATEDB;
postgres$ ALTER ROLE shbackend_user SUPERUSER;
postgres$ \q

```
### Create a virtualenv (just the first time)
    $ virtualenv venv
### Install requirements
Just the first time

    $ pip install -r requirements.txt

Other times

    $ pip-sync

### Setting up environment variables for project
Copy `.env.example` to `.env` (in this folder) and fill in the values

### Migrate
    $ python manage.py migrate

### Create public tenant
    $ python manage.py create_tenant --schema_name=public --domain-domain=localhost --domain-is_primary=True

### Load data

    $ python manage.py tenant_command loaddata --schema=public fixtures/*.json
---

# Run project
## Run the project

    $ python manage.py runserver

## Run celery
    $ celery -A shbackend.celery worker --loglevel=info
    or use
    $ celery -A shbackend.celery worker --pool=solo -l info

---

## Fixtures

#### Dump data

    python manage.py dumpdata <app_name>.<model_name> --indent 2 > fixtures/<model_name>.json

#### Load data

    python manage.py loaddata fixtures/*.json

#### Load data for test

    python manage.py loaddata fixtures_test/*.json

