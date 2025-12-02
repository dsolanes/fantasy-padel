{\rtf1\ansi\ansicpg1252\cocoartf2639
\cocoascreenfonts1\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 ArialMT;\f1\froman\fcharset0 Times-Roman;}
{\colortbl;\red255\green255\blue255;\red26\green26\blue26;\red255\green255\blue255;}
{\*\expandedcolortbl;;\cssrgb\c13333\c13333\c13333;\cssrgb\c100000\c100000\c100000;}
{\*\listtable{\list\listtemplateid1\listhybrid{\listlevel\levelnfc23\levelnfcn23\leveljc0\leveljcn0\levelfollow0\levelstartat1\levelspace360\levelindent0{\*\levelmarker \{disc\}}{\leveltext\leveltemplateid1\'01\uc0\u8226 ;}{\levelnumbers;}\fi-360\li720\lin720 }{\listname ;}\listid1}}
{\*\listoverridetable{\listoverride\listid1\listoverridecount0\ls1}}
\paperw11900\paperh16840\margl1440\margr1440\vieww9000\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0
\ls1\ilvl0
\f0\fs26 \cf2 \cb3 \expnd0\expndtw0\kerning0
// Lista inicial de jugadores\cb1 \
\ls1\ilvl0\cb3 let players = [\cb1 \
\ls1\ilvl0\cb3 \{ nombre: \'93David Solanes\'94, puntos: 0 \},\cb1 \
\ls1\ilvl0\cb3 \{ nombre: "Tomy Brazo de hierro\'94, puntos: 0 \},\cb1 \
\ls1\ilvl0\cb3 \{ nombre: \'93Lloren\'e7 Correcaminos\'94, puntos: 0 \},\cb1 \
\ls1\ilvl0\cb3 \{ nombre: \'93Victor Martell\'94, puntos: 0 \}\cb1 \
\ls1\ilvl0\cb3 ];\cb1 \
\
\ls1\ilvl0\cb3 // Mostrar jugadores\cb1 \
\ls1\ilvl0\cb3 function renderPlayers() \{\cb1 \
\ls1\ilvl0\cb3 const table = document.getElementById("playersTable");\cb1 \
\
\ls1\ilvl0\cb3 // Limpia filas excepto encabezado\cb1 \
\ls1\ilvl0\cb3 table.innerHTML = `\cb1 \
\ls1\ilvl0\cb3 <tr>\cb1 \
\ls1\ilvl0\cb3 <th>Jugador</th>\cb1 \
\ls1\ilvl0\cb3 <th>Puntos</th>\cb1 \
\ls1\ilvl0\cb3 <th>Acci\'f3n</th>\cb1 \
\ls1\ilvl0\cb3 </tr>`;\cb1 \
\
\ls1\ilvl0\cb3 players.forEach((p, index) => \{\cb1 \
\ls1\ilvl0\cb3 const row = document.createElement("tr");\cb1 \
\
\ls1\ilvl0\cb3 row.innerHTML = `\cb1 \
\ls1\ilvl0\cb3 <td>$\{p.nombre\}</td>\cb1 \
\ls1\ilvl0\cb3 <td>$\{p.puntos\}</td>\cb1 \
\ls1\ilvl0\cb3 <td>\cb1 \
\ls1\ilvl0\cb3 <button onclick="sumar($\{index\})">+5 puntos</button>\cb1 \
\ls1\ilvl0\cb3 </td>\cb1 \
\ls1\ilvl0\cb3 `;\cb1 \
\ls1\ilvl0\cb3 table.appendChild(row);\cb1 \
\ls1\ilvl0\cb3 \});\cb1 \
\ls1\ilvl0\cb3 \}
\f1\fs32 \cf3 \cb1 \
}