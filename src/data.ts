import { RecipeData } from './types';

export const CRUMBL_RECIPES: RecipeData[] = [
  {
    name: "New York Crumbl Clásicas",
    title: "Galletas New York Crumbl Clásicas",
    description: "La receta de oro que replica las icónicas galletas de panadería de New York: crujientes por fuera, con un centro denso, húmedo y repleto de chocolate fundido de alta gama. Cada galleta es una obra de arte de 160g.",
    prepTime: "20 min",
    bakeTime: "11 min",
    totalTime: "1h 00m (con reposo)",
    difficulty: "Media",
    rating: 4.97,
    ratingCount: 2480,
    caloriesPerCookie: 495,
    weightPerCookieG: 160,
    baseServings: 6,
    ingredients: [
      { id: 'harina-reposteria', name: 'Harina de Trigo Premium (Repostería floja)', category: 'base-seca', baseQty: 250, unit: 'g' },
      { id: 'harina-fuerza', name: 'Harina de Trigo de Fuerza (Panificable)', category: 'base-seca', baseQty: 150, unit: 'g' },
      { id: 'maicena', name: 'Almidón de Maíz (Maicena) para textura sedosa', category: 'base-seca', baseQty: 10, unit: 'g' },
      { id: 'bicarbonato', name: 'Bicarbonato de Sodio (agente de expansión)', category: 'base-seca', baseQty: 3, unit: 'g' },
      { id: 'levadura', name: 'Levadura Química / Polvo de Hornear', category: 'base-seca', baseQty: 4, unit: 'g' },
      { id: 'sal-fina', name: 'Sal Marina Fina (potencia sabores)', category: 'base-seca', baseQty: 3, unit: 'g' },
      
      { id: 'mantequilla', name: 'Mantequilla sin sal, FRÍA de refrigerador (en cubos)', category: 'base-cremosa', baseQty: 180, unit: 'g' },
      { id: 'azucar-moreno', name: 'Azúcar Moreno Húmedo (aporta masticabilidad)', category: 'base-cremosa', baseQty: 160, unit: 'g' },
      { id: 'azucar-blanco', name: 'Azúcar Blanco Granulado', category: 'base-cremosa', baseQty: 80, unit: 'g' },
      { id: 'huevos', name: 'Huevos Grados L, FRÍOS de refrigerador', category: 'base-cremosa', baseQty: 2, unit: 'unidades' },
      { id: 'vainilla', name: 'Extracto Puro de Vainilla de Madagascar', category: 'base-cremosa', baseQty: 5, unit: 'ml' },
      
      { id: 'chocolate', name: 'Chips/Trozos rústicos de Chocolate Amargo (>60% cacao)', category: 'chocolate-decoracion', baseQty: 250, unit: 'g' },
      { id: 'sal-escamas', name: 'Escamas de Sal Marina Maldon (para la corona)', category: 'chocolate-decoracion', baseQty: 3, unit: 'g' }
    ],
    steps: [
      {
        id: 1,
        title: "Corte y Troceado Maestro",
        shortDesc: "Cortar mantequilla fría y picar chocolate",
        description: "Corta la mantequilla sin sal fría (directamente de la nevera) en dados pequeños de 1 cm. Vuelve a guardarla en la nevera inmediatamente para mantenerla casi congelada. Trocea tus tabletas de chocolate amargo en trozos rústicos e irregulares (evita los chips perfectamente redondos de supermercado; queremos lagunas de chocolate de tamaños variados).",
        proTip: "La mantequilla fría evita que la galleta se expanda plana en el horno. El chocolate troceado a mano genera charcos de cacao espectaculares.",
        imagePlaceholder: "https://images.unsplash.com/photo-1558961309-dbdf71799f5a?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 2,
        title: "El Batido Frío (Creaming)",
        shortDesc: "Batir mantequilla fría y azúcares",
        description: "Coloca la mantequilla fría en cubos, el azúcar moreno y el azúcar blanco en el tazón de tu batidora de pie con el accesorio de pala (o un tazón amplio si bates con batidora de mano fuerte). Bate a velocidad media durante exactamente 3 minutos. Buscamos que la mantequilla se ablande y se integre sin calentarse ni derretirse de más. Notarás una textura grumosa y arenosa pero cohesionada.",
        timerDurationSec: 180,
        timerLabel: "Batir Azúcares y Mantequilla",
        proTip: "No sobrebates hasta blanquear. Queremos una densidad premium. Si la mantequilla se calienta mucho, la textura Crumbl se arruinará.",
        imagePlaceholder: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 3,
        title: "Emulsión Estructurada",
        shortDesc: "Agregar huevos fríos y vainilla",
        description: "Añade los huevos fríos uno a uno a velocidad baja, esperando a que se integre el primero antes de incorporar el segundo. Agrega también el extracto de vainilla puro. Mezcla durante no más de 1 minuto. No te preocupes de si se ve ligeramente cortado, es normal por la temperatura de la mantequilla.",
        timerDurationSec: 60,
        timerLabel: "Integrar Líquidos",
        proTip: "Los huevos recién sacados del refrigerador ayudan a mantener fría la mezcla completa, otro pilar fundamental del estilo NY.",
        imagePlaceholder: "https://images.unsplash.com/photo-1548907040-4d42b521251c?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 4,
        title: "Mezcla de Harinas al Mínimo",
        shortDesc: "Tamizar secos e integrar chocolate",
        description: "Tamiza directamente sobre el bowl el harina de repostería, el harina de fuerza, la maicena, el bicarbonato, el polvo de hornear y la sal fina. Enciende la batidora en la velocidad mínima durante solo 20 a 30 segundos. Cuando queden vetas de harina visibles, añade los trozos de chocolate. Finaliza mezclando suavemente a mano con una espátula de repostería.",
        timerDurationSec: 30,
        timerLabel: "Mezclar Secos",
        proTip: "Bate lo mínimo indispensable. Mezclar en exceso activa el gluten y endurece la galleta, dándole textura de pan en lugar de una galleta tierna.",
        imagePlaceholder: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 5,
        title: "Porcionado y Choque Térmico",
        shortDesc: "Formar bolas rústicas y reposar en frío",
        description: "Divide la masa en 6 grandes bolas rústicas (de unos 160g cada una). Es fundamental NO redondearlas con las palmas de tus manos de forma lisa. Deben quedar rugosas, con trozos de chocolate expuestos, pareciendo pequeñas montañas de roca. Refrigera las bolas reposándolas en una bandeja con papel manteca por un mínimo de 30 minutos (idealmente de 1 a 2 horas).",
        timerDurationSec: 1800,
        timerLabel: "Reposar Masa en Frío",
        proTip: "El enfriado hidrata las harinas y consolida las grasas. Esto dará como resultado un exterior crujiente de color dorado espectacular y un interior tierno e irresistible de ensueño.",
        imagePlaceholder: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600"
      }
    ]
  },
  {
    name: "Red Velvet & Cream Cheese Crumbl",
    title: "Crumbl Terciopelo Rojo Premium",
    description: "La suntuosidad de un bizcocho Red Velvet fundido en una galleta gigante de 160g. Posee cacao alcalino selecto de brillo profundo y un corazón cremoso fluido elaborados con queso crema premium.",
    prepTime: "25 min",
    bakeTime: "11 min",
    totalTime: "1h 10m (con reposo)",
    difficulty: "Avanzada",
    rating: 4.95,
    ratingCount: 1832,
    caloriesPerCookie: 512,
    weightPerCookieG: 160,
    baseServings: 6,
    ingredients: [
      { id: 'harina-reposteria', name: 'Harina de Trigo Premium (Repostería floja)', category: 'base-seca', baseQty: 220, unit: 'g' },
      { id: 'harina-fuerza', name: 'Harina de Trigo de Fuerza (Panificable)', category: 'base-seca', baseQty: 110, unit: 'g' },
      { id: 'polvo-cacao', name: 'Cacao en Polvo Alcalino Puro (para repostería)', category: 'base-seca', baseQty: 30, unit: 'g' },
      { id: 'bicarbonato', name: 'Bicarbonato de Sodio (expansión controlada)', category: 'base-seca', baseQty: 3, unit: 'g' },
      { id: 'sal-fina', name: 'Sal Marina Fina cobreadora', category: 'base-seca', baseQty: 3, unit: 'g' },
      
      { id: 'mantequilla', name: 'Mantequilla sin sal, FRÍA de refrigerador (en cubos)', category: 'base-cremosa', baseQty: 150, unit: 'g' },
      { id: 'azucar-moreno', name: 'Azúcar Moreno de Caña Húmedo', category: 'base-cremosa', baseQty: 140, unit: 'g' },
      { id: 'azucar-blanco', name: 'Azúcar Blanco Ultra-fino', category: 'base-cremosa', baseQty: 80, unit: 'g' },
      { id: 'huevos', name: 'Huevo entero Grado L, FRÍO de refrigerador', category: 'base-cremosa', baseQty: 1, unit: 'unidades' },
      { id: 'colorante-rojo', name: 'Colorante Alimentario Rojo en Gel Concentrado', category: 'base-cremosa', baseQty: 10, unit: 'ml' },
      { id: 'vainilla', name: 'Extracto de Vainilla de Madagascar', category: 'base-cremosa', baseQty: 5, unit: 'ml' },
      
      { id: 'queso-crema', name: 'Queso Crema Philadelphia (Frío, para núcleo)', category: 'chocolate-decoracion', baseQty: 150, unit: 'g' },
      { id: 'chocolate-blanco', name: 'Chispas de Chocolate Blanco Belga', category: 'chocolate-decoracion', baseQty: 100, unit: 'g' }
    ],
    steps: [
      {
        id: 1,
        title: "Corte y Preparación de Núcleos de Queso",
        shortDesc: "Montar y congelar núcleos de queso crema",
        description: "Divide los 150g de queso crema bien frío en 6 montones iguales de 25g. Formas bolas compactas rápidas usando dos cucharas y colócalas en una bandeja pequeña sobre papel encerado. Introdúcelas en el congelador inmediatamente durante exactamente 20 minutos hasta que estén duras como piedras.",
        proTip: "El queso crema debe estar completamente congelado. Así no se derretirá ni escapará de la galleta durante el violento horneado a alta temperatura.",
        imagePlaceholder: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 2,
        title: "Crema Escarlata de Mantequilla",
        shortDesc: "Batir azúcares con el colorante rojo",
        description: "Bate la mantequilla cortada en cubitos fríos con el azúcar moreno y el azúcar blanco durante 3 minutos. Añade el huevo frío de la nevera, el extracto de vainilla y el colorante alimentario rojo en gel concentrado. Bate a velocidad baja hasta lograr una crema homogénea y espectacular de color escarlata intenso.",
        timerDurationSec: 180,
        timerLabel: "Integrar Crema Escarlata",
        proTip: "Usa colorante en gel. Los colorantes líquidos de supermercado diluyen la masa de galleta y destruyen el balance molecular de harina.",
        imagePlaceholder: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 3,
        title: "Tamizado Terciopelo de Secos",
        shortDesc: "Unir cacao, harinas y chocolate blanco",
        description: "Tamiza la harina de repostería, el harina de fuerza, el polvo de cacao alcalino fino, el bicarbonato y la sal directamente sobre la emulsión roja. Mezcla a la velocidad más baja de la batidora durante escasos 25 segundos. Añade las chispas de chocolate blanco belga al final y remueve con una sola vuelta de espátula.",
        timerDurationSec: 25,
        timerLabel: "Unir Harinas y Cacao",
        proTip: "La combinación de cacao alcalino y el colorante rojo genera el clásico tono caoba profundo que caracteriza el Red Velvet original americano.",
        imagePlaceholder: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 4,
        title: "Montaje y Sello de Lava",
        shortDesc: "Encapsular el queso en la masa roja",
        description: "Porciona la masa roja en 6 bolas rústicas de 140g. Toma un núcleo de queso crema congelado, colócalo en el centro de la bola roja, y dobla la masa sobre él. Asegúrate de sellar muy bien todas las costuras de masa para que no haya grietas visibles. Mantén la forma rugosa sin apelmazar y refrigera el conjunto por 30 minutos.",
        timerDurationSec: 1800,
        timerLabel: "Reposar Ensamble Red Velvet",
        proTip: "No toques en exceso la masa caliente con las palmas de tus manos; el calor disolverá la mantequilla arruinando los bordes crujientes.",
        imagePlaceholder: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 5,
        title: "Horneado Volcánico",
        shortDesc: "Hornear de forma envolvente",
        description: "Hornea a 190°C constante por exactamente 11 minutos. La galleta se verá firme en sus costados exteriores pero al tacto el corazón se mantendrá suave y deliciosamente blando. Corona inmediatamente con más chispas de chocolate blanco frío para crear contraste estético.",
        timerDurationSec: 660,
        timerLabel: "Horneado Terciopelo Escarlata",
        proTip: "Deja reposar 15 minutos en la bandeja caliente antes de moverlas de lo contrario la lava de queso crema interior colapsará y romperá la estructura.",
        imagePlaceholder: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600"
      }
    ]
  },
  {
    name: "Crumbl Oreo Cookies & Cream",
    title: "Crumbl de Oreo con Choco Blanco",
    description: "Masa negra de chocolate black alcalino cargada con auténticos trozos crujientes de galleta Oreo original y rematada con trozos fundidos de chocolate blanco lácteo.",
    prepTime: "20 min",
    bakeTime: "11 min",
    totalTime: "1h 00m (con reposo)",
    difficulty: "Fácil",
    rating: 4.99,
    ratingCount: 3241,
    caloriesPerCookie: 535,
    weightPerCookieG: 160,
    baseServings: 6,
    ingredients: [
      { id: 'harina-reposteria', name: 'Harina de Trigo Premium (Repostería floja)', category: 'base-seca', baseQty: 210, unit: 'g' },
      { id: 'harina-fuerza', name: 'Harina de Trigo de Fuerza', category: 'base-seca', baseQty: 110, unit: 'g' },
      { id: 'polvo-cacao-negro', name: 'Cacao Negro Intenso (Black Cocoa alcalino)', category: 'base-seca', baseQty: 40, unit: 'g' },
      { id: 'bicarbonato', name: 'Bicarbonato de Sodio', category: 'base-seca', baseQty: 3, unit: 'g' },
      { id: 'sal-fina', name: 'Sal Marina Fina equilibrante', category: 'base-seca', baseQty: 3, unit: 'g' },
      
      { id: 'mantequilla', name: 'Mantequilla sin sal, FRÍA en cubos', category: 'base-cremosa', baseQty: 165, unit: 'g' },
      { id: 'azucar-moreno', name: 'Azúcar Moreno Húmedo de caña', category: 'base-cremosa', baseQty: 150, unit: 'g' },
      { id: 'azucar-blanco', name: 'Azúcar Blanco Granulado clásico', category: 'base-cremosa', baseQty: 70, unit: 'g' },
      { id: 'huevos', name: 'Huevos de Granja Grado L (Fríos)', category: 'base-cremosa', baseQty: 2, unit: 'unidades' },
      { id: 'vainilla', name: 'Esencia de Vainilla pura premium', category: 'base-cremosa', baseQty: 5, unit: 'ml' },
      
      { id: 'galletas-oreo', name: 'Galletas Oreo Originales (Trozos rústicos gruesos)', category: 'chocolate-decoracion', baseQty: 120, unit: 'g' },
      { id: 'chocolate-blanco', name: 'Chocolate Blanco en dados o perlas premium', category: 'chocolate-decoracion', baseQty: 140, unit: 'g' }
    ],
    steps: [
      {
        id: 1,
        title: "Fragmentación de Cookies Oreo",
        shortDesc: "Trocear galletas Oreo y picar choco blanco",
        description: "Usa tus manos para romper las galletas Oreo originales desordenadamente para tener trozos medianos y migajas finas aromatizantes. Del mismo modo trocea el chocolate blanco lácteo en dados hermosos de un tamaño que de boca se sienta el sabor aterciopelado lácteo.",
        proTip: "No muelas las Oreo en polvo completo o teñirán la masa completa perdiendo el efecto rústico blanco y negro de contraste.",
        imagePlaceholder: "https://images.unsplash.com/photo-1558961309-dbdf71799f5a?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 2,
        title: "Crema Neutra con Mantequilla Fría",
        shortDesc: "Batir mantequilla fría y azúcares",
        description: "Bate en tu batidora con pala la mantequilla en cubos con el azúcar moreno y el azúcar blanco granulado a velocidad media por 3 minutos exactos. Incorpora los huevos fríos uno a uno con la esencia de vainilla al final de la emulsionada.",
        timerDurationSec: 180,
        timerLabel: "Crema de Base de Oreo",
        proTip: "Mezclar suavemente en frío ayuda a que la masa resista el horneado sin derretirse de más.",
        imagePlaceholder: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 3,
        title: "El Toque de Carbón Activado (Cacao Black)",
        shortDesc: "Tamizar el cacao negro y harinas",
        description: "Tamiza las harinas suavemente junto con el cacao negro alcalino intenso (Black Cocoa, el mismo usado para fabricar Oreo comerciales), el bicarbonato y la sal fina marina sobre la mezcla grasa batida. Bate a baja velocidad por 20 segundos.",
        timerDurationSec: 20,
        timerLabel: "Incorporar Secos Teñidos",
        proTip: "Si no consigues Black Cocoa, puedes complementar un cacao amargo tradicional con una pequeña gota de colorante negro de repostería.",
        imagePlaceholder: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 4,
        title: "Porcionado y Corona Monstruosa",
        shortDesc: "Moldear y decorar superficie de masa",
        description: "Agrega las Oreo troceadas y la mitad del chocolate blanco a la masa y dobla a mano. Divide la masa negra en 6 esferas rústicas (de unos 160g). Inserta perlas grandes de chocolate blanco y coronas de Oreo partidas sobre la superficie exterior. Refrigera durante un mínimo de 35 minutos.",
        timerDurationSec: 2100,
        timerLabel: "Reposar Volcanes de Oreo",
        proTip: "Las galletas reposadas en la bandeja ya boleadas retienen mucho mejor su silueta espectacular Crumbl en el horno.",
        imagePlaceholder: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600"
      },
      {
        id: 5,
        title: "Bake en Altura de Cookies & Cream",
        shortDesc: "Hornear de forma envolvente",
        description: "Hornea a 195°C durante exactamente 11 minutos sobre papel repostero. Retíralas cuando las coronas de chocolate blanco se doren levemente pero las Oreo sigan oscuras. Deja asentar en bandeja durante 10 minutos y luego traspásalas a una rejilla.",
        timerDurationSec: 660,
        timerLabel: "Hornear Masa Oreo",
        proTip: "Al enfriarse, la masa con cacao negro se endurece un punto más que las normales, dándole un mordisco perfectamente crujiente con centro denso.",
        imagePlaceholder: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600"
      }
    ]
  }
];

export const CRUMBL_RECIPE: RecipeData = CRUMBL_RECIPES[0];

export const SUBSCRIPTION_PERKS = [
  { title: "Soporte Técnico de Repostería", desc: "Consultas 24/7 con nuestro repostero sommelier de chocolate a través de WhatsApp premium." },
  { title: "Tabla de Humedad de Harinas", desc: "Porcentaje de calibración por marca de harina para garantizar el peso exacto." },
  { title: "Acceso a la Comunidad Secreta", desc: "Intercambia fotos y variaciones de sabores exclusivos de temporada como Crumbl Oreo Red Velvet." }
];
