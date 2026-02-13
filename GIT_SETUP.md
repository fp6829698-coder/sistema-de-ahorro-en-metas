# 🚀 Instrucciones para Subir a GitHub

## 📋 Requisitos Previos

1. **Tener cuenta en GitHub**
2. **Git instalado** en tu sistema
3. **GitHub CLI** (opcional pero recomendado)

## 🛠️ Método 1: Usando GitHub CLI (Recomendado)

### 1. Instalar GitHub CLI
```bash
# Descargar e instalar desde: https://cli.github.com/manual/installation
# O usar winget (Windows)
winget install GitHub.cli
```

### 2. Autenticarse con GitHub
```bash
gh auth login
```

### 3. Crear repositorio en GitHub
```bash
gh repo create sistema-de-ahorros --public --description "Sistema completo para gestión de metas de ahorro"
```

### 4. Subir el código
```bash
# Desde la carpeta del proyecto
cd C:\Users\VICTUS\CascadeProjects\sistema-de-ahorros-organizado

# Agregar remote y hacer push
git remote add origin https://github.com/TU_USUARIO/sistema-de-ahorros.git
git branch -M main
git push -u origin main
```

## 🛠️ Método 2: Manual en GitHub

### 1. Crear repositorio en GitHub
1. Inicia sesión en [GitHub](https://github.com)
2. Haz clic en **"New repository"**
3. Configura:
   - **Repository name**: `sistema-de-ahorros`
   - **Description**: `Sistema completo para gestión de metas de ahorro`
   - **Visibility**: Public (o Private si prefieres)
   - **NO marcar** "Add a README file"
   - **NO marcar** "Add .gitignore"

### 2. Subir el código desde terminal
```bash
# Desde la carpeta del proyecto
cd C:\Users\VICTUS\CascadeProjects\sistema-de-ahorros-organizado

# Agregar el repositorio remoto
git remote add origin https://github.com/TU_USUARIO/sistema-de-ahorros.git

# Cambiar el nombre de la rama a main
git branch -M main

# Subir todo el código
git push -u origin main
```

## 🛠️ Método 3: Usando GitHub Desktop

### 1. Instalar GitHub Desktop
1. Descargar desde: https://desktop.github.com/
2. Instalar y abrir la aplicación
3. Iniciar sesión con tu cuenta de GitHub

### 2. Clonar y subir
1. En GitHub Desktop: **File → Clone Repository**
2. Elegir: `https://github.com/TU_USUARIO/sistema-de-ahorros.git`
3. Copiar los archivos del proyecto a la carpeta clonada
4. Hacer commit desde la interfaz de GitHub Desktop

## 📁 Estructura que se Subirá

El repositorio contendrá:

```
sistema-de-ahorros/
├── .gitignore              # Archivos ignorados
├── README.md               # Documentación completa
├── GIT_SETUP.md           # Este archivo de instrucciones
├── backend/                # API REST
│   ├── config/            # Configuración BD
│   ├── routes/            # Endpoints API
│   ├── middleware/        # Autenticación
│   ├── database.sql       # Script SQL Server
│   ├── package.json       # Dependencias
│   ├── server.js          # Servidor producción
│   └── server-temp.js     # Servidor demo
└── frontend/              # Aplicación React
    ├── public/            # Archivos estáticos
    ├── src/
    │   ├── components/    # Componentes React
    │   ├── pages/         # Páginas principales
    │   ├── context/       # Context API
    │   ├── services/      # Servicios API
    │   ├── App.js         # Componente principal
    │   └── index.js       # Punto de entrada
    ├── package.json       # Dependencias
    └── .env               # Variables de entorno
```

## 🎯 Verificación Post-Subida

Después de subir, verifica que:

1. ✅ **Todos los archivos estén en GitHub**
2. ✅ **La estructura de carpetas sea correcta**
3. ✅ **El README.md se muestre correctamente**
4. ✅ **El .gitignore esté funcionando** (no debe subir node_modules)

## 🚀 Despliegue (Opcional)

### Para desplegar en plataformas:

#### Vercel (Frontend)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar frontend
cd frontend
vercel --prod
```

#### Heroku (Backend)
```bash
# Instalar Heroku CLI
npm i -g heroku

# Crear app
heroku create sistema-ahorros-api

# Desplegar backend
cd backend
git subtree push --prefix backend heroku main
```

#### Netlify (Frontend)
1. Conecta tu cuenta de GitHub a Netlify
2. Selecciona el repositorio `sistema-de-ahorros`
3. Configura:
   - **Build command**: `cd frontend && npm run build`
   - **Publish directory**: `frontend/build`

## 🔧 Comandos Útiles

```bash
# Ver estado del repositorio
git status

# Ver commits
git log --oneline

# Ver remotos
git remote -v

# Cambiar de rama
git checkout main

# Forzar push (si hay problemas)
git push -f origin main
```

## 📝 Notas Importantes

1. **Reemplaza `TU_USUARIO`** con tu nombre de usuario de GitHub real
2. **El proyecto está listo para producción** con todas las dependencias
3. **El modo demo** permite probar sin configurar base de datos
4. **Para producción**: Configura SQL Server y usa `server.js` en lugar de `server-temp.js`

## 🆘 Solución de Problemas Comunes

### Error: "Permission denied (publickey)"
```bash
# Generar nueva SSH key
ssh-keygen -t ed25519 -C "tu-email@example.com"

# Agregar a GitHub
# Copiar la clave pública y agregar en: GitHub → Settings → SSH and GPG keys
```

### Error: "remote origin already exists"
```bash
# Remover origin existente
git remote remove origin

# Agregar nuevo origin
git remote add origin https://github.com/TU_USUARIO/sistema-de-ahorros.git
```

### Error: "failed to push some refs"
```bash
# Forzar el push (cuidado: sobrescribe historial)
git push -f origin main
```

## 🎉 ¡Listo!

Una vez subido, tu proyecto estará disponible en:
`https://github.com/TU_USUARIO/sistema-de-ahorros`

Desde allí podrás:
- 📖 Ver todo el código fuente
- 🐛 Reportar issues
- 🤝 Contribuir con Pull Requests
- 📊 Ver estadísticas del repositorio
