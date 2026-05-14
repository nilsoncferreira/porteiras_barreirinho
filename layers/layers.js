var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_ARL_1 = new ol.format.GeoJSON();
var features_ARL_1 = format_ARL_1.readFeatures(json_ARL_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ARL_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ARL_1.addFeatures(features_ARL_1);
var lyr_ARL_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ARL_1, 
                style: style_ARL_1,
                popuplayertitle: 'ARL',
                interactive: true,
                title: '<img src="styles/legend/ARL_1.png" /> ARL'
            });
var format_APP_2 = new ol.format.GeoJSON();
var features_APP_2 = format_APP_2.readFeatures(json_APP_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_APP_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_APP_2.addFeatures(features_APP_2);
var lyr_APP_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_APP_2, 
                style: style_APP_2,
                popuplayertitle: 'APP',
                interactive: true,
                title: '<img src="styles/legend/APP_2.png" /> APP'
            });
var format_Declividade_3 = new ol.format.GeoJSON();
var features_Declividade_3 = format_Declividade_3.readFeatures(json_Declividade_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Declividade_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Declividade_3.addFeatures(features_Declividade_3);
var lyr_Declividade_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Declividade_3, 
                style: style_Declividade_3,
                popuplayertitle: 'Declividade',
                interactive: true,
    title: 'Declividade<br />\
    <img src="styles/legend/Declividade_3_0.png" /> Menor que 3%<br />\
    <img src="styles/legend/Declividade_3_1.png" /> 3% a 8%<br />\
    <img src="styles/legend/Declividade_3_2.png" /> 8% a 15%<br />\
    <img src="styles/legend/Declividade_3_3.png" /> 15% a 30%<br />\
    <img src="styles/legend/Declividade_3_4.png" /> 30% a 45%<br />\
    <img src="styles/legend/Declividade_3_5.png" /> maior que 45%<br />' });
var format_UsodoSolo_4 = new ol.format.GeoJSON();
var features_UsodoSolo_4 = format_UsodoSolo_4.readFeatures(json_UsodoSolo_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UsodoSolo_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UsodoSolo_4.addFeatures(features_UsodoSolo_4);
var lyr_UsodoSolo_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UsodoSolo_4, 
                style: style_UsodoSolo_4,
                popuplayertitle: 'Uso do Solo',
                interactive: true,
    title: 'Uso do Solo<br />\
    <img src="styles/legend/UsodoSolo_4_0.png" /> Agricultura<br />\
    <img src="styles/legend/UsodoSolo_4_1.png" /> Água<br />\
    <img src="styles/legend/UsodoSolo_4_2.png" /> Campo Alagado<br />\
    <img src="styles/legend/UsodoSolo_4_3.png" /> Formação Campestre<br />\
    <img src="styles/legend/UsodoSolo_4_4.png" /> Formação Florestal<br />\
    <img src="styles/legend/UsodoSolo_4_5.png" /> Formação Savânica<br />\
    <img src="styles/legend/UsodoSolo_4_6.png" /> Pastagem<br />\
    <img src="styles/legend/UsodoSolo_4_7.png" /> Solo Exposto<br />' });
var format_SusceptibilidadeErosiva_5 = new ol.format.GeoJSON();
var features_SusceptibilidadeErosiva_5 = format_SusceptibilidadeErosiva_5.readFeatures(json_SusceptibilidadeErosiva_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SusceptibilidadeErosiva_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SusceptibilidadeErosiva_5.addFeatures(features_SusceptibilidadeErosiva_5);
var lyr_SusceptibilidadeErosiva_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SusceptibilidadeErosiva_5, 
                style: style_SusceptibilidadeErosiva_5,
                popuplayertitle: 'Susceptibilidade Erosiva',
                interactive: true,
    title: 'Susceptibilidade Erosiva<br />\
    <img src="styles/legend/SusceptibilidadeErosiva_5_0.png" /> Alta<br />\
    <img src="styles/legend/SusceptibilidadeErosiva_5_1.png" /> Média<br />' });
var format_SusceptibilidadeaInundao_6 = new ol.format.GeoJSON();
var features_SusceptibilidadeaInundao_6 = format_SusceptibilidadeaInundao_6.readFeatures(json_SusceptibilidadeaInundao_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SusceptibilidadeaInundao_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SusceptibilidadeaInundao_6.addFeatures(features_SusceptibilidadeaInundao_6);
var lyr_SusceptibilidadeaInundao_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SusceptibilidadeaInundao_6, 
                style: style_SusceptibilidadeaInundao_6,
                popuplayertitle: 'Susceptibilidade a Inundação',
                interactive: true,
                title: '<img src="styles/legend/SusceptibilidadeaInundao_6.png" /> Susceptibilidade a Inundação'
            });
var format_Glebas_7 = new ol.format.GeoJSON();
var features_Glebas_7 = format_Glebas_7.readFeatures(json_Glebas_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Glebas_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Glebas_7.addFeatures(features_Glebas_7);
var lyr_Glebas_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Glebas_7, 
                style: style_Glebas_7,
                popuplayertitle: 'Glebas',
                interactive: true,
                title: '<img src="styles/legend/Glebas_7.png" /> Glebas'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_ARL_1.setVisible(true);lyr_APP_2.setVisible(true);lyr_Declividade_3.setVisible(true);lyr_UsodoSolo_4.setVisible(true);lyr_SusceptibilidadeErosiva_5.setVisible(true);lyr_SusceptibilidadeaInundao_6.setVisible(true);lyr_Glebas_7.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_ARL_1,lyr_APP_2,lyr_Declividade_3,lyr_UsodoSolo_4,lyr_SusceptibilidadeErosiva_5,lyr_SusceptibilidadeaInundao_6,lyr_Glebas_7];
lyr_ARL_1.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', });
lyr_APP_2.set('fieldAliases', {'HIDRO': 'HIDRO', 'APP_M': 'APP_M', });
lyr_Declividade_3.set('fieldAliases', {'Id': 'Id', 'Declividad': 'Declividad', });
lyr_UsodoSolo_4.set('fieldAliases', {'Id': 'Id', 'Uso': 'Uso', });
lyr_SusceptibilidadeErosiva_5.set('fieldAliases', {'Id': 'Id', 'Susceptibi': 'Susceptibi', });
lyr_SusceptibilidadeaInundao_6.set('fieldAliases', {'Id': 'Id', 'Layer': 'Layer', });
lyr_Glebas_7.set('fieldAliases', {'Name': 'Name', 'Nome': 'Nome', 'Areaha': 'Areaha', });
lyr_ARL_1.set('fieldImages', {'OID_': '', 'Name': '', });
lyr_APP_2.set('fieldImages', {'HIDRO': '', 'APP_M': '', });
lyr_Declividade_3.set('fieldImages', {'Id': 'TextEdit', 'Declividad': 'TextEdit', });
lyr_UsodoSolo_4.set('fieldImages', {'Id': 'TextEdit', 'Uso': 'TextEdit', });
lyr_SusceptibilidadeErosiva_5.set('fieldImages', {'Id': 'TextEdit', 'Susceptibi': 'TextEdit', });
lyr_SusceptibilidadeaInundao_6.set('fieldImages', {'Id': 'TextEdit', 'Layer': 'TextEdit', });
lyr_Glebas_7.set('fieldImages', {'Name': 'TextEdit', 'Nome': 'TextEdit', 'Areaha': 'TextEdit', });
lyr_ARL_1.set('fieldLabels', {'OID_': 'no label', 'Name': 'inline label - always visible', });
lyr_APP_2.set('fieldLabels', {'HIDRO': 'no label', 'APP_M': 'inline label - always visible', });
lyr_Declividade_3.set('fieldLabels', {'Id': 'no label', 'Declividad': 'inline label - visible with data', });
lyr_UsodoSolo_4.set('fieldLabels', {'Id': 'no label', 'Uso': 'inline label - always visible', });
lyr_SusceptibilidadeErosiva_5.set('fieldLabels', {'Id': 'no label', 'Susceptibi': 'inline label - always visible', });
lyr_SusceptibilidadeaInundao_6.set('fieldLabels', {'Id': 'no label', 'Layer': 'inline label - always visible', });
lyr_Glebas_7.set('fieldLabels', {'Name': 'inline label - always visible', 'Nome': 'inline label - always visible', 'Areaha': 'inline label - always visible', });
lyr_Glebas_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});