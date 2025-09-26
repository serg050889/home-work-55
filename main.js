import { writeFileAsync } from './writeFileAsync.js';
import { readFileAsync } from './readFileAsync.js';
import { deleteFileAsync } from './deleteFileAsync.js';

(async () => {
    try {
        // 1. Запис у файл
        await writeFileAsync('example.txt', 'Привіт, це тестовий файл!');

        // 2. Читання з файлу
        const content = await readFileAsync('example.txt');
        console.log('Прочитаний вміст (main.js):', content);

        // 3. Видалення файлу
        await deleteFileAsync('example.txt');
    } catch (error) {
        console.error('Помилка у main.js:', error.message);
    }
})();