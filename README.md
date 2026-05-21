<p align="center">
  <img src="https://img.shields.io/npm/v/secheaders?style=for-the-badge&color=3b82f6" alt="npm version"/>
  <img src="https://img.shields.io/npm/dm/secheaders?style=for-the-badge&color=3b82f6" alt="npm downloads"/>
  <img src="https://img.shields.io/github/actions/workflow/status/bitplugg/secheaders-sdk/ci.yml?style=for-the-badge" alt="CI"/>
  <img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="MIT"/>
</p>

<br/>

<div align="center">
  <h1>🛡️ SecHeaders SDK</h1>
  <p>
    <strong>Node.js & Python клиент для SecHeaders API</strong><br/>
    32 метода для анализа безопасности веб-сайтов.<br/>
    HTTP-заголовки, DNS, SSL, TLS, CORS, CSP, WHOIS и многое другое.
  </p>
  <p>
    <a href="#-установка"><strong>📦 Установка</strong></a> ·
    <a href="#-быстрый-старт"><strong>🚀 Быстрый старт</strong></a> ·
    <a href="#-полная-документация"><strong>📖 Документация</strong></a> ·
    <a href="#-cli"><strong>💻 CLI</strong></a>
  </p>
</div>

---

## 📦 Установка

```bash
npm install secheaders
# или
yarn add secheaders
# или
pnpm add secheaders
```

### Python

```bash
pip install secheaders
```

```python
from secheaders import SecHeaders

api = SecHeaders()
result = api.scan('https://example.com')
print(result.grade)
```

---

## 🚀 Быстрый старт

```typescript
import { SecHeaders } from 'secheaders'

const api = new SecHeaders()

// HTTP-заголовки
const scan = await api.scan('https://google.com')
console.log(scan.grade) // "D"

// DNS
const dns = await api.dns('google.com', 'A,MX,TXT')
console.log(dns.records.A[0].value) // "142.250.185.78"

// JWT
const jwt = await api.jwt('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...')
console.log(jwt.payload)

// Мониторинг
const monitor = await api.monitor(['https://google.com', 'https://github.com'])
console.log(monitor.summary)
```

---

## 📖 Полная документация

<details>
<summary><strong>1. scan(url)</strong> — HTTP-заголовки безопасности</summary>

```typescript
const result = await api.scan('https://example.com')
// result.grade        "A" | "B" | "C" | "D" | "E" | "F"
// result.overallScore 6
// result.maxScore     11
// result.status       200
// result.headers      HeaderCheck[]
```
</details>

<details>
<summary><strong>2. batch(urls[])</strong> — Массовое сканирование</summary>

```typescript
const result = await api.batch(['https://google.com', 'https://github.com'])
// result.total    2
// result.results  [{ url, status, grade, overallScore, maxScore }]
```
</details>

<details>
<summary><strong>3. compare(a, b)</strong> — Сравнение</summary>

```typescript
const result = await api.compare('https://google.com', 'https://yahoo.com')
// result.a  ScanResult
// result.b  ScanResult
```
</details>

<details>
<summary><strong>4. dns(domain, types?)</strong> — DNS-запросы</summary>

```typescript
const result = await api.dns('google.com', 'A,MX,TXT')
// result.domain  "google.com"
// result.records.A[0].value  "142.250.185.78"
// result.records.MX[0].value "30 alt2.aspmx.l.google.com."
```
</details>

<details>
<summary><strong>5–32. Все методы</strong></summary>

| № | Метод | Описание |
|---|---|---|
| 5 | `ssl(url)` | HTTPS, HSTS |
| 6 | `tls(url)` | HTTP/2, HTTP/3 |
| 7 | `cors(url)` | CORS-заголовки |
| 8 | `cookies(url)` | Cookie-безопасность |
| 9 | `mixed(url)` | Mixed Content |
| 10 | `redirects(url)` | Цепочка редиректов |
| 11 | `gzip(url)` | GZIP / Brotli |
| 12 | `csp(url)` | CSP-директивы |
| 13 | `cspEval(url)` | CSP-оценка |
| 14 | `pwa(url)` | PWA-валидация |
| 15 | `subdomains(domain)` | Поддомены |
| 16 | `email(domain)` | SPF/DKIM/DMARC |
| 17 | `server(url)` | Серверное ПО |
| 18 | `pageInfo(url)` | Мета-информация |
| 19 | `cdn(url)` | CDN-детектор |
| 20 | `schema(url)` | JSON-LD |
| 21 | `whois(domain)` | WHOIS |
| 22 | `preview(url)` | Open Graph |
| 23 | `sri(url)` | SRI-валидация |
| 24 | `sriGen(url, algo?)` | SRI-генерация |
| 25 | `methods(url)` | HTTP-методы |
| 26 | `contrast(fg, bg)` | WCAG-контраст |
| 27 | `encode(input)` | Base64/URL кодирование |
| 28 | `decode(input)` | Base64/URL декодирование |
| 29 | `hash(input, algo?)` | SHA-хеширование |
| 30 | `jwt(token)` | JWT декодирование |
| 31 | `pretty(input)` | JSON/XML форматирование |
| 32 | `ping(url)` | Доступность |
| 33 | `monitor(urls[])` | Мониторинг |

</details>

---

## 💻 CLI

```bash
# Через npx (без установки)
npx secheaders scan https://example.com
npx secheaders dns google.com A,MX,TXT
npx secheaders jwt eyJhbGciOiJIUzI1NiIs...
npx secheaders email google.com

# После установки
secheaders scan https://github.com
secheaders monitor https://google.com,https://github.com
```

### Полная справка

```bash
secheaders

  scan    <url>              Сканировать заголовки безопасности
  dns     <domain> [types]   DNS-запросы
  ssl     <url>              SSL / HTTPS
  tls     <url>              TLS / HTTP/2 / HTTP/3
  cors    <url>              CORS проверка
  csp     <url>              CSP-анализ
  whois   <domain>           WHOIS
  email   <domain>           SPF/DKIM/DMARC
  ping    <url>              Проверка доступности
  hash    <string> [algo]    SHA-хеширование
  jwt     <token>            Декодирование JWT
  preview <url>              Open Graph
  batch   <url1,url2,...>    Массовое сканирование
  monitor <url1,url2,...>    Мониторинг
  help                        Показать справку
```

---

## 🐍 Python SDK

```bash
pip install secheaders
```

```python
from secheaders import SecHeaders

api = SecHeaders()

# Сканирование
result = api.scan('https://example.com')
print(result.grade, result.overall_score)

# DNS
dns = api.dns('google.com', 'A,MX')
for record in dns.records['A']:
    print(record.value)

# JWT
jwt = api.jwt('eyJhbGciOiJIUzI1NiIs...')
print(jwt.payload)

# Мониторинг
monitor = api.monitor(['https://google.com', 'https://github.com'])
print(monitor.summary)
```

---

## 🔧 Кастомный URL

```typescript
// Локальная разработка
const api = new SecHeaders('http://localhost:3000')

// Другой сервер
const api = new SecHeaders('https://secheaders.example.com')
```

---

## ⚙️ Разработка

```bash
git clone https://github.com/bitplugg/secheaders-sdk
cd secheaders-sdk
npm install
npm run build    # сборка dist/
npm test         # запуск тестов
```

---

## 📄 License

MIT © 2026 bitplugg

---

<div align="center">
  <p>
    <a href="https://github.com/bitplugg/secheaders-sdk">GitHub</a> ·
    <a href="https://www.npmjs.com/package/secheaders">npm</a> ·
    <a href="https://pypi.org/project/secheaders">PyPI</a> ·
    <a href="https://zxc-r1spclf9a-bitplugg.vercel.app">Демо</a>
  </p>
</div>
