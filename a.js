import { Command } from 'commander';

const program = new Command();

program
    .name('string-util')
    .description('Утилита для работы со строками')
    .version('1.0.0');

program
    .command('join')
    .description('Соединяет две строки через коннектор')
    .argument('<first>', 'первая строка')
    .argument('<second>', 'вторая строка')
    .option('-c, --connector <string>', 'строка-разделитель', ' ') 
    .action((first, second, options) => {
    const result = `${first}${options.connector}${second}`;
    console.log(result);
    });

program.parse();

