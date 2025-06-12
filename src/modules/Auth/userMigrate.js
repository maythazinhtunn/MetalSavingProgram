const axios = require('axios');

// Full list of users should be placed here
const users = [
    
    // {
    //     "username": "De Guzman Ganiel John Espiritu",
    //     "email": "ganiel.deguzman@gmail.com",
    //     "password": "password123",
    //     "phone_number": "93365382",
    //     "first_name": "De Guzman Ganiel John Espiritu",
    //     "last_name": ""
    // },
    // {
    //     "username": "Divya Kedia Poddar",
    //     "email": "s.poddar@gmail.com",
    //     "password": "password123",
    //     "phone_number": "659753560",
    //     "first_name": "Divya Kedia Poddar",
    //     "last_name": ""
    // },
    // {
    //     "username": "Ee Soon Sen",
    //     "email": "andrewee1979@gmail.com",
    //     "password": "password123",
    //     "phone_number": "88838089",
    //     "first_name": "Ee Soon Sen",
    //     "last_name": ""
    // },
    // {
    //     "username": "Elke Helen Blight",
    //     "email": "ehblight@proton.me",
    //     "password": "password123",
    //     "phone_number": "427866831",
    //     "first_name": "Elke Helen Blight",
    //     "last_name": ""
    // },
    // {
    //     "username": "Eric Howard Berlin",
    //     "email": "ebxx56@gmail.com",
    //     "password": "password123",
    //     "phone_number": "84767739650",
    //     "first_name": "Eric Howard Berlin",
    //     "last_name": ""
    // },
    // {
    //     "username": "Faizah Binte Idrus",
    //     "email": "umi_rayyan@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "97959474",
    //     "first_name": "Faizah Binte Idrus",
    //     "last_name": ""
    // },
    // {
    //     "username": "Fatemehghazalnaz Sharifonnasabi",
    //     "email": "giselnaz@icloud.com",
    //     "password": "password123",
    //     "phone_number": "82669090",
    //     "first_name": "Fatemehghazalnaz Sharifonnasabi",
    //     "last_name": ""
    // },
    // {
    //     "username": "Goh Ji Dian, Amos",
    //     "email": "amosgoh85@gmail.com",
    //     "password": "password123",
    //     "phone_number": "90031139",
    //     "first_name": "Goh Ji Dian, Amos",
    //     "last_name": ""
    // },
    // {
    //     "username": "Goh Yih Jau",
    //     "email": "jaujaubinks@yahoo.com",
    //     "password": "password123",
    //     "phone_number": "6596460407",
    //     "first_name": "Goh Yih Jau",
    //     "last_name": ""
    // },
    // {
    //     "username": "Govin Raj S/O P Vijayan",
    //     "email": "jar_nivog4@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "97844669",
    //     "first_name": "Govin Raj S/O P Vijayan",
    //     "last_name": ""
    // },
    // {
    //     "username": "Hanim Binte Ibrahim",
    //     "email": "hanim.ib6@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "97342438",
    //     "first_name": "Hanim Binte Ibrahim",
    //     "last_name": ""
    // },
    // {
    //     "username": "Hnin Lwin Lwin San",
    //     "email": "hninlwinlwinsan.sg@gmail.com",
    //     "password": "password123",
    //     "phone_number": "86158175",
    //     "first_name": "Hnin Lwin Lwin San",
    //     "last_name": ""
    // },
    // {
    //     "username": "Horemans Jan Hilde G",
    //     "email": "janhoremans0612@gmail.com",
    //     "password": "password123",
    //     "phone_number": "+65 81353256",
    //     "first_name": "Horemans Jan Hilde G",
    //     "last_name": ""
    // },
    // {
    //     "username": "Ibrahim Bin Ahmad",
    //     "email": "ibah.61@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "96447256",
    //     "first_name": "Ibrahim Bin Ahmad",
    //     "last_name": ""
    // },
    // {
    //     "username": "Idamurni Binte Jamari",
    //     "email": "idamurni.yms@gmail.com",
    //     "password": "password123",
    //     "phone_number": "87361570",
    //     "first_name": "Idamurni Binte Jamari",
    //     "last_name": ""
    // },
    // {
    //     "username": "Irene See Yi Xuan",
    //     "email": "cottagekiddy@yahoo.com.sg",
    //     "password": "password123",
    //     "phone_number": "6598245479",
    //     "first_name": "Irene See Yi Xuan",
    //     "last_name": ""
    // },
    // {
    //     "username": "Jolyn Ngo Pei Xian (Wu Peixian)",
    //     "email": "jolyngo@gmail.com",
    //     "password": "password123",
    //     "phone_number": "6581889754",
    //     "first_name": "Jolyn Ngo Pei Xian (Wu Peixian)",
    //     "last_name": ""
    // },
    // {
    //     "username": "Kartina Binte Johari & Ariq Saif bin Qhairul Asyran",
    //     "email": "t.na_kat@yahoo.com",
    //     "password": "password123",
    //     "phone_number": "6592336193",
    //     "first_name": "Kartina Binte Johari & Ariq Saif bin Qhairul Asyran",
    //     "last_name": ""
    // },
    // {
    //     "username": "Kassim Bin Kudsi",
    //     "email": "ibnukudsi@gmail.com",
    //     "password": "password123",
    //     "phone_number": "94562437",
    //     "first_name": "Kassim Bin Kudsi",
    //     "last_name": ""
    // },
    // {
    //     "username": "Khay Mar Tin",
    //     "email": "khaymartin1@yahoo.com.sg",
    //     "password": "password123",
    //     "phone_number": "88246829",
    //     "first_name": "Khay Mar Tin",
    //     "last_name": ""
    // },
    // {
    //     "username": "Kho Bao Ren",
    //     "email": "ansonkhobr@gmail.com",
    //     "password": "password123",
    //     "phone_number": "6592331520",
    //     "first_name": "Kho Bao Ren",
    //     "last_name": ""
    // },
    // {
    //     "username": "Khoo Xiaofen",
    //     "email": "kxf09@yahoo.com.sg",
    //     "password": "password123",
    //     "phone_number": "97847050",
    //     "first_name": "Khoo Xiaofen",
    //     "last_name": ""
    // },
    // {
    //     "username": "Koek Karen Jude",
    //     "email": "koekiejude@gmail.com",
    //     "password": "password123",
    //     "phone_number": "98791495",
    //     "first_name": "Koek Karen Jude",
    //     "last_name": ""
    // },
    // {
    //     "username": "Lau Hong Kwang",
    //     "email": "leisurecom@gmail.com",
    //     "password": "password123",
    //     "phone_number": "91264008",
    //     "first_name": "Lau Hong Kwang",
    //     "last_name": ""
    // },
    // {
    //     "username": "Lew Yong Song, Fabian",
    //     "email": "songfabian@gmail.com",
    //     "password": "password123",
    //     "phone_number": "98163229",
    //     "first_name": "Lew Yong Song, Fabian",
    //     "last_name": ""
    // },
    // {
    //     "username": "Lim Yi Ting",
    //     "email": "vivienlim821@gmail.com",
    //     "password": "password123",
    //     "phone_number": "92361589",
    //     "first_name": "Lim Yi Ting",
    //     "last_name": ""
    // },
    // {
    //     "username": "Loh Vennesa",
    //     "email": "venloh@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "6581235449",
    //     "first_name": "Loh Vennesa",
    //     "last_name": ""
    // },
    // {
    //     "username": "Martin David O'Donnell",
    //     "email": "martinomartino@gmail.com",
    //     "password": "password123",
    //     "phone_number": "94874130",
    //     "first_name": "Martin David O'Donnell",
    //     "last_name": ""
    // },
    // {
    //     "username": "Mehra Raghu Surinder",
    //     "email": "mehrarag@gmail.com",
    //     "password": "password123",
    //     "phone_number": "90691345",
    //     "first_name": "Mehra Raghu Surinder",
    //     "last_name": ""
    // },
    // {
    //     "username": "Michelle Tan",
    //     "email": "lovelyrabbit1133@gmail.com",
    //     "password": "password123",
    //     "phone_number": "91901133",
    //     "first_name": "Michelle Tan",
    //     "last_name": ""
    // },
    // {
    //     "username": "Mohamad Alif Bin Amat Zailani",
    //     "email": "alifzailani@outlook.com",
    //     "password": "password123",
    //     "phone_number": "6591094130",
    //     "first_name": "Mohamad Alif Bin Amat Zailani",
    //     "last_name": ""
    // },
    // {
    //     "username": "Mohammad Hisham Bin Asin",
    //     "email": "hisham_asin@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "'+6591452596",
    //     "first_name": "Mohammad Hisham Bin Asin",
    //     "last_name": ""
    // },
    // {
    //     "username": "Mohammad Raizal Bin Mohd Rahim",
    //     "email": "ijai75@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "'+6597997495",
    //     "first_name": "Mohammad Raizal Bin Mohd Rahim",
    //     "last_name": ""
    // },
    // {
    //     "username": "Muhammad Azri Andika",
    //     "email": "azri_andika@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "86148554",
    //     "first_name": "Muhammad Azri Andika",
    //     "last_name": ""
    // },
    // {
    //     "username": "Muhammad Hafeez Bin Yahya",
    //     "email": "m.hafeezyahya@gmail.com",
    //     "password": "password123",
    //     "phone_number": "83384657",
    //     "first_name": "Muhammad Hafeez Bin Yahya",
    //     "last_name": ""
    // },
    // {
    //     "username": "Muhammad Iskandar Bin Abdullah",
    //     "email": "is_bb.inc@hotmail.com",
    //     "password": "password123",
    //     "phone_number": "87528722",
    //     "first_name": "Muhammad Iskandar Bin Abdullah",
    //     "last_name": ""
    // },
    // {
    //     "username": "Muhammad Khairi Bin Mahmood",
    //     "email": "kyeryi247@gmail.com",
    //     "password": "password123",
    //     "phone_number": "6584820427",
    //     "first_name": "Muhammad Khairi Bin Mahmood",
    //     "last_name": ""
    // },
    // {
    //     "username": "Muhammad Ozalis Bin Omar",
    //     "email": "",
    //     "password": "password123",
    //     "phone_number": "nan",
    //     "first_name": "Muhammad Ozalis Bin Omar",
    //     "last_name": ""
    // },
    // {
    //     "username": "Muhammad Ridhuan Bin Abdol Mutalib",
    //     "email": "ridnorma15@gmail.com",
    //     "password": "password123",
    //     "phone_number": "6591874965",
    //     "first_name": "Muhammad Ridhuan Bin Abdol Mutalib",
    //     "last_name": ""
    // },
    // {
    //     "username": "Nagasamy Udayar Janakiraman",
    //     "email": "nagajani@gmail.com",
    //     "password": "password123",
    //     "phone_number": "96352689",
    //     "first_name": "Nagasamy Udayar Janakiraman",
    //     "last_name": ""
    // },
    {
        "username": "Narayanaswamy Sathyan",
        "email": "Narayanaswamy",
        "password": "password123",
        "phone_number": "nan",
        "first_name": "Narayanaswamy Sathyan",
        "last_name": ""
    },
    {
        "username": "Narita Cheah Su Lyn",
        "email": "narita.cheah@gmail.com",
        "password": "password123",
        "phone_number": "90902562",
        "first_name": "Narita Cheah Su Lyn",
        "last_name": ""
    },
    {
        "username": "Nathan Joshua Aaron",
        "email": "josh_nathan97@yahoo.com.sg",
        "password": "password123",
        "phone_number": "92379646",
        "first_name": "Nathan Joshua Aaron",
        "last_name": ""
    },
    {
        "username": "Nur Aishah Binte ABD Malek",
        "email": "aishahmalekx@gmail.com",
        "password": "password123",
        "phone_number": "6597820613",
        "first_name": "Nur Aishah Binte ABD Malek",
        "last_name": ""
    },
    {
        "username": "Nur Jihan Binte Jamil",
        "email": "ms.nurjihan@gmail.com",
        "password": "password123",
        "phone_number": "85118350",
        "first_name": "Nur Jihan Binte Jamil",
        "last_name": ""
    },
    {
        "username": "Nurul Ameerah Binte Abdul Latiff",
        "email": "ellmeera@live.com",
        "password": "password123",
        "phone_number": "94515483",
        "first_name": "Nurul Ameerah Binte Abdul Latiff",
        "last_name": ""
    },
    {
        "username": "Omar Mukthar",
        "email": "Omar",
        "password": "password123",
        "phone_number": "nan",
        "first_name": "Omar Mukthar",
        "last_name": ""
    },
    {
        "username": "Paculan Karen Theresa Caubang",
        "email": "karenpaculan@gmail.com",
        "password": "password123",
        "phone_number": "91702832",
        "first_name": "Paculan Karen Theresa Caubang",
        "last_name": ""
    },
    {
        "username": "Quek Kheng Boon",
        "email": "quek7422@gmail.com",
        "password": "password123",
        "phone_number": "97333376",
        "first_name": "Quek Kheng Boon",
        "last_name": ""
    },
    {
        "username": "Robin Low Guan Ying",
        "email": "robin-low@hotmail.com",
        "password": "password123",
        "phone_number": "93847611",
        "first_name": "Robin Low Guan Ying",
        "last_name": ""
    },
    {
        "username": "Rosna Binte Wari",
        "email": "rosna29@gmail.com",
        "password": "password123",
        "phone_number": "97883142",
        "first_name": "Rosna Binte Wari",
        "last_name": ""
    },
    {
        "username": "Saheb Roy",
        "email": "saheb.roy@gmail.com",
        "password": "password123",
        "phone_number": "'+6588094149",
        "first_name": "Saheb Roy",
        "last_name": ""
    },
    {
        "username": "Saravanakumar Murugesan",
        "email": "phsarav@gmail.com",
        "password": "password123",
        "phone_number": "6591155727",
        "first_name": "Saravanakumar Murugesan",
        "last_name": ""
    },
    {
        "username": "See Sin Leong, Roy",
        "email": "ixzion@gmail.com",
        "password": "password123",
        "phone_number": "6597580194",
        "first_name": "See Sin Leong, Roy",
        "last_name": ""
    },
    {
        "username": "Simon Don Mak Kah Hoong",
        "email": "s_don_m@yahoo.co.uk",
        "password": "password123",
        "phone_number": "97408667",
        "first_name": "Simon Don Mak Kah Hoong",
        "last_name": ""
    },
    {
        "username": "Taly Yap Ling Ling",
        "email": "taly_yap@yahoo.com.sg",
        "password": "password123",
        "phone_number": "98462420",
        "first_name": "Taly Yap Ling Ling",
        "last_name": ""
    },
    {
        "username": "Tan Cherlie",
        "email": "cherlie.32@gmail.com",
        "password": "password123",
        "phone_number": "81886959",
        "first_name": "Tan Cherlie",
        "last_name": ""
    },
    {
        "username": "Tan Zi Hong @ Muhammad Tahir",
        "email": "park.tzh@gmail.com",
        "password": "password123",
        "phone_number": "91918212",
        "first_name": "Tan Zi Hong @ Muhammad Tahir",
        "last_name": ""
    },
    {
        "username": "Tarigan Daniel",
        "email": "danielt8749@gmail.com",
        "password": "password123",
        "phone_number": "6587499225",
        "first_name": "Tarigan Daniel",
        "last_name": ""
    },
    {
        "username": "Tay Tiow Kee",
        "email": "ttk_eric@hotmail.com",
        "password": "password123",
        "phone_number": "93205088",
        "first_name": "Tay Tiow Kee",
        "last_name": ""
    },
    {
        "username": "Toh Boon Leong Sheldon",
        "email": "sheldontoh@yahoo.com.sg",
        "password": "password123",
        "phone_number": "6594384025",
        "first_name": "Toh Boon Leong Sheldon",
        "last_name": ""
    },
    {
        "username": "Tong Wan Lin, Stephanie",
        "email": "stephanietong15@gmail.com",
        "password": "password123",
        "phone_number": "96218349",
        "first_name": "Tong Wan Lin, Stephanie",
        "last_name": ""
    },
    {
        "username": "Veeramani Anbarasan",
        "email": "Veeramani",
        "password": "password123",
        "phone_number": "nan",
        "first_name": "Veeramani Anbarasan",
        "last_name": ""
    },
    {
        "username": "Wee Jia Huo",
        "email": "wee_jh@yahoo.com",
        "password": "password123",
        "phone_number": "6591516289",
        "first_name": "Wee Jia Huo",
        "last_name": ""
    },
    {
        "username": "Woo Pui Yin",
        "email": "amanda.wpy@gmail.com",
        "password": "password123",
        "phone_number": "6597906019",
        "first_name": "Woo Pui Yin",
        "last_name": ""
    },
    {
        "username": "Yang Senhui",
        "email": "senhui.yang@hotmail.com",
        "password": "password123",
        "phone_number": "'+6598442023",
        "first_name": "Yang Senhui",
        "last_name": ""
    },
    {
        "username": "Zee Jing Hui",
        "email": "zeejinghui@hotmail.com",
        "password": "password123",
        "phone_number": "96227639",
        "first_name": "Zee Jing Hui",
        "last_name": ""
    }
];

const API_URL = 'https://uat-api.goldpluscapital.com/api/auth/register';

const registerUsers = async () => {
  for (const user of users) {
    try {
      const response = await axios.post(API_URL, user);
      console.log(`✅ Registered: ${user.username} | Status: ${response.status}`);
    } catch (error) {
      console.error(`❌ Failed: ${user.username} | Error: ${error.response?.status || error.message}`);
      break;
      process.exit(1); // exit with error code
    }
  }
};

registerUsers();
