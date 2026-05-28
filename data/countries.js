export const countryData = {
  "id": {
    "name": "Indonesia",
    "lang": "Indonesian",
    "maleNames": ["Budi", "Ahmad", "Rian", "Dedi", "Agus", "Hendra", "Fajar", "Rizky"],
    "femaleNames": ["Siti", "Dewi", "Indah", "Putri", "Sri", "Anisa", "Lestari", "Mega"],
    "surnames": ["Pratama", "Santoso", "Wijaya", "Kusuma", "Hidayat", "Nugroho", "Setiawan"],
    "cities": ["Jakarta", "Surabaya", "Bandung", "Medan", "Yogyakarta", "Bali"],
    "jobs": ["Software Engineer", "Digital Marketer", "Content Creator", "Cybersecurity Analyst", "Wirausaha"]
  },
  "us": {
    "name": "United States",
    "lang": "English",
    "maleNames": ["John", "Michael", "David", "James", "Robert", "William", "Chris"],
    "femaleNames": ["Mary", "Jennifer", "Linda", "Patricia", "Elizabeth", "Jessica", "Sarah"],
    "surnames": ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis"],
    "cities": ["New York", "Los Angeles", "Chicago", "Houston", "San Francisco", "Austin"],
    "jobs": ["DevOps Specialist", "Fullstack Developer", "Data Scientist", "UI/UX Designer", "Product Manager"]
  },
  "ru": {
    "name": "Russia",
    "lang": "Russian",
    "maleNames": ["Aleksandr", "Dmitry", "Sergey", "Andrey", "Alexei", "Artyom", "Ivan"],
    "femaleNames": ["Elena", "Olga", "Natalia", "Anna", "Tatiana", "Maria", "Ekaterina"],
    "surnames": ["Ivanov", "Smirnov", "Petrov", "Sidorov", "Popov", "Vasiliev"],
    "cities": ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan"],
    "jobs": ["Backend Developer", "Security Researcher", "Network Engineer", "System Administrator"]
  },
  "jp": {
    "name": "Japan",
    "lang": "Japanese",
    "maleNames": ["Hiroshi", "Takashi", "Kenji", "Takuya", "Kazuki", "Daiki", "Shota"],
    "femaleNames": ["Yuki", "Haruka", "Sakura", "Nanami", "Ai", "Mei", "Yuka"],
    "surnames": ["Sato", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Ito", "Nakamura"],
    "cities": ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya", "Fukuoka"],
    "jobs": ["Blockchain Developer", "Game Designer", "Hardware Engineer", "AI Researcher"]
  },
  "br": {
    "name": "Brazil",
    "lang": "Portuguese",
    "maleNames": ["Gabriel", "Lucas", "Matheus", "Pedro", "João", "Guilherme", "Felipe"],
    "femaleNames": ["Julia", "Ana", "Amanda", "Beatriz", "Larissa", "Mariana", "Fernanda"],
    "surnames": ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves"],
    "cities": ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Belo Horizonte"],
    "jobs": ["Frontend Engineer", "Mobile Developer", "Scrum Master", "Growth Hacker"]
  }
  // Data ini secara prosedural dapat diperluas hingga 100+ negara dengan pola fallback global
};

export const globalFallback = {
  "lang": "English",
  "maleNames": ["Alex", "Sam", "Jordan", "Taylor", "Morgan", "Chris"],
  "femaleNames": ["Casey", "Jamie", "Taylor", "Robin", "Alex", "Morgan"],
  "surnames": ["Lee", "Martin", "Gomez", "Kim", "Ali", "Patel", "Müller"],
  "cities": ["Capital City", "Metropolis", "Downtown Hub"],
  "jobs": ["Independent Researcher", "Digital Nomad", "Consultant", "Tech Enthusiast"]
};
