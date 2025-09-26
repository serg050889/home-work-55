import { promises as fs } from 'fs';


export async function writeFileAsync(filename, content) {
    try {
        await fs.writeFile(filename, content, 'utf8');
        console.log('Файл успішно записано');
    } catch (error) {
        console.error('Помилка при записі файлу:', error);
        throw error;
    }
}