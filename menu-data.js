/**
 * Catálogo unificado y helpers de carrito para Dogos Julio's.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'dogosJuliosCart';
  const WHATSAPP_NUMBER = '523310433443';

  const CATEGORIES = [
    {
      id: 'hamburguesas',
      navLabel: 'Hamburguesas',
      title: 'HAMBURGUESAS',
      subtitle: 'Jugosas hamburguesas de res con pan fresco y los mejores ingredientes',
      icon: 'lunch_dining',
      iconBg: 'bg-primary-container text-on-primary-container',
      sectionBg: 'bg-surface',
      layout: 'grid-2',
    },
    {
      id: 'hotdogs',
      navLabel: 'Hot Dogs',
      title: 'HOT DOGS',
      subtitle: "El clásico americano con el toque especial de Julio's",
      icon: 'fastfood',
      iconBg: 'bg-secondary-container text-on-secondary-container',
      sectionBg: 'bg-surface-container',
      layout: 'grid-2',
    },
    {
      id: 'tortas',
      navLabel: 'Tortas',
      title: 'TORTAS',
      subtitle: 'Pan artesanal crujiente relleno de los mejores ingredientes',
      icon: 'bakery_dining',
      iconBg: 'bg-primary-container text-on-primary-container',
      sectionBg: 'bg-surface',
      layout: 'grid-3',
    },
    {
      id: 'ensaladas',
      navLabel: 'Ensaladas',
      title: 'ENSALADAS & PAPAS',
      subtitle: 'Acompañamientos frescos y crujientes hechos al momento',
      icon: 'nutrition',
      iconBg: 'bg-secondary-container text-on-secondary-container',
      sectionBg: 'bg-surface-container',
      layout: 'grid-2',
    },
    {
      id: 'harina',
      navLabel: 'Harina',
      title: 'HARINA',
      subtitle: 'Más opciones para satisfacer tu antojo',
      icon: 'tapas',
      iconBg: 'bg-primary-container text-on-primary-container',
      sectionBg: 'bg-surface',
      layout: 'grid-3',
    },
    {
      id: 'bebidas',
      navLabel: 'Bebidas',
      title: 'BEBIDAS',
      subtitle: 'Refrescantes bebidas para acompañar tu comida',
      icon: 'local_drink',
      iconBg: 'bg-secondary-container text-on-secondary-container',
      sectionBg: 'bg-surface-container',
      layout: 'drinks',
    },
  ];

  const MENU_ITEMS = [
    // HAMBURGUESAS
    {
      id: 'hamburguesa-sencilla',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'Sencilla',
      fullName: 'Hamburguesa Sencilla',
      description: 'Carne de res jugosa con queso manchego derretido, lechuga fresca, jitomate y aderezo especial de la casa.',
      details: 'Opción sin papas o con papas',
      image: 'images/hamburguesa-sencilla.jpg',
      ingredients: [
        { icon: 'lunch_dining', label: 'Carne de res' },
        { icon: 'bakery_dining', label: 'Queso manchego' },
        { icon: 'eco', label: 'Lechuga y jitomate' },
        { icon: 'restaurant', label: 'Aderezo especial' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$109', subtitle: 'Solo hamburguesa Sencilla', price: 109, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$141 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 141, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'hamburguesa-vegetariana',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'Vegetariana',
      fullName: 'Hamburguesa Vegetariana',
      description: 'Deliciosa combinación de queso panela fresca, champiñones salteados y piña asada que le da un toque dulce.',
      details: 'Sin carne • Opción sin papas o con papas',
      image: 'images/hamburguesa-vegetariana.jpg',
      ingredients: [
        { icon: 'bakery_dining', label: 'Queso panela fresca' },
        { icon: 'eco', label: 'Champiñones salteados' },
        { icon: 'nutrition', label: 'Piña asada' },
        { icon: 'restaurant', label: 'Vegetales frescos' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$109', subtitle: 'Solo hamburguesa Vegetariana', price: 109, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$141 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 141, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'hamburguesa-hawaiana',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'Hawaiana',
      fullName: 'Hamburguesa Hawaiana',
      description: 'Carne de res con queso, jamón, piña asada caramelizada y aderezo especial. El equilibrio perfecto entre dulce y salado.',
      details: 'Opción sin papas o con papas',
      image: 'images/hamburguesa-hawaiana.jpg',
      ingredients: [
        { icon: 'lunch_dining', label: 'Carne de res' },
        { icon: 'restaurant', label: 'Jamón y queso' },
        { icon: 'nutrition', label: 'Piña caramelizada' },
        { icon: 'eco', label: 'Aderezo especial' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$121', subtitle: 'Solo hamburguesa Hawaiana', price: 121, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$153 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 153, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'julios-especial',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: "Julio's Especial",
      fullName: "Hamburguesa Julio's Especial",
      badge: 'Favorita',
      badgeFull: 'Favorita de la casa',
      description: 'La favorita de la casa: carne, queso, jamón, piña, queso panela y salchicha. Todo lo mejor en una sola hamburguesa.',
      details: '¡La más completa! • Opción sin papas o con papas',
      image: 'images/hamburguesa-especial.jpg',
      ingredients: [
        { icon: 'lunch_dining', label: 'Carne de res' },
        { icon: 'bakery_dining', label: 'Manchego y panela' },
        { icon: 'restaurant', label: 'Jamón y salchicha' },
        { icon: 'nutrition', label: 'Piña asada' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$145', subtitle: "Solo hamburguesa Julio's Especial", price: 145, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$177 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 177, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'hamburguesa-arrachera',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'Arrachera',
      fullName: 'Hamburguesa de Arrachera',
      description: 'Tierna arrachera de res marinada (180g), asada a la plancha y vegetales frescos.',
      details: 'Porción 180g • Opción sin papas o con papas',
      image: 'images/hamburguesa-arrachera.jpg',
      ingredients: [
        { icon: 'lunch_dining', label: 'Arrachera (180g)' },
        { icon: 'local_fire_department', label: 'Asada a la plancha' },
        { icon: 'eco', label: 'Vegetales frescos' },
        { icon: 'bakery_dining', label: 'Pan artesanal' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$155', subtitle: 'Solo hamburguesa Arrachera', price: 155, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$187 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 187, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'hamburguesa-marytierra',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'Mar y Tierra',
      fullName: 'Hamburguesa Mar y Tierra',
      description: 'La combinación perfecta: carne de res, jamón, queso panela, piña, salchicha, camarones frescos y queso manchego derretido.',
      details: 'Con camarones • Opción sin papas o con papas',
      image: 'images/hamburguesa-marytierra.jpg',
      ingredients: [
        { icon: 'lunch_dining', label: 'Carne de res' },
        { icon: 'set_meal', label: 'Camarones frescos' },
        { icon: 'bakery_dining', label: 'Manchego y panela' },
        { icon: 'restaurant', label: 'Jamón, piña y salchicha' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$198', subtitle: 'Solo hamburguesa Mar y Tierra', price: 198, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$230 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 230, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'hamburguesa-camaron',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'De Camarón',
      fullName: 'Hamburguesa de Camarón',
      description: 'Camarones frescos a la plancha con queso manchego derretido, aguacate, lechuga y aderezo de la casa.',
      details: 'Mariscos frescos • Opción sin papas o con papas',
      image: 'images/hamburguesa-camaron.jpg',
      ingredients: [
        { icon: 'set_meal', label: 'Camarones a la plancha' },
        { icon: 'bakery_dining', label: 'Queso manchego' },
        { icon: 'eco', label: 'Aguacate y lechuga' },
        { icon: 'restaurant', label: 'Aderezo de la casa' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$161', subtitle: 'Solo hamburguesa De Camarón', price: 161, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$193 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 193, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'hamburguesa-pescado',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'Filete de Pescado',
      fullName: 'Hamburguesa Filete de Pescado',
      description: 'Filete de pescado empanizado o a la plancha con queso, lechuga fresca, jitomate y aderezo especial.',
      details: 'Especialidad del mar • Opción sin papas o con papas',
      image: 'images/hamburguesa-pescado.jpg',
      ingredients: [
        { icon: 'set_meal', label: 'Filete de pescado' },
        { icon: 'bakery_dining', label: 'Queso manchego' },
        { icon: 'eco', label: 'Lechuga y jitomate' },
        { icon: 'restaurant', label: 'Aderezo especial' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$151', subtitle: 'Solo hamburguesa Filete de Pescado', price: 151, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$183 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 183, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'hamburguesa-pollo',
      category: 'hamburguesas',
      categoryLabel: 'Hamburguesas',
      name: 'De Pollo',
      fullName: 'Hamburguesa de Pollo',
      description: 'Filete de pollo marinado a la plancha, jugoso y tierno, con aguacate, lechuga y jitomate.',
      details: 'Pollo marinado • Opción sin papas o con papas',
      image: 'images/hamburguesa-pollo.jpg',
      ingredients: [
        { icon: 'restaurant', label: 'Pollo marinado' },
        { icon: 'local_fire_department', label: 'A la plancha' },
        { icon: 'eco', label: 'Aguacate fresco' },
        { icon: 'nutrition', label: 'Lechuga y jitomate' },
      ],
      options: [
        { id: 'sin-papas', label: 'Sencilla (sin papas)', shortLabel: '$131', subtitle: 'Solo hamburguesa De Pollo', price: 131, variant: 'dark' },
        { id: 'con-papas', label: 'Combo con papas', shortLabel: '$163 c/papas', subtitle: 'Incluye porción de papas fritas crujientes', price: 163, variant: 'red', defaultSelected: true },
      ],
    },

    // HOT DOGS
    {
      id: 'hotdog-tradicional',
      category: 'hotdogs',
      categoryLabel: 'Hot Dogs',
      name: 'Tradicional',
      fullName: 'Hot Dog Tradicional',
      description: 'Salchicha premium envuelta en tocino crujiente, sobre pan suave con catsup, mostaza, cebolla caramelizada y panela fresca.',
      details: 'Con tocino',
      image: 'images/hotdog-tradicional.jpg',
      ingredients: [
        { icon: 'fastfood', label: 'Salchicha con tocino' },
        { icon: 'bakery_dining', label: 'Pan suave' },
        { icon: 'restaurant', label: 'Panela fresca' },
        { icon: 'eco', label: 'Cebolla caramelizada' },
      ],
      options: [
        { id: 'tradicional', label: 'Hot Dog Tradicional', shortLabel: '$59', subtitle: 'Con tocino crujiente y panela fresca', price: 59, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'hotdog-vegetariano',
      category: 'hotdogs',
      categoryLabel: 'Hot Dogs',
      name: 'Vegetariano',
      fullName: 'Hot Dog Vegetariano',
      description: 'Deliciosa combinación de panela fresca, champiñones salteados y piña asada sobre pan artesanal.',
      details: 'Sin carne • Opción vegetariana',
      image: 'images/hotdog-vegetariano.jpg',
      ingredients: [
        { icon: 'restaurant', label: 'Panela fresca' },
        { icon: 'eco', label: 'Champiñones salteados' },
        { icon: 'nutrition', label: 'Piña asada' },
        { icon: 'bakery_dining', label: 'Pan artesanal' },
      ],
      options: [
        { id: 'vegetariano', label: 'Hot Dog Vegetariano', shortLabel: '$59', subtitle: 'Sin carne • Con panela, champiñones y piña', price: 59, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'hotdog-pavo',
      category: 'hotdogs',
      categoryLabel: 'Hot Dogs',
      name: 'Pavo',
      fullName: 'Hot Dog de Pavo',
      description: 'Salchicha de pavo cocida al vapor, sin tocino y panela fresca, más ligera pero igual de sabrosa.',
      details: 'Cocido en agua • Sin tocino',
      image: 'images/hotdog-pavo.jpg',
      ingredients: [
        { icon: 'fastfood', label: 'Salchicha de pavo' },
        { icon: 'water_drop', label: 'Cocido al vapor' },
        { icon: 'restaurant', label: 'Panela fresca' },
        { icon: 'check_circle', label: 'Sin tocino' },
      ],
      options: [
        { id: 'pavo', label: 'Hot Dog de Pavo', shortLabel: '$59', subtitle: 'Ligero • Cocido al vapor sin tocino', price: 59, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'hotdog-hawaiano',
      category: 'hotdogs',
      categoryLabel: 'Hot Dogs',
      name: 'Hawaiano',
      fullName: 'Hot Dog Hawaiano',
      description: 'Salchicha con tocino, piña asada, jamón y queso gratinado.',
      details: 'Estilo hawaiano',
      image: 'images/hotdog-tradicional.jpg',
      ingredients: [
        { icon: 'fastfood', label: 'Salchicha con tocino' },
        { icon: 'nutrition', label: 'Piña asada y jamón' },
        { icon: 'bakery_dining', label: 'Queso gratinado' },
      ],
      options: [
        { id: 'hawaiano', label: 'Hot Dog Hawaiano', shortLabel: '$61', subtitle: 'Con piña, jamón y queso gratinado', price: 61, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'hotdog-camaron',
      category: 'hotdogs',
      categoryLabel: 'Hot Dogs',
      name: 'De Camarón',
      fullName: 'Hot Dog de Camarón',
      description: 'Camarones frescos a la plancha con queso manchego gratinado, aguacate y su aderezo especial.',
      details: 'Especialidad del mar',
      image: 'images/hotdog-camaron.jpg',
      ingredients: [
        { icon: 'set_meal', label: 'Camarones a la plancha' },
        { icon: 'bakery_dining', label: 'Manchego gratinado' },
        { icon: 'eco', label: 'Aguacate fresco' },
        { icon: 'restaurant', label: 'Aderezo especial' },
      ],
      options: [
        { id: 'camaron', label: 'Hot Dog de Camarón', shortLabel: '$84', subtitle: 'Especialidad del mar con queso gratinado', price: 84, variant: 'red', defaultSelected: true },
      ],
    },

    // TORTAS
    {
      id: 'torta-pierna',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Pierna',
      fullName: 'Torta de Pierna',
      description: 'Carne de pierna de cerdo sazonada y jugosa.',
      image: 'images/torta-pierna.jpg',
      ingredients: [
        { icon: 'bakery_dining', label: 'Pan artesanal' },
        { icon: 'restaurant', label: 'Pierna sazonada' },
        { icon: 'eco', label: 'Verduras frescas' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Pierna', shortLabel: '$109', subtitle: 'Pan artesanal crujiente', price: 109, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-jamon',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Jamón',
      fullName: 'Torta de Jamón',
      description: 'Jamón de pierna extra fino con verduras frescas.',
      image: 'images/torta-jamon.jpg',
      ingredients: [
        { icon: 'bakery_dining', label: 'Pan artesanal' },
        { icon: 'restaurant', label: 'Jamón extra fino' },
        { icon: 'eco', label: 'Verduras frescas' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Jamón', shortLabel: '$109', subtitle: 'Pan artesanal crujiente', price: 109, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-panela',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Panela',
      fullName: 'Torta de Panela',
      description: 'Panela fresca a la plancha y sus verduras.',
      image: 'images/torta-panela.jpg',
      ingredients: [
        { icon: 'bakery_dining', label: 'Pan artesanal' },
        { icon: 'restaurant', label: 'Panela a la plancha' },
        { icon: 'eco', label: 'Verduras frescas' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Panela', shortLabel: '$109', subtitle: 'Pan artesanal crujiente', price: 109, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-salchicha',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Salchicha',
      fullName: 'Torta de Salchicha',
      description: 'Salchicha premium a la plancha con tocino.',
      image: 'images/torta-salchicha.jpg',
      ingredients: [
        { icon: 'bakery_dining', label: 'Pan artesanal' },
        { icon: 'fastfood', label: 'Salchicha con tocino' },
        { icon: 'eco', label: 'Verduras frescas' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Salchicha', shortLabel: '$109', subtitle: 'Pan artesanal crujiente', price: 109, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-pollo',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Pollo',
      fullName: 'Torta de Pollo',
      description: 'Filete de pollo marinado, a la plancha.',
      image: 'images/torta-pollo.jpg',
      ingredients: [
        { icon: 'bakery_dining', label: 'Pan artesanal' },
        { icon: 'restaurant', label: 'Pollo marinado' },
        { icon: 'eco', label: 'Verduras frescas' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Pollo', shortLabel: '$131', subtitle: 'Pan artesanal crujiente', price: 131, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-camaron',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Camarón',
      fullName: 'Torta de Camarón',
      description: 'Camarones frescos a la plancha, aguacate, queso gratinado y verduras frescas.',
      image: 'images/torta-camaron.jpg',
      ingredients: [
        { icon: 'set_meal', label: 'Camarones a la plancha' },
        { icon: 'bakery_dining', label: 'Queso gratinado' },
        { icon: 'eco', label: 'Aguacate y verduras' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Camarón', shortLabel: '$153', subtitle: 'Especialidad del mar', price: 153, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-pescado',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Pescado',
      fullName: 'Torta de Pescado',
      description: 'Filete de pescado empanizado o a la plancha con aguacate, queso gratinado y verduras frescas.',
      image: 'images/torta-pescado.jpg',
      ingredients: [
        { icon: 'set_meal', label: 'Filete de pescado' },
        { icon: 'bakery_dining', label: 'Queso gratinado' },
        { icon: 'eco', label: 'Aguacate y verduras' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Pescado', shortLabel: '$153', subtitle: 'Especialidad de pescado', price: 153, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-combinada',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Combinada',
      fullName: 'Torta Combinada',
      description: '2 ingredientes a elegir (Pierna, Panela, Jamón y Salchicha).',
      image: 'images/torta-combinada.jpg',
      ingredients: [
        { icon: 'bakery_dining', label: 'Pan artesanal' },
        { icon: 'restaurant', label: '2 ingredientes a elegir' },
        { icon: 'eco', label: 'Verduras frescas' },
      ],
      options: [
        { id: 'estandar', label: 'Torta Combinada', shortLabel: '$122', subtitle: 'Elige 2 ingredientes en las notas del carrito', price: 122, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'torta-especial',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: "Julio's Especial",
      fullName: "Torta Julio's Especial",
      badge: 'Especial',
      description: 'Pierna, panela, jamón y salchicha.',
      image: 'images/torta-especial.jpg',
      ingredients: [
        { icon: 'restaurant', label: 'Pierna y jamón' },
        { icon: 'bakery_dining', label: 'Panela fresca' },
        { icon: 'fastfood', label: 'Salchicha a la plancha' },
      ],
      options: [
        { id: 'estandar', label: "Torta Julio's Especial", shortLabel: '$146', subtitle: 'Los 4 ingredientes clásicos de la casa', price: 146, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'torta-arrachera',
      category: 'tortas',
      categoryLabel: 'Tortas',
      name: 'Arrachera',
      fullName: 'Torta de Arrachera',
      description: 'Arrachera de res (180g) a la plancha, aguacate y verduras frescas.',
      image: 'images/torta-arrachera.jpg',
      ingredients: [
        { icon: 'lunch_dining', label: 'Arrachera (180g)' },
        { icon: 'eco', label: 'Aguacate y verduras' },
        { icon: 'bakery_dining', label: 'Pan artesanal' },
      ],
      options: [
        { id: 'estandar', label: 'Torta de Arrachera', shortLabel: '$155', subtitle: 'Porción 180g a la plancha', price: 155, variant: 'dark', defaultSelected: true },
      ],
    },

    // ENSALADAS & PAPAS
    {
      id: 'ensalada',
      category: 'ensaladas',
      categoryLabel: 'Ensaladas & Papas',
      name: 'Ensalada',
      fullName: 'Ensalada Mixta',
      description: 'Fresca ensalada mixta con 3 ingredientes a elegir: pollo, panela, salchicha, jamón, champiñones o res. Con aderezo de la casa.',
      image: 'images/ensalada.jpg',
      ingredients: [
        { icon: 'nutrition', label: 'Base mixta fresca' },
        { icon: 'restaurant', label: '3 ingredientes a elegir' },
        { icon: 'eco', label: 'Aderezo de la casa' },
      ],
      options: [
        { id: 'chica', label: 'Tamaño Chica', shortLabel: 'Chica $157', subtitle: 'Porción individual con 3 ingredientes', price: 157, variant: 'dark' },
        { id: 'grande', label: 'Tamaño Grande', shortLabel: 'Grande $199', subtitle: 'Porción grande con 3 ingredientes', price: 199, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'papas-fritas',
      category: 'ensaladas',
      categoryLabel: 'Ensaladas & Papas',
      name: 'Papas Fritas',
      fullName: 'Papas Fritas',
      description: 'Papas frescas cortadas a mano y fritas hasta quedar doradas y crujientes. Perfectas para acompañar tu comida.',
      image: 'images/papas-fritas.jpg',
      ingredients: [
        { icon: 'restaurant', label: 'Cortadas a mano' },
        { icon: 'local_fire_department', label: 'Doradas y crujientes' },
      ],
      options: [
        { id: 'chicas', label: 'Orden Chicas', shortLabel: 'Chicas $67', subtitle: 'Porción individual', price: 67, variant: 'dark' },
        { id: 'grandes', label: 'Orden Grandes', shortLabel: 'Grandes $77', subtitle: 'Porción grande para compartir', price: 77, variant: 'red', defaultSelected: true },
      ],
    },

    // HARINA
    {
      id: 'burrita-pierna',
      category: 'harina',
      categoryLabel: 'Harina',
      name: 'Burritas de Pierna',
      fullName: 'Burritas de Pierna',
      description: 'Tortilla de harina rellena de pierna sazonada.',
      image: 'images/burrita-pierna.jpg',
      ingredients: [
        { icon: 'tapas', label: 'Tortilla de harina' },
        { icon: 'restaurant', label: 'Pierna sazonada' },
      ],
      options: [
        { id: 'estandar', label: 'Orden estándar', shortLabel: '$82', subtitle: 'Tortilla de harina rellena de pierna', price: 82, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'burrita-jamon',
      category: 'harina',
      categoryLabel: 'Harina',
      name: 'Burritas de Jamón',
      fullName: 'Burritas de Jamón',
      description: 'Tortilla de harina rellena de jamón.',
      image: 'images/burrita-pierna.jpg',
      ingredients: [
        { icon: 'tapas', label: 'Tortilla de harina' },
        { icon: 'restaurant', label: 'Jamón' },
      ],
      options: [
        { id: 'estandar', label: 'Orden estándar', shortLabel: '$78', subtitle: 'Tortilla de harina rellena de jamón', price: 78, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'burrita-pollo',
      category: 'harina',
      categoryLabel: 'Harina',
      name: 'Burritas de Pollo',
      fullName: 'Burritas de Pollo',
      description: 'Tortilla de harina rellena de pollo jugoso.',
      image: 'images/burrita-pollo.jpg',
      ingredients: [
        { icon: 'tapas', label: 'Tortilla de harina' },
        { icon: 'restaurant', label: 'Pollo jugoso' },
      ],
      options: [
        { id: 'estandar', label: 'Orden estándar', shortLabel: '$81', subtitle: 'Tortilla de harina rellena de pollo', price: 81, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'burrita-arrachera',
      category: 'harina',
      categoryLabel: 'Harina',
      name: 'Burritas de Arrachera',
      fullName: 'Burritas de Arrachera',
      description: 'Tortilla de harina rellena de arrachera.',
      image: 'images/burrita-pollo.jpg',
      ingredients: [
        { icon: 'tapas', label: 'Tortilla de harina' },
        { icon: 'lunch_dining', label: 'Arrachera' },
      ],
      options: [
        { id: 'estandar', label: 'Orden estándar', shortLabel: '$112', subtitle: 'Tortilla de harina rellena de arrachera', price: 112, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'quesadilla',
      category: 'harina',
      categoryLabel: 'Harina',
      name: 'Quesadilla',
      fullName: 'Quesadilla',
      description: 'Tortilla de harina con queso manchego derretido.',
      image: 'images/quesadilla.jpg',
      ingredients: [
        { icon: 'tapas', label: 'Tortilla de harina' },
        { icon: 'bakery_dining', label: 'Queso manchego' },
      ],
      options: [
        { id: 'estandar', label: 'Individual', shortLabel: '$31', subtitle: 'Queso manchego derretido', price: 31, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'quesadilla-camaron',
      category: 'harina',
      categoryLabel: 'Harina',
      name: 'Quesadilla de Camarón',
      fullName: 'Quesadilla de Camarón',
      description: 'Tortilla de harina con camarón a la plancha y queso gratinado.',
      image: 'images/quesadilla-camaron.jpg',
      ingredients: [
        { icon: 'set_meal', label: 'Camarón a la plancha' },
        { icon: 'bakery_dining', label: 'Queso gratinado' },
      ],
      options: [
        { id: 'estandar', label: 'Individual', shortLabel: '$87', subtitle: 'Camarón a la plancha y queso', price: 87, variant: 'dark', defaultSelected: true },
      ],
    },
    {
      id: 'pan-hamburguesa',
      category: 'harina',
      categoryLabel: 'Harina',
      name: 'Pan de Hamburguesa',
      fullName: 'Pan de Hamburguesa',
      description: 'Pan extra de hamburguesa.',
      image: 'images/hamburguesa-sencilla.jpg',
      options: [
        { id: 'estandar', label: 'Pieza', shortLabel: '$20', subtitle: 'Pan adicional', price: 20, variant: 'dark', defaultSelected: true },
      ],
    },

    // BEBIDAS
    {
      id: 'agua-fresca',
      category: 'bebidas',
      categoryLabel: 'Bebidas',
      name: 'Agua Fresca (Arroz y Jamaica)',
      fullName: 'Agua Fresca',
      description: 'Agua natural tradicional mexicana.',
      image: 'images/agua-fresca.jpg',
      featuredDrink: true,
      ingredients: [
        { icon: 'local_drink', label: 'Arroz (Horchata)' },
        { icon: 'local_drink', label: 'Jamaica natural' },
      ],
      options: [
        { id: 'medio-litro', label: '1/2 Litro', shortLabel: '1/2 L $31', subtitle: 'Indica sabor (Arroz o Jamaica) en notas si deseas', price: 31, variant: 'primary' },
        { id: 'un-litro', label: '1 Litro', shortLabel: '1 L $49', subtitle: 'Tamaño grande de 1 litro', price: 49, variant: 'red', defaultSelected: true },
      ],
    },
    {
      id: 'agua-embotellada',
      category: 'bebidas',
      categoryLabel: 'Bebidas',
      name: 'Agua Embotellada',
      fullName: 'Agua Embotellada',
      description: 'Agua purificada individual.',
      image: 'images/agua-embotellada.jpg',
      options: [
        { id: 'individual', label: 'Botella individual', shortLabel: '$18', subtitle: 'Agua purificada', price: 18, variant: 'primary', defaultSelected: true },
      ],
    },
    {
      id: 'refresco',
      category: 'bebidas',
      categoryLabel: 'Bebidas',
      name: 'Refresco',
      fullName: 'Refresco',
      description: 'Sabores variados.',
      image: 'images/refresco.jpg',
      options: [
        { id: 'individual', label: 'Refresco individual', shortLabel: '$30', subtitle: 'Sabores variados bien fríos', price: 30, variant: 'primary', defaultSelected: true },
      ],
    },
    {
      id: 'te-helado',
      category: 'bebidas',
      categoryLabel: 'Bebidas',
      name: 'Té Helado',
      fullName: 'Té Helado',
      description: 'Té negro frío con limón.',
      image: 'images/te-helado.jpg',
      options: [
        { id: 'individual', label: 'Té helado', shortLabel: '$37', subtitle: 'Té negro frío con limón', price: 37, variant: 'primary', defaultSelected: true },
      ],
    },
    {
      id: 'jugo-petit',
      category: 'bebidas',
      categoryLabel: 'Bebidas',
      name: 'Jugo Petit',
      fullName: 'Jugo Petit',
      description: 'Jugo de frutas natural (sabores según disponibilidad).',
      image: 'images/jugo-petit.jpg',
      options: [
        { id: 'individual', label: 'Jugo individual', shortLabel: '$23', subtitle: 'Sabores según disponibilidad', price: 23, variant: 'primary', defaultSelected: true },
      ],
    },
  ];

  function getItemById(id) {
    return MENU_ITEMS.find((item) => item.id === id) || MENU_ITEMS.find((item) => item.id === 'julios-especial');
  }

  function resolveImage(itemId, fallbackImage) {
    const match = MENU_ITEMS.find((item) => itemId && itemId.indexOf(item.id) === 0);
    if (match) return match.image;
    if (fallbackImage && !fallbackImage.startsWith('http')) return fallbackImage;
    return 'images/logo.png';
  }

  function readCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => ({
            id: String(item.id || ''),
            itemId: String(item.itemId || ''),
            name: String(item.name || ''),
            option: String(item.option || ''),
            price: Number(item.price) || 0,
            qty: Math.max(1, Number(item.qty) || 1),
            image: resolveImage(item.itemId || item.id, item.image),
          }));
        }
      }
    } catch (e) {}
    return [];
  }

  function saveCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {}
  }

  function addToCart(item, optionObj, qty) {
    const quantity = Math.max(1, Number(qty) || 1);
    const option = optionObj || item.options[0];
    const cartId = `${item.id}--${option.id}`;
    const items = readCart();
    const existing = items.find((entry) => entry.id === cartId);
    if (existing) {
      existing.qty = Math.min(99, existing.qty + quantity);
    } else {
      items.push({
        id: cartId,
        itemId: item.id,
        name: item.name,
        option: item.options.length > 1 ? option.label : (option.id !== 'estandar' && option.id !== 'individual' ? option.label : ''),
        price: option.price,
        qty: quantity,
        image: item.image,
      });
    }
    saveCart(items);
    return items;
  }

  function getCartStats() {
    const items = readCart();
    return {
      items: items,
      count: items.reduce((acc, it) => acc + it.qty, 0),
      total: items.reduce((acc, it) => acc + it.price * it.qty, 0),
    };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  global.DogosMenu = {
    STORAGE_KEY,
    WHATSAPP_NUMBER,
    CATEGORIES,
    MENU_ITEMS,
    getItemById,
    readCart,
    saveCart,
    addToCart,
    getCartStats,
    escapeHtml,
  };
})(window);
