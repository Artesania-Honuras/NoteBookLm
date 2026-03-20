# NotebookLM & Google Antigravity Setup

Esta guía documenta la configuración realizada para integrar **Google Antigravity** con **NotebookLM** utilizando MCP (Model Context Protocol) a través del paquete `notebooklm-mcp-cli`.

## Resumen de Ejecución
- **Estado Final**: INSTALADO ✅
- **Fecha**: 2026-03-20
- **Herramienta Principal**: `notebooklm-mcp-cli` v0.5.2

## Comandos Ejecutados

1. **Instalación**:
   ```powershell
   pip install --upgrade notebooklm-mcp-cli
   ```

2. **Diagnóstico Inicial**:
   ```powershell
   & "$env:AppData\Python\Python314\Scripts\nlm.exe" doctor
   ```

3. **Autenticación**:
   ```powershell
   & "$env:AppData\Python\Python314\Scripts\nlm.exe" login
   ```
   *(Requiere intervención manual en el navegador Chrome).*

4. **Configuración del MCP para Antigravity**:
   ```powershell
   & "$env:AppData\Python\Python314\Scripts\nlm.exe" setup add antigravity
   ```

5. **Validación Final**:
   ```powershell
   & "$env:AppData\Python\Python314\Scripts\nlm.exe" doctor --verbose
   & "$env:AppData\Python\Python314\Scripts\nlm.exe" list notebooks
   ```

## Archivos y Rutas Modificadas
- **Directorio de Scripts**: `$env:AppData\Python\Python314\Scripts\nlm.exe`
- **Perfil de NotebookLM**: `C:\Users\DELL\.notebooklm-mcp-cli\profiles\default`
- **Configuración MCP**: Se ha registrado el servidor MCP para que Google Antigravity pueda invocar las herramientas de NotebookLM.

## Resultado de la Prueba Real
Se ejecutó satisfactoriamente la lista de notebooks asociados a la cuenta:
- `Descenso de Dios al Infierno` (ID: `6e444ec9-237c-47eb-a4b7-1b717f8d1b67`)
- `Studies in the New Testament and Apocrypha`
- ... (Lista completa obtenida vía CLI).

## Errores Corregidos
- **Ruta del comando `nlm`**: En Windows, el ejecutable no estaba en el PATH global por defecto. Se utilizó la ruta completa `$env:AppData\Python\Python314\Scripts\nlm.exe`.
- **Codificación de Consola**: Se utilizó `chcp 65001` para evitar errores de codificación con caracteres Unicode (como flechas `→`) en la salida del CLI.

## Instrucciones de Mantenimiento

### Re-autenticar si expira
Si las herramientas dejan de responder o el doctor indica fallos de autenticación, ejecuta:
```powershell
& "$env:AppData\Python\Python314\Scripts\nlm.exe" login
```

### Desinstalar o Revertir
Para remover la integración y el paquete:
```powershell
pip uninstall notebooklm-mcp-cli
rm -Recurse C:\Users\DELL\.notebooklm-mcp-cli
```

---
Configuración realizada por **Antigravity**.
