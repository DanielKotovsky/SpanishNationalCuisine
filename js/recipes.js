
/* =========================================
   1. RECIPE DATABASE
========================================= */

const recipeData = {

    paella: {

        image: "../assets/images/paella.jpg",

        times: {
            en: "About 60 minutes",
            ru: "Примерно 60 минут",
            es: "Aproximadamente 60 minutos"
        },

        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones"
        },

        content: {

            en: {

                name: "Paella",

                label: "Traditional Spanish main course",

                description: "Paella is one of Spain's most famous dishes. It is a delicious rice-based meal traditionally prepared in a wide, shallow pan with saffron and various ingredients.",

                ingredients: [
                    {
                        title: "Main ingredients",
                        items: [
                            "320 g of short-grain rice",
                            "200 g of chicken",
                            "150 g of shrimp",
                            "1 onion",
                            "1 red bell pepper",
                            "2 tomatoes",
                            "2 cloves of garlic"
                        ]
                    },
                    {
                        title: "Seasoning and liquid",
                        items: [
                            "Approximately 900 ml of chicken or vegetable stock",
                            "A pinch of saffron",
                            "1 teaspoon of paprika",
                            "2 tablespoons of olive oil",
                            "Salt and pepper",
                            "Lemon wedges for serving"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Prepare the ingredients",
                        text: "Wash and chop the vegetables. Cut the chicken into small pieces. Prepare the stock and saffron.",
                        image: "Prepare the ingredients"
                    },
                    {
                        title: "Cook the vegetables and chicken",
                        text: "With adult supervision, heat the olive oil in a wide pan. Cook the chicken until properly cooked and lightly browned. Add the onion, pepper and garlic, then cook until softened. Add the tomatoes and paprika.",
                        image: "Cook the chicken and vegetables"
                    },
                    {
                        title: "Add the rice and stock",
                        text: "Add the rice and stir briefly to coat it with the other ingredients. Pour in the warm stock and add the saffron. Spread the rice evenly across the pan.",
                        image: "Add rice and stock"
                    },
                    {
                        title: "Finish the paella",
                        text: "Cook gently until the rice absorbs the stock and becomes tender. Add the shrimp and cook until they are fully cooked. Let the paella rest briefly before serving with lemon wedges.",
                        image: "Finished paella preparation"
                    }
                ],

                history: "Paella originated in the region of Valencia, on Spain's eastern coast. It developed as a rural dish, prepared by farmers using rice and ingredients that were available locally. Traditional Valencian paella commonly includes rice, chicken, rabbit and beans. Seafood versions became popular in coastal areas. Today, paella is enjoyed throughout Spain and internationally.",

                fact: "The name paella comes from the Valencian word for the wide, shallow pan in which the dish is traditionally prepared."

            },


            ru: {

                name: "Паэлья",

                label: "Традиционное испанское основное блюдо",

                description: "Паэлья — одно из самых известных блюд Испании. Это блюдо на основе риса, которое традиционно готовят в широкой неглубокой сковороде с шафраном и различными ингредиентами.",

                ingredients: [
                    {
                        title: "Основные ингредиенты",
                        items: [
                            "320 г короткозёрного риса",
                            "200 г курицы",
                            "150 г креветок",
                            "1 луковица",
                            "1 красный болгарский перец",
                            "2 помидора",
                            "2 зубчика чеснока"
                        ]
                    },
                    {
                        title: "Приправы и жидкость",
                        items: [
                            "Около 900 мл куриного или овощного бульона",
                            "Щепотка шафрана",
                            "1 чайная ложка паприки",
                            "2 столовые ложки оливкового масла",
                            "Соль и перец",
                            "Дольки лимона для подачи"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Подготовьте ингредиенты",
                        text: "Помойте и нарежьте овощи. Нарежьте курицу небольшими кусочками. Подготовьте бульон и шафран.",
                        image: "Подготовка ингредиентов"
                    },
                    {
                        title: "Приготовьте овощи и курицу",
                        text: "Под присмотром взрослого разогрейте оливковое масло в широкой сковороде. Приготовьте курицу до полной готовности и лёгкой золотистой корочки. Добавьте лук, перец и чеснок, затем помидоры и паприку.",
                        image: "Приготовление курицы и овощей"
                    },
                    {
                        title: "Добавьте рис и бульон",
                        text: "Добавьте рис и немного перемешайте. Влейте тёплый бульон и добавьте шафран. Равномерно распределите рис по сковороде.",
                        image: "Добавление риса и бульона"
                    },
                    {
                        title: "Завершите приготовление",
                        text: "Готовьте на небольшом огне, пока рис не впитает бульон и не станет мягким. Добавьте креветки и доведите их до полной готовности. Дайте паэлье немного постоять перед подачей.",
                        image: "Готовая паэлья"
                    }
                ],

                history: "Паэлья появилась в испанском регионе Валенсия, расположенном на восточном побережье страны. Изначально это было деревенское блюдо, которое готовили фермеры из риса и доступных местных продуктов. В традиционную валенсийскую паэлью часто добавляют курицу, кролика и фасоль. Морские варианты стали популярны в прибрежных районах.",

                fact: "Название «паэлья» происходит от валенсийского слова, обозначающего широкую неглубокую сковороду, в которой традиционно готовят это блюдо."

            },


            es: {

                name: "Paella",

                label: "Plato principal tradicional español",

                description: "La paella es uno de los platos más famosos de España. Es un plato de arroz que tradicionalmente se prepara en una sartén ancha y poco profunda con azafrán y diversos ingredientes.",

                ingredients: [
                    {
                        title: "Ingredientes principales",
                        items: [
                            "320 g de arroz de grano corto",
                            "200 g de pollo",
                            "150 g de gambas",
                            "1 cebolla",
                            "1 pimiento rojo",
                            "2 tomates",
                            "2 dientes de ajo"
                        ]
                    },
                    {
                        title: "Condimentos y líquido",
                        items: [
                            "Aproximadamente 900 ml de caldo de pollo o verduras",
                            "Una pizca de azafrán",
                            "1 cucharadita de pimentón",
                            "2 cucharadas de aceite de oliva",
                            "Sal y pimienta",
                            "Rodajas de limón para servir"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Prepara los ingredientes",
                        text: "Lava y corta las verduras. Corta el pollo en trozos pequeños. Prepara el caldo y el azafrán.",
                        image: "Preparación de los ingredientes"
                    },
                    {
                        title: "Cocina las verduras y el pollo",
                        text: "Con la supervisión de un adulto, calienta el aceite de oliva en una sartén ancha. Cocina el pollo hasta que esté completamente hecho. Añade la cebolla, el pimiento y el ajo. Después, incorpora los tomates y el pimentón.",
                        image: "Cocinar el pollo y las verduras"
                    },
                    {
                        title: "Añade el arroz y el caldo",
                        text: "Añade el arroz y remueve brevemente. Vierte el caldo caliente y agrega el azafrán. Distribuye el arroz uniformemente por la sartén.",
                        image: "Añadir arroz y caldo"
                    },
                    {
                        title: "Termina la paella",
                        text: "Cocina a fuego suave hasta que el arroz absorba el caldo y esté tierno. Añade las gambas y cocínalas hasta que estén completamente hechas. Deja reposar la paella brevemente antes de servir.",
                        image: "Paella terminada"
                    }
                ],

                history: "La paella nació en la región de Valencia, en la costa este de España. Originalmente era un plato rural preparado por agricultores con arroz e ingredientes disponibles en la zona. La paella valenciana tradicional suele incluir arroz, pollo, conejo y judías. Las versiones con mariscos se hicieron populares en las zonas costeras.",

                fact: "El nombre paella procede de una palabra valenciana que significa la sartén ancha y poco profunda en la que se prepara tradicionalmente este plato."

            }

        }

    },


    /* =====================================
       GAZPACHO
    ===================================== */

    gazpacho: {

        image: "../assets/images/gazpacho.jpg",

        times: {
            en: "About 20 minutes + chilling",
            ru: "Примерно 20 минут + охлаждение",
            es: "Aproximadamente 20 minutos + refrigeración"
        },

        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones"
        },

        content: {

            en: {

                name: "Gazpacho",

                label: "Traditional Andalusian cold soup",

                description: "Gazpacho is a refreshing cold Spanish soup made mainly from tomatoes, cucumbers, peppers and olive oil. It is especially popular during hot summer days.",

                ingredients: [
                    {
                        title: "Main ingredients",
                        items: [
                            "800 g of ripe tomatoes",
                            "1 cucumber",
                            "1 green bell pepper",
                            "1 small onion",
                            "1 clove of garlic"
                        ]
                    },
                    {
                        title: "Seasoning",
                        items: [
                            "3 tablespoons of olive oil",
                            "2 tablespoons of wine vinegar",
                            "A small amount of cold water, if needed",
                            "Salt and pepper",
                            "Croutons or chopped vegetables for serving"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Wash the vegetables",
                        text: "Wash all vegetables carefully. Remove the seeds from the pepper and peel the cucumber if desired. Cut everything into smaller pieces.",
                        image: "Wash and prepare vegetables"
                    },
                    {
                        title: "Combine the ingredients",
                        text: "Place the tomatoes, cucumber, pepper, onion and garlic into a blender. Add the olive oil, vinegar, salt and pepper.",
                        image: "Combine the vegetables"
                    },
                    {
                        title: "Blend the soup",
                        text: "Blend everything until smooth. Add a little cold water if the mixture is too thick. Taste and adjust the seasoning.",
                        image: "Blend the gazpacho"
                    },
                    {
                        title: "Chill and serve",
                        text: "Transfer the soup into a container and refrigerate until thoroughly chilled. Serve in bowls or glasses, optionally decorated with chopped vegetables or croutons.",
                        image: "Serve the gazpacho"
                    }
                ],

                history: "Gazpacho is strongly associated with Andalusia, in southern Spain. Early versions of the soup existed long before tomatoes arrived in Europe from the Americas. They were made using bread, olive oil, vinegar, water and garlic. Tomatoes and peppers gradually became important ingredients, creating the familiar red gazpacho known today.",

                fact: "Unlike many other famous Spanish dishes, gazpacho is traditionally served cold. It became especially popular as a refreshing summer meal in southern Spain."

            },


            ru: {

                name: "Гаспачо",

                label: "Традиционный андалусский холодный суп",

                description: "Гаспачо — освежающий холодный испанский суп, приготовленный преимущественно из помидоров, огурцов, перца и оливкового масла. Он особенно популярен в жаркие летние дни.",

                ingredients: [
                    {
                        title: "Основные ингредиенты",
                        items: [
                            "800 г спелых помидоров",
                            "1 огурец",
                            "1 зелёный болгарский перец",
                            "1 небольшая луковица",
                            "1 зубчик чеснока"
                        ]
                    },
                    {
                        title: "Приправы",
                        items: [
                            "3 столовые ложки оливкового масла",
                            "2 столовые ложки винного уксуса",
                            "Немного холодной воды при необходимости",
                            "Соль и перец",
                            "Гренки или нарезанные овощи для подачи"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Помойте овощи",
                        text: "Тщательно помойте все овощи. Удалите семена из перца. При желании очистите огурец. Нарежьте всё на небольшие кусочки.",
                        image: "Подготовка овощей"
                    },
                    {
                        title: "Смешайте ингредиенты",
                        text: "Поместите помидоры, огурец, перец, лук и чеснок в блендер. Добавьте оливковое масло, уксус, соль и перец.",
                        image: "Смешивание овощей"
                    },
                    {
                        title: "Измельчите суп",
                        text: "Измельчите всё в блендере до однородной массы. Если смесь слишком густая, добавьте немного холодной воды. Попробуйте и при необходимости добавьте приправы.",
                        image: "Измельчение гаспачо"
                    },
                    {
                        title: "Охладите и подавайте",
                        text: "Перелейте суп в ёмкость и поставьте в холодильник до полного охлаждения. Подавайте в тарелках или стаканах, украсив нарезанными овощами или гренками.",
                        image: "Подача гаспачо"
                    }
                ],

                history: "Гаспачо тесно связано с Андалусией на юге Испании. Первые варианты этого супа существовали ещё до появления помидоров в Европе. Их готовили из хлеба, оливкового масла, уксуса, воды и чеснока. Постепенно помидоры и перец стали важными ингредиентами, благодаря чему появился знакомый нам красный гаспачо.",

                fact: "В отличие от многих других известных испанских блюд, гаспачо традиционно подают холодным. Особенно популярным оно стало как освежающее летнее блюдо на юге Испании."

            },


            es: {

                name: "Gazpacho",

                label: "Sopa fría tradicional andaluza",

                description: "El gazpacho es una sopa fría y refrescante española preparada principalmente con tomates, pepinos, pimientos y aceite de oliva. Es especialmente popular durante los días calurosos de verano.",

                ingredients: [
                    {
                        title: "Ingredientes principales",
                        items: [
                            "800 g de tomates maduros",
                            "1 pepino",
                            "1 pimiento verde",
                            "1 cebolla pequeña",
                            "1 diente de ajo"
                        ]
                    },
                    {
                        title: "Condimentos",
                        items: [
                            "3 cucharadas de aceite de oliva",
                            "2 cucharadas de vinagre de vino",
                            "Un poco de agua fría, si es necesario",
                            "Sal y pimienta",
                            "Picatostes o verduras picadas para servir"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Lava las verduras",
                        text: "Lava cuidadosamente todas las verduras. Retira las semillas del pimiento. Pela el pepino si lo deseas. Corta todo en trozos pequeños.",
                        image: "Lavar y preparar las verduras"
                    },
                    {
                        title: "Combina los ingredientes",
                        text: "Coloca los tomates, el pepino, el pimiento, la cebolla y el ajo en una batidora. Añade el aceite de oliva, el vinagre, la sal y la pimienta.",
                        image: "Combinar las verduras"
                    },
                    {
                        title: "Tritura la sopa",
                        text: "Tritura todo hasta obtener una mezcla suave. Añade un poco de agua fría si está demasiado espesa. Prueba y ajusta los condimentos.",
                        image: "Triturar el gazpacho"
                    },
                    {
                        title: "Enfría y sirve",
                        text: "Pasa la sopa a un recipiente y refrigérala hasta que esté bien fría. Sírvela en cuencos o vasos, decorada con verduras picadas o picatostes.",
                        image: "Servir el gazpacho"
                    }
                ],

                history: "El gazpacho está estrechamente relacionado con Andalucía, en el sur de España. Las primeras versiones de esta sopa existían mucho antes de que los tomates llegaran a Europa desde América. Se preparaban con pan, aceite de oliva, vinagre, agua y ajo. Poco a poco, los tomates y los pimientos se convirtieron en ingredientes importantes.",

                fact: "A diferencia de muchos otros platos españoles famosos, el gazpacho se sirve tradicionalmente frío y es especialmente popular durante el verano."

            }

        }

    },


    /* =====================================
       TORTILLA DE PATATAS
    ===================================== */

    tortilla: {

        image: "../assets/images/tortilla.jpg",

        times: {
            en: "About 45 minutes",
            ru: "Примерно 45 минут",
            es: "Aproximadamente 45 minutos"
        },

        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones"
        },

        content: {

            en: {

                name: "Tortilla de patatas",

                label: "Traditional Spanish omelette",

                description: "Tortilla de patatas is a classic Spanish dish made with eggs and potatoes. It is often served as a tapa, a snack or even a main meal.",

                ingredients: [
                    {
                        title: "Main ingredients",
                        items: [
                            "600 g of potatoes",
                            "6 eggs",
                            "1 onion (optional)"
                        ]
                    },
                    {
                        title: "Other ingredients",
                        items: [
                            "Olive oil for cooking",
                            "Salt",
                            "Pepper (optional)"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Prepare the potatoes",
                        text: "Peel the potatoes and cut them into thin slices. If using onion, peel and finely chop it.",
                        image: "Prepare the potatoes"
                    },
                    {
                        title: "Cook the potatoes",
                        text: "With adult supervision, gently cook the potatoes and onion in olive oil until soft. They should become tender rather than very crispy. Drain off the excess oil.",
                        image: "Cook the potatoes"
                    },
                    {
                        title: "Mix with the eggs",
                        text: "Beat the eggs in a large bowl with salt. Add the cooked potatoes and onion. Mix gently and allow the mixture to rest briefly.",
                        image: "Mix potatoes and eggs"
                    },
                    {
                        title: "Cook the tortilla",
                        text: "Pour the mixture into a suitable non-stick pan. Cook over moderate heat until the bottom is set. With adult assistance, carefully turn the tortilla onto a plate and slide it back into the pan. Cook until fully set according to your preference.",
                        image: "Cook the Spanish tortilla"
                    }
                ],

                history: "Tortilla de patatas, also known as tortilla española, is one of the most recognizable dishes in Spain. Its exact origins are debated, but it became especially popular during the 19th century. Potatoes had arrived in Europe from the Americas centuries earlier and gradually became an important ingredient in Spanish cooking. The tortilla eventually became a common meal throughout the country.",

                fact: "There is an ongoing culinary debate in Spain about whether a tortilla should contain onion. Both versions are widely enjoyed!"

            },


            ru: {

                name: "Тортилья де пататас",

                label: "Традиционный испанский омлет",

                description: "Тортилья де пататас — классическое испанское блюдо из яиц и картофеля. Его часто подают в качестве тапаса, закуски или даже основного блюда.",

                ingredients: [
                    {
                        title: "Основные ингредиенты",
                        items: [
                            "600 г картофеля",
                            "6 яиц",
                            "1 луковица (по желанию)"
                        ]
                    },
                    {
                        title: "Дополнительные ингредиенты",
                        items: [
                            "Оливковое масло для приготовления",
                            "Соль",
                            "Перец (по желанию)"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Подготовьте картофель",
                        text: "Очистите картофель и нарежьте его тонкими ломтиками. Если используете лук, очистите и мелко нарежьте его.",
                        image: "Подготовка картофеля"
                    },
                    {
                        title: "Приготовьте картофель",
                        text: "Под присмотром взрослого аккуратно приготовьте картофель и лук в оливковом масле до мягкости. Они должны стать нежными, а не слишком хрустящими. Слейте лишнее масло.",
                        image: "Приготовление картофеля"
                    },
                    {
                        title: "Смешайте с яйцами",
                        text: "Взбейте яйца в большой миске с солью. Добавьте приготовленный картофель и лук. Аккуратно перемешайте и оставьте смесь ненадолго.",
                        image: "Смешивание картофеля и яиц"
                    },
                    {
                        title: "Приготовьте тортилью",
                        text: "Вылейте смесь на подходящую сковороду с антипригарным покрытием. Готовьте на умеренном огне, пока нижняя часть не схватится. С помощью взрослого аккуратно переверните омлет на тарелку и верните на сковороду. Доведите до полной готовности.",
                        image: "Приготовление испанской тортильи"
                    }
                ],

                history: "Тортилья де пататас, также известная как тортилья эспаньола, является одним из самых узнаваемых блюд Испании. Её точное происхождение остаётся предметом споров, но особую популярность блюдо приобрело в XIX веке. Картофель, привезённый в Европу из Америки, постепенно стал важным ингредиентом испанской кухни.",

                fact: "В Испании до сих пор спорят о том, нужно ли добавлять лук в тортилью. Оба варианта пользуются популярностью!"

            },


            es: {

                name: "Tortilla de patatas",

                label: "Tortilla española tradicional",

                description: "La tortilla de patatas es un plato clásico español preparado con huevos y patatas. Se sirve a menudo como tapa, aperitivo o incluso como plato principal.",

                ingredients: [
                    {
                        title: "Ingredientes principales",
                        items: [
                            "600 g de patatas",
                            "6 huevos",
                            "1 cebolla (opcional)"
                        ]
                    },
                    {
                        title: "Otros ingredientes",
                        items: [
                            "Aceite de oliva para cocinar",
                            "Sal",
                            "Pimienta (opcional)"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Prepara las patatas",
                        text: "Pela las patatas y córtalas en rodajas finas. Si utilizas cebolla, pélala y córtala finamente.",
                        image: "Preparar las patatas"
                    },
                    {
                        title: "Cocina las patatas",
                        text: "Con la supervisión de un adulto, cocina suavemente las patatas y la cebolla en aceite de oliva hasta que estén blandas. Escurre el exceso de aceite.",
                        image: "Cocinar las patatas"
                    },
                    {
                        title: "Mezcla con los huevos",
                        text: "Bate los huevos en un bol grande con sal. Añade las patatas y la cebolla cocinadas. Mezcla suavemente y deja reposar brevemente.",
                        image: "Mezclar las patatas y los huevos"
                    },
                    {
                        title: "Cocina la tortilla",
                        text: "Vierte la mezcla en una sartén antiadherente adecuada. Cocina a fuego medio hasta que la parte inferior esté cuajada. Con la ayuda de un adulto, dale la vuelta cuidadosamente usando un plato. Cocina hasta que esté completamente hecha.",
                        image: "Cocinar la tortilla española"
                    }
                ],

                history: "La tortilla de patatas, también conocida como tortilla española, es uno de los platos más reconocibles de España. Su origen exacto es objeto de debate, pero se hizo especialmente popular durante el siglo XIX. Las patatas llegaron a Europa desde América siglos antes y poco a poco se convirtieron en un ingrediente importante de la cocina española.",

                fact: "En España existe un debate culinario sobre si la tortilla debe llevar cebolla. ¡Las dos versiones son muy populares!"

            }

        }

    },


    /* =====================================
       CHURROS
    ===================================== */

    churros: {

        image: "../assets/images/churros.jpg",

        times: {
            en: "About 35 minutes",
            ru: "Примерно 35 минут",
            es: "Aproximadamente 35 minutos"
        },

        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones"
        },

        content: {

            en: {

                name: "Churros",

                label: "Traditional Spanish sweet treat",

                description: "Churros are crispy fried pastries made from a simple dough. They are often sprinkled with sugar and served with thick hot chocolate for dipping.",

                ingredients: [
                    {
                        title: "For the dough",
                        items: [
                            "250 ml of water",
                            "150 g of plain flour",
                            "1 tablespoon of vegetable oil",
                            "A pinch of salt"
                        ]
                    },
                    {
                        title: "For serving",
                        items: [
                            "Sugar for coating",
                            "Vegetable oil for frying",
                            "Thick chocolate sauce"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Prepare the dough",
                        text: "Heat the water with the salt and tablespoon of oil until hot. Remove it from the heat. Gradually add the flour and mix until a thick, smooth dough forms.",
                        image: "Prepare the churros dough"
                    },
                    {
                        title: "Shape the churros",
                        text: "Allow the dough to cool enough to handle. Transfer it into a piping bag fitted with a star-shaped nozzle. Pipe short strips onto a clean surface.",
                        image: "Shape the churros"
                    },
                    {
                        title: "Fry the churros",
                        text: "With adult supervision, carefully fry the churros in hot oil until golden and cooked through. Never leave the hot oil unattended. Drain them on kitchen paper.",
                        image: "Fry the churros"
                    },
                    {
                        title: "Add sugar and serve",
                        text: "While the churros are still warm, coat them with sugar. Serve with thick chocolate sauce for dipping.",
                        image: "Serve the churros"
                    }
                ],

                history: "Churros have a long history in Spanish cuisine. Their exact origins are uncertain, although one popular theory connects them to Spanish shepherds, who needed a simple pastry that could be prepared without an oven. Over time, churros became a popular street food and breakfast treat. Today, they are enjoyed throughout Spain, especially with thick hot chocolate.",

                fact: "In Spain, churros are traditionally enjoyed for breakfast or as a snack, often accompanied by a cup of thick chocolate."

            },


            ru: {

                name: "Чуррос",

                label: "Традиционное испанское сладкое лакомство",

                description: "Чуррос — это хрустящие жареные изделия из простого теста. Их часто посыпают сахаром и подают с густым горячим шоколадом.",

                ingredients: [
                    {
                        title: "Для теста",
                        items: [
                            "250 мл воды",
                            "150 г пшеничной муки",
                            "1 столовая ложка растительного масла",
                            "Щепотка соли"
                        ]
                    },
                    {
                        title: "Для подачи",
                        items: [
                            "Сахар для обсыпки",
                            "Растительное масло для жарки",
                            "Густой шоколадный соус"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Приготовьте тесто",
                        text: "Нагрейте воду с солью и столовой ложкой масла. Снимите с огня. Постепенно добавляйте муку и перемешивайте до образования густого однородного теста.",
                        image: "Приготовление теста для чуррос"
                    },
                    {
                        title: "Сформируйте чуррос",
                        text: "Дайте тесту остыть до температуры, при которой с ним можно работать. Переложите его в кондитерский мешок с насадкой в форме звёздочки. Выдавите короткие полоски.",
                        image: "Формирование чуррос"
                    },
                    {
                        title: "Обжарьте чуррос",
                        text: "Под присмотром взрослого осторожно обжарьте чуррос в горячем масле до золотистого цвета и полной готовности. Не оставляйте горячее масло без присмотра. Выложите изделия на бумажные полотенца.",
                        image: "Жарка чуррос"
                    },
                    {
                        title: "Добавьте сахар и подавайте",
                        text: "Пока чуррос ещё тёплые, обваляйте их в сахаре. Подавайте с густым шоколадным соусом.",
                        image: "Подача чуррос"
                    }
                ],

                history: "Чуррос имеют давнюю историю в испанской кухне. Их точное происхождение неизвестно, однако одна из популярных теорий связывает их с испанскими пастухами, которым требовалась простая выпечка, которую можно приготовить без духовки. Со временем чуррос стали популярной уличной едой и завтраком.",

                fact: "В Испании чуррос традиционно едят на завтрак или в качестве перекуса, часто вместе с чашкой густого горячего шоколада."

            },


            es: {

                name: "Churros",

                label: "Dulce tradicional español",

                description: "Los churros son unos dulces fritos y crujientes preparados con una masa sencilla. A menudo se espolvorean con azúcar y se sirven con chocolate espeso para mojar.",

                ingredients: [
                    {
                        title: "Para la masa",
                        items: [
                            "250 ml de agua",
                            "150 g de harina de trigo",
                            "1 cucharada de aceite vegetal",
                            "Una pizca de sal"
                        ]
                    },
                    {
                        title: "Para servir",
                        items: [
                            "Azúcar para cubrir",
                            "Aceite vegetal para freír",
                            "Chocolate espeso"
                        ]
                    }
                ],

                steps: [
                    {
                        title: "Prepara la masa",
                        text: "Calienta el agua con la sal y la cucharada de aceite. Retira del fuego. Añade la harina poco a poco y mezcla hasta obtener una masa espesa y homogénea.",
                        image: "Preparar la masa de churros"
                    },
                    {
                        title: "Da forma a los churros",
                        text: "Deja que la masa se enfríe lo suficiente para poder manejarla. Colócala en una manga pastelera con una boquilla de estrella. Forma tiras cortas.",
                        image: "Dar forma a los churros"
                    },
                    {
                        title: "Fríe los churros",
                        text: "Con la supervisión de un adulto, fríe cuidadosamente los churros en aceite caliente hasta que estén dorados y completamente hechos. No dejes nunca el aceite caliente sin vigilancia. Escúrrelos sobre papel de cocina.",
                        image: "Freír los churros"
                    },
                    {
                        title: "Añade azúcar y sirve",
                        text: "Mientras los churros todavía estén calientes, cúbrelos con azúcar. Sírvelos con chocolate espeso.",
                        image: "Servir los churros"
                    }
                ],

                history: "Los churros tienen una larga historia en la cocina española. Su origen exacto es incierto, aunque una teoría popular los relaciona con los pastores españoles, que necesitaban un dulce sencillo que pudiera prepararse sin horno. Con el tiempo, los churros se convirtieron en una comida callejera y un desayuno muy popular.",

                fact: "En España, los churros se disfrutan tradicionalmente en el desayuno o como merienda, a menudo acompañados de una taza de chocolate espeso."

            }

        }

    }

};


/* =========================================
   2. PAGE TRANSLATIONS
========================================= */

const recipeUI = {

    en: {
        home: "Home",
        dishes: "Dishes",
        ingredients: "Ingredients",
        ingredientsDescription: "Here is everything you need to prepare this dish.",
        instructions: "How to prepare it",
        instructionsDescription: "Follow these simple steps to prepare your dish.",
        preparation: "Preparation time",
        servings: "Servings",
        finished: "The finished dish",
        history: "A little bit of history",
        interestingFact: "Did you know?",
        backToDishes: "← Back to all dishes",
        homeButton: "Home",
        safety: "Cooking safety: Follow your teacher's instructions. Ask an adult for help when using knives, hot pans or hot oil. Be especially careful around hot cooking equipment."
    },

    ru: {
        home: "Главная",
        dishes: "Блюда",
        ingredients: "Ингредиенты",
        ingredientsDescription: "Вот всё, что понадобится для приготовления этого блюда.",
        instructions: "Способ приготовления",
        instructionsDescription: "Следуйте этим простым шагам, чтобы приготовить блюдо.",
        preparation: "Время приготовления",
        servings: "Количество порций",
        finished: "Готовое блюдо",
        history: "Немного истории",
        interestingFact: "А вы знали?",
        backToDishes: "← Вернуться ко всем блюдам",
        homeButton: "Главная",
        safety: "Безопасность на кухне: следуйте указаниям учителя. Просите взрослого о помощи при использовании ножей, горячих сковородок и масла. Будьте особенно осторожны рядом с горячим оборудованием."
    },

    es: {
        home: "Inicio",
        dishes: "Platos",
        ingredients: "Ingredientes",
        ingredientsDescription: "Aquí tienes todo lo necesario para preparar este plato.",
        instructions: "Cómo prepararlo",
        instructionsDescription: "Sigue estos sencillos pasos para preparar el plato.",
        preparation: "Tiempo de preparación",
        servings: "Raciones",
        finished: "El plato terminado",
        history: "Un poco de historia",
        interestingFact: "¿Sabías que...?",
        backToDishes: "← Volver a todos los platos",
        homeButton: "Inicio",
        safety: "Seguridad en la cocina: sigue las indicaciones del profesor. Pide ayuda a un adulto cuando utilices cuchillos, sartenes calientes o aceite caliente. Ten especial cuidado con los utensilios calientes."
    }

};


/* =========================================
   3. GENERATE RECIPE PAGE
========================================= */

function renderRecipe(language = "en") {

    const main = document.getElementById("recipePage");

    if (!main) return;

    const dish = main.dataset.dish;
    const recipe = recipeData[dish];

    if (!recipe) {

        main.innerHTML = "<p>Recipe not found.</p>";

        return;

    }

    const lang = recipe.content[language] ? language : "en";

    const data = recipe.content[lang];
    const ui = recipeUI[lang];

    document.title = data.name + " | Spanish National Cuisine";


    /* Ingredients */

    const ingredientsHTML = data.ingredients.map(group => `

        <div class="ingredient-group">

            <h3>${group.title}</h3>

            <ul class="ingredients-list">

                ${group.items.map(item => `
                    <li>${item}</li>
                `).join("")}

            </ul>

        </div>

    `).join("");


    /* Cooking steps */

    const stepsHTML = data.steps.map((step, index) => `

        <article class="recipe-step">

            <img
                src="https://placehold.co/700x450/e8f3f9/185b82?text=Step+${index + 1}"
                alt="${step.image}"
                loading="lazy"
            >

            <div>

                <span class="step-number">
                    ${index + 1}
                </span>

                <h3>${step.title}</h3>

                <p>${step.text}</p>

            </div>

        </article>

    `).join("");


    /* Complete page */

    main.innerHTML = `

        <div class="recipe-main">

            <!-- Breadcrumbs -->

            <nav class="breadcrumbs" aria-label="Breadcrumb">

                <a href="../index.html">${ui.home}</a>

                <span>›</span>

                <a href="../dishes.html">${ui.dishes}</a>

                <span>›</span>

                <span>${data.name}</span>

            </nav>


            <!-- Hero -->

            <section class="recipe-hero">

                <div class="recipe-hero-content">

                    <span class="recipe-label">
                        ${data.label}
                    </span>

                    <h1>${data.name}</h1>

                    <p>${data.description}</p>

                    <div class="recipe-stats">

                        <span class="recipe-stat">
                            ◷ ${recipe.times[lang]}
                        </span>

                        <span class="recipe-stat">
                            ${recipe.servings[lang]}
                        </span>

                    </div>

                </div>

                <img
                    class="recipe-hero-image"
                    src="${recipe.image}"
                    alt="${data.name}"
                >

            </section>


            <!-- Ingredients -->

            <section class="recipe-section">

                <h2 class="recipe-section-title">
                    ${ui.ingredients}
                </h2>

                <p class="recipe-section-description">
                    ${ui.ingredientsDescription}
                </p>

                <div class="ingredients-container">

                    ${ingredientsHTML}

                </div>

            </section>


            <!-- Instructions -->

            <section class="recipe-section">

                <h2 class="recipe-section-title">
                    ${ui.instructions}
                </h2>

                <p class="recipe-section-description">
                    ${ui.instructionsDescription}
                </p>

                <div class="recipe-steps">

                    ${stepsHTML}

                </div>

                <div class="recipe-safety">

                    <strong>⚠</strong> ${ui.safety}

                </div>

            </section>


            <!-- Finished dish -->

            <section class="finished-dish">

                <h2>${ui.finished}</h2>

                <img
                    src="${recipe.image}"
                    alt="${data.name} - finished dish"
                    loading="lazy"
                >

            </section>


            <!-- History -->

            <section class="history-section">

                <h2>📖 ${ui.history}</h2>

                <p>${data.history}</p>

                <div class="history-fact">

                    <strong>💡 ${ui.interestingFact}</strong>

                    <p>${data.fact}</p>

                </div>

            </section>


            <!-- Navigation -->

            <div class="recipe-navigation">

                <a href="../dishes.html">
                    ${ui.backToDishes}
                </a>

                <a href="../index.html">
                    ${ui.homeButton}
                </a>

            </div>

        </div>

    `;

}


/* =========================================
   4. CONNECT TO LANGUAGE SETTINGS
========================================= */

// Render the recipe using the currently saved language.

const currentLanguage = localStorage.getItem("language") || "en";

renderRecipe(currentLanguage);


// Update recipe content whenever the language changes.

const recipeLanguageSelect = document.getElementById("languageSelect");

if (recipeLanguageSelect) {

    recipeLanguageSelect.addEventListener("change", () => {

        renderRecipe(recipeLanguageSelect.value);

    });

}
