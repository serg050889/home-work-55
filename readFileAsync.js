import { promises as fs } from 'fs';


export async function readFileAsync(filename) {
    try {
        const content = await fs.readFile(filename, 'utf8');
        console.log('Файл успішно прочитано:', content);
        return content;
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error('Файл не існує:', filename);
        } else {
            console.error('Помилка при читанні файлу:', error);
        }
        throw error;
    }
}