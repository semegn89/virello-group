# Как залить проект на GitHub

Репозиторий уже инициализирован, первый коммит сделан. Осталось создать репозиторий на GitHub и отправить код.

## Вариант 1: Через сайт GitHub

1. Зайди на [github.com/new](https://github.com/new).
2. **Repository name:** например `verello` или `virello-group`.
3. Выбери **Public**, не добавляй README / .gitignore (уже есть в проекте).
4. Нажми **Create repository**.
5. В терминале выполни (подставь свой логин и имя репо):

```bash
cd /Users/grigorijs/verello
git remote add origin https://github.com/ТВОЙ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ.git
git branch -M main
git push -u origin main
```

Если используешь SSH:

```bash
git remote add origin git@github.com:ТВОЙ_ЛОГИН/ИМЯ_РЕПОЗИТОРИЯ.git
git push -u origin main
```

## Вариант 2: Через GitHub CLI (после повторной авторизации)

```bash
gh auth login -h github.com
cd /Users/grigorijs/verello
gh repo create verello --public --source=. --remote=origin --push
```

Команда создаст репозиторий `verello` и сразу отправит туда код.
