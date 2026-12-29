
/* =========================================
   1. RECIPE DATABASE
========================================= */

const recipeData = {
    paella: {
        image: "../assets/images/paella.jpg",
        times: {
            en: "About 80 minutes",
            ru: "Примерно 80 минут",
            es: "Aproximadamente 80 minutos",     
            de: "Etwa 80 Minuten",
            lv: "Apmēram 80 minūtes"
        },
        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones",
            de: "4 Portionen",
            lv: "4 porcijas"
        },
        content: {
           
            en: {
                name: "Paella",
                label: "Traditional Spanish main course",
                  description: "A rich Spanish rice dish made with chicken, chorizo and shrimp. Saffron gives the rice its characteristic golden colour, while vegetables, peas and herbs add flavour.",
                  
                  ingredients: [
                      {
                          title: "Main ingredients",
                          items: [
                              "300 g of paella or short-grain rice",
                              "250 g of boneless chicken",
                              "150 g of Spanish chorizo",
                              "200 g of large peeled shrimp",
                              "1 medium onion",
                              "1 small red bell pepper",
                              "3 cloves of garlic",
                              "1 tablespoon of tomato paste",
                              "75 g of green peas"
                          ]
                      },
                      {
                          title: "Seasoning and liquid",
                          items: [
                              "900 ml of chicken stock",
                              "A generous pinch of saffron",
                              "1 bay leaf",
                              "1 tablespoon of fresh thyme leaves",
                              "3 tablespoons of olive oil",
                              "Salt and black pepper",
                              "Lemon wedges for serving"
                          ]
                      }
                  ],
                  
                  steps: [
                      {
                          title: "Prepare the ingredients",
                          text: "Cut the chicken into small, evenly sized pieces. Slice the chorizo. Finely chop the onion, bell pepper and garlic. Measure the rice, peas and stock. If using frozen shrimp, thaw them beforehand and pat them dry.",
                          image: "../assets/images/steps/paella-step-1.jpg"
                      },
                      {
                          title: "Brown the chorizo",
                          text: "In a paella pan, large enameled cast-iron pan, or a large skillet, cook the chorizo in 2 tablespoons of olive oil until it’s lightly browned and some of the fat has rendered. Transfer the sausage to a plate.",
                          image: "../assets/images/steps/paella-step-2.jpg"
                      },
                      {
                          title: "Cook the vegetables",
                          text: "Add the onion and bell pepper to the same pan and cook until softened, about 5 minutes. Add the garlic and cook 1 minute more. Last, stir in the tomato paste.",
                          image: "../assets/images/steps/paella-step-3.jpg"
                      },
                      {
                          title: "Add the rice",
                          text: "Add the rice and cook until lightly toasted and coated with the vegetable mixture, about 2 minutes.",
                          image: "../assets/images/steps/paella-step-4.jpg"
                      },
                      {
                          title: "Add the cooking liquid and seasoning",
                          text: "Add the broth, saffron, bay leaf, salt and pepper to the pan. Bring it to a boil.",
                          image: "../assets/images/steps/paella-step-5.jpg"
                      },
                      {
                          title: "Simmer",
                          text: "Cover with a lid and simmer over low heat until the rice is tender and most of the liquid is absorbed, about 15 minutes. Stir in the peas, browned chorizo, and thyme, then remove from the heat and keep warm while you cook the seafood.",
                          image: "../assets/images/steps/paella-step-6.jpg"
                      },
                      {
                          title: "Cook the shrimp",
                          text: "In a separate skillet, heat 2 tablespoons of oil until shimmering. Add the shrimp, season with salt and pepper, and cook until pink and cooked through.",
                          image: "../assets/images/steps/paella-step-7.jpg"
                      },
                      {
                          title: "Add to paella",
                          text: "Add the shrimp to the paella and cover to keep warm.",
                          image: "../assets/images/steps/paella-step-8.jpg"
                      },
                      {
                          title: "Cook the chicken",
                          text: "Heat 1 tablespoon of olive oil in a wide, deep frying pan over medium heat. Add the chicken, season lightly with salt and pepper, and cook until the chicken turns golden on the outside and cooked through in the centre. Transfer to a plate.",
                          image: "../assets/images/steps/paella-step-9.jpg"
                      },
                      {
                          title: "Add chicken to paella",
                          text: "Add the cooked chicken to paella and enjoy your meal",
                          image: "../assets/images/steps/paella-step-10.jpg"
                      }
                  ],
                history: "Paella originated in the region of Valencia, on Spain's eastern coast. It developed as a rural dish, prepared by farmers using rice and ingredients that were available locally. Traditional Valencian paella commonly includes rice, chicken, rabbit and beans. Seafood versions became popular in coastal areas. Today, paella is enjoyed throughout Spain and internationally.",
                fact: "The name paella comes from the Valencian word for the wide, shallow pan in which the dish is traditionally prepared."
            },

            ru: {
                name: "Паэлья",
                label: "Традиционное испанское основное блюдо",
                description: "Сытное испанское блюдо из риса с курицей, чоризо и креветками. Шафран придаёт рису характерный золотистый цвет, а овощи, горошек и зелень добавляют аромат.",
   
                  ingredients: [
                      {
                          title: "Основные ингредиенты",
                          items: [
                              "300 г риса для паэльи или круглозёрного риса",
                              "250 г куриного филе без костей",
                              "150 г испанской колбасы чоризо",
                              "200 г крупных очищенных креветок",
                              "1 средняя луковица",
                              "1 небольшой красный болгарский перец",
                              "3 зубчика чеснока",
                              "1 столовая ложка томатной пасты",
                              "75 г зелёного горошка"
                          ]
                      },
                      {
                          title: "Приправы и жидкость",
                          items: [
                              "900 мл куриного бульона",
                              "Большая щепотка шафрана",
                              "1 лавровый лист",
                              "1 столовая ложка свежих листьев тимьяна",
                              "5 столовых ложек оливкового масла",
                              "Соль и чёрный перец",
                              "Дольки лимона для подачи"
                          ]
                      }
                  ],
                  
                  steps: [
                      {
                          title: "Подготовьте ингредиенты",
                          text: "Нарежьте курицу небольшими кусочками одинакового размера. Нарежьте чоризо ломтиками. Мелко нарежьте лук, болгарский перец и чеснок. Отмерьте рис, горошек и бульон. Если используете замороженные креветки, заранее разморозьте их и обсушите.",
                          image: "../assets/images/steps/paella-step-1.jpg"
                      },
                      {
                          title: "Обжарьте чоризо",
                          text: "В сковороде для паэльи, большой эмалированной чугунной сковороде или обычной большой сковороде разогрейте 2 столовые ложки оливкового масла. Обжарьте чоризо до лёгкой золотистой корочки, чтобы выделилась часть жира. Переложите колбасу на тарелку.",
                          image: "../assets/images/steps/paella-step-2.jpg"
                      },
                      {
                          title: "Приготовьте овощи",
                          text: "Добавьте лук и болгарский перец в ту же сковороду и готовьте около 5 минут, пока они не станут мягкими. Добавьте чеснок и готовьте ещё 1 минуту. В конце вмешайте томатную пасту.",
                          image: "../assets/images/steps/paella-step-3.jpg"
                      },
                      {
                          title: "Добавьте рис",
                          text: "Добавьте рис и готовьте около 2 минут, пока он слегка не поджарится и не покроется овощной смесью.",
                          image: "../assets/images/steps/paella-step-4.jpg"
                      },
                      {
                          title: "Добавьте жидкость и приправы",
                          text: "Добавьте в сковороду бульон, шафран, лавровый лист, соль и чёрный перец. Доведите до кипения.",
                          image: "../assets/images/steps/paella-step-5.jpg"
                      },
                      {
                          title: "Тушите",
                          text: "Накройте крышкой и готовьте на слабом огне около 15 минут, пока рис не станет мягким, а большая часть жидкости не впитается. Добавьте горошек, обжаренное чоризо и тимьян. Снимите с огня и держите в тепле, пока готовите креветки.",
                          image: "../assets/images/steps/paella-step-6.jpg"
                      },
                      {
                          title: "Приготовьте креветки",
                          text: "В отдельной сковороде разогрейте 2 столовые ложки масла до появления лёгкого мерцания. Добавьте креветки, приправьте солью и перцем и готовьте, пока они не станут розовыми и полностью не приготовятся.",
                          image: "../assets/images/steps/paella-step-7.jpg"
                      },
                      {
                          title: "Добавьте креветки в паэлью",
                          text: "Добавьте креветки в паэлью и накройте крышкой, чтобы сохранить тепло.",
                          image: "../assets/images/steps/paella-step-8.jpg"
                      },
                      {
                          title: "Приготовьте курицу",
                          text: "Разогрейте 1 столовую ложку оливкового масла в широкой глубокой сковороде на среднем огне. Добавьте курицу, слегка приправьте солью и перцем и готовьте, пока она не подрумянится снаружи и полностью не приготовится внутри. Переложите на тарелку.",
                          image: "../assets/images/steps/paella-step-9.jpg"
                      },
                      {
                          title: "Добавьте курицу в паэлью",
                          text: "Добавьте приготовленную курицу в паэлью и наслаждайтесь блюдом!",
                          image: "../assets/images/steps/paella-step-10.jpg"
                      }
                  ],
                history: "Паэлья появилась в испанском регионе Валенсия, расположенном на восточном побережье страны. Изначально это было деревенское блюдо, которое готовили фермеры из риса и доступных местных продуктов. В традиционную валенсийскую паэлью часто добавляют курицу, кролика и фасоль. Морские варианты стали популярны в прибрежных районах.",
                fact: "Название «паэлья» происходит от валенсийского слова, обозначающего широкую неглубокую сковороду, в которой традиционно готовят это блюдо."
            },

            es: {
                name: "Paella",
                label: "Plato principal tradicional español",
               description: "Un sabroso plato español de arroz con pollo, chorizo y gambas. El azafrán da al arroz su característico color dorado, mientras que las verduras, los guisantes y las hierbas aportan sabor.",
               
               ingredients: [
                   {
                       title: "Ingredientes principales",
                       items: [
                           "300 g de arroz para paella o arroz de grano corto",
                           "250 g de pollo deshuesado",
                           "150 g de chorizo español",
                           "200 g de gambas grandes peladas",
                           "1 cebolla mediana",
                           "1 pimiento rojo pequeño",
                           "3 dientes de ajo",
                           "1 cucharada de tomate concentrado",
                           "75 g de guisantes"
                       ]
                   },
                   {
                       title: "Condimentos y líquidos",
                       items: [
                           "900 ml de caldo de pollo",
                           "Una pizca generosa de azafrán",
                           "1 hoja de laurel",
                           "1 cucharadita de pimentón",
                           "5 cucharadas de aceite de oliva",
                           "Sal y pimienta negra",
                           "Gajos de limón para servir"
                       ]
                   }
               ],
               
               steps: [
                      {
                          title: "Prepara los ingredientes",
                          text: "Corta el pollo en trozos pequeños y de tamaño uniforme. Corta el chorizo en rodajas. Pica finamente la cebolla, el pimiento y el ajo. Mide el arroz, los guisantes y el caldo. Si utilizas gambas congeladas, descongélalas con antelación y sécalas bien.",
                          image: "../assets/images/steps/paella-step-1.jpg"
                      },
                      {
                          title: "Dora el chorizo",
                          text: "En una paellera, una sartén grande de hierro fundido esmaltado o una sartén amplia, calienta 2 cucharadas de aceite de oliva. Cocina el chorizo hasta que esté ligeramente dorado y haya soltado parte de su grasa. Retíralo y colócalo en un plato.",
                          image: "../assets/images/steps/paella-step-2.jpg"
                      },
                      {
                          title: "Cocina las verduras",
                          text: "Añade la cebolla y el pimiento a la misma sartén y cocínalos durante unos 5 minutos, hasta que estén tiernos. Añade el ajo y cocina 1 minuto más. Por último, incorpora el tomate concentrado.",
                          image: "../assets/images/steps/paella-step-3.jpg"
                      },
                      {
                          title: "Añade el arroz",
                          text: "Añade el arroz y cocínalo durante unos 2 minutos, hasta que esté ligeramente tostado y cubierto con la mezcla de verduras.",
                          image: "../assets/images/steps/paella-step-4.jpg"
                      },
                      {
                          title: "Añade el líquido y los condimentos",
                          text: "Añade el caldo, el azafrán, la hoja de laurel, la sal y la pimienta a la sartén. Lleva la mezcla a ebullición.",
                          image: "../assets/images/steps/paella-step-5.jpg"
                      },
                      {
                          title: "Cocina a fuego lento",
                          text: "Tapa la sartén y cocina a fuego lento durante unos 15 minutos, hasta que el arroz esté tierno y haya absorbido la mayor parte del líquido. Incorpora los guisantes, el chorizo dorado y el tomillo. Retira del fuego y mantén la paella caliente mientras preparas las gambas.",
                          image: "../assets/images/steps/paella-step-6.jpg"
                      },
                      {
                          title: "Cocina las gambas",
                          text: "En otra sartén, calienta 2 cucharadas de aceite hasta que esté bien caliente. Añade las gambas, salpimienta y cocínalas hasta que estén rosadas y completamente hechas.",
                          image: "../assets/images/steps/paella-step-7.jpg"
                      },
                      {
                          title: "Añade las gambas a la paella",
                          text: "Añade las gambas a la paella y tapa para mantener el calor.",
                          image: "../assets/images/steps/paella-step-8.jpg"
                      },
                      {
                          title: "Cocina el pollo",
                          text: "Calienta 1 cucharada de aceite de oliva en una sartén amplia y profunda a fuego medio. Añade el pollo, sazona ligeramente con sal y pimienta y cocínalo hasta que esté dorado por fuera y completamente hecho por dentro. Retíralo y colócalo en un plato.",
                          image: "../assets/images/steps/paella-step-9.jpg"
                      },
                      {
                          title: "Añade el pollo a la paella",
                          text: "Añade el pollo ya cocinado a la paella y ¡disfruta de tu comida!",
                          image: "../assets/images/steps/paella-step-10.jpg"
                      }
                  ],
                history: "La paella nació en la región de Valencia, en la costa este de España. Originalmente era un plato rural preparado por agricultores con arroz e ingredientes disponibles en la zona. La paella valenciana tradicional suele incluir arroz, pollo, conejo y judías. Las versiones con mariscos se hicieron populares en las zonas costeras.",
                fact: "El nombre paella procede de una palabra valenciana que significa la sartén ancha y poco profunda en la que se prepara tradicionalmente este plato."
            },
               
            de: {
                name: "Paella",
                label: "Traditionelles spanisches Hauptgericht",
            
               description: "Ein herzhaftes spanisches Reisgericht mit Hähnchen, Chorizo und Garnelen. Safran verleiht dem Reis seine typische goldene Farbe, während Gemüse, Erbsen und Kräuter für zusätzlichen Geschmack sorgen.",
               
               ingredients: [
                   {
                       title: "Hauptzutaten",
                       items: [
                           "300 g Paella-Reis oder Rundkornreis",
                           "250 g Hähnchenfleisch ohne Knochen",
                           "150 g spanische Chorizo",
                           "200 g große, geschälte Garnelen",
                           "1 mittelgroße Zwiebel",
                           "1 kleine rote Paprika",
                           "3 Knoblauchzehen",
                           "1 Esslöffel Tomatenmark",
                           "75 g grüne Erbsen"
                       ]
                   },
                   {
                       title: "Gewürze und Flüssigkeiten",
                       items: [
                           "900 ml Hühnerbrühe",
                           "Eine großzügige Prise Safran",
                           "1 Lorbeerblatt",
                           "1 Esslöffel frische Thymianblätter",
                           "5 Esslöffel Olivenöl",
                           "Salz und schwarzer Pfeffer",
                           "Zitronenspalten zum Servieren"
                       ]
                   }
               ],
               
               steps: [
                         {
                             title: "Zutaten vorbereiten",
                             text: "Das Hähnchen in kleine, gleich große Stücke schneiden. Die Chorizo in Scheiben schneiden. Zwiebel, Paprika und Knoblauch fein hacken. Reis, Erbsen und Brühe abmessen. Falls tiefgekühlte Garnelen verwendet werden, diese vorher auftauen und trocken tupfen.",
                             image: "../assets/images/steps/paella-step-1.jpg"
                         },
                         {
                             title: "Chorizo anbraten",
                             text: "In einer Paellapfanne, einer großen emaillierten Gusseisenpfanne oder einer großen Bratpfanne 2 Esslöffel Olivenöl erhitzen. Die Chorizo darin leicht goldbraun anbraten, bis etwas Fett austritt. Anschließend auf einen Teller legen.",
                             image: "../assets/images/steps/paella-step-2.jpg"
                         },
                         {
                             title: "Das Gemüse garen",
                             text: "Zwiebel und Paprika in dieselbe Pfanne geben und etwa 5 Minuten garen, bis sie weich sind. Den Knoblauch hinzufügen und eine weitere Minute garen. Zum Schluss das Tomatenmark einrühren.",
                             image: "../assets/images/steps/paella-step-3.jpg"
                         },
                         {
                             title: "Den Reis hinzufügen",
                             text: "Den Reis hinzufügen und etwa 2 Minuten garen, bis er leicht angeröstet und mit der Gemüsemischung überzogen ist.",
                             image: "../assets/images/steps/paella-step-4.jpg"
                         },
                         {
                             title: "Flüssigkeit und Gewürze hinzufügen",
                             text: "Brühe, Safran, Lorbeerblatt, Salz und Pfeffer in die Pfanne geben. Alles zum Kochen bringen.",
                             image: "../assets/images/steps/paella-step-5.jpg"
                         },
                         {
                             title: "Bei niedriger Hitze köcheln lassen",
                             text: "Die Pfanne mit einem Deckel abdecken und bei niedriger Hitze etwa 15 Minuten köcheln lassen, bis der Reis weich ist und der größte Teil der Flüssigkeit aufgenommen wurde. Erbsen, angebratene Chorizo und Thymian unterrühren. Vom Herd nehmen und warm halten, während die Garnelen zubereitet werden.",
                             image: "../assets/images/steps/paella-step-6.jpg"
                         },
                         {
                             title: "Die Garnelen zubereiten",
                             text: "In einer separaten Pfanne 2 Esslöffel Öl erhitzen, bis es heiß ist. Die Garnelen hinzufügen, mit Salz und Pfeffer würzen und garen, bis sie rosa und vollständig durchgegart sind.",
                             image: "../assets/images/steps/paella-step-7.jpg"
                         },
                         {
                             title: "Die Garnelen zur Paella geben",
                             text: "Die Garnelen zur Paella geben und die Pfanne abdecken, damit alles warm bleibt.",
                             image: "../assets/images/steps/paella-step-8.jpg"
                         },
                         {
                             title: "Das Hähnchen zubereiten",
                             text: "1 Esslöffel Olivenöl in einer breiten, tiefen Pfanne bei mittlerer Hitze erhitzen. Das Hähnchen hinzufügen, leicht mit Salz und Pfeffer würzen und anbraten, bis es außen goldbraun und innen vollständig durchgegart ist. Anschließend auf einen Teller legen.",
                             image: "../assets/images/steps/paella-step-9.jpg"
                         },
                         {
                             title: "Das Hähnchen zur Paella geben",
                             text: "Das gegarte Hähnchen zur Paella geben und das Gericht genießen!",
                             image: "../assets/images/steps/paella-step-10.jpg"
                         }
                     ],
                   history: "Die Paella stammt aus der Region Valencia an der Ostküste Spaniens. Ursprünglich war sie ein ländliches Gericht, das von Bauern mit Reis und regional verfügbaren Zutaten zubereitet wurde. Die traditionelle valencianische Paella enthält häufig Reis, Hähnchen, Kaninchen und Bohnen. Varianten mit Meeresfrüchten wurden in den Küstenregionen beliebt. Heute wird Paella in ganz Spanien und auch international gegessen.",
               
                   fact: "Der Name Paella stammt von einem valencianischen Wort für die breite, flache Pfanne, in der das Gericht traditionell zubereitet wird."
               },

            lv: {
                name: "Paelja",
                label: "Tradicionāls spāņu pamatēdiens",
               description: "Sātīgs spāņu rīsu ēdiens ar vistu, čorizo desu un garnelēm. Safrāns piešķir rīsiem raksturīgo zeltaino krāsu, bet dārzeņi, zirnīši un garšaugi papildina ēdiena garšu.",
               
               ingredients: [
                   {
                       title: "Galvenās sastāvdaļas",
                       items: [
                           "300 g paeljas rīsu vai īsgraudu rīsu",
                           "250 g vistas gaļas bez kauliem",
                           "150 g spāņu čorizo desas",
                           "200 g lielu, nomizotu garneļu",
                           "1 vidējs sīpols",
                           "1 maza sarkanā paprika",
                           "3 ķiploka daiviņas",
                           "1 ēdamkarote tomātu pastas",
                           "75 g zaļo zirnīšu"
                       ]
                   },
                   {
                       title: "Garšvielas un šķidrās sastāvdaļas",
                       items: [
                           "900 ml vistas buljona",
                           "Dāsna šķipsniņa safrāna",
                           "1 lauru lapa",
                           "1 ēdamkarote svaigu timiāna lapiņu",
                           "5 ēdamkarotes olīveļļas",
                           "Sāls un melnie pipari",
                           "Citrona daiviņas pasniegšanai"
                       ]
                   }
               ],
               
               steps: [
                      {
                          title: "Sagatavo sastāvdaļas",
                          text: "Sagriez vistu mazos, vienāda izmēra gabaliņos. Sagriez čorizo šķēlītēs. Smalki sakapā sīpolu, papriku un ķiplokus. Nomēri rīsus, zirnīšus un buljonu. Ja izmanto saldētas garneles, iepriekš tās atkausē un nosusini.",
                          image: "../assets/images/steps/paella-step-1.jpg"
                      },
                      {
                          title: "Apcep čorizo",
                          text: "Paeljas pannā, lielā emaljētā čuguna pannā vai lielā cepampannā uzkarsē 2 ēdamkarotes olīveļļas. Apcep čorizo, līdz tā kļūst viegli zeltaina un izdalās daļa tauku. Pārliec desu uz šķīvja.",
                          image: "../assets/images/steps/paella-step-2.jpg"
                      },
                      {
                          title: "Pagatavo dārzeņus",
                          text: "Pievieno sīpolu un papriku tajā pašā pannā un cep apmēram 5 minūtes, līdz tie kļūst mīksti. Pievieno ķiplokus un cep vēl 1 minūti. Visbeidzot iemaisi tomātu pastu.",
                          image: "../assets/images/steps/paella-step-3.jpg"
                      },
                      {
                          title: "Pievieno rīsus",
                          text: "Pievieno rīsus un cep apmēram 2 minūtes, līdz tie ir viegli apgrauzdēti un pārklāti ar dārzeņu maisījumu.",
                          image: "../assets/images/steps/paella-step-4.jpg"
                      },
                      {
                          title: "Pievieno šķidrumu un garšvielas",
                          text: "Pievieno pannā buljonu, safrānu, lauru lapu, sāli un melnos piparus. Uzkarsē līdz vārīšanās temperatūrai.",
                          image: "../assets/images/steps/paella-step-5.jpg"
                      },
                      {
                          title: "Sautē uz lēnas uguns",
                          text: "Uzliec pannai vāku un sautē uz lēnas uguns apmēram 15 minūtes, līdz rīsi kļūst mīksti un lielākā daļa šķidruma ir uzsūkusies. Iemaisi zirnīšus, apcepto čorizo un timiānu. Noņem pannu no uguns un turi siltumā, kamēr gatavo garneles.",
                          image: "../assets/images/steps/paella-step-6.jpg"
                      },
                      {
                          title: "Pagatavo garneles",
                          text: "Atsevišķā pannā uzkarsē 2 ēdamkarotes eļļas, līdz tā ir karsta. Pievieno garneles, pieber sāli un piparus un cep, līdz tās kļūst rozā un ir pilnībā gatavas.",
                          image: "../assets/images/steps/paella-step-7.jpg"
                      },
                      {
                          title: "Pievieno garneles paeljai",
                          text: "Pievieno garneles paeljai un uzliec pannai vāku, lai ēdiens saglabātos silts.",
                          image: "../assets/images/steps/paella-step-8.jpg"
                      },
                      {
                          title: "Pagatavo vistu",
                          text: "Plašā, dziļā pannā uz vidējas uguns uzkarsē 1 ēdamkaroti olīveļļas. Pievieno vistu, viegli pieber sāli un piparus un cep, līdz tā no ārpuses kļūst zeltaina un iekšpusē ir pilnībā gatava. Pārliec uz šķīvja.",
                          image: "../assets/images/steps/paella-step-9.jpg"
                      },
                      {
                          title: "Pievieno vistu paeljai",
                          text: "Pievieno pagatavoto vistu paeljai un izbaudi maltīti!",
                          image: "../assets/images/steps/paella-step-10.jpg"
                      }
                  ],
                history: "Paeljas izcelsme meklējama Valensijas reģionā Spānijas austrumu piekrastē. Sākotnēji tas bija lauku ēdiens, ko zemnieki gatavoja no rīsiem un vietēji pieejamām sastāvdaļām. Tradicionālajā Valensijas paeljā bieži izmanto rīsus, vistas gaļu, truša gaļu un pupiņas. Piekrastes reģionos kļuva populāras arī jūras velšu versijas. Mūsdienās paelju bauda visā Spānijā un arī citās pasaules valstīs.",
            
                fact: "Nosaukums „paelja” cēlies no valensiešu valodas vārda, kas apzīmē plato, seklo pannu, kurā šo ēdienu tradicionāli gatavo."
            }
        },
    },

    /* =====================================
       GAZPACHO
    ===================================== */

    gazpacho: {
        image: "../assets/images/gazpacho.jpg",
        times: {
            en: "About 25 minutes",
            ru: "Примерно 25 минут",
            es: "Aproximadamente 25 minutos",
            de: "Etwa 25 Minuten",
            lv: "Apmēram 25 minūtes"

        },
        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones",
            de: "4 Portionen",
            lv: "4 porcijas"
        },
        content: {

            en: {
                name: "Gazpacho",
                label: "Traditional Andalusian cold soup",
               description: "Gazpacho Andaluz is a refreshing cold Spanish soup made from ripe tomatoes, cucumber, red bell pepper and olive oil. A little vinegar adds freshness, while tomato juice creates a smooth texture. It is perfect for warm days and can be prepared in about 25 minutes.",
               
               ingredients: [
                   {
                       title: "Main ingredients",
                       items: [
                           "700 g of ripe red tomatoes",
                           "1 red bell pepper",
                           "1 medium cucumber",
                           "1 small red onion",
                           "1 clove of garlic"
                       ]
                   },
                   {
                       title: "Seasoning and liquid",
                       items: [
                           "350 ml of tomato juice, preferably chilled",
                           "6 tablespoons of extra-virgin olive oil",
                           "1 tablespoon of sherry or red wine vinegar",
                           "1¼ teaspoons of salt",
                           "A little cold water, if needed",
                           "Black pepper to taste"
                       ]
                   },
                   {
                       title: "Optional toppings",
                       items: [
                           "Croutons",
                           "Finely diced cucumber",
                           "Finely diced bell pepper",
                           "A drizzle of olive oil"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Prepare the onion",
                       text: "Peel and roughly chop the red onion. Place it in a small bowl and cover it with cold water. Leave it for 10 minutes, then drain thoroughly. This helps soften the onion's strong flavour.",
                       image: "../assets/images/steps/gazpacho-step-1.jpg"
                   },
                   {
                       title: "Prepare the vegetables",
                       text: "Wash the tomatoes, bell pepper and cucumber. Remove the cores from the tomatoes and the seeds from the pepper. Cut the tomatoes, pepper and cucumber into medium-sized pieces. Peel and roughly chop the garlic.",
                       image: "../assets/images/steps/gazpacho-step-2.jpg"
                   },
                   {
                       title: "Blend the vegetables",
                       text: "Place the tomatoes, bell pepper, cucumber and garlic into a blender. If the blender is too full, blend the vegetables in two batches. Add the drained onion, salt and vinegar. Blend for about 2 minutes, until the mixture is smooth.",
                       image: "../assets/images/steps/gazpacho-step-3.jpg"
                   },
                   {
                       title: "Add the olive oil",
                       text: "With the blender running at a low speed, slowly pour in the olive oil. Continue blending until the oil is fully incorporated and the soup has a smooth, slightly creamy texture.",
                       image: "../assets/images/steps/gazpacho-step-4.jpg"
                   },
                   {
                       title: "Strain and season the soup",
                       text: "Place a fine-mesh strainer over a large bowl. Pour the blended mixture through it, using a spoon or ladle to gently push the liquid through. Discard the remaining solids. Stir in the chilled tomato juice. Taste the soup and add more salt, pepper or vinegar if needed. If it is too thick, add a little cold water.",
                       image: "../assets/images/steps/gazpacho-step-5.jpg"
                   },
                   {
                       title: "Serve the gazpacho",
                       text: "Pour the soup into bowls or glasses and serve immediately. Since the ingredients and tomato juice were chilled beforehand, the gazpacho should already be refreshing. Finish with a drizzle of olive oil and, if desired, add croutons or finely diced vegetables.",
                       image: "../assets/images/steps/gazpacho-step-6.jpg"
                   }
               ],
                history: "Gazpacho is strongly associated with Andalusia, in southern Spain. Early versions of the soup existed long before tomatoes arrived in Europe from the Americas. They were made using bread, olive oil, vinegar, water and garlic. Tomatoes and peppers gradually became important ingredients, creating the familiar red gazpacho known today.",

                fact: "Unlike many other famous Spanish dishes, gazpacho is traditionally served cold. It became especially popular as a refreshing summer meal in southern Spain."
            },

            ru: {
                name: "Гаспачо",
                label: "Традиционный андалусский холодный суп",
               description: "Андалусский гаспачо — освежающий холодный испанский суп из спелых помидоров, огурца, красного сладкого перца и оливкового масла. Немного уксуса придаёт ему свежесть, а томатный сок делает текстуру более однородной. Это отличное блюдо для тёплых дней, которое можно приготовить примерно за 25 минут.",
               
               ingredients: [
                   {
                       title: "Основные ингредиенты",
                       items: [
                           "700 г спелых красных помидоров",
                           "1 красный болгарский перец",
                           "1 средний огурец",
                           "1 небольшая красная луковица",
                           "1 зубчик чеснока"
                       ]
                   },
                   {
                       title: "Приправы и жидкость",
                       items: [
                           "350 мл томатного сока, желательно охлаждённого",
                           "6 столовых ложек оливкового масла первого холодного отжима",
                           "1 столовая ложка хересного или красного винного уксуса",
                           "1¼ чайной ложки соли",
                           "Немного холодной воды при необходимости",
                           "Чёрный перец по вкусу"
                       ]
                   },
                   {
                       title: "Дополнительные добавки",
                       items: [
                           "Гренки",
                           "Мелко нарезанный огурец",
                           "Мелко нарезанный болгарский перец",
                           "Немного оливкового масла для подачи"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Подготовьте лук",
                       text: "Очистите красную луковицу и крупно нарежьте её. Положите лук в небольшую миску и залейте холодной водой. Оставьте на 10 минут, затем хорошо слейте воду. Это поможет смягчить резкий вкус лука.",
                       image: "../assets/images/steps/gazpacho-step-1.jpg"
                   },
                   {
                       title: "Подготовьте овощи",
                       text: "Помойте помидоры, болгарский перец и огурец. Удалите плодоножки помидоров и семена из перца. Нарежьте помидоры, перец и огурец средними кусочками. Очистите и крупно нарежьте чеснок.",
                       image: "../assets/images/steps/gazpacho-step-2.jpg"
                   },
                   {
                       title: "Измельчите овощи",
                       text: "Положите помидоры, болгарский перец, огурец и чеснок в блендер. Если чаша слишком полная, измельчайте овощи в два захода. Добавьте обсушенный лук, соль и уксус. Взбивайте около 2 минут до однородной массы.",
                       image: "../assets/images/steps/gazpacho-step-3.jpg"
                   },
                   {
                       title: "Добавьте оливковое масло",
                       text: "Не выключая блендер, уменьшите скорость и постепенно влейте оливковое масло. Продолжайте взбивать, пока масло полностью не смешается с овощами, а суп не приобретёт гладкую, слегка кремовую текстуру.",
                       image: "../assets/images/steps/gazpacho-step-4.jpg"
                   },
                   {
                       title: "Процедите и приправьте суп",
                       text: "Поставьте мелкое сито над большой миской. Перелейте через него овощную смесь, аккуратно помогая жидкости проходить с помощью ложки или половника. Оставшуюся мякоть удалите. Добавьте охлаждённый томатный сок и перемешайте. Попробуйте суп и при необходимости добавьте соль, перец или уксус. Если он слишком густой, добавьте немного холодной воды.",
                       image: "../assets/images/steps/gazpacho-step-5.jpg"
                   },
                   {
                       title: "Подавайте гаспачо",
                       text: "Разлейте суп по тарелкам или стаканам и подавайте сразу. Благодаря заранее охлаждённым ингредиентам и томатному соку гаспачо уже должно быть освежающим. Добавьте немного оливкового масла и, по желанию, украсьте гренками или мелко нарезанными овощами.",
                       image: "../assets/images/steps/gazpacho-step-6.jpg"
                   }
               ],
                history: "Гаспачо тесно связано с Андалусией на юге Испании. Первые варианты этого супа существовали ещё до появления помидоров в Европе. Их готовили из хлеба, оливкового масла, уксуса, воды и чеснока. Постепенно помидоры и перец стали важными ингредиентами, благодаря чему появился знакомый нам красный гаспачо.",

                fact: "В отличие от многих других известных испанских блюд, гаспачо традиционно подают холодным. Особенно популярным оно стало как освежающее летнее блюдо на юге Испании."
            },

            es: {
                name: "Gazpacho",
                label: "Sopa fría tradicional andaluza",
               description: "El gazpacho andaluz es una sopa fría y refrescante preparada con tomates maduros, pepino, pimiento rojo y aceite de oliva. Un poco de vinagre aporta frescura, mientras que el zumo de tomate crea una textura suave. Es perfecto para los días cálidos y se puede preparar en unos 25 minutos.",
               
               ingredients: [
                   {
                       title: "Ingredientes principales",
                       items: [
                           "700 g de tomates rojos maduros",
                           "1 pimiento rojo",
                           "1 pepino mediano",
                           "1 cebolla roja pequeña",
                           "1 diente de ajo"
                       ]
                   },
                   {
                       title: "Condimentos y líquidos",
                       items: [
                           "350 ml de zumo de tomate, preferiblemente frío",
                           "6 cucharadas de aceite de oliva virgen extra",
                           "1 cucharada de vinagre de Jerez o vinagre de vino tinto",
                           "1¼ cucharaditas de sal",
                           "Un poco de agua fría, si es necesario",
                           "Pimienta negra al gusto"
                       ]
                   },
                   {
                       title: "Acompañamientos opcionales",
                       items: [
                           "Picatostes",
                           "Pepino cortado en dados pequeños",
                           "Pimiento cortado en dados pequeños",
                           "Un chorrito de aceite de oliva"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Prepara la cebolla",
                       text: "Pela y corta la cebolla roja en trozos grandes. Colócala en un cuenco pequeño y cúbrela con agua fría. Déjala reposar durante 10 minutos y después escúrrela bien. Esto ayuda a suavizar su sabor intenso.",
                       image: "../assets/images/steps/gazpacho-step-1.jpg"
                   },
                   {
                       title: "Prepara las verduras",
                       text: "Lava los tomates, el pimiento y el pepino. Retira los tallos de los tomates y las semillas del pimiento. Corta los tomates, el pimiento y el pepino en trozos medianos. Pela y corta el ajo en trozos grandes.",
                       image: "../assets/images/steps/gazpacho-step-2.jpg"
                   },
                   {
                       title: "Tritura las verduras",
                       text: "Coloca los tomates, el pimiento, el pepino y el ajo en una batidora. Si está demasiado llena, tritura las verduras en dos tandas. Añade la cebolla escurrida, la sal y el vinagre. Tritura durante unos 2 minutos hasta obtener una mezcla homogénea.",
                       image: "../assets/images/steps/gazpacho-step-3.jpg"
                   },
                   {
                       title: "Añade el aceite de oliva",
                       text: "Sin apagar la batidora, baja la velocidad y vierte lentamente el aceite de oliva. Sigue batiendo hasta que el aceite se integre por completo y la sopa tenga una textura suave y ligeramente cremosa.",
                       image: "../assets/images/steps/gazpacho-step-4.jpg"
                   },
                   {
                       title: "Cuela y sazona la sopa",
                       text: "Coloca un colador de malla fina sobre un recipiente grande. Vierte la mezcla y ayúdate de una cuchara o un cucharón para pasar el líquido. Desecha los restos sólidos. Incorpora el zumo de tomate frío y mezcla bien. Prueba la sopa y añade más sal, pimienta o vinagre si es necesario. Si está demasiado espesa, agrega un poco de agua fría.",
                       image: "../assets/images/steps/gazpacho-step-5.jpg"
                   },
                   {
                       title: "Sirve el gazpacho",
                       text: "Reparte la sopa en cuencos o vasos y sírvela inmediatamente. Como los ingredientes y el zumo de tomate estaban fríos, el gazpacho ya debería estar refrescante. Termina con un chorrito de aceite de oliva y, si quieres, añade picatostes o verduras cortadas en dados pequeños.",
                       image: "../assets/images/steps/gazpacho-step-6.jpg"
                   }
               ],
                history: "El gazpacho está estrechamente relacionado con Andalucía, en el sur de España. Las primeras versiones de esta sopa existían mucho antes de que los tomates llegaran a Europa desde América. Se preparaban con pan, aceite de oliva, vinagre, agua y ajo. Poco a poco, los tomates y los pimientos se convirtieron en ingredientes importantes.",

                fact: "A diferencia de muchos otros platos españoles famosos, el gazpacho se sirve tradicionalmente frío y es especialmente popular durante el verano."
            },
           
            de: {
                name: "Gazpacho",
                label: "Traditionelle kalte Suppe aus Andalusien",
               description: "Gazpacho Andaluz ist eine erfrischende kalte spanische Suppe aus reifen Tomaten, Gurke, roter Paprika und Olivenöl. Etwas Essig sorgt für Frische, während Tomatensaft eine besonders glatte Konsistenz verleiht. Die Suppe eignet sich perfekt für warme Tage und ist in etwa 25 Minuten zubereitet.",
               
               ingredients: [
                   {
                       title: "Hauptzutaten",
                       items: [
                           "700 g reife rote Tomaten",
                           "1 rote Paprika",
                           "1 mittelgroße Gurke",
                           "1 kleine rote Zwiebel",
                           "1 Knoblauchzehe"
                       ]
                   },
                   {
                       title: "Gewürze und Flüssigkeit",
                       items: [
                           "350 ml Tomatensaft, am besten gekühlt",
                           "6 Esslöffel natives Olivenöl extra",
                           "1 Esslöffel Sherry- oder Rotweinessig",
                           "1¼ Teelöffel Salz",
                           "Etwas kaltes Wasser, falls nötig",
                           "Schwarzer Pfeffer nach Geschmack"
                       ]
                   },
                   {
                       title: "Optionale Beilagen",
                       items: [
                           "Croutons",
                           "Fein gewürfelte Gurke",
                           "Fein gewürfelte Paprika",
                           "Etwas Olivenöl zum Servieren"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Die Zwiebel vorbereiten",
                       text: "Schäle die rote Zwiebel und schneide sie grob. Gib sie in eine kleine Schüssel und bedecke sie mit kaltem Wasser. Lasse sie 10 Minuten ziehen und gieße das Wasser anschließend ab. Dadurch wird der kräftige Zwiebelgeschmack milder.",
                       image: "../assets/images/steps/gazpacho-step-1.jpg"
                   },
                   {
                       title: "Das Gemüse vorbereiten",
                       text: "Wasche Tomaten, Paprika und Gurke. Entferne die Stielansätze der Tomaten und die Kerne der Paprika. Schneide Tomaten, Paprika und Gurke in mittelgroße Stücke. Schäle den Knoblauch und hacke ihn grob.",
                       image: "../assets/images/steps/gazpacho-step-2.jpg"
                   },
                   {
                       title: "Das Gemüse pürieren",
                       text: "Gib Tomaten, Paprika, Gurke und Knoblauch in einen Mixer. Falls der Behälter zu voll ist, püriere das Gemüse in zwei Portionen. Füge die abgetropfte Zwiebel, Salz und Essig hinzu. Mixe alles etwa 2 Minuten lang, bis eine gleichmäßige Masse entsteht.",
                       image: "../assets/images/steps/gazpacho-step-3.jpg"
                   },
                   {
                       title: "Das Olivenöl hinzufügen",
                       text: "Schalte den Mixer nicht aus, sondern reduziere die Geschwindigkeit und gieße das Olivenöl langsam hinein. Mixe weiter, bis sich das Öl vollständig verbunden hat und die Suppe eine glatte, leicht cremige Konsistenz bekommt.",
                       image: "../assets/images/steps/gazpacho-step-4.jpg"
                   },
                   {
                       title: "Die Suppe abseihen und abschmecken",
                       text: "Stelle ein feinmaschiges Sieb über eine große Schüssel. Gieße die Mischung hindurch und streiche sie mit einem Löffel oder einer Schöpfkelle vorsichtig durch das Sieb. Entferne die festen Rückstände. Rühre den gekühlten Tomatensaft ein. Probiere die Suppe und würze sie bei Bedarf mit Salz, Pfeffer oder Essig nach. Falls sie zu dick ist, gib etwas kaltes Wasser hinzu.",
                       image: "../assets/images/steps/gazpacho-step-5.jpg"
                   },
                   {
                       title: "Das Gazpacho servieren",
                       text: "Fülle die Suppe in Schüsseln oder Gläser und serviere sie sofort. Da die Zutaten und der Tomatensaft vorher gekühlt wurden, sollte das Gazpacho bereits angenehm erfrischend sein. Verfeinere es mit etwas Olivenöl und garniere es nach Wunsch mit Croutons oder fein gewürfeltem Gemüse.",
                       image: "../assets/images/steps/gazpacho-step-6.jpg"
                   }
               ],
                history: "Gazpacho ist eng mit Andalusien im Süden Spaniens verbunden. Frühe Varianten dieser Suppe gab es bereits lange bevor Tomaten aus Amerika nach Europa kamen. Sie wurden aus Brot, Olivenöl, Essig, Wasser und Knoblauch zubereitet. Nach und nach wurden Tomaten und Paprika zu wichtigen Zutaten. So entstand die bekannte rote Gazpacho, die wir heute kennen.",
            
                fact: "Im Gegensatz zu vielen anderen bekannten spanischen Gerichten wird Gazpacho traditionell kalt serviert. Besonders beliebt ist sie als erfrischendes Sommergericht im Süden Spaniens."
            },

            lv: {
                name: "Gaspačo",
                label: "Tradicionāla Andalūzijas aukstā zupa",
               description: "Andalūzijas gaspačo ir atsvaidzinoša aukstā spāņu zupa, ko gatavo no gataviem tomātiem, gurķa, sarkanās paprikas un olīveļļas. Nedaudz etiķa piešķir svaigumu, bet tomātu sula palīdz iegūt viendabīgu tekstūru. Tā ir lieliski piemērota siltām dienām, un to var pagatavot aptuveni 25 minūtēs.",
               
               ingredients: [
                   {
                       title: "Galvenās sastāvdaļas",
                       items: [
                           "700 g gatavu sarkano tomātu",
                           "1 sarkanā paprika",
                           "1 vidējs gurķis",
                           "1 mazs sarkanais sīpols",
                           "1 ķiploka daiviņa"
                       ]
                   },
                   {
                       title: "Garšvielas un šķidrums",
                       items: [
                           "350 ml tomātu sulas, vēlams atdzesētas",
                           "6 ēdamkarotes augstākā labuma olīveļļas",
                           "1 ēdamkarote šerija vai sarkanvīna etiķa",
                           "1¼ tējkarotes sāls",
                           "Nedaudz auksta ūdens, ja nepieciešams",
                           "Melnie pipari pēc garšas"
                       ]
                   },
                   {
                       title: "Papildu piedevas",
                       items: [
                           "Grauzdiņi",
                           "Smalki sagriezts gurķis",
                           "Smalki sagriezta paprika",
                           "Nedaudz olīveļļas pasniegšanai"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Sagatavo sīpolu",
                       text: "Nomizo sarkano sīpolu un sagriez to lielākos gabalos. Ieliec sīpolu nelielā bļodā un pārlej ar aukstu ūdeni. Atstāj uz 10 minūtēm, pēc tam rūpīgi nolej ūdeni. Tas palīdzēs mazināt sīpola aso garšu.",
                       image: "../assets/images/steps/gazpacho-step-1.jpg"
                   },
                   {
                       title: "Sagatavo dārzeņus",
                       text: "Nomazgā tomātus, papriku un gurķi. Izgriez tomātu kātiņu vietas un izņem paprikas sēklas. Sagriez tomātus, papriku un gurķi vidēja lieluma gabaliņos. Nomizo ķiploku un rupji sakapā to.",
                       image: "../assets/images/steps/gazpacho-step-2.jpg"
                   },
                   {
                       title: "Sablendē dārzeņus",
                       text: "Ieliec blenderī tomātus, papriku, gurķi un ķiploku. Ja blenderis ir pārāk pilns, sadali dārzeņus divās porcijās. Pievieno notecināto sīpolu, sāli un etiķi. Blendē aptuveni 2 minūtes, līdz iegūsti viendabīgu masu.",
                       image: "../assets/images/steps/gazpacho-step-3.jpg"
                   },
                   {
                       title: "Pievieno olīveļļu",
                       text: "Neizslēdzot blenderi, samazini tā ātrumu un lēnām pievieno olīveļļu. Turpini blendēt, līdz eļļa ir pilnībā sajaukusies ar dārzeņiem un zupa kļūst viendabīga un nedaudz krēmīga.",
                       image: "../assets/images/steps/gazpacho-step-4.jpg"
                   },
                   {
                       title: "Nokās un pievieno garšvielas",
                       text: "Novieto smalku sietu virs lielas bļodas. Ielej tajā sablendēto masu un ar karoti vai kausu uzmanīgi izspied šķidrumu caur sietu. Atlikušās cietās daļiņas izmet. Pievieno atdzesētu tomātu sulu un samaisi. Nogaršo zupu un, ja nepieciešams, pievieno vēl sāli, piparus vai etiķi. Ja tā ir pārāk bieza, pievieno nedaudz auksta ūdens.",
                       image: "../assets/images/steps/gazpacho-step-5.jpg"
                   },
                   {
                       title: "Pasniedz gaspačo",
                       text: "Salej zupu bļodiņās vai glāzēs un pasniedz uzreiz. Tā kā sastāvdaļas un tomātu sula iepriekš ir atdzesētas, gaspačo jau būs patīkami atsvaidzinošs. Pārslaki ar olīveļļu un pēc vēlēšanās pievieno grauzdiņus vai smalki sagrieztus dārzeņus.",
                       image: "../assets/images/steps/gazpacho-step-6.jpg"
                   }
               ],
                history: "Gaspačo ir cieši saistīts ar Andalūziju Spānijas dienvidos. Agrīnās šīs zupas versijas pastāvēja jau ilgi pirms tomātu ievešanas Eiropā no Amerikas. Tās gatavoja no maizes, olīveļļas, etiķa, ūdens un ķiplokiem. Pakāpeniski tomāti un paprika kļuva par nozīmīgām sastāvdaļām, radot mūsdienās pazīstamo sarkano gaspačo.",
            
                fact: "Atšķirībā no daudziem citiem slaveniem spāņu ēdieniem, gaspačo tradicionāli pasniedz aukstu. Tas ir īpaši iecienīts kā atsvaidzinošs vasaras ēdiens Spānijas dienvidos."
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
            es: "Aproximadamente 45 minutos",
            de: "Etwa 45 Minuten",
            lv: "Apmēram 45 minūtes"
        },
        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones",
            de: "4 Portionen",
            lv: "4 porcijas"
        },
        content: {
            en: {
                name: "Tortilla de patatas",
                label: "Traditional Spanish omelette",
               description: "Tortilla de patatas, also known as Spanish tortilla, is a traditional Spanish potato omelette made with thinly sliced potatoes, onion and eggs. The potatoes are gently cooked in olive oil until tender, then mixed with beaten eggs and cooked into a thick, golden omelette. It is delicious warm or at room temperature.",
               
               ingredients: [
                   {
                       title: "Main ingredients",
                       items: [
                           "600 g of potatoes",
                           "6 large eggs",
                           "1 medium yellow onion",
                           "250 ml of olive oil"
                       ]
                   },
                   {
                       title: "Seasoning",
                       items: [
                           "1 teaspoon of salt",
                           "½ teaspoon of sweet Spanish paprika (optional)",
                           "Black pepper to taste (optional)"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Prepare the potatoes and onion",
                       text: "Peel the potatoes and cut them in half lengthwise. Slice each half into thin pieces, approximately 3–4 mm thick. Peel the onion, cut it in half and slice it into thin half-moons. Try to keep the pieces similar in thickness so they cook evenly.",
                       image: "../assets/images/steps/tortilla-step-1.jpg"
                   },
                   {
                       title: "Gently cook the potatoes and onion",
                       text: "Heat the olive oil in a deep frying pan over medium heat. Add the potatoes and onion, then reduce the heat to low. Cook gently for approximately 20 minutes, stirring occasionally. The potatoes should become soft and tender without turning crispy or deeply browned. Check that they can easily be pierced with a fork.",
                       image: "../assets/images/steps/tortilla-step-2.jpg"
                   },
                   {
                       title: "Drain the potatoes",
                       text: "Remove the cooked potatoes and onion from the oil using a slotted spoon and place them in a heat-resistant bowl. Allow the excess oil to drain. Keep a little of the cooking oil for the next stage; the remaining oil can be saved for another recipe. Let the potatoes cool slightly before adding the eggs.",
                       image: "../assets/images/steps/tortilla-step-3.jpg"
                   },
                   {
                       title: "Prepare the egg mixture",
                       text: "Crack the eggs into a large mixing bowl. Add the salt, paprika and black pepper if using. Whisk until the yolks and whites are combined. Add the slightly cooled potatoes and onion. Mix gently so that the potato slices are coated with egg. Leave the mixture to rest for about 5 minutes.",
                       image: "../assets/images/steps/tortilla-step-4.jpg"
                   },
                   {
                       title: "Cook and turn the tortilla",
                       text: "Heat 2 tablespoons of the reserved olive oil in a non-stick frying pan over medium heat. Pour in the egg and potato mixture and spread it evenly. Cook for approximately 3–4 minutes, until the bottom is set and the edges begin to firm up. Place a flat plate slightly larger than the pan over it. Holding the plate firmly, carefully turn the tortilla onto the plate. Add another tablespoon of oil to the pan, then gently slide the tortilla back in with the uncooked side facing down. Cook for another 3–4 minutes, until the centre is set.",
                       image: "../assets/images/steps/tortilla-step-5.jpg"
                   },
                   {
                       title: "Rest and serve",
                       text: "Once both sides are golden and the centre is cooked to your preference, transfer the tortilla to a serving plate. Let it rest for approximately 5–10 minutes so that it holds its shape when sliced. Cut into wedges and serve warm or at room temperature.",
                       image: "../assets/images/steps/tortilla-step-6.jpg"
                   }
               ],
                history: "Tortilla de patatas, also known as tortilla española, is one of the most recognizable dishes in Spain. Its exact origins are debated, but it became especially popular during the 19th century. Potatoes had arrived in Europe from the Americas centuries earlier and gradually became an important ingredient in Spanish cooking. The tortilla eventually became a common meal throughout the country.",

                fact: "There is an ongoing culinary debate in Spain about whether a tortilla should contain onion. Both versions are widely enjoyed!"
            },

            ru: {
                name: "Тортилья де пататас",
                label: "Традиционный испанский омлет",
               description: "Тортилья де пататас, также известная как испанская тортилья, — традиционный испанский картофельный омлет из тонко нарезанного картофеля, лука и яиц. Картофель медленно готовят в оливковом масле до мягкости, затем смешивают со взбитыми яйцами и обжаривают в виде плотного золотистого омлета. Его вкусен как тёплым, так и комнатной температуры.",
               
               ingredients: [
                   {
                       title: "Основные ингредиенты",
                       items: [
                           "600 г картофеля",
                           "6 крупных яиц",
                           "1 средняя жёлтая луковица",
                           "250 мл оливкового масла"
                       ]
                   },
                   {
                       title: "Приправы",
                       items: [
                           "1 чайная ложка соли",
                           "½ чайной ложки сладкой испанской паприки (по желанию)",
                           "Чёрный перец по вкусу (по желанию)"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Подготовьте картофель и лук",
                       text: "Очистите картофель и разрежьте каждую картофелину вдоль пополам. Нарежьте половинки тонкими ломтиками толщиной примерно 3–4 мм. Очистите лук, разрежьте пополам и нарежьте тонкими полукольцами. Старайтесь делать кусочки одинаковой толщины, чтобы они приготовились равномерно.",
                       image: "../assets/images/steps/tortilla-step-1.jpg"
                   },
                   {
                       title: "Медленно приготовьте картофель и лук",
                       text: "Разогрейте оливковое масло в глубокой сковороде на среднем огне. Добавьте картофель и лук, затем уменьшите огонь до слабого. Готовьте примерно 20 минут, периодически осторожно перемешивая. Картофель должен стать мягким, но не хрустящим и не сильно подрумяненным. Проверьте готовность вилкой: она должна легко входить в картофель.",
                       image: "../assets/images/steps/tortilla-step-2.jpg"
                   },
                   {
                       title: "Слейте лишнее масло",
                       text: "Достаньте приготовленные картофель и лук шумовкой и переложите в жаропрочную миску. Дайте лишнему маслу стечь. Сохраните немного масла для следующего этапа, а оставшееся можно использовать для другого блюда. Дайте картофелю немного остыть перед добавлением яиц.",
                       image: "../assets/images/steps/tortilla-step-3.jpg"
                   },
                   {
                       title: "Приготовьте яичную смесь",
                       text: "Разбейте яйца в большую миску. Добавьте соль, паприку и чёрный перец, если используете. Взбейте до однородности. Добавьте слегка остывшие картофель и лук. Аккуратно перемешайте, чтобы ломтики картофеля покрылись яйцом. Оставьте смесь примерно на 5 минут.",
                       image: "../assets/images/steps/tortilla-step-4.jpg"
                   },
                   {
                       title: "Приготовьте и переверните тортилью",
                       text: "Разогрейте 2 столовые ложки оставленного оливкового масла в антипригарной сковороде на среднем огне. Вылейте яично-картофельную смесь и равномерно распределите её. Готовьте примерно 3–4 минуты, пока нижняя часть не схватится, а края не станут плотнее. Накройте сковороду плоской тарелкой, которая немного шире её диаметра. Крепко удерживая тарелку, аккуратно переверните тортилью на неё. Добавьте в сковороду ещё одну столовую ложку масла и осторожно верните тортилью обратно, сырой стороной вниз. Готовьте ещё 3–4 минуты, пока середина не схватится.",
                       image: "../assets/images/steps/tortilla-step-5.jpg"
                   },
                   {
                       title: "Дайте постоять и подавайте",
                       text: "Когда обе стороны станут золотистыми, а середина приготовится до желаемой степени, переложите тортилью на сервировочную тарелку. Оставьте её на 5–10 минут, чтобы она сохранила форму при нарезке. Нарежьте на порционные кусочки и подавайте тёплой или комнатной температуры.",
                       image: "../assets/images/steps/tortilla-step-6.jpg"
                   }
               ],
                history: "Тортилья де пататас, также известная как тортилья эспаньола, является одним из самых узнаваемых блюд Испании. Её точное происхождение остаётся предметом споров, но особую популярность блюдо приобрело в XIX веке. Картофель, привезённый в Европу из Америки, постепенно стал важным ингредиентом испанской кухни.",

                fact: "В Испании до сих пор спорят о том, нужно ли добавлять лук в тортилью. Оба варианта пользуются популярностью!"
            },

            es: {
                name: "Tortilla de patatas",
                label: "Tortilla española tradicional",
               description: "La tortilla de patatas, también conocida como tortilla española, es un plato tradicional español preparado con patatas cortadas finamente, cebolla y huevos. Las patatas se cocinan lentamente en aceite de oliva hasta quedar tiernas, después se mezclan con huevos batidos y se cocinan formando una tortilla gruesa y dorada. Está deliciosa tanto caliente como a temperatura ambiente.",
               
               ingredients: [
                   {
                       title: "Ingredientes principales",
                       items: [
                           "600 g de patatas",
                           "6 huevos grandes",
                           "1 cebolla amarilla mediana",
                           "250 ml de aceite de oliva"
                       ]
                   },
                   {
                       title: "Condimentos",
                       items: [
                           "1 cucharadita de sal",
                           "½ cucharadita de pimentón dulce español (opcional)",
                           "Pimienta negra al gusto (opcional)"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Prepara las patatas y la cebolla",
                       text: "Pela las patatas y córtalas por la mitad a lo largo. Corta cada mitad en rodajas finas de unos 3–4 mm de grosor. Pela la cebolla, córtala por la mitad y después en medias lunas finas. Intenta que los trozos tengan un grosor parecido para que se cocinen uniformemente.",
                       image: "../assets/images/steps/tortilla-step-1.jpg"
                   },
                   {
                       title: "Cocina lentamente las patatas y la cebolla",
                       text: "Calienta el aceite de oliva en una sartén profunda a fuego medio. Añade las patatas y la cebolla y después baja el fuego. Cocina suavemente durante unos 20 minutos, removiendo de vez en cuando. Las patatas deben quedar blandas y tiernas, sin estar crujientes ni demasiado doradas. Comprueba que se pueden atravesar fácilmente con un tenedor.",
                       image: "../assets/images/steps/tortilla-step-2.jpg"
                   },
                   {
                       title: "Escurre las patatas",
                       text: "Retira las patatas y la cebolla cocinadas con una espumadera y colócalas en un recipiente resistente al calor. Deja que escurra el exceso de aceite. Reserva un poco del aceite para el siguiente paso; puedes guardar el resto para otra receta. Deja que las patatas se enfríen ligeramente antes de añadir los huevos.",
                       image: "../assets/images/steps/tortilla-step-3.jpg"
                   },
                   {
                       title: "Prepara la mezcla de huevos",
                       text: "Casca los huevos en un bol grande. Añade la sal, el pimentón y la pimienta negra si los utilizas. Bate hasta que las claras y las yemas estén bien mezcladas. Incorpora las patatas y la cebolla ligeramente enfriadas. Mezcla suavemente para cubrir las patatas con el huevo. Deja reposar la mezcla durante unos 5 minutos.",
                       image: "../assets/images/steps/tortilla-step-4.jpg"
                   },
                   {
                       title: "Cocina y da la vuelta a la tortilla",
                       text: "Calienta 2 cucharadas del aceite reservado en una sartén antiadherente a fuego medio. Vierte la mezcla de patatas y huevos y distribúyela uniformemente. Cocina durante unos 3–4 minutos, hasta que la parte inferior esté cuajada y los bordes comiencen a endurecerse. Coloca encima un plato plano un poco más grande que la sartén. Sujetándolo firmemente, da la vuelta a la tortilla con cuidado sobre el plato. Añade otra cucharada de aceite a la sartén y desliza suavemente la tortilla de nuevo, con el lado sin cocinar hacia abajo. Cocina otros 3–4 minutos, hasta que el centro esté cuajado.",
                       image: "../assets/images/steps/tortilla-step-5.jpg"
                   },
                   {
                       title: "Deja reposar y sirve",
                       text: "Cuando ambos lados estén dorados y el centro tenga el punto de cocción deseado, pasa la tortilla a un plato para servir. Déjala reposar durante unos 5–10 minutos para que mantenga su forma al cortarla. Córtala en porciones y sírvela caliente o a temperatura ambiente.",
                       image: "../assets/images/steps/tortilla-step-6.jpg"
                   }
               ],
                history: "La tortilla de patatas, también conocida como tortilla española, es uno de los platos más reconocibles de España. Su origen exacto es objeto de debate, pero se hizo especialmente popular durante el siglo XIX. Las patatas llegaron a Europa desde América siglos antes y poco a poco se convirtieron en un ingrediente importante de la cocina española.",

                fact: "En España existe un debate culinario sobre si la tortilla debe llevar cebolla. ¡Las dos versiones son muy populares!"
            },

           
            de: {
                name: "Tortilla de patatas",
                label: "Traditionelles spanisches Kartoffelomelett",
               description: "Tortilla de patatas, auch spanisches Kartoffelomelett genannt, ist ein traditionelles spanisches Gericht aus dünn geschnittenen Kartoffeln, Zwiebeln und Eiern. Die Kartoffeln werden langsam in Olivenöl gegart, bis sie weich sind. Anschließend werden sie mit verquirlten Eiern vermischt und zu einem dicken, goldbraunen Omelett gebraten. Es schmeckt warm oder bei Zimmertemperatur.",
               
               ingredients: [
                   {
                       title: "Hauptzutaten",
                       items: [
                           "600 g Kartoffeln",
                           "6 große Eier",
                           "1 mittelgroße gelbe Zwiebel",
                           "250 ml Olivenöl"
                       ]
                   },
                   {
                       title: "Gewürze",
                       items: [
                           "1 Teelöffel Salz",
                           "½ Teelöffel süßes spanisches Paprikapulver (optional)",
                           "Schwarzer Pfeffer nach Geschmack (optional)"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Kartoffeln und Zwiebel vorbereiten",
                       text: "Schäle die Kartoffeln und halbiere sie der Länge nach. Schneide jede Hälfte in dünne Scheiben von etwa 3–4 mm Dicke. Schäle die Zwiebel, halbiere sie und schneide sie anschließend in dünne Halbmonde. Achte darauf, dass die Stücke möglichst gleichmäßig dick sind, damit sie gleichmäßig garen.",
                       image: "../assets/images/steps/tortilla-step-1.jpg"
                   },
                   {
                       title: "Kartoffeln und Zwiebel langsam garen",
                       text: "Erhitze das Olivenöl in einer tiefen Pfanne bei mittlerer Hitze. Gib Kartoffeln und Zwiebeln hinzu und reduziere anschließend die Hitze. Gare alles etwa 20 Minuten bei niedriger Temperatur und rühre gelegentlich vorsichtig um. Die Kartoffeln sollen weich und zart werden, aber nicht knusprig oder stark gebräunt sein. Prüfe mit einer Gabel, ob sie leicht durchstochen werden können.",
                       image: "../assets/images/steps/tortilla-step-2.jpg"
                   },
                   {
                       title: "Kartoffeln abtropfen lassen",
                       text: "Nimm die gegarten Kartoffeln und Zwiebeln mit einer Schaumkelle aus dem Öl und gib sie in eine hitzebeständige Schüssel. Lasse das überschüssige Öl abtropfen. Bewahre etwas Öl für den nächsten Schritt auf; das restliche Öl kannst du für ein anderes Gericht verwenden. Lasse die Kartoffeln etwas abkühlen, bevor du die Eier hinzufügst.",
                       image: "../assets/images/steps/tortilla-step-3.jpg"
                   },
                   {
                       title: "Die Eiermischung vorbereiten",
                       text: "Schlage die Eier in eine große Schüssel. Füge Salz, Paprikapulver und nach Wunsch schwarzen Pfeffer hinzu. Verquirle alles, bis Eigelb und Eiweiß gut vermischt sind. Gib die leicht abgekühlten Kartoffeln und Zwiebeln dazu. Vermische alles vorsichtig, sodass die Kartoffelscheiben mit Ei bedeckt sind. Lasse die Mischung etwa 5 Minuten ruhen.",
                       image: "../assets/images/steps/tortilla-step-4.jpg"
                   },
                   {
                       title: "Die Tortilla braten und wenden",
                       text: "Erhitze 2 Esslöffel des aufbewahrten Olivenöls in einer beschichteten Pfanne bei mittlerer Hitze. Gib die Kartoffel-Ei-Mischung hinein und verteile sie gleichmäßig. Brate sie etwa 3–4 Minuten, bis die Unterseite fest wird und die Ränder beginnen, sich zu setzen. Lege einen flachen Teller, der etwas größer als die Pfanne ist, darauf. Halte den Teller gut fest und wende die Tortilla vorsichtig darauf. Gib einen weiteren Esslöffel Öl in die Pfanne und schiebe die Tortilla vorsichtig mit der noch ungegarten Seite nach unten zurück. Brate sie weitere 3–4 Minuten, bis die Mitte fest ist.",
                       image: "../assets/images/steps/tortilla-step-5.jpg"
                   },
                   {
                       title: "Ruhen lassen und servieren",
                       text: "Sobald beide Seiten goldbraun sind und die Mitte den gewünschten Gargrad erreicht hat, lege die Tortilla auf einen Servierteller. Lasse sie etwa 5–10 Minuten ruhen, damit sie beim Schneiden ihre Form behält. Schneide sie in Stücke und serviere sie warm oder bei Zimmertemperatur.",
                       image: "../assets/images/steps/tortilla-step-6.jpg"
                   }
               ],      
                history: "Tortilla de patatas, auch als Tortilla española bekannt, ist eines der bekanntesten Gerichte Spaniens. Ihr genauer Ursprung ist umstritten, aber besonders im 19. Jahrhundert wurde sie sehr beliebt. Kartoffeln waren Jahrhunderte zuvor aus Amerika nach Europa gekommen und wurden nach und nach zu einer wichtigen Zutat der spanischen Küche. Schließlich wurde die Tortilla im ganzen Land zu einem beliebten Gericht.",
            
                fact: "In Spanien gibt es eine anhaltende Diskussion darüber, ob eine Tortilla Zwiebeln enthalten sollte. Beide Varianten sind sehr beliebt!"
            },
            
            lv: {
                name: "Spāņu kartupeļu omlete",
                label: "Tradicionāla spāņu omlete",
               description: "Tortilla de patatas jeb spāņu kartupeļu omlete ir tradicionāls Spānijas ēdiens, ko gatavo no plānās šķēlītēs sagrieztiem kartupeļiem, sīpoliem un olām. Kartupeļus lēni gatavo olīveļļā, līdz tie kļūst mīksti, pēc tam sajauc ar sakultām olām un cep, līdz izveidojas bieza, zeltaina omlete. Tā ir garšīga gan silta, gan istabas temperatūrā.",
               
               ingredients: [
                   {
                       title: "Galvenās sastāvdaļas",
                       items: [
                           "600 g kartupeļu",
                           "6 lielas olas",
                           "1 vidējs dzeltenais sīpols",
                           "250 ml olīveļļas"
                       ]
                   },
                   {
                       title: "Garšvielas",
                       items: [
                           "1 tējkarote sāls",
                           "½ tējkarote saldās spāņu paprikas pulvera (pēc izvēles)",
                           "Melnie pipari pēc garšas (pēc izvēles)"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Sagatavo kartupeļus un sīpolu",
                       text: "Nomizo kartupeļus un pārgriez tos gareniski uz pusēm. Katru pusi sagriez plānās, aptuveni 3–4 mm biezās šķēlītēs. Nomizo sīpolu, pārgriez to uz pusēm un sagriez plānos pusgredzenos. Centies saglabāt līdzīgu gabaliņu biezumu, lai tie pagatavotos vienmērīgi.",
                       image: "../assets/images/steps/tortilla-step-1.jpg"
                   },
                   {
                       title: "Lēni pagatavo kartupeļus un sīpolu",
                       text: "Uzkarsē olīveļļu dziļā pannā uz vidējas uguns. Pievieno kartupeļus un sīpolu, pēc tam samazini uguni. Lēni gatavo aptuveni 20 minūtes, ik pa laikam uzmanīgi apmaisot. Kartupeļiem jākļūst mīkstiem, bet ne kraukšķīgiem vai stipri apbrūninātiem. Pārbaudi gatavību ar dakšiņu — tai vajadzētu viegli iziet cauri kartupelim.",
                       image: "../assets/images/steps/tortilla-step-2.jpg"
                   },
                   {
                       title: "Nokās kartupeļus",
                       text: "Ar putu karoti izņem pagatavotos kartupeļus un sīpolus no eļļas un ievieto karstumizturīgā bļodā. Ļauj liekajai eļļai notecēt. Saglabā nedaudz eļļas nākamajam solim; pārējo vari izmantot citam ēdienam. Pirms olu pievienošanas ļauj kartupeļiem nedaudz atdzist.",
                       image: "../assets/images/steps/tortilla-step-3.jpg"
                   },
                   {
                       title: "Sagatavo olu maisījumu",
                       text: "Iesit olas lielā bļodā. Pievieno sāli, paprikas pulveri un, ja vēlies, melnos piparus. Sakuļ, līdz olu baltumi un dzeltenumi ir labi sajaukušies. Pievieno nedaudz atdzisušos kartupeļus un sīpolus. Uzmanīgi samaisi, lai kartupeļu šķēlītes pārklātos ar olu masu. Atstāj maisījumu nostāvēties aptuveni 5 minūtes.",
                       image: "../assets/images/steps/tortilla-step-4.jpg"
                   },
                   {
                       title: "Cep un apgriez tortilju",
                       text: "Uzkarsē 2 ēdamkarotes saglabātās olīveļļas nepiedegošā pannā uz vidējas uguns. Ielej kartupeļu un olu maisījumu un vienmērīgi izlīdzini. Cep aptuveni 3–4 minūtes, līdz apakšējā daļa sarecē un malas kļūst stingrākas. Uzliec pannai plakanu šķīvi, kas ir nedaudz lielāks par pannas diametru. Stingri pieturot šķīvi, uzmanīgi apgriez tortilju uz tā. Pievieno pannā vēl vienu ēdamkaroti eļļas un uzmanīgi pārbīdi tortilju atpakaļ pannā ar neizcepto pusi uz leju. Cep vēl 3–4 minūtes, līdz vidus ir sarecējis.",
                       image: "../assets/images/steps/tortilla-step-5.jpg"
                   },
                   {
                       title: "Ļauj atpūsties un pasniedz",
                       text: "Kad abas puses ir zeltainas un vidus ir pagatavots pēc tavas gaumes, pārliec tortilju uz pasniegšanas šķīvja. Ļauj tai nostāvēties aptuveni 5–10 minūtes, lai tā saglabātu formu griešanas laikā. Sagriez porcijās un pasniedz siltu vai istabas temperatūrā.",
                       image: "../assets/images/steps/tortilla-step-6.jpg"
                   }
               ],
                history: "Tortilla de patatas, kas pazīstama arī kā tortilla española, ir viens no atpazīstamākajiem Spānijas ēdieniem. Tās precīza izcelsme joprojām tiek apspriesta, taču īpaši populāra tā kļuva 19. gadsimtā. Kartupeļi Eiropā no Amerikas bija nonākuši vairākus gadsimtus agrāk un pakāpeniski kļuva par nozīmīgu spāņu virtuves sastāvdaļu. Ar laiku tortilja kļuva par iecienītu ēdienu visā valstī.",
            
                fact: "Spānijā joprojām notiek diskusijas par to, vai tortiljai jāpievieno sīpoli. Abas versijas ir ļoti iecienītas!"
            }
        }

    },


    /* =====================================
       CHURROS
    ===================================== */

    churros: {
        image: "../assets/images/churros.jpg",
        times: {
            en: "About 50 minutes",
            ru: "Примерно 50 минут",
            es: "Aproximadamente 50 minutos",   
            de: "Etwa 50 Minuten",
            lv: "Apmēram 50 minūtes"

        },
        servings: {
            en: "4 servings",
            ru: "4 порции",
            es: "4 raciones",
            de: "4 Portionen",
            lv: "4 porcijas"
        },
        content: {
            en: {
                name: "Churros",
                label: "Traditional Spanish sweet treat",
               description: "Churros are a popular Spanish sweet made from choux pastry. This baked version has a golden exterior and a soft centre, finished with a coating of cinnamon sugar. Serve them warm, on their own or with a rich chocolate dipping sauce.",
               
               ingredients: [
                   {
                       title: "For the churro dough",
                       items: [
                           "240 ml water",
                           "70 g unsalted butter",
                           "25 g sugar",
                           "2 g salt",
                           "125 g all-purpose flour",
                           "5 ml vanilla extract",
                           "3 large eggs"
                       ]
                   },
                   {
                       title: "For the cinnamon-sugar coating",
                       items: [
                           "100 g granulated sugar",
                           "2.5 g ground cinnamon",
                           "20 g melted butter, for brushing"
                       ]
                   },
                   {
                       title: "For the chocolate sauce (optional)",
                       items: [
                           "180 ml heavy cream",
                           "140 g semisweet chocolate, finely chopped",
                           "1 g ground cinnamon",
                           "A pinch of salt"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Prepare the baking tray and ingredients",
                       text: "Preheat the oven to 200°C. Line a baking tray with baking paper. Measure all the ingredients before starting. Cut the butter into small pieces and chop the chocolate finely if you are making the optional sauce.",
                       image: "../assets/images/steps/churros-step-1.jpg"
                   },
                   {
                       title: "Prepare the dough",
                       text: "Combine the water, butter, sugar and salt in a medium saucepan. Heat until the mixture boils and the butter has completely melted. Reduce the heat to low and add all the flour at once. Stir vigorously with a wooden spoon for approximately 1 minute, until the dough forms a smooth ball and pulls away from the sides of the saucepan.",
                       image: "../assets/images/steps/churros-step-2.jpg"
                   },
                   {
                       title: "Add the eggs and vanilla",
                       text: "Transfer the dough to a mixing bowl and let it cool for approximately 5 minutes. Add the vanilla extract, then beat in the eggs one at a time, mixing thoroughly after each addition. The dough may look separated at first, but continue mixing until it becomes smooth, thick and glossy.",
                       image: "../assets/images/steps/churros-step-3.jpg"
                   },
                   {
                       title: "Fry the churros",
                       text: "Fry the piped churros in hot oil until golden and crisp. Drain them well before adding the cinnamon-sugar coating.",
                       image: "../assets/images/steps/churros-step-4.jpg"
                   },
                   {
                       title: "Prepare the cinnamon-sugar coating",
                       text: "While the churros fry, combine the sugar and ground cinnamon in a shallow bowl. Once the churros are fried, remove them from the saucepan. Brush them lightly with melted butter while still warm, then roll them in the cinnamon-sugar mixture until evenly coated.",
                       image: "../assets/images/steps/churros-step-5.jpg"
                   },
                   {
                       title: "Make the chocolate sauce and serve",
                       text: "For the optional sauce, heat the cream in a small saucepan until it is steaming and just beginning to boil. Remove it from the heat and add the chopped chocolate, cinnamon and salt. Let it stand for 1 minute, then whisk until smooth and glossy. Serve the churros warm with the chocolate sauce.",
                       image: "../assets/images/steps/churros-step-6.jpg"
                   }
               ],
                history: "Churros have a long history in Spanish cuisine. Their exact origins are uncertain, although one popular theory connects them to Spanish shepherds, who needed a simple pastry that could be prepared without an oven. Over time, churros became a popular street food and breakfast treat. Today, they are enjoyed throughout Spain, especially with thick hot chocolate.",

                fact: "In Spain, churros are traditionally enjoyed for breakfast or as a snack, often accompanied by a cup of thick chocolate."
            },


            ru: {
                name: "Чуррос",
                label: "Традиционное испанское сладкое лакомство",
               description: "Чуррос — популярное испанское лакомство из заварного теста. Эта запечённая версия имеет золотистую корочку и мягкую середину, а сверху покрыта сахаром с корицей. Подавайте чуррос тёплыми самостоятельно или с густым шоколадным соусом.",
               
               ingredients: [
                   {
                       title: "Для теста",
                       items: [
                           "240 мл воды",
                           "70 г несолёного сливочного масла",
                           "25 г сахара",
                           "2 г соли",
                           "125 г пшеничной муки",
                           "5 мл ванильного экстракта",
                           "3 крупных яйца"
                       ]
                   },
                   {
                       title: "Для сахарно-коричной посыпки",
                       items: [
                           "100 г сахара",
                           "2,5 г молотой корицы",
                           "20 г растопленного сливочного масла для смазывания"
                       ]
                   },
                   {
                       title: "Для шоколадного соуса (по желанию)",
                       items: [
                           "180 мл жирных сливок",
                           "140 г полусладкого шоколада, мелко нарезанного",
                           "1 г молотой корицы",
                           "Щепотка соли"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Подготовьте противень и ингредиенты",
                       text: "Разогрейте духовку до 200°C. Застелите противень бумагой для выпечки. Заранее отмерьте все ингредиенты. Нарежьте сливочное масло небольшими кусочками, а шоколад мелко измельчите, если собираетесь готовить соус.",
                       image: "../assets/images/steps/churros-step-1.jpg"
                   },
                   {
                       title: "Приготовьте тесто",
                       text: "Смешайте воду, сливочное масло, сахар и соль в средней кастрюле. Нагревайте до кипения, пока масло полностью не растает. Уменьшите огонь до слабого и сразу добавьте всю муку. Энергично перемешивайте деревянной ложкой примерно 1 минуту, пока тесто не соберётся в гладкий шар и не начнёт отходить от стенок кастрюли.",
                       image: "../assets/images/steps/churros-step-2.jpg"
                   },
                   {
                       title: "Добавьте яйца и ваниль",
                       text: "Переложите тесто в миску и дайте ему остыть примерно 5 минут. Добавьте ванильный экстракт, затем по одному введите яйца, тщательно перемешивая после каждого. Сначала тесто может выглядеть неоднородным, но продолжайте перемешивать, пока оно не станет гладким, густым и блестящим.",
                       image: "../assets/images/steps/churros-step-3.jpg"
                   },
                   {
                       title: "Обжарьте чуррос",
                       text: "Обжарьте отсаженные чуррос в горячем масле до золотистого цвета и хрустящей корочки. Перед добавлением сахарно-коричной посыпки хорошо дайте стечь лишнему маслу.",
                       image: "../assets/images/steps/churros-step-4.jpg"
                   },
                   {
                       title: "Приготовьте сахарно-коричную посыпку",
                       text: "Пока чуррос жарятся, смешайте сахар с молотой корицей в неглубокой миске. Достаньте готовые чуррос. Пока они ещё тёплые, слегка смажьте их растопленным сливочным маслом, а затем обваляйте в сахарно-коричной смеси.",
                       image: "../assets/images/steps/churros-step-5.jpg"
                   },
                   {
                       title: "Приготовьте шоколадный соус и подавайте",
                       text: "Для соуса нагрейте сливки в небольшой кастрюле, пока они не станут горячими и не начнут закипать. Снимите с огня и добавьте нарезанный шоколад, корицу и соль. Подождите 1 минуту, затем перемешайте венчиком до гладкой блестящей консистенции. Подавайте чуррос тёплыми с шоколадным соусом.",
                       image: "../assets/images/steps/churros-step-6.jpg"
                   }
               ],
                history: "Чуррос имеют давнюю историю в испанской кухне. Их точное происхождение неизвестно, однако одна из популярных теорий связывает их с испанскими пастухами, которым требовалась простая выпечка, которую можно приготовить без духовки. Со временем чуррос стали популярной уличной едой и завтраком.",

                fact: "В Испании чуррос традиционно едят на завтрак или в качестве перекуса, часто вместе с чашкой густого горячего шоколада."
            },

            es: {
                name: "Churros",
                label: "Dulce tradicional español",
               description: "Los churros son un dulce español muy popular elaborado con masa choux. Esta versión al horno tiene un exterior dorado y un interior suave, y se termina con una cobertura de azúcar y canela. Sírvelos calientes, solos o acompañados de una rica salsa de chocolate.",
               
               ingredients: [
                   {
                       title: "Para la masa de churros",
                       items: [
                           "240 ml de agua",
                           "70 g de mantequilla sin sal",
                           "25 g de azúcar",
                           "2 g de sal",
                           "125 g de harina de trigo",
                           "5 ml de extracto de vainilla",
                           "3 huevos grandes"
                       ]
                   },
                   {
                       title: "Para la cobertura de azúcar y canela",
                       items: [
                           "100 g de azúcar",
                           "2,5 g de canela molida",
                           "20 g de mantequilla derretida para pincelar"
                       ]
                   },
                   {
                       title: "Para la salsa de chocolate (opcional)",
                       items: [
                           "180 ml de nata para montar",
                           "140 g de chocolate semidulce picado finamente",
                           "1 g de canela molida",
                           "Una pizca de sal"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Prepara la bandeja y los ingredientes",
                       text: "Precalienta el horno a 200°C. Cubre una bandeja de horno con papel vegetal. Mide todos los ingredientes antes de empezar. Corta la mantequilla en trozos pequeños y pica finamente el chocolate si vas a preparar la salsa opcional.",
                       image: "../assets/images/steps/churros-step-1.jpg"
                   },
                   {
                       title: "Prepara la masa",
                       text: "Mezcla el agua, la mantequilla, el azúcar y la sal en un cazo mediano. Calienta hasta que la mezcla hierva y la mantequilla se derrita por completo. Baja el fuego y añade toda la harina de una vez. Remueve enérgicamente con una cuchara de madera durante aproximadamente 1 minuto, hasta que la masa forme una bola lisa y se despegue de las paredes del cazo.",
                       image: "../assets/images/steps/churros-step-2.jpg"
                   },
                   {
                       title: "Añade los huevos y la vainilla",
                       text: "Pasa la masa a un bol y déjala enfriar durante unos 5 minutos. Añade el extracto de vainilla y después incorpora los huevos uno a uno, mezclando bien después de cada adición. Al principio la masa puede parecer separada, pero continúa mezclando hasta que quede suave, espesa y brillante.",
                       image: "../assets/images/steps/churros-step-3.jpg"
                   },
                   {
                       title: "Fríe los churros",
                       text: "Fríe los churros en aceite caliente hasta que estén dorados y crujientes. Escúrrelos bien antes de cubrirlos con azúcar y canela.",
                       image: "../assets/images/steps/churros-step-4.jpg"
                   },
                   {
                       title: "Prepara la cobertura de azúcar y canela",
                       text: "Mientras se hornean los churros, mezcla el azúcar y la canela molida en un recipiente poco profundo. Cuando estén listos, sácalos del horno. Pincélalos ligeramente con mantequilla derretida mientras aún estén calientes y después rebózalos en la mezcla de azúcar y canela.",
                       image: "../assets/images/steps/churros-step-5.jpg"
                   },
                   {
                       title: "Prepara la salsa de chocolate y sirve",
                       text: "Para preparar la salsa opcional, calienta la nata en un cazo pequeño hasta que esté muy caliente y comience a hervir. Retírala del fuego y añade el chocolate picado, la canela y la sal. Deja reposar durante 1 minuto y después mezcla con unas varillas hasta obtener una salsa lisa y brillante. Sirve los churros calientes con la salsa de chocolate.",
                       image: "../assets/images/steps/churros-step-6.jpg"
                   }
               ],
                history: "Los churros tienen una larga historia en la cocina española. Su origen exacto es incierto, aunque una teoría popular los relaciona con los pastores españoles, que necesitaban un dulce sencillo que pudiera prepararse sin horno. Con el tiempo, los churros se convirtieron en una comida callejera y un desayuno muy popular.",

                fact: "En España, los churros se disfrutan tradicionalmente en el desayuno o como merienda, a menudo acompañados de una taza de chocolate espeso."
            },

           
            de: {
                name: "Churros",
                label: "Traditionelle spanische Süßspeise",
               description: "Churros sind eine beliebte spanische Süßspeise aus Brandteig. Diese gebackene Variante hat eine goldbraune Außenseite und einen weichen Kern. Zum Schluss werden die Churros mit Zimt und Zucker überzogen. Serviere sie warm, pur oder mit einer reichhaltigen Schokoladensoße.",
               
               ingredients: [
                   {
                       title: "Für den Churro-Teig",
                       items: [
                           "240 ml Wasser",
                           "70 g ungesalzene Butter",
                           "25 g Zucker",
                           "2 g Salz",
                           "125 g Weizenmehl",
                           "5 ml Vanilleextrakt",
                           "3 große Eier"
                       ]
                   },
                   {
                       title: "Für die Zimt-Zucker-Mischung",
                       items: [
                           "100 g Zucker",
                           "2,5 g gemahlener Zimt",
                           "20 g geschmolzene Butter zum Bestreichen"
                       ]
                   },
                   {
                       title: "Für die Schokoladensoße (optional)",
                       items: [
                           "180 ml Schlagsahne",
                           "140 g fein gehackte Zartbitterschokolade",
                           "1 g gemahlener Zimt",
                           "Eine Prise Salz"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Backblech und Zutaten vorbereiten",
                       text: "Heize den Backofen auf 200°C vor. Lege ein Backblech mit Backpapier aus. Wiege und messe alle Zutaten ab. Schneide die Butter in kleine Stücke und hacke die Schokolade fein, falls du die optionale Soße zubereiten möchtest.",
                       image: "../assets/images/steps/churros-step-1.jpg"
                   },
                   {
                       title: "Den Teig zubereiten",
                       text: "Gib Wasser, Butter, Zucker und Salz in einen mittelgroßen Topf. Erhitze die Mischung, bis sie kocht und die Butter vollständig geschmolzen ist. Reduziere die Hitze und gib das gesamte Mehl auf einmal hinzu. Rühre etwa 1 Minute kräftig mit einem Holzlöffel, bis sich ein glatter Teigball bildet und vom Topfrand löst.",
                       image: "../assets/images/steps/churros-step-2.jpg"
                   },
                   {
                       title: "Eier und Vanille hinzufügen",
                       text: "Gib den Teig in eine Rührschüssel und lasse ihn etwa 5 Minuten abkühlen. Füge den Vanilleextrakt hinzu und rühre anschließend die Eier einzeln unter. Vermische den Teig nach jeder Zugabe gründlich. Anfangs kann die Masse getrennt aussehen. Rühre weiter, bis sie glatt, dick und glänzend ist.",
                       image: "../assets/images/steps/churros-step-3.jpg"
                   },
                   {
                       title: "Die Churros frittieren",
                       text: "Frittiere die geformten Churros in heißem Öl, bis sie goldbraun und knusprig sind. Lass sie gut abtropfen, bevor du sie mit Zimt-Zucker bestreust.",
                       image: "../assets/images/steps/churros-step-4.jpg"
                   },
                   {
                       title: "Die Zimt-Zucker-Mischung vorbereiten",
                       text: "Vermische Zucker und gemahlenen Zimt in einer flachen Schüssel. Nimm die fertigen Churros. Bestreiche sie noch warm leicht mit geschmolzener Butter und wälze sie anschließend in der Zimt-Zucker-Mischung.",
                       image: "../assets/images/steps/churros-step-5.jpg"
                   },
                   {
                       title: "Die Schokoladensoße zubereiten und servieren",
                       text: "Für die optionale Soße erhitzt du die Sahne in einem kleinen Topf, bis sie sehr heiß ist und gerade zu kochen beginnt. Nimm sie vom Herd und gib die gehackte Schokolade, den Zimt und das Salz hinzu. Lasse alles 1 Minute stehen und verrühre es anschließend mit einem Schneebesen, bis eine glatte, glänzende Soße entsteht. Serviere die Churros warm mit der Schokoladensoße.",
                       image: "../assets/images/steps/churros-step-6.jpg"
                   }
               ],          
                history: "Churros haben eine lange Geschichte in der spanischen Küche. Ihr genauer Ursprung ist ungewiss, aber eine verbreitete Theorie verbindet sie mit spanischen Hirten, die ein einfaches Gebäck benötigten, das ohne Backofen zubereitet werden konnte. Mit der Zeit wurden Churros zu einem beliebten Straßenessen und Frühstücksgebäck. Heute werden sie in ganz Spanien gegessen, besonders zusammen mit dickflüssiger heißer Schokolade.",
            
                fact: "In Spanien werden Churros traditionell zum Frühstück oder als Zwischenmahlzeit gegessen, oft zusammen mit einer Tasse dickflüssiger Schokolade."
            },

            lv: {
                name: "Čurrosi",
                label: "Tradicionāls spāņu saldais našķis",
               description: "Čurrosi ir populārs spāņu saldais ēdiens, ko gatavo no plaucētās mīklas. Šai krāsnī ceptajai versijai ir zeltaina ārpuse un mīksts vidus, bet noslēgumā to pārklāj ar cukura un kanēļa maisījumu. Pasniedz čurrosus siltus, vienus pašus vai ar bagātīgu šokolādes mērci.",
               
               ingredients: [
                   {
                       title: "Čurrosu mīklai",
                       items: [
                           "240 ml ūdens",
                           "70 g nesālīta sviesta",
                           "25 g cukura",
                           "2 g sāls",
                           "125 g kviešu miltu",
                           "5 ml vaniļas ekstrakta",
                           "3 lielas olas"
                       ]
                   },
                   {
                       title: "Cukura un kanēļa pārklājumam",
                       items: [
                           "100 g cukura",
                           "2,5 g malta kanēļa",
                           "20 g kausēta sviesta pārsmērēšanai"
                       ]
                   },
                   {
                       title: "Šokolādes mērcei (pēc izvēles)",
                       items: [
                           "180 ml saldā krējuma",
                           "140 g smalki sakapātas pussaldās šokolādes",
                           "1 g malta kanēļa",
                           "Šķipsniņa sāls"
                       ]
                   }
               ],
               
               steps: [
                   {
                       title: "Sagatavo cepamo plāti un sastāvdaļas",
                       text: "Uzkarsē cepeškrāsni līdz 200°C. Izklāj cepamo plāti ar cepamo papīru. Pirms gatavošanas nosver un nomēri visas sastāvdaļas. Sagriez sviestu mazos gabaliņos un smalki sakapā šokolādi, ja gatavosi arī mērci.",
                       image: "../assets/images/steps/churros-step-1.jpg"
                   },
                   {
                       title: "Pagatavo mīklu",
                       text: "Vidēja lieluma katliņā sajauc ūdeni, sviestu, cukuru un sāli. Karsē, līdz maisījums sāk vārīties un sviests ir pilnībā izkusis. Samazini karstumu un uzreiz pievieno visus miltus. Enerģiski maisi ar koka karoti aptuveni 1 minūti, līdz izveidojas gluda mīklas bumba, kas atdalās no katliņa malām.",
                       image: "../assets/images/steps/churros-step-2.jpg"
                   },
                   {
                       title: "Pievieno olas un vaniļu",
                       text: "Pārliec mīklu maisīšanas bļodā un ļauj tai atdzist aptuveni 5 minūtes. Pievieno vaniļas ekstraktu, pēc tam pa vienai iemaisi olas, rūpīgi samaisot pēc katras pievienošanas. Sākumā mīkla var izskatīties nevienmērīga, taču turpini maisīt, līdz tā kļūst gluda, bieza un spīdīga.",
                       image: "../assets/images/steps/churros-step-3.jpg"
                   },
                   {
                       title: "Cepiet čurros eļļās",
                       text: "Cepiet izveidotos čurros karstā eļļā, līdz tie kļūst zeltaini un kraukšķīgi. Pirms pārkaisīšanas ar kanēļa cukuru ļaujiet liekajai eļļai notecēt.",
                       image: "../assets/images/steps/churros-step-4.jpg"
                   },
                   {
                       title: "Sagatavo cukura un kanēļa maisījumu",
                       text: "Kamēr čurrosi cepas, seklā bļodā sajauc cukuru ar maltu kanēli. Kad čurrosi ir gatavi, paņem tos. Kamēr tie vēl ir silti, viegli pārsmērē ar kausētu sviestu un pēc tam apviļā cukura un kanēļa maisījumā.",
                       image: "../assets/images/steps/churros-step-5.jpg"
                   },
                   {
                       title: "Pagatavo šokolādes mērci un pasniedz",
                       text: "Lai pagatavotu mērci, nelielā katliņā uzkarsē saldo krējumu, līdz tas ir ļoti karsts un tikko sāk vārīties. Noņem no uguns un pievieno sakapāto šokolādi, kanēli un sāli. Ļauj pastāvēt 1 minūti, pēc tam samaisi ar putojamo slotiņu, līdz iegūsti viendabīgu, spīdīgu mērci. Pasniedz čurrosus siltus kopā ar šokolādes mērci.",
                       image: "../assets/images/steps/churros-step-6.jpg"
                   }
               ],
                history: "Čurrosiem ir sena vēsture spāņu virtuvē. To precīza izcelsme nav zināma, taču viena no populārākajām teorijām tos saista ar spāņu ganiem, kuriem bija nepieciešams vienkāršs saldais ēdiens, ko var pagatavot bez cepeškrāsns. Laika gaitā čurrosi kļuva par iecienītu ielu ēdienu un brokastu našķi. Mūsdienās tos bauda visā Spānijā, īpaši kopā ar biezu karsto šokolādi.",
            
                fact: "Spānijā čurrosus tradicionāli ēd brokastīs vai kā uzkodu, bieži kopā ar tasi biezas šokolādes."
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
        safety: "Cooking safety: Be careful around sharp or hot cooking equipment."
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
        safety: "Безопасность на кухне: будьте осторожны при работе с острыми или горячими кухонными приборами."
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
        safety: "Seguridad en la cocina: Ten cuidado con los utensilios de cocina afilados o calientes."
    },

de: {
    home: "Startseite",
    dishes: "Gerichte",
    ingredients: "Zutaten",
    ingredientsDescription: "Hier findest du alles, was du für die Zubereitung dieses Gerichts benötigst.",
    instructions: "Zubereitung",
    instructionsDescription: "Befolge diese einfachen Schritte, um dein Gericht zuzubereiten.",
    preparation: "Zubereitungszeit",
    servings: "Portionen",
    finished: "Das fertige Gericht",
    history: "Ein wenig Geschichte",
    interestingFact: "Wusstest du schon?",
    backToDishes: "← Zurück zu allen Gerichten",
    homeButton: "Startseite",
    safety: "Sicherheit beim Kochen: Seien Sie vorsichtig im Umgang mit scharfen oder heißen Kochgeräten."
},

lv: {
    home: "Sākums",
    dishes: "Ēdieni",
    ingredients: "Sastāvdaļas",
    ingredientsDescription: "Šeit ir viss, kas nepieciešams šī ēdiena pagatavošanai.",
    instructions: "Pagatavošanas gaita",
    instructionsDescription: "Sekojiet šiem vienkāršajiem soļiem, lai pagatavotu ēdienu.",
    preparation: "Pagatavošanas laiks",
    servings: "Porciju skaits",
    finished: "Gatavais ēdiens",
    history: "Neliels ieskats vēsturē",
    interestingFact: "Vai zināji?",
    backToDishes: "← Atgriezties pie visiem ēdieniem",
    homeButton: "Sākums",
    safety: "Drošība virtuvē: Esiet uzmanīgi, atrodoties asu vai karstu virtuves piederumu tuvumā."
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

               ${step.image ? `
                 <img
                   class="recipe-step-image"
                   src="${step.image}"
                   alt="${step.title}"
                 >
               ` : ""}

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
