#!/bin/bash

echo "🍺 Corona Festival - Setup Automático"
echo "====================================="
echo ""

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar si estamos en la carpeta correcta
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: No se encuentra package.json${NC}"
    echo "Asegúrate de estar en la carpeta del proyecto corona"
    exit 1
fi

echo -e "${YELLOW}1. Instalando dependencias...${NC}"
npm install

echo ""
echo -e "${YELLOW}2. Generando cliente de Prisma...${NC}"
npx prisma generate

echo ""
echo -e "${YELLOW}3. Creando base de datos...${NC}"
npx prisma db push

echo ""
echo -e "${YELLOW}4. Creando iconos PWA de prueba...${NC}"

# Verificar si existe ImageMagick
if command -v convert &> /dev/null; then
    convert -size 192x192 xc:#EAB308 -gravity center -pointsize 48 -fill black -annotate +0+0 "🍺" public/icon-192x192.png 2>/dev/null
    convert -size 512x512 xc:#EAB308 -gravity center -pointsize 128 -fill black -annotate +0+0 "🍺" public/icon-512x512.png 2>/dev/null
    echo -e "${GREEN}✓ Iconos PWA creados${NC}"
else
    echo -e "${YELLOW}⚠ ImageMagick no encontrado${NC}"
    echo "Crea manualmente los iconos:"
    echo "  - public/icon-192x192.png (192x192 px)"
    echo "  - public/icon-512x512.png (512x512 px)"
fi

echo ""
echo -e "${GREEN}✅ Setup completado!${NC}"
echo ""
echo "Para iniciar el servidor de desarrollo:"
echo -e "${YELLOW}npm run dev${NC}"
echo ""
echo "Luego abre: http://localhost:3000"
echo ""
echo "Rutas disponibles:"
echo "  / ................ Home"
echo "  /admin ........... Panel de administración"
echo "  /viewer .......... Vista pública"
echo "  /migrate ......... Demo de migración"
echo ""
echo "🍺 ¡Disfruta el festival!"
