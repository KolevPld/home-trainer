# 🏋️ Домашен Тренинг

Интерактивна карта с упражнения за тонус и кръвообращение.

## Инсталация

```bash
npm install
```

## Стартиране локално

```bash
npm run dev
```

## Качване в GitHub Pages

### 1. Създай repo в GitHub
Отиди на github.com → New repository → Име: `home-trainer`

### 2. Свържи проекта
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/KolevPld/home-trainer.git
git push -u origin main
```

### 3. Deploy
```bash
npm run deploy
```

Сайтът ще е достъпен на:
**https://kolevpld.github.io/home-trainer/**

## Бележка
При промяна на repo името, обнови `homepage` в `package.json` и `base` в `vite.config.js`.
