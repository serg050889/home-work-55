import { promises as fs } from 'fs';


export async function deleteFileAsync(filename) {
    try {
        await fs.unlink(filename);
        console.log('Файл успішно видалено');
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error('Файл не існує:', filename);
        } else {
            console.error('Помилка при видаленні файлу:', error);
        }
        throw error;
    }
}