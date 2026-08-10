export let defaultChartData = {
    labels: ['בטיפול','מתעכבים','לא בטיפול','בעיבוד','הסתיימו'],
    datasets: [
        {
            data: [46, 15, 12, 27, 0],
            backgroundColor: [
              "#f5a623",
              "#50E3C2",
              "#a3031b",
              "#bd10e0",
              "#f0f0f0"
            ],
            hoverBackgroundColor: [
              "#f5a623",
              "#50E3C2",
              "#a3031b",
              "#bd10e0",
              "#f0f0f0"
            ]
        }
    ]    
};

export let defaultChartOptions = {
    responsive: false,
    aspectRatio: 1,
    layout: {
        padding: {
            left: 15,
            right: 15,
            top: 10,
            bottom: 10
        }
    },
    elements:{
        arc:{
        borderWidth: 2,
        }
    },
    title: {
        display: false
    },
    legend: {
        display: false
    },
    tooltips: {
        enabled: false
    },
    cutoutPercentage: 75
};
