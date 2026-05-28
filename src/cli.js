import inquirer from 'inquirer';
import chalk from 'chalk';
import { BioGenerator } from './generator.js';
import { bioTemplates } from '../data/templates.js';

const generator = new BioGenerator();

async function main() {
  console.clear();
  console.log(chalk.cyan.bold('=============================================='));
  console.log(chalk.magenta.bold('       ANONYMOUS BIO GENERATOR PRO v1.0       '));
  console.log(chalk.blue.bold('     Identity Cloner for 100+ Countries       '));
  console.log(chalk.cyan.bold('==============================================\n'));

  const questions = [
    {
      type: 'input',
      name: 'country',
      message: 'Masukkan Nama Negara / Kode Negara (Contoh: Indonesia, US, Japan, Russia):',
      validate: (value) => value.trim() !== '' ? true : 'Negara tidak boleh kosong!'
    },
    {
      type: 'list',
      name: 'gender',
      message: 'Pilih Jenis Kelamin target bio:',
      choices: [
        { name: 'Male (Laki-laki)', value: 'male' },
        { name: 'Female (Perempuan)', value: 'female' },
        { name: 'Random / Mixed', value: 'random' }
      ]
    },
    {
      type: 'list',
      name: 'category',
      message: 'Pilih Tipe/Kategori Biografi:',
      choices: bioTemplates.map(t => t.category)
    }
  ];

  try {
    const answers = await inquirer.prompt(questions);
    
    console.log(chalk.yellow('\n[+] Sedang mengkloning pola biografi valid...'));
    
    const result = generator.generate(answers);
    
    setTimeout(() => {
      console.log(chalk.green.bold('\n================ RESULT IDENTITY ================\n'));
      console.log(`${chalk.white.bold('Nama Palsu   :')} ${chalk.green(result.identity.fullName)}`);
      console.log(`${chalk.white.bold('Gender       :')} ${chalk.green(result.identity.gender)}`);
      console.log(`${chalk.white.bold('Negara Asal  :')} ${chalk.green(result.identity.origin)}`);
      console.log(`${chalk.white.bold('Kota Basis   :')} ${chalk.green(result.identity.city)}`);
      console.log(`${chalk.white.bold('Pekerjaan    :')} ${chalk.green(result.identity.occupation)}`);
      console.log(`${chalk.white.bold('Bahasa Utama :')} ${chalk.green(result.identity.language)}`);
      console.log(chalk.green.bold('\n================ GENERATED BIO ================'));
      console.log(chalk.white.bgHex('#222222').bold(`\n "${result.generatedBio}" \n`));
      console.log(chalk.green.bold('================================================'));
      
      backToMenu();
    }, 800);

  } catch (error) {
    console.error(chalk.red('\n[!] Terjadi kesalahan:'), error);
  }
}

async function backToMenu() {
  const ask = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'repeat',
      message: 'Apakah ingin generate bio lain?',
      default: true
    }
  ]);

  if (ask.repeat) {
    main();
  } else {
    console.log(chalk.magenta.bold('\nTerima kasih telah menggunakan SPY-E Tools. Tetap Anonim! 😎\n'));
    process.exit(0);
  }
}

main();
