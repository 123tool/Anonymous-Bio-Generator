import { countryData, globalFallback } from '../data/countries.js';
import { bioTemplates } from '../data/templates.js';

export class BioGenerator {
  /**
   * Mengambil atau menghasilkan data negara secara dinamis
   */
  getCountryContext(countryInput) {
    const key = countryInput.toLowerCase().trim();
    
    // Cari berdasarkan key (id, us, jp, dll) atau berdasarkan nama lengkap negara
    let data = countryData[key];
    
    if (!data) {
      data = Object.values(countryData).find(
        c => c.name.toLowerCase() === key
      );
    }

    // Jika negara tidak terdaftar, buat generator dinamis (Prosedural Fallback)
    if (!data) {
      // Mengkapitalisasi huruf pertama input untuk nama negara formal
      const formattedCountry = countryInput.charAt(0).toUpperCase() + countryInput.slice(1);
      return {
        name: formattedCountry,
        lang: globalFallback.lang,
        maleNames: globalFallback.maleNames,
        femaleNames: globalFallback.femaleNames,
        surnames: globalFallback.surnames,
        cities: [`${formattedCountry} Prime City`, `${formattedCountry} Capital`],
        jobs: globalFallback.jobs
      };
    }

    return data;
  }

  /**
   * Mengacak item dari array
   */
  getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  /**
   * Generator Utama Bio Anonimitas
   */
  generate({ country, gender, category }) {
    const ctx = this.getCountryContext(country);
    
    // Tentukan nama berdasarkan gender
    let chosenName = "";
    const g = gender.toLowerCase();
    if (g === 'male' || g === 'l') {
      chosenName = this.getRandomElement(ctx.maleNames);
    } else if (g === 'female' || g === 'p') {
      chosenName = this.getRandomElement(ctx.femaleNames);
    } else {
      // Gabungan jika gender acak/netral
      const allNames = [...ctx.maleNames, ...ctx.femaleNames];
      chosenName = this.getRandomElement(allNames);
    }

    const surname = this.getRandomElement(ctx.surnames);
    const city = this.getRandomElement(ctx.cities);
    const job = this.getRandomElement(ctx.jobs);

    // Ambil template berdasarkan kategori
    const categoryGroup = bioTemplates.find(t => t.category === category) || bioTemplates[0];
    const template = this.getRandomElement(categoryGroup.templates);

    // Inject data ke dalam template (Kloning Kontekstual)
    const bioText = template
      .replace(/{name}/g, chosenName)
      .replace(/{surname}/g, surname)
      .replace(/{city}/g, city)
      .replace(/{country}/g, ctx.name)
      .replace(/{job}/g, job);

    return {
      status: "Success",
      identity: {
        fullName: `${chosenName} ${surname}`,
        gender: g === 'male' || g === 'l' ? 'Male' : (g === 'female' || g === 'p' ? 'Female' : 'Anonymous'),
        origin: ctx.name,
        city: city,
        occupation: job,
        language: ctx.lang
      },
      generatedBio: bioText
    };
  }
}
