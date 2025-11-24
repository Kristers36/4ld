var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Administrativas_teritorijas_2021_1 = new ol.format.GeoJSON();
var features_Administrativas_teritorijas_2021_1 = format_Administrativas_teritorijas_2021_1.readFeatures(json_Administrativas_teritorijas_2021_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Administrativas_teritorijas_2021_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Administrativas_teritorijas_2021_1.addFeatures(features_Administrativas_teritorijas_2021_1);
var lyr_Administrativas_teritorijas_2021_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Administrativas_teritorijas_2021_1, 
                style: style_Administrativas_teritorijas_2021_1,
                popuplayertitle: 'Administrativas_teritorijas_2021',
                interactive: true,
    title: 'Administrativas_teritorijas_2021<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_0.png" /> Ādažu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_1.png" /> Aizkraukles nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_2.png" /> Alūksnes nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_3.png" /> Augšdaugavas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_4.png" /> Balvu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_5.png" /> Bauskas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_6.png" /> Cēsu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_7.png" /> Daugavpils<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_8.png" /> Dienvidkurzemes nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_9.png" /> Dobeles nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_10.png" /> Gulbenes nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_11.png" /> Jēkabpils nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_12.png" /> Jelgava<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_13.png" /> Jelgavas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_14.png" /> Jūrmala<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_15.png" /> Krāslavas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_16.png" /> Kuldīgas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_17.png" /> Ķekavas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_18.png" /> Liepāja<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_19.png" /> Limbažu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_20.png" /> Līvānu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_21.png" /> Ludzas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_22.png" /> Madonas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_23.png" /> Mārupes nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_24.png" /> Ogres nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_25.png" /> Olaines nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_26.png" /> Preiļu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_27.png" /> Rēzekne<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_28.png" /> Rēzeknes nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_29.png" /> Rīga<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_30.png" /> Ropažu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_31.png" /> Salaspils nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_32.png" /> Saldus nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_33.png" /> Saulkrastu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_34.png" /> Siguldas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_35.png" /> Smiltenes nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_36.png" /> Talsu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_37.png" /> Tukuma nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_38.png" /> Valkas nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_39.png" /> Valmieras nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_40.png" /> Varakļānu nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_41.png" /> Ventspils<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_42.png" /> Ventspils nov.<br />\
    <img src="styles/legend/Administrativas_teritorijas_2021_1_43.png" /> <br />' });
var format_Cei_2 = new ol.format.GeoJSON();
var features_Cei_2 = format_Cei_2.readFeatures(json_Cei_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cei_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cei_2.addFeatures(features_Cei_2);
var lyr_Cei_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cei_2, 
                style: style_Cei_2,
                popuplayertitle: 'Ceļi',
                interactive: true,
                title: '<img src="styles/legend/Cei_2.png" /> Ceļi'
            });
var format_Apdzvotas_vietas_3 = new ol.format.GeoJSON();
var features_Apdzvotas_vietas_3 = format_Apdzvotas_vietas_3.readFeatures(json_Apdzvotas_vietas_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Apdzvotas_vietas_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Apdzvotas_vietas_3.addFeatures(features_Apdzvotas_vietas_3);
var lyr_Apdzvotas_vietas_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Apdzvotas_vietas_3, 
                style: style_Apdzvotas_vietas_3,
                popuplayertitle: 'Apdzīvotas_vietas',
                interactive: true,
    title: 'Apdzīvotas_vietas<br />\
    <img src="styles/legend/Apdzvotas_vietas_3_0.png" /> lielciems<br />\
    <img src="styles/legend/Apdzvotas_vietas_3_1.png" /> mazciems<br />\
    <img src="styles/legend/Apdzvotas_vietas_3_2.png" /> pilsēta<br />\
    <img src="styles/legend/Apdzvotas_vietas_3_3.png" /> vidējciems<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Administrativas_teritorijas_2021_1.setVisible(true);lyr_Cei_2.setVisible(true);lyr_Apdzvotas_vietas_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Administrativas_teritorijas_2021_1,lyr_Cei_2,lyr_Apdzvotas_vietas_3];
lyr_Administrativas_teritorijas_2021_1.set('fieldAliases', {'VEIDS': 'VEIDS', 'NOSAUKUMS': 'NOSAUKUMS', 'LABEL': 'LABEL', });
lyr_Cei_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FNODE_': 'FNODE_', 'TNODE_': 'TNODE_', 'LPOLY_': 'LPOLY_', 'RPOLY_': 'RPOLY_', 'LENGTH': 'LENGTH', 'INFRA_': 'INFRA_', 'INFRA_ID': 'INFRA_ID', 'CODE': 'CODE', 'VEIDS': 'VEIDS', 'INDEX_': 'INDEX_', 'INDEX2': 'INDEX2', 'INDEX3': 'INDEX3', 'INDEX4': 'INDEX4', 'BASENAME': 'BASENAME', 'INPUT_DATE': 'INPUT_DATE', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Apdzvotas_vietas_3.set('fieldAliases', {'Code': 'Code', 'Name': 'Name', 'Total_home': 'Total_home', 'Total_work': 'Total_work', 'Apdz_vieta': 'Apdz_vieta', 'Statuss': 'Statuss', });
lyr_Administrativas_teritorijas_2021_1.set('fieldImages', {'VEIDS': 'TextEdit', 'NOSAUKUMS': 'TextEdit', 'LABEL': 'TextEdit', });
lyr_Cei_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'FNODE_': 'TextEdit', 'TNODE_': 'TextEdit', 'LPOLY_': 'TextEdit', 'RPOLY_': 'TextEdit', 'LENGTH': 'TextEdit', 'INFRA_': 'TextEdit', 'INFRA_ID': 'TextEdit', 'CODE': 'TextEdit', 'VEIDS': 'TextEdit', 'INDEX_': 'TextEdit', 'INDEX2': 'TextEdit', 'INDEX3': 'TextEdit', 'INDEX4': 'TextEdit', 'BASENAME': 'TextEdit', 'INPUT_DATE': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Apdzvotas_vietas_3.set('fieldImages', {'Code': 'TextEdit', 'Name': 'TextEdit', 'Total_home': 'Range', 'Total_work': 'Range', 'Apdz_vieta': 'TextEdit', 'Statuss': 'TextEdit', });
lyr_Administrativas_teritorijas_2021_1.set('fieldLabels', {'VEIDS': 'no label', 'NOSAUKUMS': 'no label', 'LABEL': 'no label', });
lyr_Cei_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'FNODE_': 'no label', 'TNODE_': 'no label', 'LPOLY_': 'no label', 'RPOLY_': 'no label', 'LENGTH': 'no label', 'INFRA_': 'no label', 'INFRA_ID': 'no label', 'CODE': 'no label', 'VEIDS': 'no label', 'INDEX_': 'no label', 'INDEX2': 'no label', 'INDEX3': 'no label', 'INDEX4': 'no label', 'BASENAME': 'no label', 'INPUT_DATE': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Apdzvotas_vietas_3.set('fieldLabels', {'Code': 'no label', 'Name': 'no label', 'Total_home': 'no label', 'Total_work': 'no label', 'Apdz_vieta': 'no label', 'Statuss': 'no label', });
lyr_Apdzvotas_vietas_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});