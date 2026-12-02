// ** BASE DE DATOS MANUAL DE MÁQUINAS Y DISPOSITIVOS **
// ¡AQUÍ ES DONDE DEBES AGREGAR TUS MÁQUINAS!
// Sigue el formato: { serial: "SERIAL", dispositivo: "DISPOSITIVO" },
const maquinasDB = [
    { serial: "ZZG0001180", dispositivo: "Z8A0001289" },
    { serial: "ZZG0001356", dispositivo: "Z8A0001482" },
    { serial: "ZZG0001335", dispositivo: "Z8A0001766" },
    { serial: "ZZG0001370", dispositivo: "Z8A0001715" },
    { serial: "ZZG00001351", dispositivo: "Z8A0001717" },
    { serial: "ZZG0001275", dispositivo: "Z8A0005151" },
    { serial: "ZZG0001342", dispositivo: "Z8A0001520" },
    { serial: "ZZG0001131", dispositivo: "Z8A0005090" },
    { serial: "ZZG0001187", dispositivo: "Z8A0005250" },
    { serial: "ZZG0001050", dispositivo: "Z8A0005069" },
    { serial: "ZZG0001365", dispositivo: "Z8A0001368" },
    { serial: "ZZG0001097", dispositivo: "Z8A0005083" },
    { serial: "ZZG0001201", dispositivo: "Z8A0001538" },
    { serial: "ZZG0001192", dispositivo: "Z8A0005067" },
    { serial: "ZZG0001094", dispositivo: "Z8A0005087" },
    { serial: "ZZG0001343", dispositivo: "Z8A0001288" },
    { serial: "ZZG0000873", dispositivo: "Z8A0001542" },
    { serial: "ZZG0001350", dispositivo: "Z8A0001539" },
    { serial: "ZZG0005086", dispositivo: "Z8A00011106" },
    { serial: "ZZG0001336", dispositivo: "Z8A0001366" },
    { serial: "ZZG0001053", dispositivo: "Z8A0001594" },
    { serial: "ZZG0001309", dispositivo: "Z8A0001365" },
    { serial: "ZZG0001237", dispositivo: "Z8A0001540" },
    { serial: "ZZG0001216", dispositivo: "Z8A0005082" },
    { serial: "ZZG0001075", dispositivo: "Z8A0004948" },
    { serial: "ZZG0001307", dispositivo: "Z8A0001369" },
    { serial: "ZZG0001307", dispositivo: "Z8A0001369" },
    { serial: "ZZG0001602", dispositivo: "Z8A0001126" },
    { serial: "ZZG0001100", dispositivo: "Z8A0005026" },
    { serial: "ZZG0001200", dispositivo: "Z8A0001603" },
    { serial: "ZZG0001339", dispositivo: "Z8A0001762" },
    { serial: "ZZG0001377", dispositivo: "Z8A0001367" },
    { serial: "ZZG0001362", dispositivo: "Z8A0001544" },
    { serial: "ZZG0001111", dispositivo: "Z8A0005008" },
    { serial: "ZZG0000878", dispositivo: "Z8A0001519" },
    { serial: "ZZG0001158", dispositivo: "Z8A0005088" },
    { serial: "ZZG0001329", dispositivo: "Z8A0001290" },
    { serial: "ZZG0001398", dispositivo: "Z8A0001694" },
    { serial: "ZZG0001333", dispositivo: "Z8A0001627" },
    { serial: "ZZG0001192", dispositivo: "Z8A0005067" },
    { serial: "ZZG0000873", dispositivo: "Z8A0001542" },
    { serial: "ZZG0001082", dispositivo: "Z8A0004962" },
    { serial: "ZZG0001264", dispositivo: "Z8A0004944" },
    { serial: "ZZG0001169", dispositivo: "Z8A0005079" },
];

// NUEVO: Cargar máquinas personalizadas guardadas por el usuario
const savedCustomMachines = localStorage.getItem('customMachines');
if (savedCustomMachines) {
    try {
        const customArr = JSON.parse(savedCustomMachines);
        if (Array.isArray(customArr)) {
            maquinasDB.push(...customArr);
        }
    } catch (e) { console.error("Error cargando maquinas personalizadas", e); }
}
