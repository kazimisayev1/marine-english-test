// Tərcümə biletləri: [Azərbaycan dilində cümlə, ingiliscə cavab]. Mətnlər vərəqdəki kimidir.
const TERCUME_BILETLERI = [
  { id: 1, items: [
    ["Havadan od borusunu soyutmaq üçün istifadə edilir.", "The air is used for cooling the flame tube."],
    ["Qazanlar tək axınlı və cüt axınlı ola bilər.", "Boilers may be single-flow and double-flow."],
    ["Qazın temperature artırılır.", "The gas temperature is raised."],
    ["Turbin irəli və geriyə hərəkət etdirilməlidir.", "The turbine must be run alternately ahead and astern."],
    ["Havadan od borusunu soyutmaq üçün istifadə edilir.", "The air is used for cooling the flame tube."],
    ["Su ekonomayzerin dibinə daxil olur.", "Water enters at the economizer bottom."],
    ["Turbinlərin zamanla yuyulmağa ehtiyacı var.", "Turbines need periodic washing."],
    ["Bu farsunkalar buxar turbine ilə hərəkətə gətirilir.", "These atomizers are steam – turbine driven."],
    ["Rotorlar polad döymədən hazırlanır.", "Rotors are made of steel forging."],
    ["Yanacaq təzyiqi buxar klapanını açır.", "The oil pressure opened the steam valve."]
  ] },
  { id: 2, items: [
    ["Tıxac borudakı dəliyi bağladı.", "A plug closed the hole in the tube."],
    ["Qazanın effekliyini artırmaq hava qızıdırıcısının yerləşməsindən asılıdır.", "Increase in boiler efficiency depends on the location of the air heater."],
    ["Aşağı üfürmə klapanları su sütununun üstündədir.", "The blowdown valves are on the water column."],
    ["Sobanın divarları oda davamlı kərpiclə xətlənməlidir.", "Furnace walls are lined with refractory fire brick."],
    ["Yağlama sistemində yağ qızdırılır.", "The oil in lubricated system is heated."],
    ["Turbində buxar klapanları bağlıdır.", "Steam valves at the turbine were closed."],
    ["Buxarın enerjisi kinetik enerjiyə çevrilir.", "The energy of the steam converts into kinetic energy."],
    ["Kiçik dəliklər qaynaq edilir.", "Small holes were welded."],
    ["Borunun içindəki kiçik sızma korroziyaya səbəb oldu.", "A small leak in the tube caused corrosion."],
    ["Yanma üçün hava farsunkada təchiz(təmin) olunur.", "Air for combustion is supplied at the burner."]
  ] },
  { id: 3, items: [
    ["Qoruyucu klapan qazanda buxar təzyiqini azaldır.", "A safety valve decreased boiler steam pressure."],
    ["Borulardakı sızıntılar korroziyaya səbəb olur.", "Leaks in tubes cause corrosion."],
    ["Elektrik generatoru motoru güclə təmin edir.", "The electric generators supply power to the motor."],
    ["Buraxıcı (quruducu) klapanlar bağlayıcı və geri qaytarmayan klapanalar arasındadır.", "The drain valves are between the stop and non return valves."],
    ["Yanacaq təzyiqi buxar klapanını açdı.", "The oil pressure opened the steam valve."],
    ["Tıxac borudakı dəliyi bağladı.", "A plug closed the hole in the tube."],
    ["Qazanın effekliyini artırmaq hava qızıdırıcısının yerləşməsindən asılıdır.", "Increase in boiler efficiency depends on the location of the air heater."],
    ["Ocaq yüksək temperatura dözümlü quraşdırılmalıdır.", "The furnace setting must withstand high temperatures."],
    ["Baş mexanik qazanı söndürməyi qərara alır.", "The chief engineer decides to shut down the boiler."],
    ["Turbin elektrik generatorunu hərəkətə gətirir.", "The turbine drives the electric generator."]
  ] },
  { id: 4, items: [
    ["Qazan maksimum təzyiqə gətirilir.", "The boiler is brought up to maximum pressure."],
    ["Bəsləyici su qızıdırıcısı bəsləyici su nasosundan sonra quraşdırılır.", "The feed water heater is installed after the feed water pump."],
    ["Ocaq yanacağın daimi(tam) yanmasını təmin edir.", "Furnace provides steady burning of fuel."],
    ["Ekonomayzerin içində istilik su tərəfindən udulur.", "The heat is absorbed in the economizer by the water."],
    ["Tərpənməz hissə sovurucu və boşaldıcı saplolardan ibarətdir.", "The stationary part consists of the suction and discharge nozzles."],
    ["Hava registri hava təchizatına nəzarət etməlidir.", "The air registers must control the air supply."],
    ["Qazanların müxtəlif növ mexaniki yanacaq farsunkaları var.", "There are different types of mechanical oil burners of boilers."],
    ["Kimyavi maddələr ərpi qazandan kənarlaşdırır.", "Chemicals remove scale from the boiler."],
    ["Fırlanan stəkan formalı forsunkalar elektriklə hərəkətə gətirilir.", "Rotary cup atomizers are electrically driven."],
    ["Yanacaq və hava qarışığı fasilələrlə yanmalıdır.", "The mixture of oil and air must burn in suspension."]
  ] },
  { id: 5, items: [
    ["Yanma kameralarının hər il yeni od borularına ehtiyacı var.", "Combustion chambers need new flame tubes every year."],
    ["Qatılıq 50 dərəcə təyin olunmalıdır.", "The viscosity must be determined at 50° C."],
    ["Mexaniki forsunkalar mərkəzdən qaçandır.", "Mechanical burners are centrifugal."],
    ["Köməkçi qazanlar köməkçi mexanizmlər və digər gəmi ehtiyacları üçün buxar əmələ gətirir.", "The donkey boilers generate steam for the auxiliaries and other ship’s needs."],
    ["Bəzi duzlar yumşaq qalıq yaradır.", "Some salts produce a soft sludge."],
    ["Havadan od borusunu soyutm üçün istifadə olunur.", "The air is used for cooling the flame tube."],
    ["Ağır yanacaq qızdırılmalıdır.", "Heavy oil must be heated."],
    ["Ocağın temperature yüksək saxlanılır.", "The furnace temperature is maintained high."],
    ["Su qızıdırıcı borular aşağı və yuxarı gedən olurlar.", "Water heating tubes may be downcomers and risers."],
    ["Qazanlar əlavəqızıdırıcının yerləşməsinə görə üfüqi və şaquli olur.", "According to the superheater location boilers are horizontal and vertical."]
  ] },
  { id: 6, items: [
    ["Dəniz suyu qazan üçün çox zərərlidir.", "Sea water is very injurious for the boiler."],
    ["Buxar saplo vasitəsilə ötürülür.", "The steam passes through the nozzle."],
    ["Qazanlar müxtəlif təzyiqli buxar əmələ gətirir.", "Boilers generate steam of different pressure."],
    ["Yanma üçün hava forsunkada təchiz edilir.", "Air for combustion is supplied at the burner."],
    ["Yanacağa farsunkanın daxili kamerasında burulğanlı hərərkət verilir.", "The oil is given a whirling motion in the burner inner chamber."],
    ["Nasos yuxarı barabanı qidalandırıcı suyla təchiz edir.", "The pump supplies feed water to the upper drum."],
    ["Ocağın quruluşu yüksək temperature tab gətirməlidir (dözməlidir).", "The furnace setting must withstand high temperatures."],
    ["Bəsləyici boru yuxarı barabanda yerləşir.", "The feed pipe is located in the upper drum."],
    ["Buxar köpükləri səthin daxilində əmələ gəlir.", "Steam bubbles are formed on the inside surface."],
    ["Yanma məhsulları kənarlaşdırılır.", "The products of combustion are removed."]
  ] },
  { id: 7, items: [
    ["Qazanlar tək axınlı və cüt axınlı ola bilər.", "Boilers may be single-flow and double-flow."],
    ["Qazın temperature artırılır.", "The gas temperature is raised."],
    ["Turbin irəli və geriyə hərəkət etdirilməlidir.", "The turbine must be run alternately ahead and astern."],
    ["Havadan od borusunu soyutmaq üçün istifadə edilir.", "The air is used for cooling the flame tube."],
    ["Su ekonomayzerin dibinə daxil olur.", "Water enters at the economizer bottom."],
    ["Bu farsunkalar buxar turbine ilə hərəkətə gətirilir.", "These atomizers are steam – turbine driven."],
    ["Buxarın enerjisi kinetik enerjiyə çevrilir.", "The energy of the steam converts into kinetic energy."],
    ["Turbində buxar klapanları bağlıdır.", "Steam valves at the turbine were closed."],
    ["Qoruyucu klapan qazanda buxar təzyiqini azaldır.", "A safety valve decreased boiler steam pressure."],
    ["Baş mexanik qazanı söndürməyi qərara alır.", "The chief engineer decides to shut down the boiler."]
  ] },
  { id: 8, items: [
    ["Turbin elektrik generatorunu hərəkətə gətirir.", "The turbine drives the electric generator."],
    ["Qazan maksimum təzyiqə gətirilir.", "The boiler is brought up to maximum pressure."],
    ["Borulardakı sızıntılar korroziyaya səbəb olur.", "Leaks in tubes cause corrosion."],
    ["Elektrik generatoru motoru güclə təmin edir.", "The electric generators supply power to the motor."],
    ["Buraxıcı (quruducu) klapanlar bağlayıcı və geri qaytarmayan klapanalar arasındadır.", "The drain valves are between the stop and non return valves."],
    ["Fırlanan stəkan formalı forsunkalar elektriklə hərəkətə gətirilir.", "Rotary cup atomizers are electrically driven."],
    ["Ekonomayzerin içində istilik su tərəfindən udulur.", "The heat is absorbed in the economizer by the water."],
    ["Bəsləyici su aşağı su barabanına ötürülür.", "The feed water passes into the lower water drum."],
    ["Nasos yuxarı barabanı bəsləyici su ilə təchiz edir.", "The pump supplies feed water to the upper drum."],
    ["Ocağın quruluşu yüksək temperatra davam gətirməlidir.", "The furnace setting must withstand high temperatures."]
  ] },
  { id: 9, items: [
    ["Qazanlar aşağı və yuxarı təzyiqli ola bilər.", "Boilers may be of low and high pressure."],
    ["Yanacaq və ya hava qarışığı fasilələrlə yanmalıdır.", "The mixture of oil and air must burn in suspension."],
    ["Nasos yuxarı barabanı bəsləyici su ilə təchiz edir.", "The pump supplies feed water to the upper drum."],
    ["Ocağın quruluşu yüksək temperatra davam gətirməlidir.", "The furnace setting must withstand high temperatures."],
    ["Yanma kameralarının hər il yeni od borularına ehtiyacı var.", "Combustion chambers need new flame tubes every year."],
    ["Mexaniki forsunkalar mərkəzdən qaçandır.", "Mechanical burners are centrifugal."],
    ["Köməkçi qazanlar köməkçi mexanizmlər və digər gəmi ehtiyacları üçün buxar əmələ gətirir.", "The donkey boilers generate steam for the auxiliaries and other ship’s needs."],
    ["Bəzi duzlar yumşaq qalıq yaradır.", "Some salts produce a soft sludge."],
    ["Havadan od borusunu soyutm üçün istifadə olunur.", "The air is used for cooling the flame tube."],
    ["Ekonomayzer bəsləyici suyu qızdırır.", "The economizer heats the feed water."]
  ] },
  { id: 10, items: [
    ["Ocaq temperature yüksək saxlanılır.", "The furnace temperature is maintained high."],
    ["Su qızıdırıcı borular aşağı və yuxarı gedən olurlar.", "Water heating tubes may be downcomers and risers."],
    ["Qazanlar əlavəqızıdırıcının yerləşməsinə görə üfüqi və şaquli olur.", "According to the superheater location boilers are horizontal and vertical."],
    ["Dəniz suyu qazan üçün çox zərərlidir.", "Sea water is very injurious for the boiler."],
    ["Buxar saplo vasitəsilə ötürülür.", "The steam passes through the nozzle."],
    ["Qazanlar müxtəlif təzyiqli buxar əmələ gətirir.", "Boilers generate steam of different pressure."],
    ["Ocaq istilik əmələ gətirir.", "A furnace generates heat."],
    ["Yanacağa farsunkanın daxili kamerasında burulğanlı hərərkət verilir.", "The oil is given a whirling motion in the burner inner chamber."],
    ["Tərpənməz hissə sovurucu və boşaldıcı saplolardan ibarətdir.", "The stationary part consists of the suction and discharge nozzles."],
    ["Turbin irəli və geriyə hərəkət etdirilməlidir.", "The turbine must be run alternately ahead and astern."]
  ] }
];
