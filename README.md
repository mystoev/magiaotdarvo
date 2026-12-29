# Official magiaotdarvo.com website

## Author's woodcarvings and eco-products by Didi Georgieva 

[magiaotdarvo.com](https://magiaotdarvo.com/)

# Getting Started

## Requirements
- PHP v8.5.1
- Node.js v20.19.6
- MySQL instance

## Setup
```
npm run generate:data
npm run generate:sql
mysql <repo>/scripts/categories.sql
mysql <repo>/scripts/products.sql
```

## .env.local
```
SERVER=localhost
USERNAME=root
PASSWORD=
DATABASE=magiaotdarvo
# Optional - for administrative section
TOKEN=""
ADMIN_USERNAME=""
ADMIN_PASSWORD=""

```

## How to Use

```
npm install
npm run php
npm run dev
```

`npm run build` creates a development build in `dist/`; `npm run build:prod` creates the production build.

# Image modification guideliness

## To update cover images

```shell
mogrify -geometry x600 cover.jpg
```
