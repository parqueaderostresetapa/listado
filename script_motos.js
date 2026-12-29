const dataSet = [
[1,'1','101','AQK95G',''],
[2,'4','601','PZB07H',''],
[3,'7','601','ELECTRICA',''],
[4,'23','601','DPH51F',''],
[5,'','','PENDIENTE',''],
[6,'15','201','BYJ37G',''],
[7,'3','401','YRB16H',''],
[8,'1','502','PLP46I',''],
[9,'13','102','BAG14D',''],
[10,'5','502','BGL89H',''],
[11,'26','602','VKM20F',''],
[12,'','','PENDIENTE',''],
[13,'','','PENDIENTE',''],
[14,'25','101','HII28I',''],
[15,'2','202','YFU83C',''],
[16,'1','602','QSJ22D',''],
[17,'16','201','FJY186',''],
[18,'12','301','RBK90G',''],
[19,'','','PENDIENTE',''],
[20,'4','402','JRF541',''],
[21,'7','102','HRY98E',''],
[22,'11','501','NAT93H',''],
[100,'17','502','ELECTRICA',''],
[101,'','','PENDIENTE',''],
];
 
dataSet.forEach(r => {
    var div1 = document.createElement('div');
    div1.innerHTML = r[1];
    r[1] = div1;
 
    var div3 = document.createElement('div');
    div3.innerHTML = r[3];
    r[3] = div3;
})
 
new DataTable('#motos', {
    columns: [
        { title: '#Parq.' },
        { title: 'Interior' },
        { title: 'Apto' },
        { title: 'Placa' },
        { title: 'ROTA' }
    ],
	language: {
        search: 'Buscar:',
		emptyTable: "No hay información",
		zeroRecords: "Sin resultados encontrados",
		lengthMenu: "Mostrando _MENU_ Registros",
		infoEmpty: "Mostrando 0 to 0 of 0 Entradas",
        infoFiltered: "(Filtrado de _MAX_ total entradas)",
		info: "Mostrando _START_ a _END_ de _TOTAL_ Entradas",
    },
	 order: [[0, 'asc']],
	 pageLength: 100,
    data: dataSet
});