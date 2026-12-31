elements.pion = {
    color: ["#ff4da6", "#ff99cc", "#ffffff"],
    behavior: [
        "XX|M2|XX",
        "M2|DL%15|M2",
        "XX|M2|XX"
    ],
    category: "antimatter",
    state: "gas",
    density: 0.0001,
    temp: 5000,
    tempLow: 100,
    stateLow: ["positron", "electric", "light"],
    reactions: {
        "proton": { elem1: "light", elem2: "radiation", temp1: 8000 },
        "neutron": { elem1: "light", elem2: "radiation", temp1: 8000 }
    }
};

elements.antiproton = {
    color: ["#ff2a55", "#ff6685", "#cc0029"],
    behavior: behaviors.BOUNCY,
    category: "antimatter",
    state: "gas",
    density: 0.00002,
    conduct: 1,
    temp: 40,
    reactions: {
        "proton": { elem1: "pion", elem2: "n_explosion", temp1: 50000, temp2: 50000 },
        "neutron": { elem1: "pion", elem2: "explosion", temp1: 40000, temp2: 40000 },
        "hydrogen": { elem1: "pion", elem2: "n_explosion", temp1: 60000 },
        "positron": { elem1: "antihydrogen", elem2: "light", temp1: -100 },
        "antineutron": { elem1: "antideuteron", elem2: "light", temp1: 100 }
    }
};

elements.antineutron = {
    color: ["#b366ff", "#d9b3ff", "#7300e6"],
    behavior: behaviors.BOUNCY,
    category: "antimatter",
    state: "gas",
    density: 0.00003,
    temp: 35,
    tick: function(pixel) {
        if (Math.random() < 0.002) {
            changePixel(pixel, "antiproton");
        }
    },
    reactions: {
        "neutron": { elem1: "pion", elem2: "explosion", temp1: 45000, temp2: 45000 },
        "proton": { elem1: "pion", elem2: "explosion", temp1: 40000, temp2: 40000 },
        "uranium": { elem1: "n_explosion", elem2: "supernova", temp1: 100000 },
        "antiproton": { elem1: "antideuteron", elem2: "light", temp1: 100 }
    }
};

elements.antideuteron = {
    color: ["#ff5500", "#ff9966"],
    behavior: behaviors.BOUNCY,
    category: "antimatter",
    state: "gas",
    density: 0.00004,
    temp: 50,
    reactions: {
        "positron": { elem1: "antideuterium", elem2: "light", temp1: -150 },
        "proton": { elem1: "pion", elem2: "n_explosion", temp1: 75000 },
        "neutron": { elem1: "pion", elem2: "n_explosion", temp1: 75000 }
    }
};

elements.antihydrogen = {
    color: ["#ff80bf", "#ffb3d9"],
    behavior: behaviors.GAS,
    category: "antimatter",
    state: "gas",
    density: 0.089,
    temp: -200,
    tempLow: -253,
    stateLow: "liquid_antihydrogen",
    reactions: {
        "hydrogen": { elem1: "n_explosion", elem2: "pion", temp1: 100000 },
        "oxygen": { elem1: "n_explosion", elem2: "radiation", temp1: 100000 },
        "antideuterium": { elem1: "antihelium", elem2: "light", chance: 0.2 }
    }
};

elements.liquid_antihydrogen = {
    color: ["#ff4da6", "#e60073"],
    behavior: behaviors.LIQUID,
    category: "states",
    state: "liquid",
    density: 70.8,
    temp: -255,
    tempHigh: -252,
    stateHigh: "antihydrogen",
    hidden: true,
    reactions: {
        "water": { elem1: "n_explosion", elem2: "supernova", temp1: 250000 },
        "hydrogen": { elem1: "n_explosion", elem2: "pion", temp1: 150000 }
    }
};

elements.antideuterium = {
    color: ["#ff6666", "#ff9999"],
    behavior: behaviors.GAS,
    category: "antimatter",
    state: "gas",
    density: 0.18,
    temp: -200,
    reactions: {
        "antideuterium": { elem1: "antihelium", elem2: "antineutron", tempMin: 15000, chance: 0.4 },
        "hydrogen": { elem1: "n_explosion", elem2: "pion", temp1: 150000 },
        "water": { elem1: "supernova", elem2: "pion", temp1: 300000 }
    }
};

elements.antihelium = {
    color: ["#ffcc99", "#ffe6cc"],
    behavior: behaviors.GAS,
    category: "antimatter",
    state: "gas",
    density: 0.178,
    temp: -200,
    reactions: {
        "helium": { elem1: "supernova", elem2: "pion", temp1: 400000 },
        "antihelium": { elem1: "anticarbon", elem2: "radiation", tempMin: 25000, chance: 0.15 }
    }
};
elements.anticarbon = {
    color: ["#ff3366", "#cc0044", "#ff6699"],
    behavior: behaviors.POWDER,
    category: "antimatter",
    state: "solid",
    density: 2260,
    temp: 20,
    reactions: {
        "carbon": { elem1: "supernova", elem2: "pion", temp1: 500000 },
        "charcoal": { elem1: "supernova", elem2: "pion", temp1: 500000 },
        "diamond": { elem1: "supernova", elem2: "pion", temp1: 600000 },
        "anticarbon": { elem1: "antioxygen", elem2: "radiation", tempMin: 35000, chance: 0.1 }
    }
};

elements.antioxygen = {
    color: ["#ff99bb", "#ffccd5"],
    behavior: behaviors.GAS,
    category: "antimatter",
    state: "gas",
    density: 1.429,
    temp: 20,
    tempLow: -183,
    stateLow: "liquid_antioxygen",
    reactions: {
        "oxygen": { elem1: "supernova", elem2: "pion", temp1: 500000 },
        "antihydrogen": { elem1: "antiwater", elem2: "light", temp1: 500 },
        "liquid_antihydrogen": { elem1: "antiwater", elem2: "light", temp1: 500 },
        "antioxygen": { elem1: "anti_iron", elem2: "radiation", tempMin: 45000, chance: 0.08 }
    }
};

elements.liquid_antioxygen = {
    color: ["#ff4d88", "#e6005c"],
    behavior: behaviors.LIQUID,
    category: "states",
    state: "liquid",
    density: 1141,
    temp: -190,
    tempHigh: -182,
    stateHigh: "antioxygen",
    hidden: true,
    reactions: {
        "oxygen": { elem1: "supernova", elem2: "pion", temp1: 550000 },
        "liquid_oxygen": { elem1: "supernova", elem2: "pion", temp1: 600000 },
        "antihydrogen": { elem1: "antiwater", elem2: "light", temp1: 300 }
    }
};

elements.antiwater = {
    color: ["#ff3385", "#ff66a3"],
    behavior: behaviors.LIQUID,
    category: "antimatter",
    state: "liquid",
    density: 1000,
    temp: 20,
    tempHigh: 100,
    stateHigh: "antisteam",
    tempLow: 0,
    stateLow: "anti_ice",
    reactions: {
        "water": { elem1: "supernova", elem2: "pion", temp1: 600000 },
        "salt_water": { elem1: "supernova", elem2: "pion", temp1: 600000 },
        "ice": { elem1: "supernova", elem2: "pion", temp1: 600000 }
    }
};

elements.anti_ice = {
    color: ["#ffb3d1", "#ffe6f0"],
    behavior: behaviors.WALL,
    category: "states",
    state: "solid",
    density: 917,
    temp: -10,
    tempHigh: 0,
    stateHigh: "antiwater",
    hidden: true,
    reactions: {
        "water": { elem1: "supernova", elem2: "pion", temp1: 600000 },
        "ice": { elem1: "supernova", elem2: "pion", temp1: 600000 }
    }
};

elements.antisteam = {
    color: ["#ff80b3", "#ffcce0"],
    behavior: behaviors.GAS,
    category: "states",
    state: "gas",
    density: 0.6,
    temp: 110,
    tempLow: 100,
    stateLow: "antiwater",
    hidden: true,
    reactions: {
        "water": { elem1: "supernova", elem2: "pion", temp1: 500000 },
        "steam": { elem1: "supernova", elem2: "pion", temp1: 500000 }
    }
};
elements.anti_iron = {
    color: ["#ff4d6d", "#c9184a", "#ff758f"],
    behavior: behaviors.WALL,
    category: "antimatter",
    state: "solid",
    density: 7874,
    conduct: 0.45,
    temp: 20,
    tempHigh: 1538,
    stateHigh: "molten_anti_iron",
    reactions: {
        "iron": { elem1: "supernova", elem2: "pion", temp1: 800000 },
        "molten_iron": { elem1: "supernova", elem2: "pion", temp1: 800000 },
        "steel": { elem1: "supernova", elem2: "pion", temp1: 800000 },
        "antioxygen": { elem1: "anti_iron", elem2: "light", temp1: 100, chance: 0.01 },
        "anti_iron": { elem1: "antigold", elem2: "radiation", tempMin: 60000, chance: 0.05 }
    }
};

elements.molten_anti_iron = {
    color: ["#ff0a54", "#ff5c8a", "#ff85a1"],
    behavior: behaviors.MOLTEN,
    category: "states",
    state: "liquid",
    density: 6980,
    conduct: 0.35,
    temp: 1600,
    tempLow: 1538,
    stateLow: "anti_iron",
    hidden: true,
    reactions: {
        "iron": { elem1: "supernova", elem2: "pion", temp1: 850000 },
        "molten_iron": { elem1: "supernova", elem2: "pion", temp1: 850000 },
        "water": { elem1: "supernova", elem2: "pion", temp1: 750000 }
    }
};

elements.antigold = {
    color: ["#ff9e00", "#ff6d00", "#ffb703"],
    behavior: behaviors.WALL,
    category: "antimatter",
    state: "solid",
    density: 19300,
    conduct: 0.8,
    temp: 20,
    tempHigh: 1064,
    stateHigh: "molten_antigold",
    reactions: {
        "gold": { elem1: "supernova", elem2: "pion", temp1: 1000000 },
        "molten_gold": { elem1: "supernova", elem2: "pion", temp1: 1000000 },
        "gold_coin": { elem1: "supernova", elem2: "pion", temp1: 1000000 },
        "antigold": { elem1: "anti_uranium", elem2: "radiation", tempMin: 80000, chance: 0.04 }
    }
};

elements.molten_antigold = {
    color: ["#ff7b00", "#ff9500", "#ffaa00"],
    behavior: behaviors.MOLTEN,
    category: "states",
    state: "liquid",
    density: 17310,
    conduct: 0.7,
    temp: 1100,
    tempLow: 1064,
    stateLow: "antigold",
    hidden: true,
    reactions: {
        "gold": { elem1: "supernova", elem2: "pion", temp1: 1000000 },
        "molten_gold": { elem1: "supernova", elem2: "pion", temp1: 1000000 },
        "water": { elem1: "supernova", elem2: "pion", temp1: 800000 }
    }
};

elements.anti_uranium = {
    color: ["#39ff14", "#ff007f", "#00f5d4"],
    behavior: behaviors.POWDER,
    category: "antimatter",
    state: "solid",
    density: 19100,
    conduct: 0.3,
    temp: 20,
    tempHigh: 1132,
    stateHigh: "molten_anti_uranium",
    tick: function(pixel) {
        if (Math.random() < 0.005 && !outOfBounds(pixel.x, pixel.y - 1) && isEmpty(pixel.x, pixel.y - 1)) {
            createPixel("antineutron", pixel.x, pixel.y - 1);
        }
    },
    reactions: {
        "uranium": { elem1: "supernova", elem2: "n_explosion", temp1: 1500000 },
        "molten_uranium": { elem1: "supernova", elem2: "n_explosion", temp1: 1500000 },
        "plutonium": { elem1: "supernova", elem2: "n_explosion", temp1: 1500000 },
        "antineutron": { elem1: "n_explosion", elem2: "pion", temp1: 200000, chance: 0.25 },
        "anti_uranium": { elem1: "antioganesson", elem2: "radiation", tempMin: 100000, chance: 0.03 }
    }
};

elements.molten_anti_uranium = {
    color: ["#70e000", "#ff006e", "#38b000"],
    behavior: behaviors.MOLTEN,
    category: "states",
    state: "liquid",
    density: 17300,
    conduct: 0.25,
    temp: 1200,
    tempLow: 1132,
    stateLow: "anti_uranium",
    hidden: true,
    reactions: {
        "uranium": { elem1: "supernova", elem2: "n_explosion", temp1: 1500000 },
        "molten_uranium": { elem1: "supernova", elem2: "n_explosion", temp1: 1500000 },
        "water": { elem1: "supernova", elem2: "n_explosion", temp1: 1000000 }
    }
};
elements.warp_plasma = {
    color: ["#00f5d4", "#00bbf9", "#9b5de5"],
    behavior: [
        "XX|M2|XX",
        "M2|DL%8|M2",
        "XX|M2|XX"
    ],
    category: "antimatter",
    state: "gas",
    density: 0.00005,
    conduct: 1,
    temp: 8000,
    tempLow: 200,
    stateLow: "electric",
    reactions: {
        "water": { elem1: "steam", elem2: "electric", temp1: 500 },
        "antimatter_reactor": { elem1: "electric", elem2: "antimatter_reactor", temp1: 100 }
    }
};

elements.antimatter_reactor = {
    color: ["#2b2d42", "#00bbf9", "#ff006e"],
    behavior: behaviors.WALL,
    category: "antimatter",
    state: "solid",
    density: 12000,
    conduct: 1,
    hardness: 0.98,
    temp: 20,
    tempHigh: 1000000,
    stateHigh: "molten_steel",
    tick: function(pixel) {
        let energyProducts = ["pion", "explosion", "n_explosion", "supernova", "radiation", "light"];
        let antimatterFuel = [
            "antiproton", "antineutron", "antideuteron", "positron",
            "antihydrogen", "liquid_antihydrogen", "antideuterium", "antihelium"
        ];
        for (let dx = -3; dx <= 3; dx++) {
            for (let dy = -3; dy <= 3; dy++) {
                if (dx === 0 && dy === 0) continue;
                let x = pixel.x + dx;
                let y = pixel.y + dy;
                if (!isEmpty(x, y, true)) {
                    let target = pixelMap[x][y];
                    if (energyProducts.includes(target.element)) {
                        deletePixel(x, y);
                        pixel.charge = 1;
                        pixel.temp = Math.max(20, pixel.temp - 5000);
                        for (let i = 0; i < adjacentCoords.length; i++) {
                            let cx = pixel.x + adjacentCoords[i][0];
                            let cy = pixel.y + adjacentCoords[i][1];
                            if (!isEmpty(cx, cy, true) && elements[pixelMap[cx][cy].element].conduct) {
                                pixelMap[cx][cy].charge = 1;
                            }
                        }
                    } else if (antimatterFuel.includes(target.element) && Math.abs(dx) <= 1 && Math.abs(dy) <= 1) {
                        changePixel(target, "electric");
                        pixel.charge = 1;
                    }
                }
            }
        }
    }
};

elements.antimatter_thruster = {
    color: ["#3a0ca3", "#4361ee", "#f72585"],
    behavior: behaviors.WALL,
    category: "antimatter",
    state: "solid",
    density: 11000,
    conduct: 1,
    hardness: 0.96,
    temp: 20,
    tempHigh: 500000,
    stateHigh: "molten_steel",
    tick: function(pixel) {
        let fuel = [
            "antiproton", "antineutron", "antideuteron", "positron",
            "antihydrogen", "liquid_antihydrogen", "antideuterium", "pion", "warp_plasma"
        ];
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                if (dx === 0 && dy === 0) continue;
                let fx = pixel.x + dx;
                let fy = pixel.y + dy;
                if (!isEmpty(fx, fy, true) && fuel.includes(pixelMap[fx][fy].element)) {
                    deletePixel(fx, fy);
                    for (let step = 1; step <= 6; step++) {
                        let ex = pixel.x - dx * step;
                        let ey = pixel.y - dy * step;
                        if (outOfBounds(ex, ey)) break;
                        if (isEmpty(ex, ey)) {
                            createPixel(step <= 2 ? "pion" : "light", ex, ey);
                            if (!isEmpty(ex, ey, true)) {
                                pixelMap[ex][ey].temp = 12000;
                            }
                        } else {
                            let hit = pixelMap[ex][ey];
                            if (!elements[hit.element].insulate && hit.element !== "wall") {
                                hit.temp += 3000;
                            }
                            break;
                        }
                    }
                    break;
                }
            }
        }
    }
};

elements.warp_core = {
    color: ["#10002b", "#7b2cbf", "#00f5d4"],
    behavior: behaviors.WALL,
    category: "antimatter",
    state: "solid",
    density: 15000,
    conduct: 1,
    hardness: 0.99,
    temp: 20,
    tempHigh: 1500000,
    stateHigh: "supernova",
    tick: function(pixel) {
        let matterFuel = ["hydrogen", "deuterium", "light", "electric", "proton", "neutron"];
        let antiFuel = [
            "antihydrogen", "liquid_antihydrogen", "antideuterium",
            "antiproton", "antineutron", "positron"
        ];
        let foundMatter = null;
        let foundAnti = null;

        for (let dx = -2; dx <= 2; dx++) {
            for (let dy = -2; dy <= 2; dy++) {
                if (dx === 0 && dy === 0) continue;
                let x = pixel.x + dx;
                let y = pixel.y + dy;
                if (!isEmpty(x, y, true)) {
                    let el = pixelMap[x][y].element;
                    if (!foundMatter && matterFuel.includes(el)) {
                        foundMatter = { x: x, y: y };
                    } else if (!foundAnti && antiFuel.includes(el)) {
                        foundAnti = { x: x, y: y };
                    }
                }
            }
        }

        if (foundMatter && foundAnti) {
            deletePixel(foundMatter.x, foundMatter.y);
            deletePixel(foundAnti.x, foundAnti.y);
            pixel.charge = 1;
            pixel.temp += 150;

            for (let i = 0; i < adjacentCoords.length; i++) {
                let ox = pixel.x + adjacentCoords[i][0];
                let oy = pixel.y + adjacentCoords[i][1];
                if (!outOfBounds(ox, oy) && isEmpty(ox, oy)) {
                    createPixel("warp_plasma", ox, oy);
                } else if (!isEmpty(ox, oy, true) && elements[pixelMap[ox][oy].element].conduct) {
                    pixelMap[ox][oy].charge = 1;
                }
            }

            for (let rx = -8; rx <= 8; rx++) {
                for (let ry = -8; ry <= 8; ry++) {
                    if (Math.abs(rx) <= 2 && Math.abs(ry) <= 2) continue;
                    let tx = pixel.x + rx;
                    let ty = pixel.y + ry;
                    if (!isEmpty(tx, ty, true)) {
                        let target = pixelMap[tx][ty];
                        if (!elements[target.element].insulate && target.element !== "wall" && target.element !== "warp_core") {
                            let nx = tx - Math.sign(rx);
                            let ny = ty - Math.sign(ry);
                            if (!outOfBounds(nx, ny) && isEmpty(nx, ny)) {
                                movePixel(target, nx, ny);
                            }
                        }
                    }
                }
            }
        }

        if (pixel.temp > 800000) {
            changePixel(pixel, "supernova");
        }
    }
};
elements.positron_beam = {
    color: ["#ff007f", "#ff70a6", "#ffffff"],
    behavior: [
        "XX|XX|XX",
        "XX|DL%25|XX",
        "XX|XX|XX"
    ],
    category: "antimatter",
    state: "gas",
    density: 0.00001,
    temp: 15000,
    tick: function(pixel) {
        if (pixel.vx === undefined) {
            pixel.vx = 0;
            pixel.vy = 1;
        }
        for (let step = 0; step < 3; step++) {
            let nx = pixel.x + pixel.vx;
            let ny = pixel.y + pixel.vy;
            if (outOfBounds(nx, ny)) {
                deletePixel(pixel.x, pixel.y);
                return;
            }
            if (isEmpty(nx, ny)) {
                movePixel(pixel, nx, ny);
            } else {
                let target = pixelMap[nx][ny];
                if (target.element === "wall" || target.element === "void" || target.element === "positron_emitter") {
                    deletePixel(pixel.x, pixel.y);
                    return;
                }
                if (target.element !== "positron_beam") {
                    changePixel(target, "pion");
                    createPixel("explosion", nx, ny);
                    if (!isEmpty(nx, ny, true)) {
                        pixelMap[nx][ny].temp = 60000;
                    }
                    deletePixel(pixel.x, pixel.y);
                    return;
                }
            }
        }
    }
};

elements.positron_emitter = {
    color: ["#590d22", "#a4133c", "#ff4d6d"],
    behavior: behaviors.WALL,
    category: "antimatter",
    state: "solid",
    density: 11500,
    conduct: 1,
    hardness: 0.95,
    temp: 20,
    tempHigh: 250000,
    stateHigh: "molten_steel",
    tick: function(pixel) {
        if (pixel.charge) {
            let dirs = [
                [0, -1], [0, 1], [-1, 0], [1, 0]
            ];
            for (let i = 0; i < dirs.length; i++) {
                let dx = dirs[i][0];
                let dy = dirs[i][1];
                let bx = pixel.x - dx;
                let by = pixel.y - dy;
                if (!isEmpty(bx, by, true) && pixelMap[bx][by].element === "wall") {
                    let fx = pixel.x + dx;
                    let fy = pixel.y + dy;
                    if (!outOfBounds(fx, fy) && isEmpty(fx, fy)) {
                        createPixel("positron_beam", fx, fy);
                        if (!isEmpty(fx, fy, true)) {
                            pixelMap[fx][fy].vx = dx;
                            pixelMap[fx][fy].vy = dy;
                        }
                    }
                    return;
                }
            }
            if (!outOfBounds(pixel.x, pixel.y + 1) && isEmpty(pixel.x, pixel.y + 1)) {
                createPixel("positron_beam", pixel.x, pixel.y + 1);
                if (!isEmpty(pixel.x, pixel.y + 1, true)) {
                    pixelMap[pixel.x][pixel.y + 1].vx = 0;
                    pixelMap[pixel.x][pixel.y + 1].vy = 1;
                }
            }
        }
    }
};

elements.annihilation_bomb = {
    color: ["#1a1a2e", "#ff0055", "#00f5d4"],
    behavior: behaviors.POWDER,
    category: "antimatter",
    state: "solid",
    density: 9500,
    conduct: 1,
    temp: 20,
    tick: function(pixel) {
        let detonate = false;
        if (pixel.charge || pixel.temp > 250) {
            detonate = true;
        } else {
            for (let i = 0; i < adjacentCoords.length; i++) {
                let x = pixel.x + adjacentCoords[i][0];
                let y = pixel.y + adjacentCoords[i][1];
                if (!isEmpty(x, y, true)) {
                    let el = pixelMap[x][y].element;
                    if (el === "fire" || el === "plasma" || el === "explosion" || el === "n_explosion" || el === "laser" || el === "positron_beam") {
                        detonate = true;
                        break;
                    }
                }
            }
        }

        if (detonate) {
            let cx = pixel.x;
            let cy = pixel.y;
            let radius = 14;
            deletePixel(cx, cy);
            for (let dx = -radius; dx <= radius; dx++) {
                for (let dy = -radius; dy <= radius; dy++) {
                    let dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist <= radius) {
                        let tx = cx + dx;
                        let ty = cy + dy;
                        if (!outOfBounds(tx, ty)) {
                            if (!isEmpty(tx, ty, true)) {
                                let target = pixelMap[tx][ty];
                                if (target.element === "wall" || target.element === "void") continue;
                            }
                            if (dist < 5) {
                                if (!isEmpty(tx, ty, true)) {
                                    changePixel(pixelMap[tx][ty], "supernova");
                                } else {
                                    createPixel("supernova", tx, ty);
                                }
                            } else if (dist < 10) {
                                if (!isEmpty(tx, ty, true)) {
                                    changePixel(pixelMap[tx][ty], "pion");
                                } else if (Math.random() < 0.7) {
                                    createPixel("pion", tx, ty);
                                }
                            } else {
                                if (!isEmpty(tx, ty, true)) {
                                    changePixel(pixelMap[tx][ty], "n_explosion");
                                } else if (Math.random() < 0.5) {
                                    createPixel("radiation", tx, ty);
                                }
                            }
                            if (!isEmpty(tx, ty, true)) {
                                pixelMap[tx][ty].temp = 500000;
                            }
                        }
                    }
                }
            }
        }
    }
};

elements.antioganesson = {
    color: ["#00ffcc", "#99ffeb", "#ff00aa"],
    behavior: behaviors.POWDER,
    category: "antimatter",
    state: "solid",
    density: 7200,
    temp: 20,
    tick: function(pixel) {
        if (Math.random() < 0.03) {
            if (!outOfBounds(pixel.x, pixel.y - 1) && isEmpty(pixel.x, pixel.y - 1)) {
                createPixel("positron", pixel.x, pixel.y - 1);
            }
            if (!outOfBounds(pixel.x, pixel.y + 1) && isEmpty(pixel.x, pixel.y + 1)) {
                createPixel("antineutron", pixel.x, pixel.y + 1);
            }
            if (Math.random() < 0.25) {
                changePixel(pixel, "antiproton");
                return;
            }
        }
        for (let i = 0; i < adjacentCoords.length; i++) {
            let x = pixel.x + adjacentCoords[i][0];
            let y = pixel.y + adjacentCoords[i][1];
            if (!isEmpty(x, y, true)) {
                let target = pixelMap[x][y];
                let safe = [
                    "antioganesson", "antihydrogen", "liquid_antihydrogen",
                    "antideuterium", "antihelium", "anticarbon", "antioxygen",
                    "liquid_antioxygen", "antiwater", "anti_ice", "antisteam",
                    "anti_iron", "molten_anti_iron", "antigold", "molten_antigold",
                    "anti_uranium", "molten_anti_uranium", "antiproton",
                    "antineutron", "antideuteron", "positron", "pion",
                    "warp_plasma", "positron_beam", "positron_emitter",
                    "annihilation_bomb", "antimatter_reactor", "antimatter_thruster",
                    "warp_core", "wall", "void"
                ];
                if (!safe.includes(target.element)) {
                    changePixel(target, "pion");
                    changePixel(pixel, "supernova");
                    break;
                }
            }
        }
    }
};

function initAntimatterMod() {
    if (elements.positron) {
        elements.positron.hidden = false;
    }
    if (elements.proton) {
        if (!elements.proton.reactions) elements.proton.reactions = {};
        elements.proton.reactions.antiproton = { elem1: "pion", elem2: "n_explosion", temp1: 50000 };
        elements.proton.reactions.antineutron = { elem1: "pion", elem2: "explosion", temp1: 40000 };
    }
    if (elements.neutron) {
        if (!elements.neutron.reactions) elements.neutron.reactions = {};
        elements.neutron.reactions.antineutron = { elem1: "pion", elem2: "explosion", temp1: 45000 };
        elements.neutron.reactions.antiproton = { elem1: "pion", elem2: "explosion", temp1: 40000 };
    }
}

if (typeof runAfterLoad === "function") {
    runAfterLoad(initAntimatterMod);
} else {
    window.addEventListener("load", initAntimatterMod);
}
