export const PHP_FOLDER = 'src/php';
export const ADD_FILE = 'add.php';
export const UPDATE_FILE = 'update.php';
export const UPLOAD_FILE = 'upload-images.php';
export const IS_PROD = process.env.NODE_ENV == 'production';
export const LOCAL_SERVER = 'http://localhost:8000/';
export const WEBSITE =
  process.env.NODE_ENV == 'production' ? 'https://magiaotdarvo.com' : 'http://localhost:8080';
export const CATEGORIES_MAP = {
  kids: 'За децата',
  jewery: 'Бижута',
  eco: 'Еко изделия',
  books: 'Книги и тефтери',
  icons: 'Икони и кръстове',
  art: 'Пана',
  candles: 'Свещници',
  signs: 'Табели',
  boxes: 'Кутии',
  keyholders: 'Ключодържатели',
  photoframes: 'Рамки за снимки',
  other: 'Други'
};
