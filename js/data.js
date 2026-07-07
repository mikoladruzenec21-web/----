const menuItems = [
    {
        title: 'Філе сібасу',
        category: 'Популярне',
        price: 690,
        weight: '490 г',
        description: 'Ніжне філе сібасу з томатно-перцевим соусом — ресторанний акцент для вечері.',
        image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85',
        tag: 'chef choice'
    },
    {
        title: 'Піца з мортаделою',
        category: 'Піца',
        price: 490,
        weight: '540 г',
        description: 'Моцарела, мортадела, страчатела та фісташка у сучасному італійському стилі.',
        image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=85',
        tag: 'premium'
    },
    {
        title: 'Піца Трюфельна',
        category: 'Піца',
        price: 390,
        weight: '520 г',
        description: 'Вершково-трюфельний соус, білий гриб, дор блю, груша, рукола та пармезан.',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85',
        tag: 'aroma'
    },
    {
        title: 'Маргарита',
        category: 'Піца',
        price: 192,
        weight: '400 г',
        description: 'Класика: томатний соус, моцарела та базилік. Просто, чисто, по-італійськи.',
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=900&q=85',
        tag: 'classic'
    },
    {
        title: 'Тальйоліні Фруті ді Маре',
        category: 'Пасти',
        price: 336,
        weight: '350 г',
        description: 'Паста з морепродуктами для тих, хто любить насичений морський смак.',
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85',
        tag: 'seafood'
    },
    {
        title: 'Карбонара Egoista',
        category: 'Пасти',
        price: 246,
        weight: '300 г',
        description: 'Авторська карбонара з соусом із цукіні та шпика на бульйоні.',
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=85',
        tag: 'signature'
    },
    {
        title: 'Сальмоне Гурме',
        category: 'Салати',
        price: 327,
        weight: '260 г',
        description: 'Мікс салату, лосось, авокадо, чері, медово-гірчичний соус, пармезан і горіхи.',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85',
        tag: 'fresh'
    },
    {
        title: 'Цезар класичний',
        category: 'Салати',
        price: 237,
        weight: '300 г',
        description: 'Ромен, копчена курка, томати чері, в’ялені томати, соус цезар та яйце пашот.',
        image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=900&q=85',
        tag: 'favorite'
    },
    {
        title: 'Тірамісу',
        category: 'Десерти',
        price: 180,
        weight: '230 г',
        description: 'Ніжний фінал вечері у класичному італійському настрої.',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85',
        tag: 'dolce'
    },
    {
        title: 'Лимонний тарт',
        category: 'Десерти',
        price: 130,
        weight: '150 г',
        description: 'Свіжий цитрусовий десерт для легкої паузи після основної страви.',
        image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=85',
        tag: 'citrus'
    }
];

const galleryItems = [
    {
        title: 'Теплий зал',
        caption: 'Цегла, зелень, дерев’яні фактури та м’яке світло — головна візуальна ідея інтер’єру.',
        image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1100&q=85'
    },
    {
        title: 'Барна зона',
        caption: 'Атмосфера вечірнього ресторану з вином, коктейлями та живим спілкуванням.',
        image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1100&q=85'
    },
    {
        title: 'Піца',
        caption: 'Одна з головних причин зайти в Egoista — піца в італійському стилі.',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1100&q=85'
    },
    {
        title: 'Паста',
        caption: 'Класичні та авторські пасти у подачі, яка виглядає сучасно й апетитно.',
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1100&q=85'
    },
    {
        title: 'Салати',
        caption: 'Свіжі продукти, зелень, сир і соуси — легший бік італійського меню.',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1100&q=85'
    },
    {
        title: 'Десерти',
        caption: 'Тірамісу, тарт, чізкейк — солодке завершення вечора.',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1100&q=85'
    }
];

const reviews = [
    {
        author: 'Гість із Tripadvisor',
        rating: 5,
        text: 'Відзначив великий літній майданчик, сучасний інтер’єр, два поверхи, смачну їжу та піцу в італійському стилі.',
        meta: 'атмосфера • піца • сервіс'
    },
    {
        author: 'Гість із Google',
        rating: 5,
        text: 'Найсильніше запам’яталися смачні страви, стильний інтер’єр і привітна команда.',
        meta: 'смак • інтер’єр • персонал'
    },
    {
        author: 'Огляд Restaurant Guru',
        rating: 4,
        text: 'Серед частих згадок: піца, лосось, салати, вино, чай, затишна атмосфера й красивий інтер’єр.',
        meta: 'меню • затишок • вечеря'
    }
];
