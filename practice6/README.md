# Практична робота № 6

**Тема:** Валідація вхідних даних та обробка запитів у NestJS

**Варіант № 7 — автозапчастини**

## Мета роботи

Опанувати валідацію DTO, очищення вхідних даних та логування HTTP-запитів у NestJS.

## Рівень 1. Валідація DTO

Для ресурсу `/auto-parts` створено CreateAutoPartDto та UpdateAutoPartDto. Глобальний ValidationPipe використовує `whitelist`, `forbidNonWhitelisted` і `transform`.

| Поле | Правила |
| --- | --- |
| title | IsString, IsNotEmpty |
| price | IsNumber, IsPositive |
| oemCode | IsString, Length(6, 20) |
| condition | NEW або REFURBISHED |
| carBrand | IsString, IsNotEmpty |

Для часткового оновлення поля позначені IsOptional. Некоректні дані та невідомі властивості відхиляються зі статусом 400.

## Рівень 2. Custom Pipe та Middleware

TrimPipe рекурсивно очищує рядки в об’єктах і масивах перед валідацією. HttpLoggingMiddleware фіксує метод, URL, статус відповіді, IP та тривалість обробки запиту.

## Маршрути

| Метод | Шлях | Призначення |
| --- | --- | --- |
| GET | /auto-parts | Список |
| GET | /auto-parts/:id | Один запис |
| POST | /auto-parts | Створення |
| PATCH | /auto-parts/:id | Оновлення |
| DELETE | /auto-parts/:id | Видалення |

Дані зберігаються в оперативній пам’яті. Запити для перевірки містяться у `requests.http`.

## Запуск

```bash
npm install
npm run start:dev
```

## Результати виконання

### Запуск сервера

![Запуск](screenshots/01-start.png)

### Створення запису та очищення пробілів — 201 Created

![Створення](screenshots/02-create.png)

### Некоректна ціна — 400 Bad Request

![Валідація](screenshots/03-validation.png)

### Заборонене поле — 400 Bad Request

![Зайве поле](screenshots/04-whitelist.png)

### Перевірка OEM-коду та стану запчастини

![Правила варіанта](screenshots/05-variant.png)

### Логування HTTP-запитів

![Логи](screenshots/06-logs.png)

## Висновок

Реалізовано перші два рівні роботи: перевірку DTO, санітизацію текстових даних та логування HTTP-запитів.
