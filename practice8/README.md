# Практична робота №8

**Тема:** Моделювання зв’язків між сутностями та керування міграціями.

**Варіант №7:** Автозапчастини.

## Рівень 1

Налаштовано DataSource та TypeORM CLI. Створено зв’язок One-to-Many / Many-to-One між `CarModelEntity` та `AutoPartEntity`. Автоматичну синхронізацію вимкнено.

## Рівень 2

Додано зв’язок Many-to-Many із `SpecificationEntity`, проміжну таблицю `auto_part_specifications`, каскадне збереження та фільтрацію через QueryBuilder. Передбачено застосування і відкат міграцій.

## Запуск

```powershell
Copy-Item .env.example .env
npm install
docker compose up -d --wait
npm run migration:run
npm run start:dev
```

## Результати виконання

### Запуск PostgreSQL

![Docker](screenshots/01.docker.png)

### Застосування міграцій

![Migrations](screenshots/02.migrations.png)

### Відкат та повторне застосування міграції

![Revert](screenshots/03.revert.png)

![Run](screenshots/04.run.png)

### Запуск сервера

![Start](screenshots/05.start.png)

### Створення моделі автомобіля

![Model](screenshots/06.model.png)

### Створення автозапчастини

![Create](screenshots/07.create.png)

### Отримання пов’язаних даних

![Find](screenshots/08.find.png)

### Фільтрація за характеристикою

![Filter](screenshots/09.filter.png)

## Висновок

Реалізовано реляційні зв’язки між сутностями, керування схемою PostgreSQL через міграції та фільтрацію пов’язаних даних засобами TypeORM.
